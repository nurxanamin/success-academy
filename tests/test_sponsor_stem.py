"""Kazakh and Kyrgyz first-person verb forms («түзөм», «құрамын») stem like the other forms of the same verb."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'server'))
from sponsor import stem, words  # noqa: E402


class FirstPerson(unittest.TestCase):
    def test_ky(self):
        self.assertEqual(stem('түзөм', 'ky'), stem('түзүү', 'ky'))
        self.assertEqual(stem('кылам', 'ky'), stem('кылуу', 'ky'))

    def test_kk(self):
        self.assertEqual(stem('құрамын', 'kk'), stem('құру', 'kk'))
        self.assertEqual(stem('жасаймын', 'kk')[:4], stem('жасау', 'kk')[:4])


class Synonyms(unittest.TestCase):
    def test_mn_bonus(self):
        self.assertEqual(words('Бинар бонус гэж юу вэ?', 'mn'), words('Бинар урамшуулал гэж юу вэ?', 'mn'))

    def test_kk_compose(self):
        self.assertEqual(words('Тізімді қалай құрастыруға болады?', 'kk'), words('Тізімді қалай құру керек?', 'kk'))


if __name__ == '__main__':
    unittest.main()
