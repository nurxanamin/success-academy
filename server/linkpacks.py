"""Referral links in packs of five one-time links.

Every cabinet except the organiser's test cabinet gets a pack of 5 one-time registration links (one person per
link). The cabinet shows them with a mark: not copied yet / copied. Once all five are used, the member may send a
request for a new pack (a short form); the admin sees the request with the form and grants a new pack with one
button. The organiser's test cabinet keeps its one unlimited link. The links still open only after the exam
(learning.link_open).
"""
from __future__ import annotations

import json
import secrets

from store import ApiError, connect, now_iso, transaction

PACK = 5
RANKS = ('none', 'Star', 'Bronze Star', 'Silver Star', 'Gold Star', 'Crown Star', 'Shining Star', 'Diamond Star',
         'Royal Star', 'King Star', 'World Star', 'Double World Star')

SCHEMA = """
CREATE TABLE IF NOT EXISTS link_requests (
  id         INTEGER PRIMARY KEY AUTOINCREMENT,
  member_id  INTEGER NOT NULL REFERENCES members(id),
  data       TEXT NOT NULL,               -- the form: names, sponsor, phone, messengers, career rank, partners
  status     TEXT NOT NULL DEFAULT 'new', -- new | granted
  created_at TEXT NOT NULL,
  handled_at TEXT,
  handled_by TEXT,
  admin_seen INTEGER NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS link_requests_member ON link_requests(member_id);
"""


def _clean(v, n=120):
    return str(v or '').strip()[:n]


