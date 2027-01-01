"""Sign-up for the Monday training «Система Академии Успеха»: candidate + sponsor, the admin sees them in pairs."""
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

TMP = ROOT / '.test-tmp-training'


class TrainingTest(unittest.TestCase):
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

    def test_00_next_session(self):
        from datetime import datetime, timezone
        from training import next_session
        self.assertEqual(next_session(datetime(2027, 1, 4, 15, 59, tzinfo=timezone.utc)), '2027-01-04')   # Monday 19:59 Baku
        self.assertEqual(next_session(datetime(2027, 1, 4, 16, 0, tzinfo=timezone.utc)), '2027-01-11')    # already started
        self.assertEqual(next_session(datetime(2026, 12, 31, 9, 0, tzinfo=timezone.utc)), '2027-01-04')   # Thursday

    def test_01_candidate_sponsor_admin(self):
        T = '/api/academy/training'
        self.assertIn(Client(self.base).call(T)[0], (401, 403))
        st, d = self.b.call(T, bearer=self.b.issuer)
        self.assertEqual(st, 200, d)
        self.assertIsNone(d['mine'])
        self.assertEqual(d['prefill']['sponsorName'].split()[-1], 'Sahib')            # the direct sponsor is suggested
        self.assertTrue(d['startsAt'].endswith('T16:00:00Z'))
        form = dict(role='candidate', firstName='Ali', lastName='Budaq', country='Azərbaycan', region='Bakı',
                    phone='+994 50 111 22 33', messenger='whatsapp', sponsorName='Sahib', sponsorPhone='+994 50 000 00 01', agree=True, langs=['ru', 'az'])
        for bad in (dict(form, role='x'), dict(form, messenger='sms'), dict(form, country=''), dict(form, phone='12'),
                    dict(form, sponsorPhone=''), dict(form, firstName='x' * 500), dict(form, agree=False), {k: v for k, v in form.items() if k != 'agree'},
                    dict(form, langs=[]), dict(form, langs=['ru', 'ru']), dict(form, langs=['en']), dict(form, langs='ru')):
            self.assertEqual(self.b.call(T + '/apply', bad, bearer=self.b.issuer)[0], 400, bad)
        st, d = self.b.call(T + '/apply', form, bearer=self.b.issuer)
        self.assertEqual(st, 200, d)
        self.assertEqual((d['mine']['role'], d['mine']['region'], d['sponsorApplied']), ('candidate', 'Bakı', False))
        self.assertEqual(d['mine']['langs'], ['ru', 'az'])                      # priority kept in order
        # the sponsor sees «your partner signed up» once
        st, s = self.admin.call(T)
        self.assertEqual([(i['name'], i['seen']) for i in s['invitees']], [('Ali Budaq', False)])
        self.admin.call(T + '/seen', {})
        self.assertTrue(self.admin.call(T)[1]['invitees'][0]['seen'])
        # the admin sees the pair, the sponsor has not applied yet
        self.assertIn(self.b.call('/api/admin/training-requests', bearer=self.b.issuer)[0], (401, 403))
        st, a = self.admin.call('/api/admin/training-requests')
        self.assertEqual(st, 200, a)
        self.assertEqual(len(a['pairs']), 1)
        p = a['pairs'][0]
        self.assertEqual((p['candidate']['firstName'], p['candidate']['sponsorPhone'], p['sponsor']['applied']), ('Ali', '+994 50 000 00 01', False))
        self.assertEqual(p['candidate']['langs'], ['ru', 'az'])
        self.assertEqual(self.admin.call('/api/admin/training-pending')[1]['pending'], 1)     # one new request
        self.assertTrue(p['candidate']['new'])
        self.assertEqual(self.admin.call('/api/admin/training-requests/seen', {})[1]['pending'], 0)
        self.assertEqual(self.admin.call('/api/admin/training-pending')[1]['pending'], 0)
        # the sponsor applies: the pair is complete
        st, s = self.admin.call(T + '/apply', dict(form, role='sponsor', firstName='Kamran', lastName='Sahib', sponsorName='', sponsorPhone='', langs=['tr']))
        self.assertEqual(st, 200, s)
        self.assertTrue(self.b.call(T, bearer=self.b.issuer)[1]['sponsorApplied'])
        a = self.admin.call('/api/admin/training-requests')[1]
        self.assertTrue(a['pairs'][0]['sponsor']['applied'])
        self.assertEqual(a['pairs'][0]['sponsor']['request']['langs'], ['tr'])   # the admin sees the sponsor's languages too
        self.assertEqual((a['sponsorsAlone'], a['missing']), ([], 0))
        self.assertEqual(self.admin.call('/api/admin/training-pending')[1]['pending'], 1)     # the sponsor's request is new
        # editing keeps one request; cancel removes it
        st, d = self.b.call(T + '/apply', dict(form, region='Sumqayıt'), bearer=self.b.issuer)
        self.assertEqual(d['mine']['region'], 'Sumqayıt')
        self.assertEqual(len(self.admin.call('/api/admin/training-requests')[1]['pairs']), 1)
        self.assertIsNone(self.b.call(T + '/cancel', {}, bearer=self.b.issuer)[1]['mine'])
        a = self.admin.call('/api/admin/training-requests')[1]
        self.assertEqual((a['pairs'], len(a['sponsorsAlone'])), ([], 1))
        # the admin deletes a request
        rid = a['sponsorsAlone'][0]['id']
        self.assertEqual(self.admin.call(f'/api/admin/training-requests/{rid}/delete', {})[0], 200)
        self.assertEqual(self.admin.call(f'/api/admin/training-requests/{rid}/delete', {})[0], 404)
        self.assertEqual(self.admin.call('/api/admin/training-requests?session=bad')[0], 400)


    @unittest.skipUnless(CHROME.exists(), 'Google Chrome not installed')
    def test_02_browser(self):
        from urllib.parse import quote
        form = dict(role='candidate', firstName='Ali', lastName='Budaq', country='Azərbaycan', region='Bakı',
                    phone='+994 50 111 22 33', messenger='whatsapp', sponsorName='Sahib', sponsorPhone='+994 50 000 00 01', agree=True, langs=['ru', 'az'])
        self.assertEqual(self.b.call('/api/academy/training/apply', form, bearer=self.b.issuer)[0], 200)
        login = f'{self.base}/__test/login?account=owner&admin=1&next='
        for url, prof in (('/admin?uitest=training-admin', 'adm'), ('/academy?uitest=training', 'cab')):
            data = scenario_results(chrome(login + quote(url), TMP / prof))
            for r in data['results']:
                print(('  PASS ' if r['ok'] else '  FAIL ') + r['name'] + ('' if r['ok'] else '  -> ' + r['detail']))
            self.assertTrue(data.get('done'), data['results'][-1:] if data['results'] else 'no results')
            self.assertFalse([r for r in data['results'] if not r['ok']])
        self.assertTrue(self.admin.call('/api/admin/training-requests')[1]['pairs'][0]['sponsor']['applied'])

if __name__ == '__main__':
    unittest.main()
