"""Candidate tests over the server: personal test links, answers from any device, scored on the server.

Scores never come from the browser: the candidate sends the chosen option numbers and the
server applies the score tables below (they mirror initialTests in the original page).
"""
from __future__ import annotations

import json
import secrets
import sqlite3
from pathlib import Path

from store import ApiError, Store, connect, fold, now_iso, request_key, transaction

TESTS = {
    1: {'name': 'Uyğunluq testi', 'scores': [[1, 2, 3, 4]] * 4},
    2: {'name': 'Yekun test', 'scores': [[0, 4, 0, 0], [0, 0, 4, 0], [0, 0, 0, 4], [4, 3, 2, 1], [4, 3, 2, 1],
                                         [4, 3, 2, 1], [4, 3, 2, 1], [4, 3, 2, 1], [4, 3, 2, 1]]},   # q8: 2 000 / 1 000 / 500 / 200 $ since 2026-12-15
}

REELS = (0, 1, 2, 3)    # 1 network entrepreneurs, 2 ordinary people, 3 students (videos: lesson keys r1..r3)

SCHEMA = """
CREATE TABLE IF NOT EXISTS test_links (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  token           TEXT NOT NULL UNIQUE,
  test_id         INTEGER NOT NULL,
  owner_member_id INTEGER REFERENCES members(id),   -- the participant who sent the test
  issuer          TEXT NOT NULL,                    -- 'member:<id>' or 'admin:<account>'
  request_key     TEXT NOT NULL,
  created_at      TEXT NOT NULL,
  used_at         TEXT,
  UNIQUE (issuer, request_key)
);
CREATE TABLE IF NOT EXISTS test_results (
  id              INTEGER PRIMARY KEY AUTOINCREMENT,
  link_id         INTEGER NOT NULL UNIQUE REFERENCES test_links(id),
  test_id         INTEGER NOT NULL,
  owner_member_id INTEGER REFERENCES members(id),
  candidate_name  TEXT NOT NULL,
  candidate_phone TEXT NOT NULL,
  answers         TEXT NOT NULL,                    -- JSON: [{question, option, questionAz, optionAz, pick, score}]
  score           INTEGER NOT NULL,
  max_score       INTEGER NOT NULL,
  lang            TEXT NOT NULL DEFAULT '',
  created_at      TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS test_results_owner ON test_results(owner_member_id, id);
"""


def _short(value, limit):
    if value is None:
        return ''
    if not isinstance(value, str):
        raise ApiError(400, 'badForm')
    return value.strip()[:limit]


