"""Home-page module-4 product video in the browser: the partner sends a link, the person gives the name, watches,
picks products with quantities; the partner sees it in the table under the video."""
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

TMP = ROOT / '.test-tmp-produi'


@unittest.skipUnless(CHROME.exists(), 'Google Chrome not installed')
class ProdShareUi(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        shutil.rmtree(TMP, ignore_errors=True)
        TMP.mkdir()
        cfg = app.Config({'ACADEMY_PORT': '0', 'ACADEMY_DB': str(TMP / 'p.sqlite3'), 'ACADEMY_TEST_MODE': '1', 'ACADEMY_ADMIN_PASSWORD': 'x'})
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

    def test_send_watch_pick_see(self):
        from urllib.parse import quote
        owner = Client(self.base)
        owner.login('owner', True)
        st, d = owner.api('owner-profile', dict(profile(1, lastName='Sahib'), sponsorCode='', submissionKey='o', issuerKey=owner.issuer))
        self.assertEqual(st, 200, d)
        self.assertEqual(owner.call('/api/admin/lessons/m4', {'videoUrl': 'https://example.com/m4ru.mp4', 'lang': 'ru'})[0], 200)
        self.assertEqual(owner.call('/api/admin/lessons/m4', {'videoUrl': 'https://example.com/m4tr.mp4', 'lang': 'tr'})[0], 200)
        self.assertEqual(owner.call('/api/admin/drafts/publish-all', {})[0], 200)
        login = f'{self.base}/__test/login?account=owner&admin=1&next='
        data = self.run_phase(login + quote('/academy?uitest=prod-home'), 'owner')
        link = next(r['detail'] for r in data['results'] if r['name'] == 'prod-link')
        fragment = link.split('#', 1)[1]
        self.run_phase(f'{self.base}/academy?l=az&uitest=take-prod#{fragment}', 'guest')
        self.run_phase(login + quote('/academy?uitest=see-prod'), 'owner')


if __name__ == '__main__':
    unittest.main()
