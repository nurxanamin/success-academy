"""Notifications from the admin panel to members of the Academy.

The admin writes a message (text and/or a picture) and sends it to every member or to chosen ones
(found by name, phone, messenger, e-mail, code or by their sponsor; a member's whole team can be added
at once). Each recipient gets one row in notice_recipients: `shown_at` is set when the member has seen
the notice as a pop-up, so a new notice pops up once and afterwards lives in the cabinet's
"Notifications" list.
"""
from __future__ import annotations

import re
from pathlib import Path

from store import ApiError, connect, fold, now_iso, transaction

SCHEMA = """
CREATE TABLE IF NOT EXISTS notices (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  title       TEXT NOT NULL DEFAULT '',
  body        TEXT NOT NULL DEFAULT '',
  image       TEXT,                    -- stored file name in the media folder
  image_name  TEXT,
  audience    TEXT NOT NULL,           -- 'all' | 'selected'
  account     TEXT NOT NULL,
  created_at  TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS notice_recipients (
  notice_id  INTEGER NOT NULL REFERENCES notices(id) ON DELETE CASCADE,
  member_id  INTEGER NOT NULL REFERENCES members(id),
  shown_at   TEXT,
  PRIMARY KEY (notice_id, member_id)
);
CREATE INDEX IF NOT EXISTS notice_recipients_member ON notice_recipients(member_id, notice_id);
CREATE TABLE IF NOT EXISTS notice_images (
  stored     TEXT PRIMARY KEY,         -- uploaded picture, attached to a notice when it is sent
  name       TEXT NOT NULL,
  created_at TEXT NOT NULL
);
"""

