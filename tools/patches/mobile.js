// ---- Phone layout (patch 58): the sidebar becomes a slim top bar — logo, the current section, language, «☰ Menu».
// All sections open as one list over the page; a tap on a section closes it. Desktop and tablet stay as they are.
const MNAV_TX={ru:'Меню',az:'Menyu',en:'Menu',tr:'Menü',uk:'Меню',ka:'მენიუ',uz:'Menyu',kk:'Мәзір',mn:'Цэс',ky:'Меню'};
const MNAV_CLOSE={ru:'Закрыть',az:'Bağla',en:'Close',tr:'Kapat',uk:'Закрити',ka:'დახურვა',uz:'Yopish',kk:'Жабу',mn:'Хаах',ky:'Жабуу'};
function mnavT(d){ const l=(typeof state!=='undefined'&&state.lang)||'ru'; return d[l]||d.ru; }
function mnavOpen(which){
  const b=document.body, on=which&&!b.classList.contains('mnav-'+which);
  b.classList.remove('mnav-menu','mnav-lang');
  if(on) b.classList.add('mnav-'+which);
  document.querySelectorAll('[data-mnav]').forEach(x=>x.setAttribute('aria-expanded',String(b.classList.contains('mnav-'+x.dataset.mnav))));
  const bu=document.querySelector('.mnav-burger'); if(bu){ const open=b.classList.contains('mnav-menu');
    bu.querySelector('.mnav-ic').textContent=open?'✕':'☰'; bu.querySelector('.mnav-lbl').textContent=mnavT(open?MNAV_CLOSE:MNAV_TX); }
}
function mnavDecorate(){
  const side=document.querySelector('aside.side'); if(!side||side.querySelector('.mnav-bar')) return;
  const brand=side.querySelector('.brand'); if(!brand) return;
  const active=side.querySelector('.navarea .navbutton.active');
  const cur=active?active.textContent.replace(active.querySelector('.ic')?.textContent||'','').replace(/\d+$/,'').trim():'';
  const langBtn=side.querySelector('.side-lang [aria-pressed="true"]');
  const bar=document.createElement('div'); bar.className='mnav-bar';
  bar.innerHTML=`<span class="mnav-cur"></span>${langBtn?`<button type="button" class="mnav-btn mnav-langbtn" data-mnav="lang" aria-expanded="false"></button>`:''}<button type="button" class="mnav-btn mnav-burger" data-mnav="menu" aria-expanded="false"><span class="mnav-ic" aria-hidden="true">☰</span><span class="mnav-lbl"></span></button>`;
  bar.querySelector('.mnav-cur').textContent=cur;
  if(langBtn) bar.querySelector('.mnav-langbtn').textContent=langBtn.textContent+' ▾';
  bar.querySelector('.mnav-lbl').textContent=mnavT(MNAV_TX);
  bar.querySelector('.mnav-burger').setAttribute('aria-label',mnavT(MNAV_TX));
  brand.after(bar);
  mnavOpen(null);
}
document.addEventListener('click',e=>{
  const t=e.target.closest&&e.target.closest('[data-mnav],.side .navbutton,.side-lang button');
  if(t&&t.dataset.mnav){ e.preventDefault(); mnavOpen(t.dataset.mnav); return; }
  if(t){ mnavOpen(null); return; }                       // a section or a language was chosen
  const b=document.body;
  if((b.classList.contains('mnav-menu')||b.classList.contains('mnav-lang'))&&!(e.target.closest&&e.target.closest('aside.side'))) mnavOpen(null);
},true);
document.addEventListener('keydown',e=>{ if(e.key==='Escape') mnavOpen(null); });
(function(){
  const run=()=>{ const app=document.getElementById('app'); if(!app) return;
    new MutationObserver(()=>mnavDecorate()).observe(app,{childList:true,subtree:true}); mnavDecorate(); };
  if(document.readyState==='loading') document.addEventListener('DOMContentLoaded',run); else run();
})();
