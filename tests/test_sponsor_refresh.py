"""The virtual sponsor sees documents another process imported (an import script, the preview) without a restart."""
import json
import sys
import tempfile
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'server'))
import store  # noqa: E402
from sponsor import Sponsor  # noqa: E402


def jsonl(doc, lang, text):
    return json.dumps({'document_id': doc, 'language': lang, 'title': 'Список контактов', 'section': '', 'text': text,
                       'citation': f'Список контактов [{doc}-f001]', 'fragment': 0}, ensure_ascii=False).encode('utf-8')


class SponsorRefresh(unittest.TestCase):
    def test_import_by_another_process_is_seen(self):
        with tempfile.TemporaryDirectory() as tmp:
            db = Path(tmp) / 'kb.sqlite3'
            store.init_db(db)
            site, script = Sponsor(db), Sponsor(db)          # the running site and an import script
            site.import_jsonl(jsonl('ru-a', 'ru', 'Чтобы составить список знакомых, запишите всех знакомых и оцените каждого.'), 'a', 't')
            self.assertTrue(site._ok(site.find('Как составить список знакомых?', 'ru')))
            q = 'Тізімді қалай құру керек?'
            self.assertFalse(site._ok(site.find(q, 'kk')))
            script.import_jsonl(jsonl('kk-a', 'kk', 'Таныстар тізімін құру үшін барлық таныстарыңызды тізімге жазып, әрқайсысын бағалаңыз.'), 'b', 't')
            site._checked = 0                                 # 30 s later
            self.assertTrue(site._ok(site.find(q, 'kk')))


if __name__ == '__main__':
    unittest.main()
