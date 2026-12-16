"""Knowledge base loaded as fragments cut by length: section titles are found in the text, host texts stay hidden."""
import json
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'server'))
from sponsor import Sponsor  # noqa: E402
from store import init_db  # noqa: E402


def row(n, text, **kw):
    return dict({'document_id': 'ru-module-04', 'language': 'ru', 'title': 'Продукция', 'section': 'Продукция', 'fragment': n,
                 'citation': f'Продукция [f{n}]', 'text': text, 'placement': 'course', 'script_id': ''}, **kw)


class Sections(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.TemporaryDirectory()
        self.addCleanup(self.tmp.cleanup)
        db = Path(self.tmp.name) / 't.sqlite3'
        init_db(db)
        self.kb = Sponsor(db)
        self.rows = [
            row(1, 'Начнём со Смарт патч\nЭтот пластырь поддерживает суставы и опорно-двигательную систему человека.\n'
                   'Как пользоваться Смарт патч'),
            row(2, 'В упаковке тридцать штук. Один пластырь действует сорок восемь часов, затем его меняют.\n'
                   'Перейдём к Пауэр патч\nВ упаковке тридцать штук. Один пластырь действует двадцать четыре часа, затем его меняют.'),
            row(3, '01  ·  Знакомство\nДобро пожаловать, секретная подсказка ведущего про фиолетовый зонтик.',
                placement='online_meetings', script_id='online-01'),
        ]
        self.load()

    def load(self):
        return self.kb.import_jsonl('\n'.join(json.dumps(r, ensure_ascii=False) for r in self.rows).encode(), 'ru.jsonl', 'test')

    def ask(self, q):
        return self.kb.ask('t', None, {'question': q, 'lang': 'ru'}, with_source=True)

    def test_answer_comes_from_the_product_asked_about(self):
        a = self.ask('Сколько часов действует Power Patch?')['answer']
        self.assertTrue(a['text'].startswith('В упаковке тридцать штук. Один пластырь действует двадцать четыре'))
        a = self.ask('Как пользоваться Smart Patch?')['answer']
        self.assertIn('сорок восемь', a['text'])
        self.assertEqual(a['source'], 'Продукция [f2]')          # the stored fragment, although its title is in f1

    def test_host_texts_are_kept_but_never_answer(self):
        self.assertFalse(self.ask('Что за фиолетовый зонтик?')['answered'])
        self.assertIn('зонтик', self.kb.document(1)['chunks'][2]['text'])

    def test_second_import_replaces(self):
        self.assertTrue(self.load()['replaced'])
        self.assertEqual(len(self.kb.documents()['docs']), 1)
        self.assertEqual(self.kb.documents()['docs'][0]['chunks'], 3)


if __name__ == '__main__':
    unittest.main()
