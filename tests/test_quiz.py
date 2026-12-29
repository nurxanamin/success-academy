"""Candidate tests over the server: links, server-side scoring, privacy, admin view."""
import shutil
import sys
import threading
import unittest
from pathlib import Path
from urllib.parse import urlencode

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'server'))
sys.path.insert(0, str(ROOT / 'tests'))
import app  # noqa: E402
from test_api import Client, profile  # noqa: E402

TMP = ROOT / '.test-tmp-quiz'
D4 = [3, 3, 3, 3]
FULL2 = [1, 2, 3, 0, 0, 0, 0, 0, 0]   # question 8: the first answer (2 000 $) is the best since 2026-12-15


class QuizTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        shutil.rmtree(TMP, ignore_errors=True)
        TMP.mkdir()
        cfg = app.Config({'ACADEMY_PORT': '0', 'ACADEMY_DB': str(TMP / 'q.sqlite3'), 'ACADEMY_TEST_MODE': '1', 'ACADEMY_ADMIN_PASSWORD': 'x'})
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

    def link(self, sender, test_id, key):
        st, d = sender.api('test-links', {'testId': test_id, 'requestKey': key}, bearer=sender.issuer)
        self.assertEqual(st, 200, d)
        return d['token']

    def submit(self, token, picks, **extra):
        body = {'token': token, 'picks': picks, 'name': 'Namizəd Bir', 'phone': '+994 50 111 22 33', 'consent': True}
        body.update(extra)
        return Client(self.base).api('test-submit', body)

    def test_01_who_can_send(self):
        self.assertEqual(Client(self.base).api('test-links', {'testId': 1, 'requestKey': 'g'})[0], 401)
        user = Client(self.base)
        user.login('someone', False)
        self.assertEqual(user.api('test-links', {'testId': 1, 'requestKey': 'g'})[0], 403)
        self.assertEqual(self.b.api('test-links', {'testId': 3, 'requestKey': 'bad'}, bearer=self.b.issuer)[1], {'error': 'badForm'})
        t1 = self.link(self.b, 1, 'same')
        self.assertEqual(self.link(self.b, 1, 'same'), t1)        # retry -> same link
        self.assertEqual(self.admin.api('test-links', {'testId': 2, 'requestKey': 'adm'})[0], 200)   # admin's own profile

    def test_02_take_and_server_side_score(self):
        token = self.link(self.b, 1, 'take-1')
        anon = Client(self.base)                                # candidate on another device, no cookies
        self.assertEqual(anon.api('test-take?token=' + token), (200, {'testId': 1, 'used': False, 'reel': 0}))
        self.assertEqual(anon.api('test-take?token=nope-nope-nope'), (404, {'error': 'invalidReferral'}))
        # the browser cannot set the score: 'score' fields in texts are ignored
        st, d = self.submit(token, D4, texts=[{'q': 'Sual', 'o': 'D', 'score': 99}] * 4)
        self.assertEqual((st, d), (200, {'ok': True}))         # candidate never gets the score
        self.assertEqual(anon.api('test-take?token=' + token)[1]['used'], True)
        self.assertEqual(self.submit(token, D4), (409, {'error': 'inviteUsed'}))
        rows = self.b.api('test-results', bearer=self.b.issuer)[1]['rows']
        r = next(x for x in rows if x['testId'] == 1)
        self.assertEqual((r['score'], r['max'], len(r['answers'])), (16, 16, 4))

    def test_03_final_test_scores(self):
        expected = {tuple(FULL2): 36, tuple([0] * 9): 0 + 0 + 0 + 4 + 4 + 4 + 4 + 4 + 4, tuple([3] * 9): 0 + 0 + 4 + 1 + 1 + 1 + 1 + 1 + 1}
        for picks, want in expected.items():
            token = self.link(self.c, 2, 'f-' + ''.join(map(str, picks)))
            self.assertEqual(self.submit(token, list(picks))[0], 200)
            got = next(r for r in self.c.api('test-results', bearer=self.c.issuer)[1]['rows'] if r['answers'][0]['pick'] == picks[0]
                       and [a['pick'] for a in r['answers']] == list(picks))
            self.assertEqual((got['score'], got['max']), (want, 36), picks)

    def test_04_bad_submissions(self):
        token = self.link(self.b, 1, 'bad-1')
        for picks in ([3, 3, 3], [3, 3, 3, 4], [3, 3, 3, -1], ['3', 3, 3, 3], [True, 3, 3, 3]):
            self.assertEqual(self.submit(token, picks), (400, {'error': 'badForm'}), picks)
        self.assertEqual(self.submit(token, D4, consent=False), (400, {'error': 'badForm'}))
        self.assertEqual(self.submit(token, D4, name='A'), (400, {'error': 'badForm'}))
        self.assertEqual(self.submit(token, D4)[0], 200)     # still usable after rejected attempts

    def test_05_privacy_between_senders(self):
        token = self.link(self.c, 1, 'priv')
        self.submit(token, [0, 1, 2, 3], name='Gizli Namizəd')
        b_names = [r['name'] for r in self.b.api('test-results', bearer=self.b.issuer)[1]['rows']]
        c_names = [r['name'] for r in self.c.api('test-results', bearer=self.c.issuer)[1]['rows']]
        self.assertNotIn('Gizli Namizəd', b_names)
        self.assertIn('Gizli Namizəd', c_names)
        self.assertEqual(Client(self.base).api('test-results')[0], 401)
        links = self.c.api('test-links', bearer=self.c.issuer)[1]['rows']
        self.assertTrue(any(l['token'] == token and l['used'] for l in links))

    def test_06_admin_view(self):
        token = self.link(self.b, 2, 'adm-view')
        self.submit(token, FULL2, name='Admin Görsün', texts=[{'q': 'Вопрос', 'o': 'Ответ', 'qAz': 'Sual', 'oAz': 'Cavab'}] * 9)
        st, d = self.admin.call('/api/admin/test-results?' + urlencode({'test': 2, 'q': 'admin görsün'}))
        self.assertEqual(st, 200)
        self.assertEqual(len(d['rows']), 1)
        r = d['rows'][0]
        self.assertEqual((r['score'], r['max'], r['testName']), (36, 36, 'Yekun test'))
        self.assertEqual(r['sender']['name'].split()[0], 'Budaq')
        detail = self.admin.call(f"/api/admin/test-results/{r['id']}")[1]
        self.assertEqual(detail['answers'][0]['questionAz'], 'Sual')
        b_id = r['sender']['id']
        member = self.admin.call(f'/api/admin/members/{b_id}')[1]
        self.assertTrue(any(t['name'] == 'Admin Görsün' for t in member['testResults']))
        user = Client(self.base)
        user.login('someone', False)
        self.assertEqual(user.call('/api/admin/test-results')[0], 403)
        self.assertGreaterEqual(self.admin.call('/api/admin/stats')[1]['testResults'], 1)

    def test_07_blocked_sender(self):
        c_id = next(r['id'] for r in self.admin.call('/api/admin/members?' + urlencode({'q': 'Çinar'}))[1]['rows'])
        self.admin.call(f'/api/admin/members/{c_id}', body={'status': 'blocked'})
        self.assertEqual(self.c.api('test-links', {'testId': 1, 'requestKey': 'blk'}, bearer=self.c.issuer)[0], 403)
        self.admin.call(f'/api/admin/members/{c_id}', body={'status': 'active'})

    def test_08_invitation_video_link(self):
        # a link from a home-page video (reel 1..3): only with the compliance test, the phone is required
        self.assertEqual(self.b.api('test-links', {'testId': 2, 'reel': 1, 'requestKey': 'r-bad'}, bearer=self.b.issuer)[1], {'error': 'badForm'})
        self.assertEqual(self.b.api('test-links', {'testId': 1, 'reel': 4, 'requestKey': 'r-bad2'}, bearer=self.b.issuer)[1], {'error': 'badForm'})
        st, d = self.b.api('test-links', {'testId': 1, 'reel': 3, 'requestKey': 'r-ok'}, bearer=self.b.issuer)
        self.assertEqual(st, 200, d)
        token = d['token']
        self.assertEqual(Client(self.base).api('test-take?token=' + token), (200, {'testId': 1, 'used': False, 'reel': 3}))
        # the sender sees how far the person watched the video: not opened -> opened -> 50 % -> to the end (never goes back)
        mine = lambda: next(x for x in self.b.api('test-links', bearer=self.b.issuer)[1]['rows'] if x['token'] == token)
        self.assertEqual((mine()['openedAt'], mine()['watchPct']), (None, 0))
        anon = Client(self.base)
        for pct, want in ((0, 0), (50, 50), (30, 50), (100, 100)):
            self.assertEqual(anon.api('test-watch', {'token': token, 'pct': pct}), (200, {'ok': True}))
            self.assertEqual(mine()['watchPct'], want)
        self.assertTrue(mine()['openedAt'])
        for bad in (101, -1, '50', True):
            self.assertEqual(anon.api('test-watch', {'token': token, 'pct': bad})[0], 400)
        plain = self.link(self.b, 1, 'no-reel')
        self.assertEqual(anon.api('test-watch', {'token': plain, 'pct': 10})[0], 400)    # only invitation-video links
        self.assertNotIn('watchPct', next(x for x in self.b.api('test-links', bearer=self.b.issuer)[1]['rows'] if x['token'] == plain))
        self.assertEqual(self.submit(token, D4, phone=''), (400, {'error': 'badForm'}))
        self.assertEqual(self.submit(token, D4, phone='+7 701', name='Студент Бір')[0], 200)
        r = next(x for x in self.b.api('test-results', bearer=self.b.issuer)[1]['rows'] if x['name'] == 'Студент Бір')
        self.assertEqual((r['phone'], r['reel'], r['score']), ('+7 701', 3, 16))
        a = next(x for x in self.admin.call('/api/admin/test-results')[1]['rows'] if x['name'] == 'Студент Бір')
        self.assertEqual((a['phone'], a['reel']), ('+7 701', 3))
        self.assertEqual(self.admin.call('/api/admin/test-results/%d' % a['id'])[1]['reel'], 3)
        self.assertEqual((mine()['reel'], mine()['name'], mine()['score'], mine()['max']), (3, 'Студент Бір', 16, 16))

    def test_99_sender_deletes_a_result_from_own_list(self):
        tok = self.link(self.b, 1, 'del-1')
        self.assertEqual(self.submit(tok, D4)[0], 200)
        rows = self.b.api('test-results', bearer=self.b.issuer)[1]['rows']
        rid = next(r['id'] for r in rows if r['name'] == 'Namizəd Bir')
        # someone else cannot delete it
        self.assertEqual(self.c.api('test-results/hide', {'id': rid}, bearer=self.c.issuer)[0], 404)
        self.assertEqual(Client(self.base).api('test-results/hide', {'id': rid})[0], 401)
        self.assertEqual(self.b.api('test-results/hide', {'id': 'x'}, bearer=self.b.issuer)[0], 400)
        st, d = self.b.api('test-results/hide', {'id': rid}, bearer=self.b.issuer)
        self.assertEqual(st, 200, d)
        self.assertNotIn(rid, [r['id'] for r in d['rows']])
        self.assertNotIn(rid, [r['id'] for r in self.b.api('test-results', bearer=self.b.issuer)[1]['rows']])
        # the admin panel still has it
        st, adm = self.admin.call('/api/admin/test-results')
        self.assertEqual(st, 200, adm)
        self.assertIn(rid, [r['id'] for r in adm['rows']])



