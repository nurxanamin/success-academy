"""A camera picture that stands still (phone paused the background's copy, or the camera went silent) comes back by itself."""
import tempfile
import unittest
from pathlib import Path

from test_ui import chrome

ROOT = Path(__file__).resolve().parent.parent
PAGE = """<!doctype html><meta charset="utf-8"><div id="mt-grid"></div><pre id="out">wait</pre><script>
%s
let mt, sent=[];
const mtDiagSend=(w,i)=>sent.push(i.why);
class Vid{constructor(){this.paused=true;this.currentTime=0;this.srcObject={};this.plays=0;this.reattached=0;}
  play(){this.paused=false;this.plays++;return Promise.resolve();}}
const sleep=ms=>new Promise(r=>setTimeout(r,ms)), out=[];
(async()=>{
  const cam={readyState:'live',enabled:true,muted:false}, src=new Vid();
  let so=src.srcObject; Object.defineProperty(src,'srcObject',{get(){return so;},set(v){ if(v) src.reattached++; so=v; }});
  mt={phase:'in',camTrack:cam,fx:{kind:'img:x',src,stopped:false}};
  mtCamKeep(); out.push('paused copy plays '+(!src.paused));
  mtCamKeep(); await sleep(2700); mtCamKeep(); out.push('still copy reattached '+src.reattached);
  src.currentTime=5; mtCamKeep(); await sleep(1000); src.currentTime=6; mtCamKeep(); out.push('moving copy left alone '+src.reattached);
  cam.muted=true; mtCamKeep(); await sleep(2100); mtCamKeep(); out.push('silent camera off '+(!cam.enabled));
  await sleep(300); out.push('and on '+cam.enabled);
  cam.muted=false; cam.enabled=false; src.currentTime=6; src.paused=true; mtCamKeep(); out.push('camera off by the person untouched '+src.paused);
  out.push('logged '+sent.length);
  document.getElementById('out').textContent=out.join(' | ');
})();
</script>"""


class CamKeep(unittest.TestCase):
    def test_still_camera_picture_comes_back(self):
        src = (ROOT / 'tools/patches/meet.js').read_text('utf-8')
        code = src[src.index('function mtCamKeep('):src.index('async function mtRtcWatch(')]
        self.assertIn('mt.camTimer=setInterval(mtCamKeep,1000)', src)
        self.assertIn('clearInterval(mt.camTimer)', src)
        with tempfile.TemporaryDirectory() as tmp:
            page = Path(tmp) / 'p.html'
            page.write_text(PAGE % code, 'utf-8')
            dom = chrome(page.as_uri(), Path(tmp) / 'profile')
        self.assertIn('paused copy plays true | still copy reattached 1 | moving copy left alone 1 | silent camera off true'
                      ' | and on true | camera off by the person untouched true | logged 1', dom)


PEERS = """<!doctype html><meta charset="utf-8"><div id="mt-grid">
<div class="mt-tile mt-me"><video id="me"></video></div><div class="mt-tile"><video id="a"></video></div>
<div class="mt-tile mt-novideo"><video id="off"></video></div></div><pre id="out">wait</pre><script>
%s
let mt, sent=[];
const mtDiagSend=(w,i)=>sent.push(i.why);
const sleep=ms=>new Promise(r=>setTimeout(r,ms)), out=[];
function fake(v){ let so={}, t=0, paused=true; v.reattached=0; v.plays=0;
  Object.defineProperty(v,'srcObject',{get(){return so;},set(x){ if(x) v.reattached++; so=x; }});
  Object.defineProperty(v,'paused',{get(){return paused;},set(x){paused=x;}});
  Object.defineProperty(v,'currentTime',{get(){return t;},set(x){t=x;}});
  v.play=()=>{ paused=false; v.plays++; return Promise.resolve(); }; return v; }
(async()=>{
  const me=fake(document.getElementById('me')), a=fake(document.getElementById('a')), off=fake(document.getElementById('off'));
  mt={phase:'in',camTrack:null};
  mtCamKeep(); out.push('paused peer plays '+(!a.paused)+' own and camera-off tiles untouched '+(me.plays+off.plays));
  mtCamKeep(); await sleep(3200); mtCamKeep(); out.push('still peer reattached '+a.reattached);
  a.currentTime=4; mtCamKeep(); await sleep(1000); a.currentTime=5; mtCamKeep(); out.push('moving peer left alone '+a.reattached);
  a.paused=true; mt.away=true; mtCamKeep(); out.push('away: nothing played '+a.paused);
  out.push('logged '+sent.join(','));
  document.getElementById('out').textContent=out.join(' | ');
})();
</script>"""


class PeerKeep(unittest.TestCase):
    def test_others_pictures_play_again_after_the_app_comes_back(self):
        src = (ROOT / 'tools/patches/meet.js').read_text('utf-8')
        code = src[src.index('function mtCamKeep('):src.index('async function mtRtcWatch(')]
        with tempfile.TemporaryDirectory() as tmp:
            page = Path(tmp) / 'p.html'
            page.write_text(PEERS % code, 'utf-8')
            dom = chrome(page.as_uri(), Path(tmp) / 'profile')
        self.assertIn('paused peer plays true own and camera-off tiles untouched 0 | still peer reattached 1'
                      ' | moving peer left alone 1 | away: nothing played true | logged peer-paused', dom)


if __name__ == '__main__':
    unittest.main()
