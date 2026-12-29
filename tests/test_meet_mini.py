"""The small meeting window on a phone: dragged by finger to any place, folded into a badge and opened again;
the videos stay in the page (and keep playing) while folded."""
import tempfile
import unittest
from pathlib import Path

from test_ui import chrome

ROOT = Path(__file__).resolve().parent.parent
PAGE = """<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=390"><style>%s</style>
<div id="mt-stage" class="mt-mini"><div class="mt-grip" data-mt-grip><span class="mt-grip-bar"></span><button class="mt-grip-btn" data-mt-tiny>—</button></div>
<button type="button" class="mt-bubble" data-mt-bubble>👥<b></b></button><div class="mt-bar-top">top</div>
<div class="mt-grid" id="mt-grid"><div class="mt-tile"><video muted></video></div><div class="mt-tile"><video muted></video></div></div>
<div class="mt-bar"><button class="mt-ctl" data-mt-mic>mic</button></div></div><pre id="out">wait</pre><script>
const mtStage=()=>document.getElementById('mt-stage');
%s
const out=[], s=mtStage();
const ev=(t,el,x,y)=>el.dispatchEvent(new PointerEvent(t,{bubbles:true,cancelable:true,clientX:x,clientY:y,pointerId:1}));
const drag=(el,x0,y0,x1,y1)=>{ ev('pointerdown',el,x0,y0); ev('pointermove',document,(x0+x1)/2,(y0+y1)/2); ev('pointermove',document,x1,y1); ev('pointerup',document,x1,y1); };
const r0=s.getBoundingClientRect();
out.push('docked '+(Math.round(window.innerWidth-r0.right)===16));
const g=s.querySelector('[data-mt-grip]'), gr=g.getBoundingClientRect();
drag(g,gr.left+10,gr.top+10,gr.left+10-200,gr.top+10-300);
const r1=s.getBoundingClientRect();
out.push('dragged '+(Math.round(r0.left-r1.left)===200&&Math.round(r0.top-r1.top)===300));
drag(g,r1.left+10,r1.top+10,-500,-500);
const r2=s.getBoundingClientRect(); out.push('kept on screen '+(r2.left===4&&r2.top===4));
out.push('saved '+(JSON.parse(sessionStorage.getItem('mtMiniPos')).x===4));
const mic=s.querySelector('[data-mt-mic]'), mr=mic.getBoundingClientRect(); drag(mic,mr.left+5,mr.top+5,mr.left+150,mr.top+150);
out.push('buttons do not drag '+(s.getBoundingClientRect().left===4));
mtMiniTiny(true);
const r3=s.getBoundingClientRect();
out.push('badge '+(r3.width===64&&r3.height===64&&getComputedStyle(s.querySelector('.mt-bar')).display==='none'));
out.push('count '+s.querySelector('[data-mt-bubble] b').textContent);
const v=s.querySelector('video'); out.push('videos stay '+(getComputedStyle(document.getElementById('mt-grid')).display!=='none'&&v.isConnected));
const b=s.querySelector('[data-mt-bubble]'); drag(b,r3.left+30,r3.top+30,r3.left+130,r3.top+230);
const r4=s.getBoundingClientRect(); out.push('badge dragged '+(Math.round(r4.left-r3.left)===100&&Math.round(r4.top-r3.top)===200));
mtMiniTiny(false);
const r5=s.getBoundingClientRect();
out.push('opened '+(!s.classList.contains('mt-tiny')&&r5.width>200&&r5.bottom<=window.innerHeight&&r5.left>=4));
document.getElementById('out').textContent=out.join(' | ');
</script>"""


class MeetMini(unittest.TestCase):
    def test_drag_and_fold(self):
        src = (ROOT / 'tools/patches/meet.js').read_text('utf-8')
        code = src[src.index('function mtMiniPlace('):src.index('// ---- «Сайт» from a phone / tablet.')]
        css = (ROOT / 'tools/patches/meet.css').read_text('utf-8')
        for key in ("if(t.hasAttribute('data-mt-tiny')) return mtMiniTiny(true);", 'data-mt-bubble', "tiny:'Свернуть в значок'"):
            self.assertIn(key, src)
        self.assertEqual(src.count("tinyOpen:'"), 10)
        with tempfile.TemporaryDirectory() as tmp:
            page = Path(tmp) / 'p.html'
            page.write_text(PAGE % (css, code), 'utf-8')
            dom = chrome(page.as_uri(), Path(tmp) / 'profile')
        self.assertIn('docked true | dragged true | kept on screen true | saved true | buttons do not drag true | badge true'
                      ' | count 2 | videos stay true | badge dragged true | opened true', dom)


if __name__ == '__main__':
    unittest.main()
