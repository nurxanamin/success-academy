"""Module-4 product video links: personal link, name, watch progress, picked products (only the sender sees them)."""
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

TMP = ROOT / '.test-tmp-prodshare'


class ProdShareTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        shutil.rmtree(TMP, ignore_errors=True)
        TMP.mkdir()
        cfg = app.Config({'ACADEMY_PORT': '0', 'ACADEMY_DB': str(TMP / 'p.sqlite3'), 'ACADEMY_TEST_MODE': '1', 'ACADEMY_ADMIN_PASSWORD': 'x'})
        cls.server = app.make_server(cfg)
        cls.base = f'http://127.0.0.1:{cls.server.server_address[1]}'
        cfg.public_url = cls.base
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.admin = Client(cls.base)
        cls.admin.login('owner', True)
        cls.admin.api('owner-profile', dict(profile(1, lastName='Kök', instagram='@k'), sponsorCode='', submissionKey='o', issuerKey=cls.admin.issuer))
        cls.b = cls.member(2, 'Budaq')
        cls.c = cls.member(3, 'Çinar')

    @classmethod
    def member(cls, n, last):
        token = cls.admin.api('invitations', {'purpose': 'registration', 'requestKey': f'k{n}'})[1]['token']
        c = Client(cls.base)
        st, d = c.api('register', dict(profile(n, lastName=last, tiktok='@t'), sponsorCode=token, submissionKey=f's{n}', issuerKey=c.issuer))
        assert st == 200, d
        return c

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        shutil.rmtree(TMP, ignore_errors=True)

    def link(self, sender, key, lang='az'):
        st, d = sender.api('product-links', {'requestKey': key, 'lang': lang}, bearer=sender.issuer)
        self.assertEqual(st, 200, d)
        return d['token']

    def test_01_who_can_send(self):
        self.assertEqual(Client(self.base).api('product-links', {'requestKey': 'g'})[0], 401)
        t = self.link(self.b, 'same')
        self.assertEqual(self.link(self.b, 'same'), t)            # retry -> same link
        self.assertEqual(self.admin.api('product-links', {'requestKey': 'adm'})[0], 200)

    def test_02_person_flow_and_report(self):
        token = self.link(self.b, 'flow')
        anon = Client(self.base)                                  # the person, no cookies
        self.assertEqual(anon.api('product-link?token=' + token), (200, {'lang': 'az', 'named': False, 'picks': {}, 'picked': False}))
        self.assertEqual(anon.api('product-link?token=nope-nope-nope'), (404, {'error': 'invalidReferral'}))
        # nothing before the name
        self.assertEqual(anon.api('product-watch', {'token': token, 'pct': 10})[0], 400)
        self.assertEqual(anon.api('product-picks', {'token': token, 'picks': {'smart': 1}})[0], 400)
        self.assertEqual(anon.api('product-open', {'token': token, 'firstName': 'A', 'lastName': 'Bəy'})[0], 400)
        self.assertEqual(anon.api('product-open', {'token': token, 'firstName': ' Leyla ', 'lastName': 'Məmmədova'}), (200, {'ok': True}))
        self.assertEqual(anon.api('product-open', {'token': token, 'firstName': 'Başqa', 'lastName': 'Ad'})[0], 200)   # the first name stays
        self.assertEqual(anon.api('product-watch', {'token': token, 'pct': 40}), (200, {'ok': True}))
        self.assertEqual(anon.api('product-watch', {'token': token, 'pct': 20})[0], 200)     # never goes back
        self.assertEqual(anon.api('product-watch', {'token': token, 'pct': 101})[0], 400)
        # picks: known products only, 0..99, at least one
        self.assertEqual(anon.api('product-picks', {'token': token, 'picks': {'nope': 1}})[0], 400)
        self.assertEqual(anon.api('product-picks', {'token': token, 'picks': {'smart': 100}})[0], 400)
        self.assertEqual(anon.api('product-picks', {'token': token, 'picks': {'smart': 0}})[0], 400)
        self.assertEqual(anon.api('product-picks', {'token': token, 'picks': {'coffee': 3, 'smart': 2, 'spf': 0}}), (200, {'ok': True}))
        self.assertEqual(anon.api('product-link?token=' + token)[1], {'lang': 'az', 'named': True, 'picks': {'smart': 2, 'coffee': 3}, 'picked': True})
        rows = self.b.api('product-links', bearer=self.b.issuer)[1]['rows']
        row = next(r for r in rows if r['token'] == token)
        self.assertEqual((row['name'], row['watchPct'], row['picks']), ('Leyla Məmmədova', 40, {'smart': 2, 'coffee': 3}))
        self.assertTrue(row['openedAt'] and row['pickedAt'])
        # sent again = replaced
        self.assertEqual(anon.api('product-picks', {'token': token, 'picks': {'mask': 1}})[0], 200)
        row = next(r for r in self.b.api('product-links', bearer=self.b.issuer)[1]['rows'] if r['token'] == token)
        self.assertEqual(row['picks'], {'mask': 1})
        # another partner never sees it
        self.assertFalse(any(r['token'] == token for r in self.c.api('product-links', bearer=self.c.issuer)[1]['rows']))
        self.assertEqual(self.c.api('product-links/hide', {'token': token}, bearer=self.c.issuer)[0], 404)
        self.assertEqual(self.b.api('product-links/hide', {'token': token}, bearer=self.b.issuer)[0], 200)
        self.assertFalse(any(r['token'] == token for r in self.b.api('product-links', bearer=self.b.issuer)[1]['rows']))


if __name__ == '__main__':
    unittest.main()
