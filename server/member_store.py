"""The member's own working lists kept on the server: the contact list and the calendar.

They used to live only in one browser; now they follow the member to every device. Each list is
stored as one JSON document per member ('contacts', 'events'); the last saved version wins.
"""
from __future__ import annotations

import json
from pathlib import Path

from store import ApiError, connect, now_iso, transaction

NAMES = ('contacts', 'events')
MAX_ITEMS, MAX_BYTES = 2000, 3_000_000   # contacts carry their call notes (up to 30 x 500 chars each)


class MemberStore:
    def __init__(self, db: Path):
        self.db = db
        with transaction(db) as conn:
            conn.execute('''CREATE TABLE IF NOT EXISTS member_store (
                member_id  INTEGER NOT NULL REFERENCES members(id),
                name       TEXT NOT NULL,
                data       TEXT NOT NULL,
                updated_at TEXT NOT NULL,
                PRIMARY KEY (member_id, name))''')

    def get(self, member) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        conn = connect(self.db)
        try:
            rows = {r['name']: r for r in conn.execute('SELECT * FROM member_store WHERE member_id = ?', (member['id'],))}
        finally:
            conn.close()
        return {n: {'items': json.loads(rows[n]['data']), 'updatedAt': rows[n]['updated_at']} if n in rows else None for n in NAMES}

    def put(self, member, body: dict) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        name, items = body.get('name'), body.get('items')
        if name not in NAMES or not isinstance(items, list) or len(items) > MAX_ITEMS or \
                any(not isinstance(x, dict) for x in items):
            raise ApiError(400, 'badForm')
        data = json.dumps(items, ensure_ascii=False)
        if len(data.encode('utf-8')) > MAX_BYTES:
            raise ApiError(413, 'badForm')
        at = now_iso()
        with transaction(self.db) as conn:
            conn.execute('INSERT OR REPLACE INTO member_store (member_id, name, data, updated_at) VALUES (?,?,?,?)',
                         (member['id'], name, data, at))
        return {'ok': True, 'updatedAt': at}
