"""TTS Success Academy server: serves the app at /academy and the /api/academy/ contract.

Standard library only (Python 3.9+). Configuration comes from environment variables;
run.sh loads them from config.env. See config.example.env for every option.
"""
from __future__ import annotations

import hashlib
import hmac
import html
import json
import re
import os
import secrets
import sys
import time
from http import HTTPStatus
from http.cookies import SimpleCookie
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import parse_qs, urlencode, urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parent))
from store import ApiError, Store  # noqa: E402
from admin import COVER_EXT, MATERIAL_EXT, VIDEO_EXT, Admin  # noqa: E402
from quiz import Quiz  # noqa: E402
from prodshare import ProdShare  # noqa: E402
from career import Career  # noqa: E402
from training import Training  # noqa: E402
from sponsor import Sponsor  # noqa: E402
from notices import Notices  # noqa: E402
from birthday import Birthday  # noqa: E402
from billing import Billing  # noqa: E402
from member_profile import Profile  # noqa: E402
from invites import Invites  # noqa: E402
from meet import Meet  # noqa: E402
from learning import Learning  # noqa: E402
from member_auth import MemberAuth  # noqa: E402
from member_store import MemberStore  # noqa: E402
from video_opt import VideoOptimizer  # noqa: E402
from exam import Exam
from linkpacks import LinkPacks  # noqa: E402
from catalog_proxy import CatalogProxy  # noqa: E402
import re  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent
APP_FILE = ROOT / 'public' / 'academy.html'
_BUILD = {}


def app_build() -> str:
    """Version of the cabinet page: a tab left open across a site update sees that it is old and reloads."""
    try:
        st = APP_FILE.stat()
    except OSError:
        return ''
    key = (st.st_mtime_ns, st.st_size)
    if _BUILD.get('key') != key:
        _BUILD['key'], _BUILD['v'] = key, hashlib.sha256(APP_FILE.read_bytes()).hexdigest()[:16]
    return _BUILD['v']
ADMIN_FILE = ROOT / 'public' / 'admin.html'
PLAN_IMG_DIR = ROOT / 'public' / 'img' / 'plan'
# Background blur in meetings: MediaPipe files served from the site itself (no outside service).
VENDOR_FILES = {'mediapipe/vision_bundle.mjs': 'text/javascript; charset=utf-8',
                'mediapipe/selfie_segmenter.tflite': 'application/octet-stream',
                'mediapipe/wasm/vision_wasm_internal.js': 'text/javascript; charset=utf-8',
                'mediapipe/wasm/vision_wasm_internal.wasm': 'application/wasm'}
PLAN_IMG_RE = re.compile(r'^[a-z]{1,30}\.jpg$')
COOKIE = 'academy_session'
MAX_BODY = 32 * 1024
MEET_POLL_BODY = 256 * 1024
MEET_SITE_BODY = 1600 * 1024   # «Сайт» from a phone: the presenter's cabinet page as HTML
DIAG_SEEN: dict = {}   # (address, hour) -> count of meeting diagnostic lines
MAX_KB_FILE = 25 * 1024 * 1024


class Config:
    def __init__(self, env=os.environ):
        self.host = env.get('ACADEMY_HOST', '127.0.0.1')
        self.port = int(env.get('ACADEMY_PORT') or env.get('PORT') or '8080')   # PORT: set by hosting platforms (Render, Railway)
        self.public_url = env.get('ACADEMY_PUBLIC_URL', f'http://localhost:{self.port}').rstrip('/')
        db = Path(env.get('ACADEMY_DB', 'data/academy.sqlite3'))
        self.db = db if db.is_absolute() else ROOT / db
        self.admin_account = env.get('ACADEMY_ADMIN_LOGIN', 'owner')
        self.admin_password = env.get('ACADEMY_ADMIN_PASSWORD', '')
        self.billing_env = {k: v for k, v in env.items() if k.startswith('ACADEMY_BILLING_')}
        self.meet_env = {k: v for k, v in env.items() if k.startswith('ACADEMY_MEET_')}
        self.generated_password = False
        if not self.admin_password:
            self.admin_password = secrets.token_urlsafe(12)
            self.generated_password = True
        # Extra non-admin accounts: "login:password,login2:password2"
        self.users = {}
        for item in filter(None, env.get('ACADEMY_USERS', '').split(',')):
            login, _, password = item.partition(':')
            if login and password:
                self.users[login.strip()] = password.strip()
        self.test_mode = env.get('ACADEMY_TEST_MODE', '') == '1'
        # The owner's preview of new code: the admin's browser gets this cookie, and the web server (Caddy) sends
        # requests carrying it to the preview copy of the site. Empty: no preview copy.
        self.preview_token = env.get('ACADEMY_PREVIEW_TOKEN', '').strip()
        self.trust_proxy = env.get('ACADEMY_TRUST_PROXY', '') == '1'
        self.org_name = env.get('ACADEMY_ORG_NAME', '').strip()      # empty: the Academy's name in the site language
        self.privacy_email = env.get('ACADEMY_PRIVACY_EMAIL', '').strip()
        self.demo = env.get('ACADEMY_DEMO', '') == '1'      # Vercel preview: data is not kept, a notice is shown
        self.page_size = max(1, int(env.get('ACADEMY_PAGE_SIZE', '50')))
        self.secure_cookie = env.get('ACADEMY_SECURE_COOKIE', '1' if self.public_url.startswith('https') else '0') == '1'
        media = Path(env.get('ACADEMY_MEDIA_DIR', '')) if env.get('ACADEMY_MEDIA_DIR') else self.db.parent / 'media'
        self.media_dir = media if media.is_absolute() else ROOT / media
        self.max_video = int(env.get('ACADEMY_MAX_VIDEO_MB', '10240')) * 1024 * 1024
        self.max_cover = int(env.get('ACADEMY_MAX_COVER_MB', '10')) * 1024 * 1024
        self.max_material = int(env.get('ACADEMY_MAX_MATERIAL_MB', '100')) * 1024 * 1024
        products = env.get('ACADEMY_PRODUCTS_URL', '').strip()
        self.products_url = products if products.startswith('https://') else 'https://catalog.tts.international/tr/ru'


def etag_matches(header: str | None, etag: str) -> bool:
    """If-None-Match check that tolerates W/ and the -gzip/-zstd suffix a compressing proxy adds."""
    if not header:
        return False
    want = etag.strip('"')
    for tag in header.split(','):
        tag = tag.strip()
        if tag == '*':
            return True
        tag = tag.removeprefix('W/').strip('"')
        if tag == want or tag.split('-')[0] == want:
            return True
    return False


# Link preview (WhatsApp, Telegram...) cannot see the #lang of a shared link, so shared links carry ?l=<lang>
# and the page head (title, og:title, og:locale, html lang) is written in that language.
PAGE_TITLES = {'ru': 'Академия успеха', 'az': 'Uğur Akademiyası', 'en': 'Success Academy', 'tr': 'Başarı Akademisi',
               'uk': 'Академія успіху', 'ka': 'წარმატების აკადემია', 'uz': 'Muvaffaqiyat akademiyasi',
               'kk': 'Табыс академиясы', 'mn': 'Амжилтын академи', 'ky': 'Ийгилик академиясы'}
OG_LOCALES = {'ru': 'ru_RU', 'az': 'az_AZ', 'en': 'en_US', 'tr': 'tr_TR', 'uk': 'uk_UA', 'ka': 'ka_GE',
              'uz': 'uz_UZ', 'kk': 'kk_KZ', 'mn': 'mn_MN', 'ky': 'ky_KG'}

