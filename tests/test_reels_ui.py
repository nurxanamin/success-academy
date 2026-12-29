"""Home-page invitation videos in the browser: the partner sends one, the person sees only the video and «Пройти тест»,
answers, leaves name and phone; the partner sees the phone and the video in «Результаты тестирования»."""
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

TMP = ROOT / '.test-tmp-reels'


@unittest.skipUnless(CHROME.exists(), 'Google Chrome not installed')
class ReelsUi(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        shutil.rmtree(TMP, ignore_errors=True)
        TMP.mkdir()
        cfg = app.Config({'ACADEMY_PORT': '0', 'ACADEMY_DB': str(TMP / 'r.sqlite3'), 'ACADEMY_TEST_MODE': '1', 'ACADEMY_ADMIN_PASSWORD': 'x'})
        cls.server = app.make_server(cfg)
        cls.base = f'http://127.0.0.1:{cls.server.server_address[1]}'
        cfg.public_url = cls.base
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        shutil.rmtree(TMP, ignore_errors=True)

    def run_phase(self, url, prof):
        data = scenario_results(chrome(url, TMP / prof))
        for r in data['results']:
            print(('  PASS ' if r['ok'] else '  FAIL ') + r['name'] + ('' if r['ok'] else '  -> ' + r['detail']))
        self.assertTrue(data.get('done'), data['results'][-1:] if data['results'] else 'no results')
        self.assertFalse([r for r in data['results'] if not r['ok']])
        return data

    def test_send_watch_answer_see(self):
        from urllib.parse import quote
        owner = Client(self.base)
        owner.login('owner', True)
        st, d = owner.api('owner-profile', dict(profile(1, lastName='Sahib'), sponsorCode='', submissionKey='o', issuerKey=owner.issuer))
        self.assertEqual(st, 200, d)
        self.assertEqual(owner.call('/api/admin/lessons/r3', {'videoUrl': 'https://example.com/r3.mp4', 'lang': 'ru'})[0], 200)
        self.assertEqual(owner.call('/api/admin/lessons/r3', {'videoUrl': 'https://example.com/r3az.mp4', 'lang': 'az'})[0], 200)
        self.assertEqual(owner.call('/api/admin/drafts/publish-all', {})[0], 200)
        login = f'{self.base}/__test/login?account=owner&admin=1&next='
        data = self.run_phase(login + quote('/academy?uitest=reels-home'), 'owner')
        link = next(r['detail'] for r in data['results'] if r['name'] == 'reel-link')
        fragment = link.split('#', 1)[1]
        # sent from an Azerbaijani cabinet, opened in a fresh (private) browser: the Azerbaijani video and page
        self.run_phase(f'{self.base}/academy?l=az&uitest=take-reel-lang#{fragment}', 'candidate-az')
        # the same in a browser whose cabinet is switched to Russian: the page follows the link, the cabinet keeps Russian
        self.run_phase(f'{self.base}/academy?l=az&uitest=take-reel-lang#{fragment}', 'owner')
        self.run_phase(f'{self.base}/academy?uitest=take-reel#{fragment}', 'candidate')
        self.run_phase(login + quote('/academy?uitest=see-reel'), 'owner')


if __name__ == '__main__':
    unittest.main()
