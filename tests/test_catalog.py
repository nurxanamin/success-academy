"""Catalogue proxy: theme, Azerbaijani completion, localised labels, safety and offline fallback.

Uses a fake upstream (no internet needed), shaped like the real catalogue pages.
"""
import re
import shutil
import sys
import threading
import unittest
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'server'))
sys.path.insert(0, str(ROOT / 'tests'))
import app  # noqa: E402
from catalog_proxy import CatalogProxy  # noqa: E402

TMP = ROOT / '.test-tmp-catalog'

PAGE = """<!DOCTYPE html><html lang="{lang}"><head><title>TTS International · Ürün Kataloğu</title>
<link rel="stylesheet" href="/assets/css/app.css"></head><body>
<header class="top"><a href="/tr/{lang}#top"><img src="/media/logo/tts-logo.png" alt="TTS International"></a>
<nav class="mainnav"><a href="#kozmetik">Kosmetik</a><a href="#teknoloji">Teknoloji</a><a href="#iletisim">İletişim</a></nav>
<select onchange="location.href=this.value" aria-label="Ülke seç"><option value="/tr/tr" selected>Türkiye</option><option value="/az/az">Azerbaycan</option></select>
<div class="langsw"> <a href="/tr/tr" class="">TR</a> <a href="/tr/en" class="">EN</a> <a href="/tr/ru" class="{ru_on}">RU</a> </div></header>
<h2>Ürünler</h2><input placeholder="Ürün ara">
<script>window.__DATA__ = {{"products":[{{"name":"Niva Cilt Bakım Kremi","img":"/media/p/niva.png","warn":"Çamaşır suyu ve yumuşatıcı ile yıkamayınız, ütülemeyiniz.","note":"Stevia təbii və kalorisiz bir tatlandırıcıdır"}}]}};</script>
<script src="/assets/js/app.js?v=20260916a"></script></body></html>"""
# the Russian page: the Ukrainian and Georgian catalogues are built from it
RU_PAGE = PAGE.format(lang='ru', ru_on='on').replace('<h2>Ürünler</h2>', '<h2>Продукты</h2>').replace(
    '"warn":"Çamaşır suyu ve yumuşatıcı ile yıkamayınız, ütülemeyiniz."', '"group":"Трансдермальные пластыри","tags":["Иммунитет","Соединение"]')
APP_JS = "x='<div class=\"blk-h\">Faydalar</div>'+'<div class=\"more\">İncele</div>'+'<b>Uyarı.</b>'+n+' ürün</div>';c='rgba(120,200,255,.9)';"


class Fake:
    def __init__(self):
        self.calls = []
        self.down = False

    def __call__(self, url):
        self.calls.append(url)
        if self.down:
            raise OSError('offline')
        path = url.split('catalog.tts.international/', 1)[1]
        if path == 'assets/js/app.js':
            return 200, 'application/javascript', APP_JS.encode()
        if path == 'assets/css/app.css':
            return 200, 'text/css', b'.a{background:url(/media/bg.png)}'
        if path.startswith('media/'):
            return 200, 'image/png', b'\x89PNG fake'
        region, lang = path.split('/')
        if lang == 'ru':
            return 200, 'text/html', RU_PAGE.encode()
        return 200, 'text/html', PAGE.format(lang=lang, ru_on='on' if lang == 'ru' else '').encode()


