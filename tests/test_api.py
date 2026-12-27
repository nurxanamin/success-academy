"""API acceptance tests against a real server on a free port with a throwaway database.

Run: python3 -I -m unittest discover -s tests -v   (from the project root)
All profiles are fictitious.
"""
import json
import re
import os
import secrets
import shutil
import sqlite3
import sys
import threading
import unittest
import urllib.error
import urllib.request
from http.cookiejar import CookieJar
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'server'))
import app  # noqa: E402

TMP = ROOT / '.test-tmp'


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, *args, **kwargs):
        return None


class Client:
    """One browser profile: its own cookie jar and its own device key."""

    def __init__(self, base):
        self.base = base
        self.jar = CookieJar()
        self.opener = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(self.jar), NoRedirect)
        self.issuer = secrets.token_hex(32)

    def call(self, path, body=None, bearer=None, headers=None, raw=None, ctype='application/json'):
        data = raw if raw is not None else (json.dumps(body).encode() if body is not None else None)
        req = urllib.request.Request(self.base + path, data=data, method='POST' if data is not None else 'GET')
        if data is not None:
            req.add_header('Content-Type', ctype)
        if bearer:
            req.add_header('Authorization', 'Bearer ' + bearer)
        for key, value in (headers or {}).items():
            req.add_header(key, value)
        try:
            with self.opener.open(req, timeout=10) as res:
                return res.status, self._decode(res)
        except urllib.error.HTTPError as err:
            return err.code, self._decode(err)

    @staticmethod
    def _decode(res):
        text = res.read().decode('utf-8')
        try:
            return json.loads(text)
        except ValueError:
            return text

    # Every cabinet except the organiser's test cabinet invites only after the course and the exam. Tests that build
    # invitation chains let such a member pass first (auto_graduate); tests about the lock itself switch it off.
    auto_graduate = True

    def api(self, name, body=None, **kw):
        res = self.call('/api/academy/' + name, body, **kw)
        if (self.auto_graduate and name == 'invitations' and res == (403, {'error': 'linkLocked'})
                and isinstance(body, dict) and body.get('purpose') == 'registration'):
            self.graduate(kw.get('bearer'))
            res = self.call('/api/academy/' + name, body, **kw)
        return res

    def graduate(self, bearer=None):
        """Watch every lesson (test mode) and pass the final exam."""
        root = Path(__file__).resolve().parent.parent
        import sys as _sys
        _sys.path.insert(0, str(root / 'server'))
        from learning import course_keys
        self.call('/api/academy/progress', {'keys': course_keys(), 'done': True}, bearer=bearer)
        qs = json.loads((root / 'server' / 'exam' / 'ru.json').read_text(encoding='utf-8'))['questions']
        return self.call('/api/academy/exam', {'lang': 'ru', 'answers': {q['id']: q['correct'] for q in qs}}, bearer=bearer)

    def login(self, account, admin):
        status, _ = self.api('test-session', {'account': account, 'admin': admin})
        assert status == 200


def profile(n, **extra):
    data = {'lastName': f'Sınaqov{n}', 'firstName': f'Ad{n}', 'middleName': f'Ata{n}',
            'phone': f'+994 50 000 {n:04d}', 'whatsapp': f'+99450000{n:04d}', 'telegram': f'@test{n}', 'email': f'test{n}@example.com', 'password': f'Parol-{n:04d}x', 'consent': True, 'birthDate': '1990-05-17', 'country': 'AZ',
            'instagram': '', 'tiktok': '', 'facebook': ''}
    data.update(extra)
    return data


class ApiTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        shutil.rmtree(TMP, ignore_errors=True)
        TMP.mkdir()
        env = {'ACADEMY_PORT': '0', 'ACADEMY_DB': str(TMP / 'test.sqlite3'), 'ACADEMY_TEST_MODE': '1',
               'ACADEMY_ADMIN_LOGIN': 'owner', 'ACADEMY_ADMIN_PASSWORD': 'owner-pass', 'ACADEMY_PAGE_SIZE': '2'}
        cfg = app.Config(env)
        cls.server = app.make_server(cfg)
        cls.base = f'http://127.0.0.1:{cls.server.server_address[1]}'
        cfg.public_url = cls.base
        cls.db = cfg.db
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        cls.n = 0

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        shutil.rmtree(TMP, ignore_errors=True)

    # helpers ---------------------------------------------------------
    def next_n(self):
        type(self).n += 1
        return type(self).n

    def admin(self):
        c = Client(self.base)
        c.login('owner', True)
        return c

    def owner(self):
        """Admin client with the organizer profile (member A), created once."""
        if not hasattr(type(self), '_owner'):
            c = self.admin()
            status, data = c.api('session')
            if data['member'] is None:
                status, data = c.api('owner-profile', dict(profile(self.next_n(), instagram='@owner'), sponsorCode='',
                                                           submissionKey='owner-1', issuerKey=c.issuer))
                self.assertEqual(status, 200, data)
            type(self)._owner = c
        return type(self)._owner

    def invite(self, client, bearer=None):
        status, data = client.api('invitations', {'purpose': 'registration', 'requestKey': secrets.token_hex(8)}, bearer=bearer)
        self.assertEqual(status, 200, data)
        return data['token']

    def register(self, token, client=None, **extra):
        client = client or Client(self.base)
        body = dict(profile(self.next_n(), tiktok='@tt'), sponsorCode=token,
                    submissionKey=secrets.token_hex(8), issuerKey=client.issuer)
        body.update(extra)
        status, data = client.api('register', body)
        return client, status, data, body

    def registry(self, client, **query):
        from urllib.parse import urlencode
        status, data = client.api('registrations?' + urlencode(query))
        self.assertEqual(status, 200, data)
        return data

    def tree_children(self, client, parent):
        rows, after = [], None
        while True:
            q = {'view': 'tree', 'parent': parent}
            if after:
                q['after'] = after
            page = self.registry(client, **q)
            rows += page['rows']
            if page['next'] is None:
                return rows
            after = page['next']

    # tests -----------------------------------------------------------
    def test_page_carries_its_build_and_the_server_tells_the_current_one(self):
        """A tab left open across a site update compares its build with /version and reloads."""
        c = Client(self.base)
        text = c.call('/academy')[1]
        build = re.search(r'<meta name="academy-build" content="([0-9a-f]{16})">', text)
        self.assertIsNotNone(build)
        status, data = c.call('/version')
        self.assertEqual(status, 200)
        self.assertEqual(data['v'], build.group(1))
        self.assertIn('async function vcCheck(back)', text)
        self.assertIn("if(back&&!vcBusy()){ location.reload(); return; }", text)

    def test_01_pages_served(self):
        c = Client(self.base)
        # a shared link carries ?l=<lang>: the link preview title follows the cabinet language
        status, text = c.call('/academy.html?l=tr')
        self.assertEqual(status, 200)
        self.assertIn('<title>Başarı Akademisi</title>', text)
        self.assertIn('og:title" content="Başarı Akademisi"', text)
        self.assertIn('<html lang="tr" translate="no">', text)
        self.assertIn('<meta name="google" content="notranslate">', text)
        # ... and names what the link is for: a test or a meeting
        for kind, name in (('fit', 'Uygunluk testi'), ('final', 'Final testi'), ('meet', 'Online iş görüşmesi')):
            text = c.call(f'/academy?l=tr&v={kind}')[1]
            self.assertIn(f'og:title" content="{name} · Başarı Akademisi"', text)
        self.assertIn('og:title" content="Başarı Akademisi"', c.call('/academy?l=tr&v=zzz')[1])
        from app import LINK_TITLES, PAGE_TITLES
        for names in LINK_TITLES.values():
            self.assertEqual(set(names), set(PAGE_TITLES))
        status, text = c.call('/academy?l=xx')
        self.assertIn('<title>Академия успеха</title>', text)
        for path in ('/academy', '/academy.html'):
            status, text = c.call(path)
            self.assertEqual(status, 200)
            self.assertIn('window.ACADEMY_CONFIG', text)
            self.assertIn('const academyConfig', text)
        # the browser keeps the 2 MB cabinet page: a repeat visit gets "not modified" without the body
        with urllib.request.urlopen(self.base + '/academy', timeout=10) as res:
            etag = res.headers['ETag']; res.read()
        self.assertTrue(etag and etag.startswith('"'))
        for sent in (etag, 'W/' + etag, etag[:-1] + '-gzip"'):
            req = urllib.request.Request(self.base + '/academy', headers={'If-None-Match': sent})
            with self.assertRaises(urllib.error.HTTPError) as cm:
                urllib.request.urlopen(req, timeout=10)
            self.assertEqual(cm.exception.code, 304, sent)
            self.assertEqual(cm.exception.read(), b'')
        # an iPhone asks for the home-screen icon at the old fixed address when a link is shared
        for path in ('/apple-touch-icon.png', '/apple-touch-icon-precomposed.png'):
            with urllib.request.urlopen(self.base + path, timeout=10) as res:
                self.assertEqual(res.headers['Content-Type'], 'image/png')
                self.assertEqual(res.read()[:8], b'\x89PNG\r\n\x1a\n')
        # English lessons without their own video show the Russian one (not an empty lesson)
        page = c.call('/academy')[1]
        self.assertIn("en:['ru']", page)
        self.assertIn("az:['tr']", page)
        req = urllib.request.Request(self.base + '/academy', headers={'If-None-Match': '"old"'})
        with urllib.request.urlopen(req, timeout=10) as res:
            self.assertEqual(res.status, 200); res.read()

    def test_02_guest_and_ordinary_account_cannot_read_registry(self):
        guest = Client(self.base)
        self.assertEqual(guest.api('session')[1], {'admin': False, 'signedIn': False, 'member': None})
        self.assertEqual(guest.api('registrations?view=list'), (401, {'error': 'restricted'}))
        user = Client(self.base)
        user.login('someone', False)
        self.assertEqual(user.api('session')[1], {'admin': False, 'signedIn': True, 'member': None})
        self.assertEqual(user.api('registrations?view=tree'), (403, {'error': 'restricted'}))
        self.assertEqual(user.api('owner-profile', dict(profile(99), sponsorCode='', submissionKey='x1',
                                                        issuerKey=user.issuer))[0], 403)
        self.assertEqual(guest.api('invitations', {'purpose': 'registration', 'requestKey': 'k1'})[0], 401)
        self.assertEqual(guest.api('invitations', {'purpose': 'registration', 'requestKey': 'k1'},
                                   bearer=secrets.token_hex(32))[0], 403)

    def test_03_owner_profile_once(self):
        owner = self.owner()
        status, data = owner.api('session')
        self.assertTrue(data['admin'])
        self.assertTrue(data['signedIn'])
        self.assertTrue(data['member']['code'].startswith('M'))
        again = dict(profile(98), instagram='@x', sponsorCode='', submissionKey='owner-1', issuerKey=owner.issuer)
        self.assertEqual(owner.api('owner-profile', again)[1]['member']['code'], data['member']['code'])
        again['submissionKey'] = 'owner-2'
        self.assertEqual(owner.api('owner-profile', again), (409, {'error': 'accessUnavailable'}))

    def test_04_invite_idempotent_by_request_key(self):
        owner = self.owner()
        body = {'purpose': 'registration', 'requestKey': 'same-key'}
        t1 = owner.api('invitations', body)[1]['token']
        t2 = owner.api('invitations', body)[1]['token']
        t3 = owner.api('invitations', {'purpose': 'registration', 'requestKey': 'other-key'})[1]['token']
        # one permanent referral link per cabinet: every request returns the same link
        self.assertEqual(t1, t2)
        self.assertEqual(t1, t3)

    def test_05_invited_registration_flow(self):
        owner = self.owner()
        token = self.invite(owner)
        b = Client(self.base)  # separate browser profile, no cookies
        status, data = b.api('sponsor?ref=' + token)
        self.assertEqual(status, 200)
        owner_member = owner.api('session')[1]['member']
        self.assertEqual(data['sponsor']['lastName'], owner_member['lastName'])
        self.assertEqual(data['sponsor']['middleName'], owner_member['middleName'])
        # Only TikTok filled -> the social-profile rule is satisfied.
        b, status, data, body = self.register(token, b, instagram='', facebook='', tiktok='@only_tiktok')
        self.assertEqual(status, 200, data)
        member_b = data['member']
        # The link is permanent: a second, independent person registers with it too, under the same sponsor.
        _, status, data, _ = self.register(token)
        self.assertEqual(status, 200, data)
        self.assertNotEqual(data['member']['code'], member_b['code'])
        self.assertEqual(Client(self.base).api('sponsor?ref=' + token)[0], 200)
        # Lost reply: the same submission resent returns the same member, creating nothing.
        total = self.registry(owner, view='list')['total']
        self.assertEqual(b.api('register', body)[1]['member']['code'], member_b['code'])
        self.assertEqual(self.registry(owner, view='list')['total'], total)
        # Resume with this device's key -> same member; another device -> inviteUsed.
        resumed = b.api('resume-registration', {'sponsorCode': token, 'issuerKey': b.issuer})
        self.assertEqual(resumed[1]['member']['code'], member_b['code'])
        other = Client(self.base)
        self.assertEqual(other.api('resume-registration', {'sponsorCode': token, 'issuerKey': other.issuer}),
                         (409, {'error': 'inviteUsed'}))

    def test_06_validation_errors(self):
        owner = self.owner()
        token = self.invite(owner)
        cases = [
            ({'phone': '12345 6'}, 'badPhone'),            # 6 digits
            ({'whatsapp': '1234567890123456'}, 'badPhone'),  # 16 digits
            ({'phone': 'abc1234567'}, 'badPhone'),
            ({'whatsapp': '', 'telegram': ''}, 'badForm'),  # neither WhatsApp nor Telegram
            ({'birthDate': ''}, 'badForm'),
            ({'country': ''}, 'badForm'),
            ({'middleName': '  '}, 'badForm'),
            ({'firstName': 'x' * 101}, 'badForm'),
        ]
        for extra, code in cases:
            with self.subTest(extra=extra):
                _, status, data, _ = self.register(token, **extra)
                self.assertEqual((status, data), (400, {'error': code}))
        _, status, data, _ = self.register(token, phone='+994 55 1234567', whatsapp='0551234567')
        self.assertEqual(status, 200, data)  # 7..15 digits, punctuation allowed
        self.assertEqual(self.register('no-such-token-123')[1:3], (404, {'error': 'invalidReferral'}))
        self.assertEqual(Client(self.base).api('sponsor?ref=no-such-token-123'), (404, {'error': 'invalidReferral'}))

    def test_07_duplicate_phone(self):
        owner = self.owner()
        _, status, data, body = self.register(self.invite(owner))
        self.assertEqual(status, 200, data)
        _, status, data, _ = self.register(self.invite(owner), phone=body['phone'])
        self.assertEqual((status, data), (409, {'error': 'alreadyRegistered'}))

    def test_08_chain_levels_and_unlimited_direct_invites(self):
        owner = self.owner()
        root = self.registry(owner, view='tree')['rows']
        self.assertEqual(len(root), 1)  # A is the only level-1 node
        a_id = root[0]['id']
        before = len(self.tree_children(owner, a_id))
        b, status, data, _ = self.register(self.invite(owner))
        self.assertEqual(status, 200, data)
        b_code = data['member']['code']
        c, status, data, _ = self.register(self.invite(b, bearer=b.issuer))  # B invites C from B's device
        self.assertEqual(status, 200, data)
        for _ in range(2):
            self.assertEqual(self.register(self.invite(owner))[1], 200)
        a_children = self.tree_children(owner, a_id)
        self.assertEqual(len(a_children), before + 3)  # third (and more) direct invitations allowed
        ids = [r['id'] for r in a_children]
        self.assertEqual(ids, sorted(ids))  # oldest first in a branch
        b_row = next(r for r in a_children if r['code'] == b_code)
        self.assertEqual(b_row['childCount'], 1)
        c_row = self.tree_children(owner, b_row['id'])[0]
        self.assertEqual(c_row['sponsorLast'], b_row['lastName'])
        self.assertEqual(c_row['childCount'], 0)
        # Levels: A (root) = 1, B under A = 2, C under B = 3.
        self.assertEqual(self.registry(owner, view='tree')['rows'][0]['id'], a_id)

    def test_09_list_newest_first_and_paging(self):
        owner = self.owner()
        seen, before = [], None
        while True:
            q = {'view': 'list'}
            if before:
                q['before'] = before
            page = self.registry(owner, **q)
            self.assertLessEqual(len(page['rows']), 2)
            seen += [r['id'] for r in page['rows']]
            if page['next'] is None:
                break
            before = page['next']
        self.assertEqual(seen, sorted(seen, reverse=True))
        self.assertEqual(len(seen), len(set(seen)))  # "more" never repeats rows
        self.assertEqual(len(seen), page['total'])
        row = self.registry(owner, view='list')['rows'][0]
        for key in ('createdAt', 'sponsorLast', 'sponsorFirst', 'sponsorMiddle', 'childCount', 'needsInviteAccess'):
            self.assertIn(key, row)
        self.assertTrue(row['createdAt'].endswith('Z'))

    def test_10_access_link_restores_inviting(self):
        owner = self.owner()
        lost, status, data, _ = self.register(self.invite(owner))
        self.assertEqual(status, 200)
        row = next(r for r in self.registry(owner, view='list')['rows'] if r['code'] == data['member']['code'])
        self.assertTrue(row['needsInviteAccess'])
        body = {'purpose': 'access', 'memberId': row['id'], 'requestKey': 'access-1'}
        token = owner.api('invitations', body)[1]['token']
        self.assertEqual(owner.api('invitations', body)[1]['token'], token)  # retry -> same token
        user = Client(self.base)
        user.login('someone', False)
        self.assertEqual(user.api('invitations', body)[0], 403)
        self.assertEqual(Client(self.base).api('invitations', body)[0], 401)
        device = Client(self.base)  # new device of the same participant
        status, data2 = device.api('activate', {'token': token, 'issuerKey': device.issuer})
        self.assertEqual(data2['member']['code'], data['member']['code'])
        self.assertEqual(device.api('activate', {'token': token, 'issuerKey': device.issuer})[0], 200)  # retry ok
        stranger = Client(self.base)
        self.assertEqual(stranger.api('activate', {'token': token, 'issuerKey': stranger.issuer}),
                         (409, {'error': 'accessUnavailable'}))
        new_token = self.invite(device, bearer=device.issuer)
        _, status, data3, _ = self.register(new_token)
        self.assertEqual(status, 200, data3)
        owner_row = next(r for r in self.registry(owner, view='tree')['rows'])
        self.assertNotIn('needsInviteAccess', owner_row)  # owner is bound to an account
        self.assertEqual(owner.api('invitations', {'purpose': 'access', 'memberId': owner_row['id'], 'requestKey': 'a2'}),
                         (409, {'error': 'accessUnavailable'}))
        self.assertEqual(device.api('activate', {'token': 'unknown-token-xyz', 'issuerKey': device.issuer}),
                         (404, {'error': 'invalidReferral'}))

    def test_11_sponsor_without_patronymic(self):
        owner = self.owner()
        sponsor, status, data, _ = self.register(self.invite(owner))
        conn = sqlite3.connect(str(self.db))
        conn.execute("UPDATE members SET middle_name = '' WHERE code = ?", (data['member']['code'],))
        conn.commit()
        conn.close()
        token = self.invite(sponsor, bearer=sponsor.issuer)
        self.assertEqual(Client(self.base).api('sponsor?ref=' + token)[1]['sponsor']['middleName'], '')
        self.assertEqual(self.register(token)[1:3], (400, {'error': 'badForm'}))
        child, status, data2, _ = self.register(token, sponsorMiddle='Sponsorovich')
        self.assertEqual(status, 200, data2)
        rows = self.registry(owner, view='list')['rows']
        self.assertEqual(rows[0]['sponsorMiddle'], 'Sponsorovich')

    def test_12_concurrent_use_of_one_permanent_link(self):
        owner = self.owner()
        token = self.invite(owner)
        results = []

        def attempt():
            results.append(self.register(token)[1])

        threads = [threading.Thread(target=attempt) for _ in range(6)]
        for t in threads:
            t.start()
        for t in threads:
            t.join()
        self.assertEqual(results, [200] * 6)       # six different people, one link

    def test_13_csrf_and_content_type(self):
        owner = self.owner()
        status, _ = owner.api('invitations', {'purpose': 'registration', 'requestKey': 'csrf'},
                              headers={'Origin': 'https://evil.example'})
        self.assertEqual(status, 403)
        status, _ = owner.call('/api/academy/invitations', raw=b'purpose=registration', ctype='application/x-www-form-urlencoded')
        self.assertEqual(status, 415)

    def test_14_signin_form(self):
        from urllib.parse import urlencode
        c = Client(self.base)
        status, text = c.call('/signin?return_to=/academy%23registry')
        self.assertEqual(status, 200)
        self.assertIn('name="password"', text)
        bad = urlencode({'login': 'owner', 'password': 'nope', 'return_to': '/academy#registry'}).encode()
        self.assertEqual(c.call('/signin', raw=bad, ctype='application/x-www-form-urlencoded')[0], 401)
        good = urlencode({'login': 'owner', 'password': 'owner-pass', 'return_to': '/academy#registry=tree'}).encode()
        status, _ = c.call('/signin', raw=good, ctype='application/x-www-form-urlencoded')
        self.assertEqual(status, 303)
        self.assertTrue(c.api('session')[1]['admin'])
        evil = urlencode({'login': 'owner', 'password': 'owner-pass', 'return_to': '//evil.example'}).encode()
        req = urllib.request.Request(self.base + '/signin', data=evil, method='POST')
        req.add_header('Content-Type', 'application/x-www-form-urlencoded')
        try:
            c.opener.open(req)
        except urllib.error.HTTPError as err:
            self.assertEqual(err.headers['Location'], '/academy')
        # Real browsers may send Origin: null on a same-site form post (seen in Chrome / VS Code preview).
        browser = Client(self.base)
        same = {'Origin': 'null', 'Sec-Fetch-Site': 'same-origin'}
        self.assertEqual(browser.call('/signin', raw=good, ctype='application/x-www-form-urlencoded', headers=same)[0], 303)
        cross = {'Origin': 'null', 'Sec-Fetch-Site': 'cross-site'}
        self.assertEqual(Client(self.base).call('/signin', raw=good, ctype='application/x-www-form-urlencoded', headers=cross)[0], 403)
        self.assertEqual(Client(self.base).call('/signin', raw=good, ctype='application/x-www-form-urlencoded',
                                                headers={'Origin': 'https://evil.example'})[0], 403)
        self.assertEqual(c.call('/signout?return_to=/academy%23registry')[0], 303)
        self.assertFalse(c.api('session')[1]['signedIn'])

    def test_15_device_key_only_hashed(self):
        owner = self.owner()
        conn = sqlite3.connect(str(self.db))
        stored = [r[0] for r in conn.execute('SELECT key_hash FROM issuer_keys')]
        conn.close()
        self.assertNotIn(owner.issuer, stored)
        import hashlib
        self.assertIn(hashlib.sha256(owner.issuer.encode()).hexdigest(), stored)


if __name__ == '__main__':
    unittest.main()
