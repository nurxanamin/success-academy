"""A meeting connection that never comes up («connecting…» for ever) is restarted; a broken signal does not end the pair."""
import tempfile
import unittest
from pathlib import Path

from test_ui import chrome

ROOT = Path(__file__).resolve().parent.parent
PAGE = """<!doctype html><meta charset="utf-8"><pre id="out">wait</pre><script>
%s
let mt, restarts=[], logged=[];
const mtCamLight=()=>{}, mtLowNet=()=>false, mtDiagSend=(w,i)=>logged.push(w+':'+(i.ev||i.kind||'')), mtRestart=c=>restarts.push(c.id), mtTile=()=>{};
const pc=(st,sig)=>({connectionState:st,iceConnectionState:'checking',signalingState:sig,getStats:async()=>new Map()});
const sleep=ms=>new Promise(r=>setTimeout(r,ms)), out=[];
(async()=>{
  mt={phase:'in',states:{},ice:[],pcs:{a:{id:'a',offerer:true,pc:pc('connecting','stable')},b:{id:'b',offerer:false,pc:pc('new','have-remote-offer')},
      ok:{id:'ok',offerer:true,pc:pc('connected','stable')}}};
  for(let i=0;i<5;i++) await mtRtcWatch();
  out.push('restarts '+restarts.join(','));
  mt.pcs.a.pc.connectionState='connected'; await mtRtcWatch(); out.push('healthy again '+mt.pcs.a.stuck);
  mt.pcs.x={id:'x',offerer:false,pc:{}};
  mtSignal1=async()=>{ throw new Error('bad sdp'); };
  await mtSignal({from:'x',kind:'offer',data:{}}); await sleep(1700);
  out.push('broken offer '+restarts.includes('x')+' '+logged.filter(x=>x.startsWith('sig-err')).length);
  document.getElementById('out').textContent=out.join(' | ');
})();
</script>"""


class MeetStuck(unittest.TestCase):
    def test_stuck_connection_is_restarted(self):
        src = (ROOT / 'tools/patches/meet.js').read_text('utf-8')
        code = (src[src.index('async function mtRtcWatch('):src.index('function mtMyState(')]
                + src[src.index('async function mtSignal('):src.index('async function mtSignal1(')]
                + 'let mtSignal1;')
        with tempfile.TemporaryDirectory() as tmp:
            page = Path(tmp) / 'p.html'
            page.write_text(PAGE % code, 'utf-8')
            dom = chrome(page.as_uri(), Path(tmp) / 'profile')
        self.assertIn('restarts a,b | healthy again 0 | broken offer true 1', dom)


if __name__ == '__main__':
    unittest.main()
