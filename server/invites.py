"""«Мои приглашения» in the cabinet: the people who registered through the member's own link.

A member sees only the people whose sponsor they are (one level, never the rest of the tree), with the
data those people gave at registration. Per person the member can keep a private note and can hide the
person from the list. Hiding only affects this list: the person stays registered, stays in the tree
and in the admin panel, and can be shown again at any time.
"""
from __future__ import annotations

from pathlib import Path

from store import ApiError, connect, now_iso, public_member, transaction

NOTE_LIMIT = 2000


class Invites:
    def __init__(self, db: Path, learning=None):
        self.db, self.learning = db, learning
        with transaction(db) as conn:
            conn.execute('''CREATE TABLE IF NOT EXISTS invite_marks (
                owner_id   INTEGER NOT NULL REFERENCES members(id),
                member_id  INTEGER NOT NULL REFERENCES members(id),
                note       TEXT NOT NULL DEFAULT '',
                hidden     INTEGER NOT NULL DEFAULT 0,
                updated_at TEXT NOT NULL,
                PRIMARY KEY (owner_id, member_id))''')

    def list(self, member) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        conn = connect(self.db)
        try:
            rows = conn.execute('''SELECT m.*, COALESCE(k.note, '') AS inv_note, COALESCE(k.hidden, 0) AS inv_hidden
                                   FROM members m LEFT JOIN invite_marks k ON k.owner_id = ? AND k.member_id = m.id
                                   WHERE m.sponsor_id = ? ORDER BY m.created_at DESC, m.id DESC''',
                                (member['id'], member['id'])).fetchall()
            progress = self.learning.for_members(conn, [r['id'] for r in rows]) if self.learning else {}
        finally:
            conn.close()
        items = []
        for r in rows:
            d = public_member(r)
            d.update({'createdAt': r['created_at'], 'note': r['inv_note'], 'hidden': bool(r['inv_hidden']),
                      'lastActiveAt': r['last_active_at'], 'progress': progress.get(r['id'])})
            items.append(d)
        return {'items': items, 'total': len(items), 'hidden': sum(1 for x in items if x['hidden']),
                'seenAt': member['invites_seen_at'] if 'invites_seen_at' in member.keys() else None}

    # ------------------------------------------------------------ "new" badge on My invitations
    def badge(self, member) -> dict:
        if not member:
            return {'new': 0}
        conn = connect(self.db)
        try:
            seen = conn.execute('SELECT invites_seen_at FROM members WHERE id = ?', (member['id'],)).fetchone()[0]
            n = conn.execute('SELECT COUNT(*) FROM members WHERE sponsor_id = ? AND created_at > ?',
                             (member['id'], seen or '')).fetchone()[0]
        finally:
            conn.close()
        return {'new': n}

    def seen(self, member) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        with transaction(self.db) as conn:
            conn.execute('UPDATE members SET invites_seen_at = ? WHERE id = ?', (now_iso(), member['id']))
        return {'new': 0}

    def _target(self, conn, member, code) -> int:
        row = conn.execute('SELECT id FROM members WHERE code = ? AND sponsor_id = ?',
                           (str(code or ''), member['id'])).fetchone()
        if not row:                                   # not one of the member's own invitees
            raise ApiError(404, 'notFound')
        return row['id']

    def _mark(self, member, code, **fields) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        with transaction(self.db) as conn:
            target = self._target(conn, member, code)
            conn.execute('INSERT OR IGNORE INTO invite_marks (owner_id, member_id, updated_at) VALUES (?,?,?)',
                         (member['id'], target, now_iso()))
            for k, v in fields.items():
                conn.execute(f'UPDATE invite_marks SET {k} = ?, updated_at = ? WHERE owner_id = ? AND member_id = ?',
                             (v, now_iso(), member['id'], target))
        return self.list(member)

    def note(self, member, body: dict) -> dict:
        text = str(body.get('note') or '').strip()
        if len(text) > NOTE_LIMIT:
            raise ApiError(400, 'badForm')
        return self._mark(member, body.get('code'), note=text)

    def hide(self, member, body: dict, hidden: bool = True) -> dict:
        return self._mark(member, body.get('code'), hidden=1 if hidden else 0)
