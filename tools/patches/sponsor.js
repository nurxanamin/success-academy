// ---- Virtual Sponsor: a chat that answers questions from the Academy knowledge base (the source is never shown to members) ----
const SP_TX={
 ru:{title:'Виртуальный спонсор',lead:'Задайте вопрос о системе Академии успеха — виртуальный спонсор ответит.',
  bot:'Виртуальный спонсор',status:'На связи',
  hello:'Здравствуйте! Я ваш виртуальный спонсор. Задайте вопрос о том, что вам не ясно в системе Академии успеха, и я отвечу. Если ваш вопрос требует индивидуального разбора, также напишите мне. Он будет передан в очередь нашим специалистам, и вы получите ответ, когда его рассмотрят.',
  examples:['Как составить список контактов?','Что такое PV и CV?','Как пригласить человека на встречу?','С чего начать бизнес?'],
  try:'Например:',placeholder:'Напишите свой вопрос…',send:'Отправить',clear:'Очистить чат',clearAsk:'Очистить историю чата?',cancel:'Отмена',clearOk:'Очистить',close:'Закрыть',copyBtn:'Копировать',
  typing:'Готовлю ответ…',
  none:'Наши специалисты в скором времени дадут вам ответ.',specialist:'Ответ специалиста',yourQ:'Ваш вопрос',replied:'Специалист ответил на ваш вопрос',
  error:'Не удалось получить ответ. Проверьте соединение и попробуйте ещё раз.',tooMany:'Слишком много вопросов подряд. Подождите минуту.',
  signin:'Чтобы задавать вопросы, войдите в свой кабинет.',offline:'Виртуальный спонсор работает, когда сайт открыт через сервер Академии.'},
 az:{title:'Virtual sponsor',lead:'Uğur Akademiyasının sistemi haqqında sual verin — virtual sponsor cavab verəcək.',
  bot:'Virtual sponsor',status:'Onlayn',
  hello:'Salam! Mən sizin virtual sponsorunuzam. Uğur Akademiyasının sistemində sizə aydın olmayan məsələ barədə sual verin, cavab verəcəyəm. Sualınız fərdi araşdırma tələb edirsə, yenə də mənə yazın. O, mütəxəssislərimizin növbəsinə göndəriləcək və baxıldıqdan sonra cavab alacaqsınız.',
  examples:['Kontakt siyahısını necə tərtib etmək olar?','PV və CV nədir?','İnsanı görüşə necə dəvət etmək olar?','Biznesə haradan başlamaq lazımdır?'],
  try:'Məsələn:',placeholder:'Sualınızı yazın…',send:'Göndər',clear:'Çatı təmizlə',clearAsk:'Çat tarixçəsi silinsin?',cancel:'Ləğv et',clearOk:'Təmizlə',close:'Bağla',copyBtn:'Kopyala',
  typing:'Cavab hazırlayıram…',
  none:'Mütəxəssislərimiz tezliklə sizə cavab verəcəklər.',specialist:'Mütəxəssisin cavabı',yourQ:'Sualınız',replied:'Mütəxəssis sualınıza cavab verdi',
  error:'Cavab alınmadı. Bağlantını yoxlayın və yenidən cəhd edin.',tooMany:'Çox sual göndərildi. Bir dəqiqə gözləyin.',
  signin:'Sual vermək üçün kabinetinizə daxil olun.',offline:'Virtual sponsor sayt Akademiya serveri ilə açıldıqda işləyir.'},
 en:{title:'Virtual Sponsor',lead:'Ask a question about the Success Academy system — the virtual sponsor will answer.',
  bot:'Virtual Sponsor',status:'Online',
  hello:'Hello! I am your virtual sponsor. Ask me about anything in the Academy of Success system that is not clear to you, and I will answer. If your question needs an individual review, write to me as well. It will be passed to our specialists’ queue, and you will get an answer once it has been reviewed.',
  examples:['How do I build a contact list?','What are PV and CV?','How do I invite someone to a meeting?','Where do I start the business?'],
  try:'For example:',placeholder:'Type your question…',send:'Send',clear:'Clear chat',clearAsk:'Clear the chat history?',cancel:'Cancel',clearOk:'Clear',close:'Close',copyBtn:'Copy',
  typing:'Preparing an answer…',
  none:'Our specialists will reply to you shortly.',specialist:'Specialist’s reply',yourQ:'Your question',replied:'A specialist has replied to your question',
  error:'Could not get an answer. Check your connection and try again.',tooMany:'Too many questions in a row. Please wait a minute.',
  signin:'Sign in to your account to ask questions.',offline:'The Virtual Sponsor works when the site is opened through the Academy server.'},
 tr:{title:'Sanal Sponsor',lead:'Başarı Akademisi sistemi hakkında soru sorun — sanal sponsor cevaplayacak.',
  bot:'Sanal Sponsor',status:'Çevrimiçi',
  hello:'Merhaba! Ben sanal sponsorunuzum. Başarı Akademisi sisteminde size net olmayan konularla ilgili soru sorun, cevaplayayım. Sorunuz bireysel bir inceleme gerektiriyorsa yine bana yazın. Sorunuz uzmanlarımızın sırasına iletilecek ve incelendiğinde cevabınızı alacaksınız.',
  examples:['Kişi listesi nasıl hazırlanır?','PV ve CV nedir?','Birini toplantıya nasıl davet ederim?','İşe nereden başlamalıyım?'],
  try:'Örneğin:',placeholder:'Sorunuzu yazın…',send:'Gönder',clear:'Sohbeti temizle',clearAsk:'Sohbet geçmişi silinsin mi?',cancel:'İptal',clearOk:'Temizle',close:'Kapat',copyBtn:'Kopyala',
  typing:'Cevap hazırlanıyor…',
  none:'Uzmanlarımız en kısa sürede size cevap verecek.',specialist:'Uzman cevabı',yourQ:'Sorunuz',replied:'Bir uzman sorunuzu cevapladı',
  error:'Cevap alınamadı. Bağlantınızı kontrol edip tekrar deneyin.',tooMany:'Arka arkaya çok fazla soru. Lütfen bir dakika bekleyin.',
  signin:'Soru sormak için hesabınıza giriş yapın.',offline:'Sanal Sponsor, site Akademi sunucusu üzerinden açıldığında çalışır.'}
};
const spt=k=>(SP_TX[state.lang]||SP_TX.ru)[k]??SP_TX.ru[k];
let spLog=null,spLogKey='',spBusy=false;
function spKey(){return 'academy:sponsor-chat:'+((activeMember()||{}).code||'me');}
function spMessages(){
  const k=spKey();
  if(spLog&&spLogKey===k) return spLog;
  spLogKey=k;
  try{spLog=JSON.parse(localStorage.getItem(k)||'[]');}catch{spLog=[];}
  if(!Array.isArray(spLog)) spLog=[];
  return spLog;
}
function spStore(){spLog=spMessages().slice(-60);try{localStorage.setItem(spKey(),JSON.stringify(spLog));}catch{}}
function spText(text){return esc(text).split(/\n+/).map(p=>`<p>${p}</p>`).join('');}
function spFragment(f,cls){return `<div class="${cls}">${spText(f.text)}</div>`;}
function spBotHtml(m){
  if(m.error) return `<div class="sp-msg bot"><div class="sp-bubble sp-warn">${esc(spt(m.error))}</div></div>`;
  if(!m.answered) return `<div class="sp-msg bot"><div class="sp-bubble sp-none">${esc(spt('none'))}</div></div>`;
  return `<div class="sp-msg bot"><div class="sp-bubble">${spFragment(m.answer,'sp-ans')}</div></div>`;
}
function spLogHtml(){
  const msgs=spMessages();
  let out=`<div class="sp-msg bot"><div class="sp-bubble">${esc(spt('hello'))}</div></div>`;
  if(!msgs.length) out+=`<div class="sp-examples"><span>${esc(spt('try'))}</span>${spt('examples').map((q,i)=>`<button type="button" class="sp-chip" onclick="spAskExample(${i})">${esc(q)}</button>`).join('')}</div>`;
  for(const m of msgs) out+=m.who==='me'?`<div class="sp-msg me"><div class="sp-bubble">${esc(m.text)}</div></div>`
    :m.who==='admin'?`<div class="sp-msg bot"><div class="sp-bubble sp-admin"><b class="sp-h">👤 ${esc(spt('specialist'))}</b>`
      +`<div class="sp-quote">${esc(spt('yourQ'))}: «${esc(m.question)}»</div>${spText(m.text)}</div></div>`
    :spBotHtml(m);
  if(spBusy) out+=`<div class="sp-msg bot"><div class="sp-bubble sp-typing"><i></i><i></i><i></i> ${esc(spt('typing'))}</div></div>`;
  return out;
}
function spRedraw(){
  const el=document.getElementById('spLog');
  if(!el) return;
  el.innerHTML=spLogHtml();
  el.scrollTop=el.scrollHeight;
  const b=document.getElementById('spSendBtn');
  if(b) b.disabled=spBusy;
}
function renderSponsor(){
  setTimeout(()=>{const el=document.getElementById('spLog');if(el)el.scrollTop=el.scrollHeight;},0);
  const blocked=!online?spt('offline'):'';
  return `<div data-preserve><h1>${esc(spt('title'))}</h1><p class="lead">${esc(spt('lead'))}</p>
  <section class="card sp-chat">
    <div class="sp-head"><div class="sp-avatar" aria-hidden="true">✧</div><div class="sp-who"><b>${esc(spt('bot'))}</b><small><span class="sp-dot"></span>${esc(spt('status'))}</small></div>
      ${spMessages().length?`<button type="button" class="ghost sp-clear" onclick="spClear()">${esc(spt('clear'))}</button>`:''}</div>
    <div class="sp-log" id="spLog" role="log" aria-live="polite">${spLogHtml()}</div>
    ${blocked?`<div class="sp-blocked">${esc(blocked)}</div>`:`<form class="sp-form" action="javascript:void 0" onsubmit="window.spSend(event)">
      <textarea id="spInput" rows="1" maxlength="500" placeholder="${esc(spt('placeholder'))}" aria-label="${esc(spt('placeholder'))}" onkeydown="if(event.key==='Enter'&&!event.shiftKey&&!event.isComposing){event.preventDefault();window.spSend(event)}" oninput="this.style.height='auto';this.style.height=Math.min(this.scrollHeight,140)+'px'"></textarea>
      <button class="btn" id="spSendBtn" type="submit" ${spBusy?'disabled':''} aria-label="${esc(spt('send'))}"><span>${esc(spt('send'))}</span> ➤</button></form>`}
  </section></div>`;
}
function spAskExample(i){const box=document.getElementById('spInput');if(!box)return;box.value=spt('examples')[i];spSend();}
// In-page dialog in the site's style instead of the browser's confirm()/prompt() windows.
function siteDialog({text, ok, cancel, value, danger}){
  return new Promise(done => {
    document.querySelector('.site-dialog')?.remove();
    const back = document.createElement('div');
    back.className = 'backdrop site-dialog';
    back.innerHTML = `<div class="modal" role="dialog" aria-modal="true" style="max-width:440px"><div class="modalbody">
      <p style="margin:0 0 ${value !== undefined ? 12 : 0}px;font-size:15px;font-weight:650;line-height:1.5"></p>
      ${value !== undefined ? '<input class="linktext" readonly style="width:100%;font:inherit">' : ''}</div>
      <div class="modalfoot">${cancel ? '<button class="btn ghost" data-d="0"></button>' : ''}<button class="btn" data-d="1"></button></div></div>`;
    back.querySelector('p').textContent = text;
    const okBtn = back.querySelector('[data-d="1"]'); okBtn.textContent = ok;
    if (danger) okBtn.style.background = '#ac2941';
    if (cancel) back.querySelector('[data-d="0"]').textContent = cancel;
    const input = back.querySelector('input'); if (input) input.value = value;
    const keep = document.activeElement;
    const finish = r => { back.remove(); document.removeEventListener('keydown', key, true); try{ keep && keep.focus(); }catch{} done(r); };
    const key = e => { if (e.key === 'Escape') { e.preventDefault(); finish(false); } };
    back.addEventListener('click', e => { if (e.target === back) finish(false); const b = e.target.closest('[data-d]'); if (b) finish(b.dataset.d === '1'); });
    document.addEventListener('keydown', key, true);
    document.body.append(back);
    if (input) { input.focus(); input.select(); } else okBtn.focus();
  });
}
// the copy fallback ("Скопируйте ссылку") used the browser's prompt(): show the link in the page instead
window.prompt = function(title, value){
  const t = typeof translatedText === 'function' ? translatedText(String(title || '')) : title;
  siteDialog({text: t || '', value: value || '', ok: spt('copyBtn'), cancel: spt('close')}).then(yes => {
    if (yes && value) { try{ navigator.clipboard.writeText(value).then(() => toast(ui('copied')), () => {}); }catch{} }
  });
  return null;
};
async function spClear(){
  if(!(await siteDialog({text: spt('clearAsk'), ok: spt('clearOk'), cancel: spt('cancel'), danger: true}))) return;
  spLog=[];spStore();render();
}
async function spSend(event){
  event?.preventDefault?.();
  const box=document.getElementById('spInput');
  const text=(box?.value||'').trim();
  if(!text||spBusy) return;
  box.value='';box.style.height='auto';
  spMessages().push({who:'me',text:text.slice(0,500)});
  spBusy=true;spStore();spRedraw();
  let reply;
  try{
    const d=await callApi('sponsor-ask',{question:text.slice(0,500),lang:state.lang},deviceKey(activeMember()));
    reply={who:'bot',qid:d.id,answered:!!d.answered,answer:d.answer&&{text:d.answer.text}};
  }catch(err){
    reply={who:'bot',error:err.status===429?'tooMany':(err.status===401||err.status===403)?'signin':'error'};
  }
  spBusy=false;
  spMessages().push(reply);spStore();
  if(state.active==='sponsor'&&!document.querySelector('.sp-clear')) render(); else spRedraw();
  document.getElementById('spInput')?.focus();
}

// ---- Replies written by the admin to questions the knowledge base could not answer ----
let spPolling=false;
async function spPollReplies(){
  if(spPolling||!online) return;
  if(typeof authHasCabinet==='function'&&!authHasCabinet()&&!web.admin) return;   // nobody signed in yet
  spPolling=true;
  try{
    const d=await callApi('sponsor-replies',undefined,deviceKey(activeMember()));
    const msgs=spMessages(), have=new Set(msgs.filter(m=>m.who==='admin').map(m=>m.qid));
    const fresh=(d.rows||[]).filter(r=>!have.has(r.id));
    if(fresh.length){
      for(const r of fresh) msgs.push({who:'admin',qid:r.id,question:r.question,text:r.reply,at:r.repliedAt});
      spStore();
      if(state.active==='sponsor') spRedraw();
      if(typeof toast==='function') toast(spt('replied'));
    }
  }catch{}finally{spPolling=false;}
}
setTimeout(()=>{try{if(online){spPollReplies();setInterval(spPollReplies,30000);}}catch{}},2500);