# What a shared link is for (?v=...): the preview title names the test or the meeting before the Academy's name.
LINK_TITLES = {
    'fit': {'ru': 'Тест на соответствие', 'az': 'Uyğunluq testi', 'en': 'Suitability test', 'tr': 'Uygunluk testi',
            'uk': 'Тест на відповідність', 'ka': 'შესაბამისობის ტესტი', 'uz': 'Moslik testi', 'kk': 'Сәйкестік тесті',
            'mn': 'Тохирох эсэхийг үнэлэх тест', 'ky': 'Шайкештик тести'},
    'final': {'ru': 'Итоговый тест', 'az': 'Yekun test', 'en': 'Final test', 'tr': 'Final testi',
              'uk': 'Підсумковий тест', 'ka': 'საბოლოო ტესტი', 'uz': 'Yakuniy test', 'kk': 'Қорытынды тест',
              'mn': 'Эцсийн тест', 'ky': 'Жыйынтыктоочу тест'},
    'meet': {'ru': 'Онлайн-бизнес-собеседование', 'az': 'Onlayn biznes müsahibəsi', 'en': 'Online business interview',
             'tr': 'Online iş görüşmesi', 'uk': 'Онлайн-бізнес-співбесіда', 'ka': 'ონლაინ ბიზნეს-გასაუბრება',
             'uz': 'Onlayn ish yuzasidan suhbat', 'kk': 'Онлайн іскерлік сұхбат', 'mn': 'Онлайн бизнесийн ярилцлага',
             'ky': 'Онлайн ишкердик маек'},
}


def page_head_lang(page: bytes, lang: str, kind: str = '') -> bytes:
    lang = lang if lang in PAGE_TITLES else 'ru'
    site = html.escape(PAGE_TITLES[lang])
    title = f'{html.escape(LINK_TITLES[kind][lang])} · {site}' if kind in LINK_TITLES else site
    head = (f'<title>{title}</title><meta property="og:title" content="{title}">'
            f'<meta property="og:site_name" content="{site}"><meta property="og:type" content="website">'
            f'<meta property="og:locale" content="{OG_LOCALES[lang]}">')
    text = page.decode('utf-8')
    # the site has its own 10 languages: a browser's automatic translation would "translate" the text already in the chosen
    # language again and garble it (seen: Turkish answers of the virtual sponsor changed by Chrome)
    head += '<meta name="google" content="notranslate">'
    text = text.replace('<title>Академия успеха</title>', head, 1).replace('<html lang="ru">', f'<html lang="{lang}" translate="no">', 1)
    return text.encode('utf-8')


def page_with_config(cfg: Config) -> bytes:
    text = APP_FILE.read_text(encoding='utf-8')
    conf = json.dumps({'origin': cfg.public_url, 'signin': '/signin', 'signout': '/signout',
                       'productsUrl': cfg.products_url, 'orgName': cfg.org_name, 'privacyEmail': cfg.privacy_email,
                       'demo': cfg.demo}).replace('<', '\\u003c')
    tag = f'<script>window.ACADEMY_CONFIG={conf};</script>\n'
    if cfg.demo:
        tag += ('<style>.demo-bar{position:sticky;top:0;z-index:99;background:#b7740f;color:#fff;text-align:center;font:600 13px/1.4 -apple-system,Arial,sans-serif;padding:7px 12px}</style>'
                '<script>document.addEventListener("DOMContentLoaded",()=>{const d=document.createElement("div");d.className="demo-bar";'
                'd.textContent="DEMO · Данные не сохраняются · Məlumatlar saxlanmır · Data is not saved";document.body.prepend(d);});</script>\n')
    return text.replace('<script>', tag + '<script>', 1).encode('utf-8')


def safe_return(target: str | None) -> str:
    target = target or '/academy'
    if not target.startswith('/') or target.startswith('//') or '\\' in target:
        return '/academy'
    return target


SIGNIN_PAGE = """<!doctype html><html lang="az"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><title>Giriş · TTS Akademiya</title>
<style>
:root{{--teal:#00747c;--bg:#f7f9f9;--ink:#191e1f;--line:#dce5e4;--card:#fff;--err:#b3283a}}
@media (prefers-color-scheme:dark){{:root{{--bg:#0f1a1b;--ink:#e6eeee;--line:#2c3b3c;--card:#172425;--err:#ff8796}}}}
*{{box-sizing:border-box}}body{{margin:0;min-height:100vh;display:grid;place-items:center;background:var(--bg);color:var(--ink);
font:14px Inter,-apple-system,BlinkMacSystemFont,'Segoe UI',Arial,sans-serif;padding:16px}}
form{{background:var(--card);border:1px solid var(--line);border-radius:17px;padding:22px;width:100%;max-width:380px;display:grid;gap:14px}}
h1{{margin:0;font-size:22px}}p{{margin:0;color:inherit;opacity:.8}}label{{display:grid;gap:6px;font-weight:600}}
input{{font:inherit;padding:10px 12px;border:1px solid var(--line);border-radius:10px;background:transparent;color:inherit}}
input:focus-visible,button:focus-visible{{outline:3px solid #9acfd0;outline-offset:2px}}
button{{font:inherit;font-weight:700;border:0;border-radius:10px;padding:11px;background:var(--teal);color:#fff;cursor:pointer}}
.err{{color:var(--err);font-weight:600}}.brand{{letter-spacing:.12em;font-size:12px;font-weight:800;color:#00949e}}
</style></head><body><form method="post" action="/signin">
<div class="brand">TTS INTERNATIONAL</div><h1>Akademiyaya giriş</h1>
<p>Войти · Sign in · Giriş yap</p>{error}
<input type="hidden" name="return_to" value="{return_to}">
<label>Login<input name="login" autocomplete="username" required value="{login}"></label>
<label>Parol<input name="password" type="password" autocomplete="current-password" required></label>
<button type="submit">Daxil ol</button></form></body></html>"""


