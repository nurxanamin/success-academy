"""Load lecture files into the Virtual Sponsor knowledge base.

    python3 -I tools/import_kb.py <folder or file> [...]

Reads every .docx / .pptx / .txt / .md file (subfolders included). A file that was loaded before
(same file name) is replaced, so the command can be re-run after editing lectures.
"""
from __future__ import annotations

import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'server'))
from app import Config  # noqa: E402
sys.path.insert(0, str(ROOT / "tools"))
from import_covers import load_env  # noqa: E402
from store import ApiError, init_db  # noqa: E402
from sponsor import KB_EXT, Sponsor  # noqa: E402


def main(args) -> int:
    if not args:
        print(__doc__.strip())
        return 2
    cfg = Config(load_env())
    init_db(cfg.db)
    kb = Sponsor(cfg.db)
    files = []
    for a in args:
        p = Path(a).expanduser()
        files += [p] if p.is_file() else sorted(x for x in p.rglob('*') if x.is_file())
    files = [f for f in files if f.suffix.lower().lstrip('.') in KB_EXT and not f.name.startswith(('~$', '.'))]
    if not files:
        print('No .docx / .pptx / .txt / .md files found.')
        return 1
    total = 0
    for f in files:
        try:
            r = kb.upload(f.name, f.read_bytes(), 'import')
            total += r['chunks']
            print(f"{'replaced' if r['replaced'] else 'added   '}  {r['chunks']:4d} fragments  {f.name}")
        except ApiError as err:
            print(f'skipped   ({err.code})  {f.name}')
    print(f'Done: {len(files)} files, {total} fragments.')
    return 0


if __name__ == '__main__':
    sys.exit(main(sys.argv[1:]))
