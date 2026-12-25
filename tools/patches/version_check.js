// ---- A tab left open across a site update: it reloads itself when nothing is in progress, otherwise it asks to ----
const VC_TX={
  ru:{t:'Сайт обновился. Обновите страницу, чтобы всё работало правильно.',b:'Обновить'},
  az:{t:'Sayt yeniləndi. Hər şeyin düzgün işləməsi üçün səhifəni yeniləyin.',b:'Yenilə'},
  en:{t:'The site has been updated. Reload the page so that everything works correctly.',b:'Reload'},
  tr:{t:'Site güncellendi. Her şeyin doğru çalışması için sayfayı yenileyin.',b:'Yenile'},
  uk:{t:'Сайт оновився. Оновіть сторінку, щоб усе працювало правильно.',b:'Оновити'},
  ka:{t:'საიტი განახლდა. განაახლეთ გვერდი, რომ ყველაფერი სწორად იმუშაოს.',b:'განახლება'},
  uz:{t:'Sayt yangilandi. Hammasi to‘g‘ri ishlashi uchun sahifani yangilang.',b:'Yangilash'},
  kk:{t:'Сайт жаңартылды. Бәрі дұрыс жұмыс істеуі үшін бетті жаңартыңыз.',b:'Жаңарту'},
  mn:{t:'Сайт шинэчлэгдлээ. Бүх зүйл зөв ажиллахын тулд хуудсаа шинэчилнэ үү.',b:'Шинэчлэх'},
  ky:{t:'Сайт жаңырды. Баары туура иштеши үчүн баракты жаңыртыңыз.',b:'Жаңыртуу'}
};
const VC_MINE=(document.querySelector('meta[name="academy-build"]')||{}).content||'';
let vcTyped=false, vcShown=false;
document.addEventListener('input',e=>{ if(e.target&&e.target.closest&&e.target.closest('form,textarea,[contenteditable]')) vcTyped=true; },true);
// busy: a meeting, an open window (a lesson video, a form) or something typed and not yet sent
function vcBusy(){ return !!((typeof mt!=='undefined'&&mt)||(document.getElementById('overlay')||{}).innerHTML||vcTyped); }
async function vcCheck(back){
  if(!VC_MINE||vcShown||!/^https?:$/.test(location.protocol)) return;
  let v=''; try{ const r=await fetch('/version',{cache:'no-store',credentials:'same-origin'}); if(r.ok) v=(await r.json()).v||''; }catch{ return; }
  if(!v||v===VC_MINE) return;
  if(back&&!vcBusy()){ location.reload(); return; }
  vcBanner();
}
function vcBanner(){
  if(vcShown) return; vcShown=true;
  const t=VC_TX[state.lang]||VC_TX.en, d=document.createElement('div'); d.className='vc-bar'; d.setAttribute('role','status');
  const p=document.createElement('span'); p.textContent='🔄 '+t.t;
  const b=document.createElement('button'); b.type='button'; b.className='btn sm'; b.textContent=t.b; b.addEventListener('click',()=>location.reload());
  d.append(p,b); document.body.append(d);
}
document.addEventListener('visibilitychange',()=>{ if(!document.hidden) vcCheck(true); });
setInterval(()=>vcCheck(false),5*60*1000);
