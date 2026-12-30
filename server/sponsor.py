"""Virtual Sponsor: a knowledge base built from the Academy lectures and a search that answers questions from it.

Works fully offline (standard library only):
  * lectures are uploaded as .docx / .pptx / .txt / .md (or pasted as text) and split into short fragments;
  * a question is matched against the fragments with BM25 ranking over lightly stemmed words
    (Russian, Azerbaijani, Turkish, English);
  * the member receives only the answer text: no lecture titles, sources or related fragments (those stay in the admin panel);
  * every question is logged, so the admin sees what was asked and which questions found no answer.
"""
from __future__ import annotations

import io
import json
import math
import re
import threading
import time
import zipfile
from collections import Counter
from pathlib import Path
from xml.etree import ElementTree as ET

from store import ApiError, connect, now_iso, transaction, fold

KB_EXT = {'docx', 'pptx', 'txt', 'md', 'jsonl'}
MAX_QUESTION = 500
MAX_DOC_CHARS = 2_000_000
CHUNK_TARGET = 900          # characters per fragment (soft limit)
CHUNK_MAX = 1400

SCHEMA = """
CREATE TABLE IF NOT EXISTS kb_docs (
  id          INTEGER PRIMARY KEY AUTOINCREMENT,
  title       TEXT NOT NULL,
  source_name TEXT NOT NULL DEFAULT '',
  chars       INTEGER NOT NULL DEFAULT 0,
  created_at  TEXT NOT NULL,
  updated_at  TEXT NOT NULL
);
CREATE TABLE IF NOT EXISTS kb_chunks (
  id      INTEGER PRIMARY KEY AUTOINCREMENT,
  doc_id  INTEGER NOT NULL REFERENCES kb_docs(id) ON DELETE CASCADE,
  ord     INTEGER NOT NULL,
  heading TEXT NOT NULL DEFAULT '',
  text    TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS kb_chunks_doc ON kb_chunks(doc_id, ord);
CREATE TABLE IF NOT EXISTS sponsor_questions (
  id        INTEGER PRIMARY KEY AUTOINCREMENT,
  at        TEXT NOT NULL,
  asker     TEXT NOT NULL,
  member_id INTEGER,
  question  TEXT NOT NULL,
  answered  INTEGER NOT NULL DEFAULT 0,
  chunk_id  INTEGER,
  score     REAL NOT NULL DEFAULT 0
);
CREATE INDEX IF NOT EXISTS sponsor_questions_at ON sponsor_questions(id);
"""

# ------------------------------------------------------------------ text extraction
W = '{http://schemas.openxmlformats.org/wordprocessingml/2006/main}'
A = '{http://schemas.openxmlformats.org/drawingml/2006/main}'


def _docx_text(data: bytes) -> str:
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        root = ET.fromstring(z.read('word/document.xml'))
    lines = []
    for p in root.iter(W + 'p'):
        style = p.find(f'{W}pPr/{W}pStyle')
        sval = (style.get(W + 'val') if style is not None else '') or ''
        parts = []
        for el in p.iter():
            if el.tag == W + 't' and el.text:
                parts.append(el.text)
            elif el.tag == W + 'tab':
                parts.append(' ')
            elif el.tag in (W + 'br', W + 'cr'):
                parts.append('\n')
        text = ''.join(parts).strip()
        if not text:
            lines.append('')
            continue
        if re.search(r'heading|title|заголов|başlıq|baslik', sval, re.I):
            text = '# ' + text.replace('\n', ' ')
        lines.append(text)
    return '\n'.join(lines)


def _pptx_text(data: bytes) -> str:
    with zipfile.ZipFile(io.BytesIO(data)) as z:
        names = [n for n in z.namelist() if re.match(r'^ppt/slides/slide\d+\.xml$', n)]
        names.sort(key=lambda n: int(re.search(r'(\d+)\.xml$', n).group(1)))
        out = []
        for name in names:
            root = ET.fromstring(z.read(name))
            paras = []
            for p in root.iter(A + 'p'):
                t = ''.join(r.text or '' for r in p.iter(A + 't')).strip()
                if t:
                    paras.append(t)
            if not paras:
                continue
            out.append('# ' + paras[0])
            out.extend(paras[1:])
            out.append('')
    return '\n'.join(out)


def extract_text(filename: str, data: bytes) -> str:
    ext = filename.rsplit('.', 1)[-1].lower() if '.' in filename else ''
    if ext not in KB_EXT:
        raise ApiError(415, 'badFile')
    try:
        if ext == 'docx':
            text = _docx_text(data)
        elif ext == 'pptx':
            text = _pptx_text(data)
        else:
            for enc in ('utf-8-sig', 'cp1251'):
                try:
                    text = data.decode(enc)
                    break
                except UnicodeDecodeError:
                    continue
            else:
                raise ApiError(400, 'badForm')
    except (zipfile.BadZipFile, KeyError, ET.ParseError):
        raise ApiError(400, 'badForm')
    text = text.replace('\r\n', '\n').replace('\r', '\n').replace('\xa0', ' ')
    if not text.strip():
        raise ApiError(400, 'emptyDoc')
    return text[:MAX_DOC_CHARS]


# ------------------------------------------------------------------ chunking
HEADING_RE = re.compile(r'^(#{1,6})\s+(.+)$')


def _is_heading(line: str, nxt: str) -> str | None:
    m = HEADING_RE.match(line)
    if m:
        return m.group(2).strip()
    s = line.strip()
    if not s or len(s) > 160 or (s[-1] in '.,;:!…»"' ) or (len(s) > 90 and not s.endswith('?')):
        return None
    # short line standing alone between paragraphs: "Лекция 3. Сила сетевого маркетинга", "ГЛАВА 2", "1. Знакомство"
    if (s.isupper() and len(s) > 3) or re.match(r'^(лекция|урок|модуль|тема|глава|часть|раздел|mövzu|dərs|modul|lesson|module|ders)\b', s, re.I):
        return s
    if s.endswith('?') and len(s) < 160 and nxt.strip():
        return s                                           # FAQ style: a question followed by its answer
    if re.match(r'^\d{1,2}(\.\d{1,2})*[.)]?\s+\S', s) and len(s) < 70 and not nxt.strip()[:1].islower():
        return s
    return None


def split_chunks(text: str) -> list:
    """[(heading, fragment)] — fragments of ~CHUNK_TARGET chars that never cross a heading."""
    lines = text.split('\n')
    paras, heading, buf = [], '', []

    def flush_para():
        if buf:
            paras.append((heading, ' '.join(x.strip() for x in buf if x.strip())))
            buf.clear()

    for i, line in enumerate(lines):
        nxt = lines[i + 1] if i + 1 < len(lines) else ''
        h = _is_heading(line, nxt)
        if h:
            flush_para()
            heading = h[:200]
            paras.append((heading, None))       # heading marker
            continue
        if not line.strip():
            flush_para()
            continue
        # bullet / numbered list lines stay separate lines inside one paragraph
        if re.match(r'^\s*([-•–*▪●]|\d+[.)])\s+', line) and buf:
            buf.append('\n' + line.strip())
        else:
            buf.append(line)
    flush_para()

    chunks, cur, cur_head = [], [], ''

    def flush_chunk():
        body = '\n'.join(cur).strip()
        if body:
            chunks.append((cur_head, re.sub(r' *\n *', '\n', body)))
        cur.clear()

    for head, para in paras:
        if para is None:
            flush_chunk()
            cur_head = head
            continue
        para = re.sub(r'[ \t]+', ' ', para).strip()
        if not para:
            continue
        while len(para) > CHUNK_MAX:                       # very long paragraph: cut at sentence ends
            cut = max(para.rfind('. ', 0, CHUNK_TARGET + 200), para.rfind('! ', 0, CHUNK_TARGET + 200),
                      para.rfind('? ', 0, CHUNK_TARGET + 200))
            cut = cut + 1 if cut > CHUNK_TARGET // 3 else CHUNK_TARGET
            if cur:
                flush_chunk()
            cur.append(para[:cut].strip())
            flush_chunk()
            para = para[cut:].strip()
        if cur and sum(len(c) for c in cur) + len(para) > CHUNK_TARGET:
            flush_chunk()
        cur.append(para)
    flush_chunk()
    return chunks


