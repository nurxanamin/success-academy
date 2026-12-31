"""Admin panel operations: overview, participants, referral tree, invitations, lessons, media.

Every function here is called only after the HTTP layer has confirmed an admin session.
"""
from __future__ import annotations

import csv
import io
import json
import re
import secrets
import time
from datetime import datetime, timedelta, timezone
import sqlite3
from pathlib import Path

from birthday import parse_birth_date, parse_country
from store import (EMAIL_RE, MESSENGERS, REQUIRED, SOCIAL, TEXT_LIMITS, ApiError, now_iso, phone_digits, public_member,
                   transaction, connect, fold)

# ---- Video length for the «N мин» badge on lesson covers: read from the mp4/mov header (moov/mvhd), no ffmpeg needed.
_DURATION_CACHE: dict = {}


def _mvhd_seconds(f, start: int, end: int) -> float | None:
    """Walk the boxes in [start, end); return mvhd duration / timescale (descending into moov)."""
    pos = start
    while pos + 8 <= end:
        f.seek(pos)
        head = f.read(16)
        if len(head) < 8:
            return None
        size, kind = int.from_bytes(head[:4], 'big'), head[4:8]
        hdr = 8
        if size == 1:
            size, hdr = int.from_bytes(head[8:16], 'big'), 16
        elif size == 0:
            size = end - pos
        if size < hdr:
            return None
        if kind == b'moov':
            return _mvhd_seconds(f, pos + hdr, pos + size)
        if kind == b'mvhd':
            f.seek(pos + hdr)
            body = f.read(32)
            if len(body) < 20:
                return None
            if body[0] == 1:
                scale, dur = int.from_bytes(body[20:24], 'big'), int.from_bytes(body[24:32], 'big')
            else:
                scale, dur = int.from_bytes(body[12:16], 'big'), int.from_bytes(body[16:20], 'big')
            return dur / scale if scale else None
        pos += size
    return None


def video_seconds(path: Path) -> float | None:
    try:
        st = path.stat()
    except OSError:
        return None
    key = (str(path), st.st_mtime_ns, st.st_size)
    if key not in _DURATION_CACHE:
        try:
            with open(path, 'rb') as f:
                sec = _mvhd_seconds(f, 0, st.st_size)
        except Exception:
            sec = None
        _DURATION_CACHE[key] = sec if sec and 0 < sec < 24 * 3600 else None
    return _DURATION_CACHE[key]


LESSON_KEYS = ['p1', 'p2', 'p3', 'p-final', 'p5', 'p4'] + [f'm{i}' for i in range(1, 28)]
TEST_LESSONS = {'p1', 'p-final'}           # these open a test; no video
TECH_KEYS = [f't{i}' for i in range(1, 7)]   # "Technical knowledge": extra video slots, not part of the course progress
EXAM_KEY = 'exam'                            # the final exam card after module 27: its cover per language
REEL_KEYS = ['r1', 'r2', 'r3']            # home-page invitation videos: network entrepreneurs, ordinary people, students
MEDIA_KEYS = LESSON_KEYS + [EXAM_KEY] + TECH_KEYS + REEL_KEYS
NO_VIDEO = TEST_LESSONS | {EXAM_KEY}
COVER_LANGS = ('ru', 'az', 'en', 'tr', 'uk', 'ka', 'uz', 'kk', 'mn', 'ky')   # one cover per lesson and site language; Russian is lessons.cover_file
VIDEO_EXT = {'mp4': 'video/mp4', 'webm': 'video/webm', 'm4v': 'video/mp4', 'mov': 'video/quicktime'}
MATERIAL_EXT = {
    'pdf': 'application/pdf', 'doc': 'application/msword',
    'docx': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    'ppt': 'application/vnd.ms-powerpoint',
    'pptx': 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
    'xls': 'application/vnd.ms-excel', 'xlsx': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'png': 'image/png', 'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'webp': 'image/webp',
    'txt': 'text/plain; charset=utf-8', 'zip': 'application/zip', 'mp3': 'audio/mpeg',
}
COVER_EXT = {'jpg': 'image/jpeg', 'jpeg': 'image/jpeg', 'png': 'image/png', 'webp': 'image/webp'}
ALL_EXT = {**MATERIAL_EXT, **VIDEO_EXT, **COVER_EXT}
INLINE_EXT = set(VIDEO_EXT) | {'pdf', 'png', 'jpg', 'jpeg', 'webp', 'mp3'}
STORED_RE = re.compile(r'^[0-9a-f]{32}\.[a-z0-9]{2,5}$')
EDITABLE = ('lastName', 'firstName', 'middleName', 'phone', 'whatsapp', 'telegram', 'instagram', 'tiktok',
            'facebook', 'email', 'birthDate', 'country', 'city')
COLUMN = {'lastName': 'last_name', 'firstName': 'first_name', 'middleName': 'middle_name', 'phone': 'phone',
          'whatsapp': 'whatsapp', 'telegram': 'telegram', 'instagram': 'instagram', 'tiktok': 'tiktok',
          'facebook': 'facebook', 'email': 'email', 'birthDate': 'birth_date', 'country': 'country', 'city': 'city'}


def full_name(row, prefix='') -> str:
    parts = [row[prefix + 'last_name'], row[prefix + 'first_name'], row[prefix + 'middle_name']]
    return ' '.join(p for p in parts if p)


def file_ext(name: str) -> str:
    return name.rsplit('.', 1)[-1].lower() if '.' in name else ''


def clean_name(name: str) -> str:
    name = re.sub(r'[\x00-\x1f/\\]+', '_', name).strip() or 'file'
    return name[:180]


