"""«Карьера»: the admin ticks a member's career ranks, the member gets certificates on their name; the page in the browser."""
import shutil
import sys
import threading
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'server'))
sys.path.insert(0, str(ROOT / 'tests'))
import app  # noqa: E402
from test_api import Client, profile  # noqa: E402
from test_ui import CHROME, chrome, scenario_results  # noqa: E402

TMP = ROOT / '.test-tmp-career'


class CareerTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        shutil.rmtree(TMP, ignore_errors=True)
        TMP.mkdir()
        cfg = app.Config({'ACADEMY_PORT': '0', 'ACADEMY_DB': str(TMP / 'c.sqlite3'), 'ACADEMY_TEST_MODE': '1', 'ACADEMY_ADMIN_PASSWORD': 'x'})
        cls.server = app.make_server(cfg)
        cls.base = f'http://127.0.0.1:{cls.server.server_address[1]}'
        cfg.public_url = cls.base
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.admin = Client(cls.base)
        cls.admin.login('owner', True)
        st, d = cls.admin.api('owner-profile', dict(profile(1, lastName='Sahib', instagram='@k'), sponsorCode='', submissionKey='o', issuerKey=cls.admin.issuer))
        assert st == 200, d
        token = cls.admin.api('invitations', {'purpose': 'registration', 'requestKey': 'k2'})[1]['token']
        cls.b = Client(cls.base)
        st, d = cls.b.api('register', dict(profile(2, lastName='Budaq', tiktok='@t'), sponsorCode=token, submissionKey='s2', issuerKey=cls.b.issuer))
        assert st == 200, d
        cls.bid = 2

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        shutil.rmtree(TMP, ignore_errors=True)

    @staticmethod
    def get(c):
        return c.call('/api/academy/career', bearer=c.issuer)

    def test_01_grant_and_remove(self):
        st, d = self.get(self.b)
        self.assertEqual(st, 200, d)
        self.assertEqual(d['awards'], [])
        self.assertIn(self.b.call(f'/api/admin/members/{self.bid}/career', {'rank': 2, 'on': True})[0], (401, 403))   # not an admin
        st, d = self.admin.call(f'/api/admin/members/{self.bid}/career', {'rank': 2, 'on': True})
        self.assertEqual(st, 200, d)
        self.assertEqual([a['rank'] for a in d['career']], [1, 2])                # the ranks below are collected too
        self.assertRegex(d['career'][1]['number'], r'^C02-\d{4}-\d{5}$')
        self.assertRegex(d['career'][0]['number'], r'^C01-\d{4}-\d{5}$')
        num = d['career'][1]['number']
        self.assertEqual(self.admin.call(f'/api/admin/members/{self.bid}/career', {'rank': 2, 'on': True})[1]['career'][1]['number'], num)
        for bad in ({'rank': 0, 'on': True}, {'rank': 12, 'on': True}, {'rank': 3}, {'rank': True, 'on': True}):
            self.assertEqual(self.admin.call(f'/api/admin/members/{self.bid}/career', bad)[0], 400)
        self.assertEqual(self.admin.call('/api/admin/members/999/career', {'rank': 1, 'on': True})[0], 404)
        st, m = self.admin.call(f'/api/admin/members/{self.bid}')
        self.assertEqual([a['rank'] for a in m['career']], [1, 2])
        self.assertTrue(any(a['action'] == 'career' for a in m['audit']))
        st, d = self.get(self.b)
        self.assertEqual((d['awards'][1]['rank'], d['awards'][1]['seen'], d['lastName']), (2, False, 'Budaq'))
        self.b.api('career/seen', {}, bearer=self.b.issuer)
        self.assertTrue(all(a['seen'] for a in self.get(self.b)[1]['awards']))
        self.assertEqual([a['rank'] for a in self.admin.call(f'/api/admin/members/{self.bid}/career', {'rank': 2, 'on': False})[1]['career']], [1])
        self.assertEqual(self.admin.call(f'/api/admin/members/{self.bid}/career', {'rank': 1, 'on': False})[1]['career'], [])
        # a later rank adds only the missing ones, the old numbers stay
        self.admin.call(f'/api/admin/members/{self.bid}/career', {'rank': 2, 'on': True})
        old = {a['rank']: a['number'] for a in self.get(self.b)[1]['awards']}
        d = self.admin.call(f'/api/admin/members/{self.bid}/career', {'rank': 5, 'on': True})[1]['career']
        self.assertEqual([a['rank'] for a in d], [1, 2, 3, 4, 5])
        self.assertEqual({a['rank']: a['number'] for a in d if a['rank'] <= 2}, old)
        for r in (5, 4, 3, 2, 1):
            self.admin.call(f'/api/admin/members/{self.bid}/career', {'rank': r, 'on': False})
        self.assertIn(self.get(Client(self.base))[0], (401, 403))

    @unittest.skipUnless(CHROME.exists(), 'Google Chrome not installed')
    def test_02_page(self):
        from urllib.parse import quote
        for r in (4,):
            self.assertEqual(self.admin.call('/api/admin/members/1/career', {'rank': r, 'on': True})[0], 200)
        login = f'{self.base}/__test/login?account=owner&admin=1&next='
        data = scenario_results(chrome(login + quote('/academy?uitest=career'), TMP / 'owner'))
        for r in data['results']:
            print(('  PASS ' if r['ok'] else '  FAIL ') + r['name'] + ('' if r['ok'] else '  -> ' + r['detail']))
        self.assertTrue(data.get('done'), data['results'][-1:] if data['results'] else 'no results')
        self.assertFalse([r for r in data['results'] if not r['ok']])

    @unittest.skipUnless(CHROME.exists(), 'Google Chrome not installed')
    def test_03_admin(self):
        from urllib.parse import quote
        login = f'{self.base}/__test/login?account=owner&admin=1&next='
        for r in range(1, 12):                                                    # start the admin check from a clean card
            self.admin.call('/api/admin/members/1/career', {'rank': r, 'on': False})
        data = scenario_results(chrome(login + quote('/admin?uitest=career-admin'), TMP / 'adm'))
        for r in data['results']:
            print(('  PASS ' if r['ok'] else '  FAIL ') + r['name'] + ('' if r['ok'] else '  -> ' + r['detail']))
        self.assertTrue(data.get('done'), data['results'][-1:] if data['results'] else 'no results')
        self.assertFalse([r for r in data['results'] if not r['ok']])


if __name__ == '__main__':
    unittest.main()
