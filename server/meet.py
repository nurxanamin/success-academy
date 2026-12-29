"""«Онлайн-встречи»: small video meetings (up to MAX_PEERS people) right inside the cabinet.

The video and sound go directly between the participants' browsers (WebRTC, every participant connected
to every other one). The server only does three things:
  * keeps the meeting rooms (who created which room, the room's link code);
  * lets people into a room, at most MAX_PEERS at a time. Rooms are created only by signed-in members (and the
    admin); anyone who has the room's link may join as a guest with just a name (a candidate has no cabinet).
    A guest proves it is the same guest on every later request with a secret key it got when joining;
  * passes the short connection messages (offer / answer / network candidates) between the browsers.
Those messages go through the database, so a meeting works the same whether a participant is served by
the live copy or the preview copy of the site (both use the same database).

Optional relay for strict networks (TURN, e.g. coturn with "use-auth-secret"): set ACADEMY_MEET_TURN_URLS
("turn:host:3478?transport=udp,turns:host:5349") and ACADEMY_MEET_TURN_SECRET. Browsers then get short-lived
credentials made from that secret; the secret itself never leaves the server.
"""
from __future__ import annotations

import base64
import hashlib
import hmac
import json
import re
import secrets
import time
from pathlib import Path

from store import ApiError, connect, now_iso, transaction

MAX_PEERS = 4                 # mesh video: every browser sends its video to every other one
PEER_TIMEOUT = 40.0           # seconds without a poll: the participant has left (closed the tab, lost network).
                              # Was 15: seen live, an iPad loading a lesson video went quiet for longer, was dropped and
                              # joined again, and everyone's picture broke off for a second; the video itself goes
                              # browser to browser and does not need the server, so a longer wait costs nothing
AWAY_GRACE = 180.0            # a phone that minimized the browser (WhatsApp, Telegram …) stays in the meeting this long
HOST_GONE_RESET = 300.0       # the organisers left and none came back this long: the room goes back to the start
                              # (the shown video / «Сайт» close, the participants are let out with a note)
STALE_PEER = 600.0            # seconds: a participant not seen this long is removed from every room
SIGNAL_TTL = 120.0            # undelivered connection messages are dropped after this
MAX_SIGNAL = 64 * 1024        # one offer / answer / candidate (Safari's descriptions are long)
MAX_BATCH = 40
ROOM_LIMIT = 30               # rooms one person keeps (the oldest ended ones are removed first)
TITLE_LIMIT = 80
NAME_LIMIT = 60
KINDS = ('offer', 'answer', 'ice', 'state')
CODE_RE = re.compile(r'^[A-Za-z0-9_\-]{8,24}$')
PEER_RE = re.compile(r'^[A-Za-z0-9_\-]{8,32}$')
STUN = 'stun:stun.l.google.com:19302'
SHOW_SRC_RE = re.compile(r'^/media/[0-9a-f]{32}\.[a-z0-9]{2,5}$')   # only the Academy's own lesson videos
SITE_HTML_LIMIT = 1_500_000   # «Сайт» from a phone / tablet: one picture of the presenter's cabinet page (HTML)
SITE_CLASS_RE = re.compile(r'^[A-Za-z0-9_\- ]{0,300}$')
SHOW_RATES = (1.0, 1.12, 1.2)                   # «Стандартный», «Быстрый», «Очень быстрый»        # the lesson video speed the presenter sets for everyone


