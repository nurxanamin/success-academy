"""The member's own profile in the cabinet: profile photo and the data given at registration.

Every personal field can be changed by the member: the invitation tree, the admin panel, test results,
notifications and searches all refer to a member by the internal id, and read names and contacts live
from the member's row, so a change shows up everywhere at once. The same validation as in the admin
panel applies (a phone number may belong to one member only, WhatsApp or Telegram is required, ...);
each change is written to the audit log.

Not changeable: the sponsor (it is the member's place in the tree), the member code (used in links)
and the registration date.
"""
from __future__ import annotations

from pathlib import Path

from store import ApiError, connect, now_iso, public_member, transaction

PHOTO_EXT = {'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'png': 'image/png', 'webp': 'image/webp'}
PHOTO_LIMIT = 5 * 1024 * 1024
LOCKED = ('sponsor', 'code', 'createdAt')


class Profile:
    def __init__(self, db: Path, media: Path, admin):
        self.db, self.media, self.admin = db, media, admin
        with transaction(db) as conn:
            if 'photo' not in {r[1] for r in conn.execute('PRAGMA table_info(members)')}:
                conn.execute('ALTER TABLE members ADD COLUMN photo TEXT')

    def get(self, member) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        conn = connect(self.db)
        try:
            row = conn.execute('SELECT * FROM members WHERE id = ?', (member['id'],)).fetchone()
            sp = conn.execute('SELECT last_name, first_name, middle_name FROM members WHERE id = ?',
                              (row['sponsor_id'],)).fetchone() if row['sponsor_id'] else None
        finally:
            conn.close()
        out = public_member(row)
        out.update({'createdAt': row['created_at'], 'locked': list(LOCKED),
                    'hasPassword': bool(row['password_hash']) if 'password_hash' in row.keys() else False,
                    'sponsor': ' '.join(x for x in (sp['last_name'], sp['first_name'], sp['middle_name']) if x) if sp else ''})
        return out

    def update(self, member, body: dict) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        from admin import EDITABLE
        data = {k: v for k, v in body.items() if k in EDITABLE}
        for k in ('birthDate', 'country'):              # required at registration, so they stay required
            if k in data and not str(data[k]).strip():
                raise ApiError(400, 'badForm')
        if data:
            self.admin.update_member(member['id'], data, f'member:{member["id"]}')
        return self.get(member)

    def set_photo(self, member, rfile, length: int, filename: str) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        stored, _, _ = self.admin.save_upload(rfile, length, filename, PHOTO_EXT, PHOTO_LIMIT)
        self._replace(member['id'], stored)
        return self.get(member)

    def delete_photo(self, member) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        self._replace(member['id'], None)
        return self.get(member)

    def _replace(self, member_id: int, stored):
        with transaction(self.db) as conn:
            old = conn.execute('SELECT photo FROM members WHERE id = ?', (member_id,)).fetchone()['photo']
            conn.execute('UPDATE members SET photo = ? WHERE id = ?', (stored, member_id))
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), f'member:{member_id}', 'photo', member_id, 'set' if stored else 'removed'))
        if old and old != stored:
            try:
                (self.media / old).unlink()
            except OSError:
                pass

    def media_info(self, stored: str):
        conn = connect(self.db)
        try:
            row = conn.execute('SELECT 1 FROM members WHERE photo = ?', (stored or '',)).fetchone()
        finally:
            conn.close()
        path = self.media / (stored or '_')
        if not row or not path.is_file():
            return None
        ext = stored.rsplit('.', 1)[1]
        return path, PHOTO_EXT[ext], f'photo.{ext}', True