# ------------------------------------------------------------------ words
WORD_RE = re.compile(r'[0-9a-zа-яёəğıöüçşіїєґәғқңөұүһ\u10d0-\u10ff]+', re.I)
STOP = set("""
и в во не что он на я с со как а то все она так его но да ты к у же вы за бы по только ее её мне было вот от меня еще ещё нет о из ему
теперь когда даже ну вдруг ли если уже или ни быть был него до вас нибудь опять уж вам ведь там потом себя ничего ей может они тут где
есть надо ней для мы тебя их чем была сам чтоб без будто чего раз тоже себе под будет ж тогда кто этот того потому этого какой совсем
ним здесь этом один почти мой тем чтобы нее сейчас были куда зачем всех никогда можно при наконец два об другой хоть после над больше
тот через эти нас про всего них какая много разве три эту моя впрочем хорошо свою этой перед иногда лучше чуть том нельзя такой им
более всегда конечно всю между это как какие каким каких мой моё мои свой свои своё ваш ваше ваши наш наши такое также
расскажи скажи подскажи объясни пожалуйста хочу знать нужно можно ли вопрос
və ilə bu bir da də ki üçün nə necə niyə hansı mən sən o biz siz onlar var yox olan olur edir etmək deyil amma ya yaxud çox daha
the a an and or of to in on for is are be it this that what how why which who with as by at from can do does i you we
ve ile bu bir da de ki için ne nasıl neden hangi ben sen o biz siz onlar var yok olan olur değil ama ya çok daha mi mı mu mü
і й та що як це чи на з до для не я ви мені мене який яка яке які коли де чому скільки можна треба потрібно розкажи поясни будь ласка про від його її їх ми ти він вона воно
და რა როგორ არის რომ ეს ის თუ ან მე თქვენ შენ რატომ როდის სად რომელი რამდენი არ ვარ არიან უნდა შეიძლება მითხარით მითხარი გთხოვთ
""".split())
# longest first; a stem keeps at least 3 letters
SUFFIXES = sorted(set("""
ыми ими ого его ому ему ая яя ое ее ые ие ый ий ой ую юю ых их ым им ом ем ам ям ах ях ою ею ов ев ей ам
ами ями иях ах ия ья ие ье ию ью ий ей ой ть ться тся ешь ет ем ете ют ут ишь ит им ите ят ат ал ала али ало ил ила или ило
ировать ировал ование ения ение ений ениям ость ости остью ться ся сь а я о е ы и у ю ь
lər lar ları ləri ların lərin da də dan dən ın in un ün nın nin nun nün ı i u ü a ə ya yə nı ni yı yi dır dir dur dür maq mək
ing ed es s ly ment ness tion mak mek
ання ення іння ість ості ами ями ів їв ою ею ій ий ої ім ях ах і ї ся ти ати ити ують юють ую юю ує
ებისთვის ისთვის ებში ებზე ების ებით ებმა ებს ები თან დან მდე ში ზე ით ად ის მა ს ი
ler lar leri ları den dan ten tan nın nin
""".split()), key=len, reverse=True)


AGGL = {
    'kk': """дардың дердің тардың тердің лардың лердің ларға лерге дарға дерге тарға терге лары лері дары дері тары тері
             лар лер дар дер тар тер ның нің дың дің тың тің ға ге қа ке на не да де та те дан ден тан тен нан нен
             мен бен пен ны ні ды ді ты ті сы сі амын емін ймын ймін мын мін бын бін пын пін ам ем ым ім ың ің ыңыз іңіз ңыз ңіз ын ін у ы і""",
    'ky': """лардын лердин дардын дердин лары лери дары дери тары тери лар лер лор лөр дар дер дор дөр тар тер тор төр
             нын нин нун нүн дын дин дун дүн тын тин тун түн га ге го гө ка ке ко кө да де до дө та те то тө
             дан ден дон дөн тан тен тон төн нан нен нон нөн ны ни ну нү ды ди ду дү ты ти ту тү сы си су сү
             ңыз ңиз ңуз ңүз ын ин ун үн ам ем ом өм ым им ум үм ы и у ү""",
    'mn': """уудын үүдийн уудад үүдэд уудаас үүдээс ууд үүд нууд нүүд ийн ын ний ны ийг ыг г аас ээс оос өөс таа тэй
             тай той төй руу рүү луу лүү д т ад эд од өд""",
    'uz': """larning larni larga larda lardan lari lar ning ni ga ka qa da ta dan tan gacha imiz ingiz ini im ing si i""",
}
AGGL = {k: sorted(set(v.split()), key=len, reverse=True) for k, v in AGGL.items()}


def stem(word: str, lang: str = '') -> str:
    w = fold(word).replace('ё', 'е')
    if w.isdigit():
        return w
    if lang in AGGL:
        for _ in range(2):                       # a word may carry two endings: plural + case
            for suf in AGGL[lang]:
                if len(w) - len(suf) >= 3 and w.endswith(suf):
                    w = w[:-len(suf)]
                    break
            else:
                break
        return w[:6]
    for suf in SUFFIXES:
        if len(w) - len(suf) >= 3 and w.endswith(suf):
            w = w[:-len(suf)]
            break
    return w[:7]