class Meet:
    def __init__(self, db: Path, env: dict | None = None):
        self.db = db
        env = env or {}
        self.turn_urls = [u.strip() for u in env.get('ACADEMY_MEET_TURN_URLS', '').split(',') if u.strip()]
        self.turn_secret = env.get('ACADEMY_MEET_TURN_SECRET', '').strip()
        with transaction(db) as conn:
            conn.execute('''CREATE TABLE IF NOT EXISTS meet_rooms (
                code       TEXT PRIMARY KEY,
                owner      TEXT NOT NULL,
                owner_name TEXT NOT NULL DEFAULT '',
                title      TEXT NOT NULL DEFAULT '',
                created_at TEXT NOT NULL,
                ended_at   TEXT)''')
            conn.execute('CREATE INDEX IF NOT EXISTS meet_rooms_owner ON meet_rooms(owner, created_at)')
            if 'showing' not in {r[1] for r in conn.execute('PRAGMA table_info(meet_rooms)')}:
                # «Показать материал»: the lesson video everyone in the room watches together, JSON or NULL
                conn.execute('ALTER TABLE meet_rooms ADD COLUMN showing TEXT')
            if 'host_gone_at' not in {r[1] for r in conn.execute('PRAGMA table_info(meet_rooms)')}:
                # when the last organiser left the room (NULL: one is here, or nobody has left)
                conn.execute('ALTER TABLE meet_rooms ADD COLUMN host_gone_at REAL')
            conn.execute('''CREATE TABLE IF NOT EXISTS meet_peers (
                room      TEXT NOT NULL REFERENCES meet_rooms(code) ON DELETE CASCADE,
                peer      TEXT NOT NULL,
                who       TEXT NOT NULL,
                name      TEXT NOT NULL DEFAULT '',
                joined_at REAL NOT NULL,
                seen_at   REAL NOT NULL,
                PRIMARY KEY (room, peer))''')
            if 'can_present' not in {r[1] for r in conn.execute('PRAGMA table_info(meet_peers)')}:
                # the organiser let this (registered) participant show the screen and lesson videos
                conn.execute('ALTER TABLE meet_peers ADD COLUMN can_present INTEGER NOT NULL DEFAULT 0')
            if 'co_host' not in {r[1] for r in conn.execute('PRAGMA table_info(meet_peers)')}:
                # an organiser made this registered participant an organiser too (same rights, except over the owner)
                conn.execute('ALTER TABLE meet_peers ADD COLUMN co_host INTEGER NOT NULL DEFAULT 0')
            # «Сайт» from a phone / tablet: the page the presenter shows, one per room. In the database (not in the
            # server's memory): the live site and the preview are two processes on one database, and a person on the
            # preview must see the page sent through the live site (seen live: the other side saw nothing)
            conn.execute('''CREATE TABLE IF NOT EXISTS meet_sites (
                room  TEXT PRIMARY KEY,
                peer  TEXT NOT NULL,
                v     INTEGER NOT NULL DEFAULT 0,
                hv    INTEGER NOT NULL DEFAULT 0,
                html  TEXT NOT NULL DEFAULT '',
                bc    TEXT NOT NULL DEFAULT '',
                w     INTEGER NOT NULL DEFAULT 0,
                h     INTEGER NOT NULL DEFAULT 0,
                y     INTEGER NOT NULL DEFAULT 0,
                at    REAL NOT NULL DEFAULT 0)''')
            conn.execute('''CREATE TABLE IF NOT EXISTS meet_signals (
                id        INTEGER PRIMARY KEY AUTOINCREMENT,
                room      TEXT NOT NULL,
                to_peer   TEXT NOT NULL,
                from_peer TEXT NOT NULL,
                kind      TEXT NOT NULL,
                data      TEXT NOT NULL,
                at        REAL NOT NULL)''')
            conn.execute('CREATE INDEX IF NOT EXISTS meet_signals_to ON meet_signals(room, to_peer, id)')

    # ------------------------------------------------------------ helpers
    @staticmethod
    def _who(member, issuer) -> str:
        if not member and not issuer:
            raise ApiError(401, 'restricted')
        return f"member:{member['id']}" if member else issuer

    @staticmethod
    def _guest_who(body) -> str:
        key = body.get('guestKey')
        if not isinstance(key, str) or not 16 <= len(key) <= 64:
            raise ApiError(401, 'restricted')
        return 'guest:' + hashlib.sha256(key.encode()).hexdigest()[:32]

    def _caller(self, member, issuer, body) -> str:
        return self._who(member, issuer) if (member or issuer) else self._guest_who(body)

    @staticmethod
    def _display_name(member) -> str:
        if not member:
            return 'Admin'
        keys = member.keys()
        parts = [member[k] for k in ('first_name', 'last_name') if k in keys and member[k]]
        return ' '.join(parts)[:NAME_LIMIT] or (member['code'] if 'code' in keys else '') or 'Partner'

    def ice_servers(self, who: str) -> list:
        servers = [{'urls': [STUN]}]
        if self.turn_urls and self.turn_secret:
            user = f'{int(time.time()) + 12 * 3600}:{hashlib.sha256(who.encode()).hexdigest()[:12]}'
            cred = base64.b64encode(hmac.new(self.turn_secret.encode(), user.encode(), hashlib.sha1).digest()).decode()
            servers.append({'urls': self.turn_urls, 'username': user, 'credential': cred})
        return servers

    @staticmethod
    def _room(conn, code):
        if not isinstance(code, str) or not CODE_RE.match(code):
            raise ApiError(404, 'notFound')
        row = conn.execute('SELECT * FROM meet_rooms WHERE code = ?', (code,)).fetchone()
        if not row:
            raise ApiError(404, 'notFound')
        return row

    @staticmethod
    def _is_host(conn, room, who, co_host):
        if co_host:
            return True
        r = conn.execute('SELECT owner FROM meet_rooms WHERE code = ?', (room,)).fetchone()
        return bool(r) and r['owner'] == who

    @classmethod
    def _host_left(cls, conn, room, now=None):
        """An organiser's window left the room: if no organiser is in it any more, the 5-minute countdown starts."""
        r = conn.execute('SELECT owner FROM meet_rooms WHERE code = ?', (room,)).fetchone()
        if not r:
            return
        if not conn.execute('SELECT 1 FROM meet_peers WHERE room = ? AND (who = ? OR co_host = 1)', (room, r['owner'])).fetchone():
            conn.execute('UPDATE meet_rooms SET host_gone_at = COALESCE(host_gone_at, ?) WHERE code = ?', (now or time.time(), room))

    @classmethod
    def _drop(cls, conn, room, peer):
        p = conn.execute('SELECT who, co_host FROM meet_peers WHERE room = ? AND peer = ?', (room, peer)).fetchone()
        conn.execute('DELETE FROM meet_peers WHERE room = ? AND peer = ?', (room, peer))
        conn.execute('DELETE FROM meet_signals WHERE room = ? AND (to_peer = ? OR from_peer = ?)', (room, peer, peer))
        if p and cls._is_host(conn, room, p['who'], p['co_host']):
            cls._host_left(conn, room)

    @staticmethod
    def _host_reset(conn, room) -> bool:
        """No organiser came back within HOST_GONE_RESET: the shown video and «Сайт» close, every participant is let out
        (told so on the next poll, and does not join again by itself). True when the room was reset."""
        r = conn.execute('SELECT owner, host_gone_at FROM meet_rooms WHERE code = ?', (room,)).fetchone()
        if not r or r['host_gone_at'] is None:
            return False
        if conn.execute('SELECT 1 FROM meet_peers WHERE room = ? AND (who = ? OR co_host = 1)', (room, r['owner'])).fetchone():
            conn.execute('UPDATE meet_rooms SET host_gone_at = NULL WHERE code = ?', (room,))     # an organiser is back
            return False
        now = time.time()
        if now - r['host_gone_at'] < HOST_GONE_RESET:
            return False
        peers = [x['peer'] for x in conn.execute('SELECT peer FROM meet_peers WHERE room = ?', (room,))]
        conn.execute('DELETE FROM meet_signals WHERE room = ?', (room,))
        conn.execute('DELETE FROM meet_peers WHERE room = ?', (room,))
        conn.execute('DELETE FROM meet_sites WHERE room = ?', (room,))
        conn.execute('UPDATE meet_rooms SET showing = NULL, host_gone_at = NULL WHERE code = ?', (room,))
        for p in peers:
            conn.execute('INSERT INTO meet_signals (room, to_peer, from_peer, kind, data, at) VALUES (?,?,?,?,?,?)',
                         (room, p, '', 'closed', '{}', now))
        return True

    @classmethod
    def _sweep(cls, conn, room=None):
        now = time.time()
        if room:
            gone = [r['peer'] for r in conn.execute('SELECT peer FROM meet_peers WHERE room = ? AND seen_at < ?',
                                                   (room, now - PEER_TIMEOUT))]
            for p in gone:
                cls._drop(conn, room, p)
        # people who left a room nobody polls any more (the last one closed the tab) stayed listed for ever: gone everywhere
        # after STALE_PEER; their room shows them as away already after PEER_TIMEOUT
        for r in conn.execute('SELECT room, peer FROM meet_peers WHERE seen_at < ?', (now - STALE_PEER,)).fetchall():
            cls._drop(conn, r['room'], r['peer'])
        if room:
            cls._host_reset(conn, room)
        conn.execute('DELETE FROM meet_signals WHERE at < ?', (now - SIGNAL_TTL,))
        conn.execute('DELETE FROM meet_sites WHERE NOT EXISTS (SELECT 1 FROM meet_peers p WHERE p.room = meet_sites.room AND p.peer = meet_sites.peer)')

    @staticmethod
    def _role(who, can_present, owner, co_host=0) -> dict:
        """owner: the link's owner; host: an organiser (the owner or one it appointed); member: has a cabinet (only
        members may be appointed or allowed to present); present: may show the screen and lesson videos."""
        is_owner = who == owner
        member = not who.startswith('guest:')
        host = is_owner or (member and bool(co_host))
        return {'owner': is_owner, 'host': host, 'member': member, 'present': host or (member and bool(can_present))}

    @classmethod
    def _peers(cls, conn, room, owner=''):
        now = time.time()
        return [dict({'peer': r['peer'], 'name': r['name'], 'mine': False, 'away': r['seen_at'] > now + 1},
                     **cls._role(r['who'], r['can_present'], owner, r['co_host']))
                for r in conn.execute('SELECT peer, name, who, can_present, co_host, seen_at FROM meet_peers WHERE room = ? ORDER BY joined_at', (room,))]

    def _caller_host(self, conn, row, who, peer):
        me = conn.execute('SELECT who, can_present, co_host FROM meet_peers WHERE room = ? AND peer = ?', (row['code'], peer)).fetchone()
        if not me or me['who'] != who:
            raise ApiError(410, 'meetGone')
        role = self._role(who, me['can_present'], row['owner'], me['co_host'])
        if not role['host']:
            raise ApiError(403, 'restricted')
        return role

    @staticmethod
    def _public_room(row, live=0, me=None) -> dict:
        return {'code': row['code'], 'title': row['title'], 'ownerName': row['owner_name'], 'createdAt': row['created_at'],
                'ended': bool(row['ended_at']), 'live': live, 'mine': me is not None and row['owner'] == me}

    @staticmethod
    def _peer_id(body) -> str:
        peer = body.get('peer')
        if not isinstance(peer, str) or not PEER_RE.match(peer):
            raise ApiError(400, 'badForm')
        return peer

    # ------------------------------------------------------------ rooms
    def create(self, member, issuer, body: dict) -> dict:
        """Kept for old open pages: there is one permanent room per partner now, so it returns that room."""
        return self.room(member, issuer)

    def _create_extra(self, member, issuer, body: dict) -> dict:
        who = self._who(member, issuer)
        title = str(body.get('title') or '').strip()[:TITLE_LIMIT]
        with transaction(self.db) as conn:
            code = secrets.token_urlsafe(9)
            conn.execute('INSERT INTO meet_rooms (code, owner, owner_name, title, created_at) VALUES (?,?,?,?,?)',
                         (code, who, self._display_name(member), title, now_iso()))
            old = [r['code'] for r in conn.execute('SELECT code FROM meet_rooms WHERE owner = ? '
                                                   'ORDER BY (ended_at IS NULL), created_at DESC LIMIT -1 OFFSET ?',
                                                   (who, ROOM_LIMIT))]
            for c in old:
                conn.execute('DELETE FROM meet_signals WHERE room = ?', (c,))
                conn.execute('DELETE FROM meet_rooms WHERE code = ?', (c,))
            row = conn.execute('SELECT * FROM meet_rooms WHERE code = ?', (code,)).fetchone()
            return {'room': self._public_room(row, 0, who)}

    def room(self, member, issuer) -> dict:
        """The partner's one permanent meeting room (created on first use): one link to send every time.
        Rooms made before (several per person) keep working; the newest one becomes the permanent room."""
        who = self._who(member, issuer)
        with transaction(self.db) as conn:
            row = conn.execute('SELECT * FROM meet_rooms WHERE owner = ? ORDER BY created_at DESC LIMIT 1', (who,)).fetchone()
            if not row:
                code = secrets.token_urlsafe(9)
                conn.execute('INSERT INTO meet_rooms (code, owner, owner_name, title, created_at) VALUES (?,?,?,?,?)',
                             (code, who, self._display_name(member), '', now_iso()))
                row = conn.execute('SELECT * FROM meet_rooms WHERE code = ?', (code,)).fetchone()
            elif row['ended_at']:                      # a permanent link always works
                conn.execute('UPDATE meet_rooms SET ended_at = NULL WHERE code = ?', (row['code'],))
                row = conn.execute('SELECT * FROM meet_rooms WHERE code = ?', (row['code'],)).fetchone()
            elif member and row['owner_name'] != self._display_name(member):
                conn.execute('UPDATE meet_rooms SET owner_name = ? WHERE code = ?', (self._display_name(member), row['code']))
            live = conn.execute('SELECT COUNT(*) FROM meet_peers WHERE room = ? AND seen_at >= ?',
                                (row['code'], time.time() - PEER_TIMEOUT)).fetchone()[0]
        return {'room': self._public_room(row, live, who), 'max': MAX_PEERS}

    def set_title(self, member, issuer, body: dict) -> dict:
        """The topic of the partner's meeting, shown to everyone who opens the link (and live in the meeting)."""
        who = self._who(member, issuer)
        code = self.room(member, issuer)['room']['code']
        title = ' '.join(str(body.get('title') or '').split())[:TITLE_LIMIT]
        with transaction(self.db) as conn:
            conn.execute('UPDATE meet_rooms SET title = ? WHERE code = ? AND owner = ?', (title, code, who))
        return self.room(member, issuer)

    def renew(self, member, issuer, body: dict) -> dict:
        """A new link for the permanent room (the old link stops working), e.g. when it reached the wrong people."""
        who = self._who(member, issuer)
        cur = self.room(member, issuer)['room']['code']
        with transaction(self.db) as conn:
            code = secrets.token_urlsafe(9)
            conn.execute('DELETE FROM meet_signals WHERE room = ?', (cur,))
            conn.execute('DELETE FROM meet_peers WHERE room = ?', (cur,))
            conn.execute('UPDATE meet_rooms SET code = ?, showing = NULL WHERE code = ? AND owner = ?', (code, cur, who))
        return self.room(member, issuer)

    def mine(self, member, issuer) -> dict:
        who = self._who(member, issuer)
        conn = connect(self.db)
        try:
            cutoff = time.time() - PEER_TIMEOUT
            rows = conn.execute('''SELECT r.*, (SELECT COUNT(*) FROM meet_peers p WHERE p.room = r.code AND p.seen_at >= ?) AS live
                                   FROM meet_rooms r WHERE r.owner = ? ORDER BY r.created_at DESC''', (cutoff, who)).fetchall()
        finally:
            conn.close()
        return {'items': [self._public_room(r, r['live'], who) for r in rows], 'max': MAX_PEERS}

    def info(self, member, issuer, code) -> dict:
        who = self._who(member, issuer) if (member or issuer) else None
        conn = connect(self.db)
        try:
            row = self._room(conn, code)
            live = conn.execute('SELECT COUNT(*) FROM meet_peers WHERE room = ? AND seen_at >= ?',
                                (row['code'], time.time() - PEER_TIMEOUT)).fetchone()[0]
        finally:
            conn.close()
        return {'room': self._public_room(row, live, who), 'max': MAX_PEERS, 'guest': who is None}

    def end(self, member, issuer, body: dict) -> dict:
        who = self._who(member, issuer)
        with transaction(self.db) as conn:
            row = self._room(conn, body.get('code'))
            if row['owner'] != who:
                raise ApiError(403, 'restricted')
            conn.execute('UPDATE meet_rooms SET ended_at = ?, showing = NULL, host_gone_at = NULL WHERE code = ?', (now_iso(), row['code']))
            conn.execute('DELETE FROM meet_sites WHERE room = ?', (row['code'],))
            conn.execute('DELETE FROM meet_peers WHERE room = ?', (row['code'],))
            conn.execute('DELETE FROM meet_signals WHERE room = ?', (row['code'],))
        return self.mine(member, issuer)

    def remove(self, member, issuer, body: dict) -> dict:
        who = self._who(member, issuer)
        with transaction(self.db) as conn:
            row = self._room(conn, body.get('code'))
            if row['owner'] != who:
                raise ApiError(403, 'restricted')
            conn.execute('DELETE FROM meet_signals WHERE room = ?', (row['code'],))
            conn.execute('DELETE FROM meet_rooms WHERE code = ?', (row['code'],))
        return self.mine(member, issuer)

    def reopen(self, member, issuer, body: dict) -> dict:
        who = self._who(member, issuer)
        with transaction(self.db) as conn:
            row = self._room(conn, body.get('code'))
            if row['owner'] != who:
                raise ApiError(403, 'restricted')
            conn.execute('UPDATE meet_rooms SET ended_at = NULL WHERE code = ?', (row['code'],))
        return self.mine(member, issuer)

    # ------------------------------------------------------------ being in a room
    def join(self, member, issuer, body: dict) -> dict:
        guest_key = None
        if member or issuer:
            who, name = self._who(member, issuer), self._display_name(member)
            # a name chosen during this meeting is kept when the browser joins again after a dropped connection
            alias = ' '.join(str(body.get('alias') or '').split())[:NAME_LIMIT]
            if alias:
                name = alias
        else:
            name = ' '.join(str(body.get('name') or '').split())[:NAME_LIMIT]
            if not name:
                raise ApiError(400, 'badForm')
            guest_key = secrets.token_urlsafe(24)
            who = self._guest_who({'guestKey': guest_key})
        with transaction(self.db) as conn:
            row = self._room(conn, body.get('code'))
            if row['ended_at']:
                raise ApiError(410, 'meetEnded')
            self._sweep(conn, row['code'])
            row = self._room(conn, row['code'])
            peers = self._peers(conn, row['code'], row['owner'])
            if len(peers) >= MAX_PEERS:
                raise ApiError(409, 'meetFull')
            peer, now = secrets.token_urlsafe(12), time.time()
            conn.execute('INSERT INTO meet_peers (room, peer, who, name, joined_at, seen_at) VALUES (?,?,?,?,?,?)',
                         (row['code'], peer, who, name, now, now))
        return {'peer': peer, 'peers': peers, 'me': self._role(who, 0, row['owner']), 'room': self._public_room(row, len(peers) + 1, who),
                'iceServers': self.ice_servers(who), 'max': MAX_PEERS, 'guestKey': guest_key, 'name': name}

    def poll(self, member, issuer, body: dict) -> dict:
        """Send this browser's connection messages and collect the ones waiting for it, in one request."""
        who = self._caller(member, issuer, body)
        peer = self._peer_id(body)
        out = body.get('signals') or []
        if not isinstance(out, list) or len(out) > MAX_BATCH:
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            self._sweep(conn, self._room(conn, body.get('code'))['code'])
        with transaction(self.db) as conn:
            row = self._room(conn, body.get('code'))
            me = conn.execute('SELECT * FROM meet_peers WHERE room = ? AND peer = ?', (row['code'], peer)).fetchone()
            if row['ended_at']:
                raise ApiError(410, 'meetEnded')
            if not me or me['who'] != who:
                # removed by the organiser: this browser does not come back by itself (the note expires with SIGNAL_TTL)
                if conn.execute("SELECT 1 FROM meet_signals WHERE room = ? AND to_peer = ? AND kind = 'kick'", (row['code'], peer)).fetchone():
                    raise ApiError(410, 'meetKicked')
                # the organisers left more than 5 minutes ago and the room went back to the start
                if conn.execute("SELECT 1 FROM meet_signals WHERE room = ? AND to_peer = ? AND kind = 'closed'", (row['code'], peer)).fetchone():
                    raise ApiError(410, 'meetClosed')
                raise ApiError(410, 'meetGone')          # timed out or never joined: the browser joins again
            now = time.time()
            # minimized on a phone: kept in the room for AWAY_GRACE even if the phone stops the page for a while
            seen = now + AWAY_GRACE - PEER_TIMEOUT if body.get('away') else now
            conn.execute('UPDATE meet_peers SET seen_at = ? WHERE room = ? AND peer = ?', (seen, row['code'], peer))
            self._sweep(conn, row['code'])
            present = {r['peer'] for r in conn.execute('SELECT peer FROM meet_peers WHERE room = ?', (row['code'],))}
            for s in out:
                if not isinstance(s, dict) or s.get('kind') not in KINDS or s.get('to') not in present or s.get('to') == peer:
                    continue
                data = json.dumps(s.get('data'), ensure_ascii=False, separators=(',', ':'))
                if len(data) > MAX_SIGNAL:
                    continue                               # not the whole poll: the other messages still go through
                conn.execute('INSERT INTO meet_signals (room, to_peer, from_peer, kind, data, at) VALUES (?,?,?,?,?,?)',
                             (row['code'], s['to'], peer, s['kind'], data, now))
            got = conn.execute('SELECT * FROM meet_signals WHERE room = ? AND to_peer = ? ORDER BY id',
                               (row['code'], peer)).fetchall()
            if got:
                conn.execute('DELETE FROM meet_signals WHERE room = ? AND to_peer = ? AND id <= ?',
                             (row['code'], peer, got[-1]['id']))
            peers = [p for p in self._peers(conn, row['code'], row['owner']) if p['peer'] != peer]
            mine = self._role(who, me['can_present'], row['owner'], me['co_host'])
            show = self._show_public(row['showing'], who, conn)
            site = self._site_public(conn, row['code'], present, peer)
        # the organisers left: seconds until the room closes (the participants see a countdown)
        gone = None if row['host_gone_at'] is None else max(0, round(HOST_GONE_RESET - (time.time() - row['host_gone_at'])))
        return {'now': time.time(), 'hostGone': gone, 'title': row['title'], 'me': mine, 'show': show, 'site': site, 'peers': peers, 'signals': [{'from': g['from_peer'], 'kind': g['kind'], 'data': json.loads(g['data'])} for g in got]}

    # ------------------------------------------------------------ «Показать материал»
    @staticmethod
    def _show_public(raw, who, conn=None):
        if not raw:
            return None
        d = json.loads(raw)
        by = d.pop('by', '')
        d['mine'] = by == who
        if conn is not None and isinstance(d.get('src'), str):   # light copies for a weak connection, when made
            from video_opt import lite_for
            lite = lite_for(conn, d['src'].rsplit('/', 1)[-1])
            if lite:
                d['lite'], d['audio'] = '/media/' + lite['lite'], '/media/' + lite['audio']
        return d

    def show(self, member, issuer, body: dict) -> dict:
        """A signed-in participant starts, controls (play / pause / position) or closes the shared lesson video."""
        who = self._who(member, issuer)                   # guests watch, they do not choose what is shown
        peer = self._peer_id(body)
        new = body.get('show')
        with transaction(self.db) as conn:
            row = self._room(conn, body.get('code'))
            me = conn.execute('SELECT who, can_present, co_host FROM meet_peers WHERE room = ? AND peer = ?', (row['code'], peer)).fetchone()
            if row['ended_at'] or not me or me['who'] != who:
                raise ApiError(410, 'meetGone')
            if not self._role(who, me['can_present'], row['owner'], me['co_host'])['present']:
                raise ApiError(403, 'restricted')
            if new is None:
                value = None
            else:
                if not isinstance(new, dict) or not isinstance(new.get('src'), str) or not SHOW_SRC_RE.match(new['src']):
                    raise ApiError(400, 'badForm')
                try:
                    t = max(0.0, float(new.get('t') or 0))
                except (TypeError, ValueError):
                    raise ApiError(400, 'badForm')
                rate = new.get('rate', 1)
                rate = float(rate) if isinstance(rate, (int, float)) and float(rate) in SHOW_RATES else 1.0
                old = json.loads(row['showing']) if row['showing'] else {}
                value = json.dumps({'src': new['src'], 'title': str(new.get('title') or '')[:120], 't': round(t, 2),
                                    'playing': bool(new.get('playing')), 'rate': rate, 'at': time.time(), 'by': who,
                                    'v': int(old.get('v') or 0) + 1}, ensure_ascii=False)
            conn.execute('UPDATE meet_rooms SET showing = ? WHERE code = ?', (value, row['code']))
            if value is not None and not row['showing']:
                conn.execute('DELETE FROM meet_sites WHERE room = ?', (row['code'],))   # a lesson video started: it replaces «Сайт»
            out = self._show_public(value, who, conn)
        return {'now': time.time(), 'show': out}

    # ------------------------------------------------------------ «Сайт» from a phone / tablet
    # A phone cannot send its screen from the browser: it sends what its cabinet page shows (the HTML of the page
    # and where it is scrolled); the others draw the same page with the same styles, read-only.
    @staticmethod
    def _site_public(conn, code, present, peer):
        cur = conn.execute('SELECT peer, v, hv, w, h, y FROM meet_sites WHERE room = ?', (code,)).fetchone()
        if cur and cur['peer'] not in present:
            conn.execute('DELETE FROM meet_sites WHERE room = ?', (code,))     # the presenter left or timed out
            cur = None
        if not cur:
            return None
        return {'v': cur['v'], 'hv': cur['hv'], 'w': cur['w'], 'h': cur['h'], 'y': cur['y'], 'mine': cur['peer'] == peer}

    def site(self, member, issuer, body: dict) -> dict:
        who = self._who(member, issuer)
        peer = self._peer_id(body)
        new = body.get('site')
        with transaction(self.db) as conn:
            row = self._room(conn, body.get('code'))
            me = conn.execute('SELECT who, can_present, co_host FROM meet_peers WHERE room = ? AND peer = ?', (row['code'], peer)).fetchone()
            if row['ended_at'] or not me or me['who'] != who:
                raise ApiError(410, 'meetGone')
            if not self._role(who, me['can_present'], row['owner'], me['co_host'])['present']:
                raise ApiError(403, 'restricted')
            code = row['code']
            cur = conn.execute('SELECT * FROM meet_sites WHERE room = ?', (code,)).fetchone()
            if new is None:
                conn.execute('DELETE FROM meet_sites WHERE room = ? AND peer = ?', (code, peer))
                return {'ok': True}
            if not isinstance(new, dict):
                raise ApiError(400, 'badForm')
            try:
                w, h, y = int(new.get('w')), int(new.get('h')), max(0, int(new.get('y') or 0))
            except (TypeError, ValueError):
                raise ApiError(400, 'badForm')
            if not (200 <= w <= 4000 and 200 <= h <= 4000):
                raise ApiError(400, 'badForm')
            html = new.get('html')
            v = (cur['v'] if cur else 0) + 1
            hv = cur['hv'] if cur else 0
            if html is not None:
                if not isinstance(html, str) or len(html) > SITE_HTML_LIMIT:
                    raise ApiError(400, 'badForm')
                bc = new.get('bc') if isinstance(new.get('bc'), str) and SITE_CLASS_RE.match(new.get('bc')) else ''
                if not cur or cur['peer'] != peer:
                    # a new show of the site: it takes over from a lesson video or from another presenter's page
                    conn.execute('UPDATE meet_rooms SET showing = NULL WHERE code = ?', (code,))
                conn.execute('''INSERT INTO meet_sites (room, peer, v, hv, html, bc, w, h, y, at) VALUES (?,?,?,?,?,?,?,?,?,?)
                                ON CONFLICT(room) DO UPDATE SET peer = excluded.peer, v = excluded.v, hv = excluded.hv, html = excluded.html,
                                bc = excluded.bc, w = excluded.w, h = excluded.h, y = excluded.y, at = excluded.at''',
                             (code, peer, v, hv + 1, html, bc, w, h, y, time.time()))
                return {'ok': True, 'v': v, 'hv': hv + 1}
            if not cur or cur['peer'] != peer:
                raise ApiError(409, 'siteGone')            # the page is not (or no longer) this browser's: send it whole
            conn.execute('UPDATE meet_sites SET v = ?, w = ?, h = ?, y = ?, at = ? WHERE room = ?', (v, w, h, y, time.time(), code))
            return {'ok': True, 'v': v, 'hv': hv}

    def sitepage(self, member, issuer, body: dict) -> dict:
        """Any participant (guests too) fetches the page the presenter shows."""
        who = self._caller(member, issuer, body)
        peer = self._peer_id(body)
        with transaction(self.db) as conn:
            row = self._room(conn, body.get('code'))
            me = conn.execute('SELECT who FROM meet_peers WHERE room = ? AND peer = ?', (row['code'], peer)).fetchone()
            if row['ended_at'] or not me or me['who'] != who:
                raise ApiError(410, 'meetGone')
            cur = conn.execute('SELECT hv, html, bc FROM meet_sites WHERE room = ?', (row['code'],)).fetchone()
        if not cur:
            return {'hv': 0, 'html': '', 'bc': ''}
        return {'hv': cur['hv'], 'html': cur['html'], 'bc': cur['bc']}

    def grant(self, member, issuer, body: dict) -> dict:
        """The organiser lets a registered participant show the screen and lesson videos, or takes it back."""
        who = self._who(member, issuer)
        self._peer_id(body)
        target = body.get('target')
        if not isinstance(target, str) or not PEER_RE.match(target):
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            row = self._room(conn, body.get('code'))
            self._caller_host(conn, row, who, self._peer_id(body))
            t = conn.execute('SELECT who FROM meet_peers WHERE room = ? AND peer = ?', (row['code'], target)).fetchone()
            if not t:
                raise ApiError(410, 'meetGone')
            if t['who'].startswith('guest:'):
                raise ApiError(400, 'meetGuest')      # a candidate without a cabinet never presents
            on = 1 if body.get('on') else 0
            conn.execute('UPDATE meet_peers SET can_present = ? WHERE room = ? AND peer = ?', (on, row['code'], target))
            if not on and row['showing'] and json.loads(row['showing']).get('by') == t['who']:
                conn.execute('UPDATE meet_rooms SET showing = NULL WHERE code = ?', (row['code'],))   # their video closes
            peers = self._peers(conn, row['code'], row['owner'])
        return {'peers': peers}

    def cohost(self, member, issuer, body: dict) -> dict:
        """An organiser appoints a registered participant as an organiser too, or takes it back (never the owner)."""
        who = self._who(member, issuer)
        peer = self._peer_id(body)
        target = body.get('target')
        if not isinstance(target, str) or not PEER_RE.match(target):
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            row = self._room(conn, body.get('code'))
            self._caller_host(conn, row, who, peer)
            t = conn.execute('SELECT who FROM meet_peers WHERE room = ? AND peer = ?', (row['code'], target)).fetchone()
            if not t:
                raise ApiError(410, 'meetGone')
            if t['who'].startswith('guest:'):
                raise ApiError(400, 'meetGuest')
            if t['who'] == row['owner']:
                raise ApiError(403, 'restricted')     # the owner stays the organiser
            conn.execute('UPDATE meet_peers SET co_host = ? WHERE room = ? AND peer = ?', (1 if body.get('on') else 0, row['code'], target))
            peers = self._peers(conn, row['code'], row['owner'])
        return {'peers': peers}

    CMD_ACTIONS = ('mute', 'camoff', 'askmic', 'askcam', 'askboth')

    def cmd(self, member, issuer, body: dict) -> dict:
        """An organiser's command to one participant or to everyone: switch the microphone / camera off, or ask to turn
        them on (the participant decides). It travels as a message only the server writes (browsers cannot send it)."""
        who = self._who(member, issuer)
        peer = self._peer_id(body)
        action, target = body.get('action'), body.get('target')
        if action not in self.CMD_ACTIONS or not isinstance(target, str) or not (target == 'all' or PEER_RE.match(target)):
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            row = self._room(conn, body.get('code'))
            role = self._caller_host(conn, row, who, peer)
            rows = conn.execute('SELECT peer, who FROM meet_peers WHERE room = ? AND peer != ?', (row['code'], peer)).fetchall()
            if target != 'all':
                rows = [r for r in rows if r['peer'] == target]
                if not rows:
                    raise ApiError(410, 'meetGone')
            # an appointed organiser cannot switch off the owner; asking is always fine
            if action in ('mute', 'camoff') and not role['owner']:
                rows = [r for r in rows if r['who'] != row['owner']]
            now, data = time.time(), json.dumps({'action': action})
            for r in rows:
                conn.execute('INSERT INTO meet_signals (room, to_peer, from_peer, kind, data, at) VALUES (?,?,?,?,?,?)',
                             (row['code'], r['peer'], peer, 'cmd', data, now))
        return {'sent': len(rows)}

    def kick(self, member, issuer, body: dict) -> dict:
        """An organiser removes one window from the meeting: a guest, a partner or the organiser's own second window
        (a page reloaded by mistake). The removed browser is told so and does not join again by itself; the person may
        come back with the link. An appointed organiser cannot remove the owner."""
        who = self._who(member, issuer)
        peer = self._peer_id(body)
        target = body.get('target')
        if not isinstance(target, str) or not PEER_RE.match(target) or target == peer:
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            row = self._room(conn, body.get('code'))
            role = self._caller_host(conn, row, who, peer)
            t = conn.execute('SELECT who FROM meet_peers WHERE room = ? AND peer = ?', (row['code'], target)).fetchone()
            if not t:
                raise ApiError(410, 'meetGone')
            if t['who'] == row['owner'] and not role['owner']:
                raise ApiError(403, 'restricted')
            conn.execute('DELETE FROM meet_peers WHERE room = ? AND peer = ?', (row['code'], target))
            conn.execute('DELETE FROM meet_signals WHERE room = ? AND (to_peer = ? OR from_peer = ?)', (row['code'], target, target))
            conn.execute('INSERT INTO meet_signals (room, to_peer, from_peer, kind, data, at) VALUES (?,?,?,?,?,?)',
                         (row['code'], target, peer, 'kick', '{}', time.time()))
            # the lesson video they were showing closes, unless the same person is still here in another window
            if row['showing'] and json.loads(row['showing']).get('by') == t['who'] and not conn.execute(
                    'SELECT 1 FROM meet_peers WHERE room = ? AND who = ?', (row['code'], t['who'])).fetchone():
                conn.execute('UPDATE meet_rooms SET showing = NULL WHERE code = ?', (row['code'],))
            peers = self._peers(conn, row['code'], row['owner'])
        return {'peers': peers}

    def away(self, member, issuer, body: dict) -> dict:
        """The browser was minimized (another app opened): the participant stays in the room for AWAY_GRACE."""
        who = self._caller(member, issuer, body)
        peer = self._peer_id(body)
        code = body.get('code')
        if isinstance(code, str) and CODE_RE.match(code):
            with transaction(self.db) as conn:
                conn.execute('UPDATE meet_peers SET seen_at = MAX(seen_at, ?) WHERE room = ? AND peer = ? AND who = ?',
                             (time.time() + AWAY_GRACE - PEER_TIMEOUT, code, peer, who))
        return {'ok': True}

    def rename(self, member, issuer, body: dict) -> dict:
        """The name the others see during this meeting only; the next meeting starts with the profile name again."""
        who = self._caller(member, issuer, body)
        peer = self._peer_id(body)
        name = ' '.join(str(body.get('name') or '').split())[:NAME_LIMIT]
        code = body.get('code')
        if not name or not isinstance(code, str) or not CODE_RE.match(code):
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            cur = conn.execute('UPDATE meet_peers SET name = ? WHERE room = ? AND peer = ? AND who = ?', (name, code, peer, who))
            if not cur.rowcount:
                raise ApiError(410, 'meetGone')
        return {'ok': True, 'name': name}

    def leave(self, member, issuer, body: dict) -> dict:
        who = self._caller(member, issuer, body)
        peer = self._peer_id(body)
        with transaction(self.db) as conn:
            code = body.get('code')
            if isinstance(code, str) and CODE_RE.match(code) and conn.execute(
                    'SELECT 1 FROM meet_peers WHERE room = ? AND peer = ? AND who = ?', (code, peer, who)).fetchone():
                self._drop(conn, code, peer)
        return {'ok': True}