class Handler(BaseHTTPRequestHandler):
    server_version = 'TTSAcademy/1.0'
    sys_version = ''
    cfg: Config
    store: Store

    # -------------------------------------------------------------- utils
    def log_message(self, fmt, *args):
        if not self.cfg.test_mode:
            sys.stderr.write('%s %s\n' % (self.log_date_time_string(), fmt % args))

    def _headers(self, status, ctype, length, extra=None):
        self.send_response(status)
        self.send_header('Content-Type', ctype)
        self.send_header('Content-Length', str(length))
        self.send_header('X-Content-Type-Options', 'nosniff')
        self.send_header('Referrer-Policy', 'same-origin')
        self.send_header('X-Frame-Options', 'SAMEORIGIN')
        for key, value in (extra or []):
            self.send_header(key, value)
        self.end_headers()

    def send_json(self, status, data, extra=None):
        body = json.dumps(data, ensure_ascii=False).encode('utf-8')
        self._headers(status, 'application/json; charset=utf-8', len(body), [('Cache-Control', 'no-store')] + (extra or []))
        self.wfile.write(body)

    def send_html(self, status, body: bytes, extra=None):
        frame = urlsplit(self.cfg.products_url)
        csp = ("default-src 'self'; script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'; style-src 'self' 'unsafe-inline'; "
               f"img-src 'self' data: https:; connect-src 'self'; frame-src 'self' {frame.scheme}://{frame.netloc}; "
               "frame-ancestors 'self'; form-action 'self'; base-uri 'none'")
        # The cabinet page is ~2 MB: with an ETag the browser keeps its copy and only asks "changed?" (304),
        # so going from the admin panel to the cabinet opens at once instead of downloading it every time.
        etag = '"' + hashlib.sha256(body).hexdigest()[:32] + '"'
        heads = [('Cache-Control', 'no-cache'), ('ETag', etag), ('Content-Security-Policy', csp)] + (extra or [])
        if status == 200 and etag_matches(self.headers.get('If-None-Match'), etag):
            self._headers(HTTPStatus.NOT_MODIFIED, 'text/html; charset=utf-8', 0, heads)
            return
        self._headers(status, 'text/html; charset=utf-8', len(body), heads)
        if self.command != 'HEAD':
            self.wfile.write(body)

    def redirect(self, location, extra=None):
        self._headers(HTTPStatus.SEE_OTHER, 'text/plain', 0, [('Location', location), ('Cache-Control', 'no-store')] + (extra or []))

    def cookie_token(self):
        raw = self.headers.get('Cookie')
        if not raw:
            return None
        jar = SimpleCookie()
        try:
            jar.load(raw)
        except Exception:
            return None
        return jar[COOKIE].value if COOKIE in jar else None

    def session_cookie(self, token, max_age=30 * 86400):
        parts = [f'{COOKIE}={token}', 'Path=/', 'HttpOnly', 'SameSite=Lax', f'Max-Age={max_age}']
        if self.cfg.secure_cookie:
            parts.append('Secure')
        return ('Set-Cookie', '; '.join(parts))

    def preview_cookie(self):
        """The cookie that routes the admin's browser to the preview copy (only when one is configured)."""
        if not self.cfg.preview_token:
            return []
        jar = SimpleCookie()
        try:
            jar.load(self.headers.get('Cookie') or '')
        except Exception:
            pass
        if 'ac_preview' in jar and hmac.compare_digest(jar['ac_preview'].value, self.cfg.preview_token):
            return []
        parts = [f'ac_preview={self.cfg.preview_token}', 'Path=/', 'HttpOnly', 'SameSite=Lax', f'Max-Age={365 * 86400}']
        if self.cfg.secure_cookie:
            parts.append('Secure')
        return [('Set-Cookie', '; '.join(parts))]

    def client_ip(self):
        if self.cfg.trust_proxy:                    # behind the HTTPS proxy (Caddy / nginx) on the same server
            fwd = self.headers.get('X-Forwarded-For', '').split(',')[0].strip()
            if fwd:
                return fwd
        return self.client_address[0]

    def bearer(self):
        value = self.headers.get('Authorization', '')
        return value[7:].strip() if value.startswith('Bearer ') else None

    def site_origin(self):
        """The Academy's own origin (scheme://host[:port]) as the browser sees it, for CSP source lists."""
        u = urlsplit(self.cfg.public_url)
        return f'{u.scheme}://{u.netloc}'

    def same_origin(self):
        origin = self.headers.get('Origin')
        if origin is None:
            return True
        if origin == 'null':
            # Some browsers send 'null' for same-site form posts; trust their own fetch metadata.
            return self.headers.get('Sec-Fetch-Site') == 'same-origin'
        host = self.headers.get('Host', '')
        return urlsplit(origin).netloc == host or origin.rstrip('/') == self.cfg.public_url

    def read_body(self):
        length = int(self.headers.get('Content-Length') or 0)
        # a meeting poll carries connection descriptions (Safari's are long; several after a reconnect)
        route = self.path.split('?')[0]
        limit = MEET_POLL_BODY if route == '/api/academy/meet/poll' else MEET_SITE_BODY if route == '/api/academy/meet/site' else MAX_BODY
        if length > limit:
            raise ApiError(413, 'badForm')
        return self.rfile.read(length) if length else b''

    # -------------------------------------------------------------- routes
    def do_HEAD(self):
        self.do_GET()

    def do_GET(self):
        url = urlsplit(self.path)
        path = url.path
        if path in ('/', ''):
            return self.redirect('/academy')
        if path in ('/academy', '/academy.html', '/academy/'):
            query = parse_qs(url.query)
            page = page_head_lang(page_with_config(self.cfg), (query.get('l') or ['ru'])[0], (query.get('v') or [''])[0])
            page = page.replace(b'</head>', b'<meta name="academy-build" content="' + app_build().encode() + b'"></head>', 1)
            if self.cfg.test_mode and 'uitest=' in url.query:
                page = page.replace(b'</body>', b'<script src="/__test/scenario.js"></script></body>')
            return self.send_html(200, page)
        if path in ('/admin', '/admin/', '/admin.html'):
            sess = self.store.session(self.cookie_token())
            if not sess or not sess['admin']:
                return self.redirect('/signin?' + urlencode({'return_to': '/admin'}))
            page = ADMIN_FILE.read_bytes()
            if self.cfg.test_mode and 'uitest=' in url.query:
                page = page.replace(b'</body>', b'<script src="/__test/admin_scenario.js"></script></body>')
            return self.send_html(200, page, self.preview_cookie())
        if path.startswith('/img/plan/'):
            name = path[len('/img/plan/'):]
            target = PLAN_IMG_DIR / name
            if not PLAN_IMG_RE.match(name) or not target.is_file():
                return self.send_json(HTTPStatus.NOT_FOUND, {'error': 'notFound'})
            data = target.read_bytes()
            self._headers(HTTPStatus.OK, 'image/jpeg', len(data), [('Cache-Control', 'public, max-age=86400')])
            if self.command != 'HEAD':
                self.wfile.write(data)
            return
        if path.startswith('/vendor/') and path[len('/vendor/'):] in VENDOR_FILES:
            target = ROOT / 'public' / 'vendor' / path[len('/vendor/'):]
            if not target.is_file():
                return self.send_json(HTTPStatus.NOT_FOUND, {'error': 'notFound'})
            data = target.read_bytes()
            self._headers(HTTPStatus.OK, VENDOR_FILES[path[len('/vendor/'):]], len(data), [('Cache-Control', 'public, max-age=604800')])
            if self.command != 'HEAD':
                self.wfile.write(data)
            return
        if path in ('/apple-touch-icon.png', '/apple-touch-icon-precomposed.png'):   # iPhone asks here when a link is shared
            data = (APP_FILE.parent / 'img' / 'app' / 'icon-180.png').read_bytes()
            self._headers(HTTPStatus.OK, 'image/png', len(data), [('Cache-Control', 'public, max-age=86400')])
            if self.command != 'HEAD':
                self.wfile.write(data)
            return
        if path in ('/manifest.webmanifest', '/sw.js', '/favicon.ico'):   # installable on a phone (PWA) + tab icon
            data = (APP_FILE.parent / path.lstrip('/')).read_bytes()
            mime = {'webmanifest': 'application/manifest+json', 'js': 'text/javascript; charset=utf-8',
                    'ico': 'image/x-icon'}[path.rsplit('.', 1)[1]]
            self._headers(HTTPStatus.OK, mime, len(data), [('Cache-Control', 'no-cache' if not path.endswith('.ico') else 'public, max-age=86400')])
            if self.command != 'HEAD':
                self.wfile.write(data)
            return
        bm = re.match(r'^/img/(birthday|ai|app|exam|meetbg)/([a-z0-9\-]{2,12}\.(?:jpg|png))$', path)
        if bm and (APP_FILE.parent / 'img' / bm.group(1) / bm.group(2)).is_file():
            data = (APP_FILE.parent / 'img' / bm.group(1) / bm.group(2)).read_bytes()
            mime = 'image/png' if bm.group(2).endswith('.png') else 'image/jpeg'
            self._headers(HTTPStatus.OK, mime, len(data), [('Cache-Control', 'public, max-age=86400')])
            if self.command != 'HEAD':
                self.wfile.write(data)
            return
        if path.startswith('/media/'):
            return self.send_media(path[len('/media/'):])
        if path.startswith('/catalog/'):
            return self.send_catalog(path[len('/catalog/'):], url.query)
        if path.startswith('/api/admin/'):
            return self.admin_api('GET', path[len('/api/admin/'):], {k: v[0] for k, v in parse_qs(url.query).items()})
        if path == '/__test/login' and self.cfg.test_mode:
            q = parse_qs(url.query)
            token = self.store.create_session(q.get('account', ['owner'])[0], q.get('admin', ['0'])[0] == '1')
            return self.redirect(safe_return(q.get('next', ['/academy'])[0]), [self.session_cookie(token)])
        if path == '/__test/frame' and self.cfg.test_mode:
            # Phone-width frame: headless Chrome cannot open a window narrower than 500 px.
            q = parse_qs(url.query)
            src = q.get('src', ['/academy'])[0]
            if not (src.startswith('/academy') or src.startswith('/admin')):
                src = '/academy'
            w, h = int(q.get('w', ['390'])[0]), int(q.get('h', ['844'])[0])
            frame = (f'<!doctype html><meta charset="utf-8"><style>html,body{{margin:0;background:#fff}}iframe{{border:0;display:block}}</style>'
                     f'<iframe src="{html.escape(src, quote=True)}" width="{w}" height="{h}"></iframe><pre id="ui-test-results" hidden></pre>'
                     '<script>addEventListener("message",e=>{if(e.origin===location.origin&&e.data&&e.data.uitest)'
                     'document.getElementById("ui-test-results").textContent=e.data.uitest})</script>')
            return self.send_html(200, frame.encode('utf-8'))
        if path in ('/__test/scenario.js', '/__test/admin_scenario.js') and self.cfg.test_mode:
            body = (ROOT / 'tests' / ('ui_scenario.js' if path.endswith('/scenario.js') else 'admin_scenario.js')).read_bytes()
            return self._headers(200, 'text/javascript; charset=utf-8', len(body), [('Cache-Control', 'no-store')]) or self.wfile.write(body)
        if path == '/signin':
            target = safe_return(parse_qs(url.query).get('return_to', [None])[0])
            return self.signin_page(target)
        if path == '/signout':
            self.store.drop_session(self.cookie_token())
            target = safe_return(parse_qs(url.query).get('return_to', [None])[0])
            return self.redirect('/signin?' + urlencode({'return_to': target}), [self.session_cookie('', 0)])
        if path == '/healthz':
            return self.send_json(200, {'ok': True})
        if path == '/version':
            return self.send_json(200, {'v': app_build()})
        bt = re.match(r'^/billing/test-pay/([A-Za-z0-9_\-]{20,64})$', path)
        if bt:
            page = self.billing.test_page(bt.group(1))
            return self.send_html(200, page.encode('utf-8')) if page else self.send_json(404, {'error': 'notFound'})
        if path.startswith('/api/academy/'):
            return self.api('GET', path[len('/api/academy/'):], {k: v[0] for k, v in parse_qs(url.query).items()})
        self.send_json(404, {'error': 'notFound'})

    def do_POST(self):
        url = urlsplit(self.path)
        wh = re.match(r'^/api/billing/webhook/([a-z0-9_\-]{2,32})$', url.path)
        if wh:                                       # server-to-server: the provider signs the body instead
            try:
                return self.send_json(200, self.billing.webhook(wh.group(1), self.read_body(),
                                                                self.headers.get('X-Signature', '')))
            except ApiError as err:
                return self.send_json(err.status, {'error': err.code})
        if not self.same_origin():
            return self.send_json(403, {'error': 'restricted'})
        if url.path == '/signin':
            return self.signin_post()
        bt = re.match(r'^/billing/test-pay/([A-Za-z0-9_\-]{20,64})$', url.path)
        if bt and self.billing.provider == 'test':
            try:
                ok = parse_qs(self.read_body().decode('utf-8')).get('r', [''])[0] == 'paid'
                self.billing.confirm(bt.group(1), ok, 'test')
            except ApiError as err:
                return self.send_json(err.status, {'error': err.code})
            return self.redirect('/academy#billing')
        if url.path.startswith('/api/admin/'):
            name = url.path[len('/api/admin/'):]
            if name in ('kb/upload', 'notices/image'):
                return self.admin_api('POST', name, None)       # raw lecture file / notification picture
            if re.match(r'^lessons/[a-z0-9\-]+/(video|materials|cover)$', name):
                return self.admin_api('POST', name, None)       # raw file upload, streamed to disk
            if not self.headers.get('Content-Type', '').startswith('application/json'):
                return self.send_json(415, {'error': 'badForm'})
            try:
                body = json.loads(self.read_body().decode('utf-8') or '{}')
                if not isinstance(body, dict):
                    raise ValueError
            except ApiError as err:
                return self.send_json(err.status, {'error': err.code})
            except (ValueError, UnicodeDecodeError):
                return self.send_json(400, {'error': 'badForm'})
            return self.admin_api('POST', name, body)
        if url.path == '/api/academy/profile/photo':          # raw picture upload
            return self.api('POST', 'profile/photo', None)
        if url.path.startswith('/api/academy/'):
            if not self.headers.get('Content-Type', '').startswith('application/json'):
                return self.send_json(415, {'error': 'badForm'})
            try:
                raw = self.read_body()
                body = json.loads(raw.decode('utf-8') or '{}')
                if not isinstance(body, dict):
                    raise ValueError
            except ApiError as err:
                return self.send_json(err.status, {'error': err.code})
            except (ValueError, UnicodeDecodeError):
                return self.send_json(400, {'error': 'badForm'})
            return self.api('POST', url.path[len('/api/academy/'):], body)
        self.send_json(404, {'error': 'notFound'})

    def api(self, method, name, data):
        sess = self.store.session(self.cookie_token())
        try:
            if method == 'GET' and name == 'session':
                return self.send_json(200, self.store.session_info(sess))
            if method == 'GET' and name == 'test-take':
                return self.send_json(200, self.quiz.take(data.get('token')))
            if method == 'GET' and name == 'test-links':
                return self.send_json(200, self.quiz.my_links(sess, self.bearer()))
            if method == 'GET' and name == 'test-results':
                return self.send_json(200, self.quiz.my_results(sess, self.bearer()))
            if method == 'POST' and name == 'test-results/hide':
                return self.send_json(200, self.quiz.hide_result(sess, self.bearer(), data))
            if method == 'POST' and name == 'test-links':
                return self.send_json(200, self.quiz.create_link(sess, self.bearer(), data))
            if method == 'POST' and name == 'test-submit':
                return self.send_json(200, self.quiz.submit(data))
            if method == 'POST' and name == 'test-watch':      # invitation video: how far the person watched
                return self.send_json(200, self.quiz.watch(data))
            # module-4 product video links (home page): the sender's list, the person's page
            if method == 'GET' and name == 'product-links':
                return self.send_json(200, self.prodshare.mine(sess, self.bearer()))
            if method == 'POST' and name == 'product-links':
                return self.send_json(200, self.prodshare.create(sess, self.bearer(), data))
            if method == 'POST' and name == 'product-links/hide':
                return self.send_json(200, self.prodshare.hide(sess, self.bearer(), data))
            if method == 'GET' and name == 'product-link':
                return self.send_json(200, self.prodshare.view(data.get('token')))
            if method == 'POST' and name == 'product-open':
                return self.send_json(200, self.prodshare.open(data))
            if method == 'POST' and name == 'product-watch':
                return self.send_json(200, self.prodshare.watch(data))
            if method == 'POST' and name == 'product-picks':
                return self.send_json(200, self.prodshare.pick(data))
            if name in ('training', 'training/apply', 'training/cancel', 'training/seen'):   # sign-up for the Monday training
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                if method == 'GET':
                    return self.send_json(200, self.training.mine(member))
                act = name.split('/', 1)[1] if '/' in name else ''
                if act == 'apply':
                    return self.send_json(200, self.training.apply(member, data))
                if act == 'cancel':
                    return self.send_json(200, self.training.cancel(member))
                if act == 'seen':
                    return self.send_json(200, self.training.seen(member))
            if name in ('career', 'career/seen'):              # career certificates the admin gave this member
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.career.mine(member) if method == 'GET' else self.career.seen(member))
            if method == 'GET' and name == 'lessons':       # the admin's own cabinet also sees the unpublished drafts
                return self.send_json(200, self.admin.lessons(public=True, preview=bool(sess and sess['admin'])))
            if method == 'POST' and name == 'sponsor-ask':
                member, asker = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.sponsor.ask(asker, member and member['id'], data,
                                                            with_source=bool(sess and sess['admin'])))
            if method == 'GET' and name == 'sponsor-replies':
                member, asker = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.sponsor.replies_for(asker))
            if name in ('profile', 'profile/photo', 'profile/photo/delete'):
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                if method == 'GET' and name == 'profile':
                    return self.send_json(200, self.profile.get(member))
                if method == 'POST' and name == 'profile':
                    return self.send_json(200, self.profile.update(member, data))
                if method == 'POST' and name == 'profile/photo':
                    from urllib.parse import unquote
                    return self.send_json(200, self.profile.set_photo(member, self.rfile, int(self.headers.get('Content-Length') or 0),
                                                                      unquote(self.headers.get('X-File-Name', 'photo.jpg'))))
                if method == 'POST' and name == 'profile/photo/delete':
                    return self.send_json(200, self.profile.delete_photo(member))
            if method == 'POST' and name == 'login':
                return self.send_json(200, self.auth.login(data, self.client_ip()))
            if method == 'POST' and name == 'logout':
                return self.send_json(200, self.auth.logout(self.bearer()))
            if method == 'POST' and name == 'password':
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.auth.change_password(member, data))
            if name == 'progress':
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.learning.get(member) if method == 'GET' else self.learning.set(member, data))
            if method == 'GET' and name == 'member-status':
                return self.send_json(200, self.store.member_status(sess, self.bearer()))
            if name in ('invites/badge', 'invites/seen'):
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.invites.badge(member) if name == 'invites/badge' else self.invites.seen(member))
            if name == 'exam':
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.exam.get(member, data) if method == 'GET' else self.exam.submit(member, data))
            if name in ('link-pack', 'link-pack/copied', 'link-pack/request'):
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                if method == 'GET' and name == 'link-pack':
                    return self.send_json(200, self.linkpacks.mine(member))
                if method == 'POST' and name == 'link-pack/copied':
                    return self.send_json(200, self.linkpacks.copied(member, data))
                if method == 'POST' and name == 'link-pack/request':
                    return self.send_json(200, self.linkpacks.request(member, data))
            if name == 'progress/watch' and method == 'POST':
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.learning.watch(member, data))
            if name == 'store':
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.mstore.get(member) if method == 'GET' else self.mstore.put(member, data))
            if name in ('invites', 'invites/note', 'invites/hide', 'invites/show'):
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                if method == 'GET' and name == 'invites':
                    return self.send_json(200, self.invites.list(member))
                if method == 'POST' and name == 'invites/note':
                    return self.send_json(200, self.invites.note(member, data))
                if method == 'POST' and name in ('invites/hide', 'invites/show'):
                    return self.send_json(200, self.invites.hide(member, data, name == 'invites/hide'))
            if name.startswith('meet/'):
                act = name[5:]
                try:
                    member, issuer = self.quiz._sender_conn(sess, self.bearer())
                except ApiError as err:            # a candidate without a cabinet joins a room by its link as a guest
                    if err.code != 'restricted' or act not in ('info', 'join', 'poll', 'leave', 'away', 'diag', 'rename', 'sitepage'):
                        raise
                    member, issuer = None, None
                if method == 'GET' and act == 'room':
                    return self.send_json(200, self.meet.room(member, issuer))
                if method == 'POST' and act == 'title':
                    return self.send_json(200, self.meet.set_title(member, issuer, data))
                if method == 'POST' and act == 'renew':
                    return self.send_json(200, self.meet.renew(member, issuer, data))
                if method == 'GET' and act == 'mine':
                    return self.send_json(200, self.meet.mine(member, issuer))
                if method == 'GET' and act == 'info':
                    return self.send_json(200, self.meet.info(member, issuer, data.get('code')))
                if method == 'POST' and act == 'diag':      # a meeting feature failed in someone's browser: one log line
                    now_h, ip = int(time.time() // 3600), self.client_ip()
                    seen = DIAG_SEEN.setdefault((ip, now_h), [0])
                    seen[0] += 1
                    if len(DIAG_SEEN) > 5000:
                        DIAG_SEEN.clear()
                    if seen[0] > 20:                          # at most 20 lines per address per hour
                        return self.send_json(200, {'ok': True})
                    sys.stderr.write('meet diag: ' + json.dumps({k: str(data.get(k, ''))[:300] for k in ('what', 'why', 'ua')},
                                                              ensure_ascii=False) + '\n')
                    return self.send_json(200, {'ok': True})
                if method == 'POST' and act == 'poll':       # with the site's build: a tab opened before an update asks to reload
                    return self.send_json(200, self.meet.poll(member, issuer, data) | {'build': app_build()})
                if method == 'POST' and act in ('create', 'join', 'poll', 'leave', 'away', 'end', 'remove', 'reopen', 'show', 'grant', 'cohost', 'cmd', 'rename', 'kick', 'site', 'sitepage'):
                    return self.send_json(200, getattr(self.meet, act)(member, issuer, data))
            if method == 'GET' and name == 'billing':
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.billing.status(member))
            if method == 'POST' and name == 'billing/checkout':
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.billing.checkout(member))
            if method == 'GET' and name == 'birthday':
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.birthday.status(member and member['id'], data))
            if method == 'POST' and name == 'birthday-seen':
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.birthday.mark_seen(member and member['id'], data))
            if method == 'GET' and name == 'notices':
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.notices.for_member(member and member['id']))
            if method == 'POST' and name == 'notices-shown':
                member, _ = self.quiz._sender_conn(sess, self.bearer())
                return self.send_json(200, self.notices.mark_shown(member and member['id'], data))
            if method == 'GET' and name == 'sponsor':
                return self.send_json(200, self.store.sponsor(data.get('ref')))
            if method == 'GET' and name == 'registrations':
                return self.send_json(200, self.store.registrations(sess, data))
            if method == 'POST' and name == 'owner-profile':
                return self.send_json(200, self.store.owner_profile(sess, data))
            if method == 'POST' and name == 'invitations':
                return self.send_json(200, self.store.create_invitation(sess, self.bearer(), data))
            if method == 'POST' and name == 'register':
                return self.send_json(200, self.store.register(data))
            if method == 'POST' and name == 'resume-registration':
                return self.send_json(200, self.store.resume_registration(data))
            if method == 'POST' and name == 'activate':
                return self.send_json(200, self.store.activate(data))
            if method == 'POST' and name == 'test-session' and self.cfg.test_mode:
                account = data.get('account')
                if not isinstance(account, str) or not account:
                    raise ApiError(400, 'badForm')
                token = self.store.create_session(account, data.get('admin') is True)
                return self.send_json(200, {'ok': True}, [self.session_cookie(token)])
        except ApiError as err:
            return self.send_json(err.status, {'error': err.code})
        except Exception as exc:  # pragma: no cover - logged, never leaked
            sys.stderr.write(f'API error on {name}: {exc!r}\n')
            return self.send_json(500, {'error': 'serviceError'})
        self.send_json(404, {'error': 'notFound'})

    # -------------------------------------------------------------- admin panel
    def admin_api(self, method, name, data):
        sess = self.store.session(self.cookie_token())
        if not sess:
            return self.send_json(401, {'error': 'restricted'})
        if not sess['admin']:
            return self.send_json(403, {'error': 'restricted'})
        acc, adm = sess['account'], self.admin
        m = re.match(r'^(members|invitations|lessons|materials)/([A-Za-z0-9\-]+)(?:/([a-z\-]+))?$', name)
        try:
            if method == 'GET':
                if name == 'stats':
                    return self.send_json(200, adm.stats())
                if name == 'owner':                      # the organiser profile of this admin account (or null)
                    return self.send_json(200, adm.owner(acc))
                if name == 'charts':
                    return self.send_json(200, self.learning.charts())
                if name == 'badge':
                    return self.send_json(200, dict(adm.badge(), newExams=self.exam.unseen(), newLinkRequests=self.linkpacks.unseen()))
                if name == 'link-requests':
                    return self.send_json(200, self.linkpacks.admin_requests(data))
                if name.startswith('link-packs/') and name[11:].isdigit():
                    return self.send_json(200, self.linkpacks.admin_member(int(name[11:])))
                if name == 'exam-results':
                    return self.send_json(200, self.exam.admin_attempts(data))
                if name.startswith('exam-results/') and name[13:].isdigit():
                    return self.send_json(200, self.exam.admin_attempt(int(name[13:])))
                if name == 'new-registrations':
                    return self.send_json(200, adm.new_registrations(data))
                if name == 'members':
                    return self.send_json(200, adm.members(data))
                if name == 'members.csv':
                    body = adm.members_csv()
                    return self._headers(200, 'text/csv; charset=utf-8', len(body),
                                         [('Cache-Control', 'no-store'),
                                          ('Content-Disposition', 'attachment; filename="istifadeciler.csv"')]) or self.wfile.write(body)
                if name == 'kb':
                    return self.send_json(200, self.sponsor.documents())
                if name.startswith('kb/') and name[3:].isdigit():
                    return self.send_json(200, self.sponsor.document(int(name[3:])))
                if name == 'sponsor-questions':
                    return self.send_json(200, self.sponsor.questions(data))
                if name == 'training-requests':
                    return self.send_json(200, self.training.admin_list(data))
                if name == 'training-pending':
                    return self.send_json(200, {'pending': self.training.admin_pending()})
                if name == 'sponsor-pending':
                    return self.send_json(200, {'pending': self.sponsor.pending()})
                if name == 'tree':
                    return self.send_json(200, adm.tree())
                if name == 'billing':
                    return self.send_json(200, self.billing.admin_view(data))
                if name == 'notices':
                    return self.send_json(200, self.notices.sent(data))
                if name == 'notices/recipients':
                    return self.send_json(200, self.notices.recipients(data))
                if name == 'invitations':
                    return self.send_json(200, adm.invitations(data))
                if name == 'lessons':
                    data = adm.lessons()
                    data['limits'] = {'video': self.cfg.max_video, 'material': self.cfg.max_material, 'cover': self.cfg.max_cover}
                    data['optimizing'] = ['/media/' + f for f in self.optimizer.pending()]
                    return self.send_json(200, data)
                if name == 'session':
                    return self.send_json(200, self.store.session_info(sess))
                if name == 'exam':
                    return self.send_json(200, self.exam.admin_view(data))
                if name == 'test-results':
                    return self.send_json(200, self.quiz.admin_results(data))
                if name.startswith('test-results/') and name[13:].isdigit():
                    return self.send_json(200, self.quiz.admin_result(int(name[13:])))
                if m and m.group(1) == 'members' and m.group(2).isdigit() and not m.group(3):
                    return self.send_json(200, dict(adm.member(int(m.group(2))), career=self.career.admin_get(int(m.group(2)))))
            elif method == 'POST':
                if name == 'kb/upload':
                    from urllib.parse import unquote
                    length = int(self.headers.get('Content-Length') or 0)
                    if length <= 0 or length > MAX_KB_FILE:
                        raise ApiError(413, 'tooLarge')
                    filename = unquote(self.headers.get('X-File-Name', '')).strip()[:200]
                    return self.send_json(200, self.sponsor.upload(filename, self.rfile.read(length), acc))
                if name == 'billing':
                    return self.send_json(200, self.billing.save_settings(data, acc))
                bm = re.match(r'^billing/(\d+)/extend$', name)
                if bm:
                    return self.send_json(200, self.billing.extend(int(bm.group(1)), data, acc))
                if name == 'notices':
                    return self.send_json(200, self.notices.send(data, acc))
                if name == 'notices/image':
                    from urllib.parse import unquote
                    stored, fname, _ = adm.save_upload(self.rfile, int(self.headers.get('Content-Length') or 0),
                                                       unquote(self.headers.get('X-File-Name', '')), COVER_EXT, self.cfg.max_cover)
                    return self.send_json(200, self.notices.add_image(stored, fname))
                nm = re.match(r'^notices/(\d+)/delete$', name)
                if nm:
                    return self.send_json(200, self.notices.delete(int(nm.group(1)), acc))
                if name == 'kb/text':
                    return self.send_json(200, self.sponsor.add_text(data, acc))
                if name == 'training-requests/seen':
                    return self.send_json(200, self.training.admin_seen())
                tm = re.match(r'^training-requests/(\d+)/delete$', name)
                if tm:
                    return self.send_json(200, self.training.admin_delete(int(tm.group(1)), acc))
                dm = re.match(r'^sponsor-questions/(\d+)/dismiss$', name)
                if dm:
                    return self.send_json(200, self.sponsor.dismiss(int(dm.group(1)), data, acc))
                rm = re.match(r'^sponsor-questions/(\d+)/reply$', name)
                if rm:
                    return self.send_json(200, self.sponsor.reply(int(rm.group(1)), data, acc))
                km = re.match(r'^kb/(\d+)/delete$', name)
                if km:
                    return self.send_json(200, self.sponsor.delete(int(km.group(1)), acc))
                if name == 'owner':                      # create the organiser profile right from the admin panel
                    body = dict(data, sponsorCode='', submissionKey='owner-' + secrets.token_hex(8), issuerKey=secrets.token_hex(32))
                    self.store.owner_profile(sess, body)
                    return self.send_json(200, adm.owner(acc))
                if name == 'new-registrations/seen':
                    return self.send_json(200, dict(adm.mark_seen(data), newExams=self.exam.unseen()))
                if name == 'link-requests/seen':
                    self.linkpacks.seen()
                    return self.send_json(200, dict(adm.badge(), newExams=self.exam.unseen(), newLinkRequests=0))
                lg = re.match(r'^link-packs/(\d+)/grant$', name)
                if lg:
                    rid = (data or {}).get('requestId')
                    return self.send_json(200, self.linkpacks.grant(int(lg.group(1)), acc, rid if isinstance(rid, int) else None))
                if name == 'exam-results/seen':
                    self.exam.admin_seen()
                    return self.send_json(200, dict(adm.badge(), newExams=0))
                if name == 'my-password':
                    return self.send_json(200, self.auth.admin_change(acc, data, self.cfg.admin_password))
                if name == 'invite':
                    # registration link issued as the owner's profile (root of the tree)
                    return self.send_json(200, self.store.create_invitation(sess, None, {'purpose': 'registration', 'requestKey': data.get('requestKey')}))
                if m and m.group(1) == 'members' and m.group(2).isdigit():
                    if not m.group(3):
                        return self.send_json(200, adm.update_member(int(m.group(2)), data, acc))
                    if m.group(3) == 'password':
                        return self.send_json(200, self.auth.admin_set(int(m.group(2)), data, acc))
                    if m.group(3) == 'delete':
                        return self.send_json(200, adm.delete_member(int(m.group(2)), acc))
                    if m.group(3) == 'progress':
                        return self.send_json(200, self.learning.admin_set(int(m.group(2)), data, acc))
                    if m.group(3) == 'career':
                        return self.send_json(200, self.career.admin_set(int(m.group(2)), data, acc))
                    if m.group(3) == 'access':
                        return self.send_json(200, self.store.create_invitation(
                            sess, None, {'purpose': 'access', 'memberId': int(m.group(2)), 'requestKey': data.get('requestKey')}))
                if m and m.group(1) == 'invitations' and m.group(2).isdigit() and m.group(3) == 'revoke':
                    return self.send_json(200, adm.revoke(int(m.group(2)), acc))
                if m and m.group(1) == 'materials' and m.group(2).isdigit() and m.group(3) == 'delete':
                    return self.send_json(200, adm.delete_material(int(m.group(2)), acc))
                if name == 'drafts/publish-all':
                    out = adm.publish_all(acc)
                    self.optimizer.requeue_used()
                    out['optimizing'] = ['/media/' + f for f in self.optimizer.pending()]
                    return self.send_json(200, out)
                dm = re.match(r'^drafts/(\d+)/(publish|delete)$', name)
                if dm:
                    fn = adm.publish_draft if dm.group(2) == 'publish' else adm.discard_draft
                    out = fn(int(dm.group(1)), acc)
                    self.optimizer.requeue_used()
                    out['optimizing'] = ['/media/' + f for f in self.optimizer.pending()]
                    return self.send_json(200, out)
                if m and m.group(1) == 'lessons':
                    key, action = m.group(2), m.group(3)
                    if action is None:
                        url = (data or {}).get('videoUrl', '')
                        if isinstance(url, str) and url.strip():     # a new link waits as a draft like an upload
                            if len(url) > 1000 or not re.match(r'^https?://\S+$', url.strip(), re.I):
                                raise ApiError(400, 'badForm')
                            return self.send_json(200, adm.add_draft('video', key, data.get('lang') or 'ru', acc, url=url.strip()))
                        return self.send_json(200, adm.set_video_url(key, data, acc))
                    if action == 'video-delete':
                        return self.send_json(200, adm.delete_video_file(key, acc, (data or {}).get('lang') or 'ru'))
                    if action == 'cover-delete':
                        return self.send_json(200, adm.delete_cover_file(key, acc, (data or {}).get('lang') or 'ru'))
                    if action in ('video', 'materials', 'cover'):
                        return self.upload(key, action, acc)
        except ApiError as err:
            return self.send_json(err.status, {'error': err.code})
        except Exception as exc:  # pragma: no cover
            sys.stderr.write(f'admin API error on {name}: {exc!r}\n')
            return self.send_json(500, {'error': 'serviceError'})
        self.send_json(404, {'error': 'notFound'})

    def upload(self, key, action, account):
        from urllib.parse import unquote
        filename = unquote(self.headers.get('X-File-Name', ''))
        length = int(self.headers.get('Content-Length') or 0)
        if key not in __import__('admin').MEDIA_KEYS:
            raise ApiError(404, 'notFound')
        lang = self.admin._cover_lang(self.headers.get('X-Lesson-Lang') or self.headers.get('X-Cover-Lang') or 'ru')
        kinds = {'video': (VIDEO_EXT, self.cfg.max_video), 'cover': (COVER_EXT, self.cfg.max_cover),
                 'materials': (MATERIAL_EXT, self.cfg.max_material)}
        upload_id = self.headers.get('X-Upload-Id')
        if upload_id:                                    # a big file in pieces (see Admin.save_chunk)
            try:
                offset, total = int(self.headers.get('X-Upload-Offset', '')), int(self.headers.get('X-Upload-Total', ''))
            except ValueError:
                raise ApiError(400, 'badFile')
            exts, limit = kinds[action]
            done = self.admin.save_chunk(self.rfile, length, filename, exts, limit, upload_id, offset, total)
            if done is None:
                return self.send_json(200, {'received': offset + length})
            stored, name, mime = done
            length = total
        if action == 'video':
            if not upload_id:
                stored, name, _ = self.admin.save_upload(self.rfile, length, filename, VIDEO_EXT, self.cfg.max_video)
            out = self.admin.add_draft('video', key, lang, account, file=stored, name=name)
            self.optimizer.enqueue(stored)                 # a light phone-friendly MP4 is made in the background
            out['optimizing'] = ['/media/' + f for f in self.optimizer.pending()]
            return self.send_json(200, out)
        if action == 'cover':
            if not upload_id:
                stored, name, _ = self.admin.save_upload(self.rfile, length, filename, COVER_EXT, self.cfg.max_cover)
            return self.send_json(200, self.admin.add_draft('cover', key, lang, account, file=stored, name=name))
        if not upload_id:
            stored, name, mime = self.admin.save_upload(self.rfile, length, filename, MATERIAL_EXT, self.cfg.max_material)
        return self.send_json(200, self.admin.add_draft('material', key, lang, account, file=stored, name=name, mime=mime, size=length))

    def send_catalog(self, path, query):
        try:
            status, ctype, body = self.catalog.get(path, query)
        except Exception as exc:  # catalogue host unreachable and nothing cached yet
            sys.stderr.write(f'catalogue fetch failed for {path}: {exc!r}\n')
            body = 'Каталог временно недоступен · Kataloq müvəqqəti əlçatan deyil'.encode('utf-8')
            return self._headers(502, 'text/plain; charset=utf-8', len(body), [('Cache-Control', 'no-store')]) or self.wfile.write(body)
        extra = [('Cache-Control', 'public, max-age=300')]
        if ctype.startswith('text/html'):
            # Catalogue scripts run in an isolated (opaque) origin: no access to Academy storage or cookies.
            # Safari (iPad) matches 'self' against that opaque origin and then blocks the catalogue's own CSS and JS,
            # so the site's origin is also named explicitly.
            me = "'self' " + self.site_origin()
            extra = [('Cache-Control', 'no-cache'), ('Content-Security-Policy',
                      f"default-src {me} data:; script-src {me} 'unsafe-inline'; style-src {me} 'unsafe-inline'; "
                      f"img-src {me} data: https:; font-src {me} data:; connect-src {me}; frame-ancestors 'self'; "
                      "sandbox allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms")]
        try:
            self._headers(status, ctype, len(body), extra)
            if self.command != 'HEAD':
                self.wfile.write(body)
        except (BrokenPipeError, ConnectionResetError):
            pass   # the browser closed the connection (e.g. a lazy image no longer needed)

    def send_media(self, stored):
        from urllib.parse import quote
        info = self.admin.media_info(stored) or self.notices.media_info(stored) or self.profile.media_info(stored)
        if not info:
            new = self.optimizer.replacement(stored) if re.fullmatch(r'[0-9a-f]{32}\.[a-z0-9]{2,5}', stored or '') else None
            if new:                                    # the original was converted into a light MP4 meanwhile
                return self._headers(302, 'text/plain', 0, [('Location', '/media/' + new), ('Cache-Control', 'no-store')])
            return self.send_json(404, {'error': 'notFound'})
        path, mime, name, inline = info
        size = path.stat().st_size
        start, end, status = 0, size - 1, 200
        rng = re.match(r'^bytes=(\d*)-(\d*)$', self.headers.get('Range', ''))
        if rng and (rng.group(1) or rng.group(2)):
            if rng.group(1):
                start = int(rng.group(1))
                end = min(int(rng.group(2)), size - 1) if rng.group(2) else size - 1
            else:
                start = max(size - int(rng.group(2)), 0)
            if start > end or start >= size:
                return self._headers(416, 'text/plain', 0, [('Content-Range', f'bytes */{size}')])
            status = 206
        disp = ('inline' if inline else 'attachment') + f"; filename*=UTF-8''{quote(name)}"
        st = path.stat()
        # validators: browsers keep parts of a video (byte ranges) in their cache only with them — lessons loaded ahead
        # in a meeting then play from the cache. Stored files never change (a new upload gets a new name).
        from email.utils import formatdate
        extra = [('Accept-Ranges', 'bytes'), ('Cache-Control', 'private, max-age=31536000, immutable'), ('Content-Disposition', disp),
                 ('ETag', f'"{st.st_size:x}-{int(st.st_mtime):x}"'), ('Last-Modified', formatdate(st.st_mtime, usegmt=True))]
        if status == 206:
            extra.append(('Content-Range', f'bytes {start}-{end}/{size}'))
        self._headers(status, mime, end - start + 1, extra)
        if self.command == 'HEAD':
            return
        with open(path, 'rb') as fh:
            fh.seek(start)
            left = end - start + 1
            try:
                while left:
                    chunk = fh.read(min(1 << 20, left))
                    if not chunk:
                        break
                    self.wfile.write(chunk)
                    left -= len(chunk)
            except (BrokenPipeError, ConnectionResetError):
                pass

    # -------------------------------------------------------------- sign-in
    def signin_page(self, target, error='', login='', status=200):
        body = SIGNIN_PAGE.format(
            return_to=html.escape(target, quote=True), login=html.escape(login, quote=True),
            error=f'<p class="err" role="alert">{html.escape(error)}</p>' if error else '')
        self.send_html(status, body.encode('utf-8'))

    def signin_post(self):
        try:
            form = parse_qs(self.read_body().decode('utf-8'))
        except (ApiError, UnicodeDecodeError):
            return self.signin_page('/academy', 'Sorğu səhvdir.', status=400)
        login = (form.get('login') or [''])[0].strip()
        password = (form.get('password') or [''])[0]
        target = safe_return((form.get('return_to') or [None])[0])
        if self.auth._limited('admin:' + self.client_ip()):
            return self.signin_page(target, 'Çox cəhd edildi. 15 dəqiqə sonra yenidən yoxlayın.', login, 429)
        admin = hmac.compare_digest(login, self.cfg.admin_account) and self.auth.admin_ok(login, password, self.cfg.admin_password)
        user = login in self.cfg.users and hmac.compare_digest(password, self.cfg.users[login])
        if not (admin or user):
            self.auth._fail('admin:' + self.client_ip())
            time.sleep(0.6)
            return self.signin_page(target, 'Login və ya parol yanlışdır.', login, 401)
        token = self.store.create_session(login, admin)
        self.redirect(target, [self.session_cookie(token)] + (self.preview_cookie() if admin else []))


