
// ---- Birthday: date of birth and country at registration; a greeting card on the birthday ----
// The card language follows the country (server/birthday.py COUNTRY_LANG); it stays until closed with ×.
const BD_COUNTRIES = ['AZ','TR','UA','GE','UZ','KZ','MN','KG','RU','BY','AM','MD','TJ','TM',
  'DE','PL','CZ','LT','LV','EE','FI','SE','NO','DK','NL','BE','FR','IT','ES','PT','GB','IE','AT','CH','GR','CY','BG','RO','HU','SK','SI','HR','RS',
  'IL','AE','SA','QA','KW','IR','IQ','CN','KR','JP','IN','PK','AF','US','CA','AU','NZ','BR','AR','MX','EG'];
const BD_LOCALE={ru:'ru',az:'az',en:'en',tr:'tr',uk:'uk',ka:'ka',uz:'uz',kk:'kk',mn:'mn',ky:'ky'};
// nearest language the browser has country names for (az -> tr, uz -> tr; never the computer's own language)
const BD_REGION_FALLBACK={az:['az','tr','en'],uz:['uz','tr','en'],kk:['kk','ru','en'],ky:['ky','ru','en'],mn:['mn','en'],ka:['ka','en'],uk:['uk','en']};
let bdRegionCache={};
function bdRegionLocale(lang){
  if(bdRegionCache[lang]) return bdRegionCache[lang];
  let pick='en';
  try{ for(const l of (BD_REGION_FALLBACK[lang]||[lang,'en'])){ if(Intl.DisplayNames.supportedLocalesOf([l]).length){ pick=l; break; } } }catch{}
  return bdRegionCache[lang]=pick;
}
// own names where browsers have no (or wrong) country names for the language
const BD_COUNTRY_NAMES={"az": {"AZ": "Azərbaycan", "TR": "Türkiyə", "UA": "Ukrayna", "GE": "Gürcüstan", "UZ": "Özbəkistan", "KZ": "Qazaxıstan", "MN": "Monqolustan", "KG": "Qırğızıstan", "RU": "Rusiya", "BY": "Belarus", "AM": "Ermənistan", "MD": "Moldova", "TJ": "Tacikistan", "TM": "Türkmənistan", "DE": "Almaniya", "PL": "Polşa", "CZ": "Çexiya", "LT": "Litva", "LV": "Latviya", "EE": "Estoniya", "FI": "Finlandiya", "SE": "İsveç", "NO": "Norveç", "DK": "Danimarka", "NL": "Niderland", "BE": "Belçika", "FR": "Fransa", "IT": "İtaliya", "ES": "İspaniya", "PT": "Portuqaliya", "GB": "Böyük Britaniya", "IE": "İrlandiya", "AT": "Avstriya", "CH": "İsveçrə", "GR": "Yunanıstan", "CY": "Kipr", "BG": "Bolqarıstan", "RO": "Rumıniya", "HU": "Macarıstan", "SK": "Slovakiya", "SI": "Sloveniya", "HR": "Xorvatiya", "RS": "Serbiya", "IL": "İsrail", "AE": "BƏƏ", "SA": "Səudiyyə Ərəbistanı", "QA": "Qətər", "KW": "Küveyt", "IR": "İran", "IQ": "İraq", "CN": "Çin", "KR": "Cənubi Koreya", "JP": "Yaponiya", "IN": "Hindistan", "PK": "Pakistan", "AF": "Əfqanıstan", "US": "ABŞ", "CA": "Kanada", "AU": "Avstraliya", "NZ": "Yeni Zelandiya", "BR": "Braziliya", "AR": "Argentina", "MX": "Meksika", "EG": "Misir"}, "uz": {"AZ": "Ozarbayjon", "TR": "Turkiya", "UA": "Ukraina", "GE": "Gruziya", "UZ": "Oʻzbekiston", "KZ": "Qozogʻiston", "MN": "Moʻgʻuliston", "KG": "Qirgʻiziston", "RU": "Rossiya", "BY": "Belarus", "AM": "Armaniston", "MD": "Moldova", "TJ": "Tojikiston", "TM": "Turkmaniston", "DE": "Germaniya", "PL": "Polsha", "CZ": "Chexiya", "LT": "Litva", "LV": "Latviya", "EE": "Estoniya", "FI": "Finlandiya", "SE": "Shvetsiya", "NO": "Norvegiya", "DK": "Daniya", "NL": "Niderlandiya", "BE": "Belgiya", "FR": "Fransiya", "IT": "Italiya", "ES": "Ispaniya", "PT": "Portugaliya", "GB": "Buyuk Britaniya", "IE": "Irlandiya", "AT": "Avstriya", "CH": "Shveytsariya", "GR": "Gretsiya", "CY": "Kipr", "BG": "Bolgariya", "RO": "Ruminiya", "HU": "Vengriya", "SK": "Slovakiya", "SI": "Sloveniya", "HR": "Xorvatiya", "RS": "Serbiya", "IL": "Isroil", "AE": "BAA", "SA": "Saudiya Arabistoni", "QA": "Qatar", "KW": "Quvayt", "IR": "Eron", "IQ": "Iroq", "CN": "Xitoy", "KR": "Janubiy Koreya", "JP": "Yaponiya", "IN": "Hindiston", "PK": "Pokiston", "AF": "Afgʻoniston", "US": "AQSH", "CA": "Kanada", "AU": "Avstraliya", "NZ": "Yangi Zelandiya", "BR": "Braziliya", "AR": "Argentina", "MX": "Meksika", "EG": "Misr"}, "ka": {"AZ": "აზერბაიჯანი", "TR": "თურქეთი", "UA": "უკრაინა", "GE": "საქართველო", "UZ": "უზბეკეთი", "KZ": "ყაზახეთი", "MN": "მონღოლეთი", "KG": "ყირგიზეთი", "RU": "რუსეთი", "BY": "ბელარუსი", "AM": "სომხეთი", "MD": "მოლდოვა", "TJ": "ტაჯიკეთი", "TM": "თურქმენეთი", "DE": "გერმანია", "PL": "პოლონეთი", "CZ": "ჩეხეთი", "LT": "ლიტვა", "LV": "ლატვია", "EE": "ესტონეთი", "FI": "ფინეთი", "SE": "შვედეთი", "NO": "ნორვეგია", "DK": "დანია", "NL": "ნიდერლანდები", "BE": "ბელგია", "FR": "საფრანგეთი", "IT": "იტალია", "ES": "ესპანეთი", "PT": "პორტუგალია", "GB": "გაერთიანებული სამეფო", "IE": "ირლანდია", "AT": "ავსტრია", "CH": "შვეიცარია", "GR": "საბერძნეთი", "CY": "კვიპროსი", "BG": "ბულგარეთი", "RO": "რუმინეთი", "HU": "უნგრეთი", "SK": "სლოვაკეთი", "SI": "სლოვენია", "HR": "ხორვატია", "RS": "სერბეთი", "IL": "ისრაელი", "AE": "არაბთა გაერთიანებული საამიროები", "SA": "საუდის არაბეთი", "QA": "კატარი", "KW": "ქუვეითი", "IR": "ირანი", "IQ": "ერაყი", "CN": "ჩინეთი", "KR": "სამხრეთ კორეა", "JP": "იაპონია", "IN": "ინდოეთი", "PK": "პაკისტანი", "AF": "ავღანეთი", "US": "აშშ", "CA": "კანადა", "AU": "ავსტრალია", "NZ": "ახალი ზელანდია", "BR": "ბრაზილია", "AR": "არგენტინა", "MX": "მექსიკა", "EG": "ეგვიპტე"}, "kk": {"AZ": "Әзірбайжан", "TR": "Түркия", "UA": "Украина", "GE": "Грузия", "UZ": "Өзбекстан", "KZ": "Қазақстан", "MN": "Моңғолия", "KG": "Қырғызстан", "RU": "Ресей", "BY": "Беларусь", "AM": "Армения", "MD": "Молдова", "TJ": "Тәжікстан", "TM": "Түрікменстан", "DE": "Германия", "PL": "Польша", "CZ": "Чехия", "LT": "Литва", "LV": "Латвия", "EE": "Эстония", "FI": "Финляндия", "SE": "Швеция", "NO": "Норвегия", "DK": "Дания", "NL": "Нидерланд", "BE": "Бельгия", "FR": "Франция", "IT": "Италия", "ES": "Испания", "PT": "Португалия", "GB": "Ұлыбритания", "IE": "Ирландия", "AT": "Австрия", "CH": "Швейцария", "GR": "Грекия", "CY": "Кипр", "BG": "Болгария", "RO": "Румыния", "HU": "Венгрия", "SK": "Словакия", "SI": "Словения", "HR": "Хорватия", "RS": "Сербия", "IL": "Израиль", "AE": "БАӘ", "SA": "Сауд Арабиясы", "QA": "Катар", "KW": "Кувейт", "IR": "Иран", "IQ": "Ирак", "CN": "Қытай", "KR": "Корея Республикасы", "JP": "Жапония", "IN": "Үндістан", "PK": "Пәкістан", "AF": "Ауғанстан", "US": "АҚШ", "CA": "Канада", "AU": "Австралия", "NZ": "Жаңа Зеландия", "BR": "Бразилия", "AR": "Аргентина", "MX": "Мексика", "EG": "Мысыр"}, "ky": {"AZ": "Азербайжан", "TR": "Түркия", "UA": "Украина", "GE": "Грузия", "UZ": "Өзбекстан", "KZ": "Казакстан", "MN": "Монголия", "KG": "Кыргызстан", "RU": "Россия", "BY": "Беларусь", "AM": "Армения", "MD": "Молдова", "TJ": "Тажикстан", "TM": "Түркмөнстан", "DE": "Германия", "PL": "Польша", "CZ": "Чехия", "LT": "Литва", "LV": "Латвия", "EE": "Эстония", "FI": "Финляндия", "SE": "Швеция", "NO": "Норвегия", "DK": "Дания", "NL": "Нидерланд", "BE": "Бельгия", "FR": "Франция", "IT": "Италия", "ES": "Испания", "PT": "Португалия", "GB": "Улуу Британия", "IE": "Ирландия", "AT": "Австрия", "CH": "Швейцария", "GR": "Греция", "CY": "Кипр", "BG": "Болгария", "RO": "Румыния", "HU": "Венгрия", "SK": "Словакия", "SI": "Словения", "HR": "Хорватия", "RS": "Сербия", "IL": "Израиль", "AE": "БАЭ", "SA": "Сауд Арабиясы", "QA": "Катар", "KW": "Кувейт", "IR": "Иран", "IQ": "Ирак", "CN": "Кытай", "KR": "Корея Республикасы", "JP": "Япония", "IN": "Индия", "PK": "Пакистан", "AF": "Афганистан", "US": "АКШ", "CA": "Канада", "AU": "Австралия", "NZ": "Жаңы Зеландия", "BR": "Бразилия", "AR": "Аргентина", "MX": "Мексика", "EG": "Египет"}, "mn": {"AZ": "Азербайжан", "TR": "Турк", "UA": "Украин", "GE": "Гүрж", "UZ": "Узбекистан", "KZ": "Казахстан", "MN": "Монгол", "KG": "Киргиз", "RU": "Орос", "BY": "Беларусь", "AM": "Армени", "MD": "Молдав", "TJ": "Тажикистан", "TM": "Туркменистан", "DE": "Герман", "PL": "Польш", "CZ": "Чех", "LT": "Литва", "LV": "Латви", "EE": "Эстони", "FI": "Финланд", "SE": "Швед", "NO": "Норвеги", "DK": "Дани", "NL": "Нидерланд", "BE": "Бельги", "FR": "Франц", "IT": "Итали", "ES": "Испани", "PT": "Португал", "GB": "Их Британи", "IE": "Ирланд", "AT": "Австри", "CH": "Швейцари", "GR": "Грек", "CY": "Кипр", "BG": "Болгар", "RO": "Румын", "HU": "Унгар", "SK": "Словак", "SI": "Словени", "HR": "Хорват", "RS": "Серби", "IL": "Израиль", "AE": "Арабын Нэгдсэн Эмират", "SA": "Саудын Араб", "QA": "Катар", "KW": "Кувейт", "IR": "Иран", "IQ": "Ирак", "CN": "Хятад", "KR": "Өмнөд Солонгос", "JP": "Япон", "IN": "Энэтхэг", "PK": "Пакистан", "AF": "Афганистан", "US": "АНУ", "CA": "Канад", "AU": "Австрали", "NZ": "Шинэ Зеланд", "BR": "Бразил", "AR": "Аргентин", "MX": "Мексик", "EG": "Египет"}};
function bdCountryName(code){
  const own=BD_COUNTRY_NAMES[state.lang]; if(own&&own[code]) return own[code];
  try{const n=new Intl.DisplayNames([bdRegionLocale(state.lang)],{type:'region',fallback:'code'}).of(code);if(n&&n!==code)return n;}catch{}
  return code;
}
function bdMonthName(m){
  const AZM=['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'];
  if(state.lang==='az') return AZM[m-1];
  const own=typeof HAND_DATE!=='undefined'&&HAND_DATE[state.lang];
  if(state.lang==='mn') return `${m}-р сар`;
  try{
    if(!own){const s=new Intl.DateTimeFormat(BD_LOCALE[state.lang]||'en',{month:'long'}).format(new Date(2000,m-1,15));if(s&&!/^\d/.test(s)&&!/^M\d/.test(s))return s;}
  }catch{}
  return own?own[m-1]:String(m);
}
function birthFields(){
  const v=web.draft?.values||{}, year=new Date().getFullYear(), sel=(a,b)=>String(a)===String(b)?'selected':'';
  const days=Array.from({length:31},(_,i)=>`<option value="${i+1}" ${sel(i+1,v.birthDay)}>${i+1}</option>`).join('');
  const months=Array.from({length:12},(_,i)=>`<option value="${i+1}" ${sel(i+1,v.birthMonth)}>${esc(bdMonthName(i+1))}</option>`).join('');
  const years=Array.from({length:101},(_,i)=>year-5-i).map(y=>`<option value="${y}" ${sel(y,v.birthYear)}>${y}</option>`).join('');
  const top=BD_COUNTRIES.slice(0,14), rest=BD_COUNTRIES.slice(14).map(c=>[c,bdCountryName(c)]).sort((a,b)=>a[1].localeCompare(b[1]));
  const opt=([c,n])=>`<option value="${c}" ${sel(c,v.country)}>${esc(n)}</option>`;
  return `<div class="bd-row"><div class="field bd-date"><span id="bd-label">${esc(ui('birthDate'))} *</span>
    <div class="bd-selects" role="group" aria-labelledby="bd-label">
      <select name="birthDay" required aria-label="${esc(ui('bdDay'))}"><option value="">${esc(ui('bdDay'))}</option>${days}</select>
      <select name="birthMonth" required aria-label="${esc(ui('bdMonth'))}"><option value="">${esc(ui('bdMonth'))}</option>${months}</select>
      <select name="birthYear" required aria-label="${esc(ui('bdYear'))}"><option value="">${esc(ui('bdYear'))}</option>${years}</select></div></div>
    <label class="field bd-country"><span>${esc(ui('country'))} *</span><select name="country" required><option value="">${esc(ui('countryPick'))}</option>
      ${top.map(c=>[c,bdCountryName(c)]).map(opt).join('')}<option disabled>──────────</option>${rest.map(opt).join('')}</select></label>
    <label class="field bd-city"><span>${esc(ui('city'))}</span><input name="city" type="text" maxlength="100" autocomplete="address-level2" value="${esc(v.city||'')}"></label></div>`;
}
// Joins the three selects into birthDate (YYYY-MM-DD); false when the date does not exist (31 February).
function birthValues(values,form,err){
  if(!values.whatsapp?.trim()&&!values.telegram?.trim()){err.textContent=ui('messengerRequired');form.elements.whatsapp?.focus();return false;}
  const d=+values.birthDay, m=+values.birthMonth, y=+values.birthYear;
  const dt=new Date(y,m-1,d);
  if(!d||!m||!y||dt.getFullYear()!==y||dt.getMonth()!==m-1||dt.getDate()!==d){err.textContent=ui('birthInvalid');form.elements.birthDay?.focus();return false;}
  if(!values.country){err.textContent=ui('countryPick');form.elements.country?.focus();return false;}
  values.birthDate=`${y}-${String(m).padStart(2,'0')}-${String(d).padStart(2,'0')}`;
  return true;
}
const BD_TX={
  ru:['С днём рождения','Желаем здоровья, счастья, успехов и новых побед!','Закрыть'],
  az:['Ad günün mübarək','Sağlamlıq, xoşbəxtlik, uğur və yeni qələbələr arzulayırıq!','Bağla'],
  en:['Happy birthday','Wishing you health, happiness, success and new victories!','Close'],
  tr:['Doğum günün kutlu olsun','Sağlık, mutluluk, başarı ve yeni zaferler dileriz!','Kapat'],
  uk:['З днем народження','Бажаємо здоров’я, щастя, успіхів і нових перемог!','Закрити'],
  ka:['გილოცავთ დაბადების დღეს','გისურვებთ ჯანმრთელობას, ბედნიერებას, წარმატებას და ახალ გამარჯვებებს!','დახურვა'],
  uz:['Tug‘ilgan kuningiz bilan','Sizga sihat-salomatlik, baxt, muvaffaqiyat va yangi g‘alabalar tilaymiz!','Yopish'],
  kk:['Туған күніңізбен','Сізге денсаулық, бақыт, табыс және жаңа жеңістер тілейміз!','Жабу'],
  mn:['Төрсөн өдрийн мэнд хүргэе','Танд эрүүл энх, аз жаргал, амжилт, шинэ ялалт хүсье!','Хаах'],
  ky:['Туулган күнүңүз менен','Сизге ден соолук, бакыт, ийгилик жана жаңы жеңиштерди каалайбыз!','Жабуу'],
};
let bdBusy=false;
async function bdLoad(){
  if(!online||bdBusy||document.querySelector('.bd-pop,.bd-partner-pop')||!activeMember()) return;
  bdBusy=true;
  try{
    const t=new Date(), today=`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,'0')}-${String(t.getDate()).padStart(2,'0')}`;
    const d=await callApi('birthday?today='+today,undefined,deviceKey(activeMember()));
    if(d&&d.siteLang) bdApplyLang(d.siteLang);
    if(d&&d.show) bdPopup(d);
    if(d&&d.partners?.length) bdPartnerPopup(d.partners);
  }catch{}finally{bdBusy=false;}
}
function bdPopup(d){
  if(document.querySelector('.bd-pop')) return;
  const tx=BD_TX[d.lang]||BD_TX.en, back=document.createElement('div');
  back.className='backdrop bd-pop';
  back.innerHTML=`<div class="modal bd-modal${d.image?' bd-has-pic':''}" role="dialog" aria-modal="true" aria-label="${esc(tx[0])}">
    <button class="close bd-close" type="button" data-bd-close aria-label="${esc(tx[2])}">×</button>
    ${d.image?`<img class="bd-pic" src="${esc(d.image)}" alt="${esc(tx[0])}">`
      :`<div class="bd-card"><div class="bd-emoji" aria-hidden="true">🎂</div><h2>${esc(tx[0])}${d.firstName?', '+esc(d.firstName):''}!</h2><p>${esc(tx[1])}</p></div>`}</div>`;
  const done=()=>{
    back.remove();document.removeEventListener('keydown',key,true);
    callApi('birthday-seen',{day:d.day},deviceKey(activeMember())).catch(()=>{});
  };
  const key=e=>{if(e.key==='Escape'){e.preventDefault();done();}};
  back.addEventListener('click',e=>{if(e.target.closest('[data-bd-close]'))done();});
  document.addEventListener('keydown',key,true);
  document.body.append(back);
  back.querySelector('[data-bd-close]').focus();
}
setTimeout(()=>{try{if(online){bdLoad();setInterval(bdLoad,10*60000);}}catch{}},900);

