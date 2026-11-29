
// ---- Cabinet sign-in: e-mail + the password chosen at registration; sign-out; password changes ----
const AU_TX={
  ru:{title:'Вход в кабинет',lead:'Введите почту и пароль, которые вы указали при регистрации.',email:'Электронная почта',password:'Пароль',show:'Показать',hide:'Скрыть',enter:'Войти',wrong:'Неверная почта или пароль.',many:'Слишком много попыток. Попробуйте через 15 минут.',noAccount:'Нет кабинета? Регистрация — только по реферальной ссылке вашего спонсора.',forgot:'Забыли пароль? Обратитесь к своему спонсору или в администрацию — вам установят новый пароль.',adminLink:'Вход для администрации',logout:'Выйти',passLegend:'Пароль для входа в кабинет',passHint:'Не короче 8 символов. С этой почтой и паролем вы будете входить в кабинет.',password2:'Повторите пароль',mismatch:'Пароли не совпадают.',short:'Пароль должен быть не короче 8 символов.',passTitle:'Пароль',passLead:'Пароль для входа в кабинет вместе с вашей почтой. Его можно изменить в любой момент.',passNone:'У вас ещё нет пароля — задайте его, чтобы входить по почте с любого устройства.',current:'Текущий пароль',newPass:'Новый пароль',savePass:'Сменить пароль',setPass:'Задать пароль',passSaved:'Пароль изменён',badCurrent:'Текущий пароль указан неверно.',error:'Не удалось. Попробуйте ещё раз.',loading:'Загрузка…'},
  az:{title:'Kabinetə giriş',lead:'Qeydiyyat zamanı göstərdiyiniz e-poçt və şifrəni daxil edin.',email:'E-poçt',password:'Şifrə',show:'Göstər',hide:'Gizlət',enter:'Daxil ol',wrong:'E-poçt və ya şifrə yanlışdır.',many:'Çox cəhd edildi. 15 dəqiqə sonra yenidən yoxlayın.',noAccount:'Kabinetiniz yoxdur? Qeydiyyat yalnız sponsorunuzun referal keçidi ilə mümkündür.',forgot:'Şifrəni unutmusunuz? Sponsorunuza və ya rəhbərliyə müraciət edin — sizə yeni şifrə təyin edəcəklər.',adminLink:'Rəhbərlik üçün giriş',logout:'Çıxış',passLegend:'Kabinetə giriş şifrəsi',passHint:'Ən azı 8 simvol. Bu e-poçt və şifrə ilə kabinetə daxil olacaqsınız.',password2:'Şifrəni təkrarlayın',mismatch:'Şifrələr eyni deyil.',short:'Şifrə ən azı 8 simvol olmalıdır.',passTitle:'Şifrə',passLead:'E-poçtunuzla birlikdə kabinetə giriş şifrəsi. İstənilən vaxt dəyişmək olar.',passNone:'Hələ şifrəniz yoxdur — istənilən cihazdan e-poçtla daxil olmaq üçün şifrə təyin edin.',current:'Cari şifrə',newPass:'Yeni şifrə',savePass:'Şifrəni dəyiş',setPass:'Şifrə təyin et',passSaved:'Şifrə dəyişdirildi',badCurrent:'Cari şifrə yanlışdır.',error:'Alınmadı. Yenidən cəhd edin.',loading:'Yüklənir…'},
  en:{title:'Sign in to your cabinet',lead:'Enter the e-mail and password you gave at registration.',email:'E-mail',password:'Password',show:'Show',hide:'Hide',enter:'Sign in',wrong:'Wrong e-mail or password.',many:'Too many attempts. Try again in 15 minutes.',noAccount:'No cabinet yet? Registration is only through your sponsor’s referral link.',forgot:'Forgot your password? Contact your sponsor or the administration — they will set a new one for you.',adminLink:'Administration sign-in',logout:'Sign out',passLegend:'Password for your cabinet',passHint:'At least 8 characters. You will sign in to the cabinet with this e-mail and password.',password2:'Repeat the password',mismatch:'The passwords do not match.',short:'The password must be at least 8 characters.',passTitle:'Password',passLead:'Your cabinet password, used together with your e-mail. You can change it at any time.',passNone:'You have no password yet — set one to sign in with your e-mail from any device.',current:'Current password',newPass:'New password',savePass:'Change password',setPass:'Set password',passSaved:'Password changed',badCurrent:'The current password is wrong.',error:'Something went wrong. Please try again.',loading:'Loading…'},
  tr:{title:'Kabineye giriş',lead:'Kayıt sırasında verdiğiniz e-posta ve şifreyi girin.',email:'E-posta',password:'Şifre',show:'Göster',hide:'Gizle',enter:'Giriş yap',wrong:'E-posta veya şifre yanlış.',many:'Çok fazla deneme. 15 dakika sonra tekrar deneyin.',noAccount:'Kabineniz yok mu? Kayıt yalnızca sponsorunuzun referans bağlantısıyla yapılır.',forgot:'Şifrenizi mi unuttunuz? Sponsorunuza veya yönetime başvurun — size yeni bir şifre belirlerler.',adminLink:'Yönetim girişi',logout:'Çıkış',passLegend:'Kabine giriş şifresi',passHint:'En az 8 karakter. Kabineye bu e-posta ve şifreyle gireceksiniz.',password2:'Şifreyi tekrarlayın',mismatch:'Şifreler eşleşmiyor.',short:'Şifre en az 8 karakter olmalıdır.',passTitle:'Şifre',passLead:'E-postanızla birlikte kabine giriş şifresi. İstediğiniz zaman değiştirebilirsiniz.',passNone:'Henüz şifreniz yok — her cihazdan e-postayla girmek için bir şifre belirleyin.',current:'Mevcut şifre',newPass:'Yeni şifre',savePass:'Şifreyi değiştir',setPass:'Şifre belirle',passSaved:'Şifre değiştirildi',badCurrent:'Mevcut şifre yanlış.',error:'Olmadı. Lütfen tekrar deneyin.',loading:'Yükleniyor…'},
  uk:{title:'Вхід до кабінету',lead:'Введіть пошту й пароль, які ви вказали під час реєстрації.',email:'Електронна пошта',password:'Пароль',show:'Показати',hide:'Сховати',enter:'Увійти',wrong:'Неправильна пошта або пароль.',many:'Забагато спроб. Спробуйте через 15 хвилин.',noAccount:'Немає кабінету? Реєстрація — лише за реферальним посиланням вашого спонсора.',forgot:'Забули пароль? Зверніться до свого спонсора або адміністрації — вам встановлять новий пароль.',adminLink:'Вхід для адміністрації',logout:'Вийти',passLegend:'Пароль для входу до кабінету',passHint:'Щонайменше 8 символів. З цією поштою й паролем ви входитимете до кабінету.',password2:'Повторіть пароль',mismatch:'Паролі не збігаються.',short:'Пароль має бути щонайменше 8 символів.',passTitle:'Пароль',passLead:'Пароль для входу до кабінету разом із вашою поштою. Його можна змінити будь-коли.',passNone:'У вас ще немає пароля — задайте його, щоб входити поштою з будь-якого пристрою.',current:'Поточний пароль',newPass:'Новий пароль',savePass:'Змінити пароль',setPass:'Задати пароль',passSaved:'Пароль змінено',badCurrent:'Поточний пароль неправильний.',error:'Не вдалося. Спробуйте ще раз.',loading:'Завантаження…'},
  ka:{title:'კაბინეტში შესვლა',lead:'შეიყვანეთ რეგისტრაციისას მითითებული ელფოსტა და პაროლი.',email:'ელფოსტა',password:'პაროლი',show:'ჩვენება',hide:'დამალვა',enter:'შესვლა',wrong:'ელფოსტა ან პაროლი არასწორია.',many:'ძალიან ბევრი მცდელობა. სცადეთ 15 წუთში.',noAccount:'არ გაქვთ კაბინეტი? რეგისტრაცია მხოლოდ თქვენი სპონსორის რეფერალური ბმულით.',forgot:'დაგავიწყდათ პაროლი? მიმართეთ სპონსორს ან ადმინისტრაციას — დაგიყენებენ ახალ პაროლს.',adminLink:'ადმინისტრაციის შესვლა',logout:'გასვლა',passLegend:'კაბინეტში შესვლის პაროლი',passHint:'მინიმუმ 8 სიმბოლო. ამ ელფოსტით და პაროლით შეხვალთ კაბინეტში.',password2:'გაიმეორეთ პაროლი',mismatch:'პაროლები არ ემთხვევა.',short:'პაროლი უნდა იყოს მინიმუმ 8 სიმბოლო.',passTitle:'პაროლი',passLead:'კაბინეტის პაროლი თქვენს ელფოსტასთან ერთად. მისი შეცვლა ნებისმიერ დროს შეიძლება.',passNone:'ჯერ პაროლი არ გაქვთ — დააყენეთ, რომ ნებისმიერი მოწყობილობიდან შეხვიდეთ.',current:'მიმდინარე პაროლი',newPass:'ახალი პაროლი',savePass:'პაროლის შეცვლა',setPass:'პაროლის დაყენება',passSaved:'პაროლი შეიცვალა',badCurrent:'მიმდინარე პაროლი არასწორია.',error:'ვერ მოხერხდა. სცადეთ ხელახლა.',loading:'იტვირთება…'},
  uz:{title:'Kabinetga kirish',lead:'Roʻyxatdan oʻtishda koʻrsatgan pochta va parolingizni kiriting.',email:'Elektron pochta',password:'Parol',show:'Koʻrsatish',hide:'Yashirish',enter:'Kirish',wrong:'Pochta yoki parol notoʻgʻri.',many:'Juda koʻp urinish. 15 daqiqadan soʻng qayta urinib koʻring.',noAccount:'Kabinetingiz yoʻqmi? Roʻyxatdan oʻtish faqat homiyingizning referal havolasi orqali.',forgot:'Parolni unutdingizmi? Homiyingiz yoki maʼmuriyatga murojaat qiling — sizga yangi parol oʻrnatishadi.',adminLink:'Maʼmuriyat uchun kirish',logout:'Chiqish',passLegend:'Kabinetga kirish paroli',passHint:'Kamida 8 belgi. Shu pochta va parol bilan kabinetga kirasiz.',password2:'Parolni takrorlang',mismatch:'Parollar mos emas.',short:'Parol kamida 8 belgidan iborat boʻlishi kerak.',passTitle:'Parol',passLead:'Pochtangiz bilan birga kabinetga kirish paroli. Uni istalgan vaqtda oʻzgartirish mumkin.',passNone:'Sizda hali parol yoʻq — istalgan qurilmadan pochta orqali kirish uchun parol oʻrnating.',current:'Joriy parol',newPass:'Yangi parol',savePass:'Parolni oʻzgartirish',setPass:'Parol oʻrnatish',passSaved:'Parol oʻzgartirildi',badCurrent:'Joriy parol notoʻgʻri.',error:'Boʻlmadi. Qayta urinib koʻring.',loading:'Yuklanmoqda…'},
  kk:{title:'Кабинетке кіру',lead:'Тіркелу кезінде көрсеткен пошта мен құпиясөзді енгізіңіз.',email:'Электрондық пошта',password:'Құпиясөз',show:'Көрсету',hide:'Жасыру',enter:'Кіру',wrong:'Пошта немесе құпиясөз қате.',many:'Тым көп әрекет. 15 минуттан кейін қайталаңыз.',noAccount:'Кабинетіңіз жоқ па? Тіркелу тек демеушіңіздің рефералдық сілтемесі арқылы.',forgot:'Құпиясөзді ұмыттыңыз ба? Демеушіңізге немесе әкімшілікке хабарласыңыз — сізге жаңа құпиясөз орнатады.',adminLink:'Әкімшілікке кіру',logout:'Шығу',passLegend:'Кабинетке кіру құпиясөзі',passHint:'Кемінде 8 таңба. Осы пошта мен құпиясөз арқылы кабинетке кіресіз.',password2:'Құпиясөзді қайталаңыз',mismatch:'Құпиясөздер сәйкес емес.',short:'Құпиясөз кемінде 8 таңба болуы керек.',passTitle:'Құпиясөз',passLead:'Поштаңызбен бірге кабинетке кіру құпиясөзі. Оны кез келген уақытта өзгертуге болады.',passNone:'Сізде әлі құпиясөз жоқ — кез келген құрылғыдан пошта арқылы кіру үшін құпиясөз орнатыңыз.',current:'Ағымдағы құпиясөз',newPass:'Жаңа құпиясөз',savePass:'Құпиясөзді өзгерту',setPass:'Құпиясөз орнату',passSaved:'Құпиясөз өзгертілді',badCurrent:'Ағымдағы құпиясөз қате.',error:'Болмады. Қайталап көріңіз.',loading:'Жүктелуде…'},
  mn:{title:'Кабинетэд нэвтрэх',lead:'Бүртгүүлэхдээ оруулсан имэйл болон нууц үгээ оруулна уу.',email:'Имэйл',password:'Нууц үг',show:'Харуулах',hide:'Нуух',enter:'Нэвтрэх',wrong:'Имэйл эсвэл нууц үг буруу байна.',many:'Хэт олон оролдлого. 15 минутын дараа дахин оролдоно уу.',noAccount:'Кабинет байхгүй юу? Бүртгэл зөвхөн ивээн тэтгэгчийн реферал холбоосоор хийгдэнэ.',forgot:'Нууц үгээ мартсан уу? Ивээн тэтгэгч эсвэл удирдлагад хандаарай — танд шинэ нууц үг тохируулна.',adminLink:'Удирдлагын нэвтрэлт',logout:'Гарах',passLegend:'Кабинетэд нэвтрэх нууц үг',passHint:'Хамгийн багадаа 8 тэмдэгт. Энэ имэйл болон нууц үгээр кабинетэд нэвтэрнэ.',password2:'Нууц үгээ давтана уу',mismatch:'Нууц үг таарахгүй байна.',short:'Нууц үг хамгийн багадаа 8 тэмдэгт байх ёстой.',passTitle:'Нууц үг',passLead:'Имэйлтэй хамт кабинетэд нэвтрэх нууц үг. Хүссэн үедээ сольж болно.',passNone:'Танд нууц үг алга — аль ч төхөөрөмжөөс имэйлээр нэвтрэхийн тулд нууц үг тохируулна уу.',current:'Одоогийн нууц үг',newPass:'Шинэ нууц үг',savePass:'Нууц үг солих',setPass:'Нууц үг тохируулах',passSaved:'Нууц үг солигдлоо',badCurrent:'Одоогийн нууц үг буруу байна.',error:'Амжилтгүй. Дахин оролдоно уу.',loading:'Ачаалж байна…'},
  ky:{title:'Кабинетке кирүү',lead:'Катталууда көрсөткөн почта менен сырсөздү киргизиңиз.',email:'Электрондук почта',password:'Сырсөз',show:'Көрсөтүү',hide:'Жашыруу',enter:'Кирүү',wrong:'Почта же сырсөз туура эмес.',many:'Өтө көп аракет. 15 мүнөттөн кийин кайталаңыз.',noAccount:'Кабинетиңиз жокпу? Катталуу демөөрчүңүздүн реферал шилтемеси аркылуу гана.',forgot:'Сырсөздү унуттуңузбу? Демөөрчүңүзгө же администрацияга кайрылыңыз — сизге жаңы сырсөз коюшат.',adminLink:'Администрация үчүн кирүү',logout:'Чыгуу',passLegend:'Кабинетке кирүү сырсөзү',passHint:'Кеминде 8 белги. Ушул почта жана сырсөз менен кабинетке киресиз.',password2:'Сырсөздү кайталаңыз',mismatch:'Сырсөздөр дал келбейт.',short:'Сырсөз кеминде 8 белгиден турушу керек.',passTitle:'Сырсөз',passLead:'Почтаңыз менен бирге кабинетке кирүү сырсөзү. Аны каалаган убакта өзгөртсө болот.',passNone:'Сизде азырынча сырсөз жок — каалаган түзмөктөн почта менен кирүү үчүн сырсөз коюңуз.',current:'Учурдагы сырсөз',newPass:'Жаңы сырсөз',savePass:'Сырсөздү өзгөртүү',setPass:'Сырсөз коюу',passSaved:'Сырсөз өзгөртүлдү',badCurrent:'Учурдагы сырсөз туура эмес.',error:'Болбоду. Кайра аракет кылыңыз.',loading:'Жүктөлүүдө…'}
};
const aut=k=>(AU_TX[state.lang]||AU_TX.en)[k]??AU_TX.en[k];
let auBusy=false, auPassMsg='';
const AU_PUBLIC=['take','ref','register','invite','access','owner-profile','registered','privacy'];
function authHasCabinet(){
  const m=activeMember();
  return !!(m&&(deviceKey(m)||m.code===web.signedMember));
}
// Without a signed-in cabinet the site opens on the sign-in screen (the admin keeps the owner's cabinet).
function authGate(){
  if(!online) return false;
  const h=new URLSearchParams(location.hash.slice(1));
  if(AU_PUBLIC.some(k=>h.has(k))||web.admin||authHasCabinet()) return false;
  if(!web.ready){ registerShell(`<p role="status">${esc(aut('loading'))}</p>`); return true; }
  loginScreen(); return true;
}
function auPassInput(name,label,auto,extra='',value=''){
  return `<label class="field au-pass"><span>${esc(label)}</span><span class="au-pass-row"><input name="${name}" type="password" autocomplete="${auto}" maxlength="128" ${extra} value="${esc(value)}">
    <button type="button" class="au-eye" data-au-eye aria-label="${esc(aut('show'))}">👁</button></span></label>`;
}
function loginScreen(){
  registerShell(`<h1>${esc(aut('title'))}</h1><p class="muted">${esc(aut('lead'))}</p>
    <form id="au-login" class="au-form" novalidate>
      <label class="field"><span>${esc(aut('email'))}</span><input name="email" type="email" autocomplete="username" inputmode="email" maxlength="254" required autofocus></label>
      ${auPassInput('password',aut('password'),'current-password','required')}
      <div class="form-error" role="alert" id="au-err"></div>
      <button class="btn au-submit" type="submit" ${auBusy?'disabled':''}>${esc(aut('enter'))}</button>
    </form>
    <div class="au-notes"><p>🔗 ${esc(aut('noAccount'))}</p><p>🔑 ${esc(aut('forgot'))}</p>
    <p><a href="#privacy">🔒 ${esc(privT(state.lang).title)}</a></p>
    <a class="btn ghost au-admin" href="/signin?return_to=%2Fadmin">🛡 ${esc(aut('adminLink'))}</a></div>`);
}
async function authAfterSignIn(member,key){
  rememberMember(member,key);
  state.active='dashboard'; state.role='user'; save();
  if(typeof blkCheck==='function') blkCheck();
  if(typeof lnLoad==='function') lnLoad(true);
  if(typeof kvPull==='function') kvPull();
  if(typeof invBadgePoll==='function') invBadgePoll();
  render();
}
document.addEventListener('submit',async e=>{
  if(e.target.id!=='au-login') return;
  e.preventDefault();
  const f=e.target, err=f.querySelector('#au-err'), email=f.email.value.trim(), password=f.password.value;
  err.textContent='';
  if(!email||!password){err.textContent=aut('wrong');return;}
  auBusy=true; f.querySelector('[type=submit]').disabled=true;
  try{ const r=await apiRaw('login',{email,password}); auBusy=false; await authAfterSignIn(r.member,r.issuerKey); }
  catch(ex){
    auBusy=false; f.querySelector('[type=submit]').disabled=false;
    if(ex.message==='accountBlocked'&&typeof blkMark==='function'){ blkMark(); return; }
    err.textContent=aut(ex.message==='tooManyAttempts'?'many':ex.message==='badLogin'?'wrong':'error');
  }
});
document.addEventListener('click',e=>{
  const eye=e.target.closest&&e.target.closest('[data-au-eye]'); if(!eye) return;
  const inp=eye.parentElement.querySelector('input'); const show=inp.type==='password';
  inp.type=show?'text':'password'; eye.setAttribute('aria-label',aut(show?'hide':'show')); eye.classList.toggle('on',show);
});
async function authLogout(){
  const m=activeMember();
  try{ await apiRaw('logout',{}); }catch{}
  if(m){
    try{localStorage.removeItem('academy:issuer:'+m.code);}catch{}
    web.deviceKeys.delete(m.code);
    state.users=state.users.filter(u=>u.id!==m.code);
  }
  web.member=null; state.currentUser=(state.users[0]&&state.users[0].id)||'u1';
  web.blocked=false; web.linkOpen=undefined; pfData=null; invData=null; invSeenBefore=undefined; web.invNew=0; kvReady=false; if(typeof lnReset==='function') lnReset();
  history.replaceState(null,'',location.pathname+location.search);
  save(); render();
}
function authLogoutBtn(){
  if(!online) return '';
  if(web.admin) return `<a class="navbutton au-logout" href="/signout?return_to=%2Fadmin"><span class="ic">⎋</span>${esc(aut('logout'))}</a>`;
  if(!authHasCabinet()) return '';
  return `<button type="button" class="navbutton au-logout" onclick="authLogout()"><span class="ic">⎋</span>${esc(aut('logout'))}</button>`;
}
// the same at the very bottom of every page (on a phone the menu is at the top)
function authFooterLogout(){
  if(!online) return '';
  if(web.admin) return ` · <a class="au-foot-logout" href="/signout?return_to=%2Fadmin">⎋ ${esc(aut('logout'))}</a>`;
  return authHasCabinet()?` · <button type="button" class="au-foot-logout" onclick="authLogout()">⎋ ${esc(aut('logout'))}</button>`:'';
}
// registration: the password fields and their check
function authRegFields(){
  const v=(web.draft&&web.draft.values)||{};      // kept in memory only, so a language switch keeps what was typed
  return `<fieldset><legend>${esc(aut('passLegend'))}</legend><div class="formgrid">
    ${auPassInput('password',aut('password')+' *','new-password','required minlength="8"',v.password||'')}${auPassInput('password2',aut('password2')+' *','new-password','required minlength="8"',v.password2||'')}</div>
    <p class="muted reg-opt">${esc(aut('passHint'))}</p></fieldset>`;
}
function authCheckPasswords(values,form,err){
  const p=values.password||'';
  const p2=form.querySelector('[name=password2]')?.value||'';
  delete values.password2;
  if(p.length<8){err.textContent=aut('short');form.querySelector('[name=password]')?.focus();return false;}
  if(p!==p2){err.textContent=aut('mismatch');form.querySelector('[name=password2]')?.focus();return false;}
  return true;
}
// profile: change (or set) the password at any time
function authProfileCard(p){
  const has=p&&p.hasPassword;
  return `<section class="card pf-pass"><h2>🔑 ${esc(aut('passTitle'))}</h2><p class="small muted">${esc(aut(has?'passLead':'passNone'))}</p>
    <form id="au-pass" class="au-form" novalidate>
      ${has?auPassInput('current',aut('current'),'current-password','required'):''}
      <div class="formgrid">${auPassInput('password',aut('newPass'),'new-password','required minlength="8"')}${auPassInput('password2',aut('password2'),'new-password','required minlength="8"')}</div>
      <div class="form-error" role="alert" id="au-pass-err"></div>
      <div class="pf-actions"><button class="btn" type="submit">${esc(aut(has?'savePass':'setPass'))}</button><span class="pf-ok" role="status">${esc(auPassMsg)}</span>
      <span class="spacer"></span><button type="button" class="btn ghost" onclick="authLogout()">⎋ ${esc(aut('logout'))}</button></div>
    </form></section>`;
}
document.addEventListener('submit',async e=>{
  if(e.target.id!=='au-pass') return;
  e.preventDefault();
  const f=e.target, err=f.querySelector('#au-pass-err'), values={password:f.password.value,password2:f.password2.value};
  err.textContent='';
  if(!authCheckPasswords(values,f,err)) return;
  const btn=f.querySelector('[type=submit]'); btn.disabled=true;
  try{
    await apiRaw('password',{current:f.current?f.current.value:'',password:values.password});
    if(pfData) pfData.hasPassword=true;
    auPassMsg='✓ '+aut('passSaved'); render(); setTimeout(()=>{auPassMsg='';},4000);
  }catch(ex){ btn.disabled=false; err.textContent=aut(ex.message==='badCurrentPassword'?'badCurrent':ex.message==='badPassword'?'short':'error'); }
});

Object.assign(uiText,{"badPassword": ["Пароль должен быть не короче 8 символов.", "Şifrə ən azı 8 simvol olmalıdır.", "The password must be at least 8 characters.", "Şifre en az 8 karakter olmalıdır."], "emailTaken": ["Эта почта уже используется в другом кабинете. Укажите другую почту.", "Bu e-poçt artıq başqa kabinetdə istifadə olunur. Başqa e-poçt göstərin.", "This e-mail is already used by another cabinet. Please use a different e-mail.", "Bu e-posta başka bir kabinede kullanılıyor. Lütfen farklı bir e-posta girin."]});