NORMALIZE = [
    (re.compile(r'(?<![а-яa-z])п[иы]\s*-?\s*ви(?![а-яa-z])'), ' pv '),
    (re.compile(r'(?<![а-яa-z])с[иы]\s*-?\s*ви(?![а-яa-z])'), ' cv '),
    (re.compile(r'(?<![a-zəğıöüçş])p[iı]\s*-?\s*v[iı](?![a-zəğıöüçş])'), ' pv '),
    (re.compile(r'(?<![a-zəğıöüçş])s[iı]\s*-?\s*v[iı](?![a-zəğıöüçş])'), ' cv '),
    (re.compile(r'(?<![a-z])p v(?![a-z])'), ' pv '),
    (re.compile(r'(?<![a-z])c v(?![a-z])'), ' cv '),
    (re.compile(r'(?<![а-я])(?:ис)?польз(?:ова|у[йюяеи])[а-я]*'), ' применение '),
    (re.compile(r'(?<![а-я])примен[а-я]*'), ' применение '),
    # Ukrainian and Georgian forms of "to use" / "to invite" (verbs change their stem, so they get one shared token)
    (re.compile(r'(?<![а-яіїєґ])(?:корист[а-яіїєґ]*|застос[а-яіїєґ]*)'), ' применение '),
    (re.compile(r'გამოვ?ი?ყენ[ა-ჿ]*'), ' применение '),
    (re.compile(r'(?<![а-яіїєґ])(?:запро[сш][а-яіїєґ]*|приглас[а-я]*|приглаш[а-я]*)'), ' invite '),
    (re.compile(r'(?<![ა-ჿ])მო[ა-ჿ]{0,3}წვ[ა-ჿ]*'), ' invite '),
    (re.compile(r'(?<![а-я])(?:лимит|предел)[а-я]*'), ' limit '),
    (re.compile(r'(?<![a-zəğıöüçş])(?:limit|hədd|sınır|cap(?=\b))[a-zəğıöüçş]*'), ' limit '),
    (re.compile(r'ти\s*-?\s*ти\s*-?\s*эс'), ' tts '),
    (re.compile(r't[iı]\s*-?\s*t[iı]\s*-?\s*es'), ' tts '),
    (re.compile(r'(?<![a-z])t t s(?![a-z])'), ' tts '),
]
_PATCH = r'(?:patch|патч|пэтч|p[əe]t[çc]|pe[çc]|პატჩ)'
_CY = 'а-яёіїєґ'
_KA = 'ა-ჿ'
NORMALIZE += [(re.compile(rx), out) for rx, out in [
    # product names and terms: the lecture texts spell them as they are pronounced
    (rf'(?:smart|смарт|s[iı]mart)\s*-?\s*{_PATCH}', ' smartpatch '),
    (rf'(?:power|пау[эе]р|pauer|pav[iı]r)\s*-?\s*{_PATCH}', ' powerpatch '),
    (rf'(?:pineal|пинеал|пінеал)\s*-?\s*{_PATCH}', ' pinealpatch '),
    (rf'(?:woman|вум[еэ]н|vumen|vum[iı]n)\s*-?\s*{_PATCH}', ' womanpatch '),
    (rf'(?<![a-z{_CY}əşç])(?:man|м[еэ]н|m[əe]n)\s*-?\s*{_PATCH}', ' manpatch '),
    (rf'(?:fit|фит|фіт)\s*-?\s*{_PATCH}', ' fitpatch '),
    (rf'(?:coenzyme|коэнзим|коензим|koenzim|q10|десять|on|ten)\s*-?\s*{_PATCH}', ' omegapatch '),
    (r'(?:lipovit|липовит|ліповіт)', ' lipovit '),
    (r'(?:shopping|шопинг|шопінг|şop[iı]n[qg]|sop[iı]n[qg])\s*-?\s*(?:money|мани|мані|mani)[a-zəşçüöğı]*', ' shoppingmoney '),
    (rf'(?:matching|матчинг|мэтчинг|m[əe]t?[çc]in[qg]|meçing|მეთჩინგ|მეჩინგ)[a-z{_CY}{_KA}əşçüöğı-]*', ' matching '),
    (r'(?:flash|флеш|флэш|fleş|ფლეშ)\s*-?\s*(?:out|аут|aut|აუტ)[a-zა-ჿа-я]*', ' flashout '),
    (r'(?:world|ворлд|в[оо]рлд|v[öo]rld)\s+star', ' worldstar '),
    # words that change their form a lot
    (r'how long (?:does|do|will)(?: the| a)? (.{2,60}?) (?:work|last)(?![a-z])', r' \1 '),
    (r'(?<![a-z])(?:turnover|sales volume)(?![a-z])', ' volume '),
    (r'(?<![a-z])(?:rewards?|awards?)(?![a-z])', ' award '),
    (r'star\s*moon|стармун|starmun|სტარმუნ[ა-ჿ]*', ' starmoon '),
    (r'(?<![a-z])s[ıi]?trong|стронг|სტრონგ', ' strong '),
    (rf'(?<![{_CY}a-z])(?:кофе|кави|кава|каву|coffee|kofi|კოფე)(?![{_CY}a-z])', ' coffee '),
    (rf'(?<![a-z])(?:ishlatil|foydalan|qollan)[a-z]*|(?<![{_CY}әғқңөұүһ])(?:қолдан(?!у\s+аясы)|колдон|хэрэглэ)[{_CY}әғқңөұүһ]*', ' применение '),
    (rf'(?<![{_CY}әғқңөұүһ])(?:байланыс|байланыш|харилцагч|холбоо\s+барих)[{_CY}әғқңөұүһ]*', ' contact '),
    (rf'(?<![a-z])yozi[a-z]*|(?<![{_CY}әғқңөұүһ])(?:жазу|жазыңыз|бичих|бичээрэй)[{_CY}әғқңөұүһ]*', ' addto '),
    (rf'(?<![a-z])royxat(?!dan)[a-z]*|(?<![{_CY}әғқңөұүһ])(?:тізім|тизме|жагсаалт)[{_CY}әғқңөұүһ]*', ' list '),
    (rf'(?<![{_CY}әғқңөұүһ])урамшуул[{_CY}әғқңөұүһ]*', ' bonus '),          # Mongolian «bonus»
    (rf'(?<![{_CY}әғқңөұүһ])құрастыр[{_CY}әғқңөұүһ]*', ' құру '),          # Kazakh «compose» = «make»
    (rf'(?<![{_CY}])(?:пакетик|саше|стик)[{_CY}]*', ' sachet '),
    (r'%', ' percent '),
    (rf'(?<![{_CY}әғқңөұүһ])(?:пайыз|хувь)[{_CY}әғқңөұүһ]*|(?<![a-z])foiz[a-z]*', ' percent '),
    (rf'(?<![a-z])(?:yüzde|y[uü]zde)(?![a-z])', ' percent '),
    (rf'(?:процент|відсот|faiz|percent|პროცენტ)[a-z{_CY}{_KA}əşçüöğı]*', ' percent '),
    (rf'(?:тр[её]хдневн|триденн|сამდღიან|სამდღიან|üçgünlük|üç\s+günlük|three-day)[a-z{_CY}{_KA}əşçüöğı]*', ' 3 day '),
    (rf'(?<![{_CY}])(?:день|дня|дней|дни|днях|днем|днів|дні|днями)(?![{_CY}])', ' day '),
    (rf'დღე[{_KA}]*', ' day '),
    (r'(?<![a-z])g[uü]n(?:l[uü]k|d[əe]|ü|u|l[əe]r[a-zəşçüöğı]*)?(?![a-z])', ' day '),
    (rf'(?:человек|люд[еиь]|людин|осіб|особ[аиу]\b|знаком|знайом|n[əe]f[əe]r|tan[ıi]ş|tan[ıi]d[ıi]k|people|persons?|acquaintance)[{_CY}a-zəşçüöğı]*', ' people '),
    (rf'(?:ადამიან|ნაცნობ)[{_KA}]*', ' people '),
    (rf'(?<![{_CY}әғқңөұүһ])(?:адам|киши|кишини|кишиге|хүн|таныс|тааныш|таньдаг)[{_CY}әғқңөұүһ]*|(?<![a-z])(?:kishi|odam|tanish)[a-z]*', ' people '),
    (r'(?:kişi|kisi)\s+liste[a-zçşğüöı]*', ' contact list '),
    (r'(?:əlaqə|elaqe)\s+siyah[ıi][a-zəşçüöğı]*', ' contact list '),
    (rf'(?:контакт|kontakt|contact|კონტაქტ)[a-z{_CY}{_KA}əşçüöğı]*', ' contact '),
    (rf'(?:список|списк|liste|siyah[ıi]|\blist)[a-z{_CY}əşçüöğı]*', ' list '),
    (r'\bსი(?:ა|ის|აში|ით|ას|იდან|აზე)\b', ' list '),
    (rf'(?<![{_CY}әғқңөұүһ])(?:ұпай|упай|оноо)[{_CY}әғқңөұүһ]*|(?<![a-z])ball[a-z]*', ' points '),
    (rf'(?:балл|\bбал(?:и|ів|а|ам|ами|ах)?\b|\bbal(?:l?ar[a-zı]*|ı|i)?\b|puan|\bpoints?\b|ქულ)[{_CY}a-z{_KA}çşğüöı]*', ' points '),
    (rf'(?:обуч|навча|təlim|egitim|eğitim|training|სწავლებ)[a-z{_CY}{_KA}əşçüöğı]*', ' training '),
    (rf'(?<![{_CY}әғқңөұүһ])(?:апта|жума|долоо\s+хоног)[{_CY}әғқңөұүһ]*', ' week '),
    (rf'(?:недел|тижн|тиждень|həft|haft|week|კვირ)[a-z{_CY}{_KA}əşçüöğı]*', ' week '),
    (rf'(?:месяц|месячн|місяц|місячн|\bayl[ıi][qk]|\baylik|\bayda\b|month|თვე|თვიურ)[a-z{_CY}{_KA}əşçüöğı]*', ' month '),
    (rf'(?:маркетплейс|marketplace|marketpleys|marketpleys|მარკეტპლეის)[a-z{_CY}{_KA}əşçüöğı]*', ' marketplace '),
    (rf'(?:реферал|referal|referans|referral|y[öo]nlendirme|სარეფერალო|რეფერალ)[a-z{_CY}{_KA}əşçüöğı]*', ' referral '),
    # the admission test has a different name in every language
    (r'тест\w*\s+(?:на\s+)?(?:соответстви|відповідн)\w*|uy[ğg]unluq\s+test\w*|uygunluk\s+test\w*|'
     r'(?:compatibility|suitability|fit)\s+(?:test|assessment)\w*|შესაბამისობის\s+ტესტ[\u10d0-\u10ff]*', ' fittest '),
    (r'(?<![a-z])(?:scor(?:e|es|ed|ing)|pass(?:es|ed|ing)?)(?![a-z])', ' points '),
    (rf'(?<![{_CY}])(?:набра|набира|набер|набрат|набрал)[{_CY}]*|(?<![a-z])topla(?!nt)[a-zəşçüöğı]*', ' points '),
    # «toplantı» (a meeting) is not «toplamak» (to collect points); the Turkish texts call a meeting «görüşme»
    (r'(?<![a-z])toplant[ıi][a-zçşğüöı]*', ' görüşme '),
    (rf'(?<![{_CY}])(?:стоит|стоят|стоимост|стоить|кошту|вартіст|ціна|цена|цены|ціни)[{_CY}]*|qiym[əe]t[a-zəşçüöğı]*|'
     rf'fiyat[a-zçşğüöı]*|(?<![a-z])(?:cost[s]?|price[sd]?)(?![a-z])|ღირ[{_KA}]*|ფას[{_KA}]*', ' cost '),
    (r'(?<![a-z])(?:prim(?:i|e|in|ler[a-zçşğüöı]*)?|[öo]d[üu]l[a-zçşğüöı]*)(?![a-z])', ' bonus '),
    (rf'(?:бонус|bonus|ბონუს)[a-z{_CY}{_KA}əşçüöğı]*', ' bonus '),
    (rf'(?<![{_CY}])(?:час|часа|часов|часы|годин[{_CY}]*|година)(?![{_CY}])|(?<![a-z])(?:saat[a-zəşçüöğı]*|hours?)(?![a-z])|საათ[{_KA}]*', ' hour '),
    (rf'(?:накле|наклеи|наклад|наносить|наносят|yap[ıi]şd[ıi]r|yap[ıi]şt[ıi]r|(?<![a-z])(?:stick|apply|attach)|დააკარ|დაიკარ|ეკრობ|იკრავ)'
     rf'[a-z{_CY}{_KA}əşçüöğı]*', ' stick '),
    (rf'(?:экзит|екзит|ekzit|eksit|egzit|(?<![a-z])exit|ეგზიტ)[a-z{_CY}{_KA}əşçüöğı]*|prosesd[əe]n\s+ç[əe]kilm[əe][a-zəşçüöğı]*', ' exit '),
    (r'(?<![a-z])al(?:mak|maq|ır|ir|ırsa|irse|an|ar|dı|di|ıram|iram)(?![a-zəşçüöğı])', ' receive '),
    (rf'(?:получ|отрим|\bal[ıi]r[ıi]?m|\bal[ıi]ram|\balaca[qğk]|kazan[ıi]r|(?<![a-z])(?:get|gets|receive[sd]?|earn[s]?)(?![a-z])|მიიღ|მივიღ|იღებ)'
     rf'[a-z{_CY}{_KA}əşçüöğı]*', ' receive '),
    (rf'(?:бинар|бінар|binar|ikili|binary|ბინარ)[a-z{_CY}{_KA}əşçüöğı]*', ' binary '),
    (r'(?:istifad|kullan)[a-zəşçüöğı]*|(?<![a-z])(?:use[sd]?|using|apply)(?![a-z])', ' применение '),
    (r'(?:dəvət|davet|invit)[a-zəşçüöğı]*', ' invite '),
    (rf'(?:внес|внос|добав|дода|\byaz|ekle|əlavə|daxil|\badd|\bput\b|include|შეიტან|შევიტან|შეიყვან|ჩაწერ|დაამატ)[a-z{_CY}{_KA}əşçüöğı]*', ' addto '),
]]

