
// ---- «Мои приглашения»: people who registered through the member's own link (no tree) ----
const INV_TX={
  ru:{title:'Мои приглашения',lead:'Здесь только те, кто зарегистрировался по вашей реферальной ссылке, со всеми данными, которые они указали. Заметки видите только вы.',total:'Всего приглашено',hiddenN:'Скрыто',search:'Поиск по имени, телефону, email…',showHidden:'Показать скрытых',empty:'По вашей ссылке пока никто не зарегистрировался. Отправьте свою ссылку — новые участники появятся здесь.',none:'Никого не найдено.',since:'Зарегистрирован',birth:'Дата рождения',country:'Страна',city:'Город',note:'Заметка',notePh:'Ваша заметка об этом человеке…',save:'Сохранить заметку',saved:'Заметка сохранена',hide:'Удалить из списка',show:'Вернуть в список',hideAsk:'Убрать этого человека из вашего списка? Его регистрация не удаляется — он останется в Академии и в дереве. Вернуть можно в «Показать скрытых».',hiddenTag:'Скрыт',code:'Код',error:'Не удалось сохранить. Попробуйте ещё раз.'},
  az:{title:'Dəvətlərim',lead:'Burada yalnız sizin referal linkinizlə qeydiyyatdan keçənlər və onların göstərdiyi bütün məlumatlar var. Qeydləri yalnız siz görürsünüz.',total:'Cəmi dəvət olunub',hiddenN:'Gizlədilib',search:'Ad, telefon, email üzrə axtarış…',showHidden:'Gizlədilənləri göstər',empty:'Linkiniz ilə hələ heç kim qeydiyyatdan keçməyib. Linkinizi göndərin — yeni iştirakçılar burada görünəcək.',none:'Heç kim tapılmadı.',since:'Qeydiyyat tarixi',birth:'Doğum tarixi',country:'Ölkə',city:'Şəhər',note:'Qeyd',notePh:'Bu şəxs haqqında qeydiniz…',save:'Qeydi yadda saxla',saved:'Qeyd yadda saxlanıldı',hide:'Siyahıdan sil',show:'Siyahıya qaytar',hideAsk:'Bu şəxs siyahınızdan çıxarılsın? Qeydiyyatı silinmir — Akademiyada və ağacda qalır. «Gizlədilənləri göstər» ilə geri qaytarmaq olar.',hiddenTag:'Gizlədilib',code:'Kod',error:'Yadda saxlamaq alınmadı. Yenidən cəhd edin.'},
  en:{title:'My invitations',lead:'Only the people who registered through your referral link, with all the details they gave. Only you see your notes.',total:'Invited in total',hiddenN:'Hidden',search:'Search by name, phone, email…',showHidden:'Show hidden',empty:'Nobody has registered through your link yet. Send your link — new members will appear here.',none:'Nobody found.',since:'Registered',birth:'Date of birth',country:'Country',city:'City',note:'Note',notePh:'Your note about this person…',save:'Save note',saved:'Note saved',hide:'Remove from list',show:'Back to list',hideAsk:'Remove this person from your list? Their registration is not deleted — they stay in the Academy and in the tree. You can bring them back with “Show hidden”.',hiddenTag:'Hidden',code:'Code',error:'Could not save. Please try again.'},
  tr:{title:'Davetlerim',lead:'Burada yalnızca sizin referans bağlantınızla kayıt olanlar ve verdikleri tüm bilgiler var. Notları yalnızca siz görürsünüz.',total:'Toplam davet',hiddenN:'Gizli',search:'Ad, telefon, e-posta ile ara…',showHidden:'Gizlileri göster',empty:'Bağlantınızla henüz kimse kayıt olmadı. Bağlantınızı gönderin — yeni üyeler burada görünecek.',none:'Kimse bulunamadı.',since:'Kayıt tarihi',birth:'Doğum tarihi',country:'Ülke',city:'Şehir',note:'Not',notePh:'Bu kişi hakkında notunuz…',save:'Notu kaydet',saved:'Not kaydedildi',hide:'Listeden kaldır',show:'Listeye geri al',hideAsk:'Bu kişi listenizden kaldırılsın mı? Kaydı silinmez — Akademide ve ağaçta kalır. «Gizlileri göster» ile geri alabilirsiniz.',hiddenTag:'Gizli',code:'Kod',error:'Kaydedilemedi. Lütfen tekrar deneyin.'},
  uk:{title:'Мої запрошення',lead:'Тут лише ті, хто зареєструвався за вашим реферальним посиланням, з усіма даними, які вони вказали. Нотатки бачите тільки ви.',total:'Усього запрошено',hiddenN:'Приховано',search:'Пошук за іменем, телефоном, email…',showHidden:'Показати прихованих',empty:'За вашим посиланням ще ніхто не зареєструвався. Надішліть своє посилання — нові учасники з’являться тут.',none:'Нікого не знайдено.',since:'Зареєстрований',birth:'Дата народження',country:'Країна',city:'Місто',note:'Нотатка',notePh:'Ваша нотатка про цю людину…',save:'Зберегти нотатку',saved:'Нотатку збережено',hide:'Видалити зі списку',show:'Повернути до списку',hideAsk:'Прибрати цю людину з вашого списку? Її реєстрація не видаляється — вона залишиться в Академії та в дереві. Повернути можна в «Показати прихованих».',hiddenTag:'Прихований',code:'Код',error:'Не вдалося зберегти. Спробуйте ще раз.'},
  ka:{title:'ჩემი მოწვევები',lead:'აქ მხოლოდ ისინი არიან, ვინც თქვენი რეფერალური ბმულით დარეგისტრირდა, მათ მიერ მითითებული ყველა მონაცემით. შენიშვნებს მხოლოდ თქვენ ხედავთ.',total:'სულ მოწვეული',hiddenN:'დამალული',search:'ძიება სახელით, ტელეფონით, email-ით…',showHidden:'დამალულების ჩვენება',empty:'თქვენი ბმულით ჯერ არავინ დარეგისტრირებულა. გაგზავნეთ ბმული — ახალი მონაწილეები აქ გამოჩნდებიან.',none:'ვერავინ მოიძებნა.',since:'რეგისტრაცია',birth:'დაბადების თარიღი',country:'ქვეყანა',city:'ქალაქი',note:'შენიშვნა',notePh:'თქვენი შენიშვნა ამ ადამიანზე…',save:'შენიშვნის შენახვა',saved:'შენიშვნა შენახულია',hide:'სიიდან წაშლა',show:'სიაში დაბრუნება',hideAsk:'წაიშალოს ეს ადამიანი თქვენი სიიდან? მისი რეგისტრაცია არ იშლება — ის დარჩება აკადემიაში და ხეში. დაბრუნება შეგიძლიათ «დამალულების ჩვენებით».',hiddenTag:'დამალული',code:'კოდი',error:'შენახვა ვერ მოხერხდა. სცადეთ ხელახლა.'},
  uz:{title:'Mening taklif qilganlarim',lead:'Bu yerda faqat sizning referal havolangiz orqali roʻyxatdan oʻtganlar va ular koʻrsatgan barcha maʼlumotlar. Eslatmalarni faqat siz koʻrasiz.',total:'Jami taklif qilingan',hiddenN:'Yashirilgan',search:'Ism, telefon, email boʻyicha qidirish…',showHidden:'Yashirilganlarni koʻrsatish',empty:'Havolangiz orqali hali hech kim roʻyxatdan oʻtmagan. Havolangizni yuboring — yangi ishtirokchilar shu yerda paydo boʻladi.',none:'Hech kim topilmadi.',since:'Roʻyxatdan oʻtgan',birth:'Tugʻilgan sana',country:'Mamlakat',city:'Shahar',note:'Eslatma',notePh:'Bu inson haqida eslatmangiz…',save:'Eslatmani saqlash',saved:'Eslatma saqlandi',hide:'Roʻyxatdan oʻchirish',show:'Roʻyxatga qaytarish',hideAsk:'Bu inson roʻyxatingizdan olib tashlansinmi? Uning roʻyxatdan oʻtishi oʻchirilmaydi — u Akademiyada va daraxtda qoladi. «Yashirilganlarni koʻrsatish» orqali qaytarish mumkin.',hiddenTag:'Yashirilgan',code:'Kod',error:'Saqlab boʻlmadi. Qayta urinib koʻring.'},
  kk:{title:'Менің шақыруларым',lead:'Мұнда тек сіздің рефералдық сілтемеңіз арқылы тіркелгендер және олар көрсеткен барлық деректер. Жазбаларды тек сіз көресіз.',total:'Барлығы шақырылды',hiddenN:'Жасырылған',search:'Аты, телефон, email бойынша іздеу…',showHidden:'Жасырылғандарды көрсету',empty:'Сілтемеңіз арқылы әзірге ешкім тіркелмеген. Сілтемеңізді жіберіңіз — жаңа қатысушылар осында пайда болады.',none:'Ешкім табылмады.',since:'Тіркелген',birth:'Туған күні',country:'Ел',city:'Қала',note:'Жазба',notePh:'Бұл адам туралы жазбаңыз…',save:'Жазбаны сақтау',saved:'Жазба сақталды',hide:'Тізімнен жою',show:'Тізімге қайтару',hideAsk:'Бұл адамды тізіміңізден алып тастау керек пе? Оның тіркелуі жойылмайды — ол Академияда және ағашта қалады. «Жасырылғандарды көрсету» арқылы қайтаруға болады.',hiddenTag:'Жасырылған',code:'Код',error:'Сақтау мүмкін болмады. Қайталап көріңіз.'},
  mn:{title:'Миний урилгууд',lead:'Энд зөвхөн таны реферал холбоосоор бүртгүүлсэн хүмүүс, тэдний оруулсан бүх мэдээлэл байна. Тэмдэглэлийг зөвхөн та харна.',total:'Нийт урьсан',hiddenN:'Нуусан',search:'Нэр, утас, имэйлээр хайх…',showHidden:'Нуусныг харуулах',empty:'Таны холбоосоор одоогоор хэн ч бүртгүүлээгүй байна. Холбоосоо илгээгээрэй — шинэ оролцогчид энд харагдана.',none:'Хэн ч олдсонгүй.',since:'Бүртгүүлсэн',birth:'Төрсөн огноо',country:'Улс',city:'Хот',note:'Тэмдэглэл',notePh:'Энэ хүний тухай таны тэмдэглэл…',save:'Тэмдэглэл хадгалах',saved:'Тэмдэглэл хадгалагдлаа',hide:'Жагсаалтаас хасах',show:'Жагсаалтад буцаах',hideAsk:'Энэ хүнийг жагсаалтаасаа хасах уу? Бүртгэл нь устахгүй — Академи болон модонд үлдэнэ. «Нуусныг харуулах»-аар буцааж болно.',hiddenTag:'Нуусан',code:'Код',error:'Хадгалж чадсангүй. Дахин оролдоно уу.'},
  ky:{title:'Менин чакырууларым',lead:'Бул жерде сиздин реферал шилтемеңиз аркылуу катталгандар жана алар көрсөткөн бардык маалыматтар гана. Эскертмелерди сиз гана көрөсүз.',total:'Бардыгы чакырылды',hiddenN:'Жашырылган',search:'Аты, телефон, email боюнча издөө…',showHidden:'Жашырылгандарды көрсөтүү',empty:'Шилтемеңиз аркылуу азырынча эч ким катталган жок. Шилтемеңизди жөнөтүңүз — жаңы катышуучулар ушул жерде пайда болот.',none:'Эч ким табылган жок.',since:'Катталган',birth:'Туулган күнү',country:'Өлкө',city:'Шаар',note:'Эскертме',notePh:'Бул адам жөнүндө эскертмеңиз…',save:'Эскертмени сактоо',saved:'Эскертме сакталды',hide:'Тизмеден өчүрүү',show:'Тизмеге кайтаруу',hideAsk:'Бул адамды тизмеңизден алып саласызбы? Анын катталуусу өчүрүлбөйт — ал Академияда жана даракта калат. «Жашырылгандарды көрсөтүү» аркылуу кайтарса болот.',hiddenTag:'Жашырылган',code:'Код',error:'Сактоо мүмкүн болгон жок. Кайра аракет кылыңыз.'}
};
const invt=k=>(INV_TX[state.lang]||INV_TX.en)[k]??INV_TX.en[k];
let invData=null, invBusy=false, invShowHidden=false, invQuery='', invSaved='';
async function invLoad(){
  if(!online||invBusy||!activeMember()) return;
  invBusy=true;
  try{
    invData=await apiRaw('invites');
    if(invSeenBefore===undefined) invSeenBefore=invData.seenAt||'';      // cards newer than the last visit get a "New" mark
    apiRaw('invites/seen',{}).then(()=>{ web.invNew=0; invBadgeDom(); }).catch(()=>{});
  }catch{}finally{invBusy=false;}
  if(['invites','dashboard'].includes(state.active)&&typeof render==='function'&&!document.getElementById('overlay').innerHTML) render();
}
const DASH_INV={"ru": ["Приглашено", "по вашей реферальной ссылке"], "az": ["Dəvət olunub", "referal keçidiniz ilə"], "en": ["Invited", "through your referral link"], "tr": ["Davet edilen", "referans bağlantınızla"], "uk": ["Запрошено", "за вашим реферальним посиланням"], "ka": ["მოწვეული", "თქვენი რეფერალური ბმულით"], "uz": ["Taklif qilingan", "referal havolangiz orqali"], "kk": ["Шақырылды", "рефералдық сілтемеңіз арқылы"], "mn": ["Урьсан", "таны реферал холбоосоор"], "ky": ["Чакырылды", "реферал шилтемеңиз аркылуу"]};
function dashInvitedStat(){
  const [label,sub]=DASH_INV[state.lang]||DASH_INV.en;
  if(!invData&&activeMember()) invLoad();
  const n=invData?invData.total:'…';
  return `<div class="card stat" data-preserve><label>${esc(label)}</label><strong>${n}</strong><div class="sub">${esc(sub)}</div></div>`;
}
function invName(p){return [p.lastName,p.firstName,p.middleName].filter(Boolean).join(' ');}
function invLink(v,href){return v?`<a href="${esc(href)}" target="_blank" rel="noopener">${esc(v)}</a>`:'';}
function invSocial(v,base){
  if(!v) return '';
  return /^https?:\/\//i.test(v)?invLink(v,v):invLink(v,base+String(v).replace(/^@/,''));
}
function invCard(p){
  const digits=s=>String(s||'').replace(/\D/g,'');
  const tg=String(p.telegram||''), tgHref=/^\+?\d[\d\s()-]{5,}$/.test(tg)?'https://t.me/+'+digits(tg):'https://t.me/'+tg.replace(/^@/,'').replace(/^https?:\/\/t\.me\//i,'');
  const rows=[
    ['☎',p.phone&&invLink(p.phone,'tel:'+String(p.phone).replace(/[^\d+]/g,''))],
    ['WhatsApp',p.whatsapp&&invLink(p.whatsapp,'https://wa.me/'+digits(p.whatsapp))],
    ['Telegram',tg&&(/^https?:\/\//i.test(tg)?invLink(tg,tg):invLink(tg,tgHref))],
    ['Email',p.email&&invLink(p.email,'mailto:'+p.email)],
    ['Instagram',invSocial(p.instagram,'https://instagram.com/')],
    ['TikTok',invSocial(p.tiktok,'https://www.tiktok.com/@')],
    ['Facebook',invSocial(p.facebook,'https://facebook.com/')],
    [invt('birth'),p.birthDate&&esc(blDate(p.birthDate+'T12:00:00'))],
    [invt('country'),p.country&&esc(typeof bdCountryName==='function'?bdCountryName(p.country):p.country)],
    [invt('city'),p.city&&esc(p.city)],
    [invt('code'),p.code&&esc(p.code)],
  ].filter(r=>r[1]);
  const initials=(((p.firstName||'')[0]||'')+((p.lastName||'')[0]||'')).toUpperCase()||'👤';
  const search=[invName(p),p.phone,p.whatsapp,p.telegram,p.email,p.city,p.note].join(' ').toLowerCase();
  return `<article class="card inv-card${p.hidden?' inv-hidden':''}" data-inv-search="${esc(search)}">
    <div class="inv-head"><div class="inv-ava">${p.photo?`<img src="${esc(p.photo)}" alt="" loading="lazy">`:`<span>${esc(initials)}</span>`}</div>
      <div class="inv-who"><h3>${esc(invName(p))}${invNewChip(p)}${p.hidden?` <span class="chip">${esc(invt('hiddenTag'))}</span>`:''}</h3>
      <p class="small muted">${esc(invt('since'))}: ${esc(p.createdAt?blDate(p.createdAt):'—')}</p></div></div>
    ${typeof lnInviteeBlock==='function'?lnInviteeBlock(p):''}
    <dl class="inv-data">${rows.map(([k,v])=>`<dt>${esc(k)}</dt><dd>${v}</dd>`).join('')}</dl>
    <form class="inv-note" data-inv-note="${esc(p.code)}"><label class="field"><span>📝 ${esc(invt('note'))}</span>
      <textarea name="note" rows="3" maxlength="2000" placeholder="${esc(invt('notePh'))}">${esc(p.note||'')}</textarea></label>
      <div class="inv-actions"><button class="btn sm" type="submit">${esc(invt('save'))}</button>
      ${invSaved===p.code?`<span class="pf-ok" role="status">✓ ${esc(invt('saved'))}</span>`:''}
      <span class="spacer"></span>
      <button class="btn ghost sm${p.hidden?'':' inv-del'}" type="button" data-inv-${p.hidden?'show':'hide'}="${esc(p.code)}">${esc(invt(p.hidden?'show':'hide'))}</button></div></form>
  </article>`;
}
function renderInvites(){
  const head=`<h1>${esc(invt('title'))}</h1><p class="lead">${esc(invt('lead'))}</p>${typeof referralPanel==='function'?referralPanel():''}`;
  if(!online||!activeMember()) return head+`<div class="empty">${esc(ui('restricted'))}</div>`;
  if(!invData){invLoad();return head+`<div class="empty">…</div>`;}
  const all=invData.items||[], list=all.filter(p=>invShowHidden||!p.hidden);
  const stats=`<div class="inv-stats"><div class="card inv-stat"><b>${all.length}</b><span>${esc(invt('total'))}</span></div>
    ${all.some(p=>p.progress&&p.progress.certificate)?`<div class="card inv-stat"><b>${all.filter(p=>p.progress&&p.progress.certificate).length}</b><span>🎓 ${esc(lnt('certCount'))}</span></div>`:''}
    ${invData.hidden?`<div class="card inv-stat"><b>${invData.hidden}</b><span>${esc(invt('hiddenN'))}</span></div>`:''}</div>`;
  if(!all.length) return head+stats+`<div class="empty">${esc(invt('empty'))}</div>`;
  const tools=`<div class="inv-tools"><input type="search" id="inv-q" value="${esc(invQuery)}" placeholder="${esc(invt('search'))}" aria-label="${esc(invt('search'))}">
    ${invData.hidden?`<label class="inv-toggle"><input type="checkbox" id="inv-hidden" ${invShowHidden?'checked':''}> ${esc(invt('showHidden'))}</label>`:''}</div>`;
  return head+stats+tools+`<div class="inv-list">${list.map(invCard).join('')}</div><div class="empty inv-none" hidden>${esc(invt('none'))}</div>`;
}
function invFilter(){
  const q=invQuery.trim().toLowerCase(); let shown=0;
  document.querySelectorAll('[data-inv-search]').forEach(el=>{const ok=!q||el.dataset.invSearch.includes(q); el.hidden=!ok; if(ok) shown++;});
  const none=document.querySelector('.inv-none'); if(none) none.hidden=shown>0||!document.querySelector('[data-inv-search]');
}
document.addEventListener('input',e=>{ if(e.target.id==='inv-q'){invQuery=e.target.value; invFilter();} });
document.addEventListener('change',e=>{ if(e.target.id==='inv-hidden'){invShowHidden=e.target.checked; render(); invFilter();} });
document.addEventListener('submit',async e=>{
  const f=e.target.closest&&e.target.closest('[data-inv-note]'); if(!f) return;
  e.preventDefault();
  const code=f.dataset.invNote, btn=f.querySelector('[type=submit]'); btn.disabled=true;
  try{invData=await apiRaw('invites/note',{code,note:f.note.value}); invSaved=code; render(); invFilter(); setTimeout(()=>{invSaved='';},4000);}
  catch{btn.disabled=false; siteDialog({text:invt('error')});}
});
document.addEventListener('click',async e=>{
  const h=e.target.closest&&e.target.closest('[data-inv-hide],[data-inv-show]'); if(!h) return;
  const hide=h.hasAttribute('data-inv-hide'), code=hide?h.dataset.invHide:h.dataset.invShow;
  if(hide&&!await siteDialog({text:invt('hideAsk'),ok:invt('hide'),cancel:ui('cancel')||'×',danger:true})) return;
  try{invData=await apiRaw(hide?'invites/hide':'invites/show',{code}); render(); invFilter();}catch{siteDialog({text:invt('error')});}
});
Object.assign(T.ru,{invites:'Мои приглашения'});Object.assign(T.az,{invites:'Dəvətlərim'});Object.assign(T.en,{invites:'My invitations'});Object.assign(T.tr,{invites:'Davetlerim'});
