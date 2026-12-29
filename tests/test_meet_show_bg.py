"""The presenter minimizes the browser on a phone (to open a map …): the phone pauses the shown video, but that pause is
not sent to the others — they keep watching by the server's clock; back in the browser, the presenter's video jumps to
where everyone is and plays on. A pause pressed by the presenter in the open page is still sent."""
import tempfile
import unittest
from pathlib import Path

from test_ui import chrome

ROOT = Path(__file__).resolve().parent.parent
PAGE = """<!doctype html><meta charset="utf-8"><div id="mt-show"></div><pre id="out">wait</pre><script>
let hidden=false; Object.defineProperty(document,'hidden',{get:()=>hidden});
const MT_RATES=[1,1.12], esc=x=>x, mtt=x=>x;
let mt={away:false,showSkew:0,show:{mine:true,playing:true,t:100,at:Date.now()/1000-60,rate:1}};
const v={paused:true,ended:false,_stalled:false,duration:900,currentTime:40,muted:false,plays:0,play(){this.plays++;this.paused=false;return Promise.resolve();}};
const panel=document.getElementById('mt-show'); panel.querySelector=s=>s==='video'?v:null;
%s
const out=[];
out.push('open page pause is sent '+(!mtShowBg(v)));
hidden=true; document.dispatchEvent(new Event('visibilitychange'));
out.push('minimized pause kept back '+mtShowBg(v));
v._bg=true; mtShowResume(); out.push('no resume while hidden '+(v.plays===0));
v.ended=true; out.push('end is still sent '+(!mtShowBg(v))); v.ended=false;
hidden=false; mt.away=true; out.push('away counts '+mtShowBg(v)); mt.away=false;
document.dispatchEvent(new Event('visibilitychange'));
out.push('back: jumps to everyone '+(Math.abs(v.currentTime-160)<2)+' plays '+(v.plays===1&&!v._bg));
mt.show={mine:true,playing:false,t:200,at:Date.now()/1000-60,rate:1}; v._bg=true; v.paused=true; v.currentTime=50; mtShowResume();
out.push('paused show stays '+(v.plays===1&&v.currentTime===50));
document.getElementById('out').textContent=out.join(' | ');
</script>"""


class MeetShowBackground(unittest.TestCase):
    def test_minimized_presenter(self):
        src = (ROOT / 'tools/patches/meet.js').read_text('utf-8')
        code = src[src.index('function mtShowBg('):src.index('function mtShowApply(')]
        self.assertIn('if(mtShowBg(v)){ v._bg=true; return; }', src)
        self.assertIn('mt.showSkew=skew;', src)
        with tempfile.TemporaryDirectory() as tmp:
            page = Path(tmp) / 'p.html'
            page.write_text(PAGE % code, 'utf-8')
            dom = chrome(page.as_uri(), Path(tmp) / 'profile')
        self.assertIn('open page pause is sent true | minimized pause kept back true | no resume while hidden true'
                      ' | end is still sent true | away counts true | back: jumps to everyone true plays true'
                      ' | paused show stays true', dom)


if __name__ == '__main__':
    unittest.main()