// The site speaks the language of the member's country (a country without its own language: English).
const BD_COUNTRY_LANG={AZ:'az',TR:'tr',UA:'uk',GE:'ka',UZ:'uz',KZ:'kk',MN:'mn',KG:'ky',RU:'ru',BY:'ru',AM:'ru',MD:'ru',TJ:'ru',TM:'ru'};
function bdCountryLang(country){ return BD_COUNTRY_LANG[String(country||'').toUpperCase()]||'en'; }
// Once per visit (a manual switch afterwards is kept until the next visit).
function bdApplyLang(lang,force){
  if(!lang) return;
  let done=false; try{done=sessionStorage.getItem('academy-lang-auto')===lang;}catch{}
  if(done&&!force) return;
  try{sessionStorage.setItem('academy-lang-auto',lang);}catch{}
  if(uiLanguages.includes(lang)&&state.lang!==lang&&typeof setLanguage==='function') setLanguage(lang);
}
// The sponsor's reminder: today is the birthday of a partner registered through the sponsor's link.
const BD_PX={
  ru:['Сегодня день рождения вашего партнёра','День рождения вашего партнёра был','Поздравьте его!','Телефон','Дата рождения','Страна','Город','Закрыть'],
  az:['Bu gün partnyorunuzun ad günüdür','Partnyorunuzun ad günü olub:','Onu təbrik edin!','Telefon','Doğum tarixi','Ölkə','Şəhər','Bağla'],
  en:['Today is your partner’s birthday','Your partner’s birthday was on','Send your congratulations!','Phone','Date of birth','Country','City','Close'],
  tr:['Bugün partnerinizin doğum günü','Partnerinizin doğum günüydü:','Onu tebrik edin!','Telefon','Doğum tarihi','Ülke','Şehir','Kapat'],
  uk:['Сьогодні день народження вашого партнера','День народження вашого партнера був','Привітайте його!','Телефон','Дата народження','Країна','Місто','Закрити'],
  ka:['დღეს თქვენი პარტნიორის დაბადების დღეა','თქვენი პარტნიორის დაბადების დღე იყო','მიულოცეთ!','ტელეფონი','დაბადების თარიღი','ქვეყანა','ქალაქი','დახურვა'],
  uz:['Bugun hamkoringizning tug‘ilgan kuni','Hamkoringizning tug‘ilgan kuni edi:','Uni tabriklang!','Telefon','Tug‘ilgan sana','Mamlakat','Shahar','Yopish'],
  kk:['Бүгін серіктесіңіздің туған күні','Серіктесіңіздің туған күні болды:','Оны құттықтаңыз!','Телефон','Туған күні','Ел','Қала','Жабу'],
  mn:['Өнөөдөр таны түншийн төрсөн өдөр','Таны түншийн төрсөн өдөр байсан:','Түүнд баяр хүргээрэй!','Утас','Төрсөн огноо','Улс','Хот','Хаах'],
  ky:['Бүгүн өнөктөшүңүздүн туулган күнү','Өнөктөшүңүздүн туулган күнү болгон:','Аны куттуктаңыз!','Телефон','Туулган күнү','Өлкө','Шаар','Жабуу'],
};
function bdDate(iso){
  const [y,m,d]=String(iso).split('-').map(Number); if(!y) return '';
  const dt=new Date(y,m-1,d);
  if(typeof HAND_DATE!=='undefined'&&state.lang in HAND_DATE&&typeof handDate==='function') return handDate(dt,false,state.lang);
  try{return new Intl.DateTimeFormat(BD_LOCALE[state.lang]||'en',{day:'numeric',month:'long',year:'numeric'}).format(dt);}catch{return iso;}
}
function bdPartnerPopup(list){
  if(!list.length||document.querySelector('.bd-partner-pop')) return;
  const tx=BD_PX[state.lang]||BD_PX.en, back=document.createElement('div');
  const link=(v,href)=>v?`<a href="${esc(href)}" target="_blank" rel="noopener">${esc(v)}</a>`:'';
  const tg=v=>v.startsWith('http')?v:'https://t.me/'+v.replace(/^@/,'');
  const soc=v=>v.startsWith('http')?v:'';
  const rows=p=>[[tx[3],p.phone&&link(p.phone,'tel:'+p.phone.replace(/[^+\d]/g,''))],['WhatsApp',p.whatsapp&&link(p.whatsapp,'https://wa.me/'+p.whatsapp.replace(/\D/g,''))],
    ['Telegram',p.telegram&&link(p.telegram,tg(p.telegram))],['E-mail',p.email&&link(p.email,'mailto:'+p.email)],
    ['Instagram',p.instagram&&(soc(p.instagram)?link(p.instagram,p.instagram):esc(p.instagram))],['TikTok',p.tiktok&&(soc(p.tiktok)?link(p.tiktok,p.tiktok):esc(p.tiktok))],
    ['Facebook',p.facebook&&(soc(p.facebook)?link(p.facebook,p.facebook):esc(p.facebook))],
    [tx[4],esc(bdDate(p.birthDate))],[tx[5],p.country&&esc(bdCountryName(p.country))],[tx[6],esc(p.city||'')]]
    .filter(r=>r[1]).map(r=>`<dt>${esc(r[0])}</dt><dd>${r[1]}</dd>`).join('');
  back.className='backdrop bd-partner-pop';
  back.innerHTML=`<div class="modal bd-pmodal" role="dialog" aria-modal="true" aria-labelledby="bd-p-title">
    <div class="modalhead"><div class="nt-kicker" id="bd-p-title">🎉 ${esc(list.some(p=>p.today)?tx[0]:tx[1].replace(/:$/,''))}</div>
    <button class="close" type="button" data-bd-close aria-label="${esc(tx[7])}">×</button></div>
    <div class="modalbody">${list.map(p=>`<section class="bd-partner"><h3>${esc([p.lastName,p.firstName,p.middleName].filter(Boolean).join(' '))}</h3>
      ${p.today?'':`<p class="small muted">${esc(tx[1])} ${esc(bdDate(p.day))}</p>`}<dl class="bd-dl">${rows(p)}</dl></section>`).join('')}
      <p class="bd-hint">${esc(tx[2])}</p></div></div>`;
  const done=()=>{
    back.remove();document.removeEventListener('keydown',key,true);
    for(const p of list) callApi('birthday-seen',{day:p.day,partner:p.id},deviceKey(activeMember())).catch(()=>{});
  };
  const key=e=>{if(e.key==='Escape'){e.preventDefault();done();}};
  back.addEventListener('click',e=>{if(e.target.closest('[data-bd-close]'))done();});
  document.addEventListener('keydown',key,true);
  document.body.append(back);
  back.querySelector('[data-bd-close]').focus();
}
