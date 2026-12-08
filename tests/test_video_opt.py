"""Phone-friendly copies of lesson videos: the lesson switches to the light MP4, the original is removed;
a failed conversion keeps the original. A stand-in for ffmpeg writes the output file."""
import shutil
import sqlite3
import sys
import time
import unittest
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(ROOT / 'server'))
import admin as admin_mod  # noqa: E402
from store import Store  # noqa: E402
from video_opt import VideoOptimizer, lite_for  # noqa: E402

TMP = ROOT / '.test-tmp-video'


def fake_ffmpeg(path: Path, ok: bool):
    # last argument is the output file; write a small "converted" file (or fail)
    path.write_text('#!/bin/sh\n' + ('for a; do out="$a"; done\nprintf small > "$out"\n' if ok else 'echo broken >&2\nexit 1\n'))
    path.chmod(0o755)


class VideoOptTest(unittest.TestCase):
    def setUp(self):
        shutil.rmtree(TMP, ignore_errors=True)
        (TMP / 'media').mkdir(parents=True)
        self.db = TMP / 'v.sqlite3'
        Store(self.db, 50)
        self.admin = admin_mod.Admin(self.db, TMP / 'media')

    def tearDown(self):
        shutil.rmtree(TMP, ignore_errors=True)

    def upload(self, name='lesson.mov'):
        stored = 'a' * 32 + '.mov'
        (TMP / 'media' / stored).write_bytes(b'x' * 5000)
        self.admin.set_video_file('m1', stored, name, 'test', 'ru')
        return stored

    def wait_status(self, opt, file, timeout=10):
        end = time.time() + timeout
        while time.time() < end:
            row = sqlite3.connect(self.db).execute('SELECT status, new_file FROM video_jobs WHERE file = ?', (file,)).fetchone()
            if row and row[0] in ('done', 'failed', 'kept'):
                return row
            time.sleep(0.1)
        self.fail('job did not finish')

    def test_converted_copy_replaces_the_original(self):
        stored = self.upload()
        fake_ffmpeg(TMP / 'ffmpeg', True)
        opt = VideoOptimizer(self.db, TMP / 'media', {'ACADEMY_FFMPEG': str(TMP / 'ffmpeg')})
        opt.start()
        status, new = self.wait_status(opt, stored)
        self.assertEqual(status, 'done')
        self.assertTrue(new.endswith('.mp4'))
        current = sqlite3.connect(self.db).execute("SELECT video_file, video_name FROM lessons WHERE key = 'm1'").fetchone()
        self.assertEqual(current, (new, 'lesson.mov'))
        self.assertFalse((TMP / 'media' / stored).exists())
        self.assertTrue((TMP / 'media' / new).exists())
        self.assertEqual(opt.pending(), set())
        # a page opened before the conversion still links the original: it leads to the light copy
        self.assertEqual(opt.replacement(stored), new)
        self.assertIsNone(opt.replacement('b' * 32 + '.mov'))

    def test_light_copies_for_weak_connections(self):
        """Every lesson video gets a 480p copy and a sound-only copy; they are served with the lesson's name
        and removed when the lesson gets another video."""
        stored = 'd' * 32 + '.mp4'
        (TMP / 'media' / stored).write_bytes(b'x' * 5000)
        self.admin.set_video_file('m1', stored, 'talk.mp4', 'test', 'ru')
        fake_ffmpeg(TMP / 'ffmpeg', True)
        opt = VideoOptimizer(self.db, TMP / 'media', {'ACADEMY_FFMPEG': str(TMP / 'ffmpeg')})
        sqlite3.connect(self.db).execute("UPDATE video_jobs SET status = 'done'").connection.commit()
        self.assertTrue(opt._lite_next())
        self.assertFalse(opt._lite_next())
        conn = sqlite3.connect(self.db)
        lite = lite_for(conn, stored)
        self.assertEqual(set(lite), {'lite', 'audio'})
        info = self.admin.media_info(lite['lite'])
        self.assertIsNotNone(info)
        self.assertEqual(info[2], 'talk.mp4')
        self.assertIsNone(self.admin.media_info('e' * 32 + '.mp4'))
        conn.execute("UPDATE lessons SET video_file = NULL WHERE key = 'm1'")
        conn.commit()
        self.assertFalse(opt._lite_next())
        self.assertEqual(lite_for(conn, stored), {})
        self.assertFalse((TMP / 'media' / lite['lite']).exists())
        self.assertFalse((TMP / 'media' / lite['audio']).exists())

    def test_failed_conversion_keeps_the_original(self):
        stored = self.upload()
        fake_ffmpeg(TMP / 'ffmpeg', False)
        opt = VideoOptimizer(self.db, TMP / 'media', {'ACADEMY_FFMPEG': str(TMP / 'ffmpeg')})
        opt.start()
        status, _ = self.wait_status(opt, stored)
        self.assertEqual(status, 'failed')
        self.assertEqual(sqlite3.connect(self.db).execute("SELECT video_file FROM lessons WHERE key = 'm1'").fetchone()[0], stored)
        self.assertTrue((TMP / 'media' / stored).exists())

    def test_draft_video_is_converted_and_skipped_jobs_come_back(self):
        stored = 'c' * 32 + '.mov'
        (TMP / 'media' / stored).write_bytes(b'x' * 5000)
        self.admin.add_draft('video', 'm2', 'ru', 'test', file=stored, name='draft.mov')
        fake_ffmpeg(TMP / 'ffmpeg', True)
        opt = VideoOptimizer(self.db, TMP / 'media', {'ACADEMY_FFMPEG': str(TMP / 'ffmpeg')})
        opt.start()
        status, new = self.wait_status(opt, stored)
        self.assertEqual(status, 'done')
        conn = sqlite3.connect(self.db)
        self.assertEqual(conn.execute('SELECT file FROM lesson_drafts').fetchone()[0], new)     # the draft follows the light copy
        # a job an older copy of the site skipped ("no longer used") is queued again after publishing
        conn.execute("INSERT INTO video_jobs (file, status, detail, created_at, updated_at) VALUES ('d.mov', 'kept', 'file no longer used', '', '')")
        conn.execute("UPDATE lessons SET video_file = 'd.mov' WHERE key = 'm2'") if conn.execute("SELECT 1 FROM lessons WHERE key = 'm2'").fetchone() else conn.execute("INSERT INTO lessons (key, video_file) VALUES ('m2', 'd.mov')")
        conn.commit()
        # a copy without a worker, so nothing picks the job up while it is checked
        VideoOptimizer(self.db, TMP / 'media', {'ACADEMY_FFMPEG': str(TMP / 'missing'), 'ACADEMY_BACKGROUND': '0'}).requeue_used()
        self.assertEqual(conn.execute("SELECT status FROM video_jobs WHERE file = 'd.mov'").fetchone()[0], 'queued')

    def test_preview_copy_does_not_convert(self):
        stored = self.upload()
        fake_ffmpeg(TMP / 'ffmpeg', True)
        opt = VideoOptimizer(self.db, TMP / 'media', {'ACADEMY_FFMPEG': str(TMP / 'ffmpeg'), 'ACADEMY_BACKGROUND': '0'})
        opt.start()
        time.sleep(0.5)
        self.assertIn(stored, opt.pending())

    def test_without_ffmpeg_jobs_wait(self):
        stored = self.upload()
        opt = VideoOptimizer(self.db, TMP / 'media', {'ACADEMY_FFMPEG': str(TMP / 'missing')})
        self.assertFalse(opt.enabled)
        self.assertIn(stored, opt.pending())       # the existing video is queued for later


if __name__ == '__main__':
    unittest.main()
