"""The final exam of the Academy: 30 questions, 4 options each, 1 point per correct answer.

The exam opens once every lesson of the course has been watched (4 intro lessons + 27 modules).
Passing (at least PASS_MARK of 30) issues the certificate, which in turn opens the referral link.
A failed attempt shows only the score; the exam can be taken again without limit.
After passing, the member may look through the questions with the correct answers marked.

The questions live in server/exam/<lang>.json (one file per site language, the same answer key in
all of them: the option ids end with the same suffix). The key never leaves the server before the
exam is passed.
"""
from __future__ import annotations

import json
import re
from pathlib import Path

from learning import free_member
from store import ApiError, connect, now_iso, public_member, transaction

PASS_MARK = 26
EXAM_DIR = Path(__file__).resolve().parent / 'exam'
LANGS = ('ru', 'az', 'en', 'tr', 'uk', 'ka', 'uz', 'kk', 'mn', 'ky')

SCHEMA = """
CREATE TABLE IF NOT EXISTS exam_attempts (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  member_id INTEGER NOT NULL REFERENCES members(id),
  lang      TEXT NOT NULL,
  score     INTEGER NOT NULL,
  total     INTEGER NOT NULL,
  passed    INTEGER NOT NULL,
  answers   TEXT NOT NULL,          -- {"<question number>": "<option suffix>"}
  at        TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS exam_attempts_member ON exam_attempts(member_id);
"""


def _suffix(option_id: str) -> str:
    return str(option_id or '').rsplit('-', 1)[-1]


def _load() -> dict:
    exams = {}
    for lang in LANGS:
        f = EXAM_DIR / f'{lang}.json'
        if f.is_file():
            exams[lang] = json.loads(f.read_text(encoding='utf-8'))
    return exams


