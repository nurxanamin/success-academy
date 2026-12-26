
// ---- Profile: photo, the data given at registration (editable), subscription (moved here from the menu) ----
const PF_TX={
  ru:{title:'Профиль',lead:'Ваши данные, фотография и подписка. Изменения сразу видны вашему спонсору и администрации.',photo:'Фотография профиля',upload:'Загрузить фото',change:'Сменить фото',remove:'Удалить фото',photoHint:'JPG, PNG или WEBP, до 5 МБ.',data:'Мои данные',save:'Сохранить изменения',saved:'Изменения сохранены',fixed:'Не меняется',sponsor:'Спонсор',code:'Код участника',since:'В Академии с',lockNote:'Спонсора, код участника и дату регистрации изменить нельзя — от них зависит ваше место в дереве приглашений.',sub:'Подписка',badFile:'Этот файл не подходит. Выберите фото JPG, PNG или WEBP.',tooLarge:'Фото слишком большое (до 5 МБ).',removeAsk:'Удалить фотографию профиля?',error:'Не удалось сохранить. Попробуйте ещё раз.'},
  az:{title:'Profil',lead:'Məlumatlarınız, şəkliniz və abunəliyiniz. Dəyişikliklər sponsorunuza və rəhbərliyə dərhal görünür.',photo:'Profil şəkli',upload:'Şəkil yüklə',change:'Şəkli dəyiş',remove:'Şəkli sil',photoHint:'JPG, PNG və ya WEBP, 5 MB-a qədər.',data:'Məlumatlarım',save:'Dəyişiklikləri yadda saxla',saved:'Dəyişikliklər yadda saxlanıldı',fixed:'Dəyişmir',sponsor:'Sponsor',code:'İştirakçı kodu',since:'Akademiyada',lockNote:'Sponsoru, iştirakçı kodunu və qeydiyyat tarixini dəyişmək olmaz — dəvət ağacındakı yeriniz onlardan asılıdır.',sub:'Abunəlik',badFile:'Bu fayl uyğun deyil. JPG, PNG və ya WEBP şəkil seçin.',tooLarge:'Şəkil çox böyükdür (5 MB-a qədər).',removeAsk:'Profil şəkli silinsin?',error:'Yadda saxlamaq alınmadı. Yenidən cəhd edin.'},
  en:{title:'Profile',lead:'Your details, photo and subscription. Changes are visible to your sponsor and the administration at once.',photo:'Profile photo',upload:'Upload photo',change:'Change photo',remove:'Remove photo',photoHint:'JPG, PNG or WEBP, up to 5 MB.',data:'My details',save:'Save changes',saved:'Changes saved',fixed:'Cannot be changed',sponsor:'Sponsor',code:'Member code',since:'In the Academy since',lockNote:'Your sponsor, member code and registration date cannot be changed — your place in the invitation tree depends on them.',sub:'Subscription',badFile:'This file does not fit. Choose a JPG, PNG or WEBP photo.',tooLarge:'The photo is too large (up to 5 MB).',removeAsk:'Remove your profile photo?',error:'Could not save. Please try again.'},
  tr:{title:'Profil',lead:'Bilgileriniz, fotoğrafınız ve aboneliğiniz. Değişiklikler sponsorunuza ve yönetime hemen görünür.',photo:'Profil fotoğrafı',upload:'Fotoğraf yükle',change:'Fotoğrafı değiştir',remove:'Fotoğrafı sil',photoHint:'JPG, PNG veya WEBP, en fazla 5 MB.',data:'Bilgilerim',save:'Değişiklikleri kaydet',saved:'Değişiklikler kaydedildi',fixed:'Değiştirilemez',sponsor:'Sponsor',code:'Üye kodu',since:'Akademide',lockNote:'Sponsor, üye kodu ve kayıt tarihi değiştirilemez — davet ağacındaki yeriniz bunlara bağlıdır.',sub:'Abonelik',badFile:'Bu dosya uygun değil. JPG, PNG veya WEBP fotoğraf seçin.',tooLarge:'Fotoğraf çok büyük (en fazla 5 MB).',removeAsk:'Profil fotoğrafı silinsin mi?',error:'Kaydedilemedi. Lütfen tekrar deneyin.'},
  uk:{title:'Профіль',lead:'Ваші дані, фото і підписка. Зміни одразу бачать ваш спонсор і адміністрація.',photo:'Фото профілю',upload:'Завантажити фото',change:'Змінити фото',remove:'Видалити фото',photoHint:'JPG, PNG або WEBP, до 5 МБ.',data:'Мої дані',save:'Зберегти зміни',saved:'Зміни збережено',fixed:'Не змінюється',sponsor:'Спонсор',code:'Код учасника',since:'В Академії з',lockNote:'Спонсора, код учасника і дату реєстрації змінити не можна — від них залежить ваше місце в дереві запрошень.',sub:'Підписка',badFile:'Цей файл не підходить. Оберіть фото JPG, PNG або WEBP.',tooLarge:'Фото завелике (до 5 МБ).',removeAsk:'Видалити фото профілю?',error:'Не вдалося зберегти. Спробуйте ще раз.'},
  ka:{title:'პროფილი',lead:'თქვენი მონაცემები, ფოტო და გამოწერა. ცვლილებებს თქვენი სპონსორი და ადმინისტრაცია მაშინვე ხედავს.',photo:'პროფილის ფოტო',upload:'ფოტოს ატვირთვა',change:'ფოტოს შეცვლა',remove:'ფოტოს წაშლა',photoHint:'JPG, PNG ან WEBP, 5 მბ-მდე.',data:'ჩემი მონაცემები',save:'ცვლილებების შენახვა',saved:'ცვლილებები შენახულია',fixed:'არ იცვლება',sponsor:'სპონსორი',code:'მონაწილის კოდი',since:'აკადემიაში',lockNote:'სპონსორს, მონაწილის კოდს და რეგისტრაციის თარიღს ვერ შეცვლით — მათზეა დამოკიდებული თქვენი ადგილი მოწვევების ხეში.',sub:'გამოწერა',badFile:'ეს ფაილი არ გამოდგება. აირჩიეთ JPG, PNG ან WEBP ფოტო.',tooLarge:'ფოტო ძალიან დიდია (5 მბ-მდე).',removeAsk:'წაიშალოს პროფილის ფოტო?',error:'შენახვა ვერ მოხერხდა. სცადეთ ხელახლა.'},
  uz:{title:'Profil',lead:'Ma’lumotlaringiz, suratingiz va obunangiz. O‘zgarishlar homiyingiz va ma’muriyatga darhol ko‘rinadi.',photo:'Profil surati',upload:'Surat yuklash',change:'Suratni almashtirish',remove:'Suratni o‘chirish',photoHint:'JPG, PNG yoki WEBP, 5 MB gacha.',data:'Mening ma’lumotlarim',save:'O‘zgarishlarni saqlash',saved:'O‘zgarishlar saqlandi',fixed:'O‘zgarmaydi',sponsor:'Homiy',code:'Ishtirokchi kodi',since:'Akademiyada',lockNote:'Homiy, ishtirokchi kodi va ro‘yxatdan o‘tgan sanani o‘zgartirib bo‘lmaydi — takliflar daraxtidagi o‘rningiz ularga bog‘liq.',sub:'Obuna',badFile:'Bu fayl mos emas. JPG, PNG yoki WEBP surat tanlang.',tooLarge:'Surat juda katta (5 MB gacha).',removeAsk:'Profil surati o‘chirilsinmi?',error:'Saqlab bo‘lmadi. Yana urinib ko‘ring.'},
  kk:{title:'Профиль',lead:'Деректеріңіз, суретіңіз және жазылымыңыз. Өзгерістер демеушіңізге және әкімшілікке бірден көрінеді.',photo:'Профиль суреті',upload:'Сурет жүктеу',change:'Суретті ауыстыру',remove:'Суретті жою',photoHint:'JPG, PNG немесе WEBP, 5 МБ-қа дейін.',data:'Менің деректерім',save:'Өзгерістерді сақтау',saved:'Өзгерістер сақталды',fixed:'Өзгермейді',sponsor:'Демеуші',code:'Қатысушы коды',since:'Академияда',lockNote:'Демеушіні, қатысушы кодын және тіркелген күнді өзгертуге болмайды — шақыру ағашындағы орныңыз соларға байланысты.',sub:'Жазылым',badFile:'Бұл файл сәйкес емес. JPG, PNG немесе WEBP сурет таңдаңыз.',tooLarge:'Сурет тым үлкен (5 МБ-қа дейін).',removeAsk:'Профиль суретін жою керек пе?',error:'Сақтау мүмкін болмады. Қайталап көріңіз.'},
  mn:{title:'Профайл',lead:'Таны мэдээлэл, зураг, захиалга. Өөрчлөлтийг таны ивээн тэтгэгч болон удирдлага шууд харна.',photo:'Профайл зураг',upload:'Зураг оруулах',change:'Зураг солих',remove:'Зураг устгах',photoHint:'JPG, PNG эсвэл WEBP, 5 МБ хүртэл.',data:'Миний мэдээлэл',save:'Өөрчлөлтийг хадгалах',saved:'Өөрчлөлт хадгалагдлаа',fixed:'Өөрчлөгдөхгүй',sponsor:'Ивээн тэтгэгч',code:'Гишүүний код',since:'Академид элссэн',lockNote:'Ивээн тэтгэгч, гишүүний код, бүртгүүлсэн огноог өөрчлөх боломжгүй — урилгын модон дахь таны байр эдгээрээс хамаарна.',sub:'Захиалга',badFile:'Энэ файл тохирохгүй. JPG, PNG эсвэл WEBP зураг сонгоно уу.',tooLarge:'Зураг хэт том (5 МБ хүртэл).',removeAsk:'Профайл зургийг устгах уу?',error:'Хадгалж чадсангүй. Дахин оролдоно уу.'},
  ky:{title:'Профиль',lead:'Маалыматтарыңыз, сүрөтүңүз жана жазылууңуз. Өзгөрүүлөрдү демөөрчүңүз жана администрация дароо көрөт.',photo:'Профиль сүрөтү',upload:'Сүрөт жүктөө',change:'Сүрөттү алмаштыруу',remove:'Сүрөттү өчүрүү',photoHint:'JPG, PNG же WEBP, 5 МБга чейин.',data:'Менин маалыматтарым',save:'Өзгөрүүлөрдү сактоо',saved:'Өзгөрүүлөр сакталды',fixed:'Өзгөрбөйт',sponsor:'Демөөрчү',code:'Катышуучунун коду',since:'Академияда',lockNote:'Демөөрчүнү, катышуучунун кодун жана катталган күндү өзгөртүүгө болбойт — чакыруу дарагындагы ордуңуз ошолорго байланыштуу.',sub:'Жазылуу',badFile:'Бул файл туура келбейт. JPG, PNG же WEBP сүрөт тандаңыз.',tooLarge:'Сүрөт өтө чоң (5 МБга чейин).',removeAsk:'Профиль сүрөтүн өчүрөсүзбү?',error:'Сактоо мүмкүн болгон жок. Дагы аракет кылыңыз.'},
};
const pft=k=>(PF_TX[state.lang]||PF_TX.en)[k]??PF_TX.en[k];
let pfData=null, pfBusy=false, pfMsg='';
// fetch that keeps the server's error code (callApi folds unknown codes into serviceError)
async function apiRaw(path,body,raw,headers,ms){
  const h=Object.assign({Accept:'application/json'},headers||{});
  const key=deviceKey(activeMember()); if(key) h.Authorization='Bearer '+key;
  const opt={cache:'no-store',credentials:'same-origin',headers:h};
  if(raw){opt.method='POST';opt.body=raw;h['Content-Type']='application/octet-stream';}
  else if(body){opt.method='POST';opt.body=JSON.stringify(body);h['Content-Type']='application/json';}
  // ms: a request that hangs on a weak network is given up after ms, so the caller can simply try again
  let tm=0; if(ms&&typeof AbortController==='function'){ const ac=new AbortController(); opt.signal=ac.signal; tm=setTimeout(()=>ac.abort(),ms); }
  let res; try{ res=await fetch('/api/academy/'+path,opt); } finally{ clearTimeout(tm); }
  let data={}; try{data=await res.json();}catch{}
  if(!res.ok){if(data.error==='accountBlocked'&&typeof blkMark==='function') blkMark();const e=new Error(data.error||'serviceError');e.status=res.status;throw e;}
  return data;
}
async function pfLoad(){
  if(!online||pfBusy||!activeMember()) return;
  pfBusy=true;
  try{pfData=await apiRaw('profile');}catch{}finally{pfBusy=false;}
  if(state.active==='profile'&&typeof render==='function') render();
}
function pfInitials(p){return ((p.firstName||'')[0]||'')+((p.lastName||'')[0]||'');}
function pfField(key,label,type='text',req=false,max=200){
  const v=pfData[key]||'';
  return `<label class="field"><span>${esc(label)}${req?' *':''}</span><input name="${key}" type="${type}" maxlength="${max}" ${req?'required':''} value="${esc(v)}"></label>`;
}
function renderProfile(){
  const head=`<h1>${esc(pft('title'))}</h1><p class="lead">${esc(pft('lead'))}</p>`;
  if(!online||!activeMember()) return head+`<div class="empty">${esc(ui('restricted'))}</div>`;
  if(!pfData){pfLoad();return head+`<div class="empty">…</div>`;}
  const p=pfData, [y,m,d]=(p.birthDate||'--').split('-');
  // the registration form's birth/country/city block, filled from the profile
  const saveDraft=web.draft; web.draft={values:{birthDay:String(+d||''),birthMonth:String(+m||''),birthYear:y||'',country:p.country||'',city:p.city||''}};
  const birth=birthFields(); web.draft=saveDraft;
  const avatar=p.photo?`<img src="${esc(p.photo)}" alt="">`:`<span>${esc(pfInitials(p).toUpperCase()||'👤')}</span>`;
  return head+`<div class="pf-grid">
    <section class="card pf-photo"><h2>${esc(pft('photo'))}</h2><div class="pf-avatar">${avatar}</div>${typeof lnBadge==='function'?lnBadge():''}
      <div class="pf-photo-btns"><label class="btn"><input type="file" accept="image/jpeg,image/png,image/webp" id="pf-file" hidden>${esc(pft(p.photo?'change':'upload'))}</label>
      ${p.photo?`<button class="btn ghost" type="button" id="pf-del">${esc(pft('remove'))}</button>`:''}</div>
      <p class="small muted">${esc(pft('photoHint'))}</p>
      <dl class="pf-fixed"><dt>${esc(pft('sponsor'))}</dt><dd>${esc(p.sponsor||'—')}</dd><dt>${esc(pft('code'))}</dt><dd>${esc(p.code||'—')}</dd>
      <dt>${esc(pft('since'))}</dt><dd>${esc(p.createdAt?blDate(p.createdAt):'—')}</dd></dl>
      <p class="small muted">🔒 ${esc(pft('lockNote'))}</p></section>
    <section class="card"><h2>${esc(pft('data'))}</h2>
      <form id="pf-form" class="pf-form" novalidate>
        <div class="formgrid">${pfField('lastName',ui('lastName'),'text',true,100)}${pfField('firstName',ui('firstName'),'text',true,100)}${pfField('middleName',ui('middleName'),'text',true,100)}</div>
        ${birth}
        <div class="formgrid">${pfField('phone',ui('phone'),'tel',true,32)}${pfField('whatsapp',ui('whatsapp'),'tel',false,32)}${pfField('telegram',ui('telegram'),'text',false,180)}${pfField('email',ui('email'),'email',true,254)}</div>
        <p class="muted small">${esc(ui('messengerRequired'))}</p>
        <div class="formgrid">${pfField('instagram','Instagram')}${pfField('tiktok','TikTok')}${pfField('facebook','Facebook',`text`,false,240)}</div>
        <div class="form-error" role="alert" id="pf-err"></div>
        <div class="pf-actions"><button class="btn" type="submit">${esc(pft('save'))}</button><span class="pf-ok" role="status">${esc(pfMsg)}</span></div>
      </form></section>
    ${typeof authProfileCard==='function'?authProfileCard(p):''}
    <section class="card pf-sub"><h2>${esc(pft('sub'))}</h2>${typeof blBody==='function'?blBody():''}</section></div>`;
}
function pfError(e){return e&&e.message==='badFile'?pft('badFile'):e&&e.message==='tooLarge'?pft('tooLarge'):(e&&Object.hasOwn(uiText,e.message)?ui(e.message):pft('error'));}
// A photo is scaled down in the browser (max 800 px) before upload.
async function pfShrink(file){
  try{
    const bmp=await createImageBitmap(file), k=Math.min(1,800/Math.max(bmp.width,bmp.height));
    const c=document.createElement('canvas'); c.width=Math.round(bmp.width*k); c.height=Math.round(bmp.height*k);
    c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
    const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.88));
    return blob?{blob,name:'photo.jpg'}:{blob:file,name:file.name};
  }catch{return {blob:file,name:file.name};}
}
document.addEventListener('change',async e=>{
  if(e.target.id!=='pf-file'||!e.target.files[0]) return;
  const f=e.target.files[0];
  if(!/^image\/(jpeg|png|webp)$/.test(f.type)){siteDialog({text:pft('badFile')});return;}
  const {blob,name}=await pfShrink(f);
  try{pfData=await apiRaw('profile/photo',null,blob,{'X-File-Name':encodeURIComponent(name)});render();}
  catch(err){siteDialog({text:pfError(err)});}
});
document.addEventListener('click',async e=>{
  if(e.target.id!=='pf-del') return;
  if(!await siteDialog({text:pft('removeAsk'),ok:pft('remove'),cancel:ui('cancel')||'×',danger:true})) return;
  try{pfData=await apiRaw('profile/photo/delete',{});render();}catch(err){siteDialog({text:pfError(err)});}
});
document.addEventListener('submit',async e=>{
  if(e.target.id!=='pf-form') return;
  e.preventDefault();
  const form=e.target, err=form.querySelector('#pf-err'), v=Object.fromEntries(new FormData(form));
  err.textContent='';
  if(!birthValues(v,form,err)) return;
  const body={};
  for(const k of ['lastName','firstName','middleName','phone','whatsapp','telegram','email','instagram','tiktok','facebook','birthDate','country','city'])
    body[k]=String(v[k]??'').trim();
  const oldCountry=pfData.country, btn=form.querySelector('[type=submit]'); btn.disabled=true;
  try{
    pfData=await apiRaw('profile',body); pfMsg='✓ '+pft('saved');
    if(body.country!==oldCountry&&typeof bdApplyLang==='function') bdApplyLang(bdCountryLang(body.country),true);
    render(); setTimeout(()=>{pfMsg='';},4000);
  }catch(ex){err.textContent=pfError(ex);btn.disabled=false;}
});
Object.assign(T.ru,{profile:'Профиль'});Object.assign(T.az,{profile:'Profil'});Object.assign(T.en,{profile:'Profile'});Object.assign(T.tr,{profile:'Profil'});