class Admin:
    def __init__(self, db: Path, media_dir: Path):
        self.db = db
        self.media = media_dir
        self.media.mkdir(parents=True, exist_ok=True)

    def conn(self):
        return connect(self.db)

    @staticmethod
    def log(conn, account, action, member_id=None, detail=''):
        conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                     (now_iso(), account, action, member_id, detail[:500]))

    # ------------------------------------------------------------ structure
    @staticmethod
    def _structure(conn):
        """depth (root = 1) and descendant counts for every member, computed once in Python."""
        rows = conn.execute('SELECT id, sponsor_id FROM members ORDER BY id').fetchall()
        parent = {r['id']: r['sponsor_id'] for r in rows}
        children = {}
        for mid, pid in parent.items():
            children.setdefault(pid, []).append(mid)
        depth, desc = {}, {}
        stack = [(mid, 1) for mid in children.get(None, [])]
        order = []
        while stack:
            mid, d = stack.pop()
            depth[mid] = d
            order.append(mid)
            stack.extend((c, d + 1) for c in children.get(mid, []))
        for mid in reversed(order):
            desc[mid] = sum(1 + desc[c] for c in children.get(mid, []))
        return parent, children, depth, desc

    SELECT = """SELECT m.*, s.id AS s_id, s.last_name AS s_last_name, s.first_name AS s_first_name,
                       s.middle_name AS s_middle_name,
                       (SELECT COUNT(*) FROM members c WHERE c.sponsor_id = m.id) AS child_count,
                       (SELECT COUNT(*) FROM invitations i WHERE i.owner_member_id = m.id AND i.purpose = 'registration'
                          AND i.used_at IS NULL AND i.revoked_at IS NULL AND i.permanent = 0) AS open_invites
                FROM members m LEFT JOIN members s ON s.id = m.sponsor_id"""

    def _row(self, r, depth, desc):
        data = public_member(r)
        data.update({
            'id': r['id'], 'createdAt': r['created_at'], 'status': r['status'], 'lastActiveAt': r['last_active_at'],
            'note': r['admin_note'], 'childCount': r['child_count'], 'descendants': desc.get(r['id'], 0),
            'level': depth.get(r['id'], 1), 'openInvites': r['open_invites'], 'isOwner': r['account'] is not None,
            'sponsor': {'id': r['s_id'], 'name': full_name(r, 's_')} if r['s_id'] else None,
            'consentAt': r['consent_at'] if 'consent_at' in r.keys() else None,
        })
        return data

    # ------------------------------------------------------------ the organiser profile (root of the tree)
    def owner(self, account: str) -> dict:
        conn = self.conn()
        try:
            row = conn.execute('SELECT * FROM members WHERE account = ?', (account,)).fetchone()
        finally:
            conn.close()
        if not row:
            return {'owner': None}
        d = public_member(row)
        d.update({'id': row['id'], 'createdAt': row['created_at'],
                  'hasPassword': bool(row['password_hash']) if 'password_hash' in row.keys() else False})
        return {'owner': d}

    # ------------------------------------------------------------ new registrations (admin notifications)
    def new_registrations(self, q: dict) -> dict:
        conn = self.conn()
        try:
            unseen = conn.execute('SELECT COUNT(*) FROM members WHERE admin_seen = 0').fetchone()[0]
            rows = conn.execute("""SELECT m.*, s.id AS s_id, s.last_name AS s_last_name, s.first_name AS s_first_name,
                                           s.middle_name AS s_middle_name FROM members m LEFT JOIN members s ON s.id = m.sponsor_id
                                    WHERE m.account IS NULL ORDER BY m.admin_seen, m.created_at DESC, m.id DESC LIMIT 300""").fetchall()
        finally:
            conn.close()
        out = []
        for r in rows:
            d = public_member(r)
            d.update({'id': r['id'], 'createdAt': r['created_at'], 'seen': bool(r['admin_seen']),
                      'sponsor': {'id': r['s_id'], 'name': full_name(r, 's_')} if r['s_id'] else None})
            out.append(d)
        return {'unseen': unseen, 'rows': out}

    def badge(self) -> dict:
        conn = self.conn()
        try:
            return {'newRegistrations': conn.execute('SELECT COUNT(*) FROM members WHERE admin_seen = 0').fetchone()[0]}
        finally:
            conn.close()

    def mark_seen(self, body: dict) -> dict:
        ids = body.get('ids')
        with transaction(self.db) as conn:
            if isinstance(ids, list) and ids and all(isinstance(i, int) and not isinstance(i, bool) for i in ids):
                conn.execute('UPDATE members SET admin_seen = 1 WHERE id IN (%s)' % ','.join('?' * len(ids)), ids)
            else:
                conn.execute('UPDATE members SET admin_seen = 1 WHERE admin_seen = 0')
        return self.badge()

    # ------------------------------------------------------------ full removal of a member (mistakes, duplicates)
    def delete_member(self, member_id: int, account: str) -> dict:
        """Removes the member and everything that belongs only to them. Only for a member with nobody under them
        (the tree must stay whole) and never the organiser. The person can then register again."""
        with transaction(self.db) as conn:
            row = conn.execute('SELECT * FROM members WHERE id = ?', (member_id,)).fetchone()
            if not row:
                raise ApiError(404, 'notFound')
            if row['account'] is not None:
                raise ApiError(409, 'ownerProfile')
            if conn.execute('SELECT 1 FROM members WHERE sponsor_id = ?', (member_id,)).fetchone():
                raise ApiError(409, 'hasTeam')
            have = {r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type='table'")}
            def run(table, sql, *args):
                if table in have:
                    conn.execute(sql, args)
            link_ids = [r[0] for r in conn.execute('SELECT id FROM test_links WHERE owner_member_id = ?', (member_id,))] if 'test_links' in have else []
            if link_ids:
                conn.execute('DELETE FROM test_results WHERE link_id IN (%s)' % ','.join('?' * len(link_ids)), link_ids)
            run('test_results', 'DELETE FROM test_results WHERE owner_member_id = ?', member_id)
            run('test_links', 'DELETE FROM test_links WHERE owner_member_id = ?', member_id)
            for table, col in (('issuer_keys', 'member_id'), ('invite_marks', 'owner_id'), ('invite_marks', 'member_id'),
                               ('lesson_progress', 'member_id'), ('lesson_watch', 'member_id'), ('certificates', 'member_id'), ('career_awards', 'member_id'), ('training_requests', 'member_id'),
                               ('notice_recipients', 'member_id'), ('partner_birthdays_seen', 'sponsor_id'),
                               ('partner_birthdays_seen', 'partner_id'), ('payments', 'member_id'), ('subscriptions', 'member_id'),
                               ('member_store', 'member_id'), ('sponsor_questions', 'member_id')):
                run(table, f'DELETE FROM {table} WHERE {col} = ?', member_id)
            conn.execute('UPDATE members SET invitation_id = NULL, ref_invitation_id = NULL WHERE id = ?', (member_id,))
            conn.execute('DELETE FROM invitations WHERE owner_member_id = ? OR target_member_id = ?', (member_id, member_id))
            conn.execute('UPDATE audit SET member_id = NULL WHERE member_id = ?', (member_id,))
            conn.execute('DELETE FROM members WHERE id = ?', (member_id,))
            self.log(conn, account, 'delete-member', None, f'{full_name(row)} · {row["phone"]} · {row["email"]}')
        if row['photo']:
            try:
                (self.media / row['photo']).unlink()
            except OSError:
                pass
        return {'ok': True}

    # ------------------------------------------------------------ overview
    def stats(self) -> dict:
        conn = self.conn()
        try:
            one = lambda sql, *a: conn.execute(sql, a).fetchone()[0]  # noqa: E731
            _, _, depth, _ = self._structure(conn)
            now = datetime.now(timezone.utc)
            days = [(now - timedelta(days=i)).date().isoformat() for i in range(29, -1, -1)]
            per_day = dict(conn.execute("SELECT substr(created_at,1,10), COUNT(*) FROM members WHERE created_at >= ? GROUP BY 1",
                                        (days[0],)).fetchall())
            top = conn.execute("""SELECT s.id, s.last_name, s.first_name, s.middle_name, COUNT(*) AS n
                                  FROM members m JOIN members s ON s.id = m.sponsor_id
                                  GROUP BY s.id ORDER BY n DESC, s.id LIMIT 8""").fetchall()
            recent = conn.execute(self.SELECT + ' ORDER BY m.id DESC LIMIT 8').fetchall()
            week = (now - timedelta(days=7)).isoformat()
            return {
                'members': one('SELECT COUNT(*) FROM members'),
                'blocked': one("SELECT COUNT(*) FROM members WHERE status = 'blocked'"),
                'lastWeek': one('SELECT COUNT(*) FROM members WHERE created_at >= ?', week),
                'levels': max(depth.values(), default=0),
                'invitesOpen': one("SELECT COUNT(*) FROM invitations WHERE purpose='registration' AND used_at IS NULL AND revoked_at IS NULL"),
                'invitesUsed': one("SELECT COUNT(*) FROM invitations WHERE purpose='registration' AND used_at IS NOT NULL"),
                'invitesPermanent': one("SELECT COUNT(*) FROM invitations WHERE purpose='registration' AND permanent = 1 AND revoked_at IS NULL"),
                'invitesRevoked': one("SELECT COUNT(*) FROM invitations WHERE revoked_at IS NOT NULL"),
                'testResults': one('SELECT COUNT(*) FROM test_results'),
                'perDay': [{'day': d, 'count': per_day.get(d, 0)} for d in days],
                'topInviters': [{'id': r['id'], 'name': full_name(r), 'count': r['n']} for r in top],
                'recent': [{'id': r['id'], 'name': full_name(r), 'createdAt': r['created_at'],
                            'sponsor': full_name(r, 's_') if r['s_id'] else ''} for r in recent],
            }
        finally:
            conn.close()

    # ------------------------------------------------------------ participants
    def members(self, q: dict) -> dict:
        text = fold((q.get('q') or '').strip())
        status = q.get('status') or ''
        sort = {'new': 'm.id DESC', 'old': 'm.id ASC', 'name': 'm.last_name COLLATE NOCASE, m.first_name COLLATE NOCASE',
                'invites': 'child_count DESC, m.id'}.get(q.get('sort') or 'new', 'm.id DESC')
        try:
            limit = min(max(int(q.get('limit') or 50), 1), 500)
            offset = max(int(q.get('offset') or 0), 0)
        except ValueError:
            raise ApiError(400, 'badForm')
        where, args = [], []
        if status in ('active', 'blocked'):
            where.append('m.status = ?')
            args.append(status)
        if text:
            like = f'%{text}%'
            fields = ['m.last_name', 'm.first_name', 'm.middle_name', 'm.phone', 'm.whatsapp', 'm.telegram',
                      'm.instagram', 'm.tiktok', 'm.facebook', 'm.email', 'm.code']
            where.append('(' + ' OR '.join(f'fold({f}) LIKE ?' for f in fields) + ' OR m.phone_digits LIKE ?)')
            args += [like] * len(fields) + [f"%{re.sub(r'[^0-9]', '', text) or '#'}%"]
        sql_where = (' WHERE ' + ' AND '.join(where)) if where else ''
        conn = self.conn()
        try:
            _, _, depth, desc = self._structure(conn)
            total = conn.execute('SELECT COUNT(*) FROM members m' + sql_where, args).fetchone()[0]
            rows = conn.execute(self.SELECT + sql_where + f' ORDER BY {sort} LIMIT ? OFFSET ?', args + [limit, offset]).fetchall()
            return {'total': total, 'rows': [self._row(r, depth, desc) for r in rows]}
        finally:
            conn.close()

    def member(self, member_id: int) -> dict:
        conn = self.conn()
        try:
            parent, children, depth, desc = self._structure(conn)
            row = conn.execute(self.SELECT + ' WHERE m.id = ?', (member_id,)).fetchone()
            if not row:
                raise ApiError(404, 'notFound')
            data = self._row(row, depth, desc)
            path, cur = [], member_id
            while cur is not None:
                r = conn.execute('SELECT id, last_name, first_name, middle_name FROM members WHERE id = ?', (cur,)).fetchone()
                path.append({'id': r['id'], 'name': full_name(r)})
                cur = parent.get(cur)
            data['path'] = list(reversed(path))
            kids = conn.execute('SELECT id, last_name, first_name, middle_name, created_at, status FROM members WHERE sponsor_id = ? ORDER BY id',
                                (member_id,)).fetchall()
            data['children'] = [{'id': k['id'], 'name': full_name(k), 'createdAt': k['created_at'], 'status': k['status'],
                                 'descendants': desc.get(k['id'], 0)} for k in kids]
            try:                                       # training: completed steps and the certificate
                data['progressKeys'] = [r[0] for r in conn.execute('SELECT key FROM lesson_progress WHERE member_id = ?', (member_id,))
                                        if r[0] not in TEST_LESSONS]
                c = conn.execute('SELECT number, issued_at FROM certificates WHERE member_id = ?', (member_id,)).fetchone()
                data['certificate'] = {'number': c['number'], 'issuedAt': c['issued_at']} if c else None
                from learning import link_open
                data['linkOpen'] = link_open(conn, row)
                ex = conn.execute('SELECT COUNT(*) AS n, MAX(score) AS best, MAX(passed) AS passed, MAX(total) AS total '
                                  'FROM exam_attempts WHERE member_id = ?', (member_id,)).fetchone()
                data['exam'] = {'attempts': ex['n'], 'best': ex['best'], 'passed': bool(ex['passed']), 'total': ex['total'] or 30}
            except sqlite3.OperationalError:
                data['progressKeys'], data['certificate'] = [], None
            invs = conn.execute("""SELECT i.*, u.id AS u_id, u.last_name AS u_last_name, u.first_name AS u_first_name,
                                          u.middle_name AS u_middle_name,
                                          (SELECT COUNT(*) FROM members j WHERE j.ref_invitation_id = i.id) AS joined
                                   FROM invitations i LEFT JOIN members u ON u.invitation_id = i.id
                                   WHERE i.owner_member_id = ? AND i.purpose = 'registration' ORDER BY i.id DESC LIMIT 100""",
                                (member_id,)).fetchall()
            data['invitations'] = [self._inv(i) for i in invs]
            tests = conn.execute('SELECT id, test_id, candidate_name, score, max_score, created_at FROM test_results '
                                 'WHERE owner_member_id = ? ORDER BY id DESC LIMIT 100', (member_id,)).fetchall()
            data['testResults'] = [{'id': t['id'], 'testId': t['test_id'], 'name': t['candidate_name'], 'score': t['score'],
                                    'max': t['max_score'], 'createdAt': t['created_at']} for t in tests]
            data['audit'] = [dict(a) for a in conn.execute('SELECT at, account, action, detail FROM audit WHERE member_id = ? ORDER BY id DESC LIMIT 50',
                                                         (member_id,)).fetchall()]
            return data
        finally:
            conn.close()

    def update_member(self, member_id: int, body: dict, account: str) -> dict:
        with transaction(self.db) as conn:
            row = conn.execute('SELECT * FROM members WHERE id = ?', (member_id,)).fetchone()
            if not row:
                raise ApiError(404, 'notFound')
            changes, sets, args = [], [], []
            for key in EDITABLE:
                if key not in body:
                    continue
                value = body[key]
                if not isinstance(value, str) or len(value.strip()) > TEXT_LIMITS.get(key, 10):
                    raise ApiError(400, 'badForm')
                value = value.strip()
                if key in REQUIRED and not value:
                    raise ApiError(400, 'badForm')
                if key in ('phone', 'whatsapp') and value:
                    digits = phone_digits(value)
                    if key == 'phone':
                        if conn.execute('SELECT 1 FROM members WHERE phone_digits = ? AND id <> ?', (digits, member_id)).fetchone():
                            raise ApiError(409, 'alreadyRegistered')
                        sets.append('phone_digits = ?')
                        args.append(digits)
                if key == 'email' and not EMAIL_RE.match(value):
                    raise ApiError(400, 'badForm')
                if key == 'email' and value.lower() != (row['email'] or '').lower():
                    from member_auth import email_taken            # the e-mail is the sign-in name
                    if email_taken(conn, value, member_id):
                        raise ApiError(409, 'emailTaken')
                if key == 'birthDate' and value:
                    value = parse_birth_date(value)
                if key == 'country' and value:
                    value = parse_country(value)
                if value != row[COLUMN[key]]:
                    sets.append(f'{COLUMN[key]} = ?')
                    args.append(value)
                    changes.append(key)
            msg_after = {k: (body[k].strip() if k in body else row[COLUMN[k]]) for k in MESSENGERS}
            if not any(msg_after.values()):
                raise ApiError(400, 'badForm')
            if 'note' in body:
                note = body['note']
                if not isinstance(note, str) or len(note) > 4000:
                    raise ApiError(400, 'badForm')
                if note != row['admin_note']:
                    sets.append('admin_note = ?')
                    args.append(note)
                    changes.append('note')
            if 'status' in body:
                status = body['status']
                if status not in ('active', 'blocked'):
                    raise ApiError(400, 'badForm')
                if status == 'blocked' and row['account'] is not None:
                    raise ApiError(409, 'restricted')     # the owner's own profile cannot be blocked
                if status != row['status']:
                    sets.append('status = ?')
                    args.append(status)
                    self.log(conn, account, 'block' if status == 'blocked' else 'unblock', member_id)
            if sets:
                conn.execute(f"UPDATE members SET {', '.join(sets)} WHERE id = ?", args + [member_id])
            if changes:
                self.log(conn, account, 'edit', member_id, ', '.join(changes))
        return self.member(member_id)

    def members_csv(self) -> bytes:
        conn = self.conn()
        try:
            _, _, depth, desc = self._structure(conn)
            rows = conn.execute(self.SELECT + ' ORDER BY m.id').fetchall()
        finally:
            conn.close()
        out = io.StringIO()
        w = csv.writer(out)
        w.writerow(['ID', 'Soyad', 'Ad', 'Ata adı', 'Telefon', 'WhatsApp', 'Telegram', 'E-poçt', 'Instagram', 'TikTok',
                    'Facebook', 'Dəvət edən', 'Səviyyə', 'Birbaşa dəvət', 'Bütün komanda', 'Status', 'Qeydiyyat tarixi (UTC)'])
        for r in rows:
            d = self._row(r, depth, desc)
            w.writerow([d['id'], d['lastName'], d['firstName'], d['middleName'], d['phone'], d['whatsapp'], d['telegram'],
                        d['email'], d['instagram'], d['tiktok'], d['facebook'], d['sponsor']['name'] if d['sponsor'] else '',
                        d['level'], d['childCount'], d['descendants'], d['status'], d['createdAt']])
        return ('﻿' + out.getvalue()).encode('utf-8')   # BOM so Excel reads UTF-8

    # ------------------------------------------------------------ tree
    def tree(self) -> dict:
        conn = self.conn()
        try:
            _, _, depth, desc = self._structure(conn)
            rows = conn.execute(self.SELECT + ' ORDER BY m.id').fetchall()
            done, certs = {}, set()
            try:                                      # course progress (tables made by learning.py)
                keys = [k for k in LESSON_KEYS if k not in TEST_LESSONS]
                for r in conn.execute('SELECT member_id, COUNT(*) AS n FROM lesson_progress WHERE key IN (%s) GROUP BY member_id'
                                      % ','.join('?' * len(keys)), keys):
                    done[r['member_id']] = r['n']
                certs = {r[0] for r in conn.execute('SELECT member_id FROM certificates')}
            except sqlite3.OperationalError:
                pass
            nodes = []
            for r in rows:
                d = self._row(r, depth, desc)
                d['parent'] = r['sponsor_id']
                d['progress'] = {'done': done.get(r['id'], 0), 'total': len(LESSON_KEYS) - len(TEST_LESSONS), 'certified': r['id'] in certs}
                nodes.append(d)
            return {'nodes': nodes}
        finally:
            conn.close()

    # ------------------------------------------------------------ invitations
    @staticmethod
    def _inv(i):
        permanent = bool(i['permanent'])
        state = 'revoked' if i['revoked_at'] else 'permanent' if permanent else 'used' if i['used_at'] else 'open'
        return {'id': i['id'], 'token': i['token'] if state in ('open', 'permanent') else None, 'createdAt': i['created_at'],
                'usedAt': i['used_at'], 'revokedAt': i['revoked_at'], 'state': state, 'permanent': permanent,
                'joined': i['joined'] if 'joined' in i.keys() else (1 if i['u_id'] else 0),
                'usedBy': {'id': i['u_id'], 'name': full_name(i, 'u_')} if i['u_id'] else None}

    def invitations(self, q: dict) -> dict:
        state = q.get('state') or 'all'
        cond = {'open': 'i.used_at IS NULL AND i.revoked_at IS NULL',
                'used': '(i.used_at IS NOT NULL OR (i.permanent = 1 AND EXISTS (SELECT 1 FROM members j WHERE j.ref_invitation_id = i.id)))',
                'revoked': 'i.revoked_at IS NOT NULL'}.get(state, '1=1')
        conn = self.conn()
        try:
            rows = conn.execute(f"""SELECT i.*, o.id AS o_id, o.last_name AS o_last_name, o.first_name AS o_first_name,
                                           o.middle_name AS o_middle_name, u.id AS u_id, u.last_name AS u_last_name,
                                           u.first_name AS u_first_name, u.middle_name AS u_middle_name,
                                           (SELECT COUNT(*) FROM members j WHERE j.ref_invitation_id = i.id) AS joined
                                    FROM invitations i JOIN members o ON o.id = i.owner_member_id
                                    LEFT JOIN members u ON u.invitation_id = i.id
                                    WHERE i.purpose = 'registration' AND {cond} ORDER BY i.id DESC LIMIT 500""").fetchall()
            out = []
            for r in rows:
                d = self._inv(r)
                d['inviter'] = {'id': r['o_id'], 'name': full_name(r, 'o_')}
                out.append(d)
            return {'rows': out}
        finally:
            conn.close()

    def revoke(self, inv_id: int, account: str) -> dict:
        with transaction(self.db) as conn:
            inv = conn.execute('SELECT * FROM invitations WHERE id = ?', (inv_id,)).fetchone()
            if not inv:
                raise ApiError(404, 'notFound')
            if inv['used_at'] and not inv['permanent']:
                raise ApiError(409, 'inviteUsed')
            if not inv['revoked_at']:
                conn.execute('UPDATE invitations SET revoked_at = ? WHERE id = ?', (now_iso(), inv_id))
                self.log(conn, account, 'revoke-invite', inv['owner_member_id'], f'#{inv_id}')
        return {'ok': True}

    # ------------------------------------------------------------ lessons & media
    def _lessons(self, conn, public: bool, preview: bool = False) -> dict:
        lessons = {k: {'videoUrl': '', 'videoFile': None, 'videoName': None, 'coverFile': None, 'materials': []} for k in MEDIA_KEYS}
        for r in conn.execute('SELECT * FROM lessons'):
            if r['key'] in lessons:
                lessons[r['key']].update(videoUrl=r['video_url'], videoFile=r['video_file'], videoName=r['video_name'],
                                         coverFile=r['cover_file'])
        for k, v in lessons.items():
            v['covers'] = {'ru': '/media/' + v['coverFile']} if v['coverFile'] else {}
        for r in conn.execute('SELECT key, lang, file FROM lesson_covers'):
            if r['key'] in lessons and r['lang'] in COVER_LANGS:
                lessons[r['key']]['covers'][r['lang']] = '/media/' + r['file']
        for m in conn.execute('SELECT * FROM materials ORDER BY id'):
            if m['lesson_key'] in lessons:
                lessons[m['lesson_key']]['materials'].append(
                    {'id': m['id'], 'name': m['name'], 'url': '/media/' + m['stored'], 'size': m['size'],
                     'createdAt': m['created_at'], 'lang': m['lang'] or 'ru'})
        # videos per language: Russian from the lessons row, the others from lesson_videos
        for k, v in lessons.items():
            v['videos'] = {'ru': {'url': v['videoUrl'] or '', 'file': ('/media/' + v['videoFile']) if v['videoFile'] else None,
                                  'name': v['videoName']}} if (v['videoUrl'] or v['videoFile']) else {}
        for r in conn.execute('SELECT * FROM lesson_videos'):
            if r['key'] in lessons and r['lang'] in COVER_LANGS and (r['video_url'] or r['video_file']):
                lessons[r['key']]['videos'][r['lang']] = {'url': r['video_url'] or '',
                                                          'file': ('/media/' + r['video_file']) if r['video_file'] else None,
                                                          'name': r['video_name']}
        drafts = conn.execute('SELECT * FROM lesson_drafts ORDER BY id').fetchall()
        for k, v in lessons.items():
            v['drafts'] = []
        for d in drafts:
            if d['key'] not in lessons:
                continue
            v, file = lessons[d['key']], ('/media/' + d['file']) if d['file'] else None
            v['drafts'].append({'id': d['id'], 'kind': d['kind'], 'lang': d['lang'], 'name': d['name'] or d['url'] or '',
                                'url': file or d['url'] or '', 'size': d['size'], 'createdAt': d['created_at']})
            if preview:                      # the organiser's test cabinet sees the drafts in place
                v['draft'] = True
                if d['kind'] == 'video':
                    v['videos'][d['lang']] = {'url': d['url'] or '', 'file': file, 'name': d['name']}
                elif d['kind'] == 'cover' and file:
                    v['covers'][d['lang']] = file
                elif d['kind'] == 'material' and file:
                    v['materials'].append({'id': None, 'name': d['name'], 'url': file, 'size': d['size'],
                                           'createdAt': d['created_at'], 'lang': d['lang']})
        if public:
            return {k: {'draft': bool(v.get('draft')),
                        'video': ('/media/' + v['videoFile']) if v['videoFile'] else v['videoUrl'],
                        # the site picks videos[its language], then English, then Russian (the same for materials)
                        'videos': {lg: (x['file'] or x['url']) for lg, x in v['videos'].items()},
                        # the site picks covers[its language], then English, then this one
                        'cover': v['covers'].get('ru') or v['covers'].get('en') or next(iter(v['covers'].values()), ''),
                        'covers': v['covers'],
                        # whole minutes of each own video (by its address), for the badge on the cover
                        'minutes': {x['file']: max(1, int(sec / 60 + 0.5)) for x in v['videos'].values()
                                    if x['file'] and (sec := video_seconds(self.media / x['file'][len('/media/'):]))},
                        'materials': [{'name': m['name'], 'url': m['url'], 'size': m['size'], 'lang': m['lang']}
                                      for m in v['materials']]}
                    for k, v in lessons.items() if v['videos'] or v['materials'] or v['covers']}
        for k, v in lessons.items():
            v['videoFileUrl'] = ('/media/' + v['videoFile']) if v['videoFile'] else None
            v['coverUrl'] = ('/media/' + v['coverFile']) if v['coverFile'] else None
            v['hasVideo'] = k not in NO_VIDEO
        return lessons

    def lessons(self, public=False, preview=False) -> dict:
        conn = self.conn()
        try:
            out = {'lessons': self._lessons(conn, public, preview)}
            if not public:
                out['drafts'] = conn.execute('SELECT COUNT(*) FROM lesson_drafts').fetchone()[0]
            return out
        finally:
            conn.close()

    @staticmethod
    def _key(key):
        if key not in MEDIA_KEYS:
            raise ApiError(404, 'notFound')
        return key

    def set_video_url(self, key, body, account):
        self._key(key)
        if key in NO_VIDEO:
            raise ApiError(400, 'badForm')
        url = body.get('videoUrl', '')
        if not isinstance(url, str) or len(url) > 1000 or (url and not re.match(r'^https?://\S+$', url.strip(), re.I)):
            raise ApiError(400, 'badForm')
        lang = self._cover_lang(body.get('lang') or 'ru')
        if lang != 'ru':
            with transaction(self.db) as conn:
                conn.execute('''INSERT INTO lesson_videos (key, lang, video_url, updated_at) VALUES (?,?,?,?)
                                ON CONFLICT(key, lang) DO UPDATE SET video_url = excluded.video_url, updated_at = excluded.updated_at''',
                             (key, lang, url.strip(), now_iso()))
                self.log(conn, account, 'lesson-url', None, f'{key} [{lang}]: {url.strip()}')
            return self.lessons()
        with transaction(self.db) as conn:
            conn.execute("""INSERT INTO lessons (key, video_url, updated_at) VALUES (?,?,?)
                            ON CONFLICT(key) DO UPDATE SET video_url = excluded.video_url, updated_at = excluded.updated_at""",
                         (key, url.strip(), now_iso()))
            self.log(conn, account, 'lesson-url', None, f'{key}: {url.strip()}')
        return self.lessons()

    def save_upload(self, rfile, length: int, filename: str, allowed: dict, limit: int) -> tuple:
        ext = file_ext(filename)
        if ext not in allowed:
            raise ApiError(415, 'badFile')
        if length <= 0:
            raise ApiError(400, 'badFile')
        if length > limit:
            raise ApiError(413, 'tooLarge')
        stored = secrets.token_hex(16) + '.' + ext
        tmp = self.media / ('.part-' + stored)
        left = length
        try:
            with open(tmp, 'wb') as fh:
                while left:
                    chunk = rfile.read(min(1 << 20, left))
                    if not chunk:
                        raise ApiError(400, 'badFile')
                    fh.write(chunk)
                    left -= len(chunk)
            tmp.rename(self.media / stored)
        finally:
            if tmp.exists():
                tmp.unlink()
        return stored, clean_name(filename), allowed[ext]

    def save_chunk(self, rfile, length: int, filename: str, allowed: dict, limit: int,
                   upload_id: str, offset: int, total: int):
        """One piece of a big upload (Cloudflare lets through at most 100 MB per request, so the admin panel sends
        large files in pieces). Pieces arrive in order; a piece sent again after a lost answer is accepted once.
        Returns None until the last piece, then (stored, name, mime) like save_upload."""
        ext = file_ext(filename)
        if ext not in allowed:
            raise ApiError(415, 'badFile')
        if not re.match(r'^[0-9a-f]{32}$', upload_id or '') or length <= 0 or offset < 0 or total <= 0:
            raise ApiError(400, 'badFile')
        if total > limit:
            raise ApiError(413, 'tooLarge')
        if offset + length > total:
            raise ApiError(400, 'badFile')
        part = self.media / ('.up-' + upload_id)
        if offset == 0:                                  # a new upload: drop pieces of uploads abandoned a day ago
            # (.part-* stay behind when the service restarts in the middle of an upload)
            for old in [*self.media.glob('.up-*'), *self.media.glob('.part-*')]:
                try:
                    if time.time() - old.stat().st_mtime > 86400:
                        old.unlink()
                except OSError:
                    pass
        have = part.stat().st_size if part.exists() else 0
        if offset + length <= have:                      # this piece is already here (its answer was lost)
            for _ in range(0, length, 1 << 20):
                rfile.read(min(1 << 20, length))
        elif offset > have:
            raise ApiError(409, 'badFile')
        else:
            # offset < have: a piece cut off half-way (by an older server) is sent again, from its start
            with open(part, 'ab') as fh:
                if offset < have:
                    fh.truncate(offset)
                    have = offset
                left = length
                while left:
                    chunk = rfile.read(min(1 << 20, left))
                    if not chunk:                        # the connection dropped in the middle of the piece:
                        fh.flush()                       # forget its half, the browser sends it again
                        fh.truncate(have)
                        raise ApiError(408, 'serviceError')
                    fh.write(chunk)
                    left -= len(chunk)
            have += length
        if have < total:
            return None
        stored = secrets.token_hex(16) + '.' + ext
        part.rename(self.media / stored)
        return stored, clean_name(filename), allowed[ext]

    def _remove_file(self, stored):
        if stored and STORED_RE.match(stored):
            path = self.media / stored
            if path.exists():
                path.unlink()

    def set_video_file(self, key, stored, name, account, lang='ru'):
        self._key(key)
        if key in NO_VIDEO:
            self._remove_file(stored)
            raise ApiError(400, 'badForm')
        lang = self._cover_lang(lang)
        if lang != 'ru':
            with transaction(self.db) as conn:
                old = conn.execute('SELECT video_file FROM lesson_videos WHERE key = ? AND lang = ?', (key, lang)).fetchone()
                conn.execute('''INSERT INTO lesson_videos (key, lang, video_file, video_name, updated_at) VALUES (?,?,?,?,?)
                                ON CONFLICT(key, lang) DO UPDATE SET video_file = excluded.video_file, video_name = excluded.video_name,
                                updated_at = excluded.updated_at''', (key, lang, stored, name, now_iso()))
                self.log(conn, account, 'lesson-video', None, f'{key} [{lang}]: {name}')
            if old and old['video_file']:
                self._remove_file(old['video_file'])
            return self.lessons()
        with transaction(self.db) as conn:
            old = conn.execute('SELECT video_file FROM lessons WHERE key = ?', (key,)).fetchone()
            conn.execute("""INSERT INTO lessons (key, video_file, video_name, updated_at) VALUES (?,?,?,?)
                            ON CONFLICT(key) DO UPDATE SET video_file = excluded.video_file, video_name = excluded.video_name,
                            updated_at = excluded.updated_at""", (key, stored, name, now_iso()))
            self.log(conn, account, 'lesson-video', None, f'{key}: {name}')
        if old and old['video_file']:
            self._remove_file(old['video_file'])
        return self.lessons()

    def delete_video_file(self, key, account, lang='ru'):
        self._key(key)
        lang = self._cover_lang(lang)
        if lang != 'ru':
            with transaction(self.db) as conn:
                old = conn.execute('SELECT video_file FROM lesson_videos WHERE key = ? AND lang = ?', (key, lang)).fetchone()
                conn.execute('UPDATE lesson_videos SET video_file = NULL, video_name = NULL, updated_at = ? WHERE key = ? AND lang = ?',
                             (now_iso(), key, lang))
                self.log(conn, account, 'lesson-video-delete', None, f'{key} [{lang}]')
            if old and old['video_file']:
                self._remove_file(old['video_file'])
            return self.lessons()
        with transaction(self.db) as conn:
            old = conn.execute('SELECT video_file FROM lessons WHERE key = ?', (key,)).fetchone()
            conn.execute('UPDATE lessons SET video_file = NULL, video_name = NULL, updated_at = ? WHERE key = ?', (now_iso(), key))
            self.log(conn, account, 'lesson-video-delete', None, key)
        if old and old['video_file']:
            self._remove_file(old['video_file'])
        return self.lessons()

    @staticmethod
    def _cover_lang(lang):
        lang = (lang or 'ru').strip().lower()
        if lang not in COVER_LANGS:
            raise ApiError(400, 'badForm')
        return lang

    def set_cover_file(self, key, stored, name, account, lang='ru'):
        self._key(key)
        lang = self._cover_lang(lang)
        if lang != 'ru':
            with transaction(self.db) as conn:
                old = conn.execute('SELECT file FROM lesson_covers WHERE key = ? AND lang = ?', (key, lang)).fetchone()
                conn.execute('''INSERT INTO lesson_covers (key, lang, file, name, updated_at) VALUES (?,?,?,?,?)
                                ON CONFLICT(key, lang) DO UPDATE SET file = excluded.file, name = excluded.name,
                                updated_at = excluded.updated_at''', (key, lang, stored, name, now_iso()))
                self.log(conn, account, 'lesson-cover', None, f'{key} [{lang}]: {name}')
            if old:
                self._remove_file(old['file'])
            return self.lessons()
        with transaction(self.db) as conn:
            old = conn.execute('SELECT cover_file FROM lessons WHERE key = ?', (key,)).fetchone()
            conn.execute("""INSERT INTO lessons (key, cover_file, cover_name, updated_at) VALUES (?,?,?,?)
                            ON CONFLICT(key) DO UPDATE SET cover_file = excluded.cover_file, cover_name = excluded.cover_name,
                            updated_at = excluded.updated_at""", (key, stored, name, now_iso()))
            self.log(conn, account, 'lesson-cover', None, f'{key}: {name}')
        if old and old['cover_file']:
            self._remove_file(old['cover_file'])
        return self.lessons()

    def delete_cover_file(self, key, account, lang='ru'):
        self._key(key)
        lang = self._cover_lang(lang)
        if lang != 'ru':
            with transaction(self.db) as conn:
                old = conn.execute('SELECT file FROM lesson_covers WHERE key = ? AND lang = ?', (key, lang)).fetchone()
                conn.execute('DELETE FROM lesson_covers WHERE key = ? AND lang = ?', (key, lang))
                self.log(conn, account, 'lesson-cover-delete', None, f'{key} [{lang}]')
            if old:
                self._remove_file(old['file'])
            return self.lessons()
        with transaction(self.db) as conn:
            old = conn.execute('SELECT cover_file FROM lessons WHERE key = ?', (key,)).fetchone()
            conn.execute('UPDATE lessons SET cover_file = NULL, cover_name = NULL, updated_at = ? WHERE key = ?', (now_iso(), key))
            self.log(conn, account, 'lesson-cover-delete', None, key)
        if old and old['cover_file']:
            self._remove_file(old['cover_file'])
        return self.lessons()

    # ------------------------------------------------------------ drafts
    def add_draft(self, kind, key, lang, account, file=None, name=None, mime=None, size=None, url=None):
        """An upload (or a video link) waits as a draft: only the organiser's test cabinet shows it until it is published.
        A lesson has at most one video draft and one cover draft per language; materials add up."""
        try:
            self._key(key)
            lang = self._cover_lang(lang)
            if kind == 'video' and key in NO_VIDEO:
                raise ApiError(400, 'badForm')
        except ApiError:
            self._remove_file(file)
            raise
        old = []
        with transaction(self.db) as conn:
            if kind in ('video', 'cover'):
                old = [r['file'] for r in conn.execute('SELECT file FROM lesson_drafts WHERE kind = ? AND key = ? AND lang = ?',
                                                       (kind, key, lang))]
                conn.execute('DELETE FROM lesson_drafts WHERE kind = ? AND key = ? AND lang = ?', (kind, key, lang))
            conn.execute('INSERT INTO lesson_drafts (kind, key, lang, file, name, mime, size, url, created_at) VALUES (?,?,?,?,?,?,?,?,?)',
                         (kind, key, lang, file, name, mime, size, url, now_iso()))
            self.log(conn, account, 'draft-' + kind, None, f'{key} [{lang}]: {name or url}')
        for f in old:
            self._remove_file(f)
        return self.lessons()

    def publish_draft(self, draft_id, account):
        conn = self.conn()
        try:
            d = conn.execute('SELECT * FROM lesson_drafts WHERE id = ?', (draft_id,)).fetchone()
        finally:
            conn.close()
        if not d:
            raise ApiError(404, 'notFound')
        if d['kind'] == 'video' and d['file']:
            self.set_video_file(d['key'], d['file'], d['name'], account, d['lang'])
        elif d['kind'] == 'video':
            self.set_video_url(d['key'], {'videoUrl': d['url'] or '', 'lang': d['lang']}, account)
        elif d['kind'] == 'cover':
            self.set_cover_file(d['key'], d['file'], d['name'], account, d['lang'])
        else:
            self.add_material(d['key'], d['file'], d['name'], d['mime'], d['size'], account, d['lang'])
        with transaction(self.db) as conn:
            conn.execute('DELETE FROM lesson_drafts WHERE id = ?', (draft_id,))
            self.log(conn, account, 'draft-publish', None, f"{d['key']} [{d['lang']}]: {d['kind']} {d['name'] or d['url']}")
        return self.lessons()

    def publish_all(self, account):
        conn = self.conn()
        try:
            ids = [r[0] for r in conn.execute('SELECT id FROM lesson_drafts ORDER BY id')]
        finally:
            conn.close()
        for i in ids:
            self.publish_draft(i, account)
        return self.lessons()

    def discard_draft(self, draft_id, account):
        with transaction(self.db) as conn:
            d = conn.execute('SELECT * FROM lesson_drafts WHERE id = ?', (draft_id,)).fetchone()
            if not d:
                raise ApiError(404, 'notFound')
            conn.execute('DELETE FROM lesson_drafts WHERE id = ?', (draft_id,))
            self.log(conn, account, 'draft-delete', None, f"{d['key']} [{d['lang']}]: {d['kind']} {d['name'] or d['url']}")
        self._remove_file(d['file'])
        return self.lessons()

    def add_material(self, key, stored, name, mime, size, account, lang='ru'):
        self._key(key)
        lang = self._cover_lang(lang)
        with transaction(self.db) as conn:
            conn.execute('INSERT INTO materials (lesson_key, name, stored, size, mime, created_at, lang) VALUES (?,?,?,?,?,?,?)',
                         (key, name, stored, size, mime, now_iso(), lang))
            self.log(conn, account, 'material-add', None, f'{key} [{lang}]: {name}')
        return self.lessons()

    def delete_material(self, material_id, account):
        with transaction(self.db) as conn:
            m = conn.execute('SELECT * FROM materials WHERE id = ?', (material_id,)).fetchone()
            if not m:
                raise ApiError(404, 'notFound')
            conn.execute('DELETE FROM materials WHERE id = ?', (material_id,))
            self.log(conn, account, 'material-delete', None, f"{m['lesson_key']}: {m['name']}")
        self._remove_file(m['stored'])
        return self.lessons()

    def media_info(self, stored):
        """(path, mime, download name or None) for a stored file, or None."""
        if not STORED_RE.match(stored):
            return None
        path = self.media / stored
        if not path.is_file():
            return None
        ext = file_ext(stored)
        conn = self.conn()
        try:
            m = conn.execute('SELECT name FROM materials WHERE stored = ?', (stored,)).fetchone()
            v = (conn.execute('SELECT video_name FROM lessons WHERE video_file = ?', (stored,)).fetchone()
                 or conn.execute('SELECT video_name FROM lesson_videos WHERE video_file = ?', (stored,)).fetchone())
            c = (conn.execute('SELECT cover_name FROM lessons WHERE cover_file = ?', (stored,)).fetchone()
                 or conn.execute('SELECT name AS cover_name FROM lesson_covers WHERE file = ?', (stored,)).fetchone())
            d = conn.execute('SELECT kind, name FROM lesson_drafts WHERE file = ?', (stored,)).fetchone()
            if not (m or v or c or d):                      # a light copy for weak connections (meetings)
                from video_opt import lite_source
                src = lite_source(conn, stored)
                if src:
                    v = (conn.execute('SELECT video_name FROM lessons WHERE video_file = ?', (src,)).fetchone()
                         or conn.execute('SELECT video_name FROM lesson_videos WHERE video_file = ?', (src,)).fetchone())
            if d and not (m or v or c):
                m = {'name': d['name']} if d['kind'] == 'material' else None
                v = {'video_name': d['name']} if d['kind'] == 'video' else None
                c = {'cover_name': d['name']} if d['kind'] == 'cover' else None
        finally:
            conn.close()
        if not m and not v and not c:
            return None
        name = m['name'] if m else v['video_name'] if v else c['cover_name']
        return path, ALL_EXT.get(ext, 'application/octet-stream'), name, ext in INLINE_EXT


def to_json(data) -> str:
    return json.dumps(data, ensure_ascii=False)
