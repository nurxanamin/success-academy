"""«Сайт» from a phone / tablet: the presenter's page goes out as clean HTML and the others draw it read-only."""
import tempfile
import unittest
from pathlib import Path

from test_ui import chrome

ROOT = Path(__file__).resolve().parent.parent
PAGE = """<!doctype html><meta charset="utf-8"><style>.big{height:3000px}</style>
<div id="app"><h1 onclick="alert(1)">План</h1><a href="javascript:alert(2)">x</a><script>window.bad=1</script>
<input name="n"><input type="password" name="p" value="secret"><textarea></textarea><select><option>a</option><option>b</option></select>
<input type="checkbox"><canvas width="20" height="10"></canvas><video src="/media/x.mp4" autoplay></video><iframe src="about:blank"></iframe>
<div class="big"></div></div><pre id="out">wait</pre><script>
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[c]);
const state={lang:'ru'};
%s
let mt; const sent=[]; const mtDiagSend=(w)=>sent.push(w);
const sleep=ms=>new Promise(r=>setTimeout(r,ms)), out=[];
(async()=>{
  const app=document.getElementById('app');
  app.querySelector('[name=n]').value='Иван'; app.querySelector('[name=p]').value='typed-secret';
  app.querySelector('textarea').value='заметка'; app.querySelector('select').selectedIndex=1; app.querySelector('[type=checkbox]').checked=true;
  const html=mtSiteSnap();
  out.push('no script '+!/<script|onclick|javascript:|<iframe/i.test(html));
  out.push('no password '+!/secret/.test(html));
  out.push('values kept '+(html.includes('value="Иван"')&&html.includes('заметка')&&/<option selected="">b/.test(html)&&/checked/.test(html)));
  out.push('canvas as picture '+(!/<canvas/.test(html)&&/data:image\\/png/.test(html)));
  out.push('video silent '+!/autoplay|x\\.mp4/.test(html));
  window.apiRaw=async p=>p==='meet/sitepage'?{hv:1,html,bc:'plan'}:{};
  window.mtSiteMini=()=>{};
  mt={code:'c',peer:'p',phase:'in',siteView:null};
  mtSiteApply({w:400,h:300,y:500,hv:1,mine:false});
  await sleep(1500);
  const f=document.querySelector('#mt-siteview iframe'), d=f.contentDocument;
  out.push('drawn '+(d.querySelector('h1').textContent==='План'&&d.body.className==='plan'));
  out.push('read-only '+(f.getAttribute('sandbox')==='allow-same-origin'&&getComputedStyle(f).pointerEvents==='none'));
  out.push('scrolled '+f.contentWindow.scrollY);
  out.push('fits the screen '+(f.style.width==='400px'&&/scale/.test(f.style.transform)));
  mtSiteApply({w:400,h:300,y:900,hv:1,mine:false}); out.push('follows the scroll '+f.contentWindow.scrollY);
  out.push('logged '+sent.join(','));
  mtSiteApply({w:400,h:300,y:900,hv:1,mine:true}); out.push('own page not drawn '+!document.getElementById('mt-siteview'));
  mtSiteApply({w:400,h:300,y:0,hv:2,mine:false}); await sleep(800);
  mtSiteApply(null); out.push('closed '+!document.getElementById('mt-siteview'));
  document.getElementById('out').textContent=out.join(' | ');
})();
</script>"""


class MeetSite(unittest.TestCase):
    def test_phone_page_goes_out_clean_and_is_drawn_read_only(self):
        src = (ROOT / 'tools/patches/meet.js').read_text('utf-8')
        code = src[src.index('function mtSiteDomStart('):src.index('function mtMixAudio(')]
        self.assertIn("if(!(mtShareOk()&&MT_SITE_OK)) return mtSiteDomStart();", src)
        self.assertIn('mtSiteApply(d.site);', src)
        with tempfile.TemporaryDirectory() as tmp:
            page = Path(tmp) / 'p.html'
            page.write_text(PAGE % code, 'utf-8')
            dom = chrome(page.as_uri(), Path(tmp) / 'profile')
        self.assertIn('no script true | no password true | values kept true | canvas as picture true | video silent true'
                      ' | drawn true | read-only true | scrolled 500 | fits the screen true | follows the scroll 900 | logged site-view'
                      ' | own page not drawn true | closed true', dom)


if __name__ == '__main__':
    unittest.main()
