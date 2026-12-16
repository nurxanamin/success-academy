"""Replace the whole knowledge base of the Virtual Sponsor with a checked export, in one transaction.

    python3 -I tools/replace_kb.py <folder> <database> [--apply]
    python3 -I tools/replace_kb.py --rollback <saved.json> <database>

<folder>: manifest.json and one .jsonl per language. Without --apply only the checks run. Before the change the
current knowledge base is saved next to the database (kb-before-<time>.json); all other tables must stay as they were.
Restart the services afterwards: the search index is kept in memory.
"""
import hashlib
import json
import sqlite3
import sys
import time
from collections import Counter, defaultdict
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'server'))
from sponsor import Sponsor  # noqa: E402

KB = ('kb_docs', 'kb_chunks')
SKIP = KB + ('audit', 'sqlite_sequence')


def check(folder: Path) -> list:
    man = json.loads((folder / 'manifest.json').read_text('utf-8'))
    for name, digest in man['sha256'].items():
        assert hashlib.sha256((folder / name).read_bytes()).hexdigest() == digest, f'checksum: {name}'
    rows, orders = [], set()
    for lang in man['languages']:
        part = [json.loads(x) for x in (folder / f'{lang}.jsonl').read_text('utf-8').splitlines() if x.strip()]
        assert all(r['language'] == lang and r['text'].strip() for r in part), lang
        lessons = {r['lesson_id']: r['course_order'] for r in part}
        assert Counter(x.split('-')[0] for x in lessons) == {'lecture': 4, 'module': 27}, lang
        orders.add(tuple(sorted(lessons, key=lessons.get)))
        scripts = Counter(r['placement'] for r in part)
        assert (scripts['home'], scripts['online_meetings']) == (3, 6), lang
        rows += part
    assert len(orders) == 1, 'lesson order differs'
    assert len({r['id'] for r in rows}) == len(rows) == man['fragments']
    docs = defaultdict(list)
    for r in rows:
        docs[r['document_id']].append(r['fragment'])
    assert len(docs) == man['documents'] and all(sorted(v) == list(range(1, len(v) + 1)) for v in docs.values())
    return rows


def others(conn) -> dict:
    names = [r[0] for r in conn.execute("SELECT name FROM sqlite_master WHERE type = 'table'") if r[0] not in SKIP]
    return {n: conn.execute(f'SELECT COUNT(*) FROM "{n}"').fetchone()[0] for n in names}


def rollback(saved: Path, db: Path) -> None:
    data = json.loads(saved.read_text('utf-8'))
    conn = sqlite3.connect(db, timeout=30)
    with conn:
        for t in reversed(KB):
            conn.execute(f'DELETE FROM {t}')
        for t in KB:
            for r in data[t]:
                conn.execute(f"INSERT INTO {t} ({','.join(r)}) VALUES ({','.join('?' * len(r))})", tuple(r.values()))
    print('restored', {t: len(data[t]) for t in KB})


def main() -> None:
    if sys.argv[1] == '--rollback':
        return rollback(Path(sys.argv[2]), Path(sys.argv[3]))
    folder, db = Path(sys.argv[1]), Path(sys.argv[2])
    rows = check(folder)
    print('files ok:', len(rows), 'fragments')
    if '--apply' not in sys.argv:
        return None
    conn = sqlite3.connect(db, timeout=30)
    conn.row_factory = sqlite3.Row
    saved = db.parent / f"kb-before-{time.strftime('%Y%m%d-%H%M%S')}.json"
    saved.write_text(json.dumps({t: [dict(r) for r in conn.execute(f'SELECT * FROM {t}')] for t in KB}, ensure_ascii=False), 'utf-8')
    saved.chmod(0o600)
    before = others(conn)
    keys = {'kb:' + r['document_id'] for r in rows}
    stale = [r[0] for r in conn.execute('SELECT source_name FROM kb_docs') if r[0] not in keys]
    r = Sponsor(db).import_jsonl('\n'.join(json.dumps(x, ensure_ascii=False) for x in rows).encode(), 'AcademyImport', 'system')
    got = Counter((x[0], x[1], x[2]) for x in conn.execute(
        "SELECT d.source_name, c.ord, c.text FROM kb_chunks c JOIN kb_docs d ON d.id = c.doc_id"))
    want = Counter(('kb:' + x['document_id'], x['fragment'] - 1, x['text'].strip()) for x in rows)
    print('imported', r, '| texts identical:', not want - got, '| other documents kept:', stale)
    after = others(conn)
    print('other tables unchanged:', before == after, {k: (before[k], after[k]) for k in before if before[k] != after[k]})
    print('rollback file:', saved)


if __name__ == '__main__':
    main()
