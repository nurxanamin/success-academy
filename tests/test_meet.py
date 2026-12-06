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


if __name__ == '__main__':
    unittest.main()
