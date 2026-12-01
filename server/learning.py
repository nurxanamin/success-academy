"""Course progress on the server, the Academy certificate, and the learning statistics.

Progress used to live only in the member's browser; now each "completed" tick is stored here, so
the sponsor sees what each of their own invitees has done (Мои приглашения) and the admin sees the
totals. When every step of the course is completed the final exam opens (exam.py); passing it
gives the member a certificate with a number, which stays theirs even if a tick is removed later.
"""
from __future__ import annotations

from datetime import datetime, timedelta, timezone
from pathlib import Path

from store import ApiError, connect, now_iso, transaction

SCHEMA = """
CREATE TABLE IF NOT EXISTS lesson_progress (
  member_id INTEGER NOT NULL REFERENCES members(id),
  key       TEXT NOT NULL,
  done_at   TEXT NOT NULL,
  PRIMARY KEY (member_id, key)
);
CREATE TABLE IF NOT EXISTS lesson_watch (
  member_id INTEGER NOT NULL REFERENCES members(id),
  key       TEXT NOT NULL,
  first_at  TEXT NOT NULL,          -- first moment of playback (server clock)
  watched   REAL NOT NULL DEFAULT 0, -- seconds actually played (no skipping)
  duration  REAL NOT NULL DEFAULT 0,
  PRIMARY KEY (member_id, key)
);
CREATE TABLE IF NOT EXISTS certificates (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  member_id INTEGER NOT NULL UNIQUE REFERENCES members(id),
  number    TEXT NOT NULL UNIQUE,
  issued_at TEXT NOT NULL
);
"""


def course_keys() -> list[str]:
    """The steps that make up the progress: 4 intro videos and 27 modules (31). The two tests stay in the
    Academy as stages of the path but are not part of the progress or the certificate."""
    from admin import LESSON_KEYS, TEST_LESSONS
    return [k for k in LESSON_KEYS if k not in TEST_LESSONS]


def course_order() -> list[str]:
    """The order in which a new partner watches the course the first time: the 27 modules first, then the four
    intro lessons again (financial literacy, presentation, starting conditions, final meeting)."""
    keys = course_keys()
    return [k for k in keys if k.startswith('m')] + [k for k in keys if not k.startswith('m')]


def link_open(conn, member) -> bool:
    """May this member invite people with their referral link?
    The organiser's own cabinet (the test cabinet) always may; every other cabinet - the first generation too -
    only once the course is completed and the final exam passed (the certificate exists)."""
    if member is None:
        return False
    if member['account'] is not None:
        return True
    try:
        return bool(conn.execute('SELECT 1 FROM certificates WHERE member_id = ?', (member['id'],)).fetchone())
    except Exception:
        return False


def free_member(member) -> bool:
    """The organiser's own cabinet (the one opened from the admin panel) is the owner's test cabinet: no course
    restrictions there - lessons in any order, seeking at once, the exam at any time."""
    return bool(member) and member['account'] is not None


def full_name(r, p='') -> str:
    return ' '.join(x for x in (r[p + 'last_name'], r[p + 'first_name'], r[p + 'middle_name']) if x)


TEST_STEPS = {1: 'p1', 2: 'p-final'}      # test id -> course step completed by taking the test yourself
WATCH_SHARE = 0.9                          # a video lesson counts when 90 % of it has been played
REAL_TIME_SHARE = 0.45                     # ... and at least this share of its length has passed in real time (2x speed ok)