class ScoreTablesMatchPage(unittest.TestCase):
    def test_final_test_scores_are_the_same_on_the_server_and_the_page(self):
        """Seen live: question 8 got new answers (2 000 -> 200 $) and new points on the page, the server kept the old ones."""
        import re
        from pathlib import Path
        import quiz
        page = (Path(__file__).resolve().parent.parent / 'public/academy.html').read_text('utf-8')
        on_page = [[int(x) for x in m.split(',')] for m in re.findall(r'\[(\d, \d, \d, \d)\], \{section: finalTestSections', page)]
        self.assertEqual(len(on_page), 6)
        self.assertEqual(quiz.TESTS[2]['scores'][3:], on_page)
        self.assertEqual(quiz.TESTS[2]['scores'][7], [4, 3, 2, 1])
        first = [[int(x) for x in m.split(',')] for m in re.findall(r"^Q\('[^\n]*\],\[(\d,\d,\d,\d)\]\)", page, re.M)]
        self.assertEqual(quiz.TESTS[1]['scores'], first[:4])
        knowledge = [[int(x) for x in m.split(',')] for m in re.findall(r'^    \[(\d, \d, \d, \d)\]$', page, re.M)][:3]
        self.assertEqual(quiz.TESTS[2]['scores'][:3], knowledge)

if __name__ == '__main__':
    unittest.main()
