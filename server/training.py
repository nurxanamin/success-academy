"""Sign-up for the training «Система Академии Успеха» (first day of the three-day training for new partners).

The training runs every Monday at 20:00 Baku time (16:00 UTC). A new partner applies in the cabinet and gives
the name and phone of the direct sponsor: the training is attended together with the sponsor. The sponsor then
sees a request in the cabinet ("your partner signed up, we ask you to join too") and applies as well.
The admin sees every candidate paired with the sponsor and whether the sponsor has applied.
"""
from __future__ import annotations

import re
from datetime import datetime, timedelta, timezone
from pathlib import Path

from store import ApiError, connect, now_iso, transaction

START_UTC_HOUR = 16                                # 20:00 in Baku (UTC+4)

SCHEMA = """
CREATE TABLE IF NOT EXISTS training_requests (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  member_id     INTEGER NOT NULL REFERENCES members(id),
  session       TEXT NOT NULL,                     -- date of the Monday, YYYY-MM-DD
  role          TEXT NOT NULL,                     -- 'candidate' | 'sponsor'
  first_name    TEXT NOT NULL,
  last_name     TEXT NOT NULL,
  country       TEXT NOT NULL,
  region        TEXT NOT NULL,
  phone         TEXT NOT NULL,
  messenger     TEXT NOT NULL,                     -- 'whatsapp' | 'telegram'
  sponsor_name  TEXT NOT NULL DEFAULT '',
  sponsor_phone TEXT NOT NULL DEFAULT '',
  created_at    TEXT NOT NULL,
  updated_at    TEXT NOT NULL,
  sponsor_seen  TEXT,                              -- the sponsor saw "your partner signed up"
  admin_seen    TEXT,                              -- the admin opened the section after this request came
  langs         TEXT NOT NULL DEFAULT '',          -- training languages the person understands, by priority: 'ru,az'
  UNIQUE (member_id, session)
);
CREATE INDEX IF NOT EXISTS training_requests_session ON training_requests(session, id);
"""

FIELDS = ('firstName', 'lastName', 'country', 'region', 'phone')
LANGS = ('ru', 'tr', 'az')                         # training languages for now
LIMIT = 120


def next_session(now: datetime | None = None) -> str:
    """The Monday of the next training (today when it is Monday before 20:00 Baku)."""
    now = now or datetime.now(timezone.utc)
    day = now.date() + timedelta(days=(0 - now.weekday()) % 7)
    if day == now.date() and now.hour >= START_UTC_HOUR:
        day += timedelta(days=7)
    return day.isoformat()


def _starts(session: str) -> str:
    return f'{session}T{START_UTC_HOUR:02d}:00:00Z'


def _name(first, last) -> str:
    return ' '.join(x for x in (first, last) if x).strip()


def _row(r) -> dict:
    return {'id': r['id'], 'session': r['session'], 'role': r['role'], 'firstName': r['first_name'],
            'lastName': r['last_name'], 'country': r['country'], 'region': r['region'], 'phone': r['phone'],
            'messenger': r['messenger'], 'sponsorName': r['sponsor_name'], 'sponsorPhone': r['sponsor_phone'],
            'at': r['created_at'], 'new': not r['admin_seen'], 'langs': [x for x in (r['langs'] or '').split(',') if x]}


