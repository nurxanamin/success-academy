"""SQLite storage and business rules for the Academy registration API.

Every write runs in one `BEGIN IMMEDIATE` transaction, so marking an invitation as used
and creating the member it registers either both happen or neither does.
"""
from __future__ import annotations

import hashlib
import re
import secrets
import sqlite3
from datetime import datetime, timezone
from contextlib import contextmanager
from pathlib import Path

SCHEMA = """
CREATE TABLE IF NOT EXISTS members (
  id             INTEGER PRIMARY KEY AUTOINCREMENT,
  code           TEXT NOT NULL UNIQUE,
  sponsor_id     INTEGER REFERENCES members(id),
  account        TEXT UNIQUE,              -- signed-in account that owns this profile (owner)
  invitation_id  INTEGER UNIQUE REFERENCES invitations(id),
  submission_key TEXT NOT NULL UNIQUE,
  last_name      TEXT NOT NULL,
  first_name     TEXT NOT NULL,
  middle_name    TEXT NOT NULL,
  phone          TEXT NOT NULL,
  phone_digits   TEXT NOT NULL,
  whatsapp       TEXT NOT NULL,
  telegram       TEXT NOT NULL,
  instagram      TEXT NOT NULL DEFAULT '',
  tiktok         TEXT NOT NULL DEFAULT '',
  facebook       TEXT NOT NULL DEFAULT '',
  sponsor_middle TEXT NOT NULL DEFAULT '',  -- patronymic given for a sponsor whose profile lacked it
  created_at     TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS members_sponsor ON members(sponsor_id, id);
CREATE INDEX IF NOT EXISTS members_phone ON members(phone_digits);

CREATE TABLE IF NOT EXISTS invitations (
  id               INTEGER PRIMARY KEY AUTOINCREMENT,
  token            TEXT NOT NULL UNIQUE,
  purpose          TEXT NOT NULL CHECK (purpose IN ('registration', 'access')),
  owner_member_id  INTEGER REFERENCES members(id),  -- sponsor for 'registration'
  target_member_id INTEGER REFERENCES members(id),  -- member for 'access'
  issuer           TEXT NOT NULL,                   -- 'member:<id>' or 'admin:<account>'
  request_key      TEXT NOT NULL,
  created_at       TEXT NOT NULL,
  used_at          TEXT,
  UNIQUE (issuer, request_key)
);

CREATE TABLE IF NOT EXISTS issuer_keys (
  key_hash   TEXT PRIMARY KEY,                 -- sha256 of the 32-byte device key; key itself is never stored
  member_id  INTEGER NOT NULL REFERENCES members(id),
  created_at TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  token_hash TEXT PRIMARY KEY,
  account    TEXT NOT NULL,
  admin      INTEGER NOT NULL,
  expires_at TEXT NOT NULL
);
"""

TEXT_LIMITS = {
    'lastName': 100, 'firstName': 100, 'middleName': 100, 'phone': 32, 'whatsapp': 32,
    'telegram': 180, 'instagram': 200, 'tiktok': 200, 'facebook': 240, 'sponsorMiddle': 100, 'email': 254, 'city': 100,
}
REQUIRED = ('lastName', 'firstName', 'middleName', 'phone', 'email')
MESSENGERS = ('whatsapp', 'telegram')   # one of them is required
EMAIL_RE = re.compile(r'^[^@\s]+@[^@\s]+\.[^@\s]+$')
SOCIAL = ('instagram', 'tiktok', 'facebook')
PHONE_CHARS = re.compile(r'^\+?[0-9 ()\-.]+$')
HEX64 = re.compile(r'^[0-9a-f]{64}$')
PRIVACY_VERSION = '2026-11-29'   # date of the privacy policy text the member agreed to
KEY_RE = re.compile(r'^[A-Za-z0-9_\-:.]{1,100}$')


class ApiError(Exception):
    def __init__(self, status: int, code: str):
        super().__init__(code)
        self.status = status
        self.code = code


def now_iso() -> str:
    return datetime.now(timezone.utc).isoformat(timespec='milliseconds').replace('+00:00', 'Z')


def sha256(value: str) -> str:
    return hashlib.sha256(value.encode('utf-8')).hexdigest()


