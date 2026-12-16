"""iPad: the guest's microphone is off while ANY lesson plays, also when the next one starts before the microphone came back."""
import tempfile
import unittest
from pathlib import Path

from test_ui import chrome

ROOT = Path(__file__).resolve().parent.parent
PAGE = """<!doctype html><meta charset="utf-8"><pre id="out">wait</pre><script>
%s
let mt, opened=[], wait=50;
class Track{constructor(){this.readyState='live';this.enabled=true;opened.push(this);}stop(){this.readyState='ended';}}
class Local{constructor(){this.a=[];}getAudioTracks(){return this.a;}addTrack(t){this.a.push(t);}removeTrack(t){this.a=this.a.filter(x=>x!==t);}}
const mtIPad=()=>true, mtSwapVideo=()=>{}, mtCtl=()=>{}, mtBroadcast=()=>{}, mtNotice=()=>{}, mtt=()=>'', mtDiagSend=()=>{};
Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:()=>new Promise(r=>setTimeout(()=>{const t=new Track();r({getAudioTracks:()=>[t],getTracks:()=>[t]});},wait))}});
const live=()=>opened.filter(t=>t.readyState==='live').length, sleep=ms=>new Promise(r=>setTimeout(r,ms)), out=[];
(async()=>{
  const l=new Local(), t=new Track(); l.addTrack(t);
  mt={phase:'in',local:l,micTrack:t,show:{src:'a',title:'a'}};
  mtIosShowMic(true); out.push('first '+live());
  mtIosShowMic(false); await sleep(10); mt.show={src:'b',title:'b'}; mtIosShowMic(true); await sleep(150); out.push('second '+live());
  const r=new Track(); mt.local=new Local(); mt.local.addTrack(r); mt.micTrack=r; mtMicSettle(); out.push('reopened '+live());
  mtIosShowMic(false); await sleep(150); out.push('pause '+live()+' '+mt.micTrack.enabled);
  mt.micTrack.enabled=false; mtIosShowMic(true); mtIosShowMic(false); await sleep(150); out.push('stays muted '+live()+' '+mt.micTrack.enabled);
  document.getElementById('out').textContent=out.join(' | ');
})();
</script>"""


class IPadMic(unittest.TestCase):
    def test_microphone_is_off_during_every_lesson(self):
        src = (ROOT / 'tools/patches/meet.js').read_text('utf-8')
        code = src[src.index('function mtIosShowMic('):src.index('function mtVolAttach(')]
        with tempfile.TemporaryDirectory() as tmp:
            page = Path(tmp) / 'p.html'
            page.write_text(PAGE % code, 'utf-8')
            dom = chrome(page.as_uri(), Path(tmp) / 'profile')
        self.assertIn('first 0 | second 0 | reopened 0 | pause 1 true | stays muted 1 false', dom)


if __name__ == '__main__':
    unittest.main()