def make_handler(cfg: Config):
    if not APP_FILE.exists():
        raise SystemExit('public/academy.html is missing - run: python3 -I tools/build_frontend.py')
    cfg.db.parent.mkdir(parents=True, exist_ok=True)
    store = Store(cfg.db, cfg.page_size)
    admin = Admin(cfg.db, cfg.media_dir)
    quiz = Quiz(cfg.db)   # learning is attached below
    catalog = CatalogProxy(cfg.products_url, cfg.db.parent / 'catalog-cache')
    sponsor = Sponsor(cfg.db)
    notices = Notices(cfg.db, cfg.media_dir)
    birthday = Birthday(cfg.db, APP_FILE.parent)
    billing = Billing(cfg.db, cfg.billing_env, cfg.public_url)
    profile = Profile(cfg.db, cfg.media_dir, admin)
    learning = Learning(cfg.db, cfg.test_mode)
    exam = Exam(cfg.db, learning)
    linkpacks = LinkPacks(cfg.db)
    learning.exam = exam
    quiz.learning = learning
    prodshare = ProdShare(cfg.db, quiz)
    career = Career(cfg.db)
    training = Training(cfg.db)
    mstore = MemberStore(cfg.db)
    optimizer = VideoOptimizer(cfg.db, cfg.media_dir)
    optimizer.start()
    invites = Invites(cfg.db, learning)
    auth = MemberAuth(cfg.db)
    meet = Meet(cfg.db, cfg.meet_env)
    handler = type('BoundHandler', (Handler,), {'cfg': cfg, 'store': store, 'admin': admin, 'quiz': quiz,
                                                'catalog': catalog, 'sponsor': sponsor, 'notices': notices,
                                                'birthday': birthday, 'billing': billing, 'profile': profile,
                                                'invites': invites, 'learning': learning, 'auth': auth, 'mstore': mstore,
                                                'optimizer': optimizer, 'exam': exam, 'linkpacks': linkpacks, 'meet': meet,
                                                'prodshare': prodshare, 'career': career, 'training': training})
    return handler


class AcademyServer(ThreadingHTTPServer):
    # many people at once (meetings poll every second): the default queue of 5 waiting connections refused visitors
    request_queue_size = 512


def make_server(cfg: Config) -> ThreadingHTTPServer:
    handler = make_handler(cfg)
    server = AcademyServer((cfg.host, cfg.port), handler)
    server.daemon_threads = True
    return server


def main():
    cfg = Config()
    server = make_server(cfg)
    print(f'TTS Akademiya: {cfg.public_url}/academy  (DB: {cfg.db})', flush=True)
    if cfg.generated_password:
        print(f'ACADEMY_ADMIN_PASSWORD təyin edilməyib. Bu sessiya üçün admin: {cfg.admin_account} / {cfg.admin_password}', flush=True)
    if cfg.test_mode:
        print('DİQQƏT: test rejimi aktivdir (POST /api/academy/test-session). Real yerləşdirmədə söndürün.')
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()


if __name__ == '__main__':
    main()
