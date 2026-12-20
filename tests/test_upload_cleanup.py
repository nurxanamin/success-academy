"""Leftovers of interrupted uploads (.up-*, .part-*) older than a day go away when a new upload starts."""
import io
import os
import sys
import tempfile
import time
import types
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'server'))
import admin  # noqa: E402


class UploadCleanupTest(unittest.TestCase):
    def test_old_leftovers_removed_fresh_and_real_files_kept(self):
        cls = next(c for c in vars(admin).values() if isinstance(c, type) and hasattr(c, 'save_chunk'))
        media = Path(tempfile.mkdtemp())
        old = time.time() - 2 * 86400
        for name, aged in (('.part-a.mov', True), ('.up-b', True), ('.part-c.mov', False), ('real.mp4', True)):
            (media / name).write_bytes(b'x')
            if aged:
                os.utime(media / name, (old, old))
        me = types.SimpleNamespace(media=media)
        cls.save_chunk(me, io.BytesIO(b'12345'), 5, 'v.mp4', {'mp4': 'video/mp4'}, 100, 'a' * 32, 0, 10)
        left = {p.name for p in media.iterdir()}
        self.assertNotIn('.part-a.mov', left)
        self.assertNotIn('.up-b', left)
        self.assertLessEqual({'.part-c.mov', 'real.mp4'}, left)


class UploadDropTest(unittest.TestCase):
    """A connection that drops in the middle of a piece: its half is forgotten, the piece sent again is taken."""
    def test_piece_cut_off_then_sent_again(self):
        cls = next(c for c in vars(admin).values() if isinstance(c, type) and hasattr(c, 'save_chunk'))
        media = Path(tempfile.mkdtemp()); me = types.SimpleNamespace(media=media)
        uid, ext = 'b' * 32, {'mp4': 'video/mp4'}
        self.assertIsNone(cls.save_chunk(me, io.BytesIO(b'AAAAA'), 5, 'v.mp4', ext, 100, uid, 0, 15))
        with self.assertRaises(admin.ApiError) as e:      # only 2 of 5 bytes arrive
            cls.save_chunk(me, io.BytesIO(b'BB'), 5, 'v.mp4', ext, 100, uid, 5, 15)
        self.assertEqual(e.exception.status, 408)          # the admin panel retries 408
        self.assertEqual((media / ('.up-' + uid)).stat().st_size, 5)
        self.assertIsNone(cls.save_chunk(me, io.BytesIO(b'BBBBB'), 5, 'v.mp4', ext, 100, uid, 5, 15))
        stored, _, _ = cls.save_chunk(me, io.BytesIO(b'CCCCC'), 5, 'v.mp4', ext, 100, uid, 10, 15)
        self.assertEqual((media / stored).read_bytes(), b'AAAAABBBBBCCCCC')

    def test_half_piece_left_by_an_older_server_is_overwritten(self):
        cls = next(c for c in vars(admin).values() if isinstance(c, type) and hasattr(c, 'save_chunk'))
        media = Path(tempfile.mkdtemp()); me = types.SimpleNamespace(media=media)
        uid, ext = 'c' * 32, {'mp4': 'video/mp4'}
        (media / ('.up-' + uid)).write_bytes(b'AAAAABB')    # piece 2 cut off after 2 bytes
        self.assertIsNone(cls.save_chunk(me, io.BytesIO(b'BBBBB'), 5, 'v.mp4', ext, 100, uid, 5, 15))
        stored, _, _ = cls.save_chunk(me, io.BytesIO(b'CCCCC'), 5, 'v.mp4', ext, 100, uid, 10, 15)
        self.assertEqual((media / stored).read_bytes(), b'AAAAABBBBBCCCCC')


if __name__ == '__main__':
    unittest.main()