# "what is X": the paragraph that defines X ("X — ...") answers it
LONG_RE = re.compile(r'как долго|скільки часу|how long|ne kadar süre|nə qədər müddət|რამდენ ხანს')
DEF_RE = re.compile(r'что такое|що таке|what (?:is|are|does)|nedir|n[əe]dir|nə deməkdir|деген не|дегеніміз|деген эмне|эмне деген|'
                    r'гэж юу|гэдэг нь юу|(?<![a-z])nima(?![a-z])|nimani anglatadi|რა არის|რას ნიშნავს')
# a question about an amount ("how many", "what percentage") needs an answer that names a number
# "how do I use ...": the instruction (how many, how often, how long) is the answer
USE_RE = re.compile(r'как (?:пользоваться|использовать|применять|наносить|клеить)|як (?:користуватися|використовувати|застосовувати)|'
                    r'nasıl kullan|nasil kullan|necə istifadə|nece istifade|how (?:do i |to )?use|how (?:do i |to )?apply|როგორ გამოვიყენო|'
                    r'როგორ გამოიყენება|როგორ ვიყენებ|qanday (?:ishlat|foydalan|qo.?llan)|қалай қолдан|кантип колдон|хэрхэн хэрэгл|яаж хэрэгл')
# "how do I ...": an answer is often introduced by a line ending with a colon, followed by the script or the steps
HOW_RE = re.compile(r'^\W*(?:как|як|როგორ|necə|nece|nasıl|nasil|how)(?![a-zа-яіїє\u10d0-\u10ff])')
QTY_RE = re.compile(r'қанша|неше|канча|хэдэн|(?<![а-яөү])хэд(?![а-яөү])|necha|nechta|qancha|как долго|скільки часу|how long|ne kadar süre|nə qədər müddət|რამდენ ხანს|сколько|скільки|რამდენ|neçə|nə qədər|ne kadar|\bkaç|how many|how much|what percentage|какой процент|'
                    r'який відсоток|какой лимит|який ліміт|რა პროცენტ|limit|ліміт|лимит|ლიმიტ|limiti')
_NUM = (r'\d|\b(?:один|одна|одного|два|две|двух|три|тр[её]х|четыре|четыр[её]х|пят[ьи]|шест[ьи]|сем[ьи]|восем[ьи]|восьми|'
        r'девят[ьи]|десят[ьи]|[а-я]+надцат[ьи]|двадцат[ьи]|тридцат[ьи]|сорок[а]?|пятьдесят|шестьдесят|семьдесят|восемьдесят|'
        r'девяност[оа]|сто|ста|двест[и]|трист[а]|четырест[а]|пятьсот|шестьсот|семьсот|восемьсот|девятьсот|тысяч[аи]?|'
        r'миллион[а-я]*|дві|чотири|п.ять|шість|сім|вісім|дев.ять|десять|двадцять|тридцять|сорок|п.ятдесят|сто|тисяч[а-я]*|'
        r'iki|üç|dörd|dört|beş|alt[ıi]|yeddi|yedi|səkkiz|sekiz|doqquz|dokuz|iyirmi|yirmi|otuz|q[ıi]rx|k[ıi]rk|əlli|elli|altm[ıi]ş|yetm[ıi]ş|'
        r'səksən|seksen|doxsan|doksan|yüz|min|bin|milyon|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|[a-z]+teen|'
        r'twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand|million|ორი|სამი|ოთხი|ხუთი|ექვსი|შვიდი|რვა|'
        r'ცხრა|ათი|ოცი|ორმოცი|ასი|ათასი)\b')
NUM_RE = re.compile(_NUM, re.I)
NUM_ON_RE = re.compile(r'\bon\b', re.I)                     # "ten" in Azerbaijani and Turkish only


CONCEPTS = {w for _, out in NORMALIZE for w in out.split() if w.isalpha()}
# units of an amount: "how many hours" is answered by a number next to "hours"
UNITS = {'hour', 'day', 'percent', 'points', 'people', 'week', 'month', 'cost'}
PRODUCTS = {'smartpatch', 'powerpatch', 'pinealpatch', 'womanpatch', 'manpatch', 'fitpatch', 'omegapatch', 'lipovit',
            'shoppingmoney'}


def _prefix_in(t: str, wset) -> bool:
    if len(t) < 5 or t.isdigit():
        return False
    return any(len(w) >= 5 and (w.startswith(t) or t.startswith(w)) for w in wset)


def has_number(text: str, lang: str) -> bool:
    t = normalize(text)
    return bool(NUM_RE.search(t) or (lang in ('az', 'tr') and NUM_ON_RE.search(t)))


def number_near_term(text: str, lang: str, terms) -> int:
    """How close a number stands to a word of the question ("сто знакомых", "9 баллов", "18 %"): 1 = next to it,
    3 = three words away, 0 = not within three words."""
    toks = WORD_RE.findall(normalize(text))
    nums = [i for i, t in enumerate(toks) if NUM_RE.fullmatch(t) or t.isdigit() or (lang in ('az', 'tr') and t == 'on')]
    hits = [i for i, t in enumerate(toks) if (fold(t) if fold(t) in CONCEPTS else stem(fold(t), lang)) in terms]
    dist = min((abs(a - b) for a in nums for b in hits if a != b), default=0)
    return dist if dist <= 3 else 0


def number_after(text: str, lang: str, terms) -> bool:
    """The amount is named after its subject: "you receive the referral bonus. ... Its rate is eighteen percent"."""
    toks = WORD_RE.findall(normalize(text))
    last = {}
    for i, t in enumerate(toks):
        w = fold(t) if fold(t) in CONCEPTS else stem(fold(t), lang)
        if w in terms:
            last[w] = i
        elif len(last) == len(terms) and (NUM_RE.fullmatch(t) or t.isdigit() or (lang in ('az', 'tr') and t == 'on')):
            if i - min(last.values()) <= 16:
                return True
    return False


def paragraphs(text: str, heading: str = '') -> list:
    """Answer-bearing paragraphs: header lines ("Модуль пятый", the module title) and bare speaker labels are dropped."""
    paras = [x.strip() for x in re.split(r'\n\s*\n|\n', text) if x.strip()]
    paras = [x for x in paras if x.rstrip('.:') != heading.rstrip('.:')] or paras
    body = [x for x in paras if len(x) >= 45 or x[-1:] in '.!?…»"”:']
    return body or paras


