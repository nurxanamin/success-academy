"""Serve the TTS International product catalogue through the Academy at /catalog/...

* Live data: pages and files are fetched from the catalogue host and cached on disk
  (pages 10 min, files 24 h). If the host is down, the last cached copy is served.
* Academy look: a theme stylesheet recolours the dark catalogue to the Academy turquoise/white.
* Azerbaijani: the catalogue's own AZ version still has Turkish UI text and a few Turkish
  descriptions; they are completed here, and an AZ button is added to its language switcher.
* Card labels: app.js hard-codes Turkish labels for every language; they are localised.
* Ukrainian and Georgian: the catalogue has no such versions, so they are built from the Russian page with the
  translation maps in server/catalog_i18n/<lang>.json (Russian text -> translation). Texts added to the catalogue
  later stay in Russian until they are added to the maps.
* Only the configured catalogue host is ever contacted, and only for page/asset paths.
"""
from __future__ import annotations

import hashlib
import html as htmllib
import json
import re
import threading
import time
import urllib.error
import urllib.request
from pathlib import Path
from urllib.parse import urlsplit

LANG_LABELS = {'ka': 'GEO', 'kk': 'KZ', 'ky': 'KG'}   # language button labels; the language codes stay

PAGE_RE = re.compile(r'^([a-z]{2})/([a-z]{2})$')
ASSET_RE = re.compile(r'^(assets|media|cdn-cgi)/[A-Za-z0-9._~/-]{1,300}$')
PAGE_TTL, ASSET_TTL = 600, 86400
TYPES = {'.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.png': 'image/png',
         '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.svg': 'image/svg+xml',
         '.gif': 'image/gif', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.woff': 'font/woff', '.pdf': 'application/pdf'}

# ---------------------------------------------------------------- Azerbaijani completion
# Short UI texts: replaced only as whole text nodes or attribute values.
AZ_UI = {
    'TTS International · Ürün Kataloğu': 'TTS International · Məhsul kataloqu',
    'transdermal': 'Transdermal', 'Kosmetik': 'Kosmetika', 'içkilər': 'İçkilər', 'Teknoloji': 'Texnologiya',
    'İletişim': 'Əlaqə', 'Ülke seç': 'Ölkə seçin',
    'Türkiye': 'Türkiyə', 'Rusya': 'Rusiya', 'Azerbaycan': 'Azərbaycan', 'Kazakistan': 'Qazaxıstan',
    'Kırgızistan': 'Qırğızıstan', 'Özbekistan': 'Özbəkistan', 'Avusturya': 'Avstriya',
    'Sertifikalar & Analizler': 'Sertifikatlar və analizlər', 'Sertifikalar &amp; Analizler': 'Sertifikatlar və analizlər',
    'Belgeyi görmek için tıklayın': 'Sənədə baxmaq üçün klikləyin',
    'ISO 9001 belgesini aç': 'ISO 9001 sertifikatını aç', 'ISO 13485 belgesini aç': 'ISO 13485 sertifikatını aç',
    'Belgeyi Gör': 'Sənədə bax', 'Transdermal kontrollü emilim kesiti': 'Transdermal nəzarətli sorulmanın kəsiyi',
    'Ürünler': 'Məhsullar', 'Ürün, fayda ya da içerik ara…': 'Məhsul, fayda və ya tərkib axtarın…',
    'Ürün ara': 'Məhsul axtar', 'Aramanla eşleşen ürün bulunamadı.': 'Axtarışınıza uyğun məhsul tapılmadı.',
    'Probiyotik cilt florası dengesi': 'Dəri florasının probiotik balansı',
    'Probiyotik yüzey hijyeni dengesi': 'Səth gigiyenasının probiotik balansı',
    'Kapat': 'Bağla', 'Belge görüntüleyici': 'Sənədə baxış', 'Belge': 'Sənəd', 'Adres': 'Ünvan',
    '© 2026 TTS International · Dijital Ürün Kataloğu. Tüm hakları saklıdır.':
        '© 2026 TTS International · Rəqəmsal məhsul kataloqu. Bütün hüquqlar qorunur.',
}
_HARICI = ('Yalnız xarici istifadə üçündür. Gözlə təmasdan qaçının; təmas olarsa bol su ilə yaxalayın. '
           'Qıcıqlanma olarsa istifadəni dayandırın. Uşaqların əli çatmayan, sərin və quru yerdə saxlayın.')
# Longer texts inside product data: replaced wherever they occur.
AZ_TEXT = {
    'Bezi hafifçe nemlendirip yüzeyi siliniz, ardından kuru yüzüyle parlatınız. Kullanım sonrası suyla durulayıp kurumaya bırakınız.':
        'Parçanı yüngülcə nəmləndirib səthi silin, sonra quru tərəfi ilə parıldadın. İstifadədən sonra su ilə yaxalayıb qurumağa qoyun.',
    'Cildi nemlendirerek kuruluğu azaltır': 'Dərini nəmləndirərək quruluğu azaldır',
    'Clean Star Çok Amaçlı Temizleyici': 'Clean Star çoxməqsədli təmizləyici',
    'Ellerinizi nazikçe temizlemeye yardımcı olur': 'Əllərinizi zərifcə təmizləməyə kömək edir',
    'Foam Fusion Yüz Temizleme Köpüğü': 'Foam Fusion üz təmizləmə köpüyü',
    'Fırçaya nohut tanesi kadar ürün alarak günde 2 kez fırçalayınız. Yutmadan kullanınız; 6 yaş altı çocuklarda yetişkin gözetimi önerilir.':
        'Fırçaya noxud dənəsi qədər məhsul götürüb gündə 2 dəfə dişlərinizi fırçalayın. Udmadan istifadə edin; 6 yaşdan kiçik uşaqlarda böyüklərin nəzarəti tövsiyə olunur.',
    'Glowia Anti Blemish Serum · Leke ve Kusur Karşıtı Serum': 'Glowia Anti Blemish Serum · Ləkə və qüsurlara qarşı serum',
    'Günlük kullanımda hijyen desteği sağlar': 'Gündəlik istifadədə gigiyenaya dəstək verir',
    'Next Home Çok Amaçlı Temizleyici Köpük': 'Next Home çoxməqsədli təmizləyici köpük',
    'Niva Cilt Bakım Kremi': 'Niva dəriyə qulluq kremi',
    'Niva Yüz Temizleme Jeli': 'Niva üz təmizləmə geli',
    'Temiz ve kuru cilde, göz ve dudak çevresinden kaçınarak ince ve eşit bir tabaka hâlinde uygulayınız. Yaklaşık 10 dakika beklettikten sonra ılık suyla durulayınız. Cildinizin ihtiyacına göre haftada 2–3 kez kullanınız.':
        'Təmiz və quru dəriyə, göz və dodaq ətrafından qaçınaraq nazik və bərabər qatla çəkin. Təxminən 10 dəqiqə saxladıqdan sonra ilıq su ilə yaxalayın. Dərinizin ehtiyacına görə həftədə 2–3 dəfə istifadə edin.',
    'Temizlenmiş cilde günde bir veya iki kez, kusur görülen bölgelere ince bir tabaka hâlinde uygulayınız. Gündüz kullanımında güneş koruyucu ile birlikte kullanınız.':
        'Təmizlənmiş dəriyə gündə bir və ya iki dəfə, qüsur olan nahiyələrə nazik qatla çəkin. Gündüz günəşdən qoruyucu vasitə ilə birlikdə istifadə edin.',
    'Temizlenmiş ve kurulanmış cilde sabah ve akşam birkaç damla uygulayınız. Göz çevresi dâhil tüm yüze parmak uçlarınızla nazikçe yedirip emilmesini bekleyiniz. Ardından nemlendiricinizi kullanabilirsiniz.':
        'Təmizlənmiş və qurulanmış dəriyə səhər və axşam bir neçə damcı çəkin. Göz ətrafı daxil bütün üzə barmaq uclarınızla zərifcə yedirin və hopmasını gözləyin. Sonra nəmləndiricinizdən istifadə edə bilərsiniz.',
    'Wuundy Niva Kil Maskesi · Kaolin Kili ile Arındırıcı Bakım · 100 ml': 'Wuundy Niva gil maskası · Kaolin gili ilə təmizləyici qulluq · 100 ml',
    'Yalnızca harici kullanım içindir. Göz ile temasından kaçınınız; temas hâlinde bol suyla durulayınız. Tahriş oluşursa kullanımı bırakınız. Çocukların ulaşamayacağı, serin ve kuru bir yerde saklayınız. Salisilik asit içerir; ilk kullanımdan önce küçük bir alanda deneyiniz.':
        _HARICI + ' Salisil turşusu var; ilk istifadədən əvvəl kiçik bir sahədə sınayın.',
    'Yalnızca harici kullanım içindir. Göz ile temasından kaçınınız; temas hâlinde bol suyla durulayınız. Tahriş oluşursa kullanımı bırakınız. Çocukların ulaşamayacağı, serin ve kuru bir yerde saklayınız.': _HARICI,
    'Yalnızca harici kullanım içindir. Gözle temasından kaçınınız; temas hâlinde bol suyla durulayınız. Tahriş oluşursa kullanmayı bırakınız. Çocukların ulaşamayacağı, serin ve kuru bir yerde saklayınız.': _HARICI,
    'Çamaşır suyu ve yumuşatıcı ile yıkamayınız, ütülemeyiniz.': 'Ağardıcı və yumşaldıcı ilə yumayın, ütüləməyin.',
    'Contributes to healthy fat metabolism.': 'Sağlam yağ mübadiləsinə töhfə verir.',
    'tatlandırıcı': 'şirinləşdirici',
}
# Labels hard-coded in Turkish inside app.js (same file for every language).
JS_LABELS = {
    "ürün)</div>": {'az': 'məhsul)</div>', 'ru': 'шт.)</div>', 'en': 'products)</div>', 'uk': 'шт.)</div>', 'ka': 'ც.)</div>', 'uz': 'ta)</div>', 'kk': 'дана)</div>', 'mn': 'ш)</div>', 'ky': 'даана)</div>'},
    " ürün</div>": {'az': ' məhsul</div>', 'ru': ' шт.</div>', 'en': ' products</div>', 'uk': ' шт.</div>', 'ka': ' ც.</div>', 'uz': ' ta</div>', 'kk': ' дана</div>', 'mn': ' ш</div>', 'ky': ' даана</div>'},
    "Paket İçeriği (": {'az': 'Paketin tərkibi (', 'ru': 'Состав набора (', 'en': 'Package contents (', 'uk': 'Склад набору (', 'ka': 'ნაკრების შემადგენლობა (', 'uz': 'To‘plam tarkibi (', 'kk': 'Жиынтық құрамы (', 'mn': 'Багцын бүрэлдэхүүн (', 'ky': 'Топтомдун курамы ('},
    ">Faydalar<": {'az': '>Faydaları<', 'ru': '>Польза<', 'en': '>Benefits<', 'uk': '>Користь<', 'ka': '>სარგებელი<', 'uz': '>Foydasi<', 'kk': '>Пайдасы<', 'mn': '>Ашиг тус<', 'ky': '>Пайдасы<'},
    "İçerik Detayları": {'az': 'Tərkib haqqında', 'ru': 'Состав подробно', 'en': 'Ingredient details', 'uk': 'Склад докладно', 'ka': 'შემადგენლობა დეტალურად', 'uz': 'Tarkib batafsil', 'kk': 'Құрамы толық', 'mn': 'Найрлагын дэлгэрэнгүй', 'ky': 'Курамы толук'},
    ">İncele<": {'az': '>Ətraflı<', 'ru': '>Подробнее<', 'en': '>View<', 'uk': '>Детальніше<', 'ka': '>დეტალურად<', 'uz': '>Batafsil<', 'kk': '>Толығырақ<', 'mn': '>Дэлгэрэнгүй<', 'ky': '>Толугураак<'},
    ">İçeriği Gör<": {'az': '>Tərkibə bax<', 'ru': '>Смотреть состав<', 'en': '>See contents<', 'uk': '>Переглянути склад<', 'ka': '>შემადგენლობის ნახვა<', 'uz': '>Tarkibni ko‘rish<', 'kk': '>Құрамын көру<', 'mn': '>Найрлага харах<', 'ky': '>Курамын көрүү<'},
    "<b>Uyarı.</b>": {'az': '<b>Xəbərdarlıq.</b>', 'ru': '<b>Внимание.</b>', 'en': '<b>Warning.</b>', 'uk': '<b>Увага.</b>', 'ka': '<b>ყურადღება.</b>', 'uz': '<b>Diqqat.</b>', 'kk': '<b>Назар аударыңыз.</b>', 'mn': '<b>Анхааруулга.</b>', 'ky': '<b>Көңүл буруңуз.</b>'},
    "<b>Kullanım.</b>": {'az': '<b>İstifadə qaydası.</b>', 'ru': '<b>Применение.</b>', 'en': '<b>How to use.</b>', 'uk': '<b>Застосування.</b>', 'ka': '<b>გამოყენება.</b>', 'uz': '<b>Qo‘llanilishi.</b>', 'kk': '<b>Қолданылуы.</b>', 'mn': '<b>Хэрэглэх заавар.</b>', 'ky': '<b>Колдонулушу.</b>'},
    ">Avantajlı Paket<": {'az': '>Sərfəli paket<', 'ru': '>Выгодный набор<', 'en': '>Value pack<', 'uk': '>Вигідний набір<', 'ka': '>ხელსაყრელი ნაკრები<', 'uz': '>Foydali to‘plam<', 'kk': '>Тиімді жиынтық<', 'mn': '>Хэмнэлттэй багц<', 'ky': '>Пайдалуу топтом<'},
    ">AVANTAJLI PAKET<": {'az': '>SƏRFƏLİ PAKET<', 'ru': '>ВЫГОДНЫЙ НАБОР<', 'en': '>VALUE PACK<', 'uk': '>ВИГІДНИЙ НАБІР<', 'ka': '>ხელსაყრელი ნაკრები<', 'uz': '>FOYDALI TO‘PLAM<', 'kk': '>ТИІМДІ ЖИЫНТЫҚ<', 'mn': '>ХЭМНЭЛТТЭЙ БАГЦ<', 'ky': '>ПАЙДАЛУУ ТОПТОМ<'},
    ">HEDİYE<": {'az': '>HƏDİYYƏ<', 'ru': '>ПОДАРОК<', 'en': '>GIFT<', 'uk': '>ПОДАРУНОК<', 'ka': '>საჩუქარი<', 'uz': '>SOVG‘A<', 'kk': '>СЫЙЛЫҚ<', 'mn': '>БЭЛЭГ<', 'ky': '>БЕЛЕК<'},
    "Bu ülkede bu kategoride henüz ürün bulunmuyor.": {
        'az': 'Bu ölkədə bu kateqoriyada hələ məhsul yoxdur.', 'ru': 'В этой стране в этой категории пока нет товаров.',
        'en': 'No products in this category for this country yet.',
        'uk': 'У цій країні в цій категорії поки немає товарів.', 'ka': 'ამ ქვეყანაში ამ კატეგორიაში პროდუქტები ჯერ არ არის.', 'uz': 'Bu mamlakatda ushbu toifada hozircha mahsulot yo‘q.', 'kk': 'Бұл елде бұл санатта әзірге өнім жоқ.', 'mn': 'Энэ улсад энэ ангилалд одоогоор бүтээгдэхүүн алга.', 'ky': 'Бул өлкөдө бул категорияда азырынча өнүм жок.'},
    "Geçici olarak stokta yok": {'az': 'Müvəqqəti olaraq stokda yoxdur', 'ru': 'Временно нет в наличии', 'en': 'Temporarily out of stock',
                                 'uk': 'Тимчасово немає в наявності', 'ka': 'დროებით არ არის მარაგში', 'uz': 'Vaqtincha mavjud emas', 'kk': 'Уақытша қоймада жоқ', 'mn': 'Түр хугацаанд дууссан', 'ky': 'Убактылуу жок'},
    "Çok yakında tekrar satışta": {'az': 'Tezliklə yenidən satışda', 'ru': 'Скоро снова в продаже', 'en': 'Back in stock soon',
                                   'uk': 'Незабаром знову в продажу', 'ka': 'მალე კვლავ გაიყიდება', 'uz': 'Tez orada yana sotuvda', 'kk': 'Жақында қайта сатылымда', 'mn': 'Удахгүй дахин зарагдана', 'ky': 'Жакында кайра сатыкта'},
}
NAV_LABELS = {
    '>Teknoloji</a>': {'en': '>Technology</a>', 'ru': '>Технология</a>', 'az': '>Texnologiya</a>'},
    '>İletişim</a>': {'en': '>Contact</a>', 'ru': '>Контакты</a>', 'az': '>Əlaqə</a>'},
}
# Languages the catalogue does not have, built from its Russian page (server/catalog_i18n/<lang>.json).
BUILT_LANGS = ('uk', 'ka', 'uz', 'kk', 'mn', 'ky')
_MAPS = {}


def translation_map(lang: str) -> dict:
    if lang not in _MAPS:
        f = Path(__file__).resolve().parent / 'catalog_i18n' / f'{lang}.json'
        try:
            _MAPS[lang] = json.loads(f.read_text(encoding='utf-8'))
        except (OSError, ValueError):
            _MAPS[lang] = {}
    return _MAPS[lang]


def translate_page(html: str, lang: str) -> str:
    """Russian catalogue page -> the built language: product data (window.__DATA__), text and attributes."""
    m = translation_map(lang)
    if not m:
        return html
    tr = lambda t: m.get(t.strip(), t) if isinstance(t, str) and t.strip() else t

    def walk(x):
        if isinstance(x, str):
            return tr(x)
        if isinstance(x, list):
            return [walk(v) for v in x]
        if isinstance(x, dict):                     # ingredient name -> description: the names are keys
            return {m.get(k, k): walk(v) for k, v in x.items()}
        return x

    k = html.find('window.__DATA__')
    if k >= 0:
        start = html.find('{', k)
        try:
            data, end = json.JSONDecoder().raw_decode(html, start)
            html = html[:start] + json.dumps(walk(data), ensure_ascii=False).replace('</', '<\\/') + html[end:]
        except ValueError:
            pass

    def text(mt):
        raw = mt.group(1)
        t = htmllib.unescape(raw).strip()
        if t not in m:
            return mt.group(0)
        lead, trail = raw[:len(raw) - len(raw.lstrip())], raw[len(raw.rstrip()):]
        return '>' + lead + htmllib.escape(m[t], quote=False) + trail + '<'

    def attr(mt):
        t = htmllib.unescape(mt.group(2)).strip()
        return mt.group(0) if t not in m else f'{mt.group(1)}{htmllib.escape(m[t], quote=True)}"'

    html = re.sub(r'>([^<>]+)<', text, html)
    html = re.sub(r'((?:alt|title|aria-label|placeholder|content)=")([^"]+)"', attr, html)
    return re.sub(r'<html lang="[a-z-]*"', f'<html lang="{lang}"', html, count=1)


# The animated network in the hero is drawn for a dark background; use Academy turquoise.
JS_COLOURS = {"rgba(120,200,255,.9)": "rgba(0,148,158,.55)", "rgba(70,150,235,": "rgba(0,116,124,"}

THEME_CSS = """/* Academy theme for the TTS International catalogue (served by the Academy). */
:root,*,*::before,*::after{
  --bg:#f7f9f9!important;--bg-2:#ffffff!important;--panel:#ffffff!important;--panel-2:#f0f9f8!important;
  --ink:#191e1f!important;--muted:#586666!important;--faint:#7a8c8c!important;--line:#dce5e4!important;
  --acc:#00949e!important;--acc-2:#00747c!important;--acc-deep:#00585e!important;--plexus:#00949e!important;
  --glow:rgba(0,148,158,.22)!important;--lime:#00949e!important;--lime-2:#00747c!important;--gold:#00747c!important}
html,body{background:#f7f9f9!important;color:#191e1f!important}
::selection{background:#b9e6e6;color:#103b3d}
header.top{background:rgba(255,255,255,.95)!important;border-bottom:1px solid #dce5e4!important;box-shadow:0 6px 24px rgba(23,60,59,.07)}
header.top a,header.top .mainnav a{color:#00585e!important}
header.top .langsw a.on{background:#00747c!important;color:#fff!important;border-radius:8px}
.countrysel,.countrysel select{background:#fff!important;color:#00585e!important;border-color:#dce5e4!important}
.hero{background:radial-gradient(1100px 520px at 50% 30%,#e4f5f4 0%,#f7f9f9 70%)!important}
.hero h1,.hero-in h1{color:#00585e!important;-webkit-text-fill-color:#00585e!important;text-shadow:none!important}
.chips a{background:#fff!important;border:1px solid #9acfd0!important;color:#00585e!important}
.chips a:hover{background:#e4f5f4!important}
.stat,.certs li,.certcard,.advlist li,.note{background:#fff!important;border-color:#dce5e4!important;color:#191e1f!important;box-shadow:0 10px 30px rgba(23,60,59,.06)}
.search input{background:#fff!important;border-color:#9acfd0!important;color:#191e1f!important}
.search input::placeholder{color:#7a8c8c!important}
.card{background:#fff!important;border:1px solid #dce5e4!important;box-shadow:0 12px 35px rgba(23,60,59,.08)!important}
.card:hover{border-color:#00949e!important}
.card .ph,.m-ph{background:#f0f9f8!important}
.tech,.bio,.cat-kozmetik,.cat-temizlik{background:#f7f9f9!important}
section:nth-of-type(even){background-color:#ffffff}
.bal-row{background:#e4f5f4!important}
.modal .backdrop{background:rgba(11,35,36,.45)!important}
.sheet{background:#fff!important;color:#191e1f!important;border:1px solid #dce5e4!important}
.sheet .x,.lb-x{background:#fff!important;color:#00585e!important;border:1px solid #dce5e4!important}
.lb-back{background:rgba(11,35,36,.82)!important}
.ct-thumb{background:#fff!important}
footer{background:#00585e!important;color:#e0f2f0!important}
footer a{color:#fff!important}
/* Header: the logo keeps its proportions and the bar wraps neatly in narrow frames (the cabinet embed). */
header.top .wrap{height:auto!important;min-height:66px;flex-wrap:wrap;row-gap:6px;padding-top:8px;padding-bottom:8px}
header.top .brand{flex:0 0 auto}
header.top .brand img{height:32px!important;width:auto!important;max-width:none!important;flex:0 0 auto;object-fit:contain;aspect-ratio:auto}
header.top nav.mainnav{flex-wrap:nowrap;align-items:center}
header.top nav.mainnav a{white-space:nowrap}
header.top .regionbar{flex:0 0 auto}
.hero .mark{width:auto!important;object-fit:contain}
@media (max-width:1760px){
  header.top .regionbar{width:100%;margin-left:0;justify-content:space-between;order:3}
}
@media (max-width:640px){
  header.top .langsw{flex-wrap:wrap;justify-content:flex-end}
}
"""


class CatalogProxy:
    def __init__(self, upstream: str, cache_dir: Path, fetch=None):
        parts = urlsplit(upstream)
        self.base = f'{parts.scheme}://{parts.netloc}'
        self.cache = cache_dir
        self.cache.mkdir(parents=True, exist_ok=True)
        self._fetch = fetch or self._http_get
        self._lock = threading.Lock()

    # ------------------------------------------------------------ fetching & cache
    def _http_get(self, url: str):
        req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0 (TTS Academy catalogue)', 'Accept': '*/*'})
        with urllib.request.urlopen(req, timeout=15) as res:
            return res.status, res.headers.get('Content-Type', ''), res.read(20 * 1024 * 1024)

    def _cached(self, path: str, ttl: int):
        key = hashlib.sha256(path.encode()).hexdigest()
        body_file, meta_file = self.cache / (key + '.bin'), self.cache / (key + '.json')
        meta = None
        if meta_file.exists() and body_file.exists():
            try:
                meta = json.loads(meta_file.read_text())
            except ValueError:
                meta = None
        if meta and time.time() - meta['at'] < ttl:
            return meta['type'], body_file.read_bytes()
        try:
            status, ctype, body = self._fetch(self.base + '/' + path)
            if status != 200:
                raise urllib.error.HTTPError(path, status, 'upstream', None, None)
        except Exception:
            if meta:                                   # host down: serve the last good copy
                return meta['type'], body_file.read_bytes()
            raise
        with self._lock:
            tmp = body_file.with_suffix('.tmp')
            tmp.write_bytes(body)
            tmp.replace(body_file)
            meta_file.write_text(json.dumps({'at': time.time(), 'type': ctype, 'path': path}))
        return ctype, body

    # ------------------------------------------------------------ public
    def get(self, path: str, query: str = ''):
        """(status, content_type, body) for /catalog/<path>."""
        if path == '_theme.css':
            return 200, 'text/css; charset=utf-8', THEME_CSS.encode('utf-8')
        page = PAGE_RE.match(path)
        if page:
            # Ukrainian and Georgian are built from the Russian page
            source = f'{page.group(1)}/ru' if page.group(2) in BUILT_LANGS else path
            ctype, body = self._cached(source, PAGE_TTL)
            return 200, 'text/html; charset=utf-8', self.page(body.decode('utf-8', 'replace'), page.group(1), page.group(2)).encode('utf-8')
        if ASSET_RE.match(path) and '..' not in path:
            ctype, body = self._cached(path, ASSET_TTL)
            ext = Path(path).suffix.lower()
            if ext == '.css':
                body = re.sub(rb'url\((["\']?)/(?!/)', rb'url(\1/catalog/', body)
            if path == 'assets/js/app.js':
                lang = query if query in ('az', 'ru', 'en') + BUILT_LANGS else ''
                body = self.app_js(body.decode('utf-8', 'replace'), lang).encode('utf-8')
            return 200, TYPES.get(ext, ctype or 'application/octet-stream'), body
        return 404, 'text/plain; charset=utf-8', b'not found'

    # ------------------------------------------------------------ transforms
    @staticmethod
    def app_js(js: str, lang: str) -> str:
        for old, new in JS_COLOURS.items():
            js = js.replace(old, new)
        if lang:
            for old, by_lang in JS_LABELS.items():
                js = js.replace(old, by_lang.get(lang, old))
        return js

    @staticmethod
    def page(html: str, region: str, lang: str) -> str:
        # keep every link, image and data path inside the Academy
        html = re.sub(r'((?:href|src|value|action|poster)=")/(?!/)', r'\1/catalog/', html)
        html = re.sub(r'(["\'])/(media|assets)/', r'\1/catalog/\2/', html)
        html = html.replace('url(/', 'url(/catalog/')
        # the language goes to the script as its query (the catalogue adds a version query like "?v=20260916a")
        html = re.sub(r'src="/catalog/assets/js/app\.js(?:\?[^"]*)?"', f'src="/catalog/assets/js/app.js?{lang}"', html)
        html = html.replace('</head>', '<link rel="stylesheet" href="/catalog/_theme.css">\n</head>', 1)
        if lang == 'az':
            for old, new in AZ_TEXT.items():
                html = html.replace(old, new)
            for old, new in AZ_UI.items():
                html = re.sub(r'>(\s*)' + re.escape(old) + r'(\s*)<', lambda m: f'>{m.group(1)}{new}{m.group(2)}<', html)
                html = re.sub(r'((?:alt|title|aria-label|placeholder)=")' + re.escape(old) + '"', lambda m: f'{m.group(1)}{new}"', html)
        for old, by_lang in NAV_LABELS.items():          # Turkish menu items left in the EN/RU/AZ pages
            if lang in by_lang:
                html = html.replace(old, by_lang[lang])
        if lang in BUILT_LANGS:
            html = translate_page(html, lang)
            html = re.sub(r'(<div class="langsw">.*?</div>)', lambda m: m.group(1).replace(' class="on"', ' class=""'),
                          html, count=1, flags=re.S)
        # AZ and the built-language buttons in the language switcher (the catalogue lists only TR, EN, RU)
        # Georgian, Kazakh and Kyrgyz buttons show GEO, KZ, KG (as everywhere on the site)
        for extra in ('az',) + BUILT_LANGS:
            if f'href="/catalog/{region}/{extra}"' not in html.split('class="langsw"', 1)[-1][:900]:
                html = re.sub(r'(<div class="langsw">.*?)(\s*</div>)',
                              lambda m: m.group(1) + f'\n  <a href="/catalog/{region}/{extra}" class="{"on" if lang == extra else ""}">'
                              f'{LANG_LABELS.get(extra, extra.upper())}</a>' + m.group(2), html, count=1, flags=re.S)
        return html
