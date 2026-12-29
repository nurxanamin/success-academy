"""The invitation video reports how far the person watched: opened, then every 10 %, the end as 100 %, the rest when
the video is paused or the page is left; it never reports less than before."""
import tempfile
import unittest
from pathlib import Path

from test_ui import CHROME, chrome

ROOT = Path(__file__).resolve().parent.parent
PAGE = """<!doctype html><meta charset="utf-8"><div class="reel-take"><video class="reel-video"></video></div><pre id="out">wait</pre><script>
const sent=[]; window.fetch=(u,o)=>{ sent.push(JSON.parse(o.body).pct+(o.keepalive?'k':'')); return Promise.resolve({}); };
%s
const v=document.querySelector('video'); let t=0;
Object.defineProperty(v,'duration',{get:()=>200}); Object.defineProperty(v,'currentTime',{get:()=>t});
const at=s=>{ t=s; v.dispatchEvent(new Event('timeupdate')); };
reelTrack('tok-1');
at(5); at(19); at(21); at(45); at(30); at(101);
v.dispatchEvent(new Event('pause'));
at(150); at(197);
v.dispatchEvent(new Event('ended'));
reelTrack('tok-1');
document.getElementById('out').textContent=sent.join(',');
</script>"""


@unittest.skipUnless(CHROME.exists(), 'Google Chrome not installed')
class ReelTrack(unittest.TestCase):
    def test_progress_reports(self):
        src = (ROOT / 'tools/patches/reels.js').read_text('utf-8')
        code = src[src.index('function reelTrack('):src.index('function reelStart(')]
        with tempfile.TemporaryDirectory() as tmp:
            page = Path(tmp) / 'p.html'
            page.write_text(PAGE % code, 'utf-8')
            dom = chrome(page.as_uri(), Path(tmp) / 'profile')
        # opened 0; 10 % at 21 s; 22 % at 45 s; back to 30 s sends nothing; 50 % at 101 s; pause sends nothing new;
        # 75 % at 150 s; 98 % -> 100; ended adds nothing; opening again only says «opened» (0, the server keeps the best)
        self.assertIn('>0,10,22,50,75,100,0<', dom.replace('</pre>', '<').replace('<pre id="out">', '>'))


if __name__ == '__main__':
    unittest.main()
