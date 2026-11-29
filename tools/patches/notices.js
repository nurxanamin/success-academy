// ---- Notifications from the Academy administration ----
// A new notification pops up once (the next time the member opens the cabinet, or while it is open);
// after it is closed with × it stays in the "Notifications" section of the menu.
const NT_TX={
 ru:{title:'Уведомления',lead:'Сообщения от администрации Академии успеха.',empty:'Уведомлений пока нет.',fresh:'Новое',close:'Закрыть',newOne:'Новое уведомление',offline:'Уведомления доступны после входа в кабинет.'},
 az:{title:'Bildirişlər',lead:'Uğur Akademiyası rəhbərliyinin mesajları.',empty:'Hələ bildiriş yoxdur.',fresh:'Yeni',close:'Bağla',newOne:'Yeni bildiriş',offline:'Bildirişlər kabinetə daxil olduqdan sonra görünür.'},
 en:{title:'Notifications',lead:'Messages from the Success Academy administration.',empty:'No notifications yet.',fresh:'New',close:'Close',newOne:'New notification',offline:'Notifications are available after you sign in.'},
 tr:{title:'Bildirimler',lead:'Başarı Akademisi yönetiminden mesajlar.',empty:'Henüz bildirim yok.',fresh:'Yeni',close:'Kapat',newOne:'Yeni bildirim',offline:'Bildirimler kabine giriş yaptıktan sonra görünür.'},
 uk:{title:'Сповіщення',lead:'Повідомлення від адміністрації Академії успіху.',empty:'Сповіщень поки немає.',fresh:'Нове',close:'Закрити',newOne:'Нове сповіщення',offline:'Сповіщення доступні після входу в кабінет.'},
 ka:{title:'შეტყობინებები',lead:'წარმატების აკადემიის ადმინისტრაციის შეტყობინებები.',empty:'შეტყობინებები ჯერ არ არის.',fresh:'ახალი',close:'დახურვა',newOne:'ახალი შეტყობინება',offline:'შეტყობინებები ხელმისაწვდომია კაბინეტში შესვლის შემდეგ.'},
 uz:{title:'Bildirishnomalar',lead:'Muvaffaqiyat akademiyasi ma’muriyatidan xabarlar.',empty:'Hozircha bildirishnomalar yo‘q.',fresh:'Yangi',close:'Yopish',newOne:'Yangi bildirishnoma',offline:'Bildirishnomalar kabinetga kirgandan keyin ko‘rinadi.'},
 kk:{title:'Хабарламалар',lead:'Табыс академиясы әкімшілігінің хабарламалары.',empty:'Әзірге хабарламалар жоқ.',fresh:'Жаңа',close:'Жабу',newOne:'Жаңа хабарлама',offline:'Хабарламалар кабинетке кіргеннен кейін көрінеді.'},
 mn:{title:'Мэдэгдэл',lead:'Амжилтын академийн удирдлагын мэдэгдэл.',empty:'Одоогоор мэдэгдэл алга.',fresh:'Шинэ',close:'Хаах',newOne:'Шинэ мэдэгдэл',offline:'Мэдэгдлийг кабинетдээ нэвтэрсний дараа харна.'},
 ky:{title:'Билдирүүлөр',lead:'Ийгилик академиясынын администрациясынан билдирүүлөр.',empty:'Азырынча билдирүүлөр жок.',fresh:'Жаңы',close:'Жабуу',newOne:'Жаңы билдирүү',offline:'Билдирүүлөр кабинетке киргенден кийин көрүнөт.'}
};
const ntt=k=>(NT_TX[state.lang]||NT_TX.en)[k]??NT_TX.en[k];
let ntRows=[], ntLoaded=false, ntBusy=false, ntOpenId=0;
const NT_LOCALE={ru:'ru-RU',az:'az-Latn-AZ',en:'en-GB',tr:'tr-TR',uk:'uk-UA',ka:'ka-GE',uz:'uz-Latn-UZ',kk:'kk-KZ',mn:'mn-MN',ky:'ky-KG'};
function ntWhen(iso){
  const d=new Date(iso); if(isNaN(d)) return '';
  if(typeof HAND_DATE==='object'&&state.lang in HAND_DATE) return handDate(d,true);
  try{return d.toLocaleString(NT_LOCALE[state.lang]||'en-GB',{day:'numeric',month:'long',year:'numeric',hour:'2-digit',minute:'2-digit'});}catch{return d.toISOString().slice(0,16).replace('T',' ');}
}
function ntFreshCount(){return ntRows.filter(n=>!n.shown).length;}
function ntNav(){
  const n=ntFreshCount();
  return navItem('notices','🔔').replace('</button>',n?`<span class="nt-badge" aria-label="${esc(ntt('newOne'))}">${n}</span></button>`:'</button>');
}
function ntBody(n){
  return `${n.title?`<h3 class="nt-h">${esc(n.title)}</h3>`:''}${n.text?`<div class="nt-text">${esc(n.text)}</div>`:''}${n.image?`<img class="nt-pic" src="${esc(new URL(n.image,location.href).href)}" alt="" loading="lazy" decoding="async">`:''}`;
}
function renderNotices(){
  const head=`<h1>${esc(ntt('title'))}</h1><p class="lead">${esc(ntt('lead'))}</p>`;
  if(!online) return head+`<div class="empty">${esc(ntt('offline'))}</div>`;
  if(!ntLoaded){ntLoad();}
  if(!ntRows.length) return head+`<div class="empty">${esc(ntLoaded?ntt('empty'):'…')}</div>`;
  return head+`<div class="nt-feed">${ntRows.map(n=>`<article class="card nt-card${n.shown?'':' nt-new'}">
    <div class="nt-meta"><span>${esc(ntWhen(n.createdAt))}</span>${n.shown?'':`<span class="chip">${esc(ntt('fresh'))}</span>`}</div>${ntBody(n)}</article>`).join('')}</div>`;
}
// the first notification not yet seen pops up; closing it (×) files it under Notifications
function ntPopup(){
  if(ntOpenId||document.querySelector('.nt-pop')) return;
  const next=[...ntRows].reverse().find(n=>!n.shown);
  if(!next) return;
  ntOpenId=next.id;
  const back=document.createElement('div');
  back.className='backdrop nt-pop';
  back.innerHTML=`<div class="modal nt-modal" role="dialog" aria-modal="true" aria-labelledby="nt-pop-title">
    <div class="modalhead"><div><div class="nt-kicker">🔔 ${esc(ntt('newOne'))}</div><div class="small muted">${esc(ntWhen(next.createdAt))}</div></div>
    <button class="close" type="button" data-nt-close aria-label="${esc(ntt('close'))}">×</button></div>
    <div class="modalbody" id="nt-pop-title">${ntBody(next)}</div></div>`;
  const done=()=>{
    back.remove();document.removeEventListener('keydown',key,true);
    next.shown=true;ntOpenId=0;
    callApi('notices-shown',{ids:[next.id]},deviceKey(activeMember())).catch(()=>{});
    if(typeof render==='function') render();
    setTimeout(ntPopup,250);
  };
  const key=e=>{if(e.key==='Escape'){e.preventDefault();done();}};
  back.addEventListener('click',e=>{if(e.target.closest('[data-nt-close]'))done();});
  document.addEventListener('keydown',key,true);
  document.body.append(back);
  back.querySelector('[data-nt-close]').focus();
}
async function ntLoad(){
  if(!online||ntBusy) return;
  if(typeof authHasCabinet==='function'&&!authHasCabinet()&&!web.admin) return;   // nobody signed in yet
  ntBusy=true;
  try{
    const d=await callApi('notices',undefined,deviceKey(activeMember()));
    const before=JSON.stringify(ntRows.map(n=>[n.id,n.shown]));
    ntRows=(d.rows||[]).map(n=>Object.assign(n,{shown:n.shown||n.id===ntOpenId}));
    const first=!ntLoaded; ntLoaded=true;
    if(first||before!==JSON.stringify(ntRows.map(n=>[n.id,n.shown]))){ if(typeof render==='function') render(); }
    ntPopup();
  }catch{ntLoaded=true;}finally{ntBusy=false;}
}
setTimeout(()=>{try{if(online){ntLoad();setInterval(ntLoad,60000);}}catch{}},1200);
Object.assign(T.ru,{notices:'Уведомления'});Object.assign(T.az,{notices:'Bildirişlər'});Object.assign(T.en,{notices:'Notifications'});Object.assign(T.tr,{notices:'Bildirimler'});
