"""Build the package that goes to the production server.

    python3 -I tools/make_release.py            # code + a CLEAN copy of the data (no members)
    python3 -I tools/make_release.py --keep-members   # code + the data exactly as it is now

Writes release/academy-release-<date>.tar.gz. Inside:
  academy/                code (server, public pages, build tools), run.sh, deploy/ files
  academy/data/           academy.sqlite3 + media/ (only files the kept rows use)

The clean copy keeps the course content - lessons, covers, videos and materials, the virtual sponsor's
knowledge base, billing settings - and removes every member and everything personal: invitations,
device keys, sessions, test links and results, progress, certificates, notices, questions, audit log.
After the first start the admin signs in and fills in the organiser profile again (root of the tree).
config.env (passwords) is never packed: on the server it is made from deploy/config.production.env.
"""
from __future__ import annotations

import shutil
import sqlite3
import sys
import tarfile
from datetime import date
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / 'release'
CODE = ['server', 'public', 'tools', 'reference', 'deploy', 'run.sh', 'config.example.env', 'README.md']
SKIP_NAMES = {'__pycache__', '.DS_Store'}
PERSONAL = ['members', 'invitations', 'issuer_keys', 'sessions', 'test_links', 'test_results', 'invite_marks',
            'lesson_progress', 'certificates', 'notices', 'notice_recipients', 'notice_images', 'partner_birthdays_seen',
            'payments', 'subscriptions', 'sponsor_questions', 'audit', 'admin_credentials']
KEEP_FILES_SQL = [
    'SELECT cover_file FROM lessons', 'SELECT video_file FROM lessons', 'SELECT file FROM lesson_covers',
    'SELECT video_file FROM lesson_videos', 'SELECT stored FROM materials',
]


def tables(conn) -> set[str]:
    return {r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type='table'")}


def copy_db(src: Path, dst: Path, keep_members: bool) -> set[str]:
    s = sqlite3.connect(src)
    d = sqlite3.connect(dst)
    s.backup(d)                     # consistent copy even while the server is running
    s.close()
    have = tables(d)
    if not keep_members:
        for t in PERSONAL:
            if t in have:
                d.execute(f'DELETE FROM "{t}"')
        if 'sqlite_sequence' in have:
            d.execute('DELETE FROM sqlite_sequence WHERE name IN (%s)' % ','.join('?' * len(PERSONAL)), PERSONAL)
        d.commit()
        d.execute('VACUUM')
    files = set()
    sql = KEEP_FILES_SQL + ([] if not keep_members else ['SELECT photo FROM members', 'SELECT stored FROM notice_images'])
    for q in sql:
        try:
            files |= {r[0] for r in d.execute(q) if r[0]}
        except sqlite3.OperationalError:
            pass
    d.close()
    return files


def main():
    keep = '--keep-members' in sys.argv
    stage = OUT / 'stage' / 'academy'
    shutil.rmtree(OUT / 'stage', ignore_errors=True)
    stage.mkdir(parents=True)
    for name in CODE:
        src = ROOT / name
        if src.is_dir():
            shutil.copytree(src, stage / name, ignore=lambda d, names: [n for n in names if n in SKIP_NAMES])
        elif src.exists():
            shutil.copy2(src, stage / name)
    data = stage / 'data'
    (data / 'media').mkdir(parents=True)
    files = copy_db(ROOT / 'data' / 'academy.sqlite3', data / 'academy.sqlite3', keep)
    media = ROOT / 'data' / 'media'
    copied = 0
    for f in files:
        p = media / f
        if p.is_file():
            shutil.copy2(p, data / 'media' / f)
            copied += 1
    name = OUT / f'academy-release-{date.today().isoformat()}{"-with-members" if keep else ""}.tar.gz'
    with tarfile.open(name, 'w:gz') as tar:
        tar.add(stage, arcname='academy')
    shutil.rmtree(OUT / 'stage', ignore_errors=True)
    print(f'{name}  ({name.stat().st_size // 1024 // 1024} MB, media files: {copied}, members kept: {keep})')


if __name__ == '__main__':
    main()
