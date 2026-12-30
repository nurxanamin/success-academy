"""Product video links: a partner sends a person the video of module 4 («Продукты компании TTS International»).

The person opens the personal link, gives name and surname, watches the video and marks the products they want
with a quantity. The sender sees on the home page who opened the link, how far they watched and what they picked.
Nothing else of the cabinet opens by such a link.
"""
from __future__ import annotations

import json
import secrets
from pathlib import Path

from store import ApiError, connect, now_iso, request_key, transaction

# the products shown in the module-4 video (keys are fixed: the page has the names, pictures and texts)
PRODUCTS = ('smart', 'power', 'pineal', 'omega', 'fit', 'woman', 'man', 'lipovit',
            'pad-day', 'pad-night', 'pad-liner', 'coffee', 'spf', 'mask', 'paste')
MAX_QTY = 99

SCHEMA = """
CREATE TABLE IF NOT EXISTS product_links (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  token           TEXT NOT NULL UNIQUE,
  owner_member_id INTEGER REFERENCES members(id),
  issuer          TEXT NOT NULL,                    -- 'member:<id>' or 'admin:<account>'
  request_key     TEXT NOT NULL,
  lang            TEXT NOT NULL DEFAULT '',          -- the sender's cabinet language (the page and the video follow it)
  created_at      TEXT NOT NULL,
  guest_name      TEXT NOT NULL DEFAULT '',          -- name and surname the person gave
  opened_at       TEXT,                              -- when the person gave the name and the video opened
  watch_pct       INTEGER NOT NULL DEFAULT 0,
  watched_at      TEXT,
  picks           TEXT NOT NULL DEFAULT '{}',        -- JSON {product key: quantity}
  picked_at       TEXT,
  owner_hidden    INTEGER NOT NULL DEFAULT 0,
  UNIQUE (issuer, request_key)
);
CREATE INDEX IF NOT EXISTS product_links_issuer ON product_links(issuer, id);
"""


def _name_part(value):
    if not isinstance(value, str):
        raise ApiError(400, 'badForm')
    value = ' '.join(value.split())[:60]
    if len(value) < 2:
        raise ApiError(400, 'badForm')
    return value


class ProdShare:
    def __init__(self, db: Path, quiz):
        self.db, self.quiz = db, quiz            # quiz._sender: who is signed in (member or admin)
        conn = connect(db)
        try:
            conn.executescript(SCHEMA)
            conn.commit()
        finally:
            conn.close()

    # ------------------------------------------------------------ sender
    def create(self, sess, bearer, body) -> dict:
        req = request_key(body, 'requestKey')
        lang = body.get('lang') if isinstance(body.get('lang'), str) else ''
        lang = lang[:5] if lang.isalpha() else ''
        with transaction(self.db) as conn:
            member, issuer = self.quiz._sender(conn, sess, bearer)
            same = conn.execute('SELECT token FROM product_links WHERE issuer = ? AND request_key = ?', (issuer, req)).fetchone()
            if same:
                return {'token': same['token']}
            token = secrets.token_urlsafe(18)
            conn.execute('INSERT INTO product_links (token, owner_member_id, issuer, request_key, lang, created_at) VALUES (?,?,?,?,?,?)',
                         (token, member['id'] if member else None, issuer, req, lang, now_iso()))
            if member:
                conn.execute('UPDATE members SET last_active_at = ? WHERE id = ?', (now_iso(), member['id']))
            return {'token': token}

    def mine(self, sess, bearer) -> dict:
        conn = connect(self.db)
        try:
            member, issuer = self.quiz._sender(conn, sess, bearer)
            rows = conn.execute('SELECT * FROM product_links WHERE issuer = ? AND owner_hidden = 0 ORDER BY id DESC LIMIT 300',
                                (issuer,)).fetchall()
            return {'rows': [self._row(r) for r in rows]}
        finally:
            conn.close()

    def hide(self, sess, bearer, body) -> dict:
        token = body.get('token')
        with transaction(self.db) as conn:
            member, issuer = self.quiz._sender(conn, sess, bearer)
            if not conn.execute('UPDATE product_links SET owner_hidden = 1 WHERE token = ? AND issuer = ?',
                                (token if isinstance(token, str) else '', issuer)).rowcount:
                raise ApiError(404, 'notFound')
        return self.mine(sess, bearer)

    @staticmethod
    def _row(r) -> dict:
        return {'token': r['token'], 'createdAt': r['created_at'], 'lang': r['lang'], 'name': r['guest_name'],
                'openedAt': r['opened_at'], 'watchPct': r['watch_pct'], 'watchedAt': r['watched_at'],
                'picks': json.loads(r['picks'] or '{}'), 'pickedAt': r['picked_at']}

    # ------------------------------------------------------------ the person who got the link
    @staticmethod
    def _link(conn, token):
        if not isinstance(token, str) or not 8 <= len(token) <= 100:
            raise ApiError(404, 'invalidReferral')
        row = conn.execute('SELECT * FROM product_links WHERE token = ?', (token,)).fetchone()
        if not row:
            raise ApiError(404, 'invalidReferral')
        return row

    def view(self, token) -> dict:
        conn = connect(self.db)
        try:
            r = self._link(conn, token)
            return {'lang': r['lang'], 'named': bool(r['guest_name']), 'picks': json.loads(r['picks'] or '{}'),
                    'picked': bool(r['picked_at'])}
        finally:
            conn.close()

    def open(self, body) -> dict:
        """Name and surname, once: the video opens after them."""
        name = _name_part(body.get('firstName')) + ' ' + _name_part(body.get('lastName'))
        with transaction(self.db) as conn:
            r = self._link(conn, body.get('token'))
            if not r['guest_name']:
                now = now_iso()
                conn.execute('UPDATE product_links SET guest_name = ?, opened_at = COALESCE(opened_at, ?), watched_at = COALESCE(watched_at, ?) '
                             'WHERE id = ?', (name, now, now, r['id']))
        return {'ok': True}

    def watch(self, body) -> dict:
        pct = body.get('pct')
        if not isinstance(pct, int) or isinstance(pct, bool) or not 0 <= pct <= 100:
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            r = self._link(conn, body.get('token'))
            if not r['guest_name']:
                raise ApiError(400, 'badForm')
            now = now_iso()
            conn.execute('UPDATE product_links SET watch_pct = MAX(watch_pct, ?), opened_at = COALESCE(opened_at, ?), watched_at = ? '
                         'WHERE id = ?', (pct, now, now, r['id']))
        return {'ok': True}

    def pick(self, body) -> dict:
        """The products the person wants, with quantities (sent again = replaced)."""
        picks = body.get('picks')
        if not isinstance(picks, dict) or len(picks) > len(PRODUCTS):
            raise ApiError(400, 'badForm')
        clean = {}
        for key, qty in picks.items():
            if key not in PRODUCTS or not isinstance(qty, int) or isinstance(qty, bool) or not 0 <= qty <= MAX_QTY:
                raise ApiError(400, 'badForm')
            if qty:
                clean[key] = qty
        if not clean:
            raise ApiError(400, 'badForm')
        ordered = {k: clean[k] for k in PRODUCTS if k in clean}
        with transaction(self.db) as conn:
            r = self._link(conn, body.get('token'))
            if not r['guest_name']:
                raise ApiError(400, 'badForm')
            conn.execute('UPDATE product_links SET picks = ?, picked_at = ? WHERE id = ?',
                         (json.dumps(ordered), now_iso(), r['id']))
        return {'ok': True}
