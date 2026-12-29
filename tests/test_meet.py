"""«Онлайн-встречи»: rooms, guest joining by link, the connection-message relay, limits and access."""
import unittest

import test_api as base
from test_api import Client


class MeetTest(unittest.TestCase):
    # the same throwaway server and helpers as the API tests, without inheriting their test methods
    setUpClass = classmethod(base.ApiTest.setUpClass.__func__)
    tearDownClass = classmethod(base.ApiTest.tearDownClass.__func__)
    next_n, admin, owner = base.ApiTest.next_n, base.ApiTest.admin, base.ApiTest.owner

    def room(self, client, title='Собеседование'):
        """The partner's one permanent room, with a fresh link and the given topic (an empty room for each test)."""
        status, data = client.api('meet/renew', {})
        self.assertEqual(status, 200, data)
        status, data = client.api('meet/title', {'title': title})
        self.assertEqual(status, 200, data)
        return data['room']['code']

    def test_01_create_list_and_owner_only_actions(self):
        owner = self.owner()
        code = self.room(owner)
        status, data = owner.api('meet/mine')
        self.assertEqual(status, 200)
        self.assertIn(code, [r['code'] for r in data['items']])
        self.assertEqual(data['max'], 4)
        # nobody signed in: cannot create rooms or list them
        anon = Client(self.base)
        self.assertEqual(anon.api('meet/create', {'title': 'x'})[0], 401)
        self.assertEqual(anon.api('meet/mine')[0], 401)
        self.assertEqual(anon.api('meet/end', {'code': code})[0], 401)
        # another signed-in person cannot end someone else's room
        other = Client(self.base)
        other.login('someone-else', True)
        self.assertEqual(other.api('meet/end', {'code': code})[0], 403)
        self.assertEqual(other.api('meet/remove', {'code': code})[0], 403)

    def test_02_guest_joins_by_link_and_messages_are_relayed(self):
        owner = self.owner()
        code = self.room(owner)
        status, host = owner.api('meet/join', {'code': code})
        self.assertEqual(status, 200, host)
        self.assertEqual(host['peers'], [])
        self.assertIsNone(host['guestKey'])
        self.assertTrue(host['iceServers'])
        guest = Client(self.base)
        status, info = guest.api('meet/info?code=' + code)
        self.assertEqual(status, 200)
        self.assertTrue(info['guest'])
        self.assertEqual(info['room']['title'], 'Собеседование')
        self.assertEqual(guest.api('meet/join', {'code': code, 'name': '  '})[0], 400)      # a guest must give a name
        status, g = guest.api('meet/join', {'code': code, 'name': 'Кандидат Иван'})
        self.assertEqual(status, 200, g)
        self.assertTrue(g['guestKey'])
        self.assertEqual([p['peer'] for p in g['peers']], [host['peer']])
        # the guest offers to the host; the host gets it and answers
        offer = {'type': 'offer', 'sdp': 'v=0 test'}
        status, d = guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'],
                                            'signals': [{'to': host['peer'], 'kind': 'offer', 'data': offer}]})
        self.assertEqual(status, 200, d)
        status, d = owner.api('meet/poll', {'code': code, 'peer': host['peer'], 'signals': []})
        self.assertEqual(status, 200, d)
        self.assertEqual(d['peers'][0]['name'], 'Кандидат Иван')
        self.assertEqual(d['signals'], [{'from': g['peer'], 'kind': 'offer', 'data': offer}])
        owner.api('meet/poll', {'code': code, 'peer': host['peer'],
                                'signals': [{'to': g['peer'], 'kind': 'answer', 'data': {'type': 'answer', 'sdp': 'a'}}]})
        status, d = guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'signals': []})
        self.assertEqual(d['signals'][0]['kind'], 'answer')
        # delivered once only
        status, d = guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'signals': []})
        self.assertEqual(d['signals'], [])
        # another browser that knows the guest's peer id but not its key cannot act as that guest
        intruder = Client(self.base)
        self.assertEqual(intruder.api('meet/poll', {'code': code, 'peer': g['peer'], 'signals': []})[0], 401)
        self.assertEqual(intruder.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': 'x' * 32,
                                                    'signals': []})[0], 410)
        # a guest cannot create rooms
        self.assertEqual(guest.api('meet/create', {'title': 'x'})[0], 401)
        # leaving
        self.assertEqual(guest.api('meet/leave', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey']})[0], 200)
        status, d = owner.api('meet/poll', {'code': code, 'peer': host['peer'], 'signals': []})
        self.assertEqual(d['peers'], [])

    def test_02b_minimized_phone_stays_in_the_room(self):
        """A guest who opens WhatsApp (browser minimized) is shown as away and is not dropped after the usual 15 s."""
        import sqlite3
        import meet as meet_mod
        owner = self.owner()
        code = self.room(owner)
        status, host = owner.api('meet/join', {'code': code})
        guest = Client(self.base)
        status, g = guest.api('meet/join', {'code': code, 'name': 'Кандидат'})
        self.assertEqual(status, 200, g)
        self.assertEqual(guest.api('meet/away', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey']}), (200, {'ok': True}))
        # no poll from the phone for longer than the usual timeout
        db = sqlite3.connect(str(self.db))
        db.execute('UPDATE meet_peers SET seen_at = seen_at - ? WHERE peer = ?', (meet_mod.PEER_TIMEOUT + 30, g['peer']))
        db.commit(); db.close()
        status, d = owner.api('meet/poll', {'code': code, 'peer': host['peer'], 'signals': []})
        self.assertEqual([(p['peer'], p['away']) for p in d['peers']], [(g['peer'], True)])
        # someone else's key changes nothing (like leaving): the host is not marked away
        Client(self.base).api('meet/away', {'code': code, 'peer': host['peer'], 'guestKey': 'x' * 32})
        status, d2 = Client(self.base).api('meet/away', {'code': code, 'peer': host['peer']})
        self.assertEqual(status, 401)
        # back in the browser: an ordinary poll, no longer away
        guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'signals': []})
        status, d = owner.api('meet/poll', {'code': code, 'peer': host['peer'], 'signals': []})
        self.assertEqual([p['away'] for p in d['peers']], [False])

    def test_02c_long_gone_participant_leaves_every_room(self):
        """Seen live: a guest whose room nobody polled any more stayed listed for hours. Any meeting activity removes her."""
        import sqlite3
        import time
        import meet as meet_mod
        db = sqlite3.connect(str(self.db))
        old = time.time() - meet_mod.STALE_PEER - 60
        db.execute('INSERT INTO meet_peers (room, peer, who, name, joined_at, seen_at) VALUES (?,?,?,?,?,?)',
                   ('ghostroom', 'ghostpeer', 'guest:x', 'Гость', old, old))
        db.execute('INSERT INTO meet_peers (room, peer, who, name, joined_at, seen_at) VALUES (?,?,?,?,?,?)',
                   ('ghostroom', 'awaypeer', 'guest:y', 'Свернул', old, time.time() + 100))
        db.commit(); db.close()
        owner = self.owner()
        code = self.room(owner)
        status, host = owner.api('meet/join', {'code': code})
        self.assertEqual(status, 200, host)
        owner.api('meet/poll', {'code': code, 'peer': host['peer'], 'signals': []})
        db = sqlite3.connect(str(self.db))
        left = [r[0] for r in db.execute("SELECT peer FROM meet_peers WHERE room = 'ghostroom'")]
        db.execute("DELETE FROM meet_peers WHERE room = 'ghostroom'"); db.commit(); db.close()
        self.assertEqual(left, ['awaypeer'])

    def test_02d_a_name_changed_for_this_meeting(self):
        """Host and guest change the name the others see; only their own row changes; a rejoin keeps the chosen name."""
        owner = self.owner()
        code = self.room(owner)
        status, host = owner.api('meet/join', {'code': code})
        guest = Client(self.base)
        status, g = guest.api('meet/join', {'code': code, 'name': 'Кандидат'})
        self.assertEqual(owner.api('meet/rename', {'code': code, 'peer': host['peer'], 'name': '  Али   Бей '}), (200, {'ok': True, 'name': 'Али Бей'}))
        self.assertEqual(guest.api('meet/rename', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'name': 'Ayşe'})[0], 200)
        status, d = guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'signals': []})
        self.assertEqual([p['name'] for p in d['peers']], ['Али Бей'])
        status, d = owner.api('meet/poll', {'code': code, 'peer': host['peer'], 'signals': []})
        self.assertEqual([p['name'] for p in d['peers']], ['Ayşe'])
        # someone else's row or an empty name: refused
        self.assertEqual(guest.api('meet/rename', {'code': code, 'peer': host['peer'], 'guestKey': g['guestKey'], 'name': 'X'})[0], 410)
        self.assertEqual(owner.api('meet/rename', {'code': code, 'peer': host['peer'], 'name': '   '})[0], 400)
        # the browser joins again after a dropped connection: the chosen name stays; without it the profile name
        status, again = owner.api('meet/join', {'code': code, 'alias': 'Али Бей'})
        self.assertEqual([p['name'] for p in again['peers'] if p['peer'] == host['peer']], ['Али Бей'])
        status, fresh = owner.api('meet/join', {'code': code})
        self.assertNotIn(fresh['peer'], [p['peer'] for p in again['peers']])
        status, d = guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'signals': []})
        self.assertIn('Али Бей', [p['name'] for p in d['peers']])
        self.assertTrue(any(p['name'] not in ('Али Бей', 'Ayşe') for p in d['peers']))

    def test_02e_organiser_removes_a_window(self):
        """The organiser removes a guest and their own extra window; the removed browser is told, others cannot remove."""
        owner = self.owner()
        code = self.room(owner)
        status, host = owner.api('meet/join', {'code': code})
        status, extra = owner.api('meet/join', {'code': code})          # the same organiser, a page reloaded by mistake
        guest = Client(self.base)
        status, g = guest.api('meet/join', {'code': code, 'name': 'Кандидат'})
        gk = g['guestKey']
        # a guest cannot remove anybody; nobody removes their own current window
        self.assertEqual(guest.api('meet/kick', {'code': code, 'peer': g['peer'], 'guestKey': gk, 'target': host['peer']})[0], 401)
        self.assertEqual(owner.api('meet/kick', {'code': code, 'peer': host['peer'], 'target': host['peer']})[0], 400)
        status, d = owner.api('meet/kick', {'code': code, 'peer': host['peer'], 'target': extra['peer']})
        self.assertEqual(status, 200, d)
        self.assertEqual(sorted(p['peer'] for p in d['peers']), sorted([host['peer'], g['peer']]))
        self.assertEqual(owner.api('meet/poll', {'code': code, 'peer': extra['peer'], 'signals': []}), (410, {'error': 'meetKicked'}))
        self.assertEqual(owner.api('meet/kick', {'code': code, 'peer': host['peer'], 'target': g['peer']})[0], 200)
        self.assertEqual(guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': gk, 'signals': []}), (410, {'error': 'meetKicked'}))
        # the person may come back with the link (a new window)
        self.assertEqual(Client(self.base).api('meet/join', {'code': code, 'name': 'Кандидат'})[0], 200)
        status, d = owner.api('meet/poll', {'code': code, 'peer': host['peer'], 'signals': []})
        self.assertEqual(len(d['peers']), 1)

    def test_02c_long_connection_descriptions_go_through(self):
        """Safari's connection descriptions are long and several pile up after a reconnect: a poll over 32 KB is accepted,
        a single oversized message is skipped without refusing the others."""
        owner = self.owner()
        code = self.room(owner)
        status, host = owner.api('meet/join', {'code': code})
        guest = Client(self.base)
        status, g = guest.api('meet/join', {'code': code, 'name': 'Кандидат'})
        sdp = 'a=candidate ' + 'x' * 12000
        signals = [{'to': host['peer'], 'kind': 'offer', 'data': {'type': 'offer', 'sdp': sdp}} for _ in range(4)]
        signals.append({'to': host['peer'], 'kind': 'offer', 'data': {'type': 'offer', 'sdp': 'y' * 70000}})
        status, d = guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'signals': signals})
        self.assertEqual(status, 200, d)
        status, d = owner.api('meet/poll', {'code': code, 'peer': host['peer'], 'signals': []})
        self.assertEqual(len([x for x in d['signals'] if x['kind'] == 'offer']), 4)

    def test_03_room_limit_and_ended_rooms(self):
        owner = self.owner()
        code = self.room(owner)
        peers = []
        for i in range(4):
            status, d = Client(self.base).api('meet/join', {'code': code, 'name': f'Гость {i}'})
            self.assertEqual(status, 200, d)
            peers.append(d)
        self.assertEqual(Client(self.base).api('meet/join', {'code': code, 'name': 'Пятый'}), (409, {'error': 'meetFull'}))
        status, _ = owner.api('meet/end', {'code': code})
        self.assertEqual(status, 200)
        g = Client(self.base)
        self.assertEqual(g.api('meet/join', {'code': code, 'name': 'Поздно'}), (410, {'error': 'meetEnded'}))
        self.assertEqual(g.api('meet/poll', {'code': code, 'peer': peers[0]['peer'], 'guestKey': peers[0]['guestKey'],
                                             'signals': []}), (410, {'error': 'meetEnded'}))
        owner.api('meet/reopen', {'code': code})
        self.assertEqual(g.api('meet/join', {'code': code, 'name': 'Снова'})[0], 200)
        owner.api('meet/remove', {'code': code})
        self.assertEqual(g.api('meet/info?code=' + code)[0], 404)
        self.assertEqual(g.api('meet/join', {'code': 'bad code!', 'name': 'x'})[0], 404)

    def test_04_turn_credentials_only_when_configured(self):
        import sys
        from pathlib import Path
        sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'server'))
        from meet import Meet
        m = Meet(self.db, {'ACADEMY_MEET_TURN_URLS': 'turn:example.com:3478', 'ACADEMY_MEET_TURN_SECRET': 's3cret'})
        servers = m.ice_servers('member:1')
        self.assertEqual(len(servers), 2)
        self.assertEqual(servers[1]['urls'], ['turn:example.com:3478'])
        self.assertNotIn('s3cret', str(servers))
        self.assertEqual(len(Meet(self.db, {}).ice_servers('member:1')), 1)

    def test_05_shared_material(self):
        owner = self.owner()
        code = self.room(owner)
        host = owner.api('meet/join', {'code': code})[1]
        guest = Client(self.base)
        g = guest.api('meet/join', {'code': code, 'name': 'Кандидат'})[1]
        src = '/media/' + 'ab' * 16 + '.mp4'
        show = {'src': src, 'title': 'Урок 1', 't': 12.5, 'playing': True}
        # only lesson videos from the Academy, never any other address
        for bad in ('https://evil.example/x.mp4', '/media/../config.env', ''):
            self.assertEqual(owner.api('meet/show', {'code': code, 'peer': host['peer'], 'show': dict(show, src=bad)})[0], 400)
        # a guest watches but does not choose
        self.assertEqual(guest.api('meet/show', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'show': show})[0], 401)
        status, d = owner.api('meet/show', {'code': code, 'peer': host['peer'], 'show': show})
        self.assertEqual(status, 200, d)
        self.assertTrue(d['show']['mine'])
        status, d = guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'signals': []})
        self.assertEqual(d['show']['src'], src)
        self.assertEqual(d['show']['t'], 12.5)
        self.assertTrue(d['show']['playing'])
        self.assertFalse(d['show']['mine'])
        self.assertNotIn('by', d['show'])
        self.assertIn('now', d)
        owner.api('meet/show', {'code': code, 'peer': host['peer'], 'show': dict(show, t=30, playing=False)})
        d = guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'signals': []})[1]
        self.assertEqual((d['show']['t'], d['show']['playing'], d['show']['v']), (30, False, 2))
        owner.api('meet/show', {'code': code, 'peer': host['peer'], 'show': None})
        self.assertIsNone(guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'signals': []})[1]['show'])

    def test_05b_site_from_a_phone(self):
        """«Сайт» from a phone / tablet: the presenter's page goes out as HTML, everyone in the room (guests too) gets it."""
        owner = self.owner()
        code = self.room(owner)
        host = owner.api('meet/join', {'code': code})[1]
        guest = Client(self.base)
        g = guest.api('meet/join', {'code': code, 'name': 'Кандидат'})[1]
        gk = {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey']}
        poll = lambda: guest.api('meet/poll', dict(gk, signals=[]))[1]['site']      # noqa: E731
        self.assertIsNone(poll())
        page = '<div id="app"><h1>План</h1>' + 'x' * 300_000 + '</div>'           # a long page is fine
        site = {'html': page, 'bc': 'lang-ru plan', 'w': 390, 'h': 844, 'y': 120}
        # a guest only watches
        self.assertEqual(guest.api('meet/site', dict(gk, site=site))[0], 401)
        for bad in (dict(site, w=50), dict(site, h='x'), dict(site, html=5), dict(site, html='y' * 1_600_000)):
            self.assertIn(owner.api('meet/site', {'code': code, 'peer': host['peer'], 'site': bad})[0], (400, 413))
        status, d = owner.api('meet/site', {'code': code, 'peer': host['peer'], 'site': site})
        self.assertEqual(status, 200, d)
        s = poll()
        self.assertEqual((s['w'], s['h'], s['y'], s['hv'], s['mine']), (390, 844, 120, 1, False))
        self.assertNotIn('html', s)                                               # the poll stays small
        self.assertTrue(owner.api('meet/poll', {'code': code, 'peer': host['peer'], 'signals': []})[1]['site']['mine'])
        d = guest.api('meet/sitepage', gk)[1]
        self.assertEqual((d['html'], d['bc'], d['hv']), (page, 'lang-ru plan', 1))
        # scrolling sends no page again
        owner.api('meet/site', {'code': code, 'peer': host['peer'], 'site': {'w': 390, 'h': 844, 'y': 900}})
        s = poll()
        self.assertEqual((s['y'], s['hv']), (900, 1))
        self.assertEqual(guest.api('meet/sitepage', {'code': code, 'peer': 'nobody-here-1', 'guestKey': g['guestKey']})[0], 410)
        # stopped: gone for everyone; the presenter leaving ends it too
        owner.api('meet/site', {'code': code, 'peer': host['peer'], 'site': None})
        self.assertIsNone(poll())
        owner.api('meet/site', {'code': code, 'peer': host['peer'], 'site': site})
        self.assertIsNotNone(poll())
        owner.api('meet/leave', {'code': code, 'peer': host['peer']})
        self.assertIsNone(poll())

    def test_05c_site_and_lesson_video_one_at_a_time_and_shared_between_processes(self):
        """Seen live: the other side saw nothing (a paused lesson video was still «shown»; the viewer was on the preview,
        a second server process). One show at a time, kept in the database."""
        owner = self.owner()
        code = self.room(owner)
        host = owner.api('meet/join', {'code': code})[1]
        guest = Client(self.base)
        g = guest.api('meet/join', {'code': code, 'name': 'Кандидат'})[1]
        gk = {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey']}
        hk = {'code': code, 'peer': host['peer']}
        poll = lambda: guest.api('meet/poll', dict(gk, signals=[]))[1]            # noqa: E731
        video = {'src': '/media/' + 'cd' * 16 + '.mp4', 'title': 'Sunum', 't': 40, 'playing': False}
        page = {'html': '<div id="app">Sayt</div>', 'w': 390, 'h': 844, 'y': 0}
        owner.api('meet/show', dict(hk, show=video))                             # a lesson video left paused
        self.assertIsNotNone(poll()['show'])
        owner.api('meet/site', dict(hk, site=page))                              # «Сайт» replaces it
        d = poll()
        self.assertIsNone(d['show'])
        self.assertEqual(d['site']['hv'], 1)
        self.assertIn('build', d)                                                # an old tab learns the site was updated
        # the page lives in the database: another server process (the preview) gives it out the same way
        import meet as meet_mod
        other = meet_mod.Meet(self.db)
        self.assertEqual(other.sitepage(None, None, dict(gk))['html'], page['html'])
        owner.api('meet/show', dict(hk, show=video))                             # a lesson video replaces «Сайт»
        d = poll()
        self.assertIsNone(d['site'])
        self.assertEqual(d['show']['title'], 'Sunum')
        # only the position, but the page is gone: the presenter is told to send it whole
        self.assertEqual(owner.api('meet/site', dict(hk, site={'w': 390, 'h': 844, 'y': 10}))[0], 409)

    def test_06_one_permanent_room_per_partner(self):
        c = Client(self.base)
        c.login('perm-owner', True)
        status, a = c.api('meet/room')
        self.assertEqual(status, 200, a)
        b = c.api('meet/room')[1]
        self.assertEqual(a['room']['code'], b['room']['code'])           # the same link every time
        code = a['room']['code']
        c.api('meet/end', {'code': code})
        self.assertEqual(c.api('meet/room')[1]['room']['code'], code)    # a permanent link keeps working
        self.assertFalse(c.api('meet/info?code=' + code)[1]['room']['ended'])
        status, n = c.api('meet/renew', {})
        self.assertEqual(status, 200)
        self.assertNotEqual(n['room']['code'], code)
        self.assertEqual(c.api('meet/info?code=' + code)[0], 404)       # the old link stops working
        self.assertEqual(Client(self.base).api('meet/join', {'code': n['room']['code'], 'name': 'Гость'})[0], 200)
        self.assertEqual(Client(self.base).api('meet/room')[0], 401)

    def test_07_meeting_topic(self):
        c = Client(self.base)
        c.login('topic-owner', True)
        code = c.api('meet/room')[1]['room']['code']
        st, d = c.api('meet/title', {'title': '  Академия   успеха  '})
        self.assertEqual((st, d['room']['title'], d['room']['code']), (200, 'Академия успеха', code))
        g = Client(self.base)
        self.assertEqual(g.api('meet/info?code=' + code)[1]['room']['title'], 'Академия успеха')
        j = g.api('meet/join', {'code': code, 'name': 'Гость'})[1]
        c.api('meet/title', {'title': 'Знакомство'})
        d = g.api('meet/poll', {'code': code, 'peer': j['peer'], 'guestKey': j['guestKey'], 'signals': []})[1]
        self.assertEqual(d['title'], 'Знакомство')                     # changes reach those already inside
        self.assertEqual(g.api('meet/title', {'title': 'x'})[0], 401)   # a guest cannot change it

    def test_08_old_create_returns_the_permanent_room(self):
        c = Client(self.base)
        c.login('legacy-owner', True)
        a = c.api('meet/room')[1]['room']['code']
        self.assertEqual(c.api('meet/create', {'title': 'x'})[1]['room']['code'], a)
        self.assertEqual(len(c.api('meet/mine')[1]['items']), 1)

    def test_09_organiser_and_presenting_rights(self):
        owner = self.owner()
        code = self.room(owner)
        host = owner.api('meet/join', {'code': code})[1]
        self.assertEqual(host['me'], {'owner': True, 'host': True, 'member': True, 'present': True})
        partner = Client(self.base)
        partner.login('partner-2', True)                    # a second registered person (not the room owner)
        p = partner.api('meet/join', {'code': code})[1]
        self.assertEqual(p['me'], {'owner': False, 'host': False, 'member': True, 'present': False})
        guest = Client(self.base)
        g = guest.api('meet/join', {'code': code, 'name': 'Кандидат'})[1]
        self.assertEqual(g['me'], {'owner': False, 'host': False, 'member': False, 'present': False})
        show = {'src': '/media/' + 'ab' * 16 + '.mp4', 'title': 'Урок', 't': 0, 'playing': True}
        # a registered participant shows nothing until the organiser allows it
        self.assertEqual(partner.api('meet/show', {'code': code, 'peer': p['peer'], 'show': show})[0], 403)
        # only the organiser grants; a candidate cannot be allowed
        self.assertEqual(partner.api('meet/grant', {'code': code, 'peer': p['peer'], 'target': p['peer'], 'on': True})[0], 403)
        self.assertEqual(owner.api('meet/grant', {'code': code, 'peer': host['peer'], 'target': g['peer'], 'on': True}),
                         (400, {'error': 'meetGuest'}))
        st, d = owner.api('meet/grant', {'code': code, 'peer': host['peer'], 'target': p['peer'], 'on': True})
        self.assertEqual(st, 200, d)
        mine = partner.api('meet/poll', {'code': code, 'peer': p['peer'], 'signals': []})[1]
        self.assertTrue(mine['me']['present'])
        roles = {x['peer']: x for x in mine['peers']}
        self.assertTrue(roles[host['peer']]['owner'])
        self.assertFalse(roles[g['peer']]['member'])
        self.assertEqual(partner.api('meet/show', {'code': code, 'peer': p['peer'], 'show': show})[0], 200)
        # taking the right back also closes what they were showing
        owner.api('meet/grant', {'code': code, 'peer': host['peer'], 'target': p['peer'], 'on': False})
        d = guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'signals': []})[1]
        self.assertIsNone(d['show'])
        self.assertEqual(partner.api('meet/show', {'code': code, 'peer': p['peer'], 'show': show})[0], 403)

    def test_10_organiser_commands_and_co_organisers(self):
        owner = self.owner()
        code = self.room(owner)
        host = owner.api('meet/join', {'code': code})[1]
        partner = Client(self.base)
        partner.login('partner-3', True)
        p = partner.api('meet/join', {'code': code})[1]
        guest = Client(self.base)
        g = guest.api('meet/join', {'code': code, 'name': 'Кандидат'})[1]
        gp = lambda: guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'signals': []})[1]
        pp = lambda: partner.api('meet/poll', {'code': code, 'peer': p['peer'], 'signals': []})[1]
        hp = lambda: owner.api('meet/poll', {'code': code, 'peer': host['peer'], 'signals': []})[1]
        # a participant who is not an organiser gives no commands
        self.assertEqual(partner.api('meet/cmd', {'code': code, 'peer': p['peer'], 'target': g['peer'], 'action': 'mute'})[0], 403)
        self.assertEqual(guest.api('meet/cmd', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'target': 'all', 'action': 'mute'})[0], 401)
        self.assertEqual(owner.api('meet/cmd', {'code': code, 'peer': host['peer'], 'target': 'all', 'action': 'explode'})[0], 400)
        # the organiser asks the candidate to turn the camera and microphone on
        st, d = owner.api('meet/cmd', {'code': code, 'peer': host['peer'], 'target': g['peer'], 'action': 'askboth'})
        self.assertEqual((st, d['sent']), (200, 1))
        self.assertEqual([(x['kind'], x['data']) for x in gp()['signals']], [('cmd', {'action': 'askboth'})])
        # browsers cannot fake a command
        partner.api('meet/poll', {'code': code, 'peer': p['peer'], 'signals': [{'to': g['peer'], 'kind': 'cmd', 'data': {'action': 'mute'}}]})
        self.assertEqual(gp()['signals'], [])
        # «everyone»: all except the one who sends it
        self.assertEqual(owner.api('meet/cmd', {'code': code, 'peer': host['peer'], 'target': 'all', 'action': 'mute'})[1]['sent'], 2)
        self.assertEqual(pp()['signals'][0]['data'], {'action': 'mute'})
        # a co-organiser: same commands, but cannot switch off the owner and cannot remove the owner's role
        self.assertEqual(owner.api('meet/cohost', {'code': code, 'peer': host['peer'], 'target': g['peer'], 'on': True}), (400, {'error': 'meetGuest'}))
        self.assertEqual(owner.api('meet/cohost', {'code': code, 'peer': host['peer'], 'target': p['peer'], 'on': True})[0], 200)
        me = pp()['me']
        self.assertTrue(me['host'] and me['present'])
        self.assertEqual(partner.api('meet/cmd', {'code': code, 'peer': p['peer'], 'target': 'all', 'action': 'camoff'})[1]['sent'], 1)   # the guest only
        hp()
        self.assertEqual(partner.api('meet/cmd', {'code': code, 'peer': p['peer'], 'target': host['peer'], 'action': 'askmic'})[1]['sent'], 1)
        self.assertEqual(partner.api('meet/cohost', {'code': code, 'peer': p['peer'], 'target': host['peer'], 'on': False})[0], 403)
        owner.api('meet/cohost', {'code': code, 'peer': host['peer'], 'target': p['peer'], 'on': False})
        self.assertFalse(pp()['me']['host'])

    def test_11_organiser_gone_5_minutes_the_room_goes_back_to_the_start(self):
        import sqlite3
        owner = self.owner()
        code = self.room(owner)
        host = owner.api('meet/join', {'code': code})[1]
        guest = Client(self.base)
        g = guest.api('meet/join', {'code': code, 'name': 'Ждущий'})[1]
        gp = lambda: guest.api('meet/poll', {'code': code, 'peer': g['peer'], 'guestKey': g['guestKey'], 'signals': []})
        show = {'src': '/media/' + 'cd' * 16 + '.mp4', 'title': 'Урок 2', 't': 5, 'playing': True}
        self.assertEqual(owner.api('meet/show', {'code': code, 'peer': host['peer'], 'show': show})[0], 200)
        db = sqlite3.connect(str(self.db))
        gone = lambda: db.execute('SELECT host_gone_at FROM meet_rooms WHERE code = ?', (code,)).fetchone()[0]
        self.assertIsNone(gone())
        # the organiser leaves with the video open: the countdown starts, the guest still sees the video
        self.assertEqual(owner.api('meet/leave', {'code': code, 'peer': host['peer']})[0], 200)
        self.assertTrue(gone())
        st, d = gp()
        self.assertEqual(st, 200)
        self.assertTrue(d['show'])
        self.assertTrue(295 <= d['hostGone'] <= 300, d['hostGone'])      # the countdown the guest sees
        # back within 5 minutes: everything as it was, the countdown is cleared
        host2 = owner.api('meet/join', {'code': code})[1]
        self.assertEqual(gp()[0], 200)
        self.assertIsNone(gone())
        self.assertTrue(gp()[1]['show'])
        self.assertIsNone(gp()[1]['hostGone'])
        # leaves again and stays away more than 5 minutes
        owner.api('meet/leave', {'code': code, 'peer': host2['peer']})
        db.execute('UPDATE meet_rooms SET host_gone_at = host_gone_at - 301 WHERE code = ?', (code,))
        db.commit()
        self.assertEqual(gp(), (410, {'error': 'meetClosed'}))           # the guest is let out with a note
        self.assertEqual(gp(), (410, {'error': 'meetClosed'}))           # and does not come back by itself
        row = db.execute('SELECT showing, host_gone_at FROM meet_rooms WHERE code = ?', (code,)).fetchone()
        self.assertEqual(row, (None, None))                               # no open video, no countdown
        self.assertEqual(db.execute('SELECT COUNT(*) FROM meet_peers WHERE room = ?', (code,)).fetchone()[0], 0)
        # the organiser comes back: an empty room without the old video
        h3 = owner.api('meet/join', {'code': code})[1]
        self.assertEqual(h3['peers'], [])
        st, d = owner.api('meet/poll', {'code': code, 'peer': h3['peer'], 'signals': []})
        self.assertEqual((st, d['show']), (200, None))
        # guests who came before the organiser and wait are not let out
        owner.api('meet/leave', {'code': code, 'peer': h3['peer']})
        db.execute('UPDATE meet_rooms SET host_gone_at = NULL WHERE code = ?', (code,))
        db.commit()
        g2 = guest.api('meet/join', {'code': code, 'name': 'Рано пришёл'})[1]
        db.execute('UPDATE meet_peers SET joined_at = joined_at - 900 WHERE room = ?', (code,))
        db.commit()
        self.assertEqual(guest.api('meet/poll', {'code': code, 'peer': g2['peer'], 'guestKey': g2['guestKey'], 'signals': []})[0], 200)
        db.close()


if __name__ == '__main__':
    unittest.main()
