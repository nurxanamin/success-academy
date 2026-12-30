"""Career ranks and their certificates.

The ladder itself (names, PV of the smaller branch, one-time awards) is shown to everyone on the «Карьера» page.
The admin ticks the ranks a member has reached; each ticked rank gives the member a certificate on their name
with its own number. Removing a tick takes the certificate away.
"""
from __future__ import annotations

from datetime import datetime, timezone
from pathlib import Path

from store import ApiError, connect, now_iso, transaction

RANKS = 11                                        # Star … World Star, Double World Star

SCHEMA = """
CREATE TABLE IF NOT EXISTS career_awards (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  member_id  INTEGER NOT NULL REFERENCES members(id),
  rank       INTEGER NOT NULL,                     -- 1 = Star … 11 = Double World Star
  number     TEXT NOT NULL DEFAULT '',
  issued_at  TEXT NOT NULL,
  issued_by  TEXT NOT NULL DEFAULT '',
  seen_at    TEXT,                                 -- the member saw the congratulations
  UNIQUE (member_id, rank)
);
"""


class Career:
    def __init__(self, db: Path):
        self.db = db
        conn = connect(db)
        try:
            conn.executescript(SCHEMA)
            conn.commit()
        finally:
            conn.close()

    @staticmethod
    def _awards(conn, member_id) -> list:
        rows = conn.execute('SELECT rank, number, issued_at, seen_at FROM career_awards WHERE member_id = ? ORDER BY rank',
                            (member_id,)).fetchall()
        return [{'rank': r['rank'], 'number': r['number'], 'issuedAt': r['issued_at'], 'seen': bool(r['seen_at'])} for r in rows]

    # ------------------------------------------------------------ the member
    def mine(self, member) -> dict:
        if not member:
            return {'awards': [], 'name': None}
        conn = connect(self.db)
        try:
            return {'awards': self._awards(conn, member['id']),
                    'firstName': member['first_name'] or '', 'lastName': member['last_name'] or ''}
        finally:
            conn.close()

    def seen(self, member) -> dict:
        if member:
            with transaction(self.db) as conn:
                conn.execute('UPDATE career_awards SET seen_at = ? WHERE member_id = ? AND seen_at IS NULL', (now_iso(), member['id']))
        return {'ok': True}

    # ------------------------------------------------------------ the admin
    def admin_get(self, member_id: int) -> list:
        conn = connect(self.db)
        try:
            return self._awards(conn, member_id)
        finally:
            conn.close()

    def admin_set(self, member_id: int, body: dict, account: str) -> dict:
        """body: {rank: 1..11, on: true|false} — one tick at a time."""
        rank, on = body.get('rank'), body.get('on')
        if not isinstance(rank, int) or isinstance(rank, bool) or not 1 <= rank <= RANKS or not isinstance(on, bool):
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            if not conn.execute('SELECT 1 FROM members WHERE id = ?', (member_id,)).fetchone():
                raise ApiError(404, 'notFound')
            have = conn.execute('SELECT id, number FROM career_awards WHERE member_id = ? AND rank = ?', (member_id, rank)).fetchone()
            if on and not have:
                # reaching a rank means every rank below it was passed: the member collects all those certificates too
                owned = {r[0] for r in conn.execute('SELECT rank FROM career_awards WHERE member_id = ?', (member_id,))}
                at, made = now_iso(), []
                for r in range(1, rank + 1):
                    if r in owned:
                        continue
                    cur = conn.execute("INSERT INTO career_awards (member_id, rank, number, issued_at, issued_by) VALUES (?,?,'',?,?)",
                                       (member_id, r, at, account))
                    number = f'C{r:02d}-{datetime.now(timezone.utc).year}-{cur.lastrowid:05d}'
                    conn.execute('UPDATE career_awards SET number = ? WHERE id = ?', (number, cur.lastrowid))
                    made.append(f'rank {r} · {number}')
                detail = ', '.join(made)
            elif not on and have:
                conn.execute('DELETE FROM career_awards WHERE id = ?', (have['id'],))
                detail = f'rank {rank} removed · {have["number"]}'
            else:
                detail = ''
            if detail:
                conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                             (now_iso(), account, 'career', member_id, detail))
            return {'career': self._awards(conn, member_id)}