class Exam:
    def __init__(self, db: Path, learning):
        self.db, self.learning = db, learning
        self.exams = _load()
        base = self.exams.get('ru') or next(iter(self.exams.values()), {'questions': []})
        self.key = {q['n']: _suffix(q['correct']) for q in base['questions']}     # question number -> correct suffix
        self.total = len(self.key)
        conn = connect(db)
        try:
            conn.executescript(SCHEMA)
            if 'admin_seen' not in {r[1] for r in conn.execute('PRAGMA table_info(exam_attempts)')}:
                # 0 = the admin panel has not shown this attempt yet (the "Passed the exam" tab counts them)
                conn.execute('ALTER TABLE exam_attempts ADD COLUMN admin_seen INTEGER NOT NULL DEFAULT 1')
        finally:
            conn.close()

    def admin_view(self, data: dict) -> dict:
        """The admin panel's exam block: the numbers, and the questions of one language with the correct answers."""
        lang = data.get('lang') if data.get('lang') in LANGS else 'ru'
        ex = self._exam(lang)
        conn = connect(self.db)
        try:
            row = conn.execute('SELECT COUNT(*) AS n, COUNT(DISTINCT member_id) AS people, '
                               'COUNT(DISTINCT CASE WHEN passed THEN member_id END) AS passed FROM exam_attempts').fetchone()
        finally:
            conn.close()
        return {'total': self.total, 'passMark': PASS_MARK, 'lang': lang, 'langs': sorted(self.exams),
                'title': ex.get('title', ''), 'attempts': row['n'], 'people': row['people'], 'passed': row['passed'],
                'questions': [{'n': q['n'], 'q': q['q'], 'lessonTitle': q.get('lessonTitle', ''), 'correct': q['correct'],
                               'options': [{'id': o['id'], 't': o['t']} for o in q['options']]} for q in ex['questions']]}

    # ------------------------------------------------------------ the admin panel: who took the exam
    @staticmethod
    def _contacts(r, p=''):
        keys = ('phone', 'whatsapp', 'telegram', 'instagram', 'tiktok', 'facebook', 'email', 'country', 'city')
        return {k: (r[p + k] if (p + k) in r.keys() else '') or '' for k in keys}

    def admin_attempts(self, data: dict) -> dict:
        """Every exam attempt, newest first, with the member's contacts, their level in the tree and their sponsor."""
        from admin import Admin, full_name
        only_passed = str(data.get('passed', '')) in ('1', 'true')
        conn = connect(self.db)
        try:
            _, _, depth, _ = Admin._structure(conn)
            unseen = conn.execute('SELECT COUNT(*) FROM exam_attempts WHERE admin_seen = 0').fetchone()[0]
            rows = conn.execute(f"""SELECT a.id AS a_id, a.score, a.total, a.passed, a.lang AS a_lang, a.at, a.admin_seen,
                       (SELECT COUNT(*) FROM exam_attempts x WHERE x.member_id = a.member_id AND x.id <= a.id) AS attempt_no,
                       m.*, s.id AS s_id, s.last_name AS s_last_name, s.first_name AS s_first_name, s.middle_name AS s_middle_name,
                       s.phone AS s_phone, s.whatsapp AS s_whatsapp, s.telegram AS s_telegram, s.instagram AS s_instagram,
                       s.tiktok AS s_tiktok, s.facebook AS s_facebook, s.email AS s_email, s.country AS s_country, s.city AS s_city
                FROM exam_attempts a JOIN members m ON m.id = a.member_id LEFT JOIN members s ON s.id = m.sponsor_id
                {'WHERE a.passed = 1' if only_passed else ''} ORDER BY a.admin_seen, a.id DESC LIMIT 300""").fetchall()
        finally:
            conn.close()
        out = []
        for r in rows:
            out.append({'id': r['a_id'], 'at': r['at'], 'score': r['score'], 'total': r['total'], 'passed': bool(r['passed']),
                        'passMark': PASS_MARK, 'lang': r['a_lang'], 'attempt': r['attempt_no'], 'seen': bool(r['admin_seen']),
                        'member': dict(self._contacts(r), id=r['id'], name=full_name(r), level=depth.get(r['id'])),
                        'sponsor': dict(self._contacts(r, 's_'), id=r['s_id'], name=full_name(r, 's_'),
                                        level=depth.get(r['s_id'])) if r['s_id'] else None})
        return {'unseen': unseen, 'rows': out}

    def admin_attempt(self, attempt_id: int) -> dict:
        """One attempt question by question: the member's answer and the correct one (in the language it was taken in)."""
        conn = connect(self.db)
        try:
            a = conn.execute('SELECT * FROM exam_attempts WHERE id = ?', (attempt_id,)).fetchone()
        finally:
            conn.close()
        if not a:
            raise ApiError(404, 'notFound')
        chosen = json.loads(a['answers'] or '{}')
        items = []
        for q in self._exam(a['lang'])['questions']:
            mine = chosen.get(str(q['n']))
            pick = next((o for o in q['options'] if _suffix(o['id']) == mine), None)
            right = next((o for o in q['options'] if o['id'] == q['correct']), None)
            items.append({'n': q['n'], 'q': q['q'], 'ok': bool(pick) and pick['id'] == q['correct'],
                          'mine': pick['t'] if pick else '', 'correct': right['t'] if right else ''})
        return {'id': a['id'], 'score': a['score'], 'total': a['total'], 'passed': bool(a['passed']), 'lang': a['lang'], 'items': items}

    def admin_seen(self) -> int:
        with transaction(self.db) as conn:
            conn.execute('UPDATE exam_attempts SET admin_seen = 1 WHERE admin_seen = 0')
        return 0

    def unseen(self) -> int:
        conn = connect(self.db)
        try:
            return conn.execute('SELECT COUNT(*) FROM exam_attempts WHERE admin_seen = 0').fetchone()[0]
        finally:
            conn.close()

    def _exam(self, lang):
        return self.exams.get(lang) or self.exams.get('ru') or {'questions': []}

    def _summary(self, conn, member_id: int) -> dict:
        rows = conn.execute('SELECT score, passed, answers, lang, at FROM exam_attempts WHERE member_id = ? ORDER BY id',
                            (member_id,)).fetchall()
        passed = [r for r in rows if r['passed']]
        return {'attempts': len(rows), 'best': max((r['score'] for r in rows), default=None),
                'last': rows[-1]['score'] if rows else None, 'passed': bool(passed),
                'passedAt': passed[0]['at'] if passed else None, 'passedScore': passed[0]['score'] if passed else None,
                '_answers': json.loads(passed[0]['answers']) if passed else None}

    def summary(self, conn, member_id: int) -> dict:
        out = self._summary(conn, member_id)
        out.pop('_answers', None)
        out.update(total=self.total, passMark=PASS_MARK)
        return out

    def get(self, member, data: dict) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        lang = data.get('lang') if data.get('lang') in LANGS else 'ru'
        ex = self._exam(lang)
        conn = connect(self.db)
        try:
            s = self._summary(conn, member['id'])
            available = free_member(member) or self.learning.course_done(conn, member['id'])
        finally:
            conn.close()
        out = {'available': available, 'total': self.total, 'passMark': PASS_MARK, 'lang': ex.get('language', lang),
               'title': ex.get('title', ''), 'intro': ex.get('intro', ''),
               'attempts': s['attempts'], 'best': s['best'], 'last': s['last'], 'passed': s['passed'],
               'passedScore': s['passedScore'], 'passedAt': s['passedAt']}
        if available or s['passed']:
            qs = []
            for q in ex['questions']:
                item = {'id': q['id'], 'n': q['n'], 'lesson': q.get('lesson', ''), 'lessonTitle': q.get('lessonTitle', ''),
                        'q': q['q'], 'options': [{'id': o['id'], 't': o['t']} for o in q['options']]}
                if s['passed']:                 # the review table: correct answers, explanations, the member's own choice
                    item['correct'] = q['correct']
                    item['why'] = q.get('why', '')
                    mine = (s['_answers'] or {}).get(str(q['n']))
                    item['mine'] = next((o['id'] for o in q['options'] if _suffix(o['id']) == mine), None)
                qs.append(item)
            out['questions'] = qs
        return out

    def submit(self, member, data: dict) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        lang = data.get('lang') if data.get('lang') in LANGS else 'ru'
        answers = data.get('answers')
        if not isinstance(answers, dict) or len(answers) > 100:
            raise ApiError(400, 'badForm')
        chosen = {}
        for qid, oid in answers.items():
            m = re.search(r'-q(\d+)$', str(qid))
            if m and isinstance(oid, str):
                chosen[int(m.group(1))] = _suffix(oid)
        if len(chosen) < self.total:
            raise ApiError(400, 'examIncomplete')
        score = sum(1 for n, ok in self.key.items() if chosen.get(n) == ok)
        passed = score >= PASS_MARK
        new_cert = False
        with transaction(self.db) as conn:
            if not free_member(member) and not self.learning.course_done(conn, member['id']):
                raise ApiError(403, 'examLocked')
            conn.execute('INSERT INTO exam_attempts (member_id, lang, score, total, passed, answers, at, admin_seen) VALUES (?,?,?,?,?,?,?,0)',
                         (member['id'], lang, score, self.total, int(passed),
                          json.dumps({str(n): v for n, v in chosen.items()}), now_iso()))
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), f'member:{member["id"]}', 'exam', member['id'], f'{score}/{self.total}'))
            if passed:
                new_cert = self.learning.issue_certificate(conn, member['id'], f'member:{member["id"]}')
            conn.execute('UPDATE members SET last_active_at = ? WHERE id = ?', (now_iso(), member['id']))
        out = self.get(member, {'lang': lang})
        out.update(score=score, newCertificate=new_cert, progress=self.learning.get(member))
        return out