class Training:
    def __init__(self, db: Path):
        self.db = db
        conn = connect(db)
        try:
            conn.executescript(SCHEMA)
            cols = {r[1] for r in conn.execute('PRAGMA table_info(training_requests)')}
            if 'admin_seen' not in cols:
                conn.execute('ALTER TABLE training_requests ADD COLUMN admin_seen TEXT')
            if 'langs' not in cols:
                conn.execute("ALTER TABLE training_requests ADD COLUMN langs TEXT NOT NULL DEFAULT ''")
            conn.commit()
        finally:
            conn.close()

    # ------------------------------------------------------------ the member
    def mine(self, member) -> dict:
        session = next_session()
        out = {'session': session, 'startsAt': _starts(session), 'mine': None, 'invitees': [], 'sponsorApplied': None, 'prefill': {}}
        if not member:
            return out
        conn = connect(self.db)
        try:
            mine = conn.execute('SELECT * FROM training_requests WHERE member_id = ? AND session = ?', (member['id'], session)).fetchone()
            sp = conn.execute('SELECT id, first_name, last_name, phone FROM members WHERE id = ?', (member['sponsor_id'],)).fetchone() \
                if member['sponsor_id'] else None
            out['prefill'] = {'firstName': member['first_name'] or '', 'lastName': member['last_name'] or '',
                              'phone': member['phone'] or '',
                              'messenger': 'telegram' if (member['telegram'] and not member['whatsapp']) else 'whatsapp',
                              'sponsorName': _name(sp['first_name'], sp['last_name']) if sp else '',
                              'sponsorPhone': sp['phone'] if sp else ''}
            if mine:
                out['mine'] = _row(mine)
            if sp:
                out['sponsorApplied'] = bool(conn.execute('SELECT 1 FROM training_requests WHERE member_id = ? AND session = ?',
                                                          (sp['id'], session)).fetchone())
            rows = conn.execute("""SELECT t.id, t.first_name, t.last_name, t.sponsor_seen FROM training_requests t
                                   JOIN members m ON m.id = t.member_id
                                   WHERE m.sponsor_id = ? AND t.session = ? AND t.role = 'candidate' ORDER BY t.id""",
                                (member['id'], session)).fetchall()
            out['invitees'] = [{'id': r['id'], 'name': _name(r['first_name'], r['last_name']), 'seen': bool(r['sponsor_seen'])} for r in rows]
        finally:
            conn.close()
        return out

    def apply(self, member, body: dict) -> dict:
        if not member:
            raise ApiError(403, 'restricted')
        vals = {}
        for k in FIELDS + ('sponsorName', 'sponsorPhone'):
            v = body.get(k, '')
            if not isinstance(v, str) or len(v) > LIMIT:
                raise ApiError(400, 'badForm')
            vals[k] = ' '.join(v.split())
        role, messenger = body.get('role'), body.get('messenger')
        langs = body.get('langs')                         # by priority: the first is the most comfortable one
        if not isinstance(langs, list) or not 1 <= len(langs) <= len(LANGS) or len(set(langs)) != len(langs) or any(x not in LANGS for x in langs):
            raise ApiError(400, 'badForm')
        if body.get('agree') is not True:                 # the member ticked «please accept me to the training»
            raise ApiError(400, 'badForm')
        if role not in ('candidate', 'sponsor') or messenger not in ('whatsapp', 'telegram') or not all(vals[k] for k in FIELDS):
            raise ApiError(400, 'badForm')
        if len(re.sub(r'\D', '', vals['phone'])) < 7:
            raise ApiError(400, 'badForm')
        if role == 'candidate' and (not vals['sponsorName'] or len(re.sub(r'\D', '', vals['sponsorPhone'])) < 7):
            raise ApiError(400, 'badForm')
        if role == 'sponsor':
            vals['sponsorName'] = vals['sponsorPhone'] = ''
        session, at = next_session(), now_iso()
        with transaction(self.db) as conn:
            conn.execute("""INSERT INTO training_requests (member_id, session, role, first_name, last_name, country, region, phone,
                              messenger, sponsor_name, sponsor_phone, created_at, updated_at, langs) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)
                            ON CONFLICT(member_id, session) DO UPDATE SET role = excluded.role, first_name = excluded.first_name,
                              last_name = excluded.last_name, country = excluded.country, region = excluded.region,
                              phone = excluded.phone, messenger = excluded.messenger, sponsor_name = excluded.sponsor_name,
                              sponsor_phone = excluded.sponsor_phone, updated_at = excluded.updated_at, admin_seen = NULL,
                              langs = excluded.langs""",
                         (member['id'], session, role, vals['firstName'], vals['lastName'], vals['country'], vals['region'],
                          vals['phone'], messenger, vals['sponsorName'], vals['sponsorPhone'], at, at, ','.join(langs)))
        return self.mine(member)

    def cancel(self, member) -> dict:
        if not member:
            raise ApiError(403, 'restricted')
        with transaction(self.db) as conn:
            conn.execute('DELETE FROM training_requests WHERE member_id = ? AND session = ?', (member['id'], next_session()))
        return self.mine(member)

    def seen(self, member) -> dict:
        if member:
            with transaction(self.db) as conn:
                conn.execute("""UPDATE training_requests SET sponsor_seen = ? WHERE sponsor_seen IS NULL AND role = 'candidate'
                                AND member_id IN (SELECT id FROM members WHERE sponsor_id = ?)""", (now_iso(), member['id']))
        return {'ok': True}

    # ------------------------------------------------------------ the admin
    def admin_list(self, q: dict) -> dict:
        upcoming = next_session()
        session = q.get('session') or upcoming
        if not re.fullmatch(r'\d{4}-\d{2}-\d{2}', session):
            raise ApiError(400, 'badForm')
        conn = connect(self.db)
        try:
            sessions = [r[0] for r in conn.execute('SELECT DISTINCT session FROM training_requests ORDER BY session DESC LIMIT 60')]
            if upcoming not in sessions:
                sessions.insert(0, upcoming)
            sessions.sort(reverse=True)
            reqs = {r['member_id']: r for r in conn.execute('SELECT * FROM training_requests WHERE session = ?', (session,))}
            members = {}
            if reqs:
                ids = list(reqs)
                for m in conn.execute(f'SELECT id, sponsor_id, first_name, last_name, phone FROM members WHERE id IN ({",".join("?" * len(ids))})', ids):
                    members[m['id']] = m
            pairs, sponsors_used = [], set()
            for mid, r in sorted(reqs.items(), key=lambda kv: kv[1]['id']):
                if r['role'] != 'candidate':
                    continue
                m = members.get(mid)
                sid = m['sponsor_id'] if m else None
                sp = conn.execute('SELECT id, first_name, last_name, phone FROM members WHERE id = ?', (sid,)).fetchone() if sid else None
                sreq = reqs.get(sid) if sid else None
                if sreq:
                    sponsors_used.add(sid)
                pairs.append({'candidate': dict(_row(r), memberId=mid),
                              'sponsor': {'memberId': sid, 'name': _name(sp['first_name'], sp['last_name']) if sp else '',
                                          'phone': sp['phone'] if sp else '', 'applied': bool(sreq),
                                          'request': _row(sreq) if sreq else None}})
            alone = [dict(_row(r), memberId=mid) for mid, r in sorted(reqs.items(), key=lambda kv: kv[1]['id'])
                     if r['role'] == 'sponsor' and mid not in sponsors_used]
        finally:
            conn.close()
        return {'session': session, 'upcoming': upcoming, 'startsAt': _starts(session), 'sessions': sessions,
                'pairs': pairs, 'sponsorsAlone': alone,
                'missing': sum(1 for p in pairs if not p['sponsor']['applied'])}

    def admin_pending(self) -> int:
        """New requests the admin has not seen yet (the red count on the menu)."""
        conn = connect(self.db)
        try:
            return conn.execute('SELECT COUNT(*) FROM training_requests WHERE admin_seen IS NULL').fetchone()[0]
        finally:
            conn.close()

    def admin_seen(self) -> dict:
        with transaction(self.db) as conn:
            conn.execute('UPDATE training_requests SET admin_seen = ? WHERE admin_seen IS NULL', (now_iso(),))
        return {'pending': 0}

    def admin_delete(self, rid: int, account: str) -> dict:
        with transaction(self.db) as conn:
            r = conn.execute('SELECT member_id, session FROM training_requests WHERE id = ?', (rid,)).fetchone()
            if not r:
                raise ApiError(404, 'notFound')
            conn.execute('DELETE FROM training_requests WHERE id = ?', (rid,))
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), account, 'training.delete', r['member_id'], r['session']))
        return {'ok': True}
