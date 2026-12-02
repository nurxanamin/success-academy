import json
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CYR = re.compile('[А-Яа-яЁё]')


def plan():
    s = (ROOT / 'tools' / 'patches' / 'rewards_plan.js').read_text(encoding='utf-8')
    a = s.index('const PLAN_TX = ') + len('const PLAN_TX = ')
    return json.JSONDecoder().raw_decode(s[a:])[0]


def shape(x):
    if isinstance(x, str):
        return 's'
    if isinstance(x, list):
        return [shape(v) for v in x]
    return {k: shape(v) for k, v in sorted(x.items())}


def leaves(x):
    if isinstance(x, str):
        yield x
    elif isinstance(x, list):
        for v in x:
            yield from leaves(v)
    else:
        for v in x.values():
            yield from leaves(v)


class PlanLanguages(unittest.TestCase):
    def test_built_in_languages_match_russian(self):
        d = plan()
        self.assertEqual(len(d['ru']['names']), 10)
        for lang in ('az', 'en', 'tr'):
            self.assertEqual(shape(d[lang]), shape(d['ru']), lang)
            self.assertFalse([x for x in leaves(d[lang]) if CYR.search(x)], lang)

    def test_extra_languages_translate_every_phrase(self):
        ru = set(leaves(plan()['ru']))
        for lang in ('uk', 'ka', 'uz', 'kk', 'mn', 'ky'):
            m = json.loads((ROOT / 'tools' / 'patches' / f'{lang}.json').read_text(encoding='utf-8'))
            self.assertEqual([x for x in ru if x not in m], [], lang)
            if lang != 'uk' and lang != 'kk' and lang != 'ky' and lang != 'mn':
                self.assertFalse([x for x in ru if CYR.search(m[x])], lang)


if __name__ == '__main__':
    unittest.main()
