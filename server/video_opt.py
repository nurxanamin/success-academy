"""Phone-friendly lesson videos.

Videos come from the admin panel as they were exported — often .mov files of several gigabytes with a high
bit rate and the index at the end of the file. A phone then has to fetch the end first and cannot keep up
with the bit rate, so the video never starts. After every upload the server makes a light MP4 copy in the
background (H.264 + AAC, up to 1080p, about 3-5 Mbit/s, index at the start so playback begins at once)
and switches the lesson to it. The original is kept until the copy is ready; if anything fails the lesson
simply keeps the original.

Needs ffmpeg with libx264 on the server (ACADEMY_FFMPEG or the first `ffmpeg` on PATH). Without it the
jobs wait in the queue and run once ffmpeg is installed and the site restarted.
"""
from __future__ import annotations

import os
import secrets
import shutil
import subprocess
import threading
import time
from pathlib import Path

from store import connect, now_iso, transaction

SCHEMA = """
CREATE TABLE IF NOT EXISTS video_jobs (
  file       TEXT PRIMARY KEY,           -- stored file name in the media folder
  status     TEXT NOT NULL,              -- queued | running | done | failed | kept
  new_file   TEXT,
  detail     TEXT NOT NULL DEFAULT '',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
"""


class VideoOptimizer:
    def __init__(self, db: Path, media: Path, env=os.environ):
        self.db, self.media = db, media
        self.ffmpeg = env.get('ACADEMY_FFMPEG') or shutil.which('ffmpeg') or ''
        if self.ffmpeg and not Path(self.ffmpeg).is_file():
            self.ffmpeg = ''
        self._wake = threading.Event()
        # the preview copy of the site (ACADEMY_BACKGROUND=0) shares the database: only the main copy converts
        self.worker = env.get('ACADEMY_BACKGROUND', '1') != '0'
        with transaction(db) as conn:
            conn.execute(SCHEMA.strip().rstrip(';'))
            if self.worker:
                conn.execute("UPDATE video_jobs SET status = 'queued', updated_at = ? WHERE status = 'running'", (now_iso(),))
            # lesson videos uploaded before this module existed get optimized too
            conn.execute('''CREATE TABLE IF NOT EXISTS lesson_drafts (
              id INTEGER PRIMARY KEY AUTOINCREMENT, kind TEXT NOT NULL, key TEXT NOT NULL, lang TEXT NOT NULL,
              file TEXT, name TEXT, mime TEXT, size INTEGER, url TEXT, created_at TEXT NOT NULL)''')
            for (f,) in conn.execute('SELECT video_file FROM lessons WHERE video_file IS NOT NULL UNION '
                                     'SELECT video_file FROM lesson_videos WHERE video_file IS NOT NULL UNION '
                                     "SELECT file FROM lesson_drafts WHERE kind = 'video' AND file IS NOT NULL").fetchall():
                conn.execute("INSERT OR IGNORE INTO video_jobs (file, status, created_at, updated_at) VALUES (?, 'queued', ?, ?)",
                             (f, now_iso(), now_iso()))

    @property
    def enabled(self) -> bool:
        return bool(self.ffmpeg)

    def start(self):
        if not self.worker:
            return
        threading.Thread(target=self._loop, name='video-optimizer', daemon=True).start()

    def enqueue(self, stored: str):
        with transaction(self.db) as conn:
            conn.execute("INSERT OR IGNORE INTO video_jobs (file, status, created_at, updated_at) VALUES (?, 'queued', ?, ?)",
                         (stored, now_iso(), now_iso()))
        self._wake.set()

    def requeue_used(self):
        """After drafts are published: every lesson video gets a job again if an older copy of the site skipped it
        as 'no longer used' (it did not know about drafts) or never queued it."""
        with transaction(self.db) as conn:
            files = [r[0] for r in conn.execute('SELECT video_file FROM lessons WHERE video_file IS NOT NULL UNION '
                                                'SELECT video_file FROM lesson_videos WHERE video_file IS NOT NULL UNION '
                                                "SELECT file FROM lesson_drafts WHERE kind = 'video' AND file IS NOT NULL")]
            for f in files:
                conn.execute("INSERT INTO video_jobs (file, status, created_at, updated_at) VALUES (?, 'queued', ?, ?) "
                             "ON CONFLICT(file) DO UPDATE SET status = 'queued', detail = '', updated_at = excluded.updated_at "
                             "WHERE video_jobs.status = 'kept' AND video_jobs.detail = 'file no longer used'",
                             (f, now_iso(), now_iso()))
        self._wake.set()

    def pending(self) -> set[str]:
        """Files still waiting for (or in) optimization — the admin panel shows them as 'being prepared'."""
        conn = connect(self.db)
        try:
            return {r[0] for r in conn.execute("SELECT file FROM video_jobs WHERE status IN ('queued', 'running')")}
        finally:
            conn.close()

    def replacement(self, stored: str) -> str | None:
        """The light copy that replaced an original (a page opened before the conversion still links the old name)."""
        conn = connect(self.db)
        try:
            seen = set()
            while stored and stored not in seen:
                seen.add(stored)
                row = conn.execute("SELECT new_file FROM video_jobs WHERE file = ? AND status = 'done'", (stored,)).fetchone()
                if not row or not row[0] or row[0] == stored:
                    break
                stored = row[0]
                if (self.media / stored).is_file():
                    return stored
            return None
        finally:
            conn.close()

    # ------------------------------------------------------------ worker
    def _loop(self):
        while True:
            job = None
            if self.enabled:
                conn = connect(self.db)
                try:
                    job = conn.execute("SELECT file FROM video_jobs WHERE status = 'queued' ORDER BY created_at LIMIT 1").fetchone()
                finally:
                    conn.close()
            if job:
                self._run(job[0])
            else:
                self._wake.wait(60)            # jobs queued by the preview copy are picked up within a minute
                self._wake.clear()

    def _set(self, file, status, new_file=None, detail=''):
        with transaction(self.db) as conn:
            conn.execute('UPDATE video_jobs SET status = ?, new_file = ?, detail = ?, updated_at = ? WHERE file = ?',
                         (status, new_file, detail[:500], now_iso(), file))

    def _still_used(self, conn, file) -> bool:
        return bool(conn.execute('SELECT 1 FROM lessons WHERE video_file = ? UNION SELECT 1 FROM lesson_videos WHERE video_file = ? '
                                 "UNION SELECT 1 FROM lesson_drafts WHERE kind = 'video' AND file = ?",
                                 (file, file, file)).fetchone())

    def _run(self, file: str):
        src = self.media / file
        conn = connect(self.db)
        try:
            used = self._still_used(conn, file)
        finally:
            conn.close()
        if not src.is_file() or not used:
            return self._set(file, 'kept', detail='file no longer used')
        self._set(file, 'running')
        new = secrets.token_hex(16) + '.mp4'
        tmp = self.media / ('.opt-' + new)
        cmd = ['nice', '-n', '15', self.ffmpeg, '-hide_banner', '-loglevel', 'error', '-nostdin', '-y', '-i', str(src),
               '-map', '0:v:0', '-map', '0:a:0?', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '23',
               '-maxrate', '5M', '-bufsize', '10M', '-vf', "scale='min(1920,iw)':-2", '-pix_fmt', 'yuv420p',
               '-c:a', 'aac', '-b:a', '128k', '-ac', '2', '-movflags', '+faststart', '-threads', '3', '-f', 'mp4', str(tmp)]
        started = time.time()
        try:
            res = subprocess.run(cmd, capture_output=True, text=True, timeout=6 * 3600)
            ok = res.returncode == 0 and tmp.is_file() and tmp.stat().st_size > 0
            err = (res.stderr or '').strip()[-400:]
        except (OSError, subprocess.SubprocessError) as e:
            ok, err = False, str(e)
        if not ok:
            tmp.unlink(missing_ok=True)
            return self._set(file, 'failed', detail=err)
        # the copy is used when it is lighter or the original is not an MP4 (e.g. a .mov)
        if src.suffix.lower() == '.mp4' and tmp.stat().st_size >= src.stat().st_size * 0.95:
            tmp.unlink(missing_ok=True)
            return self._set(file, 'kept', detail='original is already light')
        tmp.rename(self.media / new)
        with transaction(self.db) as conn:
            if not self._still_used(conn, file):          # replaced or deleted while converting
                (self.media / new).unlink(missing_ok=True)
                conn.execute("UPDATE video_jobs SET status = 'kept', detail = 'replaced meanwhile', updated_at = ? WHERE file = ?",
                             (now_iso(), file))
                return
            conn.execute('UPDATE lessons SET video_file = ? WHERE video_file = ?', (new, file))
            conn.execute('UPDATE lesson_videos SET video_file = ? WHERE video_file = ?', (new, file))
            conn.execute("UPDATE lesson_drafts SET file = ? WHERE kind = 'video' AND file = ?", (new, file))
            conn.execute("UPDATE video_jobs SET status = 'done', new_file = ?, detail = ?, updated_at = ? WHERE file = ?",
                         (new, f'{round(time.time() - started)} s', now_iso(), file))
            conn.execute("INSERT OR IGNORE INTO video_jobs (file, status, created_at, updated_at) VALUES (?, 'done', ?, ?)",
                         (new, now_iso(), now_iso()))
        src.unlink(missing_ok=True)