class LinkPacks:
    def __init__(self, db):
        self.db = db
        conn = connect(db)
        try:
            conn.executescript(SCHEMA)
        finally:
            conn.close()
        with transaction(db) as conn:
            cols = {r[1] for r in conn.execute('PRAGMA table_info(invitations)')}
            if 'slot' not in cols:          # 1..5: the place of the link in the member's current pack
                conn.execute('ALTER TABLE invitations ADD COLUMN slot INTEGER')
            if 'copied_at' not in cols:     # when the member first copied the link
                conn.execute('ALTER TABLE invitations ADD COLUMN copied_at TEXT')
            # the unlimited links of ordinary cabinets stop working: they get one-time packs instead
            conn.execute("""UPDATE invitations SET revoked_at = ? WHERE permanent = 1 AND revoked_at IS NULL
                            AND owner_member_id IN (SELECT id FROM members WHERE account IS NULL)""", (now_iso(),))

    # ------------------------------------------------------------ the pack
    @staticmethod
    def _slots(conn, member_id):  # noqa: D102
        return {r['slot']: r for r in conn.execute(
            """SELECT * FROM invitations WHERE owner_member_id = ? AND purpose = 'registration' AND slot IS NOT NULL
               AND revoked_at IS NULL ORDER BY slot""", (member_id,))}

    @classmethod
    def ensure(cls, conn, member_id):
        """The member's current pack (created on first use), slot -> invitation row."""
        have = cls._slots(conn, member_id)
        for k in range(1, PACK + 1):
            if k not in have:
                conn.execute("""INSERT INTO invitations (token, purpose, owner_member_id, target_member_id, issuer, request_key,
                                created_at, permanent, slot) VALUES (?, 'registration', ?, NULL, ?, ?, ?, 0, ?)""",
                             (secrets.token_urlsafe(24), member_id, f'member:{member_id}', 'pack:' + secrets.token_hex(8),
                              now_iso(), k))
        return cls._slots(conn, member_id)

    @classmethod
    def next_token(cls, conn, member, request_key):
        """A link of the pack for the old API ("give me a link"): the same one for a repeated request, otherwise a
        free one that was not handed out yet, then any free one."""
        slots = cls.ensure(conn, member['id'])
        for r in slots.values():
            if r['request_key'] == request_key:
                if r['used_at']:
                    raise ApiError(409, 'inviteUsed')
                return r['token']
        free = [r for r in slots.values() if not r['used_at']]
        if not free:
            raise ApiError(409, 'packEmpty')
        pick = next((r for r in free if not r['copied_at']), free[0])
        conn.execute('UPDATE invitations SET request_key = ?, copied_at = COALESCE(copied_at, ?) WHERE id = ?',
                     (request_key, now_iso(), pick['id']))
        return pick['token']

    def _view(self, conn, member_id):
        slots = self.ensure(conn, member_id)
        used_by = {r['ref_invitation_id']: r for r in conn.execute(
            'SELECT id, first_name, last_name, ref_invitation_id, created_at FROM members WHERE ref_invitation_id IN (%s)'
            % ','.join('?' * len(slots)), [r['id'] for r in slots.values()])} if slots else {}
        links = []
        for k, r in sorted(slots.items()):
            who = used_by.get(r['id'])
            links.append({'slot': k, 'token': None if r['used_at'] else r['token'], 'copied': bool(r['copied_at']),
                          'used': bool(r['used_at']), 'usedAt': r['used_at'],
                          'usedBy': f"{who['first_name']} {who['last_name']}".strip() if who else None})
        pending = conn.execute("SELECT id, created_at FROM link_requests WHERE member_id = ? AND status = 'new' ORDER BY id DESC",
                               (member_id,)).fetchone()
        granted = conn.execute("SELECT COUNT(*) FROM link_requests WHERE member_id = ? AND status = 'granted'", (member_id,)).fetchone()[0]
        return {'links': links, 'pack': PACK, 'used': sum(1 for x in links if x['used']),
                'allUsed': all(x['used'] for x in links), 'pending': {'id': pending['id'], 'at': pending['created_at']} if pending else None,
                'packsGranted': granted}

    def _member(self, conn, member):
        if not member:
            raise ApiError(401, 'restricted')
        if member['account'] is not None:
            raise ApiError(409, 'unlimited')          # the test cabinet has its one unlimited link
        if member['status'] == 'blocked':
            raise ApiError(403, 'accountBlocked')
        from learning import link_open
        return link_open(conn, member)

    def mine(self, member) -> dict:
        with transaction(self.db) as conn:
            if member and member['account'] is not None:
                return {'unlimited': True}
            open_ = self._member(conn, member)
            out = self._view(conn, member['id'])
            out['open'] = open_
            if not open_:                              # links open after the exam: no tokens before that
                for x in out['links']:
                    x['token'] = None
            me = conn.execute('SELECT * FROM members WHERE id = ?', (member['id'],)).fetchone()
            sp = conn.execute('SELECT first_name, last_name FROM members WHERE id = ?', (me['sponsor_id'],)).fetchone() if me['sponsor_id'] else None
            out['profile'] = {'firstName': me['first_name'], 'lastName': me['last_name'], 'phone': me['phone'],
                              'whatsapp': me['whatsapp'], 'telegram': me['telegram'],
                              'sponsorFirstName': sp['first_name'] if sp else '', 'sponsorLastName': sp['last_name'] if sp else ''}
            out['ranks'] = list(RANKS)
            return out

    def copied(self, member, body) -> dict:
        slot = body.get('slot')
        with transaction(self.db) as conn:
            if not self._member(conn, member):
                raise ApiError(403, 'linkLocked')
            if slot not in range(1, PACK + 1):
                raise ApiError(400, 'badForm')
            conn.execute("""UPDATE invitations SET copied_at = COALESCE(copied_at, ?) WHERE owner_member_id = ? AND slot = ?
                            AND revoked_at IS NULL""", (now_iso(), member['id'], slot))
            return self._view(conn, member['id'])

    def request(self, member, body) -> dict:
        """The request for a new pack: only once every link of the pack is used, one open request at a time."""
        data = {k: _clean(body.get(k)) for k in ('firstName', 'lastName', 'sponsorFirstName', 'sponsorLastName',
                                                 'phone', 'whatsapp', 'telegram', 'rank')}
        try:
            data['partners'] = int(body.get('partners'))
        except (TypeError, ValueError):
            data['partners'] = 0
        if not all(data[k] for k in ('firstName', 'lastName', 'sponsorFirstName', 'sponsorLastName', 'phone')):
            raise ApiError(400, 'badForm')
        if not (data['whatsapp'] or data['telegram']):
            raise ApiError(400, 'messengerRequired')
        if data['rank'] not in RANKS or data['partners'] not in range(1, PACK + 1):
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            if not self._member(conn, member):
                raise ApiError(403, 'linkLocked')
            view = self._view(conn, member['id'])
            if not view['allUsed']:
                raise ApiError(409, 'packNotUsed')
            if view['pending']:
                raise ApiError(409, 'requestPending')
            conn.execute('INSERT INTO link_requests (member_id, data, created_at) VALUES (?,?,?)',
                         (member['id'], json.dumps(data, ensure_ascii=False), now_iso()))
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), f"member:{member['id']}", 'link-request', member['id'], f"{data['rank']} / {data['partners']}"))
            return self._view(conn, member['id'])

    # ------------------------------------------------------------ the admin panel
    def grant(self, member_id: int, account: str, request_id: int | None = None) -> dict:
        """A new pack: the used links leave the pack (the people registered by them stay), new links take their place.
        Links not used yet stay as they are (someone may already have them)."""
        with transaction(self.db) as conn:
            m = conn.execute('SELECT * FROM members WHERE id = ?', (member_id,)).fetchone()
            if not m:
                raise ApiError(404, 'notFound')
            if m['account'] is not None:
                raise ApiError(409, 'unlimited')
            self.ensure(conn, member_id)
            conn.execute("""UPDATE invitations SET slot = NULL WHERE owner_member_id = ? AND slot IS NOT NULL
                            AND used_at IS NOT NULL""", (member_id,))
            self.ensure(conn, member_id)
            q = "UPDATE link_requests SET status = 'granted', handled_at = ?, handled_by = ?, admin_seen = 1 WHERE member_id = ? AND status = 'new'"
            conn.execute(q, (now_iso(), account, member_id))
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), account, 'link-pack', member_id, f'request #{request_id}' if request_id else 'manual'))
            return self._view(conn, member_id)

    def admin_requests(self, data: dict) -> dict:
        from admin import Admin, full_name
        conn = connect(self.db)
        try:
            _, _, depth, _ = Admin._structure(conn)
            rows = conn.execute("""SELECT r.id AS r_id, r.data, r.status, r.created_at AS r_at, r.handled_at, r.admin_seen, m.*,
                                          s.first_name AS s_first_name, s.last_name AS s_last_name, s.middle_name AS s_middle_name, s.id AS s_id
                                   FROM link_requests r JOIN members m ON m.id = r.member_id LEFT JOIN members s ON s.id = m.sponsor_id
                                   ORDER BY r.status = 'granted', r.id DESC LIMIT 300""").fetchall()
            unseen = conn.execute("SELECT COUNT(*) FROM link_requests WHERE admin_seen = 0").fetchone()[0]
            out = []
            for r in rows:
                view = self._view_ro(conn, r['id'])
                out.append({'id': r['r_id'], 'status': r['status'], 'at': r['r_at'], 'handledAt': r['handled_at'],
                            'seen': bool(r['admin_seen']), 'form': json.loads(r['data']),
                            'member': {'id': r['id'], 'name': full_name(r), 'level': depth.get(r['id']), 'phone': r['phone'],
                                       'email': r['email'], 'whatsapp': r['whatsapp'], 'telegram': r['telegram'], 'country': r['country']},
                            'sponsor': {'id': r['s_id'], 'name': full_name(r, 's_')} if r['s_id'] else None, 'pack': view})
        finally:
            conn.close()
        return {'unseen': unseen, 'rows': out}

    def _view_ro(self, conn, member_id):
        slots = self._slots(conn, member_id)
        return {'used': sum(1 for r in slots.values() if r['used_at']), 'total': len(slots),
                'granted': conn.execute("SELECT COUNT(*) FROM link_requests WHERE member_id = ? AND status = 'granted'",
                                        (member_id,)).fetchone()[0]}

    def admin_member(self, member_id: int) -> dict:
        with transaction(self.db) as conn:
            m = conn.execute('SELECT * FROM members WHERE id = ?', (member_id,)).fetchone()
            if not m:
                raise ApiError(404, 'notFound')
            if m['account'] is not None:
                return {'unlimited': True}
            return self._view(conn, member_id)

    def seen(self) -> int:
        with transaction(self.db) as conn:
            conn.execute('UPDATE link_requests SET admin_seen = 1 WHERE admin_seen = 0')
        return 0

    def unseen(self) -> int:
        conn = connect(self.db)
        try:
            return conn.execute('SELECT COUNT(*) FROM link_requests WHERE admin_seen = 0').fetchone()[0]
        finally:
            conn.close()