class Learning:
    def __init__(self, db: Path, test_mode: bool = False):
        self.db, self.test_mode = db, test_mode
        self.exam = None                      # set by the Exam module (it needs this object too)
        conn = connect(db)
        try:
            conn.executescript(SCHEMA)
        finally:
            conn.close()

    # ------------------------------------------------------------ member's own progress
    def _state(self, conn, member_id: int) -> dict:
        keys = set(course_keys())
        done = {r['key']: r['done_at'] for r in conn.execute(
            'SELECT key, done_at FROM lesson_progress WHERE member_id = ?', (member_id,)) if r['key'] in keys}
        cert = conn.execute('SELECT c.number, c.issued_at, m.last_name, m.first_name, m.middle_name FROM certificates c '
                            'JOIN members m ON m.id = c.member_id WHERE c.member_id = ?', (member_id,)).fetchone()
        watch = {r['key']: round(min(1.0, r['watched'] / r['duration']) * 100) if r['duration'] else 0
                 for r in conn.execute('SELECT key, watched, duration FROM lesson_watch WHERE member_id = ?', (member_id,))}
        me = conn.execute('SELECT * FROM members WHERE id = ?', (member_id,)).fetchone()
        exam = self.exam.summary(conn, member_id) if self.exam else None
        return {'done': done, 'total': len(keys), 'watch': watch, 'linkOpen': link_open(conn, me), 'order': course_order(),
                'exam': exam, 'free': free_member(me),
                'certificate': {'number': cert['number'], 'issuedAt': cert['issued_at'], 'name': full_name(cert),
                                'firstName': cert['first_name'] or '', 'lastName': cert['last_name'] or ''} if cert else None}

    def course_done(self, conn, member_id: int) -> bool:
        count = conn.execute('SELECT COUNT(*) FROM lesson_progress WHERE member_id = ? AND key IN (%s)'
                             % ','.join('?' * len(course_keys())), (member_id, *course_keys())).fetchone()[0]
        return count >= len(course_keys())

    def complete(self, conn, member_id: int, keys, account: str) -> bool:
        """Mark course steps done (inside the caller's transaction). The certificate comes from the exam."""
        for k in keys:
            conn.execute('INSERT OR IGNORE INTO lesson_progress (member_id, key, done_at) VALUES (?,?,?)', (member_id, k, now_iso()))
        return False

    def issue_certificate(self, conn, member_id: int, account: str) -> bool:
        """The certificate after a passed exam (inside the caller's transaction); False if it already exists."""
        if conn.execute('SELECT 1 FROM certificates WHERE member_id = ?', (member_id,)).fetchone():
            return False
        cur = conn.execute("INSERT INTO certificates (member_id, number, issued_at) VALUES (?, '', ?)", (member_id, now_iso()))
        number = f'{datetime.now(timezone.utc).year}-{cur.lastrowid:05d}'
        conn.execute('UPDATE certificates SET number = ? WHERE id = ?', (number, cur.lastrowid))
        conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                     (now_iso(), account, 'certificate', member_id, number))
        return True

    def watch(self, member, body: dict) -> dict:
        """Playback report from the lesson player: the lesson counts only after the video was really watched."""
        if not member:
            raise ApiError(401, 'restricted')
        from admin import TEST_LESSONS
        key = body.get('key')
        try:
            watched, duration = float(body.get('watched')), float(body.get('duration'))
        except (TypeError, ValueError):
            raise ApiError(400, 'badForm')
        if key not in course_keys() or key in TEST_LESSONS or not 20 <= duration <= 6 * 3600 or watched < 0:
            raise ApiError(400, 'badForm')
        new_cert = False
        with transaction(self.db) as conn:
            done = {r['key'] for r in conn.execute('SELECT key FROM lesson_progress WHERE member_id = ?', (member['id'],))}
            order = course_order()
            certified = conn.execute('SELECT 1 FROM certificates WHERE member_id = ?', (member['id'],)).fetchone()
            # the first viewing goes strictly in order; after the course and the exam (certificate) every video is free,
            # in every site language (progress is kept per lesson, not per language)
            if key not in done and not set(order) <= done and not free_member(member) and not certified:
                nxt = next(k for k in order if k not in done)
                if nxt != key:
                    raise ApiError(409, 'outOfOrder')
            row = conn.execute('SELECT * FROM lesson_watch WHERE member_id = ? AND key = ?', (member['id'], key)).fetchone()
            if not row:
                conn.execute('INSERT INTO lesson_watch (member_id, key, first_at, watched, duration) VALUES (?,?,?,0,?)',
                             (member['id'], key, now_iso(), duration))
                first = datetime.now(timezone.utc)
                best = 0.0
            else:
                first = datetime.fromisoformat(row['first_at'].replace('Z', '+00:00'))
                best = row['watched']
            best = max(best, min(watched, duration))
            conn.execute('UPDATE lesson_watch SET watched = ?, duration = ? WHERE member_id = ? AND key = ?',
                         (best, duration, member['id'], key))
            elapsed = (datetime.now(timezone.utc) - first).total_seconds()
            if best >= WATCH_SHARE * duration and elapsed >= REAL_TIME_SHARE * duration:
                new_cert = self.complete(conn, member['id'], [key], f'member:{member["id"]}')
            conn.execute('UPDATE members SET last_active_at = ? WHERE id = ?', (now_iso(), member['id']))
            out = self._state(conn, member['id'])
        out['newCertificate'] = new_cert
        return out

    def admin_set(self, member_id: int, body: dict, account: str) -> dict:
        """The admin counts a step (e.g. a final meeting held in person) or takes it back."""
        key = body.get('key')
        if key not in course_keys():
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            if not conn.execute('SELECT 1 FROM members WHERE id = ?', (member_id,)).fetchone():
                raise ApiError(404, 'notFound')
            if body.get('done') is False:
                conn.execute('DELETE FROM lesson_progress WHERE member_id = ? AND key = ?', (member_id, key))
            else:
                self.complete(conn, member_id, [key], account)
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), account, 'progress', member_id, f'{key}={"0" if body.get("done") is False else "1"}'))
            return self._state(conn, member_id)

    def get(self, member) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        conn = connect(self.db)
        try:
            return self._state(conn, member['id'])
        finally:
            conn.close()

    def set(self, member, body: dict) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        if not self.test_mode:                 # progress comes from watching the videos and taking the tests
            raise ApiError(403, 'restricted')
        keys = body.get('keys') if isinstance(body.get('keys'), list) else [body.get('key')]
        keys = [k for k in keys if k in course_keys()]          # the tests are not steps of the progress
        if not keys or len(keys) > 100:
            raise ApiError(400, 'badForm')
        done = body.get('done', True) is not False
        new_cert = False
        with transaction(self.db) as conn:
            for k in keys:
                if done:
                    conn.execute('INSERT OR IGNORE INTO lesson_progress (member_id, key, done_at) VALUES (?,?,?)',
                                 (member['id'], k, now_iso()))
                else:
                    conn.execute('DELETE FROM lesson_progress WHERE member_id = ? AND key = ?', (member['id'], k))
            conn.execute('UPDATE members SET last_active_at = ? WHERE id = ?', (now_iso(), member['id']))
            out = self._state(conn, member['id'])
        out['newCertificate'] = new_cert
        return out

    # ------------------------------------------------------------ the sponsor's view of invitees
    def for_members(self, conn, ids: list[int]) -> dict:
        if not ids:
            return {}
        keys = course_keys()
        marks = ','.join('?' * len(ids))
        out = {i: {'done': [], 'last': None, 'certificate': None} for i in ids}
        for r in conn.execute(f'SELECT member_id, key, done_at FROM lesson_progress WHERE member_id IN ({marks}) '
                              'ORDER BY done_at', ids):
            if r['key'] in keys:
                out[r['member_id']]['done'].append(r['key'])
                out[r['member_id']]['last'] = r['done_at']
        for r in conn.execute(f'SELECT member_id, number, issued_at FROM certificates WHERE member_id IN ({marks})', ids):
            out[r['member_id']]['certificate'] = {'number': r['number'], 'issuedAt': r['issued_at']}
        return {i: {'doneKeys': v['done'], 'done': len(v['done']), 'total': len(keys), 'lastDoneAt': v['last'],
                    'certificate': v['certificate']} for i, v in out.items()}

    # ------------------------------------------------------------ admin charts
    def charts(self) -> dict:
        conn = connect(self.db)
        try:
            today = datetime.now(timezone.utc).date()
            start = today - timedelta(days=29)
            per_day = {r['d']: r['n'] for r in conn.execute(
                'SELECT substr(created_at, 1, 10) AS d, COUNT(*) AS n FROM members WHERE substr(created_at, 1, 10) >= ? GROUP BY d',
                (start.isoformat(),))}
            days = [{'date': (start + timedelta(days=i)).isoformat(), 'count': per_day.get((start + timedelta(days=i)).isoformat(), 0)}
                    for i in range(30)]
            countries = [{'country': r['country'] or '', 'count': r['n']} for r in conn.execute(
                "SELECT COALESCE(NULLIF(country, ''), '') AS country, COUNT(*) AS n FROM members GROUP BY country ORDER BY n DESC LIMIT 10")]
            since = (today - timedelta(days=29)).isoformat()
            top = [{'id': r['id'], 'name': full_name(r), 'count': r['n']} for r in conn.execute(
                '''SELECT s.id, s.last_name, s.first_name, s.middle_name, COUNT(*) AS n FROM members m JOIN members s ON s.id = m.sponsor_id
                   WHERE substr(m.created_at, 1, 10) >= ? GROUP BY s.id ORDER BY n DESC, s.id LIMIT 10''', (since,))]
            total = conn.execute('SELECT COUNT(*) FROM members').fetchone()[0]
            keys = course_keys()
            marks = ','.join('?' * len(keys))
            counts = [r[0] for r in conn.execute(
                f'SELECT COUNT(*) FROM lesson_progress WHERE key IN ({marks}) GROUP BY member_id', keys)]
            certified = conn.execute('SELECT COUNT(*) FROM certificates').fetchone()[0]
            buckets = [0, 0, 0, 0, 0]          # not started, 1-25 %, 26-50 %, 51-99 %, finished
            buckets[0] = total - len(counts)
            for c in counts:
                p = c / len(keys)
                buckets[1 if p <= .25 else 2 if p <= .5 else 3 if p < 1 else 4] += 1
            avg = round(100 * sum(counts) / (len(keys) * total)) if total else 0
            return {'days': days, 'countries': countries, 'topSponsors': top,
                    'learning': {'members': total, 'started': len(counts), 'certified': certified, 'avgPercent': avg,
                                 'buckets': buckets}}
        finally:
            conn.close()
