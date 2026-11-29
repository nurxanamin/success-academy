"""Monthly paid access to the Academy (Visa / Mastercard), prepared but switched off.

While billing is off (the default) every member uses the site free of charge; the cabinet shows the
"Subscription" page with the free status. When the administrator switches billing on, a member whose
paid period has ended (after the grace days) sees a payment screen until the month is paid.

Card data never reaches this server: the member pays on the payment provider's hosted page and the
provider reports the result to /api/billing/webhook/<provider>. The provider is chosen in config.env
(ACADEMY_BILLING_PROVIDER, keys in ACADEMY_BILLING_*); until one is configured the "Pay" button reports
that payment is not connected yet. `test` is a built-in provider for trials and automated tests: its
"hosted page" is /billing/test-pay/<payment id> on this server.

The administrator can also extend a member's access by hand (cash, bank transfer, a gift month).
"""
from __future__ import annotations

import hashlib
import hmac
import json
import secrets
from datetime import datetime, timedelta, timezone
from pathlib import Path

from store import ApiError, connect, now_iso, transaction

SCHEMA = """
CREATE TABLE IF NOT EXISTS billing_settings (
  id         INTEGER PRIMARY KEY CHECK (id = 1),
  enabled    INTEGER NOT NULL DEFAULT 0,
  price      TEXT NOT NULL DEFAULT '0',      -- monthly price, decimal string
  currency   TEXT NOT NULL DEFAULT 'USD',
  grace_days INTEGER NOT NULL DEFAULT 3,     -- days of access after the paid period ends
  updated_at TEXT
);
CREATE TABLE IF NOT EXISTS subscriptions (
  member_id  INTEGER PRIMARY KEY REFERENCES members(id),
  paid_until TEXT,                           -- end of the paid period (UTC ISO), NULL = never paid
  updated_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS payments (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  member_id    INTEGER NOT NULL REFERENCES members(id),
  amount       TEXT NOT NULL,
  currency     TEXT NOT NULL,
  months       INTEGER NOT NULL DEFAULT 1,
  provider     TEXT NOT NULL,                -- 'test', 'manual' or the configured provider
  token        TEXT NOT NULL UNIQUE,         -- our reference sent to the provider
  provider_ref TEXT NOT NULL DEFAULT '',
  status       TEXT NOT NULL,                -- 'pending' | 'paid' | 'failed'
  account      TEXT NOT NULL DEFAULT '',     -- admin who recorded a manual payment
  created_at   TEXT NOT NULL,
  paid_at      TEXT
);
CREATE INDEX IF NOT EXISTS payments_member ON payments(member_id, id);
"""
CURRENCIES = ('USD', 'EUR', 'AZN', 'RUB', 'TRY', 'UAH', 'GEL', 'KZT', 'UZS', 'KGS', 'MNT')
PERIOD_DAYS = 30


def _now() -> datetime:
    return datetime.now(timezone.utc)


def _price(value) -> str:
    try:
        v = round(float(str(value).replace(',', '.')), 2)
    except ValueError:
        raise ApiError(400, 'badForm') from None
    if not (0 <= v <= 100000):
        raise ApiError(400, 'badForm')
    return f'{v:.2f}'


