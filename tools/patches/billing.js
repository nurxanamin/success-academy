
// ---- Subscription: monthly paid access (Visa / Mastercard), prepared but off until the admin enables it ----
const BL_TX={
  ru:{title:'Подписка',lead:'Доступ к Академии успеха по ежемесячной подписке. Оплата картой Visa или Mastercard.',free:'Сейчас доступ бесплатный',freeNote:'Платный доступ пока не включён — пользуйтесь всеми разделами без оплаты.',exempt:'Доступ без оплаты (организатор)',active:'Подписка активна',unpaid:'Подписка не оплачена',until:'Оплачено до',price:'Стоимость',month:'в месяц',pay:'Оплатить картой',payMore:'Продлить ещё на месяц',secure:'Оплата проходит на защищённой странице платёжной системы — данные карты не хранятся на сайте Академии.',history:'История оплат',none:'Оплат пока нет.',notReady:'Онлайн-оплата скоро будет подключена. Обратитесь к администратору.',off:'Платный доступ сейчас выключен.',wall:'Чтобы продолжить пользоваться Академией, оплатите подписку.',wallTitle:'Продлите подписку',error:'Не удалось перейти к оплате. Попробуйте ещё раз.',months:'мес.'},
  az:{title:'Abunəlik',lead:'Uğur Akademiyasına aylıq abunəliklə giriş. Visa və ya Mastercard kartı ilə ödəniş.',free:'Hazırda giriş pulsuzdur',freeNote:'Ödənişli giriş hələ aktiv deyil — bütün bölmələrdən ödənişsiz istifadə edin.',exempt:'Ödənişsiz giriş (təşkilatçı)',active:'Abunəlik aktivdir',unpaid:'Abunəlik ödənilməyib',until:'Ödənilib',price:'Qiymət',month:'aylıq',pay:'Kartla ödə',payMore:'Daha bir ay uzat',secure:'Ödəniş ödəniş sisteminin qorunan səhifəsində aparılır — kart məlumatları Akademiya saytında saxlanmır.',history:'Ödəniş tarixçəsi',none:'Hələ ödəniş yoxdur.',notReady:'Onlayn ödəniş tezliklə qoşulacaq. Administratora müraciət edin.',off:'Ödənişli giriş hazırda söndürülüb.',wall:'Akademiyadan istifadəyə davam etmək üçün abunəliyi ödəyin.',wallTitle:'Abunəliyi uzadın',error:'Ödənişə keçmək alınmadı. Yenidən cəhd edin.',months:'ay'},
  en:{title:'Subscription',lead:'Access to Success Academy with a monthly subscription. Pay by Visa or Mastercard.',free:'Access is free right now',freeNote:'Paid access is not switched on yet — use every section free of charge.',exempt:'Free access (organiser)',active:'Subscription active',unpaid:'Subscription not paid',until:'Paid until',price:'Price',month:'per month',pay:'Pay by card',payMore:'Extend by one more month',secure:'You pay on the payment system’s secure page — card details are never stored on the Academy site.',history:'Payment history',none:'No payments yet.',notReady:'Online payment will be connected soon. Please contact the administrator.',off:'Paid access is switched off now.',wall:'To keep using the Academy, please pay your subscription.',wallTitle:'Renew your subscription',error:'Could not open the payment. Please try again.',months:'mo.'},
  tr:{title:'Abonelik',lead:'Başarı Akademisi’ne aylık abonelikle erişim. Visa veya Mastercard ile ödeme.',free:'Şu anda erişim ücretsiz',freeNote:'Ücretli erişim henüz açılmadı — tüm bölümleri ücretsiz kullanın.',exempt:'Ücretsiz erişim (organizatör)',active:'Abonelik aktif',unpaid:'Abonelik ödenmedi',until:'Ödeme tarihi',price:'Ücret',month:'aylık',pay:'Kartla öde',payMore:'Bir ay daha uzat',secure:'Ödeme, ödeme sisteminin güvenli sayfasında yapılır — kart bilgileri Akademi sitesinde saklanmaz.',history:'Ödeme geçmişi',none:'Henüz ödeme yok.',notReady:'Online ödeme yakında bağlanacak. Lütfen yöneticiye başvurun.',off:'Ücretli erişim şu anda kapalı.',wall:'Akademi’yi kullanmaya devam etmek için aboneliğinizi ödeyin.',wallTitle:'Aboneliğinizi yenileyin',error:'Ödemeye geçilemedi. Lütfen tekrar deneyin.',months:'ay'},
  uk:{title:'Підписка',lead:'Доступ до Академії успіху за щомісячною підпискою. Оплата карткою Visa або Mastercard.',free:'Зараз доступ безкоштовний',freeNote:'Платний доступ ще не ввімкнено — користуйтеся всіма розділами без оплати.',exempt:'Доступ без оплати (організатор)',active:'Підписка активна',unpaid:'Підписку не оплачено',until:'Оплачено до',price:'Вартість',month:'на місяць',pay:'Оплатити карткою',payMore:'Продовжити ще на місяць',secure:'Оплата відбувається на захищеній сторінці платіжної системи — дані картки не зберігаються на сайті Академії.',history:'Історія оплат',none:'Оплат поки немає.',notReady:'Онлайн-оплату незабаром буде підключено. Зверніться до адміністратора.',off:'Платний доступ зараз вимкнено.',wall:'Щоб і далі користуватися Академією, оплатіть підписку.',wallTitle:'Продовжте підписку',error:'Не вдалося перейти до оплати. Спробуйте ще раз.',months:'міс.'},
  ka:{title:'გამოწერა',lead:'წარმატების აკადემიაზე წვდომა ყოველთვიური გამოწერით. გადახდა Visa ან Mastercard ბარათით.',free:'ახლა წვდომა უფასოა',freeNote:'ფასიანი წვდომა ჯერ არ არის ჩართული — ისარგებლეთ ყველა განყოფილებით უფასოდ.',exempt:'უფასო წვდომა (ორგანიზატორი)',active:'გამოწერა აქტიურია',unpaid:'გამოწერა არ არის გადახდილი',until:'გადახდილია',price:'ფასი',month:'თვეში',pay:'ბარათით გადახდა',payMore:'კიდევ ერთი თვით გაგრძელება',secure:'გადახდა ხდება გადახდის სისტემის დაცულ გვერდზე — ბარათის მონაცემები აკადემიის საიტზე არ ინახება.',history:'გადახდების ისტორია',none:'გადახდები ჯერ არ არის.',notReady:'ონლაინ გადახდა მალე დაემატება. მიმართეთ ადმინისტრატორს.',off:'ფასიანი წვდომა ახლა გამორთულია.',wall:'აკადემიით სარგებლობის გასაგრძელებლად გადაიხადეთ გამოწერა.',wallTitle:'გააგრძელეთ გამოწერა',error:'გადახდაზე გადასვლა ვერ მოხერხდა. სცადეთ ხელახლა.',months:'თვე'},
  uz:{title:'Obuna',lead:'Muvaffaqiyat akademiyasiga oylik obuna orqali kirish. Visa yoki Mastercard kartasi bilan to‘lov.',free:'Hozir kirish bepul',freeNote:'Pullik kirish hali yoqilmagan — barcha bo‘limlardan bepul foydalaning.',exempt:'To‘lovsiz kirish (tashkilotchi)',active:'Obuna faol',unpaid:'Obuna to‘lanmagan',until:'To‘langan muddat',price:'Narxi',month:'oyiga',pay:'Karta bilan to‘lash',payMore:'Yana bir oyga uzaytirish',secure:'To‘lov to‘lov tizimining himoyalangan sahifasida amalga oshiriladi — karta ma’lumotlari Akademiya saytida saqlanmaydi.',history:'To‘lovlar tarixi',none:'Hozircha to‘lovlar yo‘q.',notReady:'Onlayn to‘lov tez orada ulanadi. Administratorga murojaat qiling.',off:'Pullik kirish hozir o‘chirilgan.',wall:'Akademiyadan foydalanishni davom ettirish uchun obunani to‘lang.',wallTitle:'Obunani uzaytiring',error:'To‘lovga o‘tib bo‘lmadi. Yana urinib ko‘ring.',months:'oy'},
  kk:{title:'Жазылым',lead:'Табыс академиясына ай сайынғы жазылым арқылы кіру. Visa немесе Mastercard картасымен төлем.',free:'Қазір кіру тегін',freeNote:'Ақылы кіру әлі қосылмаған — барлық бөлімдерді тегін пайдаланыңыз.',exempt:'Төлемсіз кіру (ұйымдастырушы)',active:'Жазылым белсенді',unpaid:'Жазылым төленбеген',until:'Төленген мерзім',price:'Құны',month:'айына',pay:'Картамен төлеу',payMore:'Тағы бір айға ұзарту',secure:'Төлем төлем жүйесінің қорғалған бетінде жүргізіледі — карта деректері Академия сайтында сақталмайды.',history:'Төлемдер тарихы',none:'Әзірге төлемдер жоқ.',notReady:'Онлайн төлем жақында қосылады. Әкімшіге хабарласыңыз.',off:'Ақылы кіру қазір өшірулі.',wall:'Академияны пайдалануды жалғастыру үшін жазылымды төлеңіз.',wallTitle:'Жазылымды ұзартыңыз',error:'Төлемге өту мүмкін болмады. Қайталап көріңіз.',months:'ай'},
  mn:{title:'Захиалга',lead:'Амжилтын академид сар бүрийн захиалгаар нэвтрэх. Visa эсвэл Mastercard картаар төлнө.',free:'Одоо нэвтрэх үнэгүй',freeNote:'Төлбөртэй нэвтрэлт хараахан идэвхжээгүй — бүх хэсгийг үнэгүй ашиглаарай.',exempt:'Төлбөргүй нэвтрэлт (зохион байгуулагч)',active:'Захиалга идэвхтэй',unpaid:'Захиалга төлөгдөөгүй',until:'Төлсөн хугацаа',price:'Үнэ',month:'сард',pay:'Картаар төлөх',payMore:'Дахин нэг сараар сунгах',secure:'Төлбөрийг төлбөрийн системийн хамгаалалттай хуудсанд хийнэ — картын мэдээлэл Академийн сайтад хадгалагдахгүй.',history:'Төлбөрийн түүх',none:'Одоогоор төлбөр алга.',notReady:'Онлайн төлбөр удахгүй холбогдоно. Админд хандана уу.',off:'Төлбөртэй нэвтрэлт одоо унтраалттай.',wall:'Академийг үргэлжлүүлэн ашиглахын тулд захиалгаа төлнө үү.',wallTitle:'Захиалгаа сунгана уу',error:'Төлбөр рүү шилжиж чадсангүй. Дахин оролдоно уу.',months:'сар'},
  ky:{title:'Жазылуу',lead:'Ийгилик академиясына айлык жазылуу аркылуу кирүү. Visa же Mastercard картасы менен төлөм.',free:'Азыр кирүү акысыз',freeNote:'Акы төлөнүүчү кирүү азырынча күйгүзүлгөн жок — бардык бөлүмдөрдү акысыз колдонуңуз.',exempt:'Төлөмсүз кирүү (уюштуруучу)',active:'Жазылуу активдүү',unpaid:'Жазылуу төлөнгөн жок',until:'Төлөнгөн мөөнөт',price:'Баасы',month:'айына',pay:'Карта менен төлөө',payMore:'Дагы бир айга узартуу',secure:'Төлөм төлөм системасынын корголгон барагында жүргүзүлөт — картанын маалыматтары Академиянын сайтында сакталбайт.',history:'Төлөмдөр тарыхы',none:'Азырынча төлөмдөр жок.',notReady:'Онлайн төлөм жакында туташтырылат. Администраторго кайрылыңыз.',off:'Акы төлөнүүчү кирүү азыр өчүрүлгөн.',wall:'Академияны колдонууну улантуу үчүн жазылууну төлөңүз.',wallTitle:'Жазылууну узартыңыз',error:'Төлөмгө өтүү мүмкүн болгон жок. Дагы аракет кылыңыз.',months:'ай'},
};
const blt=k=>(BL_TX[state.lang]||BL_TX.en)[k]??BL_TX.en[k];
let blState=null, blBusy=false;
function blDate(iso){
  const d=new Date(iso); if(isNaN(d)) return '';
  if(typeof HAND_DATE!=='undefined'&&state.lang in HAND_DATE&&typeof handDate==='function') return handDate(d,false,state.lang);
  const num=()=>String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+d.getFullYear();
  try{const s=new Intl.DateTimeFormat(state.lang,{day:'numeric',month:'long',year:'numeric'}).format(d);return /\bM\d/.test(s)?num():s;}catch{return num();}
}
const BL_CARDS=`<span class="bl-cards" aria-label="Visa, Mastercard"><span class="bl-visa">VISA</span><span class="bl-mc" aria-hidden="true"><i></i><i></i></span><span class="bl-mc-t">Mastercard</span></span>`;
function blPayButton(label){
  return `<button class="btn bl-pay" type="button" data-bl-pay>${esc(label)}</button>`;
}
function renderBilling(){
  return `<h1>${esc(blt('title'))}</h1>`+blBody();
}
// The subscription block (shown inside the Profile page).
function blBody(){
  const head=`<p class="muted">${esc(blt('lead'))}</p>`;
  if(!online) return head+`<div class="empty">${esc(blt('notReady'))}</div>`;
  if(!blState){blLoad();return head+`<div class="empty">…</div>`;}
  const s=blState, priceTxt=`${s.price} ${s.currency}`;
  const badge={free:['bl-free',blt(s.exempt?'exempt':'free')],active:['bl-ok',blt('active')],unpaid:['bl-bad',blt('unpaid')]}[s.state];
  const body=s.state==='free'
    ? `<p class="muted">${esc(s.exempt?blt('exempt'):blt('freeNote'))}</p>`
    : `${s.paidUntil?`<p><b>${esc(blt('until'))}:</b> ${esc(blDate(s.paidUntil))}</p>`:''}
       ${s.providerReady?blPayButton(s.state==='active'?blt('payMore'):blt('pay')):`<p class="bl-note">${esc(blt('notReady'))}</p>`}`;
  const hist=(s.payments||[]).length?`<table class="bl-hist"><tbody>${s.payments.map(p=>`<tr><td>${esc(blDate(p.paidAt||p.createdAt))}</td><td>${esc(p.months)} ${esc(blt('months'))}</td><td>${p.amount==='0'||p.amount==='0.00'?'—':esc(p.amount+' '+p.currency)}</td></tr>`).join('')}</tbody></table>`:`<p class="muted">${esc(blt('none'))}</p>`;
  return head+`<div class="bl-grid">
    <section class="card bl-plan"><div class="bl-row"><span class="bl-badge ${badge[0]}">${esc(badge[1])}</span>${BL_CARDS}</div>
      ${s.enabled&&!s.exempt?`<div class="bl-price"><b>${esc(priceTxt)}</b> <span>${esc(blt('month'))}</span></div>`:''}
      ${body}<p class="small muted">${esc(blt('secure'))}</p></section>
    <section class="card"><h2>${esc(blt('history'))}</h2>${hist}</section></div>`;
}
async function blLoad(){
  if(!online||blBusy||!activeMember()) return;
  blBusy=true;
  try{
    blState=await callApi('billing',undefined,deviceKey(activeMember()));
    if(['billing','profile'].includes(state.active)&&typeof render==='function') render();
    blWall();
  }catch{}finally{blBusy=false;}
}
async function blPay(btn){
  if(btn) btn.disabled=true;
  try{
    const r=await apiRaw('billing/checkout',{});
    if(r&&r.redirect){location.href=new URL(r.redirect,location.href).href;return;}
  }catch(e){
    const msg=e&&e.message==='billingNotReady'?blt('notReady'):e&&e.message==='billingOff'?blt('off'):blt('error');
    if(typeof siteDialog==='function') siteDialog({text:msg}); else alert(msg);
  }
  if(btn) btn.disabled=false;
}
// The payment screen when paid access is on and the member's month has ended (the admin is never blocked).
function blWall(){
  const s=blState, old=document.querySelector('.bl-wall');
  if(!s||!s.needsPayment||web.admin){ if(old) old.remove(); return; }
  if(old) return;
  const back=document.createElement('div');
  back.className='backdrop bl-wall';
  back.innerHTML=`<div class="modal bl-modal" role="dialog" aria-modal="true" aria-labelledby="bl-w-title">
    <div class="modalbody"><h2 id="bl-w-title">${esc(blt('wallTitle'))}</h2><p>${esc(blt('wall'))}</p>
    <div class="bl-price"><b>${esc(s.price+' '+s.currency)}</b> <span>${esc(blt('month'))}</span></div>${BL_CARDS}
    ${s.providerReady?blPayButton(blt('pay')):`<p class="bl-note">${esc(blt('notReady'))}</p>`}
    <p class="small muted">${esc(blt('secure'))}</p></div></div>`;
  document.body.append(back);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-bl-pay]');if(b){e.preventDefault();blPay(b);}});
setTimeout(()=>{try{
  if(!online) return;
  blLoad(); setInterval(blLoad,5*60000);
  if(location.hash==='#billing'&&typeof setPage==='function'){history.replaceState(null,'',location.pathname+location.search);setPage('profile');}
}catch{}},1000);
Object.assign(T.ru,{billing:'Подписка'});Object.assign(T.az,{billing:'Abunəlik'});Object.assign(T.en,{billing:'Subscription'});Object.assign(T.tr,{billing:'Abonelik'});
