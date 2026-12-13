"""Virtual sponsor: how question words are read (Turkish «toplantı» is a meeting, not «toplamak» points)."""
import sys
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'server'))
import sponsor  # noqa: E402


class SponsorWordsTest(unittest.TestCase):
    def test_toplanti_is_a_meeting(self):
        self.assertEqual(sponsor.words('Birini toplantıya nasıl davet ederim?', 'tr'), ['görüşme', 'invite'])
        self.assertIn('görüşme', sponsor.words('Toplantı ne zaman?', 'tr'))

    def test_toplamak_is_still_points(self):
        self.assertIn('points', sponsor.words('Kaç puan toplamam gerekiyor?', 'tr'))


if __name__ == '__main__':
    unittest.main()
