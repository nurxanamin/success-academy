"""Embed the Uzbek, Kazakh, Mongolian and Kyrgyz admin-panel translations into public/admin.html.

The maps live in tools/admin_langs/<code>.json (Russian phrase -> translation); a phrase missing
from a map shows English. The script rewrites the line between the /*ADMIN_EXTRA*/ markers.

Usage: python3 -I tools/build_admin_langs.py
"""
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
ADMIN = ROOT / 'public' / 'admin.html'
LANGS = ('uz', 'kk', 'mn', 'ky')


def main() -> int:
    maps = {}
    for code in LANGS:
        f = ROOT / 'tools' / 'admin_langs' / f'{code}.json'
        maps[code] = json.loads(f.read_text(encoding='utf-8')) if f.exists() else {}
    page = ADMIN.read_text(encoding='utf-8')
    rx = re.compile(r'/\*ADMIN_EXTRA\*/.*?/\*/ADMIN_EXTRA\*/', re.S)
    if len(rx.findall(page)) != 1:
        print('ADMIN_EXTRA marker not found', file=sys.stderr)
        return 1
    body = json.dumps(maps, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    page = rx.sub(lambda _: f'/*ADMIN_EXTRA*/const ADMIN_EXTRA = {body};/*/ADMIN_EXTRA*/', page)
    ADMIN.write_text(page, encoding='utf-8')
    print('admin.html: ' + ', '.join(f'{c} {len(maps[c])}' for c in LANGS))
    return 0


if __name__ == '__main__':
    sys.exit(main())