STOP |= set("""сколько зачем почему чем нужен нужна нужно можно какая какие каков такой такое значит
nədir neçə qədər necədir harada nəyə nedir kaç nerede neye hangisi what's how many much does mean
надо нужно треба потрібно lazımdır lazim lazimdir gərək gerek gerekir should must need do i my моей моему мій мою
რამდენი რა როგორ უნდა საჭიროა
длится длиться длятся триває тривати sürer sürür davam lasts last take takes გრძელდება გაგრძელდება
olunur edilir olur edir olunurmu моїм моєму моєї мого моя мої моє моим моему моего моя мои моё""".split())


def normalize(text: str) -> str:
    t = fold(text or '').replace('ё', 'е')
    t = re.sub(r"(?<=[og])[‘’ʻʼ'`]", '', t)          # Uzbek oʻ / gʻ are single letters
    t = re.sub(r'(?<=\d)[ \u00a0\u202f,](?=\d{3}(?!\d))', '', t)      # 1 000 and 1,000 are one number
    for rx, rpl in NORMALIZE:
        t = rx.sub(rpl, t)
    return t


def detect_lang(text: str, hint: str = '') -> str:
    """Language of a question: Georgian script -> 'ka'; Cyrillic -> Kazakh (ә ғ қ ұ һ), Kyrgyz (ң, or ө/ү),
    Mongolian (ө/ү with Mongolian words), Ukrainian (ї є ґ, or і without Russian-only letters) or Russian;
    Latin -> Azerbaijani (ə), Uzbek (oʻ / gʻ, or the Uzbek interface), otherwise the interface hint."""
    if re.search('[\u10d0-\u10ff]', text):
        return 'ka'
    if re.search('[а-яёіїєґәғқңөұүһ]', text, re.I):
        if re.search('[әғқұһ]', text, re.I):
            return 'kk'
        if re.search('[өү]', text, re.I) or re.search('ң', text, re.I):
            if re.search(r'(?<![а-яөүң])(вэ|бэ|уу|үү|юу|байна|болох|хэрхэн|ямар|хэдэн|гэж|бол)(?![а-яөүң])|ийн(?![а-яөүң])', text, re.I) \
                    and not re.search('ң', text, re.I):
                return 'mn'
            if hint == 'mn' and not re.search('ң', text, re.I):
                return 'mn'
            if hint == 'kk' and re.search('ң', text, re.I):
                return 'kk'
            return 'ky'
        # no letters of their own (a short question): the interface language; a miss falls back to Russian
        if hint in ('kk', 'ky', 'mn'):
            return hint
        if re.search('[їєґ]', text, re.I) or (re.search('і', text, re.I) and not re.search('[ыэъё]', text, re.I)):
            return 'uk'
        if hint == 'uk' and not re.search('[ыэъё]', text, re.I):
            return 'uk'
        return 'ru'
    if re.search('[əƏ]', text):
        return 'az'
    if re.search(r"[og][‘’ʻʼ'`]", text, re.I) or (hint == 'uz' and not re.search('[şçğıöüŞÇĞÖÜ]', text)):
        return 'uz'
    if re.search('[a-z]', text, re.I):
        return hint if hint in ('en', 'tr', 'az') else ''
    return hint if hint in ('ru', 'az', 'en', 'tr', 'uk', 'ka', 'uz', 'kk', 'ky', 'mn') else ''


def words(text: str, lang: str = '') -> list:
    out = []
    for raw in WORD_RE.findall(normalize(text)):
        f = fold(raw).replace('ё', 'е')
        if f in CONCEPTS:
            out.append(f)
            continue
        if f in STOP or (len(f) < 2 and not f.isdigit()):
            continue
        st = stem(f, lang)
        if st in STOP_STEMS:
            continue
        out.append(st)
    return out


STOP |= set("""қанша неше не қалай қандай бар ма ме ба бе па пе деген дегеніміз болады бола болса керек қажет үшін және
мен бұл сол қай қашан неге ше туралы дейін маған сізге біз сіз мен ол кім
канча эмне кантип кандай барбы деген болот болсо керек зарыл үчүн жана менен бул ошол кайсы качан эмнеге тууралуу чейин
мага сизге биз сиз ал ким бы би бу бү пы пи пу пү
хэдэн хэд вэ бэ уу үү юу ямар хэрхэн яаж хэрэгтэй байна бол болох гэж гэдэг нь ба болон энэ тэр хаана хэзээ яагаад тухай
хүртэл надад танд бид та би хэн
necha nechta qancha kerak nima qanday qanaqa bor mi deganda degan boladi uchun va bilan bu shu qaysi qachon nega zarur
haqida gacha menga sizga biz siz men u kim""".split())
# Turkish: «birini» (someone) and «ederim» (I do) say nothing about the topic and pulled in passages that merely contain them
STOP |= set("""biri birini birine birisi birisini ederim edebilirim edeyim ederiz edebiliriz""".split())
STOP |= {'საჭირო', 'long', 'goes', 'go', 'into'}
STOP_STEMS = {stem(w) for w in STOP if len(w) > 3}


# ------------------------------------------------------------------ the knowledge base
SECTION_MAX = 1300


def _introduces(line: str) -> bool:
    """"Now let's move on to Power Patch." — a short line that names one product opens its section."""
    if len(line) > 90 or line.rstrip()[-1:] in '?:' or NUM_RE.search(line):
        return False
    return len(set(normalize(line).split()) & PRODUCTS) == 1


def _subheading(line: str, labels) -> bool:
    """A section title inside a lesson: a short line of its own without a full stop. Speaker names ("Alex") are not titles."""
    s = line.strip()
    return bool(s) and len(s) <= 130 and s[-1] not in '.!?…:;,' and s not in labels \
        and not re.match(r'^[^:«“"]{1,24}: |^\d{1,2}[.)] ', s)


def sections(rows: list) -> list:
    """Fragments cut by length (every fragment of a lesson carries the lesson's title) are regrouped by the section titles
    found in the text, so that an answer is looked up in "Power Patch", not in "Products". Lessons that were
    loaded with their own section titles are left as they are. 'ids' maps a paragraph to the fragment it came from."""
    out, by_doc = [], {}
    for r in rows:
        by_doc.setdefault(r['doc_id'], []).append(r)
    for items in by_doc.values():
        if len({r['heading'] for r in items}) > 1 or not items[0]['heading']:
            out += items
            continue
        lines = [(x.strip(), r) for r in items for x in r['text'].split('\n') if x.strip()]
        seen = Counter(x for x, _ in lines)
        labels = {x for x, n in seen.items() if n > 2}
        head, cur, size, fresh = [], [], 0, False
        away = None                                           # text since a product was last named in its own section

        def flush():
            nonlocal cur, size
            if cur:
                first = cur[0][1]
                out.append({**first, 'heading': ' · '.join(head) or first['heading'], 'text': '\n'.join(x for x, _ in cur),
                            'ids': {x: (r['id'], r['citation'] or r['title']) for x, r in cur}})
            cur, size = [], 0

        for x, r in lines:
            if _subheading(x, labels) or (len(x) <= 90 and _introduces(x)):
                flush()
                head = (head[-1:] if fresh else []) + [x]          # "Power Patch" followed at once by its subtitle
                fresh = True
                away = 0 if _introduces(x) else None
                if _introduces(x):                            # "let's see how to use Smart Patch" also leads to the answer
                    cur.append((x, r))
                    size += len(x)
                continue
            fresh = False
            if away is not None:
                away = 0 if set(normalize(x).split()) & PRODUCTS else away + len(x)
                if away > 2500:                               # the talk has moved on to another topic
                    flush()
                    head, away = [], None
            if size and size + len(x) > SECTION_MAX:
                flush()
            cur.append((x, r))
            size += len(x)
        flush()
    return out


