"""Meeting cover: a member's profile photo is shown while the camera is off and can be uploaded from the gallery."""
import re
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PAGE = (ROOT / 'public' / 'academy.html').read_text(encoding='utf-8')
LANGS = ('ru', 'tr', 'az', 'en', 'uk', 'ka', 'uz', 'kk', 'mn', 'ky')


class MeetPhoto(unittest.TestCase):
    def test_texts_in_all_languages(self):
        block = PAGE[PAGE.index('const MT_PHOTO_TX={'):PAGE.index('for(const [l,t] of Object.entries(MT_PHOTO_TX))')]
        for lang in LANGS:
            m = re.search(r'\n  ' + lang + r":\{photoBtn:'[^']+',photoTitle:'[^']+',photoSaved:'[^']+'\}", block)
            self.assertIsNotNone(m, lang)
        tr = re.search(r"\n  tr:\{[^\n]+", block).group(0)
        self.assertNotRegex(tr, '[А-Яа-я]')   # Turkish is not left in Russian

    def test_photo_travels_with_the_state_and_is_checked(self):
        self.assertIn("lowNet:mtLowNet(),photo:mt.photo||''}", PAGE)
        self.assertIn(r"/^\/media\/[A-Za-z0-9._-]{1,120}$/", PAGE)   # only our own media paths are shown
        self.assertIn('const ava=el.querySelector(\'.mt-ava span\'), ph=mtPhotoOk(st.photo);', PAGE)

    def test_gallery_button_only_for_members(self):
        self.assertIn("if(me&&!mt.guest){", PAGE)
        self.assertIn('<input type="file" accept="image/*" hidden>', PAGE)
        self.assertIn("apiRaw('profile/photo',null,blob", PAGE[PAGE.index('// ---- profile photo on the cover'):])


if __name__ == '__main__':
    unittest.main()