class Billing:
    def __init__(self, db: Path, env: dict | None = None, public_url: str = ''):
        self.db = db
        env = env or {}
        self.provider = (env.get('ACADEMY_BILLING_PROVIDER') or '').strip().lower()
        self.secret = env.get('ACADEMY_BILLING_SECRET', '')
        self.public_url = public_url.rstrip('/')
        conn = connect(db)
        try:
            conn.executescript(SCHEMA + "INSERT OR IGNORE INTO billing_settings (id, updated_at) VALUES (1, datetime('now'));")
        finally:
            conn.close()

    # ---------------------------------------------------------------- state
    def settings(self, conn=None) -> dict:
        own = conn is None
        conn = conn or connect(self.db)
        try:
            r = conn.execute('SELECT * FROM billing_settings WHERE id = 1').fetchone()
        finally:
            if own:
                conn.close()
        return {'enabled': bool(r['enabled']), 'price': r['price'], 'currency': r['currency'],
                'graceDays': r['grace_days'], 'provider': self.provider or '', 'providerReady': self.ready()}

    def ready(self) -> bool:
        return self.provider == 'test'          # a real provider adapter is added when one is chosen

    def _status(self, conn, member) -> dict:
        s = self.settings(conn)
        row = conn.execute('SELECT paid_until FROM subscriptions WHERE member_id = ?', (member['id'],)).fetchone()
        paid_until = row['paid_until'] if row else None
        exempt = member['account'] is not None   # the Academy owner's own profile never pays
        active = bool(paid_until) and datetime.fromisoformat(paid_until) + timedelta(days=s['graceDays']) > _now()
        return {**s, 'paidUntil': paid_until, 'exempt': exempt,
                'state': 'free' if not s['enabled'] or exempt else ('active' if active else 'unpaid'),
                'needsPayment': s['enabled'] and not exempt and not active}

    def status(self, member) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        conn = connect(self.db)
        try:
            out = self._status(conn, member)
            out['payments'] = [dict(id=r['id'], amount=r['amount'], currency=r['currency'], months=r['months'],
                                    status=r['status'], createdAt=r['created_at'], paidAt=r['paid_at'])
                               for r in conn.execute('SELECT * FROM payments WHERE member_id = ? AND status = ? '
                                                     'ORDER BY id DESC LIMIT 24', (member['id'], 'paid'))]
        finally:
            conn.close()
        return out

    # ---------------------------------------------------------------- paying
    def checkout(self, member) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        with transaction(self.db) as conn:
            s = self.settings(conn)
            if not s['enabled']:
                raise ApiError(409, 'billingOff')
            if not self.ready():
                raise ApiError(503, 'billingNotReady')
            token = secrets.token_urlsafe(24)
            cur = conn.execute('INSERT INTO payments (member_id, amount, currency, months, provider, token, status, created_at) '
                               'VALUES (?,?,?,?,?,?,?,?)', (member['id'], s['price'], s['currency'], 1, self.provider,
                                                            token, 'pending', now_iso()))
            pid = cur.lastrowid
        return {'redirect': f'/billing/test-pay/{token}', 'payment': pid}

    def _credit(self, conn, member_id: int, months: int) -> str:
        row = conn.execute('SELECT paid_until FROM subscriptions WHERE member_id = ?', (member_id,)).fetchone()
        start = _now()
        if row and row['paid_until'] and datetime.fromisoformat(row['paid_until']) > start:
            start = datetime.fromisoformat(row['paid_until'])        # paying early adds to the current period
        until = (start + timedelta(days=PERIOD_DAYS * months)).isoformat(timespec='seconds')
        conn.execute('INSERT INTO subscriptions (member_id, paid_until, updated_at) VALUES (?,?,?) '
                     'ON CONFLICT(member_id) DO UPDATE SET paid_until = excluded.paid_until, updated_at = excluded.updated_at',
                     (member_id, until, now_iso()))
        return until

    def confirm(self, token: str, ok: bool, provider_ref: str = '') -> dict:
        """The provider's result for one payment (called by the webhook or the test page); idempotent."""
        with transaction(self.db) as conn:
            p = conn.execute('SELECT * FROM payments WHERE token = ?', (token or '',)).fetchone()
            if not p:
                raise ApiError(404, 'notFound')
            if p['status'] != 'pending':
                return {'status': p['status']}
            if not ok:
                conn.execute("UPDATE payments SET status = 'failed', provider_ref = ? WHERE id = ?", (provider_ref, p['id']))
                return {'status': 'failed'}
            until = self._credit(conn, p['member_id'], p['months'])
            conn.execute("UPDATE payments SET status = 'paid', provider_ref = ?, paid_at = ? WHERE id = ?",
                         (provider_ref, now_iso(), p['id']))
            return {'status': 'paid', 'paidUntil': until}

    def webhook(self, provider: str, raw: bytes, signature: str) -> dict:
        """Signed notification from the payment provider: {"token":..., "status":"paid"|"failed", "ref":...}."""
        if not provider or provider != self.provider or not self.secret:
            raise ApiError(404, 'notFound')
        good = hmac.new(self.secret.encode(), raw, hashlib.sha256).hexdigest()
        if not hmac.compare_digest(good, (signature or '').strip().lower()):
            raise ApiError(403, 'restricted')
        try:
            data = json.loads(raw.decode('utf-8'))
        except ValueError:
            raise ApiError(400, 'badForm') from None
        return self.confirm(str(data.get('token', '')), data.get('status') == 'paid', str(data.get('ref', ''))[:200])

    # ---------------------------------------------------------------- admin
    def admin_view(self, data: dict) -> dict:
        conn = connect(self.db)
        try:
            s = self.settings(conn)
            q = (data.get('q') or '').strip().lower()
            rows = conn.execute(
                """SELECT m.id, m.last_name, m.first_name, m.middle_name, m.phone, m.account, m.status, s.paid_until,
                          (SELECT COUNT(*) FROM payments p WHERE p.member_id = m.id AND p.status = 'paid') AS paid_count
                   FROM members m LEFT JOIN subscriptions s ON s.member_id = m.id ORDER BY m.id DESC""").fetchall()
            now = _now()
            out, stats = [], {'active': 0, 'unpaid': 0, 'exempt': 0}
            for r in rows:
                name = ' '.join(x for x in (r['last_name'], r['first_name'], r['middle_name']) if x)
                if q and q not in (name + ' ' + r['phone']).lower():
                    continue
                exempt = r['account'] is not None
                active = bool(r['paid_until']) and datetime.fromisoformat(r['paid_until']) + timedelta(days=s['graceDays']) > now
                state = 'exempt' if exempt else ('active' if active else 'unpaid')
                stats[state] += 1
                out.append({'id': r['id'], 'name': name, 'phone': r['phone'], 'paidUntil': r['paid_until'],
                            'state': state, 'payments': r['paid_count']})
            income = conn.execute("SELECT currency, SUM(CAST(amount AS REAL)) AS s FROM payments WHERE status = 'paid' "
                                  "AND provider <> 'manual' GROUP BY currency").fetchall()
        finally:
            conn.close()
        return {'settings': s, 'stats': stats, 'rows': out[:500], 'currencies': list(CURRENCIES),
                'income': {r['currency']: round(r['s'] or 0, 2) for r in income}}

    def save_settings(self, data: dict, account: str) -> dict:
        with transaction(self.db) as conn:
            cur = self.settings(conn)
            enabled = bool(data['enabled']) if 'enabled' in data else cur['enabled']
            price = _price(data['price']) if 'price' in data else cur['price']
            currency = data.get('currency', cur['currency'])
            if currency not in CURRENCIES:
                raise ApiError(400, 'badForm')
            grace = data.get('graceDays', cur['graceDays'])
            if not isinstance(grace, int) or not (0 <= grace <= 60):
                raise ApiError(400, 'badForm')
            if enabled and float(price) <= 0:
                raise ApiError(400, 'badPrice')               # paid access needs a price
            conn.execute('UPDATE billing_settings SET enabled = ?, price = ?, currency = ?, grace_days = ?, updated_at = ? '
                         'WHERE id = 1', (int(enabled), price, currency, grace, now_iso()))
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), account, 'billing', None,
                          json.dumps({'enabled': enabled, 'price': price, 'currency': currency, 'graceDays': grace})))
        return self.settings()

    def extend(self, member_id: int, data: dict, account: str) -> dict:
        months = data.get('months', 1)
        if not isinstance(months, int) or not (1 <= months <= 24):
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            if not conn.execute('SELECT 1 FROM members WHERE id = ?', (member_id,)).fetchone():
                raise ApiError(404, 'notFound')
            s = self.settings(conn)
            until = self._credit(conn, member_id, months)
            conn.execute('INSERT INTO payments (member_id, amount, currency, months, provider, token, status, account, created_at, paid_at) '
                         "VALUES (?,?,?,?, 'manual', ?, 'paid', ?, ?, ?)",
                         (member_id, '0', s['currency'], months, secrets.token_urlsafe(24), account, now_iso(), now_iso()))
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), account, 'billing-extend', member_id, json.dumps({'months': months, 'until': until})))
        return {'paidUntil': until}

    def test_page(self, token: str) -> str | None:
        """The built-in test provider's 'hosted checkout' page (no card is entered)."""
        if self.provider != 'test':
            return None
        conn = connect(self.db)
        try:
            p = conn.execute('SELECT * FROM payments WHERE token = ?', (token,)).fetchone()
        finally:
            conn.close()
        if not p:
            return None
        return (f'<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">'
                f'<title>Test payment</title><body style="font-family:system-ui;max-width:420px;margin:60px auto;padding:0 16px">'
                f'<h1>Test payment</h1><p>{p["amount"]} {p["currency"]} · 1 month · status: <b>{p["status"]}</b></p>'
                f'<p>This page stands in for the payment provider (Visa / Mastercard). No card data is entered.</p>'
                f'<form method="post" action="/billing/test-pay/{token}"><button name="r" value="paid">Pay</button> '
                f'<button name="r" value="failed">Decline</button></form></body>')
