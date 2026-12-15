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


if __name__ == '__main__':
    unittest.main()
