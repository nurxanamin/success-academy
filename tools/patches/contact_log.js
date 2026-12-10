// ---- «Список 100 контактов»: call notes per contact (history, call result, date -> calendar, filter, call button) ----
// Kept on the contact itself (contact.log), so it is saved on the server together with the list (sync.js).
const CLG_TX={
  ru:{edit:'Изменить',editTitle:'Изменить контакт',nameL:'Имя и фамилия',phoneL:'Телефон',edited:'Изменения сохранены',r_called:'Позвонил',r_msg:'Отправил сообщение',noContact:'Нет контакта',r_partner:'Партнёр',search:'Поиск: имя, фамилия или телефон',notFound:'Никого не нашлось',note:'Заметка',call:'Позвонить',title:'Заметки',result:'Результат разговора',r_come:'Придёт',r_call:'Перезвонить',r_think:'Думает',r_noans:'Нет ответа',r_no:'Отказ',
      whenCome:'Когда придёт',whenCall:'Когда перезвонить',text:'Заметка',ph:'Например: придёт в четверг в 19:00 вместе с женой',toCal:'Добавить в календарь',save:'Сохранить',
      history:'История',noHistory:'Записей пока нет.',need:'Выберите результат разговора или напишите заметку.',saved:'Заметка сохранена',savedCal:'Заметка сохранена и добавлена в календарь',
      first:'При добавлении',del:'Удалить запись',delAsk:'Удалить эту запись?',all:'Все',none:'Нет контакта',called:'Обзвонено: {n} из {total}',empty:'По этому фильтру никого нет.',
      evCome:'Встреча',evCall:'Перезвонить'},
  az:{edit:'Düzəlt',editTitle:'Əlaqəni düzəlt',nameL:'Ad və soyad',phoneL:'Telefon',edited:'Dəyişikliklər saxlanıldı',r_called:'Zəng etdim',r_msg:'Mesaj göndərdim',noContact:'Əlaqə yoxdur',r_partner:'Partnyor',search:'Axtarış: ad, soyad və ya telefon',notFound:'Heç kim tapılmadı',note:'Qeyd',call:'Zəng et',title:'Qeydlər',result:'Söhbətin nəticəsi',r_come:'Gələcək',r_call:'Yenidən zəng et',r_think:'Düşünür',r_noans:'Cavab yoxdur',r_no:'İmtina',
      whenCome:'Nə vaxt gələcək',whenCall:'Nə vaxt zəng etmək',text:'Qeyd',ph:'Məsələn: cümə axşamı saat 19:00-da həyat yoldaşı ilə gələcək',toCal:'Təqvimə əlavə et',save:'Yadda saxla',
      history:'Tarixçə',noHistory:'Hələ qeyd yoxdur.',need:'Söhbətin nəticəsini seçin və ya qeyd yazın.',saved:'Qeyd yadda saxlanıldı',savedCal:'Qeyd yadda saxlanıldı və təqvimə əlavə edildi',
      first:'Əlavə edərkən',del:'Qeydi sil',delAsk:'Bu qeyd silinsin?',all:'Hamısı',none:'Əlaqə yoxdur',called:'Zəng edilib: {n} / {total}',empty:'Bu filtrə uyğun heç kim yoxdur.',
      evCome:'Görüş',evCall:'Yenidən zəng'},
  en:{edit:'Edit',editTitle:'Edit contact',nameL:'Name and surname',phoneL:'Phone',edited:'Changes saved',r_called:'Called',r_msg:'Message sent',noContact:'No contact yet',r_partner:'Partner',search:'Search: name or phone',notFound:'Nobody found',note:'Note',call:'Call',title:'Notes',result:'Call result',r_come:'Will come',r_call:'Call back',r_think:'Thinking',r_noans:'No answer',r_no:'Declined',
      whenCome:'When they will come',whenCall:'When to call back',text:'Note',ph:'For example: will come on Thursday at 7 pm with their spouse',toCal:'Add to calendar',save:'Save',
      history:'History',noHistory:'No entries yet.',need:'Choose the call result or write a note.',saved:'Note saved',savedCal:'Note saved and added to the calendar',
      first:'When added',del:'Delete entry',delAsk:'Delete this entry?',all:'All',none:'No contact yet',called:'Called: {n} of {total}',empty:'Nobody matches this filter.',
      evCome:'Meeting',evCall:'Call back'},
  tr:{edit:'Düzenle',editTitle:'Kişiyi düzenle',nameL:'Ad ve soyad',phoneL:'Telefon',edited:'Değişiklikler kaydedildi',r_called:'Aradım',r_msg:'Mesaj gönderdim',noContact:'Henüz iletişim yok',r_partner:'Partner',search:'Ara: ad, soyad veya telefon',notFound:'Kimse bulunamadı',note:'Not',call:'Ara',title:'Notlar',result:'Görüşmenin sonucu',r_come:'Gelecek',r_call:'Tekrar ara',r_think:'Düşünüyor',r_noans:'Cevap yok',r_no:'Reddetti',
      whenCome:'Ne zaman gelecek',whenCall:'Ne zaman tekrar aranacak',text:'Not',ph:'Örneğin: perşembe saat 19:00’da eşiyle birlikte gelecek',toCal:'Takvime ekle',save:'Kaydet',
      history:'Geçmiş',noHistory:'Henüz kayıt yok.',need:'Görüşmenin sonucunu seçin veya bir not yazın.',saved:'Not kaydedildi',savedCal:'Not kaydedildi ve takvime eklendi',
      first:'Eklenirken',del:'Kaydı sil',delAsk:'Bu kayıt silinsin mi?',all:'Hepsi',none:'Henüz iletişim yok',called:'Arandı: {n} / {total}',empty:'Bu filtreye uyan kimse yok.',
      evCome:'Görüşme',evCall:'Tekrar ara'},
  uk:{edit:'Змінити',editTitle:'Змінити контакт',nameL:'Ім’я та прізвище',phoneL:'Номер телефону',edited:'Зміни збережено',r_called:'Зателефонував',r_msg:'Надіслав повідомлення',noContact:'Немає контакту',r_partner:'Партнер',search:'Пошук: ім’я, прізвище або телефон',notFound:'Нікого не знайдено',note:'Нотатка',call:'Зателефонувати',title:'Нотатки',result:'Результат розмови',r_come:'Прийде',r_call:'Передзвонити',r_think:'Думає',r_noans:'Немає відповіді',r_no:'Відмова',
      whenCome:'Коли прийде',whenCall:'Коли передзвонити',text:'Нотатка',ph:'Наприклад: прийде в четвер о 19:00 разом із дружиною',toCal:'Додати в календар',save:'Зберегти',
      history:'Історія',noHistory:'Записів поки немає.',need:'Оберіть результат розмови або напишіть нотатку.',saved:'Нотатку збережено',savedCal:'Нотатку збережено й додано в календар',
      first:'Під час додавання',del:'Видалити запис',delAsk:'Видалити цей запис?',all:'Усі',none:'Немає контакту',called:'Обдзвонено: {n} із {total}',empty:'За цим фільтром нікого немає.',
      evCome:'Зустріч',evCall:'Передзвонити'},
  ka:{edit:'რედაქტირება',editTitle:'კონტაქტის რედაქტირება',nameL:'სახელი და გვარი',phoneL:'ტელეფონი',edited:'ცვლილებები შენახულია',r_called:'დავურეკე',r_msg:'შეტყობინება გავაგზავნე',noContact:'კონტაქტი არ ყოფილა',r_partner:'პარტნიორი',search:'ძებნა: სახელი, გვარი ან ტელეფონი',notFound:'ვერავინ მოიძებნა',note:'შენიშვნა',call:'დარეკვა',title:'შენიშვნები',result:'საუბრის შედეგი',r_come:'მოვა',r_call:'გადარეკვა',r_think:'ფიქრობს',r_noans:'არ უპასუხა',r_no:'უარი',
      whenCome:'როდის მოვა',whenCall:'როდის გადავურეკო',text:'შენიშვნა',ph:'მაგალითად: მოვა ხუთშაბათს 19:00-ზე მეუღლესთან ერთად',toCal:'კალენდარში დამატება',save:'შენახვა',
      history:'ისტორია',noHistory:'ჩანაწერები ჯერ არ არის.',need:'აირჩიეთ საუბრის შედეგი ან დაწერეთ შენიშვნა.',saved:'შენიშვნა შენახულია',savedCal:'შენიშვნა შენახულია და დაემატა კალენდარს',
      first:'დამატებისას',del:'ჩანაწერის წაშლა',delAsk:'წავშალო ეს ჩანაწერი?',all:'ყველა',none:'კონტაქტი არ ყოფილა',called:'დარეკილია: {n} / {total}',empty:'ამ ფილტრით არავინ მოიძებნა.',
      evCome:'შეხვედრა',evCall:'გადარეკვა'},
  uz:{edit:'Tahrirlash',editTitle:'Kontaktni tahrirlash',nameL:'Ism va familiya',phoneL:'Telefon',edited:'Oʻzgarishlar saqlandi',r_called:'Qoʻngʻiroq qildim',r_msg:'Xabar yubordim',noContact:'Aloqa yoʻq',r_partner:'Hamkor',search:'Qidiruv: ism, familiya yoki telefon',notFound:'Hech kim topilmadi',note:'Eslatma',call:'Qoʻngʻiroq qilish',title:'Eslatmalar',result:'Suhbat natijasi',r_come:'Keladi',r_call:'Qayta qoʻngʻiroq',r_think:'Oʻylab koʻradi',r_noans:'Javob yoʻq',r_no:'Rad etdi',
      whenCome:'Qachon keladi',whenCall:'Qachon qayta qoʻngʻiroq qilish',text:'Eslatma',ph:'Masalan: payshanba kuni soat 19:00 da turmush oʻrtogʻi bilan keladi',toCal:'Taqvimga qoʻshish',save:'Saqlash',
      history:'Tarix',noHistory:'Hali yozuvlar yoʻq.',need:'Suhbat natijasini tanlang yoki eslatma yozing.',saved:'Eslatma saqlandi',savedCal:'Eslatma saqlandi va taqvimga qoʻshildi',
      first:'Qoʻshilganda',del:'Yozuvni oʻchirish',delAsk:'Bu yozuv oʻchirilsinmi?',all:'Hammasi',none:'Aloqa yoʻq',called:'Qoʻngʻiroq qilingan: {n} / {total}',empty:'Bu filtr boʻyicha hech kim yoʻq.',
      evCome:'Uchrashuv',evCall:'Qayta qoʻngʻiroq'},
  kk:{edit:'Өзгерту',editTitle:'Байланысты өзгерту',nameL:'Аты-жөні',phoneL:'Телефон нөмірі',edited:'Өзгерістер сақталды',r_called:'Қоңырау шалдым',r_msg:'Хабар жібердім',noContact:'Байланыс жоқ',r_partner:'Серіктес',search:'Іздеу: аты, тегі немесе телефон',notFound:'Ешкім табылмады',note:'Жазба',call:'Қоңырау шалу',title:'Жазбалар',result:'Әңгіменің нәтижесі',r_come:'Келеді',r_call:'Қайта қоңырау шалу',r_think:'Ойланып жүр',r_noans:'Жауап жоқ',r_no:'Бас тартты',
      whenCome:'Қашан келеді',whenCall:'Қашан қайта қоңырау шалу',text:'Жазба',ph:'Мысалы: бейсенбі күні сағат 19:00-де жұбайымен бірге келеді',toCal:'Күнтізбеге қосу',save:'Сақтау',
      history:'Тарих',noHistory:'Әзірге жазба жоқ.',need:'Әңгіменің нәтижесін таңдаңыз немесе жазба жазыңыз.',saved:'Жазба сақталды',savedCal:'Жазба сақталды және күнтізбеге қосылды',
      first:'Қосқан кезде',del:'Жазбаны өшіру',delAsk:'Бұл жазба өшірілсін бе?',all:'Барлығы',none:'Байланыс жоқ',called:'Қоңырау шалынды: {n} / {total}',empty:'Бұл сүзгі бойынша ешкім жоқ.',
      evCome:'Кездесу',evCall:'Қайта қоңырау'},
  mn:{edit:'Засах',editTitle:'Холбоо барих хүнийг засах',nameL:'Нэр, овог',phoneL:'Утас',edited:'Өөрчлөлт хадгалагдлаа',r_called:'Залгасан',r_msg:'Мессеж илгээсэн',noContact:'Холбоо бариагүй',r_partner:'Түнш',search:'Хайх: нэр, овог эсвэл утас',notFound:'Хэн ч олдсонгүй',note:'Тэмдэглэл',call:'Залгах',title:'Тэмдэглэл',result:'Ярианы үр дүн',r_come:'Ирнэ',r_call:'Дахин залгах',r_think:'Бодож байна',r_noans:'Хариу өгөөгүй',r_no:'Татгалзсан',
      whenCome:'Хэзээ ирэх',whenCall:'Хэзээ дахин залгах',text:'Тэмдэглэл',ph:'Жишээ нь: пүрэв гарагт 19:00 цагт эхнэр/нөхөртэйгөө ирнэ',toCal:'Хуанлид нэмэх',save:'Хадгалах',
      history:'Түүх',noHistory:'Одоогоор бичлэг алга.',need:'Ярианы үр дүнг сонгох эсвэл тэмдэглэл бичнэ үү.',saved:'Тэмдэглэл хадгалагдлаа',savedCal:'Тэмдэглэл хадгалагдаж, хуанлид нэмэгдлээ',
      first:'Нэмэх үед',del:'Бичлэг устгах',delAsk:'Энэ бичлэгийг устгах уу?',all:'Бүгд',none:'Холбоо бариагүй',called:'Залгасан: {n} / {total}',empty:'Энэ шүүлтүүрээр хэн ч алга.',
      evCome:'Уулзалт',evCall:'Дахин залгах'},
  ky:{edit:'Өзгөртүү',editTitle:'Байланышты өзгөртүү',nameL:'Аты-жөнү',phoneL:'Телефон номери',edited:'Өзгөрүүлөр сакталды',r_called:'Чалдым',r_msg:'Билдирүү жөнөттүм',noContact:'Байланыш жок',r_partner:'Өнөктөш',search:'Издөө: аты, фамилиясы же телефону',notFound:'Эч ким табылган жок',note:'Эскертме',call:'Чалуу',title:'Эскертмелер',result:'Сүйлөшүүнүн жыйынтыгы',r_come:'Келет',r_call:'Кайра чалуу',r_think:'Ойлонуп жатат',r_noans:'Жооп жок',r_no:'Баш тартты',
      whenCome:'Качан келет',whenCall:'Качан кайра чалуу',text:'Эскертме',ph:'Мисалы: бейшемби күнү саат 19:00дө жубайы менен келет',toCal:'Календарга кошуу',save:'Сактоо',
      history:'Тарых',noHistory:'Азырынча жазуулар жок.',need:'Сүйлөшүүнүн жыйынтыгын тандаңыз же эскертме жазыңыз.',saved:'Эскертме сакталды',savedCal:'Эскертме сакталды жана календарга кошулду',
      first:'Кошулганда',del:'Жазууну өчүрүү',delAsk:'Бул жазуу өчүрүлсүнбү?',all:'Баары',none:'Байланыш жок',called:'Чалынды: {n} / {total}',empty:'Бул чыпка боюнча эч ким жок.',
      evCome:'Жолугушуу',evCall:'Кайра чалуу'},
};
const CLG_RESULTS=['called','msg','come','call','think','noans','partner','no'];   // called / message sent: first contact; partner: already signed up
const CLG_ICON={called:'☎️',msg:'💬',come:'🤝',call:'📞',think:'🤔',noans:'📵',partner:'⭐',no:'✖'};
const CLG_LOCALE={ru:'ru-RU',az:'az-Latn-AZ',en:'en-GB',tr:'tr-TR',uk:'uk-UA',ka:'ka-GE',uz:'uz-Latn-UZ',kk:'kk-KZ',mn:'mn-MN',ky:'ky-KG'};
const CLG_NOTE_MAX=500, CLG_LOG_MAX=30;
let clgFilter='all';
function clt(k){const t=CLG_TX[state.lang]||CLG_TX.en;return t[k]??CLG_TX.en[k];}
function clgFind(id){return state.contacts.find(c=>c.id===id&&currentOwner(c));}
function clgLog(c){return Array.isArray(c.log)?c.log:[];}
function clgResult(c){const l=clgLog(c);for(let i=l.length-1;i>=0;i--) if(l[i].r) return l[i];return null;}
function clgCalled(c){return clgLog(c).some(e=>e.r);}
function clgDate(s,withTime=true){
  const d=new Date(s); if(isNaN(d)) return String(s||'').replace('T',' ');
  const o={day:'numeric',month:'short'}; if(d.getFullYear()!==new Date().getFullYear()) o.year='numeric';
  if(withTime){o.hour='2-digit';o.minute='2-digit';}
  try{return d.toLocaleString(CLG_LOCALE[state.lang]||'en-GB',o);}catch{return d.toLocaleString('en-GB',o);}
}
function clgTel(p){return String(p||'').replace(/[^\d+]/g,'');}
function clgChip(c){
  const e=clgResult(c); if(!e) return '';
  const when=e.at&&(e.r==='come'||e.r==='call')?' · '+clgDate(e.at):'';
  return ` <span class="chip clg-chip clg-${e.r}" data-preserve>${CLG_ICON[e.r]} ${esc(clt('r_'+e.r))}${esc(when)}</span>`;
}
function clgLast(c){
  const l=clgLog(c); let text='';
  for(let i=l.length-1;i>=0&&!text;i--) text=l[i].n||'';
  if(!text) text=c.note||'';
  return text?`<div class="clg-last" data-preserve title="${esc(text)}">📝 ${esc(text.length>90?text.slice(0,90)+'…':text)}</div>`:'';
}
function clgButtons(c){
  const tel=clgTel(c.phone);
  return `<button type="button" class="btn clg-open" data-preserve onclick="clgOpen(this.closest('tr').dataset.contactId)">📝 ${esc(clt('note'))}${clgLog(c).length?` <span class="clg-count">${clgLog(c).length}</span>`:''}</button>`+
    (tel?`<a class="btn clg-tel" data-preserve href="tel:${esc(tel)}" onclick="clgAfterCall(this.closest('tr').dataset.contactId)" aria-label="${esc(clt('call')+' · '+c.name)}">📞 ${esc(clt('call'))}</a>`:'')+
    `<button type="button" class="btn clg-edit" data-preserve onclick="clgEdit(this.closest('tr').dataset.contactId)" aria-label="${esc(clt('edit')+' · '+c.name)}">✏️ ${esc(clt('edit'))}</button>`;
}
// correct a contact's name and surname or add / change the phone; notes, stars and history stay
function clgEdit(id){
  const c=clgFind(id); if(!c) return;
  showModal(clt('editTitle'),`<form id="clgEditForm" class="clg" data-preserve onsubmit="clgEditSave(event,'${esc(id)}')"><div class="formgrid">
    <label class="field"><span>${esc(clt('nameL'))} *</span><input name="name" required maxlength="120" autocomplete="off" value="${esc(c.name||'')}"></label>
    <label class="field"><span>${esc(clt('phoneL'))}</span><input name="phone" type="tel" maxlength="100" autocomplete="off" value="${esc(c.phone||'')}"></label></div>
    <button class="btn" type="submit">${esc(clt('save'))}</button></form>`);
  document.querySelector('.modalhead h2')?.setAttribute('data-preserve','');
  const f=document.querySelector('#clgEditForm input[name=name]'); if(f){ f.focus(); f.setSelectionRange(f.value.length,f.value.length); }
}
function clgEditSave(ev,id){
  ev.preventDefault();
  const c=clgFind(id), f=ev.target; if(!c) return closeModal();
  const name=f.name.value.trim().slice(0,120); if(!name){ f.name.focus(); return; }
  c.name=name; c.phone=f.phone.value.trim().slice(0,100);
  save(); closeModal(); render(); toast(clt('edited'));
}
// search by name, surname or phone (digits only compared for phones: +994 55 … finds 99455…)
let clgQuery='';
function clgQueryOk(c){
  const q=clgQuery.trim().toLowerCase(); if(!q) return true;
  const digits=q.replace(/\D/g,'');
  return String(c.name||'').toLowerCase().includes(q)||(digits.length>=3&&String(c.phone||'').replace(/\D/g,'').includes(digits));
}
function clgSearch(v){
  clgQuery=v;
  let shown=0;
  document.querySelectorAll('tr[data-contact-id]').forEach(tr=>{
    const c=state.contacts.find(x=>x.id===tr.dataset.contactId); const ok=!!c&&clgQueryOk(c)&&clgStatus(c);
    tr.hidden=!ok; if(ok) shown++;
  });
  let none=document.getElementById('clg-none');
  if(!shown&&!none){ const tb=document.querySelector('tr[data-contact-id]')?.parentNode; if(tb) tb.insertAdjacentHTML('beforeend',`<tr id="clg-none"><td colspan="3" class="clg-empty" data-preserve>${esc(clt('notFound'))}</td></tr>`); }
  else if(shown&&none) none.remove();
}
function clgMatch(c){ return clgQueryOk(c)&&clgStatus(c); }
function clgStatus(c){
  if(clgFilter==='all') return true;
  if(clgFilter==='none') return !clgCalled(c);
  const e=clgResult(c); return !!e&&e.r===clgFilter;
}
function clgBar(items){
  if(!items.length) return '';
  const count=k=>k==='all'?items.length:k==='none'?items.filter(c=>!clgCalled(c)).length:items.filter(c=>clgResult(c)?.r===k).length;
  const keys=['all','none',...CLG_RESULTS];
  if(!keys.includes(clgFilter)) clgFilter='all';
  const called=items.filter(clgCalled).length;
  return `<div class="clg-bar" data-preserve><label class="clg-search"><span aria-hidden="true">🔍</span><input type="search" value="${esc(clgQuery)}" placeholder="${esc(clt('search'))}" aria-label="${esc(clt('search'))}" oninput="clgSearch(this.value)" autocomplete="off"></label><div class="clg-progress"><b>${esc(clt('called').replace('{n}',called).replace('{total}',items.length))}</b>
    <progress value="${called}" max="${items.length}"></progress></div>
    <div class="clg-filters" role="group">${keys.map(k=>`<button type="button" class="clg-f${clgFilter===k?' on':''}${k!=='all'&&k!=='none'?' clg-'+k:''}" aria-pressed="${clgFilter===k}" onclick="clgSetFilter('${k}')">${k==='all'||k==='none'?'':CLG_ICON[k]+' '}${esc(k==='all'?clt('all'):k==='none'?clt('none'):clt('r_'+k))} <span>${count(k)}</span></button>`).join('')}</div></div>`;
}
function clgRows(items){
  const rows=items.map((c,i)=>clgMatch(c)?priorityContactRow(c,i):'').join('');
  return rows||`<tr><td colspan="3" class="clg-empty" data-preserve>${esc(clt(clgQuery.trim()?'notFound':'empty'))}</td></tr>`;
}
function clgSetFilter(k){clgFilter=k;render();}
function clgAfterCall(id){setTimeout(()=>clgOpen(id),400);}
let clgPick='';
function clgOpen(id){
  const c=clgFind(id); if(!c) return;
  clgPick='';
  const tel=clgTel(c.phone);
  const body=`<div class="clg" data-preserve>
    <div class="clg-who"><b>${esc(c.name)}</b>${tel?` · <a href="tel:${esc(tel)}">📞 ${esc(c.phone)}</a>`:''}</div>
    <form id="clgForm" onsubmit="clgSave(event,'${esc(id)}')">
      <div class="clg-label">${esc(clt('result'))}</div>
      <div class="clg-results">${CLG_RESULTS.map(r=>`<button type="button" class="clg-r clg-${r}" data-r="${r}" aria-pressed="false" onclick="clgChoose('${r}')">${CLG_ICON[r]} ${esc(clt('r_'+r))}</button>`).join('')}</div>
      <div class="clg-when" id="clgWhen" hidden>
        <label class="field"><span id="clgWhenLabel">${esc(clt('whenCome'))}</span><input name="at" type="datetime-local"></label>
      </div>
      <label class="field"><span>${esc(clt('text'))}</span><textarea name="note" rows="3" maxlength="${CLG_NOTE_MAX}" placeholder="${esc(clt('ph'))}"></textarea></label>
      <p class="clg-err" id="clgErr" role="alert" hidden></p>
      <button class="btn" type="submit">${esc(clt('save'))}</button>
    </form>
    <h3 class="clg-h">${esc(clt('history'))}</h3>
    <div id="clgHistory">${clgHistory(c)}</div>
  </div>`;
  showModal(clt('title')+': '+c.name,body);
  document.querySelector('.modalhead h2')?.setAttribute('data-preserve','');
}
function clgHistory(c){
  const l=clgLog(c).map((e,i)=>({...e,i})).reverse();
  const rows=l.map(e=>`<li class="clg-item"><div class="clg-meta"><span>${esc(clgDate(e.t))}</span>${e.r?`<span class="chip clg-chip clg-${e.r}">${CLG_ICON[e.r]} ${esc(clt('r_'+e.r))}</span>`:''}${e.at?`<span class="clg-at">📅 ${esc(clgDate(e.at))}</span>`:''}
      <button type="button" class="clg-del" onclick="clgDelete('${esc(c.id)}',${e.i})" aria-label="${esc(clt('del'))}" title="${esc(clt('del'))}">×</button></div>${e.n?`<div class="clg-text">${esc(e.n)}</div>`:''}</li>`);
  if(c.note) rows.push(`<li class="clg-item"><div class="clg-meta"><span>${esc(clt('first'))}</span></div><div class="clg-text">${esc(c.note)}</div></li>`);
  return rows.length?`<ul class="clg-list">${rows.join('')}</ul>`:`<p class="muted small">${esc(clt('noHistory'))}</p>`;
}
function clgChoose(r){
  clgPick=clgPick===r?'':r;
  document.querySelectorAll('.clg-r').forEach(b=>{const on=b.dataset.r===clgPick;b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on));});
  const when=document.getElementById('clgWhen'), dated=clgPick==='come'||clgPick==='call';
  if(when){when.hidden=!dated;document.getElementById('clgWhenLabel').textContent=clt(clgPick==='call'?'whenCall':'whenCome');}
  const err=document.getElementById('clgErr'); if(err) err.hidden=true;
}
function clgSave(ev,id){
  ev.preventDefault();
  const c=clgFind(id), f=ev.target; if(!c) return closeModal();
  const r=CLG_RESULTS.includes(clgPick)?clgPick:'', n=f.note.value.trim().slice(0,CLG_NOTE_MAX);
  const at=(r==='come'||r==='call')&&/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}$/.test(f.at.value)?f.at.value:'';
  if(!r&&!n){const err=document.getElementById('clgErr');err.textContent=clt('need');err.hidden=false;return;}
  c.log=clgLog(c).concat([{t:new Date().toISOString(),r,n,at}]).slice(-CLG_LOG_MAX);
  let toCal=false;
  if(at&&f.cal&&f.cal.checked){   // no calendar section any more: the date stays in the contact's history
    state.events=state.events.filter(e=>!(e.contactId===id&&currentOwner(e)));
    state.events.push({id:uid(),owner:owner(),title:`${CLG_ICON[r]} ${clt(r==='call'?'evCall':'evCome')}: ${c.name}`,date:at,note:n,contactId:id});
    toCal=true;
  }
  save(); closeModal(); render(); toast(clt(toCal?'savedCal':'saved'));
}
function clgDelete(id,i){
  const c=clgFind(id); if(!c||!clgLog(c)[i]) return;
  if(!confirm(clt('delAsk'))) return;
  c.log=clgLog(c).filter((_,k)=>k!==i);
  save(); render();
  const h=document.getElementById('clgHistory'); if(h) h.innerHTML=clgHistory(c);
}
if(typeof removeContact==='function'){
  const _clgRemove=removeContact;
  removeContact=function(id){
    _clgRemove(id);
    const n=state.events.length; state.events=state.events.filter(e=>e.contactId!==id);
    if(n!==state.events.length){save();render();}
  };
}