def fold(value) -> str:
    """Case-insensitive form for search that also works for Azerbaijani letters (Ç, Ş, Ə, Ö, Ü, Ğ, İ/I/ı)."""
    if value is None:
        return ''
    text = str(value).replace('İ', 'i').replace('I', 'i').lower()
    return text.replace('ı', 'i').replace('i̇', 'i')


def connect(path: Path) -> sqlite3.Connection:
    conn = sqlite3.connect(str(path), timeout=10, isolation_level=None)
    conn.create_function('fold', 1, fold, deterministic=True)
    conn.row_factory = sqlite3.Row
    conn.execute('PRAGMA foreign_keys = ON')
    conn.execute('PRAGMA busy_timeout = 10000')
    return conn


MEMBER_COLUMNS = (
    ('email', "TEXT NOT NULL DEFAULT ''"),
    ('status', "TEXT NOT NULL DEFAULT 'active'"),   # 'active' | 'blocked'
    ('admin_note', "TEXT NOT NULL DEFAULT ''"),
    ('last_active_at', 'TEXT'),
    ('birth_date', "TEXT NOT NULL DEFAULT ''"),     # YYYY-MM-DD
    ('country', "TEXT NOT NULL DEFAULT ''"),        # ISO 3166-1 alpha-2
    ('birthday_seen', "TEXT NOT NULL DEFAULT ''"),  # the birthday whose greeting card was closed
    ('city', "TEXT NOT NULL DEFAULT ''"),
    ('consent_at', 'TEXT'),                          # consent to the privacy policy at registration
    ('consent_version', "TEXT NOT NULL DEFAULT ''"),
    ('consent_lang', "TEXT NOT NULL DEFAULT ''"),
    ('admin_seen', 'INTEGER NOT NULL DEFAULT 1'),     # 0 = new registration the admin has not looked at yet
    ('invites_seen_at', 'TEXT'),                     # when the sponsor last opened "My invitations"
)
EXTRA_SCHEMA = """
CREATE TABLE IF NOT EXISTS lessons (
  key        TEXT PRIMARY KEY,
  video_url  TEXT NOT NULL DEFAULT '',   -- external https link, or empty
  video_file TEXT,                       -- stored file name in the media folder
  video_name TEXT,
  updated_at TEXT
);
CREATE TABLE IF NOT EXISTS materials (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  lesson_key TEXT NOT NULL,
  name       TEXT NOT NULL,
  stored     TEXT NOT NULL UNIQUE,
  size       INTEGER NOT NULL,
  mime       TEXT NOT NULL,
  created_at TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS audit (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  at        TEXT NOT NULL,
  account   TEXT NOT NULL,
  action    TEXT NOT NULL,
  member_id INTEGER,
  detail    TEXT NOT NULL DEFAULT ''
);
CREATE INDEX IF NOT EXISTS audit_member ON audit(member_id, id);
"""


def migrate(conn: sqlite3.Connection) -> None:
    have = {row[1] for row in conn.execute('PRAGMA table_info(members)')}
    for name, ddl in MEMBER_COLUMNS:
        if name not in have:
            conn.execute(f'ALTER TABLE members ADD COLUMN {name} {ddl}')
    inv_cols = {row[1] for row in conn.execute('PRAGMA table_info(invitations)')}
    if 'revoked_at' not in inv_cols:
        conn.execute('ALTER TABLE invitations ADD COLUMN revoked_at TEXT')
    if 'permanent' not in inv_cols:          # the member's one referral link, usable by any number of people
        conn.execute('ALTER TABLE invitations ADD COLUMN permanent INTEGER NOT NULL DEFAULT 0')
    if 'ref_invitation_id' not in {row[1] for row in conn.execute('PRAGMA table_info(members)')}:
        # members.invitation_id is UNIQUE (one-time links); ref_invitation_id records the link for every member
        conn.execute('ALTER TABLE members ADD COLUMN ref_invitation_id INTEGER REFERENCES invitations(id)')
        conn.execute('UPDATE members SET ref_invitation_id = invitation_id WHERE invitation_id IS NOT NULL')
    conn.execute('CREATE INDEX IF NOT EXISTS members_ref_inv ON members(ref_invitation_id)')
    conn.executescript(EXTRA_SCHEMA)
    lesson_cols = {row[1] for row in conn.execute('PRAGMA table_info(lessons)')}
    for name in ('cover_file', 'cover_name'):
        if name not in lesson_cols:
            conn.execute(f'ALTER TABLE lessons ADD COLUMN {name} TEXT')
    # videos and materials per site language (Russian stays in lessons.video_* and materials.lang = 'ru')
    if 'lang' not in {row[1] for row in conn.execute('PRAGMA table_info(materials)')}:
        conn.execute("ALTER TABLE materials ADD COLUMN lang TEXT NOT NULL DEFAULT 'ru'")
    conn.execute('''CREATE TABLE IF NOT EXISTS lesson_videos (
      key TEXT NOT NULL, lang TEXT NOT NULL, video_url TEXT NOT NULL DEFAULT '', video_file TEXT, video_name TEXT,
      updated_at TEXT, PRIMARY KEY (key, lang))''')
    # drafts: what the admin uploaded but has not published yet - seen only in the organiser's test cabinet
    conn.execute('''CREATE TABLE IF NOT EXISTS lesson_drafts (
      id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, key TEXT NOT NULL, lang TEXT NOT NULL,
      file TEXT, name TEXT, mime TEXT, size INTEGER, url TEXT, created_at TEXT NOT NULL)''')
    # covers in the other site languages (the Russian cover stays in lessons.cover_file)
    conn.execute('''CREATE TABLE IF NOT EXISTS lesson_covers (
      key TEXT NOT NULL, lang TEXT NOT NULL, file TEXT NOT NULL, name TEXT, updated_at TEXT,
      PRIMARY KEY (key, lang))''')