class Sponsor:
    def __init__(self, db: Path):
        self.db = db
        conn = connect(db)
        try:
            conn.executescript(SCHEMA)
            have = {r[1] for r in conn.execute('PRAGMA table_info(kb_chunks)')}
            for col in ('lang', 'citation', 'terms'):
                if col not in have:
                    conn.execute(f"ALTER TABLE kb_chunks ADD COLUMN {col} TEXT NOT NULL DEFAULT ''")
            if 'lang' not in {r[1] for r in conn.execute('PRAGMA table_info(kb_docs)')}:
                conn.execute("ALTER TABLE kb_docs ADD COLUMN lang TEXT NOT NULL DEFAULT ''")
            if 'lang' not in {r[1] for r in conn.execute('PRAGMA table_info(sponsor_questions)')}:
                conn.execute("ALTER TABLE sponsor_questions ADD COLUMN lang TEXT NOT NULL DEFAULT ''")
            qcols = {r[1] for r in conn.execute('PRAGMA table_info(sponsor_questions)')}
            for col, ddl in (('reply', "TEXT NOT NULL DEFAULT ''"), ('replied_at', 'TEXT'), ('replied_by', 'TEXT'), ('dismissed', 'INTEGER NOT NULL DEFAULT 0')):
                if col not in qcols:
                    conn.execute(f'ALTER TABLE sponsor_questions ADD COLUMN {col} {ddl}')
        finally:
            conn.close()
        self._lock = threading.Lock()
        self._index = None          # built lazily, dropped on every change
        self._rate = {}

    # ---------------------------------------------------------- index
    def _invalidate(self):
        with self._lock:
            self._index = None

    @staticmethod
    def _has_placement(conn) -> bool:
        return 'placement' in {r[1] for r in conn.execute('PRAGMA table_info(kb_chunks)')}

    def _build(self):
        conn = connect(self.db)
        try:
            rows = conn.execute("""SELECT c.id, c.doc_id, c.heading, c.text, c.lang, c.citation, c.terms, d.title
                                   FROM kb_chunks c JOIN kb_docs d ON d.id = c.doc_id
                                   ORDER BY c.doc_id, c.ord""").fetchall()
            # the host's meeting texts stay in the lesson (admin panel) but are never an answer to a member
            hidden = {r[0] for r in conn.execute("SELECT id FROM kb_chunks WHERE placement = 'online_meetings'")} \
                if self._has_placement(conn) else set()
        finally:
            conn.close()
        rows = sections([dict(r) for r in rows if r['id'] not in hidden])
        docs, df = [], Counter()
        for r in rows:
            tf = Counter(words(r['text'], r['lang']))
            for w in words(r['heading'] + ' ' + r['title'] + ' ' + r['terms'], r['lang']):
                tf[w] += 2                                  # headings, titles and search terms weigh more
            paras = [{'text': x, 'w': set(words(x, r['lang'])), 'num': has_number(x, r['lang'])}
                     for x in paragraphs(r['text'], r['heading'])]
            docs.append({'id': r['id'], 'doc': r['doc_id'], 'title': r['citation'] or r['title'], 'heading': r['heading'],
                         'text': r['text'], 'ids': r.get('ids'), 'lang': r['lang'], 'tf': tf, 'len': sum(tf.values()) or 1, 'paras': paras,
                         'ctx': set(words(r['heading'] + ' ' + r['title'] + ' ' + r['terms'], r['lang'])),
                         'head': set(words(r['heading'], r['lang']))})
            df.update(tf.keys())
        avg = sum(d['len'] for d in docs) / len(docs) if docs else 1
        return {'docs': docs, 'df': df, 'n': len(docs), 'avg': avg}

    def _kb_stamp(self):
        conn = connect(self.db)
        try:
            return tuple(conn.execute('SELECT COUNT(*), COALESCE(MAX(updated_at), \'\') FROM kb_docs').fetchone())
        finally:
            conn.close()

    def index(self):
        with self._lock:
            # the knowledge base can be changed by another process (an import script, the preview): look at most
            # every 30 s whether the documents changed and rebuild then
            now = time.time()
            if self._index is not None and now - getattr(self, '_checked', 0) > 30:
                self._checked = now
                if self._kb_stamp() != getattr(self, '_stamp', None):
                    self._index = None
            if self._index is None:
                self._stamp, self._checked = self._kb_stamp(), now
                self._index = self._build()
            return self._index

    def search(self, question: str, limit: int = 3, lang: str = '') -> list:
        idx = self.index()
        terms = list(dict.fromkeys(words(question, lang)))
        if not terms or not idx['n']:
            return []
        n, avg, k1, b = idx['n'], idx['avg'], 1.4, 0.7
        idf = {t: math.log(1 + (n - idx['df'].get(t, 0) + .5) / (idx['df'].get(t, 0) + .5)) for t in terms}
        scored = []
        for d in idx['docs']:
            if lang and d['lang'] and d['lang'] != lang:
                continue
            s, hit, w = 0.0, 0, 0.0
            for t in terms:
                f = d['tf'].get(t)
                if f:
                    hit += 1
                    w += idf[t]
                    s += idf[t] * f * (k1 + 1) / (f + k1 * (1 - b + b * d['len'] / avg))
            if s:
                s *= (hit / len(terms)) ** .5                   # prefer fragments that cover more of the question
                if lang and d['lang'] == lang:
                    s *= 1.5                                     # same language as the question first
                scored.append((s, hit, w, d))
        scored.sort(key=lambda x: -x[0])
        total = sum(idf.values()) or 1
        return [{'score': round(s, 3), 'hits': hit, 'coverage': hit / len(terms), 'weight': w / total, 'chunk': d}
                for s, hit, w, d in scored[:limit]]

    def find(self, question: str, lang: str = ''):
        """The paragraph that answers the question, or None. A paragraph (with the next one, where an answer usually
        continues) must contain the question's words; the fragment's heading and title count as context. A question about
        an amount needs a paragraph that names a number."""
        idx = self.index()
        terms = list(dict.fromkeys(words(question, lang)))
        cands = self.search(question, 12, lang)
        if not terms or not cands:
            return None
        n = idx['n']
        idf = {t: min(3.5, math.log(1 + (n - idx['df'].get(t, 0) + .5) / (idx['df'].get(t, 0) + .5))) if idx['df'].get(t)
               else 1.0 for t in terms}
        total = sum(idf.values()) or 1
        full = {t: math.log(1 + (n - idx['df'].get(t, 0) + .5) / (idx['df'].get(t, 0) + .5)) for t in terms}
        ftotal = sum(full.values()) or 1
        qty = bool(QTY_RE.search(fold(question)))
        must = {t for t in terms if t in PRODUCTS}
        # digits of the question ("1000") are often written as words in the lectures: they help but are not required
        soft = {t for t in terms if t.isdigit()}
        if soft and len(soft) < len(terms):
            terms = [t for t in terms if t not in soft]
            total = sum(idf[t] for t in terms) or 1
            ftotal = sum(full[t] for t in terms) or 1
        use = bool(USE_RE.search(fold(question)))
        how = bool(HOW_RE.search(fold(question)))
        define = bool(DEF_RE.search(fold(question)))
        def_rx = re.compile(r'(?<![\w])(?<!\d\s)(?:' + '|'.join(re.escape(t) for t in terms if t in CONCEPTS or t in PRODUCTS)
                            + r')\s*(?:[—–-]|это|is|are|деп|бол|гэдэг)\s') if define and any(
                                t in CONCEPTS or t in PRODUCTS for t in terms) else None
        tset = set(terms)
        units = tset & UNITS if qty else set()
        if qty and must and not units and LONG_RE.search(fold(question)):
            units = {'hour'}                                 # "how long does the patch work" is answered in hours
        near_terms = units or tset
        best_ok = None
        top = cands[0]['score'] or 1
        best = None
        if def_rx:                                   # the defining paragraph may rank low among many mentions
            have = {id(r['chunk']) for r in cands}
            for doc in idx['docs']:
                if id(doc) in have or (lang and doc['lang'] and doc['lang'] != lang):
                    continue
                if any(def_rx.search(normalize(x['text'])) for x in doc.get('paras') or []):
                    cands = cands + [{'chunk': doc, 'score': top * .5}]
        for r in cands:
            d = r['chunk']
            paras = d.get('paras') or []
            for i, p in enumerate(paras):
                nxt = paras[i + 1] if i + 1 < len(paras) else None
                if qty and not (p['num'] or (nxt and nxt['num'] and not p['w'].isdisjoint(terms))):
                    continue
                win = p['w'] | (nxt['w'] if nxt else set())
                win = win | {t for t in terms if t not in win and _prefix_in(t, win)}
                own_w = p['w'] | {t for t in terms if t not in p['w'] and _prefix_in(t, p['w'])}
                if must and not must <= (win | d['ctx']):
                    continue
                if units and not units & win:
                    continue                                 # "how many hours": the answer names hours
                inside = [t for t in terms if t in win]
                got = [t for t in terms if t in win or t in d['ctx']]
                cov = sum(idf[t] for t in got) / total
                fcov = sum(full[t] for t in got) / ftotal
                strong = sum(idf[t] for t in inside) / total
                own = sum(idf[t] for t in terms if t in own_w) / total      # the paragraph itself, not only its neighbour
                titled = sum(idf[t] for t in terms if t in d['ctx']) / total   # the section is about what was asked
                other = d.get('head', set()) & PRODUCTS
                if must and other and not must & other:
                    sc_other = 1.0                           # a section about another product that only mentions this one
                else:
                    sc_other = 0.0
                if must and must <= d['ctx']:
                    titled += .5                             # the section is about the product that was asked about
                sc = cov + .6 * strong + .5 * own + .25 * r['score'] / top + .4 * titled - sc_other
                if qty or use:                               # the number belongs to what was asked about
                    near = [x for x in (number_near_term(p['text'], d['lang'], near_terms),
                                        nxt and number_near_term(nxt['text'], d['lang'], near_terms)) if x]
                    if near:
                        sc += (1.0 - .2 * min(near)) * (1 if qty else .6)
                    elif use and not p['w'].isdisjoint(tset) and len(p['text']) < 140 and nxt and nxt['num']:
                        sc += .7                             # "let's see how to use it", then the instruction
                if units and tset - units - soft and number_after(p['text'], d['lang'], tset - units - soft):
                    sc += .4
                if soft and soft & p['w']:
                    sc += .4                                 # the very number that was asked about ("1000 PV")
                if def_rx and def_rx.search(normalize(p['text'])):
                    sc += 1.0                                # "PV — the points the company counts volume in"
                if how and nxt and p['text'].rstrip().endswith(':') and not p['w'].isdisjoint(tset):
                    sc += .6                                 # "invite them the way David invited you:" + the script
                if use and p['num'] and 'применение' in d.get('head', ()):
                    sc += 1.2                                 # the section "how to use Smart Patch"
                if use and not (p['num'] or (nxt and nxt['num'])):
                    sc -= 1.0                                # an instruction names amounts, hours or how often
                hcov = sum(full[t] for t in terms if t in d.get('head', ())) / ftotal
                cand = {'s': sc, 'chunk': d, 'para': i, 'coverage': min(cov, fcov), 'hits': len(got), 'inside': len(inside),
                        'head': hcov,
                        'score': r['score'], 'terms': len(terms)}
                if best is None or sc > best['s']:
                    best = cand
                if self._ok(cand) and (best_ok is None or sc > best_ok['s']):
                    best_ok = cand
        return best_ok or best

    @staticmethod
    def _ok(b) -> bool:
        """The answer covers most of the question's meaningful words (two at least, unless the question has one),
        and at least one of them is in the answering paragraph itself."""
        # "Вопрос?" as the heading and the answer below it: the heading itself may carry the question's words
        return bool(b and b['coverage'] >= .6 and (b['inside'] >= 1 or b.get('head', 0) >= .6)
                    and (b['hits'] >= 2 or b['terms'] == 1))

    @staticmethod
    def _source(b) -> tuple:
        """The stored fragment (id, citation) the answering paragraph came from."""
        c = b['chunk']
        return (c.get('ids') or {}).get(c['paras'][b['para']]['text'], (c['id'], c['title']))

    @staticmethod
    def excerpt_at(chunk: dict, i: int, limit: int = 750) -> str:
        """The answering paragraph and what follows it (then what precedes it) while it fits."""
        paras = [p['text'] for p in chunk['paras']]
        lo = hi = i
        size = len(paras[i])
        while hi + 1 < len(paras) and size + len(paras[hi + 1]) <= limit:
            hi += 1
            size += len(paras[hi])
        while lo - 1 >= 0 and size + len(paras[lo - 1]) <= limit and hi - lo < 2:
            lo -= 1
            size += len(paras[lo])
        return '\n'.join(paras[lo:hi + 1])

    # ---------------------------------------------------------- members
    def ask(self, asker: str, member_id, body: dict, with_source: bool = False) -> dict:
        q = body.get('question')
        if not isinstance(q, str) or not q.strip():
            raise ApiError(400, 'badForm')
        q = re.sub(r'\s+', ' ', q).strip()[:MAX_QUESTION]
        now = time.time()
        recent = [t for t in self._rate.get(asker, []) if now - t < 60]
        if len(recent) >= 20:
            raise ApiError(429, 'tooMany')
        self._rate[asker] = recent + [now]

        lang = detect_lang(q, body.get('lang') if isinstance(body.get('lang'), str) else '')
        best = self.find(q, lang) if lang else None
        if not self._ok(best):
            # nothing in the question's language (a translation not there yet): the Russian Word documents
            for other in ({'uk': ['ru'], 'kk': ['ru'], 'ky': ['ru'], 'mn': ['ru'], 'uz': ['tr', 'ru'], 'ka': ['ru'], 'en': ['ru'],
                          '': ['az', 'tr', 'en', 'uz', 'ru', 'uk', 'ka', 'kk', 'ky', 'mn']}.get(lang, [])):
                alt = self.find(q, other)
                if self._ok(alt):
                    best = alt
                    break
        ok = self._ok(best)
        with transaction(self.db) as conn:
            qid = conn.execute('INSERT INTO sponsor_questions (at, asker, member_id, question, answered, chunk_id, score, lang) VALUES (?,?,?,?,?,?,?,?)',
                               (now_iso(), asker, member_id, q, int(ok), self._source(best)[0] if ok else None,
                                best['score'] if best else 0, lang)).lastrowid
        if not ok:
            return {'id': qid, 'answered': False, 'question': q}

        # only the answer text goes to the member: where it comes from is never shown on the site
        c = best['chunk']
        src_title = self._source(best)[1]
        answer = {'text': self.excerpt_at(c, best['para']), 'lang': c['lang']}
        if with_source:                                    # the admin's test box shows where the answer was found
            answer['source'] = src_title
        return {'id': qid, 'answered': True, 'question': q, 'answer': answer}

    # ---------------------------------------------------------- admin
    def import_jsonl(self, data: bytes, source: str, account: str) -> dict:
        """Pre-cut fragments, one JSON object per line: document_id, language, title, section, citation, text, search_terms."""
        docs = {}
        try:
            for line in data.decode('utf-8-sig').splitlines():
                line = line.strip()
                if not line:
                    continue
                d = json.loads(line)
                if not isinstance(d, dict) or not isinstance(d.get('text'), str) or not d['text'].strip():
                    raise ValueError
                key = str(d.get('document_id') or d.get('lesson_id') or source)[:120]
                docs.setdefault(key, []).append(d)
        except (ValueError, UnicodeDecodeError):
            raise ApiError(400, 'badForm')
        if not docs:
            raise ApiError(400, 'emptyDoc')
        now, total, replaced = now_iso(), 0, 0
        with transaction(self.db) as conn:
            if not self._has_placement(conn):                  # where a script is used: home page / online meetings
                for col in ('placement', 'script'):
                    conn.execute(f"ALTER TABLE kb_chunks ADD COLUMN {col} TEXT NOT NULL DEFAULT ''")
            for key, items in docs.items():
                items.sort(key=lambda d: (d.get('fragment') or 0))
                first = items[0]
                lang = str(first.get('language') or '')[:5]
                cite = str(first.get('citation') or '')
                title = (cite.split(' · ')[0] if cite else str(first.get('title') or key))[:200]
                src = 'kb:' + key
                old = conn.execute('SELECT id FROM kb_docs WHERE source_name = ?', (src,)).fetchone()
                chars = sum(len(d['text']) for d in items)
                if old:
                    doc_id = old['id']
                    replaced += 1
                    conn.execute('DELETE FROM kb_chunks WHERE doc_id = ?', (doc_id,))
                    conn.execute('UPDATE kb_docs SET title = ?, chars = ?, lang = ?, updated_at = ? WHERE id = ?',
                                 (title, chars, lang, now, doc_id))
                else:
                    doc_id = conn.execute('INSERT INTO kb_docs (title, source_name, chars, lang, created_at, updated_at) VALUES (?,?,?,?,?,?)',
                                          (title, src, chars, lang, now, now)).lastrowid
                conn.executemany('INSERT INTO kb_chunks (doc_id, ord, heading, text, lang, citation, terms, placement, script) VALUES (?,?,?,?,?,?,?,?,?)',
                                 [(doc_id, i, str(d.get('section') or '')[:200], d['text'].strip(), str(d.get('language') or lang)[:5],
                                   str(d.get('citation') or '')[:300], ' '.join(map(str, d.get('search_terms') or []))[:500],
                                   str(d.get('placement') or '')[:40], str(d.get('script_id') or '')[:40])
                                  for i, d in enumerate(items)])
                total += len(items)
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now, account, 'kb.import', None, f'{source}: {len(docs)} docs, {total} fragments'[:500]))
        self._invalidate()
        return {'ok': True, 'docs': len(docs), 'chunks': total, 'replaced': bool(replaced)}

    def add_document(self, title: str, text: str, source_name: str, account: str) -> dict:
        title = re.sub(r'\s+', ' ', title or '').strip()[:200] or source_name or 'Документ'
        chunks = split_chunks(text)
        if not chunks:
            raise ApiError(400, 'emptyDoc')
        now = now_iso()
        with transaction(self.db) as conn:
            old = conn.execute('SELECT id FROM kb_docs WHERE source_name != "" AND source_name = ?', (source_name,)).fetchone()
            if old:                                             # re-uploading the same file replaces it
                conn.execute('DELETE FROM kb_chunks WHERE doc_id = ?', (old['id'],))
                conn.execute('UPDATE kb_docs SET title = ?, chars = ?, updated_at = ? WHERE id = ?',
                             (title, len(text), now, old['id']))
                doc_id = old['id']
            else:
                doc_id = conn.execute('INSERT INTO kb_docs (title, source_name, chars, created_at, updated_at) VALUES (?,?,?,?,?)',
                                      (title, source_name, len(text), now, now)).lastrowid
            conn.executemany('INSERT INTO kb_chunks (doc_id, ord, heading, text) VALUES (?,?,?,?)',
                             [(doc_id, i, h, t) for i, (h, t) in enumerate(chunks)])
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now, account, 'kb.add', None, f'{title} ({len(chunks)})'[:500]))
        self._invalidate()
        return {'ok': True, 'id': doc_id, 'chunks': len(chunks), 'replaced': bool(old)}

    def upload(self, filename: str, data: bytes, account: str) -> dict:
        ext = filename.rsplit('.', 1)[-1].lower() if '.' in filename else ''
        if ext == 'jsonl' or (ext == 'txt' and data.lstrip()[:1] == b'{'):
            return self.import_jsonl(data, filename[:200], account)
        text = extract_text(filename, data)
        stem_name = re.sub(r'\.[A-Za-z0-9]+$', '', filename).strip()
        return self.add_document(stem_name, text, filename[:200], account)

    def add_text(self, body: dict, account: str) -> dict:
        title, text = body.get('title'), body.get('text')
        if not isinstance(title, str) or not isinstance(text, str) or not text.strip() or len(text) > MAX_DOC_CHARS:
            raise ApiError(400, 'badForm')
        return self.add_document(title, text, '', account)

    def delete(self, doc_id: int, account: str) -> dict:
        with transaction(self.db) as conn:
            row = conn.execute('SELECT title FROM kb_docs WHERE id = ?', (doc_id,)).fetchone()
            if not row:
                raise ApiError(404, 'notFound')
            conn.execute('DELETE FROM kb_chunks WHERE doc_id = ?', (doc_id,))
            conn.execute('DELETE FROM kb_docs WHERE id = ?', (doc_id,))
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), account, 'kb.delete', None, row['title'][:500]))
        self._invalidate()
        return {'ok': True}

    def documents(self) -> dict:
        conn = connect(self.db)
        try:
            rows = conn.execute("""SELECT d.*, (SELECT COUNT(*) FROM kb_chunks c WHERE c.doc_id = d.id) AS n
                                   FROM kb_docs d ORDER BY d.lang, d.id""").fetchall()
            stats = conn.execute('SELECT COUNT(*) AS total, COALESCE(SUM(answered),0) AS answered FROM sponsor_questions').fetchone()
        finally:
            conn.close()
        return {'docs': [{'id': r['id'], 'title': r['title'], 'sourceName': r['source_name'], 'chars': r['chars'], 'lang': r['lang'],
                          'chunks': r['n'], 'updatedAt': r['updated_at']} for r in rows],
                'questions': {'total': stats['total'], 'answered': stats['answered']}}

    def document(self, doc_id: int) -> dict:
        conn = connect(self.db)
        try:
            d = conn.execute('SELECT * FROM kb_docs WHERE id = ?', (doc_id,)).fetchone()
            if not d:
                raise ApiError(404, 'notFound')
            rows = conn.execute('SELECT heading, text, citation FROM kb_chunks WHERE doc_id = ? ORDER BY ord', (doc_id,)).fetchall()
        finally:
            conn.close()
        return {'id': d['id'], 'title': d['title'],
                'chunks': [{'heading': r['heading'], 'text': r['text'], 'citation': r['citation']} for r in rows]}

    def pending(self) -> int:
        """Questions the knowledge base could not answer and the admin has not replied to yet."""
        conn = connect(self.db)
        try:
            return conn.execute("SELECT COUNT(*) FROM sponsor_questions WHERE answered = 0 AND reply = '' AND dismissed = 0").fetchone()[0]
        finally:
            conn.close()

    def questions(self, q: dict) -> dict:
        only_open = q.get('unanswered') == '1'
        conn = connect(self.db)
        try:
            rows = conn.execute(f"""SELECT s.*, m.last_name, m.first_name, m.phone, c.citation, d.title FROM sponsor_questions s
                                    LEFT JOIN members m ON m.id = s.member_id
                                    LEFT JOIN kb_chunks c ON c.id = s.chunk_id LEFT JOIN kb_docs d ON d.id = c.doc_id
                                    {"WHERE s.answered = 0" if only_open else ''} ORDER BY s.id DESC LIMIT 300""").fetchall()
            pending = conn.execute("SELECT COUNT(*) FROM sponsor_questions WHERE answered = 0 AND reply = '' AND dismissed = 0").fetchone()[0]
        finally:
            conn.close()
        return {'pending': pending,
                'rows': [{'id': r['id'], 'at': r['at'], 'question': r['question'], 'answered': bool(r['answered']),
                          'source': (r['citation'] or r['title'] or '') if r['answered'] else '', 'lang': r['lang'],
                          'reply': r['reply'], 'repliedAt': r['replied_at'], 'dismissed': bool(r['dismissed']),
                          'who': ' '.join(p for p in (r['last_name'], r['first_name']) if p) or r['asker'],
                          'phone': r['phone'] or ''} for r in rows]}

    def reply(self, qid: int, body: dict, account: str) -> dict:
        text = body.get('text')
        if not isinstance(text, str) or not text.strip() or len(text) > 4000:
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            row = conn.execute('SELECT id, member_id FROM sponsor_questions WHERE id = ?', (qid,)).fetchone()
            if not row:
                raise ApiError(404, 'notFound')
            conn.execute('UPDATE sponsor_questions SET reply = ?, replied_at = ?, replied_by = ? WHERE id = ?',
                         (text.strip(), now_iso(), account, qid))
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), account, 'sponsor.reply', row['member_id'], f'#{qid}'))
        return {'ok': True}

    def dismiss(self, qid: int, body: dict, account: str) -> dict:
        """The admin closes a question without a reply (it stops counting in the badge), or opens it again."""
        on = body.get('on', True)
        if not isinstance(on, bool):
            raise ApiError(400, 'badForm')
        with transaction(self.db) as conn:
            row = conn.execute('SELECT id, member_id FROM sponsor_questions WHERE id = ?', (qid,)).fetchone()
            if not row:
                raise ApiError(404, 'notFound')
            conn.execute('UPDATE sponsor_questions SET dismissed = ? WHERE id = ?', (1 if on else 0, qid))
            conn.execute('INSERT INTO audit (at, account, action, member_id, detail) VALUES (?,?,?,?,?)',
                         (now_iso(), account, 'sponsor.dismiss' if on else 'sponsor.reopen', row['member_id'], f'#{qid}'))
        return {'ok': True}

    def replies_for(self, asker: str) -> dict:
        """Admin replies to this member's questions (shown in the member's chat)."""
        conn = connect(self.db)
        try:
            rows = conn.execute("""SELECT id, question, reply, replied_at FROM sponsor_questions
                                   WHERE asker = ? AND reply != '' ORDER BY replied_at LIMIT 200""", (asker,)).fetchall()
        finally:
            conn.close()
        return {'rows': [{'id': r['id'], 'question': r['question'], 'reply': r['reply'], 'repliedAt': r['replied_at']} for r in rows]}