STORED_RE = re.compile(r'^[0-9a-f]{32}\.(?:jpg|jpeg|png|webp)$')
MIME = {'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'png': 'image/png', 'webp': 'image/webp'}
TITLE_LIMIT, BODY_LIMIT, MAX_IDS = 200, 5000, 20000


def _name(r) -> str:
    return ' '.join(x for x in (r['last_name'], r['first_name'], r['middle_name']) if x)


class Notices:
    def __init__(self, db: Path, media: Path):
        self.db, self.media = db, media
        conn = connect(db)
        try:
            conn.executescript(SCHEMA)
        finally:
            conn.close()

    # ------------------------------------------------------------------ admin
    def add_image(self, stored: str, name: str) -> dict:
        with transaction(self.db) as conn:
            conn.execute('INSERT INTO notice_images (stored, name, created_at) VALUES (?,?,?)', (stored, name, now_iso()))
        return {'image': stored, 'url': '/media/' + stored, 'name': name}

    def recipients(self, q: dict) -> dict:
        """Members matching a search over their own and their sponsor's details (for choosing recipients)."""
        text = fold((q.get('q') or '').strip())
        if len(text) < 1:
            return {'rows': []}
        like, digits = f'%{text}%', re.sub(r'[^0-9]', '', text)
        own = ['m.last_name', 'm.first_name', 'm.middle_name', 'm.phone', 'm.whatsapp', 'm.telegram',
               'm.instagram', 'm.tiktok', 'm.facebook', 'm.email', 'm.code']
        spons = ['s.last_name', 's.first_name', 's.middle_name', 's.phone', 's.code']
        full = "fold(m.last_name || ' ' || m.first_name || ' ' || m.middle_name)"
        full2 = "fold(m.first_name || ' ' || m.last_name)"
        where = ' OR '.join(f'fold({f}) LIKE ?' for f in own + spons) + f' OR {full} LIKE ? OR {full2} LIKE ?'
        args = [like] * (len(own) + len(spons) + 2)
        if len(digits) >= 3:
            where += ' OR m.phone_digits LIKE ? OR s.phone_digits LIKE ?'
            args += [f'%{digits}%'] * 2
        conn = connect(self.db)
        try:
            rows = conn.execute(
                'SELECT m.id, m.last_name, m.first_name, m.middle_name, m.phone, m.code, m.status, '
                's.last_name AS s_last, s.first_name AS s_first, '
                '(SELECT COUNT(*) FROM members c WHERE c.sponsor_id = m.id) AS direct '
                'FROM members m LEFT JOIN members s ON s.id = m.sponsor_id '
                f'WHERE {where} ORDER BY m.last_name COLLATE NOCASE, m.first_name COLLATE NOCASE LIMIT 40', args).fetchall()
            out = []
            for r in rows:
                out.append({'id': r['id'], 'name': _name(r), 'phone': r['phone'], 'code': r['code'],
                            'status': r['status'], 'direct': r['direct'],
                            'team': self._team_size(conn, r['id']) if r['direct'] else 0,
                            'sponsor': ' '.join(x for x in (r['s_last'], r['s_first']) if x)})
            return {'rows': out}
        finally:
            conn.close()

    @staticmethod
    def _team(conn, member_id: int) -> list:
        return [r[0] for r in conn.execute(
            'WITH RECURSIVE t(id) AS (SELECT id FROM members WHERE sponsor_id = ? '
            'UNION SELECT m.id FROM members m JOIN t ON m.sponsor_id = t.id) SELECT id FROM t', (member_id,))]

    def _team_size(self, conn, member_id: int) -> int:
        return len(self._team(conn, member_id))

    @staticmethod
    def _ids(value) -> list:
        if value is None:
            return []
        if not isinstance(value, list) or len(value) > MAX_IDS:
            raise ApiError(400, 'badForm')
        out = []
        for v in value:
            if not isinstance(v, int) or isinstance(v, bool) or v <= 0:
                raise ApiError(400, 'badForm')
            out.append(v)
        return out

    def send(self, data: dict, account: str) -> dict:
        title = data.get('title') or ''
        body = data.get('text') or ''
        image = data.get('image') or ''
        audience = data.get('audience')
        if not all(isinstance(v, str) for v in (title, body, image)) or audience not in ('all', 'selected'):
            raise ApiError(400, 'badForm')
        title, body = title.strip()[:TITLE_LIMIT], body.strip()[:BODY_LIMIT]
        if not body and not image:
            raise ApiError(400, 'badForm')
        ids, teams = self._ids(data.get('ids')), self._ids(data.get('teams'))
        with transaction(self.db) as conn:
            image_name = None
            if image:
                row = conn.execute('SELECT name FROM notice_images WHERE stored = ?', (image,)).fetchone()
                if not row or not STORED_RE.match(image) or not (self.media / image).is_file():
                    raise ApiError(400, 'badFile')
                image_name = row['name']
            if audience == 'all':
                targets = [r[0] for r in conn.execute("SELECT id FROM members WHERE status = 'active'")]
            else:
                chosen = set(ids)
                for t in teams:
                    chosen.add(t)
                    chosen.update(self._team(conn, t))
                if not chosen:
                    raise ApiError(400, 'badForm')
                marks = ','.join('?' * len(chosen))
                targets = [r[0] for r in conn.execute(
                    f"SELECT id FROM members WHERE status = 'active' AND id IN ({marks})", list(chosen))]
            if not targets:
                raise ApiError(400, 'noRecipients')
            cur = conn.execute('INSERT INTO notices (title, body, image, image_name, audience, account, created_at) '
                               'VALUES (?,?,?,?,?,?,?)', (title, body, image or None, image_name, audience, account, now_iso()))
            nid = cur.lastrowid
            conn.executemany('INSERT INTO notice_recipients (notice_id, member_id) VALUES (?,?)', [(nid, m) for m in targets])
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), account, 'notice', None, f'#{nid} → {len(targets)}'))
        return {'id': nid, 'recipients': len(targets)}

    def sent(self, q: dict) -> dict:
        try:
            limit = min(max(int(q.get('limit') or 50), 1), 200)
        except ValueError:
            raise ApiError(400, 'badForm')
        conn = connect(self.db)
        try:
            rows = conn.execute(
                'SELECT n.*, COUNT(r.member_id) AS total, COUNT(r.shown_at) AS seen FROM notices n '
                'LEFT JOIN notice_recipients r ON r.notice_id = n.id GROUP BY n.id ORDER BY n.id DESC LIMIT ?', (limit,)).fetchall()
            out = []
            for r in rows:
                names = []
                if r['audience'] == 'selected':
                    names = [_name(m) for m in conn.execute(
                        'SELECT m.last_name, m.first_name, m.middle_name FROM notice_recipients x JOIN members m ON m.id = x.member_id '
                        'WHERE x.notice_id = ? ORDER BY m.last_name LIMIT 6', (r['id'],))]
                out.append({'id': r['id'], 'title': r['title'], 'text': r['body'],
                            'image': '/media/' + r['image'] if r['image'] else '', 'audience': r['audience'],
                            'createdAt': r['created_at'], 'total': r['total'], 'seen': r['seen'], 'names': names})
            return {'rows': out}
        finally:
            conn.close()

    def delete(self, nid: int, account: str) -> dict:
        with transaction(self.db) as conn:
            row = conn.execute('SELECT image FROM notices WHERE id = ?', (nid,)).fetchone()
            if not row:
                raise ApiError(404, 'notFound')
            conn.execute('DELETE FROM notice_recipients WHERE notice_id = ?', (nid,))
            conn.execute('DELETE FROM notices WHERE id = ?', (nid,))
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), account, 'notice-delete', None, f'#{nid}'))
            image = row['image']
            if image:
                conn.execute('DELETE FROM notice_images WHERE stored = ?', (image,))
        if image and STORED_RE.match(image) and (self.media / image).is_file():
            (self.media / image).unlink()
        return {'ok': True}

    # ------------------------------------------------------------------ member
    def for_member(self, member_id) -> dict:
        if not member_id:
            return {'rows': [], 'fresh': 0}
        conn = connect(self.db)
        try:
            rows = conn.execute(
                'SELECT n.id, n.title, n.body, n.image, n.created_at, r.shown_at FROM notice_recipients r '
                'JOIN notices n ON n.id = r.notice_id WHERE r.member_id = ? ORDER BY n.id DESC LIMIT 200', (member_id,)).fetchall()
        finally:
            conn.close()
        out = [{'id': r['id'], 'title': r['title'], 'text': r['body'], 'image': '/media/' + r['image'] if r['image'] else '',
                'createdAt': r['created_at'], 'shown': bool(r['shown_at'])} for r in rows]
        return {'rows': out, 'fresh': sum(1 for r in out if not r['shown'])}

    def mark_shown(self, member_id, data: dict) -> dict:
        if not member_id:
            raise ApiError(403, 'restricted')
        ids = self._ids((data or {}).get('ids'))
        if ids:
            with transaction(self.db) as conn:
                marks = ','.join('?' * len(ids))
                conn.execute(f'UPDATE notice_recipients SET shown_at = ? WHERE member_id = ? AND shown_at IS NULL '
                             f'AND notice_id IN ({marks})', [now_iso(), member_id] + ids)
        return {'ok': True}

    # ------------------------------------------------------------------ media
    def media_info(self, stored: str):
        if not STORED_RE.match(stored or ''):
            return None
        path = self.media / stored
        if not path.is_file():
            return None
        conn = connect(self.db)
        try:
            row = conn.execute('SELECT name FROM notice_images WHERE stored = ?', (stored,)).fetchone()
        finally:
            conn.close()
        if not row:
            return None
        return path, MIME[stored.rsplit('.', 1)[1]], row['name'], True