class Quiz:
    def __init__(self, db: Path, learning=None):
        self.db, self.learning = db, learning
        conn = connect(db)
        try:
            conn.executescript(SCHEMA)
            if 'owner_hidden' not in {r[1] for r in conn.execute('PRAGMA table_info(test_results)')}:
                # the sender removed the result from their own list (the admin panel still has it)
                conn.execute('ALTER TABLE test_results ADD COLUMN owner_hidden INTEGER NOT NULL DEFAULT 0')
                conn.commit()
            if 'self_take' not in {r[1] for r in conn.execute('PRAGMA table_info(test_links)')}:
                conn.execute('ALTER TABLE test_links ADD COLUMN self_take INTEGER NOT NULL DEFAULT 0')
                conn.commit()
            if 'reel' not in {r[1] for r in conn.execute('PRAGMA table_info(test_links)')}:
                # a link sent from a home-page invitation video (1..3): the person watches it first, then takes the test
                conn.execute('ALTER TABLE test_links ADD COLUMN reel INTEGER NOT NULL DEFAULT 0')
                conn.commit()
            if 'watch_pct' not in {r[1] for r in conn.execute('PRAGMA table_info(test_links)')}:
                # how far the person watched the invitation video (0..100), when they opened it, when last seen watching
                conn.execute('ALTER TABLE test_links ADD COLUMN watch_pct INTEGER NOT NULL DEFAULT 0')
                conn.execute('ALTER TABLE test_links ADD COLUMN opened_at TEXT')
                conn.execute('ALTER TABLE test_links ADD COLUMN watched_at TEXT')
                conn.commit()
        finally:
            conn.close()

    @staticmethod
    def _sender(conn, sess, bearer):
        """(member row or None, issuer) of whoever is sending a test; raises if nobody is signed in."""
        member = Store._member_by_key(conn, bearer) or Store._member_by_account(conn, sess and sess['account'])
        if member:
            if member['status'] == 'blocked':
                raise ApiError(403, 'accountBlocked')       # blocked by the admin: no cabinet any more
            return member, f"member:{member['id']}"
        if sess and sess['admin']:
            return None, f"admin:{sess['account']}"
        raise ApiError(403 if sess or bearer else 401, 'restricted')

    def _sender_conn(self, sess, bearer):
        """_sender with its own connection: (member row or None, asker id)."""
        conn = connect(self.db)
        try:
            return self._sender(conn, sess, bearer)
        finally:
            conn.close()

    # ------------------------------------------------------------ sender
    def create_link(self, sess, bearer, body) -> dict:
        test_id = body.get('testId')
        if test_id not in TESTS:
            raise ApiError(400, 'badForm')
        reel = body.get('reel') or 0
        if reel not in REELS or (reel and test_id != 1):
            raise ApiError(400, 'badForm')
        req = request_key(body, 'requestKey')
        with transaction(self.db) as conn:
            member, issuer = self._sender(conn, sess, bearer)
            same = conn.execute('SELECT * FROM test_links WHERE issuer = ? AND request_key = ?', (issuer, req)).fetchone()
            if same:
                return {'token': same['token']}
            token = secrets.token_urlsafe(18)
            conn.execute('INSERT INTO test_links (token, test_id, owner_member_id, issuer, request_key, created_at, self_take, reel) '
                         'VALUES (?,?,?,?,?,?,?,?)', (token, test_id, member['id'] if member else None, issuer, req, now_iso(),
                                                      1 if body.get('self') is True and member else 0, reel))
            if member:
                conn.execute('UPDATE members SET last_active_at = ? WHERE id = ?', (now_iso(), member['id']))
            return {'token': token}

    def my_links(self, sess, bearer) -> dict:
        conn = connect(self.db)
        try:
            member, issuer = self._sender(conn, sess, bearer)
            rows = conn.execute('''SELECT l.*, r.candidate_name, r.score, r.max_score FROM test_links l
                                   LEFT JOIN test_results r ON r.link_id = l.id WHERE l.issuer = ? ORDER BY l.id DESC LIMIT 200''',
                                (issuer,)).fetchall()
            out = []
            for r in rows:
                row = {'token': r['token'], 'testId': r['test_id'], 'createdAt': r['created_at'], 'used': bool(r['used_at']), 'reel': r['reel']}
                if r['reel']:
                    row.update(watchPct=r['watch_pct'], openedAt=r['opened_at'], watchedAt=r['watched_at'], usedAt=r['used_at'],
                               name=r['candidate_name'] or '', score=r['score'], max=r['max_score'])
                out.append(row)
            return {'rows': out}
        finally:
            conn.close()

    def my_results(self, sess, bearer) -> dict:
        conn = connect(self.db)
        try:
            member, issuer = self._sender(conn, sess, bearer)
            rows = conn.execute("""SELECT r.*, l.reel FROM test_results r JOIN test_links l ON l.id = r.link_id
                                   WHERE l.issuer = ? AND r.owner_hidden = 0 ORDER BY r.id DESC LIMIT 500""", (issuer,)).fetchall()
            return {'rows': [self.result_row(r) for r in rows]}
        finally:
            conn.close()

    def hide_result(self, sess, bearer, body) -> dict:
        """The sender deletes a result from «Результаты тестирования» (only their own; the admin keeps it)."""
        rid = body.get('id')
        if not isinstance(rid, int) or isinstance(rid, bool):
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            member, issuer = self._sender(conn, sess, bearer)
            row = conn.execute('SELECT r.id FROM test_results r JOIN test_links l ON l.id = r.link_id '
                               'WHERE r.id = ? AND l.issuer = ?', (rid, issuer)).fetchone()
            if not row:
                raise ApiError(404, 'notFound')
            conn.execute('UPDATE test_results SET owner_hidden = 1 WHERE id = ?', (rid,))
        return self.my_results(sess, bearer)

    # ------------------------------------------------------------ candidate
    def take(self, token) -> dict:
        conn = connect(self.db)
        try:
            link = self._link(conn, token)
            return {'testId': link['test_id'], 'used': bool(link['used_at']), 'reel': link['reel']}
        finally:
            conn.close()

    def watch(self, body) -> dict:
        """The person who opened an invitation-video link reports how far they watched (the sender sees it)."""
        pct = body.get('pct')
        if not isinstance(pct, int) or isinstance(pct, bool) or not 0 <= pct <= 100:
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            link = self._link(conn, body.get('token'))
            if not link['reel']:
                raise ApiError(400, 'badForm')
            now = now_iso()
            conn.execute('UPDATE test_links SET watch_pct = MAX(watch_pct, ?), opened_at = COALESCE(opened_at, ?), watched_at = ? '
                         'WHERE id = ?', (pct, now, now, link['id']))
        return {'ok': True}

    @staticmethod
    def _link(conn, token):
        if not isinstance(token, str) or not 8 <= len(token) <= 100:
            raise ApiError(404, 'invalidReferral')
        link = conn.execute('SELECT * FROM test_links WHERE token = ?', (token,)).fetchone()
        if not link:
            raise ApiError(404, 'invalidReferral')
        return link

    def submit(self, body) -> dict:
        name = _short(body.get('name'), 120)
        phone = _short(body.get('phone'), 100)        # the candidate gives only name and surname now; kept if sent
        if len(name) < 2 or body.get('consent') is not True:
            raise ApiError(400, 'badForm')
        picks = body.get('picks')
        texts = body.get('texts') or []
        lang = _short(body.get('lang'), 5)
        if not isinstance(texts, list):
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            link = self._link(conn, body.get('token'))
            if link['used_at']:
                raise ApiError(409, 'inviteUsed')
            if link['reel'] and len(phone) < 5:               # after an invitation video the phone is required
                raise ApiError(400, 'badForm')
            table = TESTS[link['test_id']]['scores']
            if not isinstance(picks, list) or len(picks) != len(table) or \
                    any(not isinstance(p, int) or isinstance(p, bool) or not 0 <= p < len(row) for p, row in zip(picks, table)):
                raise ApiError(400, 'badForm')
            answers = []
            for i, (pick, row) in enumerate(zip(picks, table)):
                t = texts[i] if i < len(texts) and isinstance(texts[i], dict) else {}
                answers.append({
                    'question': _short(t.get('q'), 1000) or f'Sual {i + 1}', 'option': _short(t.get('o'), 1000) or 'ABCD'[pick],
                    'questionAz': _short(t.get('qAz'), 1000), 'optionAz': _short(t.get('oAz'), 1000),
                    'pick': pick, 'score': row[pick],
                })
            score, max_score = sum(a['score'] for a in answers), sum(max(r) for r in table)
            conn.execute('UPDATE test_links SET used_at = ? WHERE id = ?', (now_iso(), link['id']))
            conn.execute("""INSERT INTO test_results (link_id, test_id, owner_member_id, candidate_name, candidate_phone, answers,
                            score, max_score, lang, created_at) VALUES (?,?,?,?,?,?,?,?,?,?)""",
                         (link['id'], link['test_id'], link['owner_member_id'], name, phone,
                          json.dumps(answers, ensure_ascii=False), score, max_score, lang, now_iso()))
        return {'ok': True}   # the candidate never sees the score

    # ------------------------------------------------------------ shaping / admin
    @staticmethod
    def result_row(r, sender=None) -> dict:
        data = {'id': r['id'], 'testId': r['test_id'], 'testName': TESTS[r['test_id']]['name'], 'name': r['candidate_name'],
                'phone': r['candidate_phone'], 'answers': json.loads(r['answers']), 'score': r['score'], 'max': r['max_score'],
                'lang': r['lang'], 'createdAt': r['created_at'], 'reel': (r['reel'] or 0) if 'reel' in r.keys() else 0}
        if sender is not None:
            data['sender'] = sender
        return data

    def admin_results(self, q: dict) -> dict:
        where, args = [], []
        if q.get('test') in ('1', '2'):
            where.append('r.test_id = ?')
            args.append(int(q['test']))
        if q.get('member', '').isdigit():
            where.append('r.owner_member_id = ?')
            args.append(int(q['member']))
        text = fold((q.get('q') or '').strip())
        if text:
            where.append('(fold(r.candidate_name) LIKE ? OR fold(r.candidate_phone) LIKE ? OR fold(m.last_name) LIKE ? OR fold(m.first_name) LIKE ?)')
            args += [f'%{text}%'] * 4
        sql = """SELECT r.*, l.reel, m.id AS m_id, m.last_name, m.first_name, m.middle_name FROM test_results r
                 LEFT JOIN test_links l ON l.id = r.link_id LEFT JOIN members m ON m.id = r.owner_member_id"""
        if where:
            sql += ' WHERE ' + ' AND '.join(where)
        conn = connect(self.db)
        try:
            rows = conn.execute(sql + ' ORDER BY r.id DESC LIMIT 1000', args).fetchall()
            total = conn.execute('SELECT COUNT(*) FROM test_results').fetchone()[0]
            open_links = conn.execute('SELECT COUNT(*) FROM test_links WHERE used_at IS NULL').fetchone()[0]
        finally:
            conn.close()
        return {'total': total, 'openLinks': open_links, 'rows': [self.result_row(r, self._sender_info(r)) for r in rows]}

    @staticmethod
    def _sender_info(r):
        if not r['m_id']:
            return {'id': None, 'name': 'Administrator'}
        return {'id': r['m_id'], 'name': ' '.join(p for p in (r['last_name'], r['first_name'], r['middle_name']) if p)}

    def admin_result(self, result_id: int) -> dict:
        conn = connect(self.db)
        try:
            r = conn.execute("""SELECT r.*, l.reel, m.id AS m_id, m.last_name, m.first_name, m.middle_name FROM test_results r
                                LEFT JOIN test_links l ON l.id = r.link_id LEFT JOIN members m ON m.id = r.owner_member_id
                                WHERE r.id = ?""", (result_id,)).fetchone()
        finally:
            conn.close()
        if not r:
            raise ApiError(404, 'notFound')
        return self.result_row(r, self._sender_info(r))
