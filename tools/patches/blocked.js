
// ---- A cabinet blocked by the administration: the member cannot get into it any more ----
const BLK_TX={
  ru:{title:'Кабинет заблокирован',text:'Администрация Академии заблокировала доступ к этому кабинету. Если вы считаете, что это ошибка, свяжитесь со своим спонсором или администрацией.'},
  az:{title:'Kabinet bloklanıb',text:'Akademiya rəhbərliyi bu kabinetə girişi bloklayıb. Bunun səhv olduğunu düşünürsünüzsə, sponsorunuzla və ya rəhbərliklə əlaqə saxlayın.'},
  en:{title:'Cabinet blocked',text:'The Academy administration has blocked access to this cabinet. If you think this is a mistake, contact your sponsor or the administration.'},
  tr:{title:'Kabine engellendi',text:'Akademi yönetimi bu kabineye erişimi engelledi. Bunun bir hata olduğunu düşünüyorsanız sponsorunuzla veya yönetimle iletişime geçin.'},
  uk:{title:'Кабінет заблоковано',text:'Адміністрація Академії заблокувала доступ до цього кабінету. Якщо ви вважаєте, що це помилка, зв’яжіться зі своїм спонсором або адміністрацією.'},
  ka:{title:'კაბინეტი დაბლოკილია',text:'აკადემიის ადმინისტრაციამ ამ კაბინეტზე წვდომა დაბლოკა. თუ ფიქრობთ, რომ ეს შეცდომაა, დაუკავშირდით თქვენს სპონსორს ან ადმინისტრაციას.'},
  uz:{title:'Kabinet bloklangan',text:'Akademiya maʼmuriyati ushbu kabinetga kirishni blokladi. Agar bu xato deb hisoblasangiz, homiyingiz yoki maʼmuriyat bilan bogʻlaning.'},
  kk:{title:'Кабинет бұғатталған',text:'Академия әкімшілігі бұл кабинетке кіруді бұғаттады. Егер бұл қате деп ойласаңыз, демеушіңізбен немесе әкімшілікпен хабарласыңыз.'},
  mn:{title:'Кабинет хаагдсан',text:'Академийн удирдлага энэ кабинетэд нэвтрэх эрхийг хаасан байна. Хэрэв энэ алдаа гэж үзвэл ивээн тэтгэгч эсвэл удирдлагатайгаа холбогдоно уу.'},
  ky:{title:'Кабинет бөгөттөлгөн',text:'Академиянын администрациясы бул кабинетке кирүүнү бөгөттөдү. Эгер муну ката деп эсептесеңиз, демөөрчүңүз же администрация менен байланышыңыз.'}
};
const blkt=k=>(BLK_TX[state.lang]||BLK_TX.en)[k];
function blkMark(){ if(!web.blocked){ web.blocked=true; try{render();}catch{} } }
async function blkCheck(){
  if(!online) return;
  const m=activeMember(); if(!m) return;
  const key=deviceKey(m);
  if(!key&&m.code!==web.signedMember) return;
  try{
    const h={Accept:'application/json'}; if(key) h.Authorization='Bearer '+key;
    const res=await fetch('/api/academy/member-status',{cache:'no-store',credentials:'same-origin',headers:h});
    const d=await res.json().catch(()=>({}));
    if(res.ok&&d.known===false&&key&&typeof authLogout==='function'){ authLogout(); return; }   // this cabinet no longer exists on the server
    const was=!!web.blocked; web.blocked=!!d.blocked;
    if(was!==web.blocked) render();
  }catch{}
}
// public pages (taking a test, someone else's registration link) stay open on the device
function blkApplies(){ const h=new URLSearchParams(location.hash.slice(1)); return web.blocked&&!['take','ref','register','invite'].some(k=>h.has(k)); }
function blockedScreen(){
  return `<div class="blk-wrap"><div class="blk-box"><div class="blk-ic" aria-hidden="true">🔒</div><h1>${esc(blkt('title'))}</h1><p>${esc(blkt('text'))}</p>
    <div class="side-lang blk-lang">${['ru','az','en','tr','uk','ka','uz','kk','mn','ky'].map(l=>`<button type="button" aria-pressed="${state.lang===l}" onclick="setLanguage('${l}')">${l.toUpperCase()}</button>`).join('')}</div></div></div>`;
}
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible') blkCheck(); });
