"""Signing in to the cabinet with the e-mail and the password chosen at registration.

The password is stored only as a salted PBKDF2 hash. A successful sign-in issues a fresh device key
(the same kind of key a registration gives the browser), so every cabinet request keeps working as
before; signing out deletes that key. Failed attempts are limited per e-mail and per address.
A forgotten password is reset by the administration (admin panel → member → new password).
"""
from __future__ import annotations

import hashlib
import hmac
import secrets
import threading
import time
from pathlib import Path

from store import ApiError, HEX64, Store, connect, now_iso, public_member, sha256, transaction

ITERATIONS = 240_000
MIN_LEN, MAX_LEN = 8, 128
WINDOW, MAX_FAILS = 15 * 60, 10
_DUMMY = 'pbkdf2_sha256$%d$%s$%s' % (ITERATIONS, '00' * 16, '00' * 32)


def hash_password(password: str) -> str:
    salt = secrets.token_bytes(16)
    digest = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), salt, ITERATIONS)
    return f'pbkdf2_sha256${ITERATIONS}${salt.hex()}${digest.hex()}'


def check_password(password: str, stored: str | None) -> bool:
    try:
        algo, iters, salt, digest = (stored or _DUMMY).split('$')
        got = hashlib.pbkdf2_hmac('sha256', password.encode('utf-8'), bytes.fromhex(salt), int(iters))
        return bool(stored) and algo == 'pbkdf2_sha256' and hmac.compare_digest(got.hex(), digest)
    except (ValueError, TypeError):
        return False


def valid_password(value) -> str:
    if not isinstance(value, str) or not MIN_LEN <= len(value) <= MAX_LEN or not value.strip():
        raise ApiError(400, 'badPassword')
    return value


def email_taken(conn, email: str, except_id: int | None = None) -> bool:
    return bool(conn.execute("SELECT 1 FROM members WHERE lower(email) = lower(?) AND email <> '' AND id <> ?",
                             (email.strip(), except_id or 0)).fetchone())


class MemberAuth:
    def __init__(self, db: Path):
        self.db = db
        self._fails: dict[str, list[float]] = {}
        self._lock = threading.Lock()
        with transaction(db) as conn:
            if 'password_hash' not in {r[1] for r in conn.execute('PRAGMA table_info(members)')}:
                conn.execute('ALTER TABLE members ADD COLUMN password_hash TEXT')
            conn.execute('CREATE INDEX IF NOT EXISTS members_email ON members(lower(email))')
            conn.execute('''CREATE TABLE IF NOT EXISTS admin_credentials (
                account TEXT PRIMARY KEY, password_hash TEXT NOT NULL, updated_at TEXT NOT NULL)''')

    # ------------------------------------------------------------ attempt limit
    def _limited(self, *keys) -> bool:
        now = time.monotonic()
        with self._lock:
            for k in keys:
                self._fails[k] = [t for t in self._fails.get(k, []) if now - t < WINDOW]
            return any(len(self._fails[k]) >= MAX_FAILS for k in keys)

    def _fail(self, *keys):
        with self._lock:
            for k in keys:
                self._fails.setdefault(k, []).append(time.monotonic())

    # ------------------------------------------------------------ sign in / out
    def login(self, body: dict, address: str) -> dict:
        email = str(body.get('email') or '').strip().lower()
        password = body.get('password')
        if not email or not isinstance(password, str) or len(password) > MAX_LEN:
            raise ApiError(400, 'badLogin')
        keys = ('e:' + email, 'a:' + (address or '?'))
        if self._limited(*keys):
            raise ApiError(429, 'tooManyAttempts')
        conn = connect(self.db)
        try:
            row = conn.execute("SELECT * FROM members WHERE lower(email) = ? AND password_hash IS NOT NULL ORDER BY id LIMIT 1",
                               (email,)).fetchone()
        finally:
            conn.close()
        if not check_password(password, row['password_hash'] if row else None):
            self._fail(*keys)
            raise ApiError(401, 'badLogin')
        if row['status'] == 'blocked':
            raise ApiError(403, 'accountBlocked')
        key = secrets.token_hex(32)
        with transaction(self.db) as conn:
            Store._add_key(conn, sha256(key), row['id'])
            conn.execute('UPDATE members SET last_active_at = ? WHERE id = ?', (now_iso(), row['id']))
        return {'member': public_member(row), 'issuerKey': key}

    def logout(self, bearer: str | None) -> dict:
        if bearer and HEX64.match(bearer):
            with transaction(self.db) as conn:
                conn.execute('DELETE FROM issuer_keys WHERE key_hash = ?', (sha256(bearer),))
        return {'ok': True}

    # ------------------------------------------------------------ passwords
    def change_password(self, member, body: dict) -> dict:
        if not member:
            raise ApiError(401, 'restricted')
        new = valid_password(body.get('password'))
        conn = connect(self.db)
        try:
            row = conn.execute('SELECT password_hash FROM members WHERE id = ?', (member['id'],)).fetchone()
        finally:
            conn.close()
        if row['password_hash'] and not check_password(str(body.get('current') or ''), row['password_hash']):
            raise ApiError(403, 'badCurrentPassword')
        self._store(member['id'], new, f'member:{member["id"]}')
        return {'ok': True, 'hasPassword': True}

    def admin_set(self, member_id: int, body: dict, account: str) -> dict:
        new = valid_password(body.get('password'))
        conn = connect(self.db)
        try:
            if not conn.execute('SELECT 1 FROM members WHERE id = ?', (member_id,)).fetchone():
                raise ApiError(404, 'notFound')
        finally:
            conn.close()
        self._store(member_id, new, account)
        return {'ok': True}

    # ------------------------------------------------------------ the administrator's own password
    # config.env gives the first password; once changed in the admin panel the stored hash is used instead.
    def admin_ok(self, account: str, password: str, config_password: str) -> bool:
        conn = connect(self.db)
        try:
            row = conn.execute('SELECT password_hash FROM admin_credentials WHERE account = ?', (account,)).fetchone()
        finally:
            conn.close()
        if row:
            return check_password(password, row['password_hash'])
        return hmac.compare_digest(password.encode('utf-8'), config_password.encode('utf-8'))

    def admin_change(self, account: str, body: dict, config_password: str) -> dict:
        new = valid_password(body.get('password'))
        if not self.admin_ok(account, str(body.get('current') or ''), config_password):
            raise ApiError(403, 'badCurrentPassword')
        with transaction(self.db) as conn:
            conn.execute('INSERT OR REPLACE INTO admin_credentials (account, password_hash, updated_at) VALUES (?,?,?)',
                         (account, hash_password(new), now_iso()))
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), account, 'admin-password', None, ''))
        return {'ok': True}

    def _store(self, member_id: int, password: str, account: str):
        with transaction(self.db) as conn:
            conn.execute('UPDATE members SET password_hash = ? WHERE id = ?', (hash_password(password), member_id))
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), account, 'password', member_id, ''))
