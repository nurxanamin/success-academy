"""UI acceptance tests in headless Google Chrome (no install: uses the existing app with
throwaway profiles under .test-tmp-ui/, and --use-mock-keychain so the Keychain is never touched).

Skipped automatically when Chrome is not present.
Run: python3 -I -m unittest tests.test_ui -v   (from the project root)
Screenshots are written to tests/screenshots/.
"""
import html
import json
import re
import shutil
import subprocess
import sys
import threading
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'server'))
sys.path.insert(0, str(ROOT / 'tests'))
import app  # noqa: E402
from test_api import Client, profile  # noqa: E402

CHROME = Path('/Applications/Google Chrome.app/Contents/MacOS/Google Chrome')
TMP = ROOT / '.test-tmp-ui'
SHOTS = ROOT / 'tests' / 'screenshots'


def chrome(url, profile_dir, *, dump=True, size=(1440, 900), shot=None, budget=120000):
    args = [str(CHROME), '--headless=new', '--mute-audio', '--disable-gpu', '--no-first-run', '--no-default-browser-check',
            '--disable-extensions', '--disable-sync', '--disable-background-networking', '--use-mock-keychain',
            '--password-store=basic', '--hide-scrollbars', '--allow-file-access-from-files',
            f'--user-data-dir={profile_dir}', f'--window-size={size[0]},{size[1]}', f'--virtual-time-budget={budget}']
    args += [f'--screenshot={shot}'] if shot else ['--dump-dom']
    out = subprocess.run(args + [url], capture_output=True, timeout=120)
    return out.stdout.decode('utf-8', 'replace')


def scenario_results(dom):
    m = re.search(r'<pre id="ui-test-results"[^>]*>(.*?)</pre>', dom, re.S)
    if not m:
        raise AssertionError('no scenario output; DOM tail: ' + dom[-600:])
    return json.loads(html.unescape(m.group(1)))


