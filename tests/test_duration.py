"""Video length for the «N мин» badge on lesson covers: read from the mp4/mov header."""
import struct
import sys
import tempfile
import unittest
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent.parent / 'server'))
from admin import video_seconds  # noqa: E402


def box(kind: bytes, body: bytes) -> bytes:
    return struct.pack('>I', 8 + len(body)) + kind + body


def mvhd(scale: int, dur: int, version: int = 0) -> bytes:
    if version == 1:
        body = bytes([1, 0, 0, 0]) + b'\0' * 16 + struct.pack('>IQ', scale, dur)
    else:
        body = bytes(4) + b'\0' * 8 + struct.pack('>II', scale, dur)
    return box(b'mvhd', body + b'\0' * 80)


class DurationTest(unittest.TestCase):
    def write(self, data: bytes) -> Path:
        d = tempfile.mkdtemp()
        p = Path(d) / 'v.mp4'
        p.write_bytes(data)
        return p

    def test_moov_after_media(self):
        data = box(b'ftyp', b'isom' + bytes(4)) + box(b'mdat', b'\0' * 1000) + box(b'moov', mvhd(1000, 283_000))
        self.assertAlmostEqual(video_seconds(self.write(data)), 283.0)

    def test_version1_header(self):
        data = box(b'ftyp', b'isom' + bytes(4)) + box(b'moov', mvhd(600, 600 * 125, version=1))
        self.assertAlmostEqual(video_seconds(self.write(data)), 125.0)

    def test_not_a_video(self):
        self.assertIsNone(video_seconds(self.write(b'hello world, not a video at all')))
        self.assertIsNone(video_seconds(Path('/nonexistent/file.mp4')))


if __name__ == '__main__':
    unittest.main()
