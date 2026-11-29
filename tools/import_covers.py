"""Attach lesson covers from a folder of pictures (they can be changed later in the admin panel).

  python3 -I tools/import_covers.py ~/Downloads/covers            # language from the folder names
  python3 -I tools/import_covers.py ~/Downloads/covers_uk --lang uk

Every lesson has one cover per site language (ru, az, en, tr, uk, ka). The language is --lang, or it is read
from the folder names ("RU", "UK", "Українська", "ქართული", "Azərbaycan", ...); without either it is Russian.
Subfolders are searched too. The first number in the file name is the lesson number:
  "Тест 01" / "Test 01" / "ტესტი 01": 01 -> the compatibility test, 02 -> the final test;
  in a folder or file named "Вводные обучения" / "Обучение" / "training": 01..04 -> intro steps 2–5
  (Financial literacy, Presentation, Business start conditions, Final meeting);
  anything else: 01..27 -> modules 1–27.
On macOS the pictures are stored as web-sized JPEG (1600 px).
Supported formats: JPG, PNG, WEBP. Works with the server stopped or running.
"""
import os
import re
import secrets
import shutil
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'server'))

from admin import COVER_EXT, Admin  # noqa: E402
from app import Config  # noqa: E402
from store import init_db  # noqa: E402

STEP_KEYS = {1: 'p2', 2: 'p3', 3: 'p4', 4: 'p5'}
TEST_KEYS = {1: 'p1', 2: 'p-final'}
LANG_NAMES = [
    ('uz', r'(?:^|[\s_\-(])uz(?:$|[\s_\-)])|o‘zbek|uzbek|узбек'),
    ('kk', r'(?:^|[\s_\-(])(?:kk|kz)(?:$|[\s_\-)])|қазақ|kazakh|казах'),
    ('mn', r'(?:^|[\s_\-(])mn(?:$|[\s_\-)])|монгол|mongol'),
    ('ky', r'(?:^|[\s_\-(])(?:ky|kg)(?:$|[\s_\-)])|кыргыз|kyrgyz|киргиз'),
    ('uk', r'(?:^|[\s_\-(])(?:uk|ua)(?:$|[\s_\-)])|україн|украин|ukrain'),
    ('ka', r'(?:^|[\s_\-(])(?:ka|ge|geo)(?:$|[\s_\-)])|ქართ|грузин|gürcü|gurcu|georgia'),
    ('az', r'(?:^|[\s_\-(])az(?:$|[\s_\-)])|azərb|azerb|азерб'),
    ('tr', r'(?:^|[\s_\-(])tr(?:$|[\s_\-)])|türk|turk|турец'),
    ('en', r'(?:^|[\s_\-(])(?:en|eng)(?:$|[\s_\-)])|english|англ|ingilis|ingiliz'),
    ('ru', r'(?:^|[\s_\-(])ru(?:$|[\s_\-)])|русск|rus(?:ca|sian|ian)'),
]


def folder_lang(path: Path, base: Path):
    """Language of a picture from its folder names (the folder given on the command line included)."""
    for part in [base.name] + list(path.relative_to(base).parts[:-1]):
        low = part.lower()
        for lang, rx in LANG_NAMES:
            if re.search(rx, low):
                return lang
    return None


def load_env():
    env = dict(os.environ)
    path = ROOT / 'config.env'
    if path.exists():
        for line in path.read_text(encoding='utf-8').splitlines():
            line = line.strip()
            if line and not line.startswith('#') and '=' in line:
                k, v = line.split('=', 1)
                env.setdefault(k.strip(), v.strip().strip('"').strip("'"))
    return env


def lesson_key(path: Path, base: Path):
    """Lesson key from the first number in the file name; folder or file name decides step vs module."""
    m = re.search(r'\d+', path.stem)
    if not m:
        return None
    n = int(m.group())
    folders = [part.lower() for part in path.relative_to(base).parts[:-1]]
    t = re.match(r'^\W*(?:тест|test|ტესტი?)[\s_\-]*0*(\d+)', path.stem.lower())
    if t:                                         # "Тест 01" -> compatibility test, "Тест 02" -> final test
        return TEST_KEYS.get(int(t.group(1)))
    if any(re.search(r'тест|test|ტესტ', f) for f in folders):   # a "TEST" folder: 01 -> compatibility, 02 -> final
        return TEST_KEYS.get(n)
    # intro steps vs modules: only the folder names decide (a file "01_Введение" is module 1)
    context = ' '.join(folders) or path.stem.lower()
    if re.search(r'обуч|вводн|навча|вступн|obuch|train|tren|təlim|telim|eğitim|egitim|giriş|giris|სწავლ|შესავ|step|этап|кіріспе|киришүү|оршил|kirish', context):
        return STEP_KEYS.get(n)
    if 1 <= n <= 27:
        return f'm{n}'
    return None


def web_copy(src: Path, dest_dir: Path) -> str:
    """Store a web-sized JPEG (macOS sips) or, if that is unavailable, the original file."""
    stored = secrets.token_hex(16) + '.jpg'
    sips = shutil.which('sips')
    if sips:
        r = subprocess.run([sips, '-s', 'format', 'jpeg', '-s', 'formatOptions', '82', '-Z', '1600', str(src),
                            '--out', str(dest_dir / stored)], capture_output=True)
        if r.returncode == 0 and (dest_dir / stored).is_file():
            return stored
    ext = src.suffix.lower().lstrip('.')
    stored = secrets.token_hex(16) + '.' + ('jpg' if ext == 'jpeg' else ext)
    shutil.copyfile(src, dest_dir / stored)
    return stored


def main() -> int:
    args = sys.argv[1:]
    forced = None
    if '--lang' in args:
        i = args.index('--lang')
        forced = (args[i + 1] if i + 1 < len(args) else '').lower()
        del args[i:i + 2]
        if forced not in ('ru', 'az', 'en', 'tr', 'uk', 'ka', 'uz', 'kk', 'mn', 'ky'):
            print('--lang must be one of: ru az en tr uk ka uz kk mn ky')
            return 1
    if len(args) != 1:
        print(__doc__)
        return 1
    folder = Path(args[0]).expanduser()
    if not folder.is_dir():
        print(f'Folder not found: {folder}')
        return 1
    cfg = Config(load_env())
    init_db(cfg.db)
    admin = Admin(cfg.db, cfg.media_dir)
    done, skipped = {}, []
    for path in sorted(folder.rglob('*')):
        ext = path.suffix.lower().lstrip('.')
        if not path.is_file() or ext not in COVER_EXT:
            continue
        key = lesson_key(path, folder)
        if not key:
            skipped.append(path.name)
            continue
        lang = forced or folder_lang(path, folder) or 'ru'
        stored = web_copy(path, cfg.media_dir)
        admin.set_cover_file(key, stored, path.name, 'import', lang)
        done[(lang, key)] = path.name
    for lang, key in sorted(done, key=lambda lk: (lk[0], lk[1][0], int(re.sub(r'\D', '', lk[1]) or 0))):
        print(f'  {lang}  {key:>7}  ←  {done[(lang, key)]}')
    print(f'Covers attached: {len(done)}')
    if skipped:
        print('Not matched (no lesson number in the name): ' + ', '.join(skipped))
    return 0


if __name__ == '__main__':
    sys.exit(main())