def init_db(path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    conn = connect(path)
    try:
        conn.execute('PRAGMA journal_mode = WAL')
        conn.executescript(SCHEMA)
        migrate(conn)
    finally:
        conn.close()


@contextmanager
def transaction(path: Path):
    """Open a connection, BEGIN IMMEDIATE, COMMIT on success / ROLLBACK on error, always close."""
    conn = connect(path)
    try:
        conn.execute('BEGIN IMMEDIATE')
        try:
            yield conn
        except BaseException:
            conn.execute('ROLLBACK')
            raise
        conn.execute('COMMIT')
    finally:
        conn.close()


# ---------------------------------------------------------------- validation

def _text(body: dict, key: str) -> str:
    value = body.get(key, '')
    if value is None:
        value = ''
    if not isinstance(value, str):
        raise ApiError(400, 'badForm')
    value = value.strip()
    if len(value) > TEXT_LIMITS.get(key, 200):
        raise ApiError(400, 'badForm')
    return value


def phone_digits(value: str) -> str:
    if not PHONE_CHARS.match(value):
        raise ApiError(400, 'badPhone')
    digits = re.sub(r'\D', '', value)
    if not 7 <= len(digits) <= 15:
        raise ApiError(400, 'badPhone')
    return digits


def issuer_hash(body: dict) -> str:
    key = body.get('issuerKey')
    if not isinstance(key, str) or not HEX64.match(key):
        raise ApiError(400, 'badForm')
    return sha256(key)


def request_key(body: dict, field: str) -> str:
    key = body.get(field)
    if not isinstance(key, str) or not KEY_RE.match(key):
        raise ApiError(400, 'badForm')
    return key


def profile_fields(body: dict, need_sponsor_middle: bool) -> dict:
    values = {key: _text(body, key) for key in TEXT_LIMITS}
    if any(not values[key] for key in REQUIRED):
        raise ApiError(400, 'badForm')
    if not any(values[key] for key in MESSENGERS):
        raise ApiError(400, 'badForm')
    if need_sponsor_middle and not values['sponsorMiddle']:
        raise ApiError(400, 'badForm')
    if not EMAIL_RE.match(values['email']):
        raise ApiError(400, 'badForm')
    values['phoneDigits'] = phone_digits(values['phone'])
    if values['whatsapp']:
        phone_digits(values['whatsapp'])
    from birthday import parse_birth_date, parse_country   # birthday imports this module
    values['birthDate'] = parse_birth_date(body.get('birthDate'))
    values['country'] = parse_country(body.get('country'))
    return values


# ---------------------------------------------------------------- shaping

def public_member(row: sqlite3.Row | None) -> dict | None:
    if row is None:
        return None
    return {
        'code': row['code'], 'lastName': row['last_name'], 'firstName': row['first_name'],
        'middleName': row['middle_name'], 'phone': row['phone'], 'whatsapp': row['whatsapp'],
        'telegram': row['telegram'], 'instagram': row['instagram'], 'tiktok': row['tiktok'],
        'facebook': row['facebook'], 'email': row['email'],
        'birthDate': row['birth_date'] if 'birth_date' in row.keys() else '',
        'country': row['country'] if 'country' in row.keys() else '',
        'city': row['city'] if 'city' in row.keys() else '',
        'photo': ('/media/' + row['photo']) if 'photo' in row.keys() and row['photo'] else '',
    }


REGISTRY_SELECT = """
SELECT m.*, s.last_name AS s_last, s.first_name AS s_first,
       COALESCE(NULLIF(s.middle_name, ''), m.sponsor_middle) AS s_middle,
       (SELECT COUNT(*) FROM members c WHERE c.sponsor_id = m.id) AS child_count
FROM members m LEFT JOIN members s ON s.id = m.sponsor_id
"""


def registry_row(row: sqlite3.Row) -> dict:
    data = public_member(row)
    data.update({
        'id': row['id'], 'createdAt': row['created_at'],
        'sponsorLast': row['s_last'] or '', 'sponsorFirst': row['s_first'] or '',
        'sponsorMiddle': row['s_middle'] or '' if row['sponsor_id'] else '',
        'childCount': row['child_count'],
    })
    if row['account'] is None:
        # Profiles bound to a device key (not to an account) can lose that device;
        # the admin can always issue a personal access link for them.
        data['needsInviteAccess'] = True
    return data


# ---------------------------------------------------------------- store

class Store:
    def __init__(self, path: Path, page_size: int = 50):
        self.path = path
        self.page_size = page_size
        init_db(path)

    def conn(self) -> sqlite3.Connection:
        return connect(self.path)

    # sessions -------------------------------------------------------
    def create_session(self, account: str, admin: bool, days: int = 30) -> str:
        token = secrets.token_urlsafe(32)
        expires = datetime.now(timezone.utc).timestamp() + days * 86400
        expires_iso = datetime.fromtimestamp(expires, timezone.utc).isoformat()
        with transaction(self.path) as conn:
            conn.execute('DELETE FROM sessions WHERE expires_at < ?', (datetime.now(timezone.utc).isoformat(),))
            conn.execute('INSERT INTO sessions VALUES (?,?,?,?)', (sha256(token), account, int(admin), expires_iso))
        return token

    def session(self, token: str | None) -> dict | None:
        if not token:
            return None
        conn = self.conn()
        try:
            row = conn.execute('SELECT * FROM sessions WHERE token_hash = ? AND expires_at > ?',
                               (sha256(token), datetime.now(timezone.utc).isoformat())).fetchone()
        finally:
            conn.close()
        return {'account': row['account'], 'admin': bool(row['admin'])} if row else None

    def drop_session(self, token: str | None) -> None:
        if not token:
            return
        with transaction(self.path) as conn:
            conn.execute('DELETE FROM sessions WHERE token_hash = ?', (sha256(token),))

    # lookups ---------------------------------------------------------
    @staticmethod
    def _member_by_account(conn, account: str | None):
        if not account:
            return None
        return conn.execute('SELECT * FROM members WHERE account = ?', (account,)).fetchone()

    @staticmethod
    def _member_by_key(conn, secret: str | None):
        if not secret or not HEX64.match(secret):
            return None
        return conn.execute('SELECT m.* FROM issuer_keys k JOIN members m ON m.id = k.member_id WHERE k.key_hash = ?',
                            (sha256(secret),)).fetchone()

    @staticmethod
    def _new_code(conn) -> str:
        while True:
            code = 'M' + secrets.token_hex(5).upper()
            if not conn.execute('SELECT 1 FROM members WHERE code = ?', (code,)).fetchone():
                return code

    @staticmethod
    def _add_key(conn, key_hash: str, member_id: int) -> None:
        conn.execute('INSERT OR IGNORE INTO issuer_keys VALUES (?,?,?)', (key_hash, member_id, now_iso()))
        owner = conn.execute('SELECT member_id FROM issuer_keys WHERE key_hash = ?', (key_hash,)).fetchone()
        if owner['member_id'] != member_id:
            raise ApiError(400, 'badForm')

    def _insert_member(self, conn, values: dict, sponsor_id, account, invitation_id, submission_key,
                       ref_invitation_id=None) -> sqlite3.Row:
        if conn.execute('SELECT 1 FROM members WHERE phone_digits = ?', (values['phoneDigits'],)).fetchone():
            raise ApiError(409, 'alreadyRegistered')
        cur = conn.execute(
            """INSERT INTO members (code, sponsor_id, account, invitation_id, submission_key, last_name, first_name,
               middle_name, phone, phone_digits, whatsapp, telegram, instagram, tiktok, facebook, sponsor_middle, created_at,
               email, last_active_at, birth_date, country, city)
               VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?,?)""",
            (self._new_code(conn), sponsor_id, account, invitation_id, submission_key, values['lastName'],
             values['firstName'], values['middleName'], values['phone'], values['phoneDigits'], values['whatsapp'],
             values['telegram'], values['instagram'], values['tiktok'], values['facebook'],
             values.get('sponsorMiddle', ''), now_iso(), values['email'], now_iso(), values['birthDate'], values['country'], values['city']))
        ref = ref_invitation_id or invitation_id
        if ref:
            conn.execute('UPDATE members SET ref_invitation_id = ? WHERE id = ?', (ref, cur.lastrowid))
        return conn.execute('SELECT * FROM members WHERE id = ?', (cur.lastrowid,)).fetchone()

    @staticmethod
    def permanent_link(conn, member_id: int, issuer: str) -> str:
        """The member's one referral link: the same token every time; a new one only after the admin revoked it."""
        row = conn.execute("""SELECT token FROM invitations WHERE owner_member_id = ? AND purpose = 'registration'
                              AND permanent = 1 AND revoked_at IS NULL ORDER BY id LIMIT 1""", (member_id,)).fetchone()
        if row:
            return row['token']
        token = secrets.token_urlsafe(24)
        conn.execute("""INSERT INTO invitations (token, purpose, owner_member_id, target_member_id, issuer, request_key,
                        created_at, permanent) VALUES (?, 'registration', ?, NULL, ?, ?, ?, 1)""",
                     (token, member_id, issuer, 'permanent:' + secrets.token_hex(8), now_iso()))
        return token

    # API operations --------------------------------------------------
    def member_status(self, sess: dict | None, bearer: str | None) -> dict:
        """Whether the cabinet open on this device belongs to a member the admin has blocked."""
        conn = self.conn()
        try:
            member = self._member_by_key(conn, bearer) or self._member_by_account(conn, sess and sess['account'])
        finally:
            conn.close()
        return {'known': bool(member), 'blocked': bool(member and member['status'] == 'blocked')}

    def session_info(self, sess: dict | None) -> dict:
        conn = self.conn()
        try:
            member = self._member_by_account(conn, sess['account']) if sess else None
        finally:
            conn.close()
        return {'admin': bool(sess and sess['admin']), 'signedIn': bool(sess), 'member': public_member(member)}

    def owner_profile(self, sess: dict | None, body: dict) -> dict:
        if not sess:
            raise ApiError(401, 'restricted')
        if not sess['admin']:
            raise ApiError(403, 'restricted')
        if body.get('sponsorCode', '') not in ('', None):
            raise ApiError(400, 'badForm')
        submission = request_key(body, 'submissionKey')
        key_hash = issuer_hash(body)
        with transaction(self.path) as conn:
            existing = self._member_by_account(conn, sess['account'])
            if existing:
                if existing['submission_key'] == submission:
                    return {'member': public_member(existing)}
                raise ApiError(409, 'accessUnavailable')
            values = profile_fields(body, need_sponsor_middle=False)
            values['sponsorMiddle'] = ''
            member = self._insert_member(conn, values, None, sess['account'], None, submission)
            self._add_key(conn, key_hash, member['id'])
            return {'member': public_member(member)}

    def create_invitation(self, sess: dict | None, bearer: str | None, body: dict) -> dict:
        purpose = body.get('purpose')
        req = request_key(body, 'requestKey')
        with transaction(self.path) as conn:
            if purpose == 'registration':
                member = self._member_by_key(conn, bearer) or self._member_by_account(conn, sess and sess['account'])
                if not member:
                    raise ApiError(403 if sess or bearer else 401, 'restricted')
                if member['status'] == 'blocked':
                    raise ApiError(403, 'accountBlocked')
                from learning import link_open
                if not link_open(conn, member):          # the link opens after the whole course (except the first generation)
                    raise ApiError(403, 'linkLocked')
                conn.execute('UPDATE members SET last_active_at = ? WHERE id = ?', (now_iso(), member['id']))
                if member['account'] is not None:        # the organiser's test cabinet: one unlimited link
                    return {'token': self.permanent_link(conn, member['id'], f"member:{member['id']}"), 'permanent': True}
                from linkpacks import LinkPacks           # every other cabinet: one-time links from its pack of five
                return {'token': LinkPacks.next_token(conn, member, req), 'permanent': False}
            elif purpose == 'access':
                if not sess:
                    raise ApiError(401, 'restricted')
                if not sess['admin']:
                    raise ApiError(403, 'restricted')
                member_id = body.get('memberId')
                if not isinstance(member_id, int) or isinstance(member_id, bool):
                    raise ApiError(400, 'badForm')
                target = conn.execute('SELECT * FROM members WHERE id = ?', (member_id,)).fetchone()
                if not target:
                    raise ApiError(404, 'badForm')
                if target['account'] is not None:
                    raise ApiError(409, 'accessUnavailable')
                issuer, owner_id, target_id = f"admin:{sess['account']}", None, member_id
            else:
                raise ApiError(400, 'badForm')
            same = conn.execute('SELECT * FROM invitations WHERE issuer = ? AND request_key = ?', (issuer, req)).fetchone()
            if same:
                if same['purpose'] != purpose or same['target_member_id'] != target_id:
                    raise ApiError(400, 'badForm')
                if same['revoked_at']:
                    raise ApiError(409, 'inviteUsed')
                return {'token': same['token']}
            token = secrets.token_urlsafe(24)
            conn.execute("""INSERT INTO invitations (token, purpose, owner_member_id, target_member_id, issuer, request_key, created_at)
                            VALUES (?,?,?,?,?,?,?)""", (token, purpose, owner_id, target_id, issuer, req, now_iso()))
            return {'token': token}

    @staticmethod
    def _invitation(conn, token, purpose):
        if not isinstance(token, str) or not 8 <= len(token) <= 100:
            raise ApiError(404, 'invalidReferral')
        inv = conn.execute('SELECT * FROM invitations WHERE token = ? AND purpose = ?', (token, purpose)).fetchone()
        if not inv or inv['revoked_at']:
            raise ApiError(404, 'invalidReferral')
        return inv

    def sponsor(self, token: str | None) -> dict:
        conn = self.conn()
        try:
            inv = self._invitation(conn, token, 'registration')
            if inv['used_at'] and not inv['permanent']:
                raise ApiError(409, 'inviteUsed')
            sponsor = conn.execute('SELECT * FROM members WHERE id = ?', (inv['owner_member_id'],)).fetchone()
            if sponsor['status'] == 'blocked':
                raise ApiError(404, 'invalidReferral')
            from learning import link_open
            if not link_open(conn, sponsor):
                raise ApiError(403, 'sponsorLocked')
        finally:
            conn.close()
        return {'sponsor': {'code': sponsor['code'], 'lastName': sponsor['last_name'],
                            'firstName': sponsor['first_name'], 'middleName': sponsor['middle_name']}}

    def register(self, body: dict) -> dict:
        submission = request_key(body, 'submissionKey')
        key_hash = issuer_hash(body)
        with transaction(self.path) as conn:
            inv = self._invitation(conn, body.get('sponsorCode'), 'registration')
            earlier = conn.execute('SELECT * FROM members WHERE submission_key = ?', (submission,)).fetchone()
            if earlier:
                # Same attempt resent (e.g. the reply was lost): return it, create nothing.
                if earlier['ref_invitation_id'] == inv['id']:
                    return {'member': public_member(earlier)}
                raise ApiError(400, 'badForm')
            if inv['used_at'] and not inv['permanent']:
                raise ApiError(409, 'inviteUsed')
            sponsor = conn.execute('SELECT * FROM members WHERE id = ?', (inv['owner_member_id'],)).fetchone()
            if sponsor['status'] == 'blocked':
                raise ApiError(404, 'invalidReferral')
            from learning import link_open
            if not link_open(conn, sponsor):
                raise ApiError(403, 'sponsorLocked')
            values = profile_fields(body, need_sponsor_middle=not sponsor['middle_name'])
            if sponsor['middle_name']:
                values['sponsorMiddle'] = ''
            from member_auth import email_taken, hash_password, valid_password
            if body.get('consent') is not True:                   # privacy policy accepted (checkbox)
                raise ApiError(400, 'consentRequired')
            password = valid_password(body.get('password'))       # e-mail + this password open the cabinet
            if email_taken(conn, values['email']):
                raise ApiError(409, 'emailTaken')
            if inv['permanent']:
                member = self._insert_member(conn, values, sponsor['id'], None, None, submission, inv['id'])
            else:
                member = self._insert_member(conn, values, sponsor['id'], None, inv['id'], submission)
            self._add_key(conn, key_hash, member['id'])
            conn.execute('UPDATE members SET password_hash = ?, consent_at = ?, consent_version = ?, consent_lang = ?, admin_seen = 0 '
                         'WHERE id = ?', (hash_password(password), now_iso(), PRIVACY_VERSION,
                                          str(body.get('consentLang') or '')[:5], member['id']))
            if not inv['permanent']:
                conn.execute('UPDATE invitations SET used_at = ? WHERE id = ? AND used_at IS NULL', (now_iso(), inv['id']))
            return {'member': public_member(member)}

    def resume_registration(self, body: dict) -> dict:
        key_hash = issuer_hash(body)
        conn = self.conn()
        try:
            inv = self._invitation(conn, body.get('sponsorCode'), 'registration')
            member = conn.execute(
                """SELECT m.* FROM members m JOIN issuer_keys k ON k.member_id = m.id
                   WHERE m.ref_invitation_id = ? AND k.key_hash = ?""", (inv['id'], key_hash)).fetchone()
        finally:
            conn.close()
        if not member:
            raise ApiError(409, 'inviteUsed')
        return {'member': public_member(member)}

    def activate(self, body: dict) -> dict:
        key_hash = issuer_hash(body)
        with transaction(self.path) as conn:
            inv = self._invitation(conn, body.get('token'), 'access')
            member = conn.execute('SELECT * FROM members WHERE id = ?', (inv['target_member_id'],)).fetchone()
            if member['status'] == 'blocked':
                raise ApiError(403, 'accountBlocked')
            if inv['used_at']:
                known = conn.execute('SELECT member_id FROM issuer_keys WHERE key_hash = ?', (key_hash,)).fetchone()
                if known and known['member_id'] == member['id']:
                    return {'member': public_member(member)}
                raise ApiError(409, 'accessUnavailable')
            self._add_key(conn, key_hash, member['id'])
            conn.execute('UPDATE invitations SET used_at = ? WHERE id = ?', (now_iso(), inv['id']))
            conn.execute('UPDATE members SET last_active_at = ? WHERE id = ?', (now_iso(), member['id']))
            return {'member': public_member(member)}

    def registrations(self, sess: dict | None, query: dict) -> dict:
        if not sess:
            raise ApiError(401, 'restricted')
        if not sess['admin']:
            raise ApiError(403, 'restricted')
        view = query.get('view', 'list')

        def cursor(name):
            raw = query.get(name)
            if raw is None or raw == '':
                return None
            if not raw.isdigit():
                raise ApiError(400, 'badForm')
            return int(raw)

        size = self.page_size
        conn = self.conn()
        try:
            if view == 'list':
                before = cursor('before')
                rows = conn.execute(REGISTRY_SELECT + ' WHERE (? IS NULL OR m.id < ?) ORDER BY m.id DESC LIMIT ?',
                                    (before, before, size + 1)).fetchall()
            elif view == 'tree':
                parent, after = cursor('parent'), cursor('after')
                rows = conn.execute(REGISTRY_SELECT + """ WHERE m.sponsor_id IS ? AND (? IS NULL OR m.id > ?)
                                    ORDER BY m.id ASC LIMIT ?""", (parent, after, after, size + 1)).fetchall()
            else:
                raise ApiError(400, 'badForm')
            total = conn.execute('SELECT COUNT(*) FROM members').fetchone()[0]
        finally:
            conn.close()
        more = len(rows) > size
        rows = rows[:size]
        return {'rows': [registry_row(r) for r in rows], 'next': rows[-1]['id'] if more else None, 'total': total}