class CatalogTest(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        shutil.rmtree(TMP, ignore_errors=True)
        TMP.mkdir()
        cfg = app.Config({'ACADEMY_PORT': '0', 'ACADEMY_DB': str(TMP / 'c.sqlite3'), 'ACADEMY_TEST_MODE': '1', 'ACADEMY_ADMIN_PASSWORD': 'x'})
        cls.server = app.make_server(cfg)
        cls.fake = Fake()
        cls.server.RequestHandlerClass.catalog = CatalogProxy(cfg.products_url, TMP / 'cache', fetch=cls.fake)
        cls.base = f'http://127.0.0.1:{cls.server.server_address[1]}'
        cfg.public_url = cls.base
        threading.Thread(target=cls.server.serve_forever, daemon=True).start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        shutil.rmtree(TMP, ignore_errors=True)

    def get(self, path):
        try:
            with urllib.request.urlopen(self.base + path) as res:
                return res.status, res.headers, res.read().decode('utf-8', 'replace')
        except urllib.error.HTTPError as err:
            return err.code, err.headers, err.read().decode('utf-8', 'replace')

    def test_01_az_page_completed_and_themed(self):
        st, headers, html = self.get('/catalog/tr/az')
        self.assertEqual(st, 200)
        for turkish in ('Kosmetik<', 'Teknoloji', 'İletişim', 'Ülke seç', 'Ürünler', 'Ürün ara', 'Niva Cilt Bakım Kremi',
                        'Çamaşır suyu', 'tatlandırıcı', 'Ürün Kataloğu', '>Türkiye<', '>Azerbaycan<'):
            self.assertNotIn(turkish, html, turkish)
        for az in ('Kosmetika', 'Texnologiya', 'Əlaqə', 'Ölkə seçin', 'Məhsullar', 'Məhsul axtar', 'Niva dəriyə qulluq kremi',
                   'Ağardıcı və yumşaldıcı', 'şirinləşdirici', 'Məhsul kataloqu', '>Türkiyə<', '>Azərbaycan<'):
            self.assertIn(az, html, az)
        self.assertIn('<link rel="stylesheet" href="/catalog/_theme.css">', html)
        self.assertIn('<a href="/catalog/tr/az" class="on">AZ</a>', html)
        self.assertIn('src="/catalog/assets/js/app.js?az"', html)
        self.assertIn('"/catalog/media/p/niva.png"', html)          # data paths stay inside the Academy
        self.assertIn('value="/catalog/az/az"', html)               # country switch stays inside the Academy
        self.assertNotRegex(html, r'(href|src|value)="/(?!catalog/)')
        csp = headers['Content-Security-Policy']
        self.assertIn('sandbox allow-scripts', csp)                  # isolated origin for catalogue scripts
        self.assertNotIn('allow-same-origin', csp)
        # Safari resolves 'self' to the sandbox's opaque origin: the site origin must be listed explicitly
        origin = re.match(r'https?://[^/]+', self.base).group(0)
        for d in ('style-src', 'script-src', 'img-src', 'font-src'):
            self.assertRegex(csp, d + r" 'self' " + re.escape(origin) + ' ')

    def test_02_other_languages_get_az_button_but_keep_text(self):
        st, _, html = self.get('/catalog/tr/ru')
        self.assertIn('<a href="/catalog/tr/az" class="">AZ</a>', html)
        self.assertIn('class="on">RU</a>', html)
        self.assertIn('Niva Cilt Bakım Kremi', html)               # only AZ text is rewritten

    def test_03_card_labels_localised_and_colours(self):
        expected = {'az': ('Faydaları', 'Ətraflı', 'Xəbərdarlıq.', ' məhsul</div>'), 'ru': ('Польза', 'Подробнее', 'Внимание.', ' шт.</div>'),
                    'en': ('Benefits', 'View', 'Warning.', ' products</div>')}
        for lang, words in expected.items():
            st, headers, js = self.get(f'/catalog/assets/js/app.js?{lang}')
            self.assertTrue(headers['Content-Type'].startswith('text/javascript'))
            for w in words:
                self.assertIn(w, js, (lang, w))
            self.assertIn('rgba(0,148,158,.55)', js)
        st, _, js = self.get('/catalog/assets/js/app.js?tr')
        self.assertIn('Faydalar', js)                               # Turkish stays Turkish

    def test_04_theme_and_css_paths(self):
        st, headers, css = self.get('/catalog/_theme.css')
        self.assertEqual(st, 200)
        self.assertIn('--bg:#f7f9f9', css)
        self.assertIn('--acc:#00949e', css)
        st, _, css = self.get('/catalog/assets/css/app.css')
        self.assertIn('url(/catalog/media/bg.png)', css)

    def test_05_only_catalogue_paths_are_proxied(self):
        before = len(self.fake.calls)
        for bad in ('/catalog/../../etc/passwd', '/catalog/http:/evil.example/x', '/catalog/tr', '/catalog/abc/def',
                    '/catalog/media/../../x', '/catalog/admin'):
            self.assertEqual(self.get(bad)[0], 404, bad)
        self.assertEqual(len(self.fake.calls), before)              # never reached the upstream
        self.assertTrue(all(c.startswith('https://catalog.tts.international/') for c in self.fake.calls))

    def test_06_cache_and_offline_fallback(self):
        self.get('/catalog/media/logo/tts-logo.png')
        n = len(self.fake.calls)
        st, headers, body = self.get('/catalog/media/logo/tts-logo.png')
        self.assertEqual(len(self.fake.calls), n)                    # served from cache
        self.assertEqual(headers['Content-Type'], 'image/png')
        self.fake.down = True
        try:
            # expire the page cache, then the upstream is down: last good copy is served
            proxy = self.server.RequestHandlerClass.catalog
            for meta in proxy.cache.glob('*.json'):
                meta.write_text(meta.read_text().replace('"at": ', '"at": 0, "old": '))
            st, _, html = self.get('/catalog/tr/az')
            self.assertEqual(st, 200)
            self.assertIn('Məhsullar', html)
            self.assertEqual(self.get('/catalog/tr/tr')[0], 502)     # never cached -> clear error
        finally:
            self.fake.down = False

    def test_07_academy_embeds_the_proxied_catalogue(self):
        st, headers, page = self.get('/academy')
        self.assertIn("return '/catalog'+path", page)
        self.assertIn("frame-src 'self'", headers['Content-Security-Policy'])
        self.assertNotIn('allow-same-origin allow-popups', page)

    def test_08_ukrainian_and_georgian_built_from_russian(self):
        """The catalogue has no UK/KA pages: they are built from the Russian one with the translation maps."""
        expected = {'uk': ('Продукти', 'Трансдермальні пластирі', 'Імунітет', 'Суглоби', 'Детальніше', 'Увага.'),
                    'ka': ('პროდუქტები', 'ტრანსდერმული პლასტირები', 'იმუნიტეტი', 'სახსრები', 'დეტალურად', 'ყურადღება.')}
        for lang, words in expected.items():
            self.fake.calls.clear()
            st, _, html = self.get(f'/catalog/tr/{lang}')
            self.assertEqual(st, 200)
            self.assertTrue(all(c.endswith('/tr/ru') for c in self.fake.calls if '/tr/' in c), self.fake.calls)
            self.assertIn(f'<html lang="{lang}"', html)
            for w in words[:4]:
                self.assertIn(w, html, (lang, w))
            self.assertNotIn('Трансдермальные пластыри', html)
            self.assertIn(f'<a href="/catalog/tr/{lang}" class="on">{ {"ka": "GEO", "kk": "KZ", "ky": "KG"}.get(lang, lang.upper())}</a>', html)
            self.assertNotIn('class="on">RU</a>', html)
            self.assertIn(f'src="/catalog/assets/js/app.js?{lang}"', html)
            st, _, js = self.get(f'/catalog/assets/js/app.js?{lang}')
            for w in words[4:]:
                self.assertIn(w, js, (lang, w))
        st, _, html = self.get('/catalog/tr/ru')
        self.assertIn('<a href="/catalog/tr/uk" class="">UK</a>', html)
        self.assertIn('<a href="/catalog/tr/ka" class="">GEO</a>', html)
        self.assertIn('<a href="/catalog/tr/kk" class="">KZ</a>', html)
        self.assertIn('<a href="/catalog/tr/ky" class="">KG</a>', html)


if __name__ == '__main__':
    unittest.main()