@unittest.skipUnless(CHROME.exists(), 'Google Chrome not installed')
class UiTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        shutil.rmtree(TMP, ignore_errors=True)
        TMP.mkdir()
        SHOTS.mkdir(exist_ok=True)
        cfg = app.Config({'ACADEMY_PORT': '0', 'ACADEMY_DB': str(TMP / 'ui.sqlite3'), 'ACADEMY_TEST_MODE': '1',
                          'ACADEMY_ADMIN_PASSWORD': 'x'})
        cls.server = app.make_server(cfg)
        cls.base = f'http://127.0.0.1:{cls.server.server_address[1]}'
        cfg.public_url = cls.base
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        shutil.rmtree(TMP, ignore_errors=True)

    def assert_scenario(self, data):
        failed = [r for r in data['results'] if not r['ok']]
        for r in data['results']:
            print(('  PASS ' if r['ok'] else '  FAIL ') + r['name'] + ('' if r['ok'] else '  -> ' + r['detail']))
        self.assertTrue(data.get('done'), 'scenario did not finish; last check: ' + (data['results'][-1]['name'] if data['results'] else '-'))
        self.assertFalse(failed, failed)
        self.assertTrue(data['results'])

    def test_1_local_demo_file(self):
        """Clean file:// open, languages, academy, tests, contacts, calendar, products; then reload."""
        demo = TMP / 'demo'
        demo.mkdir()
        page = (ROOT / 'public' / 'academy.html').read_text(encoding='utf-8')
        (demo / 'academy.html').write_text(page.replace('</body>', '<script src="ui_scenario.js"></script></body>'), encoding='utf-8')
        shutil.copy(ROOT / 'tests' / 'ui_scenario.js', demo / 'ui_scenario.js')
        prof = TMP / 'profile-local'
        url = (demo / 'academy.html').as_uri()
        self.assert_scenario(scenario_results(chrome(url + '?uitest=1', prof)))
        self.assert_scenario(scenario_results(chrome(url + '?uitest=2', prof)))

    def test_2_invitation_in_other_profile(self):
        """Server mode: owner invites B; B registers in a separate profile; B's link works elsewhere."""
        owner = Client(self.base)
        owner.login('owner', True)
        status, data = owner.api('owner-profile', dict(profile(1, instagram='@owner', lastName='Təşkilatçıyev'),
                                                       sponsorCode='', submissionKey='o1', issuerKey=owner.issuer))
        self.assertEqual(status, 200, data)
        token = owner.api('invitations', {'purpose': 'registration', 'requestKey': 'ui-1'})[1]['token']
        data = scenario_results(chrome(f'{self.base}/academy?uitest=register#ref={token}&lang=az', TMP / 'profile-b'))
        self.assert_scenario(data)
        link = next(r['detail'] for r in data['results'] if r['name'] == 'invite-link')
        tree = owner.api('registrations?view=tree')[1]['rows']
        children = owner.api(f"registrations?view=tree&parent={tree[0]['id']}")[1]['rows']
        self.assertEqual([c['lastName'] for c in children], ['Brauzerov'])
        self.assertEqual(children[0]['sponsorLast'], 'Təşkilatçıyev')
        # B's personal link opens for C in yet another profile, showing B as sponsor, in the link's language.
        dom = chrome(link, TMP / 'profile-c')
        self.assertIn('Brauzerov', dom)
        self.assertIn('registration-form', dom)
        # Online tests: B sends a test link, a candidate answers in another profile, B and the admin see the result.
        data = scenario_results(chrome(f'{self.base}/academy?uitest=send-test', TMP / 'profile-b'))
        self.assert_scenario(data)
        test_link = next(r['detail'] for r in data['results'] if r['name'] == 'test-link')
        fragment = test_link.split('#', 1)[1]
        self.assert_scenario(scenario_results(chrome(f'{self.base}/academy?uitest=take-online#{fragment}', TMP / 'profile-candidate')))
        self.assert_scenario(scenario_results(chrome(f'{self.base}/academy?uitest=see-results', TMP / 'profile-b')))
        self.assert_scenario(scenario_results(chrome(f'{self.base}/academy?uitest=meet-material', TMP / 'profile-b')))
        from urllib.parse import quote
        admin_url = f'{self.base}/__test/login?account=owner&admin=1&next=' + quote('/admin?uitest=tests')
        self.assert_scenario(scenario_results(chrome(admin_url, TMP / 'profile-admin-tests')))
        # A local test link (#take) does not exist in another profile.
        dom = chrome(f'{self.base}/academy#take=abc123', TMP / 'profile-d')
        self.assertIn('Ссылка недействительна', dom)
        # Guest opening the registry is asked to sign in, not shown data.
        dom = chrome(f'{self.base}/academy#registry', TMP / 'profile-e')
        self.assertIn('/signin?return_to=', dom)
        self.assertNotIn('Brauzerov', dom)

    def test_5_admin_structure_in_browser(self):
        """Admin panel: the tree's "Structure" view (levels, sponsor, training bar), progress colour in the tree, access link."""
        cfg = app.Config({'ACADEMY_PORT': '0', 'ACADEMY_DB': str(TMP / 'reg.sqlite3'), 'ACADEMY_TEST_MODE': '1',
                          'ACADEMY_ADMIN_PASSWORD': 'x', 'ACADEMY_PAGE_SIZE': '3'})
        srv = app.make_server(cfg)
        base = f'http://127.0.0.1:{srv.server_address[1]}'
        cfg.public_url = base
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try:
            owner = Client(base)
            owner.login('owner', True)
            status, data = owner.api('owner-profile', dict(profile(11, lastName='Kökov', instagram='@a'), sponsorCode='',
                                                           submissionKey='s', issuerKey=owner.issuer))
            self.assertEqual(status, 200, data)

            def reg(inviter, n, last, bearer=None):
                token = inviter.api('invitations', {'purpose': 'registration', 'requestKey': f'k{n}'}, bearer=bearer)[1]['token']
                c = Client(base)
                st, d = c.api('register', dict(profile(n, lastName=last, tiktok='@t'), sponsorCode=token,
                                               submissionKey=f'r{n}', issuerKey=c.issuer))
                self.assertEqual(st, 200, d)
                return c

            b = reg(owner, 12, 'Budaqov')
            reg(b, 13, 'Yarpaqov', bearer=b.issuer)
            reg(owner, 14, 'İkinciov')
            reg(owner, 15, 'Sonuncuov')
            import admin as admin_mod
            # Budaqov passed the exam to invite Yarpaqov; for the progress colour he is set back to about half
            b.api('progress', {'keys': [k for k in admin_mod.LESSON_KEYS if k not in admin_mod.TEST_LESSONS], 'done': False}, bearer=b.issuer)
            b.api('progress', {'keys': [k for k in admin_mod.LESSON_KEYS if k not in admin_mod.TEST_LESSONS][:16], 'done': True}, bearer=b.issuer)   # Budaqov: about half
            url = f'{base}/__test/login?account=owner&admin=1&next=' + '/admin%3Fuitest%3Dstructure'
            data = scenario_results(chrome(url, TMP / 'profile-admin'))
            self.assert_scenario(data)
            bid = next(n['id'] for n in owner.call('/api/admin/tree')[1]['nodes'] if n['lastName'] == 'Budaqov')
            token = owner.call(f'/api/admin/members/{bid}/access', body={'requestKey': 'acc'})[1]['token']
            device = Client(base)  # participant activates the access link on a new device
            st, d = device.api('activate', {'token': token, 'issuerKey': device.issuer})
            self.assertEqual((st, d['member']['lastName']), (200, 'Budaqov'))
            self.assertEqual(device.api('invitations', {'purpose': 'registration', 'requestKey': 'z'}, bearer=device.issuer)[0], 200)
        finally:
            srv.shutdown()
            srv.server_close()

    def test_6_admin_panel(self):
        """Separate admin panel: users with e-mail/inviter, visual tree, hover info, click details, lessons."""
        from urllib.parse import quote
        cfg = app.Config({'ACADEMY_PORT': '0', 'ACADEMY_DB': str(TMP / 'panel.sqlite3'), 'ACADEMY_TEST_MODE': '1',
                          'ACADEMY_ADMIN_PASSWORD': 'x'})
        srv = app.make_server(cfg)
        base = f'http://127.0.0.1:{srv.server_address[1]}'
        cfg.public_url = base
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try:
            owner = Client(base)
            owner.login('owner', True)
            owner.api('owner-profile', dict(profile(21, lastName='Kökov', instagram='@kokov', email='kokov@mail.az'),
                                            sponsorCode='', submissionKey='s', issuerKey=owner.issuer))
            from test_admin import exam_answers
            owner.api('exam', exam_answers('ru', wrong=3))      # an attempt for the "Exam results" tab (the test cabinet may take it)

            def reg(inviter, n, last, bearer=None):
                token = inviter.api('invitations', {'purpose': 'registration', 'requestKey': f'k{n}'}, bearer=bearer)[1]['token']
                c = Client(base)
                st, d = c.api('register', dict(profile(n, lastName=last, tiktok='@' + last.lower(), email=f'{last.lower()}@mail.az'),
                                               sponsorCode=token, submissionKey=f'r{n}', issuerKey=c.issuer))
                self.assertEqual(st, 200, d)
                return c

            b = reg(owner, 22, 'Budaqov')
            reg(b, 23, 'Yarpaqov', bearer=b.issuer)
            reg(owner, 24, 'İkinciov')
            reg(owner, 25, 'Üçüncüov')
            owner.call('/api/admin/lessons/m4/materials', raw=b'%PDF-1.4', ctype='application/pdf',
                       headers={'X-File-Name': quote('Təqdimat.pdf')})
            owner.call('/api/admin/lessons/m2', body={'videoUrl': 'https://video.example/m2'})
            png = b'\x89PNG\r\n\x1a\n' + b'0' * 64
            for key in ('m2', 'm3'):
                owner.call(f'/api/admin/lessons/{key}/cover', raw=png, ctype='image/png', headers={'X-File-Name': quote('cover.png')})
            owner.call('/api/admin/lessons/m3/video', raw=b'mp4-bytes', ctype='video/mp4', headers={'X-File-Name': quote('m3.mp4')})
            owner.call('/api/admin/drafts/publish-all', body={})      # uploads wait as drafts until published
            owner.call('/api/admin/kb/text', body={'title': 'Лекция 2', 'text': 'Как составить список контактов?\n'
                       'Запишите всех знакомых: родственников, друзей, коллег и соседей. Минимум сто человек.'})
            self.assert_scenario(scenario_results(chrome(f'{base}/__test/login?account=owner&admin=1&next=/academy%3Fuitest%3Dmaterials',
                                                         TMP / 'profile-materials')))
            login = f'{base}/__test/login?account=owner&admin=1&next='
            self.assert_scenario(scenario_results(chrome(login + quote('/academy?uitest=sponsor'), TMP / 'profile-sponsor')))
            for width in (1440, 390):
                path = SHOTS / f'sponsor-{width}.png'
                src = '/academy?uitest=sponsor-shot'
                target = src if width > 500 else '/__test/frame?w=390&h=900&src=' + quote(src)
                chrome(login + quote(target), TMP / f'shot-sponsor-{width}', dump=False, size=(max(width, 500), 900), shot=path)
                self.assertTrue(path.exists() and path.stat().st_size > 10000, path.name)
            data = scenario_results(chrome(login + quote('/admin?uitest=admin'), TMP / 'profile-panel'))
            self.assert_scenario(data)
            for name, phase, width in (('admin-tree-1440.png', 'tree-shot', 1440), ('admin-drawer-1440.png', 'drawer-shot', 1440),
                                       ('admin-lessons-1440.png', 'lessons-shot', 1440), ('admin-sponsor-1440.png', 'sponsor-shot', 1440)):
                path = SHOTS / name
                path.unlink(missing_ok=True)
                chrome(login + quote(f'/admin?uitest={phase}'), TMP / ('shot-' + name), dump=False, size=(width, 900), shot=path)
                self.assertTrue(path.exists() and path.stat().st_size > 10000, name)
            for view in ('overview', 'users', 'tree', 'invites', 'lessons', 'sponsor'):
                frame = '/__test/frame?w=390&h=900&src=' + quote(f'/admin?uitest=measure-{view}')
                self.assert_scenario(scenario_results(chrome(login + quote(frame), TMP / f'measure-admin-{view}', size=(500, 900))))
            # phone width through the test frame (session cookie is set first by /__test/login)
            path = SHOTS / 'admin-tree-390.png'
            path.unlink(missing_ok=True)
            frame = '/__test/frame?w=390&h=900&src=' + quote('/admin?uitest=tree-shot')
            chrome(login + quote(frame), TMP / 'shot-admin-390', dump=False, size=(500, 900), shot=path)
            self.assertTrue(path.exists())
        finally:
            srv.shutdown()
            srv.server_close()

    def test_7_no_russian_left_in_az_en_tr_uk_ka(self):
        """Every page and dialog in AZ, EN, TR, UK and KA: no Russian text left (forms, modals, test taking, registration)."""
        demo = TMP / 'scan'
        demo.mkdir()
        page = (ROOT / 'public' / 'academy.html').read_text(encoding='utf-8')
        (demo / 'academy.html').write_text(page.replace('</body>', '<script src="ui_scenario.js"></script></body>'), encoding='utf-8')
        shutil.copy(ROOT / 'tests' / 'ui_scenario.js', demo / 'ui_scenario.js')
        dom = chrome((demo / 'academy.html').as_uri() + '?uitest=scan-i18n', TMP / 'profile-scan', budget=60000)
        m = re.search(r'<pre id="i18n-scan"[^>]*>(.*?)</pre>', dom, re.S)
        self.assertTrue(m, 'scan did not run')
        found = json.loads(html.unescape(m.group(1)))
        left = {lang: sorted(items) for lang, items in found.items() if items}
        self.assertEqual(left, {}, left)

    def test_8_every_language_on_every_cabinet_page(self):
        """Server mode, all 10 languages: cabinet pages, privacy, sign-in and registration show no letters of another alphabet."""
        from urllib.parse import quote
        cfg = app.Config({'ACADEMY_PORT': '0', 'ACADEMY_DB': str(TMP / 'scan8.sqlite3'), 'ACADEMY_TEST_MODE': '1', 'ACADEMY_ADMIN_PASSWORD': 'x'})
        srv = app.make_server(cfg)
        base = f'http://127.0.0.1:{srv.server_address[1]}'
        cfg.public_url = base
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        try:
            owner = Client(base); owner.login('owner', True)
            owner.api('owner-profile', dict(profile(81, lastName='Adams', firstName='John', middleName='Lee'), sponsorCode='', submissionKey='s', issuerKey=owner.issuer))
            token = owner.api('invitations', {'purpose': 'registration', 'requestKey': 'k'})[1]['token']
            import admin as admin_mod
            for n, last in ((82, 'Brown'), (83, 'Clark')):
                c = Client(base)
                c.api('register', dict(profile(n, lastName=last, firstName='Ann', middleName='Kay', telegram='@ann', city='Baku'), sponsorCode=token,
                                       submissionKey=f'r{n}', issuerKey=c.issuer))
                c.api('progress', {'keys': [k for k in admin_mod.LESSON_KEYS if k not in admin_mod.TEST_LESSONS][:10], 'done': True}, bearer=c.issuer)
            owner.api('progress', {'keys': admin_mod.LESSON_KEYS, 'done': True})
            url = f'{base}/__test/login?account=owner&admin=1&next=' + quote(f'/academy?uitest=scan-online&ref={token}')
            dom_admin = chrome(f'{base}/__test/login?account=owner&admin=1&next=' + quote('/admin?uitest=scan-admin'), TMP / 'profile-scan8-admin', budget=150000)
            ma = re.search(r'<pre id="i18n-admin"[^>]*>(.*?)</pre>', dom_admin, re.S)
            self.assertTrue(ma, 'admin scan did not run: ' + dom_admin[-300:])
            found_admin = json.loads(html.unescape(ma.group(1)))
            dom = chrome(url, TMP / 'profile-scan8', budget=120000)
            m = re.search(r'<pre id="i18n-online"[^>]*>(.*?)</pre>', dom, re.S)
            self.assertTrue(m, 'scan did not run: ' + dom[-300:])
            found = json.loads(html.unescape(m.group(1)))
            self.assertEqual(found, {}, json.dumps(found, ensure_ascii=False, indent=1))
            self.assertEqual(found_admin, {}, json.dumps(found_admin, ensure_ascii=False, indent=1))
        finally:
            srv.shutdown(); srv.server_close()

    def page_url(self, query, width):
        """Phone widths go through a same-origin frame: headless Chrome windows are at least 500 px wide."""
        from urllib.parse import quote
        # signed in (test session): without a cabinet the site opens on the sign-in screen
        login = f'{self.base}/__test/login?account=owner&admin=1&next='
        if width < 500:
            return login + quote(f'/__test/frame?w={width}&h=1100&src=' + quote(f'/academy{query}'))
        return login + quote(f'/academy{query}')

    def test_3_layout_at_390_1024_1440(self):
        """No horizontal page scroll; phone: scrolling menu, contact cards, ladder scrolls inside."""
        for width in (390, 1024, 1440):
            for phase in ('measure', 'measure-contacts', 'measure-marketing', 'measure-career', 'measure-certificate'):
                with self.subTest(width=width, phase=phase):
                    data = scenario_results(chrome(self.page_url(f'?uitest={phase}', width),
                                                   TMP / f'layout-{width}-{phase}', size=(max(width, 500), 1100)))
                    self.assert_scenario(data)

    def test_4_screenshots(self):
        """Screenshots for visual comparison with the reference."""
        shots = [('dashboard-1440.png', '', 1440), ('dashboard-1024.png', '', 1024), ('dashboard-390.png', '', 390),
                 ('marketing-390.png', '?uitest=marketing', 390), ('contacts-390.png', '?uitest=contacts', 390),
                 ('contacts-1440.png', '?uitest=contacts', 1440)]
        for name, query, width in shots:
            path = SHOTS / name
            path.unlink(missing_ok=True)
            chrome(self.page_url(query, width), TMP / ('shot-' + name), dump=False,
                   size=(max(width, 500), 1100 if width < 500 else 900), shot=path)
            self.assertTrue(path.exists() and path.stat().st_size > 10000, name)
        print('  screenshots:', SHOTS)

    def test_9_exam_screenshots(self):
        """The member from test 2 (all lessons watched, exam passed): Academy modules, exam, answers, certificate."""
        if not (TMP / 'profile-b').exists():
            self.skipTest('needs the member of test 2')
        for name, phase, size in (('academy-modules-1440.png', 'shot-academy', (1440, 900)), ('exam-1440.png', 'shot-exam', (1440, 900)),
                                  ('exam-390.png', 'shot-exam', (500, 1000)), ('exam-review-1440.png', 'shot-review', (1440, 900)),
                                  ('certificate-1440.png', 'shot-cert', (1440, 900))):
            path = SHOTS / name
            path.unlink(missing_ok=True)
            chrome(f'{self.base}/academy?uitest={phase}', TMP / 'profile-b', dump=False, size=size, shot=path)
            self.assertTrue(path.exists() and path.stat().st_size > 10000, name)


if __name__ == '__main__':
    unittest.main()
