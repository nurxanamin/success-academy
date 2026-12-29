"""The person's first viewing of an invitation video: no skipping forward (going back 10 s and pausing are allowed);
after the end the normal player with the whole timeline comes back and stays (remembered in this browser)."""
import tempfile
import unittest
from pathlib import Path

from test_ui import chrome

ROOT = Path(__file__).resolve().parent.parent
PAGE = """<!doctype html><meta charset="utf-8"><div class="reel-take"><video class="reel-video" controls></video><button class="reel-go">go</button></div><pre id="out">wait</pre><script>
const esc=x=>String(x), toasts=[]; const toast=m=>toasts.push(m);
const reelt=k=>({gate:'GATE {b}',take:'TAKE'})[k];
const plt=k=>({note:'NOTE',noSkip:'NOSKIP',back:'B',play:'P',full:'F',mute:'M'})[k]; const plTime=x=>String(Math.floor(x));
const v=document.querySelector('video'); let ct=0, paused=false, seeking=false;
Object.defineProperty(v,'currentTime',{get:()=>ct,set:x=>{ ct=x; seeking=true; v.dispatchEvent(new Event('seeking')); seeking=false; }});
Object.defineProperty(v,'duration',{get:()=>300}); Object.defineProperty(v,'paused',{get:()=>paused}); Object.defineProperty(v,'seeking',{get:()=>seeking});
const play=to=>{ while(ct<to){ ct=Math.min(to,ct+1); v.dispatchEvent(new Event('timeupdate')); } };
%s
const out=[];
reelLock('tok1');
out.push('own player '+(!v.controls&&!!document.querySelector('.reel-pl .pl-bar [data-pl=back]')&&document.querySelector('.pl-note').textContent==='🔒 NOTE GATE TAKE'));
const go=document.querySelector('.reel-go'); out.push('test button closed '+go.disabled);
v.dispatchEvent(new Event('timeupdate')); play(60);
v.currentTime=200; out.push('no skip forward '+(ct===60)+' warned '+(toasts.length===1));
document.querySelector('[data-pl=back]').click(); out.push('back 10 '+(ct===50));
v.currentTime=20; out.push('back further in phone player '+(ct===20));
v.currentTime=60; out.push('forward up to what was seen '+(ct===60));
play(260); out.push('closed at 87%% '+go.disabled); play(270); out.push('open at 90%% '+(!go.disabled));
play(300); v.dispatchEvent(new Event('ended'));
out.push('after the end: normal player '+(v.controls&&!document.querySelector('.reel-pl')&&!document.querySelector('.pl-note')));
v.currentTime=10; v.currentTime=250; out.push('then any place '+(ct===250));
document.querySelector('.reel-take').innerHTML='<video class="reel-video" controls></video>';
reelLock('tok1'); out.push('remembered '+(document.querySelector('.reel-take video').controls&&!document.querySelector('.reel-pl')));
document.querySelector('.reel-take').insertAdjacentHTML('beforeend','<button class="reel-go">go</button>');
reelLock('tok2'); out.push('another link locked again '+(!!document.querySelector('.reel-pl')));
document.getElementById('out').textContent=out.join(' | ');
</script>"""


class ReelLock(unittest.TestCase):
    def test_first_viewing_without_skipping(self):
        src = (ROOT / 'tools/patches/reels.js').read_text('utf-8')
        code = src[src.index('function reelLock('):src.index("// the language the sender's cabinet was in")]
        self.assertIn('reelLock(token);', src)
        with tempfile.TemporaryDirectory() as tmp:
            page = Path(tmp) / 'p.html'
            page.write_text(PAGE % code, 'utf-8')
            dom = chrome(page.as_uri(), Path(tmp) / 'profile')
        self.assertIn('own player true | test button closed true | no skip forward true warned true | back 10 true | back further in phone player true'
                      ' | forward up to what was seen true | closed at 87% true | open at 90% true | after the end: normal player true | then any place true'
                      ' | remembered true | another link locked again true', dom)


if __name__ == '__main__':
    unittest.main()
