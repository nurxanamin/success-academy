"""Admin panel API tests: access, participants, tree, blocking, invitations, lessons and media."""
import json
import shutil
import sqlite3
import sys
import threading
import unittest
from pathlib import Path
from urllib.parse import quote, urlencode

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'server'))
sys.path.insert(0, str(ROOT / 'tests'))
import app  # noqa: E402
import store  # noqa: E402
from test_api import Client, profile  # noqa: E402

TMP = ROOT / '.test-tmp-admin'


def exam_answers(lang, wrong=0):
    """Correct answers of the final exam (the first `wrong` of them replaced by a wrong option)."""
    import json as _json
    qs = _json.loads((ROOT / 'server' / 'exam' / f'{lang}.json').read_text(encoding='utf-8'))['questions']
    ans = {}
    for i, q in enumerate(qs):
        ans[q['id']] = next(o['id'] for o in q['options'] if o['id'] != q['correct']) if i < wrong else q['correct']
    return {'lang': lang, 'answers': ans}


class AdminTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        shutil.rmtree(TMP, ignore_errors=True)
        TMP.mkdir()
        cfg = app.Config({'ACADEMY_PORT': '0', 'ACADEMY_DB': str(TMP / 'a.sqlite3'), 'ACADEMY_TEST_MODE': '1',
                          'ACADEMY_ADMIN_PASSWORD': 'x', 'ACADEMY_MAX_MATERIAL_MB': '1'})
        cls.server = app.make_server(cfg)
        cls.cfg = cfg
        cls.base = f'http://127.0.0.1:{cls.server.server_address[1]}'
        cfg.public_url = cls.base
        cls.media = cfg.media_dir
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()
        # A (owner) -> B -> C, A -> D
        cls.admin = Client(cls.base)
        cls.admin.login('owner', True)
        st, d = cls.admin.api('owner-profile', dict(profile(1, lastName='Kök', instagram='@a'), sponsorCode='',
                                                    submissionKey='o', issuerKey=cls.admin.issuer))
        assert st == 200, d
        cls.ids = {}
        cls.b = cls.reg(cls.admin, 2, 'Budaq')
        cls.c = cls.reg(cls.b, 3, 'Yarpaq', bearer=cls.b.issuer)
        cls.d = cls.reg(cls.admin, 4, 'İkinci')
        rows = cls.admin.api('registrations?view=list')[1]['rows']
        cls.ids = {r['lastName']: r['id'] for r in rows}

    @classmethod
    def reg(cls, inviter, n, last, bearer=None):
        token = inviter.api('invitations', {'purpose': 'registration', 'requestKey': f'k{n}'}, bearer=bearer)[1]['token']
        c = Client(cls.base)
        st, d = c.api('register', dict(profile(n, lastName=last, tiktok='@t', email=f'{last.lower()}@mail.az'),
                                       sponsorCode=token, submissionKey=f'r{n}', issuerKey=c.issuer))
        assert st == 200, d
        return c

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        shutil.rmtree(TMP, ignore_errors=True)

    def upload(self, client, key, kind, name, data, headers=None, publish=True):
        """Upload as the admin does; the upload waits as a draft, so by default it is published right away."""
        h = {'X-File-Name': quote(name)}
        h.update(headers or {})
        st, d = client.call(f'/api/admin/lessons/{key}/{kind}', raw=data, ctype='application/octet-stream', headers=h)
        if publish and st == 200:
            return client.call('/api/admin/drafts/publish-all', body={})
        return st, d

    def link(self, client, key, body):
        st, d = client.call(f'/api/admin/lessons/{key}', body=body)
        if st == 200 and body.get('videoUrl'):
            return client.call('/api/admin/drafts/publish-all', body={})
        return st, d

    # ------------------------------------------------------------------
    def test_01_access(self):
        guest = Client(self.base)
        self.assertEqual(guest.call('/admin')[0], 303)
        self.assertEqual(guest.call('/api/admin/stats')[0], 401)
        user = Client(self.base)
        user.login('someone', False)
        self.assertEqual(user.call('/admin')[0], 303)
        self.assertEqual(user.call('/api/admin/members')[0], 403)
        st, page = self.admin.call('/admin')
        self.assertEqual(st, 200)
        self.assertIn('Dəvət ağacı', page)

    def test_02_email_required_on_registration(self):
        token = self.admin.api('invitations', {'purpose': 'registration', 'requestKey': 'em'})[1]['token']
        for bad in ('', 'not-an-email', 'a@b'):
            c = Client(self.base)
            body = dict(profile(50, tiktok='@x', email=bad), sponsorCode=token, submissionKey='e' + bad, issuerKey=c.issuer)
            self.assertEqual(c.api('register', body), (400, {'error': 'badForm'}), bad)

    def test_03_members_list_shows_requested_fields(self):
        st, data = self.admin.call('/api/admin/members?' + urlencode({'q': 'budaq@mail.az'}))
        self.assertEqual(st, 200)
        self.assertEqual(data['total'], 1)
        b = data['rows'][0]
        for key in ('firstName', 'lastName', 'phone', 'email', 'instagram', 'tiktok', 'facebook', 'whatsapp', 'telegram'):
            self.assertIn(key, b)
        self.assertEqual(b['email'], 'budaq@mail.az')
        self.assertEqual(b['sponsor']['name'].split()[0], 'Kök')     # who invited: name + surname
        self.assertEqual((b['level'], b['childCount'], b['descendants']), (2, 1, 1))
        by_phone = self.admin.call('/api/admin/members?q=0000003')[1]
        self.assertEqual([r['lastName'] for r in by_phone['rows']], ['Yarpaq'])

    def test_04_tree_and_member_detail(self):
        nodes = {n['lastName']: n for n in self.admin.call('/api/admin/tree')[1]['nodes']}
        self.assertIsNone(nodes['Kök']['parent'])
        self.assertEqual(nodes['Budaq']['parent'], nodes['Kök']['id'])
        self.assertEqual(nodes['Yarpaq']['parent'], nodes['Budaq']['id'])
        self.assertEqual(nodes['Yarpaq']['level'], 3)
        self.assertEqual(nodes['Kök']['descendants'], 3)
        self.assertEqual(nodes['Yarpaq']['sponsor']['name'].split()[0], 'Budaq')
        detail = self.admin.call(f"/api/admin/members/{nodes['Yarpaq']['id']}")[1]
        self.assertEqual([p['name'].split()[0] for p in detail['path']], ['Kök', 'Budaq', 'Yarpaq'])
        a = self.admin.call(f"/api/admin/members/{nodes['Kök']['id']}")[1]
        self.assertEqual([c['name'].split()[0] for c in a['children']], ['Budaq', 'İkinci'])
        self.assertEqual(self.admin.call('/api/admin/members/99999')[0], 404)

    def test_05_edit_and_note(self):
        mid = self.ids['İkinci']
        st, d = self.admin.call(f'/api/admin/members/{mid}', body={'email': 'yeni@mail.az', 'note': 'Zəng etmək lazımdır'})
        self.assertEqual(st, 200, d)
        self.assertEqual((d['email'], d['note']), ('yeni@mail.az', 'Zəng etmək lazımdır'))
        self.assertEqual(d['audit'][0]['action'], 'edit')
        self.assertEqual(self.admin.call(f'/api/admin/members/{mid}', body={'phone': '12'})[1], {'error': 'badPhone'})
        self.assertEqual(self.admin.call(f'/api/admin/members/{mid}', body={'email': 'bad'})[1], {'error': 'badForm'})
        self.assertEqual(self.admin.call(f'/api/admin/members/{mid}', body={'whatsapp': '', 'telegram': ''})[1],
                         {'error': 'badForm'})

    def test_06_block_stops_inviting_and_open_links(self):
        bid = self.ids['Budaq']
        open_token = self.b.api('invitations', {'purpose': 'registration', 'requestKey': 'before-block'}, bearer=self.b.issuer)[1]['token']
        self.assertEqual(self.admin.call(f'/api/admin/members/{bid}', body={'status': 'blocked'})[1]['status'], 'blocked')
        self.assertEqual(self.b.api('invitations', {'purpose': 'registration', 'requestKey': 'after-block'}, bearer=self.b.issuer)[0], 403)
        self.assertEqual(Client(self.base).api('sponsor?ref=' + open_token), (404, {'error': 'invalidReferral'}))
        self.assertEqual(self.admin.call(f'/api/admin/members/{bid}', body={'status': 'active'})[1]['status'], 'active')
        self.assertEqual(Client(self.base).api('sponsor?ref=' + open_token)[0], 200)
        owner_id = self.ids['Kök']
        self.assertEqual(self.admin.call(f'/api/admin/members/{owner_id}', body={'status': 'blocked'})[0], 409)

    def test_07_revoke_invitation(self):
        token = self.admin.call('/api/admin/invite', body={'requestKey': 'adm-1'})[1]['token']
        invs = self.admin.call('/api/admin/invitations?state=open')[1]['rows']
        inv = next(i for i in invs if i['token'] == token)
        self.assertEqual(inv['inviter']['name'].split()[0], 'Kök')
        self.assertEqual(self.admin.call(f"/api/admin/invitations/{inv['id']}/revoke", body={})[0], 200)
        self.assertEqual(Client(self.base).api('sponsor?ref=' + token), (404, {'error': 'invalidReferral'}))
        self.assertTrue(inv['permanent'])
        # after a revoke the owner gets a new permanent link, and it stays the same from then on
        t2 = self.admin.call('/api/admin/invite', body={'requestKey': 'adm-2'})[1]['token']
        self.assertNotEqual(t2, token)
        self.assertEqual(self.admin.call('/api/admin/invite', body={'requestKey': 'adm-3'})[1]['token'], t2)
        self.assertEqual(Client(self.base).api('sponsor?ref=' + t2)[0], 200)
        used = self.admin.call('/api/admin/invitations?state=used')[1]['rows']
        self.assertTrue(used and all(u['usedBy'] or u['joined'] for u in used))
        for u in used:
            if not u['permanent']:                   # an old one-time link that was used cannot be revoked
                self.assertEqual(self.admin.call(f"/api/admin/invitations/{u['id']}/revoke", body={})[0], 409)

    def test_08_lessons_video_and_materials(self):
        self.assertEqual(self.admin.call('/api/admin/lessons/m4', body={'videoUrl': 'javascript:alert(1)'})[1], {'error': 'badForm'})
        self.assertEqual(self.admin.call('/api/admin/lessons/p1', body={'videoUrl': 'https://x.az/v'})[1], {'error': 'badForm'})
        st, d = self.link(self.admin, 'm2', {'videoUrl': 'https://video.example/m2'})
        self.assertEqual(d['lessons']['m2']['videoUrl'], 'https://video.example/m2')
        video = bytes(range(256)) * 40
        st, d = self.upload(self.admin, 'm4', 'video', 'Modul 4 dərs.mp4', video)
        self.assertEqual(st, 200, d)
        url = d['lessons']['m4']['videoFileUrl']
        public = Client(self.base).api('lessons')[1]['lessons']
        self.assertEqual(public['m4']['video'], url)
        self.assertEqual(public['m2']['video'], 'https://video.example/m2')
        # Range request, as video players do
        import urllib.request
        req = urllib.request.Request(self.base + url, headers={'Range': 'bytes=100-199'})
        with urllib.request.urlopen(req) as res:
            self.assertEqual(res.status, 206)
            self.assertEqual(res.read(), video[100:200])
            self.assertEqual(res.headers['Content-Type'], 'video/mp4')
        # materials
        st, d = self.upload(self.admin, 'm4', 'materials', 'Təqdimat.pdf', b'%PDF-1.4 test')
        self.assertEqual(st, 200, d)
        mat = d['lessons']['m4']['materials'][0]
        self.assertEqual(mat['name'], 'Təqdimat.pdf')
        self.assertEqual(Client(self.base).call(mat['url'])[0], 200)
        self.assertEqual(self.upload(self.admin, 'm4', 'materials', 'page.html', b'<script>')[0], 415)
        import urllib.error
        try:
            status = self.upload(self.admin, 'm4', 'materials', 'big.pdf', b'0' * (1024 * 1024 + 10))[0]
        except urllib.error.URLError:
            status = 413   # server answered 413 and closed before the body was sent
        self.assertEqual(status, 413)
        self.assertFalse([p for p in self.media.iterdir() if p.name.startswith('.part-')])
        self.assertEqual(self.admin.call('/api/admin/lessons')[1]['limits']['material'], 1024 * 1024)
        self.assertEqual(self.upload(self.admin, 'm4', 'materials', 'x.pdf', b'1', {'Origin': 'https://evil.example'})[0], 403)
        user = Client(self.base)
        user.login('someone', False)
        self.assertEqual(self.upload(user, 'm4', 'materials', 'x.pdf', b'1')[0], 403)
        # replace video -> old file removed; delete material -> file gone
        old = self.media / url.rsplit('/', 1)[1]
        st, d = self.upload(self.admin, 'm4', 'video', 'yeni.webm', b'webm-bytes')
        self.assertFalse(old.exists())
        st, d = self.admin.call(f"/api/admin/materials/{mat['id']}/delete", body={})
        self.assertEqual(d['lessons']['m4']['materials'], [])
        self.assertEqual(Client(self.base).call(mat['url'])[0], 404)
        self.assertEqual(Client(self.base).call('/media/' + '0' * 32 + '.mp4')[0], 404)
        self.assertEqual(Client(self.base).call('/media/../a.sqlite3')[0], 404)

    def test_08b_lesson_cover(self):
        png = b'\x89PNG\r\n\x1a\n' + b'0' * 64
        st, d = self.upload(self.admin, 'm7', 'cover', 'Модуль 07.png', png)
        self.assertEqual(st, 200, d)
        url = d['lessons']['m7']['coverUrl']
        self.assertTrue(url.startswith('/media/'))
        public = Client(self.base).api('lessons')[1]['lessons']
        self.assertEqual(public['m7']['cover'], url)
        import urllib.request
        with urllib.request.urlopen(self.base + url) as res:
            self.assertEqual(res.headers['Content-Type'], 'image/png')
            self.assertEqual(res.read(), png)
        self.assertEqual(self.upload(self.admin, 'm7', 'cover', 'x.pdf', b'%PDF')[0], 415)
        self.assertEqual(self.upload(self.admin, 'nope', 'cover', 'x.png', png)[0], 404)
        user = Client(self.base)
        user.login('someone', False)
        self.assertEqual(self.upload(user, 'm7', 'cover', 'x.png', png)[0], 403)
        # replace -> old file removed; delete -> gone from the public list
        old = self.media / url.rsplit('/', 1)[1]
        st, d = self.upload(self.admin, 'm7', 'cover', 'yeni.jpg', b'\xff\xd8\xff' + b'1' * 20)
        self.assertFalse(old.exists())
        new = d['lessons']['m7']['coverUrl']
        st, d = self.admin.call('/api/admin/lessons/m7/cover-delete', body={})
        self.assertIsNone(d['lessons']['m7']['coverUrl'])
        self.assertNotIn('m7', Client(self.base).api('lessons')[1]['lessons'])
        self.assertEqual(Client(self.base).call(new)[0], 404)

    def test_08c_lesson_covers_per_language(self):
        """One cover per lesson and site language; the site picks its language, then English, then Russian."""
        png = b'\x89PNG\r\n\x1a\n' + b'0' * 64
        st, d = self.upload(self.admin, 'm8', 'cover', 'ru.png', png)
        ru = d['lessons']['m8']['covers']['ru']
        st, d = self.upload(self.admin, 'm8', 'cover', 'Модуль 08 UK.png', png + b'uk', headers={'X-Cover-Lang': 'uk'})
        self.assertEqual(st, 200, d)
        covers = d['lessons']['m8']['covers']
        self.assertEqual(set(covers), {'ru', 'uk'})
        self.assertNotEqual(covers['uk'], ru)
        public = Client(self.base).api('lessons')[1]['lessons']['m8']
        self.assertEqual(public['covers'], covers)
        self.assertEqual(public['cover'], ru)                         # older pages keep the Russian cover
        import urllib.request
        with urllib.request.urlopen(self.base + covers['uk']) as res:
            self.assertEqual(res.read(), png + b'uk')
        self.assertEqual(self.upload(self.admin, 'm8', 'cover', 'x.png', png, headers={'X-Cover-Lang': 'xx'})[0], 400)
        # replacing the UK cover removes its old file; deleting it keeps the Russian one
        old = self.media / covers['uk'].rsplit('/', 1)[1]
        st, d = self.upload(self.admin, 'm8', 'cover', 'uk2.png', png + b'2', headers={'X-Cover-Lang': 'uk'})
        self.assertFalse(old.exists())
        st, d = self.admin.call('/api/admin/lessons/m8/cover-delete', body={'lang': 'uk'})
        self.assertEqual(d['lessons']['m8']['covers'], {'ru': ru})
        self.assertEqual(self.admin.call('/api/admin/lessons/m8/cover-delete', body={'lang': 'zz'})[0], 400)
        self.admin.call('/api/admin/lessons/m8/cover-delete', body={})
        self.assertNotIn('m8', Client(self.base).api('lessons')[1]['lessons'])

    def test_09_stats_and_csv(self):
        s = self.admin.call('/api/admin/stats')[1]
        self.assertGreaterEqual(s['members'], 4)
        self.assertEqual(s['levels'], 3)
        self.assertEqual(len(s['perDay']), 30)
        self.assertEqual(s['topInviters'][0]['name'].split()[0], 'Kök')
        st, text = self.admin.call('/api/admin/members.csv')
        self.assertEqual(st, 200)
        self.assertTrue(text.startswith('﻿ID,Soyad'))
        self.assertIn('budaq@mail.az', text)

    def test_10_old_database_is_migrated(self):
        path = TMP / 'old.sqlite3'
        conn = sqlite3.connect(str(path))
        conn.executescript(store.SCHEMA)
        conn.execute("""INSERT INTO members (code, submission_key, last_name, first_name, middle_name, phone, phone_digits,
                        whatsapp, telegram, created_at) VALUES ('M1','s','A','B','C','1234567','1234567','1234567','@t','2026-01-01')""")
        conn.commit()
        conn.close()
        store.Store(path)
        conn = sqlite3.connect(str(path))
        cols = {r[1] for r in conn.execute('PRAGMA table_info(members)')}
        row = conn.execute('SELECT email, status FROM members').fetchone()
        conn.close()
        self.assertTrue({'email', 'status', 'admin_note', 'last_active_at'} <= cols)
        self.assertEqual(row, ('', 'active'))

    def test_20_virtual_sponsor(self):
        import io, zipfile
        W = 'xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"'
        def para(text, style=''):
            ppr = f'<w:pPr><w:pStyle w:val="{style}"/></w:pPr>' if style else ''
            return f'<w:p>{ppr}<w:r><w:t>{text}</w:t></w:r></w:p>'
        body = (para('Список контактов', 'Heading1')
                + para('Запишите всех знакомых: родственников, друзей, коллег и соседей. В список контактов попадают все, минимум сто человек.')
                + para('Баллы PV', 'Heading1')
                + para('PV — это баллы личного объёма. Для активности партнёру нужно набрать 50 PV в месяц.'))
        buf = io.BytesIO()
        with zipfile.ZipFile(buf, 'w') as z:
            z.writestr('word/document.xml', f'<w:document {W}><w:body>{body}</w:body></w:document>')
        def up(client, name, data):
            return client.call('/api/admin/kb/upload', raw=data, ctype='application/octet-stream', headers={'X-File-Name': quote(name)})
        st, d = up(self.admin, 'Лекция 1.docx', buf.getvalue())
        self.assertEqual(st, 200, d)
        self.assertEqual(d['chunks'], 2)
        self.assertEqual(up(self.admin, 'x.pdf', b'%PDF')[0], 415)
        user = Client(self.base); user.login('someone', False)
        self.assertEqual(up(user, 'a.txt', 'текст'.encode())[0], 403)
        st, d = self.admin.call('/api/admin/kb/text', body={'title': 'Продукция', 'text': 'Как принимать коктейль?\nКоктейль принимают утром вместо завтрака.'})
        self.assertEqual(st, 200, d)
        kb = self.admin.call('/api/admin/kb')[1]
        self.assertEqual([x['title'] for x in kb['docs']], ['Лекция 1', 'Продукция'])
        # a member asks with the device key
        st, a = self.b.api('sponsor-ask', {'question': 'Что такое список контактов?'}, bearer=self.b.issuer)
        self.assertEqual(st, 200, a)
        self.assertTrue(a['answered'])
        self.assertEqual(set(a), {'id', 'answered', 'question', 'answer'})       # no sources or related lectures for members
        self.assertEqual(set(a['answer']), {'text', 'lang'})
        a = self.b.api('sponsor-ask', {'question': 'сколько PV нужно для активности'}, bearer=self.b.issuer)[1]
        self.assertIn('50 PV', a['answer']['text'])
        a = self.b.api('sponsor-ask', {'question': 'Когда принимать коктейль'}, bearer=self.b.issuer)[1]
        self.assertIn('утром', a['answer']['text'])
        self.assertFalse(self.b.api('sponsor-ask', {'question': 'Какая погода в Баку?'}, bearer=self.b.issuer)[1]['answered'])
        self.assertEqual(Client(self.base).api('sponsor-ask', {'question': 'PV'})[0], 401)
        self.assertEqual(self.b.api('sponsor-ask', {'question': '  '}, bearer=self.b.issuer)[0], 400)
        # the admin sees every question; unanswered ones can be filtered
        rows = self.admin.call('/api/admin/sponsor-questions')[1]['rows']
        self.assertEqual(len(rows), 4)
        self.assertEqual(rows[0]['question'], 'Какая погода в Баку?')
        self.assertEqual(rows[1]['source'], 'Продукция')                   # the source is shown to the admin only
        self.assertEqual(rows[3]['source'], 'Лекция 1')
        self.assertIn('Budaq', rows[1]['who'])
        open_ = self.admin.call('/api/admin/sponsor-questions?unanswered=1')[1]['rows']
        self.assertEqual([r['question'] for r in open_], ['Какая погода в Баку?'])
        # the admin answers the unanswered question; the member receives the reply in the cabinet
        self.assertEqual(self.admin.call('/api/admin/sponsor-pending')[1]['pending'], 1)
        # the admin may close a question without a reply: the badge goes out; it can be opened again
        qd = f"/api/admin/sponsor-questions/{open_[0]['id']}/dismiss"
        self.assertEqual(user.call(qd, body={'on': True})[0], 403)
        self.assertEqual(self.admin.call(qd, body={'on': 'yes'})[0], 400)
        self.assertEqual(self.admin.call('/api/admin/sponsor-questions/999999/dismiss', body={'on': True})[0], 404)
        self.assertEqual(self.admin.call(qd, body={'on': True})[0], 200)
        self.assertEqual(self.admin.call('/api/admin/sponsor-pending')[1]['pending'], 0)
        self.assertTrue(self.admin.call('/api/admin/sponsor-questions?unanswered=1')[1]['rows'][0]['dismissed'])
        self.assertEqual(self.b.api('sponsor-replies', bearer=self.b.issuer)[1]['rows'], [])
        self.assertEqual(self.admin.call(qd, body={'on': False})[0], 200)
        self.assertEqual(self.admin.call('/api/admin/sponsor-pending')[1]['pending'], 1)
        self.assertEqual(user.call(f"/api/admin/sponsor-questions/{open_[0]['id']}/reply", body={'text': 'x'})[0], 403)
        self.assertEqual(self.admin.call(f"/api/admin/sponsor-questions/{open_[0]['id']}/reply", body={'text': ' '})[0], 400)
        st, d = self.admin.call(f"/api/admin/sponsor-questions/{open_[0]['id']}/reply", body={'text': 'Ответим лично.'})
        self.assertEqual(st, 200, d)
        self.assertEqual(self.admin.call('/api/admin/sponsor-pending')[1]['pending'], 0)
        rep = self.b.api('sponsor-replies', bearer=self.b.issuer)[1]['rows']
        self.assertEqual([(r['question'], r['reply']) for r in rep], [('Какая погода в Баку?', 'Ответим лично.')])
        self.assertEqual(self.d.api('sponsor-replies', bearer=self.d.issuer)[1]['rows'], [])
        self.assertEqual(Client(self.base).api('sponsor-replies')[0], 401)
        # re-upload replaces, delete removes from answers
        doc_id = kb['docs'][0]['id']
        st, d = up(self.admin, 'Лекция 1.docx', buf.getvalue())
        self.assertTrue(d['replaced'])
        self.assertEqual(d['id'], doc_id)
        self.assertEqual(len(self.admin.call(f'/api/admin/kb/{doc_id}')[1]['chunks']), 2)
        self.admin.call(f'/api/admin/kb/{doc_id}/delete', body={})
        self.assertFalse(self.b.api('sponsor-ask', {'question': 'список контактов'}, bearer=self.b.issuer)[1]['answered'])

    def test_21_virtual_sponsor_multilingual_jsonl(self):
        import json
        rows = [
            {'document_id': 'ru-m5', 'language': 'ru', 'section': 'Бинарный бонус', 'fragment': 1, 'search_terms': ['PV'],
             'citation': 'Модуль 5. План · фрагмент 1', 'text': 'Руководитель\nЛимит бинарного бонуса — двадцать тысяч долларов в неделю. Это флеш-аут.'},
            {'document_id': 'az-m5', 'language': 'az', 'section': 'Binar bonus', 'fragment': 1, 'search_terms': [],
             'citation': 'Modul 5. Plan · hissə 1', 'text': 'Binar bonusun ödənişinə həftəlik iyirmi min dollar hədd qoyulub.'},
            {'document_id': 'en-m5', 'language': 'en', 'section': 'PV and CV', 'fragment': 1, 'search_terms': [],
             'citation': 'Module 5. Plan · excerpt 1', 'text': 'P V means qualification points. C V is commissionable volume.'},
        ]
        data = '\n'.join(json.dumps(r, ensure_ascii=False) for r in rows).encode()
        st, d = self.admin.call('/api/admin/kb/upload', raw=data, ctype='application/octet-stream',
                                headers={'X-File-Name': quote('academy.jsonl')})
        self.assertEqual(st, 200, d)
        self.assertEqual((d['docs'], d['chunks']), (3, 3))
        ask = lambda q, lang: self.b.api('sponsor-ask', {'question': q, 'lang': lang}, bearer=self.b.issuer)[1]
        a = ask('Какой лимит бинарного бонуса?', 'ru')
        self.assertTrue(a['answered'])
        self.assertEqual(a['answer']['lang'], 'ru')
        self.assertIn('двадцать тысяч', a['answer']['text'])
        self.assertNotIn('Руководитель', a['answer']['text'])           # bare speaker label dropped
        self.assertEqual(ask('Binar bonusun həftəlik limiti nədir?', 'ru')['answer']['lang'], 'az')
        self.assertEqual(ask('What is pi vi?', 'en')['answer']['lang'], 'en')  # PV spelled out
        self.assertFalse(ask('Сколько стоит доставка в Германию?', 'ru')['answered'])
        langs = {x['lang'] for x in self.admin.call('/api/admin/kb')[1]['docs']}
        self.assertTrue({'ru', 'az', 'en'} <= langs)
        st, d = self.admin.call('/api/admin/kb/upload', raw=data, ctype='application/octet-stream',
                                headers={'X-File-Name': quote('academy.jsonl')})
        self.assertTrue(d['replaced'])

    def test_22_notifications(self):
        A, ids = self.admin, self.ids
        for name in ('Budaq', 'Yarpaq', 'İkinci'):
            A.call(f'/api/admin/members/{ids[name]}', body={'status': 'active'})
        mine = lambda c, b=None: c.api('notices', bearer=b)[1]
        # only admins send; a member cannot
        self.assertIn(self.b.call('/api/admin/notices', body={'audience': 'all', 'text': 'x'})[0], (401, 403))
        self.assertEqual(A.call('/api/admin/notices', body={'audience': 'all', 'text': ''})[0], 400)
        self.assertEqual(A.call('/api/admin/notices', body={'audience': 'selected', 'text': 'x', 'ids': []})[0], 400)
        # search by name, by phone digits and by the sponsor's name
        rec = lambda q: [r['id'] for r in A.call('/api/admin/notices/recipients?' + urlencode({'q': q}))[1]['rows']]
        self.assertIn(ids['Yarpaq'], rec('yarpaq'))
        self.assertIn(ids['Yarpaq'], rec('budaq'))            # Yarpaq's sponsor is Budaq
        # a picture
        png = b'\x89PNG\r\n\x1a\n' + b'0' * 64
        st, img = A.call('/api/admin/notices/image', raw=png, ctype='application/octet-stream', headers={'X-File-Name': quote('şəkil.png')})
        self.assertEqual(st, 200, img)
        def status(url):
            import urllib.error
            import urllib.request
            try:
                with urllib.request.urlopen(self.base + url) as res:
                    return res.status
            except urllib.error.HTTPError as err:
                return err.code
        self.assertEqual(status(img['url']), 200)
        self.assertEqual(A.call('/api/admin/notices/image', raw=b'x', ctype='application/octet-stream', headers={'X-File-Name': 'a.exe'})[0], 415)
        # to everybody
        st, d = A.call('/api/admin/notices', body={'audience': 'all', 'title': 'Salam', 'text': 'Hamıya', 'image': img['image']})
        self.assertEqual(st, 200, d)
        self.assertEqual(d['recipients'], 4)
        all_id = d['id']
        # to Budaq's team only (Budaq + Yarpaq) and to İkinci by id
        st, d = A.call('/api/admin/notices', body={'audience': 'selected', 'text': 'Komanda', 'teams': [ids['Budaq']], 'ids': [ids['İkinci']]})
        self.assertEqual(d['recipients'], 3)
        team_id = d['id']
        got = mine(self.c, self.c.issuer)
        self.assertEqual([r['id'] for r in got['rows']], [team_id, all_id])
        self.assertEqual(got['fresh'], 2)
        self.assertTrue(got['rows'][1]['image'].startswith('/media/'))
        self.assertEqual([r['id'] for r in mine(A)['rows']], [all_id])          # the owner is not in Budaq's team
        # shown once: after the mark it stays in the list but is no longer new
        self.assertEqual(self.c.api('notices-shown', {'ids': [team_id]}, bearer=self.c.issuer)[0], 200)
        got = mine(self.c, self.c.issuer)
        self.assertEqual((got['fresh'], len(got['rows'])), (1, 2))
        self.assertTrue(got['rows'][0]['shown'])
        # one member cannot mark another member's notice
        self.c.api('notices-shown', {'ids': [all_id]}, bearer=self.c.issuer)
        self.assertEqual(mine(self.d, self.d.issuer)['fresh'], 2)
        self.assertEqual(Client(self.base).api('notices')[0], 401)
        # the admin sees how many have seen it, and can delete it
        sent = A.call('/api/admin/notices')[1]['rows']
        self.assertEqual({r['id']: (r['seen'], r['total']) for r in sent}, {all_id: (1, 4), team_id: (1, 3)})
        self.assertEqual(A.call(f'/api/admin/notices/{all_id}/delete', body={})[0], 200)
        self.assertEqual([r['id'] for r in mine(self.c, self.c.issuer)['rows']], [team_id])
        self.assertEqual(status(img['url']), 404)


    def test_23_birthday(self):
        from datetime import date
        A, ids = self.admin, self.ids
        today = date.today()
        # registration: date of birth and country are required, WhatsApp or Telegram (one of them)
        token = A.api('invitations', {'purpose': 'registration', 'requestKey': 'bd1'})[1]['token']
        c = Client(self.base)
        base = dict(profile(41, lastName='Doğum', tiktok=''), sponsorCode=token, submissionKey='bd1', issuerKey=c.issuer)
        for bad in ({'birthDate': ''}, {'birthDate': '1990-02-31'}, {'country': ''}, {'country': 'Azerbaijan'},
                    {'whatsapp': '', 'telegram': ''}):
            self.assertEqual(c.api('register', dict(base, **bad))[1], {'error': 'badForm'}, bad)
        st, d = c.api('register', dict(base, whatsapp='', instagram='', facebook='', city='Bakı'))
        self.assertEqual(st, 200, d)
        self.assertEqual((d['member']['country'], d['member']['city']), ('AZ', 'Bakı'))
        # Budaq (sponsor: the owner) has a birthday today, country Ukraine
        bd = f'1990-{today.month:02d}-{today.day:02d}'
        st, d = A.call(f'/api/admin/members/{ids["Budaq"]}', body={'birthDate': bd, 'country': 'ua'})
        self.assertEqual(st, 200, d)
        q = f'birthday?today={today.isoformat()}'
        got = self.b.api(q, bearer=self.b.issuer)[1]
        self.assertEqual((got['show'], got['lang'], got['image'], got['siteLang']), (True, 'uk', '/img/birthday/uk.jpg', 'uk'))
        # the sponsor sees the partner's name and contacts
        mine = A.api(q)[1]
        self.assertEqual([p['lastName'] for p in mine['partners']], ['Budaq'])
        self.assertTrue(mine['partners'][0]['phone'])
        self.assertEqual(self.d.api(q, bearer=self.d.issuer)[1]['partners'], [])     # not İkinci's partner
        # closing: the card stays closed this year; the reminder too
        self.assertEqual(self.b.api('birthday-seen', {'day': got['day']}, bearer=self.b.issuer)[0], 200)
        self.assertFalse(self.b.api(q, bearer=self.b.issuer)[1]['show'])
        self.assertEqual(self.d.api('birthday-seen', {'day': got['day'], 'partner': ids['Budaq']}, bearer=self.d.issuer)[0], 400)
        self.assertEqual(A.api('birthday-seen', {'day': got['day'], 'partner': ids['Budaq']})[0], 200)
        self.assertEqual(A.api(q)[1]['partners'], [])
        # a country without its own language: English
        A.call(f'/api/admin/members/{ids["Budaq"]}', body={'country': 'DE'})
        self.assertEqual(self.b.api(q, bearer=self.b.issuer)[1]['siteLang'], 'en')


    def test_24_billing(self):
        import hashlib
        import hmac
        A, ids = self.admin, self.ids
        bill = self.server.RequestHandlerClass.billing
        mine = lambda c, b=None: c.api('billing', bearer=b)[1]
        # off by default: everybody uses the site free
        st = mine(self.b, self.b.issuer)
        self.assertEqual((st['enabled'], st['state'], st['needsPayment']), (False, 'free', False))
        self.assertEqual(self.b.api('billing/checkout', {}, bearer=self.b.issuer), (409, {'error': 'billingOff'}))
        # only admins change settings; paid access needs a price
        self.assertIn(self.b.call('/api/admin/billing', body={'enabled': True})[0], (401, 403))
        self.assertEqual(A.call('/api/admin/billing', body={'enabled': True, 'price': '0'})[1], {'error': 'badPrice'})
        self.assertEqual(A.call('/api/admin/billing', body={'currency': 'XXX'})[1], {'error': 'badForm'})
        st, d = A.call('/api/admin/billing', body={'enabled': True, 'price': '9.9', 'currency': 'AZN', 'graceDays': 0})
        self.assertEqual((st, d['price'], d['currency']), (200, '9.90', 'AZN'))
        st = mine(self.b, self.b.issuer)
        self.assertEqual((st['state'], st['needsPayment'], st['providerReady']), ('unpaid', True, False))
        self.assertFalse(mine(A)['needsPayment'])                    # the owner's profile never pays
        self.assertEqual(self.b.api('billing/checkout', {}, bearer=self.b.issuer), (503, {'error': 'billingNotReady'}))
        # manual extension by the admin
        st, d = A.call(f'/api/admin/billing/{ids["Budaq"]}/extend', body={'months': 1})
        self.assertEqual(st, 200, d)
        self.assertEqual(mine(self.b, self.b.issuer)['state'], 'active')
        view = A.call('/api/admin/billing')[1]
        self.assertEqual({r['id']: r['state'] for r in view['rows']}[ids['Budaq']], 'active')
        # the built-in test provider: hosted page -> paid; the webhook must be signed
        bill.provider, bill.secret = 'test', 's3cret'
        try:
            st, d = self.c.api('billing/checkout', {}, bearer=self.c.issuer)
            self.assertEqual(st, 200, d)
            token = d['redirect'].rsplit('/', 1)[1]
            self.assertIn('9.90 AZN', self.c.call(d['redirect'])[1])
            st, _ = self.c.call(d['redirect'], raw=b'r=paid', ctype='application/x-www-form-urlencoded')
            self.assertEqual(st, 303)
            self.assertEqual(mine(self.c, self.c.issuer)['state'], 'active')
            self.assertEqual(len(mine(self.c, self.c.issuer)['payments']), 1)
            # a second confirmation does not add another month
            self.assertEqual(bill.confirm(token, True)['status'], 'paid')
            token2 = self.d.api('billing/checkout', {}, bearer=self.d.issuer)[1]['redirect'].rsplit('/', 1)[1]
            raw = json.dumps({'token': token2, 'status': 'paid', 'ref': 'x1'}).encode()
            self.assertEqual(self.d.call('/api/billing/webhook/test', raw=raw, headers={'X-Signature': 'bad'})[0], 403)
            sig = hmac.new(b's3cret', raw, hashlib.sha256).hexdigest()
            st, d = self.d.call('/api/billing/webhook/test', raw=raw, headers={'X-Signature': sig})
            self.assertEqual((st, d['status']), (200, 'paid'))
            self.assertEqual(mine(self.d, self.d.issuer)['state'], 'active')
        finally:
            bill.provider, bill.secret = '', ''
            A.call('/api/admin/billing', body={'enabled': False})
        self.assertEqual(mine(self.b, self.b.issuer)['state'], 'free')

    def test_25_profile(self):
        A, ids, b = self.admin, self.ids, self.b
        me = b.api('profile', bearer=b.issuer)[1]
        self.assertEqual((me['lastName'], me['sponsor'].split()[0]), ('Budaq', 'Kök'))
        self.assertEqual(set(me['locked']), {'sponsor', 'code', 'createdAt'})
        self.assertEqual(Client(self.base).api('profile')[0], 401)
        # changes reach the admin panel at once
        st, me2 = b.api('profile', {'email': 'yeni.budaq@mail.az', 'city': 'Gəncə', 'telegram': '@budaq_new'}, bearer=b.issuer)
        self.assertEqual(st, 200, me2)
        adm = A.call(f'/api/admin/members/{ids["Budaq"]}')[1]
        self.assertEqual((adm['email'], adm['city'], adm['telegram']), ('yeni.budaq@mail.az', 'Gəncə', '@budaq_new'))
        # the same rules as at registration
        other = A.call(f'/api/admin/members/{ids["Yarpaq"]}')[1]['phone']
        self.assertEqual(b.api('profile', {'phone': other}, bearer=b.issuer)[1], {'error': 'alreadyRegistered'})
        self.assertEqual(b.api('profile', {'birthDate': ''}, bearer=b.issuer)[1], {'error': 'badForm'})
        self.assertEqual(b.api('profile', {'whatsapp': '', 'telegram': ''}, bearer=b.issuer)[1], {'error': 'badForm'})
        self.assertEqual(b.api('profile', {'email': 'bad'}, bearer=b.issuer)[1], {'error': 'badForm'})
        # the sponsor, code and status cannot be changed from the profile
        st, me3 = b.api('profile', {'code': 'MHACK', 'sponsorId': 1, 'status': 'blocked', 'note': 'x'}, bearer=b.issuer)
        self.assertEqual((st, me3['code'], me3['sponsor']), (200, me['code'], me['sponsor']))
        self.assertEqual(A.call(f'/api/admin/members/{ids["Budaq"]}')[1]['status'], 'active')
        # the tree still has Yarpaq under Budaq
        self.assertEqual(A.call(f'/api/admin/members/{ids["Yarpaq"]}')[1]['sponsor']['id'], ids['Budaq'])
        # profile photo
        png = b'\x89PNG\r\n\x1a\n' + b'0' * 64
        self.assertEqual(b.call('/api/academy/profile/photo', raw=b'x', ctype='application/octet-stream',
                                bearer=b.issuer, headers={'X-File-Name': 'a.exe'})[0], 415)
        st, me4 = b.call('/api/academy/profile/photo', raw=png, ctype='application/octet-stream',
                         bearer=b.issuer, headers={'X-File-Name': 'me.png'})
        self.assertEqual(st, 200, me4)
        self.assertTrue(me4['photo'].startswith('/media/'))
        self.assertEqual(A.call(f'/api/admin/members/{ids["Budaq"]}')[1]['photo'], me4['photo'])
        import urllib.request
        with urllib.request.urlopen(self.base + me4['photo']) as res:
            self.assertEqual(res.status, 200)
        st, me5 = b.api('profile/photo/delete', {}, bearer=b.issuer)
        self.assertEqual((st, me5['photo']), (200, ''))

    def test_26_lessons_per_language(self):
        A = self.admin
        mp4 = b'\x00\x00\x00\x18ftypmp42' + b'0' * 64
        # a video and a material for Kazakh, a link for English; Russian stays as it was
        st, d = self.upload(A, 'm3', 'video', 'kk.mp4', mp4, {'X-Lesson-Lang': 'kk'})
        self.assertEqual(st, 200, d)
        self.assertEqual(d['lessons']['m3']['videos']['kk']['name'], 'kk.mp4')
        st, d = self.link(A, 'm3', {'videoUrl': 'https://example.com/en-m3', 'lang': 'en'})
        self.assertEqual(d['lessons']['m3']['videos']['en']['url'], 'https://example.com/en-m3')
        st, d = self.upload(A, 'm3', 'materials', 'kk.pdf', b'%PDF-1.4 kk', {'X-Lesson-Lang': 'kk'})
        self.assertEqual(st, 200, d)
        self.assertIn(('kk.pdf', 'kk'), [(m['name'], m['lang']) for m in d['lessons']['m3']['materials']])
        self.assertEqual(self.upload(A, 'm3', 'materials', 'x.pdf', b'%PDF', {'X-Lesson-Lang': 'xx'})[0], 400)
        # the site gets every language and picks its own
        pub = Client(self.base).api('lessons')[1]['lessons']['m3']
        self.assertTrue(pub['videos']['kk'].startswith('/media/'))
        self.assertEqual(pub['videos']['en'], 'https://example.com/en-m3')
        self.assertEqual([m['lang'] for m in pub['materials'] if m['name'] == 'kk.pdf'], ['kk'])
        # deleting the Kazakh video leaves the English link
        st, d = A.call('/api/admin/lessons/m3/video-delete', body={'lang': 'kk'})
        self.assertNotIn('kk', d['lessons']['m3']['videos'])
        self.assertIn('en', d['lessons']['m3']['videos'])
        A.call('/api/admin/lessons/m3', body={'videoUrl': '', 'lang': 'en'})

    def test_27_my_invitations(self):
        A, b, c = self.admin, self.b, self.c
        self.assertEqual(Client(self.base).api('invites')[0], 401)
        # Budaq sees only Yarpaq (registered through his link), with the data given at registration
        st, d = b.api('invites', bearer=b.issuer)
        self.assertEqual(st, 200, d)
        self.assertEqual([x['lastName'] for x in d['items']], ['Yarpaq'])
        y = d['items'][0]
        self.assertTrue(y['phone'] and y['email'] and y['createdAt'] and y['code'])
        self.assertNotIn('children', y)
        # the owner sees his own invitees, never the deeper levels of the tree
        names = [x['lastName'] for x in A.api('invites')[1]['items']]
        self.assertIn('Budaq', names)
        self.assertNotIn('Yarpaq', names)
        # Yarpaq invited nobody; he cannot touch Budaq's people
        self.assertEqual(c.api('invites', bearer=c.issuer)[1]['items'], [])
        self.assertEqual(c.api('invites/note', {'code': y['code'], 'note': 'x'}, bearer=c.issuer)[0], 404)
        # a private note
        st, d = b.api('invites/note', {'code': y['code'], 'note': '  Позвонить в пятницу  '}, bearer=b.issuer)
        self.assertEqual((st, d['items'][0]['note']), (200, 'Позвонить в пятницу'))
        self.assertEqual(b.api('invites/note', {'code': y['code'], 'note': 'x' * 2001}, bearer=b.issuer)[0], 400)
        # hiding removes him only from Budaq's list: the tree and the admin panel keep him
        st, d = b.api('invites/hide', {'code': y['code']}, bearer=b.issuer)
        self.assertEqual((st, d['hidden'], d['items'][0]['hidden']), (200, 1, True))
        self.assertEqual(A.call(f'/api/admin/members/{self.ids["Yarpaq"]}')[1]['sponsor']['id'], self.ids['Budaq'])
        st, d = b.api('invites/show', {'code': y['code']}, bearer=b.issuer)
        self.assertEqual((d['hidden'], d['items'][0]['hidden'], d['items'][0]['note']), (0, False, 'Позвонить в пятницу'))

    def test_28_block_cabinet(self):
        A, c = self.admin, self.c
        yid = self.ids['Yarpaq']
        self.assertEqual(c.api('member-status', bearer=c.issuer)[1], {'known': True, 'blocked': False})
        self.assertEqual(c.api('profile', bearer=c.issuer)[0], 200)
        # one button in the admin panel
        self.assertEqual(A.call(f'/api/admin/members/{yid}', body={'status': 'blocked'})[0], 200)
        self.assertEqual(c.api('member-status', bearer=c.issuer)[1], {'known': True, 'blocked': True})
        # nothing in the cabinet works with his data any more
        for path in ('profile', 'invites', 'billing'):
            self.assertEqual(c.api(path, bearer=c.issuer), (403, {'error': 'accountBlocked'}), path)
        self.assertEqual(c.api('invitations', {'purpose': 'registration', 'requestKey': 'blk'}, bearer=c.issuer),
                         (403, {'error': 'accountBlocked'}))
        # his tree position stays; unblocking gives the cabinet back
        self.assertEqual(A.call(f'/api/admin/members/{yid}')[1]['sponsor']['id'], self.ids['Budaq'])
        self.assertEqual(A.call(f'/api/admin/members/{yid}', body={'status': 'active'})[0], 200)
        self.assertEqual(c.api('profile', bearer=c.issuer)[0], 200)
        self.assertEqual(Client(self.base).api('member-status')[1], {'known': False, 'blocked': False})

    def test_29_email_password_sign_in(self):
        A, b = self.admin, self.b
        email = A.call(f'/api/admin/members/{self.ids["Budaq"]}')[1]['email']
        # registered with a password (test fixture): e-mail + password open the cabinet from a new device
        dev = Client(self.base)
        self.assertEqual(dev.api('login', {'email': email, 'password': 'wrong-pass'}), (401, {'error': 'badLogin'}))
        st, d = dev.api('login', {'email': email.upper(), 'password': 'Parol-0002x'})
        self.assertEqual(st, 200, d)
        key = d['issuerKey']
        self.assertEqual(dev.api('profile', bearer=key)[1]['email'], email)
        self.assertTrue(dev.api('profile', bearer=key)[1]['hasPassword'])
        # change the password in the profile: the current one is required
        self.assertEqual(dev.api('password', {'current': 'nope', 'password': 'Yeni-Parol-1'}, bearer=key), (403, {'error': 'badCurrentPassword'}))
        self.assertEqual(dev.api('password', {'current': 'Parol-0002x', 'password': 'short'}, bearer=key), (400, {'error': 'badPassword'}))
        self.assertEqual(dev.api('password', {'current': 'Parol-0002x', 'password': 'Yeni-Parol-1'}, bearer=key)[0], 200)
        self.assertEqual(Client(self.base).api('login', {'email': email, 'password': 'Parol-0002x'})[0], 401)
        self.assertEqual(Client(self.base).api('login', {'email': email, 'password': 'Yeni-Parol-1'})[0], 200)
        # signing out ends this device's cabinet
        self.assertEqual(dev.api('logout', {}, bearer=key)[0], 200)
        self.assertEqual(dev.api('profile', bearer=key)[0], 403)
        # the admin sets a new password for a member who forgot it
        self.assertEqual(A.call(f'/api/admin/members/{self.ids["Budaq"]}/password', body={'password': 'Admin-Verdi-9'})[0], 200)
        self.assertEqual(Client(self.base).api('login', {'email': email, 'password': 'Admin-Verdi-9'})[0], 200)
        # blocked member cannot sign in
        A.call(f'/api/admin/members/{self.ids["Budaq"]}', body={'status': 'blocked'})
        self.assertEqual(Client(self.base).api('login', {'email': email, 'password': 'Admin-Verdi-9'}), (403, {'error': 'accountBlocked'}))
        A.call(f'/api/admin/members/{self.ids["Budaq"]}', body={'status': 'active'})
        # one e-mail = one cabinet
        self.assertEqual(A.call(f'/api/admin/members/{self.ids["Yarpaq"]}', body={'email': email})[1], {'error': 'emailTaken'})
        # too many wrong attempts are stopped
        for _ in range(10):
            Client(self.base).api('login', {'email': 'nobody@example.com', 'password': 'x' * 9})
        self.assertEqual(Client(self.base).api('login', {'email': 'nobody@example.com', 'password': 'x' * 9}), (429, {'error': 'tooManyAttempts'}))

    def test_30_progress_certificate_and_sponsor_view(self):
        b, c = self.b, self.c
        st, d = c.api('progress', bearer=c.issuer)
        self.assertEqual((st, d['done'], d['certificate']), (200, {}, None))
        total = d['total']
        self.assertEqual(c.api('progress', {'key': 'nope'}, bearer=c.issuer)[0], 400)
        c.api('progress', {'key': 'p2', 'done': True}, bearer=c.issuer)
        # the sponsor (Budaq) sees Yarpaq's progress in «Мои приглашения»
        y = b.api('invites', bearer=b.issuer)[1]['items'][0]
        self.assertEqual((y['progress']['done'], y['progress']['doneKeys'], y['progress']['total']), (1, ['p2'], total))
        # the exam stays closed until every lesson is watched
        self.assertFalse(c.api('exam?lang=ru', bearer=c.issuer)[1]['available'])
        self.assertNotIn('questions', c.api('exam?lang=ru', bearer=c.issuer)[1])
        self.assertEqual(c.api('exam', exam_answers('ru'), bearer=c.issuer), (403, {'error': 'examLocked'}))
        # everything watched -> no certificate yet, the exam opens (questions without the key)
        import admin as admin_mod
        st, d = c.api('progress', {'keys': admin_mod.LESSON_KEYS, 'done': True}, bearer=c.issuer)
        self.assertEqual((d['newCertificate'], d['certificate']), (False, None))
        st, e = c.api('exam?lang=az', bearer=c.issuer)
        self.assertTrue(e['available']); self.assertEqual((len(e['questions']), e['passMark']), (30, 26))
        self.assertNotIn('correct', e['questions'][0]); self.assertNotIn('why', e['questions'][0])
        self.assertEqual(c.api('exam', {'lang': 'ru', 'answers': {}}, bearer=c.issuer), (400, {'error': 'examIncomplete'}))
        # 25 of 30 is not enough: only the score comes back, no key
        st, r = c.api('exam', exam_answers('az', wrong=5), bearer=c.issuer)
        self.assertEqual((st, r['score'], r['passed'], r['newCertificate']), (200, 25, False, False))
        self.assertNotIn('correct', r['questions'][0])
        # 26 passes (answers given in another language count the same) -> a numbered certificate and the review table
        st, d = c.api('exam', exam_answers('en', wrong=4), bearer=c.issuer)
        self.assertEqual((d['score'], d['passed']), (26, True))
        self.assertIn('correct', d['questions'][0]); self.assertTrue(d['questions'][0]['why'])
        wrong = [q for q in d['questions'] if q['mine'] != q['correct']]
        self.assertEqual(len(wrong), 4)
        d = dict(d['progress'], newCertificate=d['newCertificate'])
        self.assertEqual((d['exam']['passed'], d['exam']['attempts'], d['exam']['best']), (True, 2, 26))
        self.assertTrue(d['newCertificate'])
        self.assertRegex(d['certificate']['number'], r'^\d{4}-\d{5}$')
        self.assertIn('Yarpaq', d['certificate']['name'])
        # it stays even if a tick is removed later, and is not issued twice
        st, d2 = c.api('progress', {'key': 'm1', 'done': False}, bearer=c.issuer)
        self.assertEqual((d2['certificate']['number'], d2['newCertificate']), (d['certificate']['number'], False))
        self.assertEqual(b.api('invites', bearer=b.issuer)[1]['items'][0]['progress']['certificate']['number'], d['certificate']['number'])
        # admin charts
        ch = self.admin.call('/api/admin/charts')[1]
        self.assertEqual(len(ch['days']), 30)
        self.assertGreaterEqual(ch['learning']['certified'], 1)
        self.assertEqual(sum(ch['learning']['buckets']), ch['learning']['members'])

    def test_31_admin_changes_own_password(self):
        A = self.admin
        self.assertEqual(A.call('/api/admin/my-password', body={'current': 'bad', 'password': 'Admin-Yeni-2026'}),
                         (403, {'error': 'badCurrentPassword'}))
        self.assertEqual(A.call('/api/admin/my-password', body={'current': 'x', 'password': 'Admin-Yeni-2026'})[0], 200)
        import urllib.request, urllib.parse, http.cookiejar
        def signin(pw):
            jar = http.cookiejar.CookieJar()
            op = urllib.request.build_opener(urllib.request.HTTPCookieProcessor(jar))
            data = urllib.parse.urlencode({'login': 'owner', 'password': pw, 'return_to': '/admin'}).encode()
            try:
                op.open(urllib.request.Request(self.base + '/signin', data=data, headers={'Origin': self.base}))
            except urllib.error.HTTPError:
                pass
            return any(ck.name for ck in jar)
        self.assertFalse(signin('x'))
        self.assertTrue(signin('Admin-Yeni-2026'))

    def test_32_consent_required(self):
        token = self.admin.api('invitations', {'purpose': 'registration', 'requestKey': 'cs'})[1]['token']
        c = Client(self.base)
        body = dict(profile(60, email='consent@mail.az'), sponsorCode=token, submissionKey='c60', issuerKey=c.issuer)
        body.pop('consent')
        self.assertEqual(c.api('register', body), (400, {'error': 'consentRequired'}))
        body['consent'] = True
        body['consentLang'] = 'az'
        st, d = c.api('register', body)
        self.assertEqual(st, 200, d)
        rows = self.admin.api('registrations?view=list')[1]['rows']
        mid = next(r['id'] for r in rows if r['email'] == 'consent@mail.az')
        self.assertTrue(self.admin.call(f'/api/admin/members/{mid}')[1]['consentAt'])

    def test_33_honest_progress(self):
        A, d = self.admin, self.d
        # a member cannot tick lessons himself outside the test mode
        self.server.RequestHandlerClass.learning.test_mode = False
        try:
            self.assertEqual(d.api('progress', {'key': 'm1', 'done': True}, bearer=d.issuer)[0], 403)
        finally:
            self.server.RequestHandlerClass.learning.test_mode = True
        # watching: skipping to the end does not count; real playback of 90 % does
        self.assertEqual(d.api('progress/watch', {'key': 'p1', 'watched': 50, 'duration': 60}, bearer=d.issuer)[0], 400)  # a test step
        # the first viewing goes in order: modules 1..27, then the intro lessons
        self.assertEqual(d.api('progress/watch', {'key': 'm2', 'watched': 5, 'duration': 60}, bearer=d.issuer), (409, {'error': 'outOfOrder'}))
        self.assertEqual(d.api('progress/watch', {'key': 'p2', 'watched': 5, 'duration': 60}, bearer=d.issuer)[0], 409)
        st, r = d.api('progress/watch', {'key': 'm1', 'watched': 59, 'duration': 60}, bearer=d.issuer)
        self.assertEqual((st, 'm1' in r['done']), (200, False))       # too fast: the video started just now
        self.assertEqual(r['order'][:2] + r['order'][-4:], ['m1', 'm2', 'p2', 'p3', 'p5', 'p4'])
        conn = sqlite3.connect(TMP / 'a.sqlite3')
        conn.execute("UPDATE lesson_watch SET first_at = '2026-01-01T00:00:00.000Z' WHERE key = 'm1'")
        conn.commit(); conn.close()
        st, r = d.api('progress/watch', {'key': 'm1', 'watched': 40, 'duration': 60}, bearer=d.issuer)
        self.assertIn('m1', r['done'])        # enough real time has passed and the best playback (59 s) is kept
        self.assertEqual(d.api('progress/watch', {'key': 'm2', 'watched': 5, 'duration': 60}, bearer=d.issuer)[0], 200)  # next one
        # the course test taken by the member himself completes its step
        tok = d.api('test-links', {'testId': 1, 'requestKey': 'self1', 'self': True}, bearer=d.issuer)[1]['token']
        from quiz import TESTS
        n = len(TESTS[1]['scores'])
        self.assertEqual(Client(self.base).api('test-submit', {'token': tok, 'name': 'Özüm', 'phone': '+994500000000',
                                                               'consent': True, 'picks': [0] * n})[0], 200)
        self.assertNotIn('p1', d.api('progress', bearer=d.issuer)[1]['done'])   # tests are not part of the progress
        # a test sent to a candidate does not count for the sender
        tok = d.api('test-links', {'testId': 2, 'requestKey': 'cand2'}, bearer=d.issuer)[1]['token']
        n2 = len(TESTS[2]['scores'])
        Client(self.base).api('test-submit', {'token': tok, 'name': 'Namizəd', 'phone': '+994500000001', 'consent': True, 'picks': [0] * n2})
        self.assertNotIn('p-final', d.api('progress', bearer=d.issuer)[1]['done'])
        # the admin can count a step held in person
        st, r = A.call(f'/api/admin/members/{self.ids["İkinci"]}/progress', body={'key': 'p5'})
        self.assertIn('p5', r['done'])

    def test_34_new_registration_notifications(self):
        A = self.admin
        A.call('/api/admin/new-registrations/seen', body={})
        self.assertEqual(A.call('/api/admin/badge')[1]['newRegistrations'], 0)
        token = A.api('invitations', {'purpose': 'registration', 'requestKey': 'nr'})[1]['token']
        c = Client(self.base)
        st, rr = c.api('register', dict(profile(61, email='teze.qeydiyyat@mail.az', city='Sumqayıt'), sponsorCode=token, submissionKey='n61', issuerKey=c.issuer))
        self.assertEqual(st, 200, rr)
        self.assertEqual(A.call('/api/admin/badge')[1]['newRegistrations'], 1)
        d = A.call('/api/admin/new-registrations')[1]
        first = d['rows'][0]
        self.assertEqual((d['unseen'], first['email'], first['seen'], first['country'], first['city']), (1, 'teze.qeydiyyat@mail.az', False, 'AZ', 'Sumqayıt'))
        self.assertEqual(first['sponsor']['name'].split()[0], 'Kök')
        self.assertEqual(A.call('/api/admin/new-registrations/seen', body={})[1]['newRegistrations'], 0)
        # the sponsor's "new" badge on My invitations
        self.assertGreaterEqual(A.api('invites/badge')[1]['new'], 1)
        A.api('invites/seen', {})
        self.assertEqual(A.api('invites/badge')[1]['new'], 0)

    def test_35_delete_member(self):
        A = self.admin
        token = A.api('invitations', {'purpose': 'registration', 'requestKey': 'del'})[1]['token']
        c = Client(self.base)
        st, d = c.api('register', dict(profile(62, email='sehv@mail.az'), sponsorCode=token, submissionKey='d62', issuerKey=c.issuer))
        mid = next(n['id'] for n in A.call('/api/admin/tree')[1]['nodes'] if n['email'] == 'sehv@mail.az')
        self.assertEqual(A.call(f'/api/admin/members/{self.ids["Budaq"]}/delete', body={}), (409, {'error': 'hasTeam'}))
        self.assertEqual(A.call(f'/api/admin/members/{self.ids["Kök"]}/delete', body={}), (409, {'error': 'ownerProfile'}))
        self.assertEqual(A.call(f'/api/admin/members/{mid}/delete', body={})[0], 200)
        self.assertEqual(A.call(f'/api/admin/members/{mid}')[0], 404)
        self.assertEqual(c.api('profile', bearer=c.issuer)[0], 403)          # the old cabinet is gone
        # the same person can register again with the same phone and e-mail
        c2 = Client(self.base)
        st, d = c2.api('register', dict(profile(62, email='sehv@mail.az'), sponsorCode=token, submissionKey='d62b', issuerKey=c2.issuer))
        self.assertEqual(st, 200, d)

    def test_36_contacts_and_calendar_on_server(self):
        b = self.b
        self.assertEqual(b.api('store', bearer=b.issuer)[1], {'contacts': None, 'events': None})
        items = [{'id': 'c1', 'name': 'Əli', 'phone': '+994501112233', 'status': 'Новый', 'stars': [4, 4, 4, 4]}]
        self.assertEqual(b.api('store', {'name': 'contacts', 'items': items}, bearer=b.issuer)[0], 200)
        other_device = b.api('store', bearer=b.issuer)[1]
        self.assertEqual(other_device['contacts']['items'], items)
        self.assertEqual(self.c.api('store', bearer=self.c.issuer)[1]['contacts'], None)    # nobody else sees them
        self.assertEqual(b.api('store', {'name': 'secrets', 'items': []}, bearer=b.issuer)[0], 400)

    def test_37_technical_knowledge(self):
        A = self.admin
        mp4 = b'\x00\x00\x00\x18ftypmp42' + b'0' * 64
        st, d = self.upload(A, 't1', 'video', 'tech.mp4', mp4, {'X-Lesson-Lang': 'tr'})
        self.assertEqual(st, 200, d)
        self.assertEqual(d['lessons']['t1']['videos']['tr']['name'], 'tech.mp4')
        st, d = self.upload(A, 't6', 'materials', 'tex.pdf', b'%PDF-1.4 t', {'X-Lesson-Lang': 'ru'})
        self.assertEqual(st, 200, d)
        self.assertEqual(self.upload(A, 't7', 'materials', 'x.pdf', b'%PDF', {})[0], 404)
        pub = Client(self.base).api('lessons')[1]['lessons']
        self.assertTrue(pub['t1']['videos']['tr'].startswith('/media/'))
        # not part of the course: progress total stays 33 and watching a technical video is refused
        st, r = self.d.api('progress', bearer=self.d.issuer)
        self.assertEqual(r['total'], 31)
        self.assertEqual(self.d.api('progress/watch', {'key': 't1', 'watched': 60, 'duration': 60}, bearer=self.d.issuer)[0], 400)

    def test_38_referral_link_opens_after_the_course(self):
        A = self.admin
        import admin as admin_mod
        # the organiser's own cabinet (the test cabinet) always has its link
        self.assertTrue(A.api('progress')[1]['linkOpen'])
        # first generation (registered through the organiser's link): locked like everybody until the exam is passed
        b = self.reg(A, 69, 'Birinci')
        b.auto_graduate = False
        self.assertFalse(b.api('progress', bearer=b.issuer)[1]['linkOpen'])
        self.assertEqual(b.api('invitations', {'purpose': 'registration', 'requestKey': 'g1'}, bearer=b.issuer), (403, {'error': 'linkLocked'}))
        b.api('progress', {'keys': admin_mod.LESSON_KEYS, 'done': True}, bearer=b.issuer)
        self.assertTrue(b.api('exam', exam_answers('ru'), bearer=b.issuer)[1]['progress']['linkOpen'])
        # second generation: locked until the whole course is completed
        tok = b.api('invitations', {'purpose': 'registration', 'requestKey': 'g1b'}, bearer=b.issuer)[1]['token']
        g2 = Client(self.base)
        g2.auto_graduate = False
        st, d = g2.api('register', dict(profile(70, email='nesil2@mail.az'), sponsorCode=tok, submissionKey='g70', issuerKey=g2.issuer))
        self.assertEqual(st, 200, d)
        self.assertFalse(g2.api('progress', bearer=g2.issuer)[1]['linkOpen'])
        self.assertEqual(g2.api('invitations', {'purpose': 'registration', 'requestKey': 'g2'}, bearer=g2.issuer), (403, {'error': 'linkLocked'}))
        gid = next(n['id'] for n in A.call('/api/admin/tree')[1]['nodes'] if n['email'] == 'nesil2@mail.az')
        self.assertFalse(A.call(f'/api/admin/members/{gid}')[1]['linkOpen'])
        r = g2.api('progress', {'keys': admin_mod.LESSON_KEYS, 'done': True}, bearer=g2.issuer)[1]
        self.assertFalse(r['linkOpen'] or r['certificate'])          # all lessons watched, the exam not yet passed
        r = g2.api('exam', exam_answers('ru'), bearer=g2.issuer)[1]
        self.assertTrue(r['passed'] and r['progress']['linkOpen'] and r['progress']['certificate'])
        tok2 = g2.api('invitations', {'purpose': 'registration', 'requestKey': 'g2b'}, bearer=g2.issuer)[1]['token']
        self.assertEqual(Client(self.base).api('sponsor?ref=' + tok2)[0], 200)
        # third generation: locked again
        g3 = Client(self.base)
        g3.auto_graduate = False
        g3.api('register', dict(profile(71, email='nesil3@mail.az'), sponsorCode=tok2, submissionKey='g71', issuerKey=g3.issuer))
        self.assertEqual(g3.api('invitations', {'purpose': 'registration', 'requestKey': 'g3'}, bearer=g3.issuer), (403, {'error': 'linkLocked'}))

    def test_39_organiser_profile_from_the_admin_panel(self):
        A = self.admin
        self.assertEqual(A.call('/api/admin/owner')[1]['owner']['lastName'], 'Kök')
        # a second admin account without a profile creates it right in the admin panel
        second = Client(self.base); second.login('second-admin', True)
        self.assertEqual(second.call('/api/admin/owner')[1], {'owner': None})
        self.assertEqual(second.api('invitations', {'purpose': 'registration', 'requestKey': 'x'})[0], 403)
        data = {k: v for k, v in profile(90, lastName='Rəhbər', email='rehber@mail.az').items() if k not in ('password', 'consent')}
        st, d = second.call('/api/admin/owner', body=data)
        self.assertEqual((st, d['owner']['lastName']), (200, 'Rəhbər'))
        self.assertEqual(second.call('/api/admin/invite', body={'requestKey': 'r'})[0], 200)   # the referral link is ready
        self.assertEqual(second.call('/api/admin/owner', body=data)[1], {'error': 'accessUnavailable'})   # only one profile
        st, d = second.call('/api/admin/members/' + str(d['owner']['id']), body={'city': 'Gəncə'})
        self.assertEqual(second.call('/api/admin/owner')[1]['owner']['city'], 'Gəncə')


    def test_40_drafts_and_the_owners_test_cabinet(self):
        A = self.admin
        mp4 = b'\x00\x00\x00\x18ftypmp42' + b'5' * 64
        # an upload waits as a draft: the admin panel lists it, only the admin's own cabinet shows it
        st, d = self.upload(A, 'm5', 'video', 'draft.mp4', mp4, publish=False)
        self.assertEqual(st, 200, d)
        dr = d['lessons']['m5']['drafts']
        self.assertEqual([(x['kind'], x['lang'], x['name']) for x in dr], [('video', 'ru', 'draft.mp4')])
        self.assertNotIn('ru', d['lessons']['m5']['videos'])
        self.assertGreaterEqual(d['drafts'], 1)
        self.assertNotIn('m5', Client(self.base).api('lessons')[1]['lessons'])
        self.assertNotIn('m5', self.b.api('lessons', bearer=self.b.issuer)[1]['lessons'])
        mine = A.api('lessons')[1]['lessons']['m5']
        self.assertTrue(mine['draft'])
        self.assertEqual(mine['videos']['ru'], dr[0]['url'])
        self.assertEqual(Client(self.base).call(dr[0]['url'])[0], 200)
        # a link, a cover and a material are drafts too; a draft can be thrown away (its file goes)
        st, d = A.call('/api/admin/lessons/m6', body={'videoUrl': 'https://video.example/draft', 'lang': 'en'})
        self.assertEqual(d['lessons']['m6']['drafts'][0]['url'], 'https://video.example/draft')
        st, d = self.upload(A, 'm5', 'materials', 'draft.pdf', b'%PDF-1.4 d', publish=False)
        mat = next(x for x in d['lessons']['m5']['drafts'] if x['kind'] == 'material')
        st, d = A.call(f"/api/admin/drafts/{mat['id']}/delete", body={})
        self.assertEqual(st, 200, d)
        self.assertEqual(Client(self.base).call(mat['url'])[0], 404)
        # a second video draft replaces the first one
        st, d = self.upload(A, 'm5', 'video', 'draft2.mp4', mp4 + b'2', publish=False)
        self.assertEqual([x['name'] for x in d['lessons']['m5']['drafts']], ['draft2.mp4'])
        self.assertEqual(Client(self.base).call(dr[0]['url'])[0], 404)
        # publishing one draft, then all: everybody sees them
        vid = d['lessons']['m5']['drafts'][0]
        st, d = A.call(f"/api/admin/drafts/{vid['id']}/publish", body={})
        self.assertEqual(d['lessons']['m5']['drafts'], [])
        self.assertEqual(Client(self.base).api('lessons')[1]['lessons']['m5']['videos']['ru'], vid['url'])
        st, d = A.call('/api/admin/drafts/publish-all', body={})
        self.assertEqual(d['drafts'], 0)
        self.assertEqual(Client(self.base).api('lessons')[1]['lessons']['m6']['videos']['en'], 'https://video.example/draft')
        self.assertEqual(A.call('/api/admin/drafts/999999/publish', body={})[0], 404)
        self.assertEqual(self.b.call('/api/admin/drafts/publish-all', body={})[0], 401)
        # the organiser's own cabinet has no course restrictions; an ordinary member keeps them
        fresh = self.reg(A, 81, 'Yeniyev')
        self.assertTrue(A.api('progress')[1]['free'])
        self.assertFalse(fresh.api('progress', bearer=fresh.issuer)[1]['free'])
        self.assertEqual(A.api('progress/watch', {'key': 'm20', 'watched': 0, 'duration': 60})[0], 200)
        self.assertEqual(fresh.api('progress/watch', {'key': 'm20', 'watched': 0, 'duration': 60}, bearer=fresh.issuer),
                         (409, {'error': 'outOfOrder'}))
        ex = A.api('exam?lang=ru')[1]
        self.assertTrue(ex['available'])
        self.assertEqual(len(ex['questions']), 30)
        self.assertFalse(fresh.api('exam?lang=ru', bearer=fresh.issuer)[1]['available'])
        # the admin's browser gets the cookie that leads to the preview copy (only when one is configured)
        self.assertNotIn('ac_preview', {c.name for c in A.jar})
        self.cfg.preview_token = 'pv-test-token'
        try:
            self.assertEqual(A.call('/admin')[0], 200)
            self.assertEqual({c.name: c.value for c in A.jar}.get('ac_preview'), 'pv-test-token')
            self.assertEqual(self.b.call('/admin')[0], 303)
            self.assertNotIn('ac_preview', {c.name for c in self.b.jar})
        finally:
            self.cfg.preview_token = ''

    def test_41_exam_block_in_the_admin_panel(self):
        A = self.admin
        png = b'\x89PNG\r\n\x1a\n' + b'e' * 64
        # the exam has its own place among the lessons: a cover per language, no video
        self.assertIn('exam', A.call('/api/admin/lessons')[1]['lessons'])
        self.assertFalse(A.call('/api/admin/lessons')[1]['lessons']['exam']['hasVideo'])
        self.assertEqual(self.upload(A, 'exam', 'video', 'x.mp4', b'\x00\x00\x00\x18ftypmp42', publish=False)[0], 400)
        self.assertEqual(A.call('/api/admin/lessons/exam', body={'videoUrl': 'https://x.az/v'})[0], 400)
        st, d = self.upload(A, 'exam', 'cover', 'imtahan-kk.png', png, {'X-Cover-Lang': 'kk'}, publish=False)
        self.assertEqual(st, 200, d)
        self.assertEqual(d['lessons']['exam']['drafts'][0]['kind'], 'cover')
        self.assertNotIn('exam', Client(self.base).api('lessons')[1]['lessons'])        # a draft until published
        self.assertTrue(A.api('lessons')[1]['lessons']['exam']['draft'])
        A.call('/api/admin/drafts/publish-all', body={})
        pub = Client(self.base).api('lessons')[1]['lessons']['exam']
        self.assertEqual(list(pub['covers']), ['kk'])
        st, d = A.call('/api/admin/lessons/exam/cover-delete', body={'lang': 'kk'})
        self.assertEqual(d['lessons']['exam']['covers'], {})
        # the numbers and the questions of a language with the correct answers
        st, x = A.call('/api/admin/exam?lang=kk')
        self.assertEqual(st, 200, x)
        self.assertEqual((x['total'], x['passMark'], x['lang'], len(x['questions'])), (30, 26, 'kk', 30))
        self.assertTrue(all(any(o['id'] == q['correct'] for o in q['options']) for q in x['questions']))
        self.assertGreaterEqual(x['attempts'], x['people'])
        self.assertEqual(self.b.call('/api/admin/exam')[0], 401)


    def test_42_exam_results_in_the_admin_panel(self):
        A, c = self.admin, self.c
        A.call('/api/admin/exam-results/seen', body={})
        self.assertEqual(A.call('/api/admin/badge')[1]['newExams'], 0)
        # Yarpaq (level 3: organiser -> Budaq -> Yarpaq) watches everything and takes the exam with 2 wrong answers
        from learning import course_keys
        st, r = c.api('progress', {'keys': course_keys(), 'done': True}, bearer=c.issuer)
        self.assertEqual(st, 200, r)
        st, r = c.api('exam', exam_answers('az', wrong=2), bearer=c.issuer)
        self.assertEqual((st, r['score'], r['passed']), (200, 28, True), r)
        self.assertEqual(A.call('/api/admin/badge')[1]['newExams'], 1)
        st, d = A.call('/api/admin/exam-results')
        self.assertEqual(st, 200, d)
        row = d['rows'][0]
        self.assertEqual((row['score'], row['total'], row['passed'], row['lang'], row['seen']), (28, 30, True, 'az', False))
        self.assertEqual(row['member']['level'], 3)
        self.assertIn('Yarpaq', row['member']['name'])
        self.assertTrue(row['member']['phone'] and row['member']['email'])
        self.assertIn('Budaq', row['sponsor']['name'])
        self.assertEqual(row['sponsor']['level'], 2)
        self.assertTrue(row['sponsor']['phone'] and row['sponsor']['email'])
        # the answers question by question: two wrong ones show the correct option
        st, a = A.call(f"/api/admin/exam-results/{row['id']}")
        self.assertEqual(len(a['items']), 30)
        self.assertEqual(sum(1 for i in a['items'] if not i['ok']), 2)
        self.assertTrue(all(i['mine'] and i['correct'] for i in a['items']))
        self.assertEqual(A.call('/api/admin/exam-results/999999')[0], 404)
        # only passed / opening the tab marks them seen; members cannot read it
        self.assertTrue(all(x['passed'] for x in A.call('/api/admin/exam-results?passed=1')[1]['rows']))
        self.assertEqual(A.call('/api/admin/exam-results/seen', body={})[1]['newExams'], 0)
        self.assertEqual(A.call('/api/admin/badge')[1]['newExams'], 0)
        self.assertEqual(self.b.call('/api/admin/exam-results')[0], 401)
        # the certificate record carries first and last name for the "First Last" line
        cert = c.api('progress', bearer=c.issuer)[1]['certificate']
        self.assertEqual((cert['firstName'] != '', cert['lastName']), (True, 'Yarpaq'))


    def test_43_link_packs_of_five_one_time_links(self):
        A = self.admin
        import admin as admin_mod
        # the test cabinet keeps its one unlimited link
        self.assertTrue(A.api('link-pack')[1]['unlimited'])
        t1 = A.api('invitations', {'purpose': 'registration', 'requestKey': 'o1'})[1]
        self.assertTrue(t1['permanent'])
        # an ordinary member: 5 links, closed (no tokens) before the exam
        m = self.reg(A, 140, 'Paketov')
        m.auto_graduate = False
        d = m.api('link-pack', bearer=m.issuer)[1]
        self.assertEqual((len(d['links']), d['open'], d['allUsed']), (5, False, False))
        self.assertTrue(all(x['token'] is None for x in d['links']))
        self.assertEqual(m.api('link-pack/copied', {'slot': 1}, bearer=m.issuer)[0], 403)
        m.graduate(m.issuer)
        d = m.api('link-pack', bearer=m.issuer)[1]
        self.assertTrue(d['open'] and all(x['token'] for x in d['links']) and not any(x['copied'] for x in d['links']))
        self.assertEqual((d['profile']['lastName'], d['profile']['sponsorLastName']), ('Paketov', 'Kök'))
        # copying marks the link; it can be copied again
        d = m.api('link-pack/copied', {'slot': 1}, bearer=m.issuer)[1]
        self.assertEqual([x['copied'] for x in d['links']], [True, False, False, False, False])
        self.assertEqual(m.api('link-pack/copied', {'slot': 9}, bearer=m.issuer)[0], 400)
        # one person per link: the second registration with the same link is refused
        tok = d['links'][0]['token']
        c1 = Client(self.base)
        st, r = c1.api('register', dict(profile(141, lastName='Birinciyev', email='p91@mail.az'), sponsorCode=tok, submissionKey='p91', issuerKey=c1.issuer))
        self.assertEqual(st, 200, r)
        c2 = Client(self.base)
        st, r = c2.api('register', dict(profile(142, email='p92@mail.az'), sponsorCode=tok, submissionKey='p92', issuerKey=c2.issuer))
        self.assertEqual((st, r), (409, {'error': 'inviteUsed'}))
        d = m.api('link-pack', bearer=m.issuer)[1]
        self.assertTrue(d['links'][0]['used'] and d['links'][0]['token'] is None and 'Birinciyev' in d['links'][0]['usedBy'])
        # the request opens only when all five are used
        form = {'firstName': 'Ad90', 'lastName': 'Paketov', 'sponsorFirstName': 'Ad1', 'sponsorLastName': 'Kök',
                'phone': '+994 50 000 0090', 'whatsapp': '', 'telegram': '@paketov', 'rank': 'Bronze Star', 'partners': 4}
        self.assertEqual(m.api('link-pack/request', form, bearer=m.issuer), (409, {'error': 'packNotUsed'}))
        for i, x in enumerate(d['links'][1:], start=143):
            c = Client(self.base)
            st, r = c.api('register', dict(profile(i, email=f'p{i}@mail.az'), sponsorCode=x['token'], submissionKey=f'p{i}', issuerKey=c.issuer))
            self.assertEqual(st, 200, r)
        d = m.api('link-pack', bearer=m.issuer)[1]
        self.assertTrue(d['allUsed'])
        self.assertEqual(m.api('invitations', {'purpose': 'registration', 'requestKey': 'more'}, bearer=m.issuer), (409, {'error': 'packEmpty'}))
        self.assertEqual(m.api('link-pack/request', dict(form, telegram=''), bearer=m.issuer), (400, {'error': 'messengerRequired'}))
        self.assertEqual(m.api('link-pack/request', dict(form, rank='Boss'), bearer=m.issuer)[0], 400)
        self.assertEqual(m.api('link-pack/request', dict(form, partners=7), bearer=m.issuer)[0], 400)
        A.call('/api/admin/link-requests/seen', body={})
        d = m.api('link-pack/request', form, bearer=m.issuer)[1]
        self.assertTrue(d['pending'])
        self.assertEqual(m.api('link-pack/request', form, bearer=m.issuer), (409, {'error': 'requestPending'}))
        # the admin sees the request with the form, the level and the pack, and grants a new pack with one button
        self.assertEqual(A.call('/api/admin/badge')[1]['newLinkRequests'], 1)
        req = A.call('/api/admin/link-requests')[1]['rows'][0]
        self.assertEqual((req['status'], req['form']['rank'], req['form']['partners'], req['member']['level'], req['pack']['used']),
                         ('new', 'Bronze Star', 4, 2, 5))
        st, g = A.call(f"/api/admin/link-packs/{req['member']['id']}/grant", body={'requestId': req['id']})
        self.assertEqual(st, 200, g)
        d = m.api('link-pack', bearer=m.issuer)[1]
        self.assertEqual((d['used'], d['allUsed'], d['pending'], d['packsGranted']), (0, False, None, 1))
        self.assertTrue(all(x['token'] and not x['copied'] for x in d['links']))
        self.assertEqual(A.call('/api/admin/link-requests')[1]['rows'][0]['status'], 'granted')
        self.assertEqual(A.call('/api/admin/link-requests/seen', body={})[1]['newLinkRequests'], 0)
        # the people registered with the old links stay in the member's team
        kids = [n for n in A.call('/api/admin/tree')[1]['nodes'] if n.get('lastName') == 'Birinciyev']
        self.assertEqual(len(kids), 1)
        self.assertEqual(self.b.call('/api/admin/link-requests')[0], 401)
        owner_id = next(n['id'] for n in A.call('/api/admin/tree')[1]['nodes'] if n['lastName'] == 'Kök')
        self.assertEqual(A.call(f'/api/admin/link-packs/{owner_id}/grant', body={})[0], 409)

    def test_44_old_unlimited_member_links_stop_working(self):
        import sqlite3
        from linkpacks import LinkPacks
        m = self.reg(self.admin, 160, 'Kohneyev')
        mid = next(n['id'] for n in self.admin.call('/api/admin/tree')[1]['nodes'] if n['lastName'] == 'Kohneyev')
        db = self.cfg.db
        conn = sqlite3.connect(db)
        conn.execute("INSERT INTO invitations (token, purpose, owner_member_id, issuer, request_key, created_at, permanent) "
                     "VALUES ('old-unlimited-token-xyz', 'registration', ?, 'x', 'old-perm', '2026-01-01', 1)", (mid,))
        conn.commit()
        LinkPacks(db)
        self.assertIsNotNone(conn.execute("SELECT revoked_at FROM invitations WHERE token = 'old-unlimited-token-xyz'").fetchone()[0])
        self.assertEqual(Client(self.base).api('sponsor?ref=old-unlimited-token-xyz')[0], 404)


    def test_45_after_the_exam_every_video_is_free_in_every_language(self):
        A = self.admin
        import sqlite3
        m = self.reg(A, 170, 'Dilov')
        m.graduate(m.issuer)                          # the whole course and the exam (in Russian)
        mid = next(n['id'] for n in A.call('/api/admin/tree')[1]['nodes'] if n['lastName'] == 'Dilov')
        # progress is per lesson, not per language: switching the site language changes nothing
        self.assertEqual(m.api('progress', bearer=m.issuer)[1]['total'], len(m.api('progress', bearer=m.issuer)[1]['done']))
        # even if a tick is taken back later, the certificate keeps every video free
        A.call(f'/api/admin/members/{mid}/progress', body={'key': 'm5', 'done': False})
        self.assertEqual(m.api('progress/watch', {'key': 'm20', 'watched': 0, 'duration': 60}, bearer=m.issuer)[0], 200)
        self.assertTrue(m.api('progress', bearer=m.issuer)[1]['certificate'])


if __name__ == '__main__':
    unittest.main()
