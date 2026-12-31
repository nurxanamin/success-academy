"""Build public/academy.html from the untouched reference HTML.

Only integration points change: the public origin, the sign-in routes and the
sign-in wording (the original named a provider that exists only on the old demo host).
Everything else - screens, texts, tests, images, localStorage contract - stays byte-identical.

Usage: python3 -I tools/build_frontend.py
"""
from pathlib import Path
import hashlib
import re
import sys

import json
ROOT = Path(__file__).resolve().parent.parent
PERM_TITLES = ["Моя реферальная ссылка", "Mənim referal keçidim", "My referral link", "Referans bağlantım"]
PERM_HINTS = ["Это ваша постоянная личная ссылка — она одна и не меняется. Отправляйте её всем, кого приглашаете: каждый, кто зарегистрируется по ней, попадёт в вашу команду и появится в разделе «Мои приглашения».", "Bu sizin daimi şəxsi keçidinizdir — o, birdir və dəyişmir. Dəvət etdiyiniz hər kəsə göndərin: onunla qeydiyyatdan keçən hər kəs komandanıza düşəcək və «Dəvətlərim» bölməsində görünəcək.", "This is your permanent personal link — there is only one and it never changes. Send it to everyone you invite: everyone who registers through it joins your team and appears in “My invitations”.", "Bu sizin kalıcı kişisel bağlantınızdır — tektir ve değişmez. Davet ettiğiniz herkese gönderin: bu bağlantıyla kayıt olan herkes ekibinize katılır ve «Davetlerim» bölümünde görünür."]
SOURCE = ROOT / 'reference' / 'academy-dd196f0842c9.html'
TARGET = ROOT / 'public' / 'academy.html'
EXPECTED = 'dd196f0842c91d5661a0cd3d3e44a8f356dce5de25c5749b2e15bda1e31cd71c'

EXTRA_LANGS = ('uk', 'ka', 'uz', 'kk', 'mn', 'ky')   # built from the Russian text; tools/patches/<code>.json


def extra_langs_js() -> str:
    """The language installer with every extra language's phrase map (a missing file is an empty map: English)."""
    js = (ROOT / 'tools' / 'patches' / 'extra_langs.js').read_text(encoding='utf-8')
    calls = []
    for code in EXTRA_LANGS:
        f = ROOT / 'tools' / 'patches' / f'{code}.json'
        calls.append(f"installLanguage('{code}', {f.read_text(encoding='utf-8').strip() if f.exists() else '{}'});")
    return js.replace("installLanguage('uk', __UK_JSON__);\ninstallLanguage('ka', __KA_JSON__);", '\n'.join(calls))


LEFTOVER_TX = {"В кабинет": {"az": "Kabinetə keç", "en": "Go to the cabinet", "tr": "Kabinete git", "uk": "До кабінету", "ka": "კაბინეტში გადასვლა", "uz": "Kabinetga oʻtish", "kk": "Кабинетке өту", "mn": "Кабинет руу орох", "ky": "Кабинетке өтүү"}, "Новый": {"az": "Yeni", "en": "New", "tr": "Yeni", "uk": "Новий", "ka": "ახალი", "uz": "Yangi", "kk": "Жаңа", "mn": "Шинэ", "ky": "Жаңы"}, "Приглашён": {"az": "Dəvət olunub", "en": "Invited", "tr": "Davet edildi", "uk": "Запрошений", "ka": "მოწვეულია", "uz": "Taklif qilingan", "kk": "Шақырылды", "mn": "Урьсан", "ky": "Чакырылды"}, "На встрече": {"az": "Görüşdə", "en": "At a meeting", "tr": "Görüşmede", "uk": "На зустрічі", "ka": "შეხვედრაზე", "uz": "Uchrashuvda", "kk": "Кездесуде", "mn": "Уулзалтад", "ky": "Жолугушууда"}, "В обучении": {"az": "Təlimdə", "en": "In training", "tr": "Eğitimde", "uk": "Навчається", "ka": "სწავლობს", "uz": "Oʻqishda", "kk": "Оқуда", "mn": "Сургалтад", "ky": "Окууда"}, "Без заметки": {"az": "Qeyd yoxdur", "en": "No note", "tr": "Not yok", "uk": "Без нотатки", "ka": "შენიშვნის გარეშე", "uz": "Eslatmasiz", "kk": "Жазбасыз", "mn": "Тэмдэглэлгүй", "ky": "Эскертмесиз"}, "Оценка не выбрана": {"az": "Qiymət seçilməyib", "en": "No rating selected", "tr": "Puan seçilmedi", "uk": "Оцінку не обрано", "ka": "შეფასება არ არის არჩეული", "uz": "Baho tanlanmagan", "kk": "Баға таңдалмады", "mn": "Үнэлгээ сонгоогүй", "ky": "Баа тандалган жок"}, "Сохранено": {"az": "Yadda saxlanıldı", "en": "Saved", "tr": "Kaydedildi", "uk": "Збережено", "ka": "შენახულია", "uz": "Saqlandi", "kk": "Сақталды", "mn": "Хадгалсан", "ky": "Сакталды"}}
LEFTOVER_TX.update({"Остался последний шаг — укажите имя и фамилию.": {"az": "Son addım qaldı — adınızı və soyadınızı yazın.", "en": "One last step — enter your name and surname.", "tr": "Son bir adım kaldı — adınızı ve soyadınızı yazın.", "uk": "Залишився останній крок — вкажіть ім’я та прізвище.", "ka": "დარჩა ბოლო ნაბიჯი — მიუთითეთ სახელი და გვარი.", "uz": "Oxirgi qadam qoldi — ismingiz va familiyangizni yozing.", "kk": "Соңғы қадам қалды — атыңыз бен тегіңізді жазыңыз.", "mn": "Сүүлийн алхам үлдлээ — нэр, овгоо бичнэ үү.", "ky": "Акыркы кадам калды — атыңызды жана фамилияңызды жазыңыз."}, "Имя и фамилия *": {"az": "Ad və soyad *", "en": "Name and surname *", "tr": "Ad ve soyad *", "uk": "Ім’я та прізвище *", "ka": "სახელი და გვარი *", "uz": "Ism va familiya *", "kk": "Аты-жөні *", "mn": "Нэр, овог *", "ky": "Аты-жөнү *"}, "Имя и фамилия": {"az": "Ad və soyad", "en": "Name and surname", "tr": "Ad ve soyad", "uk": "Ім’я та прізвище", "ka": "სახელი და გვარი", "uz": "Ism va familiya", "kk": "Аты-жөні", "mn": "Нэр, овог", "ky": "Аты-жөнү"}, "Я согласен(на) передать свои ответы и имя отправителю ссылки для обратной связи.": {"az": "Cavablarımın və adımın əks əlaqə üçün keçidi göndərən şəxsə ötürülməsinə razıyam.", "en": "I agree to share my answers and my name with the person who sent the link, for follow-up.", "tr": "Yanıtlarımın ve adımın geri dönüş için bağlantıyı gönderen kişiyle paylaşılmasını kabul ediyorum.", "uk": "Я погоджуюся передати свої відповіді та ім’я відправнику посилання для зворотного зв’язку.", "ka": "ვეთანხმები, ჩემი პასუხები და სახელი გადაეცეს ბმულის გამომგზავნს უკუკავშირისთვის.", "uz": "Javoblarim va ismimni qayta aloqa uchun havolani yuborgan shaxsga berishga roziman.", "kk": "Жауаптарым мен атымды кері байланыс үшін сілтемені жіберген адамға беруге келісемін.", "mn": "Хариулт болон нэрээ эргэх холбоо барихын тулд холбоосыг илгээсэн хүнд дамжуулахыг зөвшөөрч байна.", "ky": "Жоопторумду жана атымды кайра байланыш үчүн шилтемени жөнөткөн адамга берүүгө макулмун."}})   # 62. candidate tests: name and surname only
LEFTOVER_TX.update({"История успеха": {"uk": "Історія успіху", "ka": "წარმატების ისტორია", "uz": "Muvaffaqiyat tarixi", "kk": "Табыс тарихы", "mn": "Амжилтын түүх", "ky": "Ийгилик тарыхы"}})

PATCHES = [
    # «Добавить контакт»: name and surname in one field, no note field (notes live in the contact's «Заметка» window)
    ('<label class="field"><span>Имя *</span><input name="name" required maxlength="120"></label>',
     '<label class="field"><span data-preserve>${esc(({"ru":"Имя и фамилия","az":"Ad və soyad","en":"Name and surname","tr":"Ad ve soyad","uk":"Ім’я та прізвище","ka":"სახელი და გვარი","uz":"Ism va familiya","kk":"Аты-жөні","mn":"Нэр, овог","ky":"Аты-жөнү"})[state.lang]||"Name and surname")} *</span><input name="name" required maxlength="120" autocomplete="off"></label>'),
    ('<label class="field"><span>Заметка</span><textarea name="note" maxlength="2000"></textarea></label><button class="btn" type="submit">Сохранить контакт</button>',
     '<button class="btn" type="submit">Сохранить контакт</button>'),
    ('status:f.status.value,note:f.note.value.trim(),stars:[0,0,0,0]};state.contacts.push(c)',
     "status:'Новый',note:'',stars:[0,0,0,0]};state.contacts.push(c)"),
    # …and no old «Статус» list (Новый / Приглашён / …): the progress is marked in the contact's Note window now
    ('<label class="field"><span>Статус</span><select name="status"><option>Новый</option><option>Приглашён</option><option>На встрече</option><option>В обучении</option><option>Пользователь</option></select></label>', ''),
    # «Академия»: the tests are only in the «Тесты» section; the intro lessons are grouped by meeting day
    # (day 1: financial literacy, presentation, starting conditions; day 2: final meeting), numbered 1 … 4
    ("].map((item,index)=>({...item,number:index+1}));",
     "].map((item,index,all)=>({...item,number:item.testId||all.slice(0,index+1).filter(x=>!x.testId).length}));"),
    ("<section class=\"course-part\"><h2>${esc(ui('prep'))} <small>${preparatory.length}</small></h2><div class=\"lesson-grid prep-grid\">${preparatory.map(item=>renderLesson(item,false)).join('')}</div></section>",
     "<section class=\"course-part\"><h2>${esc(ui('prep'))} <small>${preparatory.filter(p=>!p.testId).length}</small></h2>${prepDaysHtml()}</section>"),
    # 1. Public origin and sign-in routes come from window.ACADEMY_CONFIG (injected by the
    #    server); a file:// copy falls back to the local server address.
    (
        "const academyOrigin = 'https://tts-success-academy-demo.bizimlekazanc.chatgpt.site';",
        "const academyConfig = Object.assign({origin:'http://localhost:8080',signin:'/signin',signout:'/signout'}, window.ACADEMY_CONFIG||{});\n"
        "const academyOrigin = online ? location.origin : String(academyConfig.origin).replace(/\\/+$/,'');",
    ),
    (
        "return new URL((switchAccount?'/signout-with-chatgpt':'/signin-with-chatgpt')+'?return_to='",
        "return new URL((switchAccount?academyConfig.signout:academyConfig.signin)+'?return_to='",
    ),
    # 2. Provider-neutral sign-in wording (keys unchanged).
    (
        'signInChatGPT: ["Войти через ChatGPT","ChatGPT ilə daxil ol","Sign in with ChatGPT","ChatGPT ile giriş yap"],',
        'signInChatGPT: ["Войти","Daxil ol","Sign in","Giriş yap"],',
    ),
    ('"Войдите через ChatGPT под аккаунтом владельца Академии,', '"Войдите под аккаунтом владельца Академии,'),
    ('Akademiya sahibinin hesabı ilə ChatGPT vasitəsilə daxil olun.', 'Akademiya sahibinin hesabı ilə daxil olun.'),
    ('"Sign in through ChatGPT with the Academy owner’s account', '"Sign in with the Academy owner’s account'),
    ('Akademi sahibinin hesabıyla ChatGPT üzerinden giriş yapın.', 'Akademi sahibinin hesabıyla giriş yapın.'),
    # 3. Title without the "prototype" suffix (the app replaces it at runtime anyway).
    ('<title>Академия успеха · TTS International — рабочий прототип</title>', '<title>Академия успеха · TTS International</title>'),
    # 4. E-mail on the registration form (required) and on the registry card.
    (
        '  middleName: ["Отчество"',
        '  email: ["Электронная почта","E-poçt ünvanı","Email","E-posta"],\n'
        '  adminPanel: ["Открыть панель администратора","Admin panelini aç","Open admin panel","Yönetici panelini aç"],\n'
        '  adminPanelHint: ["Участники, дерево приглашений, видео и материалы уроков управляются в отдельной панели.","İştirakçılar, dəvət ağacı, dərs videoları və materiallar ayrıca paneldə idarə olunur.","Participants, the referral tree, lesson videos and materials are managed in a separate panel.","Katılımcılar, davet ağacı, ders videoları ve materyaller ayrı bir panelden yönetilir."],\n'
        '  middleName: ["Отчество"',
    ),
    (
        "${registerField('telegram',ui('telegram'),'text',true)}`;",
        "${registerField('telegram',ui('telegram'),'text',true)}${registerField('email',ui('email'),'email',true)}`;",
    ),
    ('facebook:240,sponsorMiddle:100}', 'facebook:240,sponsorMiddle:100,email:254}'),
    ("['Telegram',person.telegram],", "['Telegram',person.telegram],['Email',person.email],"),
    # 5. Online: lesson videos and materials come from the server (uploaded in the admin panel).
    (
        '${action}</div></article>`;',
        '${action}</div>${lessonMaterials(item.key)}</article>`;',
    ),
    (
        'web.ready=true;',
        'web.ready=true;\n  loadLessons();',
    ),
    (
        '</style>',
        '.lesson-materials{margin:10px 0 0;padding-left:18px;font-size:13px;line-height:1.6}.lesson-materials a{color:var(--teal-ink)}\n</style>',
    ),
    (
        'async function callApi(path,body,secret=\'\') {',
        "function lessonMaterials(key) {\n"
        "  const list=(web.lessons&&web.lessons[key]&&web.lessons[key].materials)||[];\n"
        "  return list.length?`<ul class=\"lesson-materials\">${list.map(m=>`<li><a href=\"${esc(new URL(m.url,location.href).href)}\" target=\"_blank\" rel=\"noopener\" data-preserve>${esc(m.name)}</a></li>`).join('')}</ul>`:'';\n"
        "}\n"
        "async function loadLessons() {\n"
        "  if(!online) return;\n"
        "  try {\n"
        "    const data=await callApi('lessons');\n"
        "    web.lessons=data.lessons||{};\n"
        "    const links={};\n"
        "    for(const [key,item] of Object.entries(web.lessons)) if(item.video) links[key]=new URL(item.video,location.href).href;\n"
        "    state.videoLinks=links; save();\n"
        "    if(state.active==='academy'&&!location.hash.match(/take|ref|invite|access|owner-profile|registered/)) render();\n"
        "  } catch {}\n"
        "}\n"
        "async function callApi(path,body,secret='') {",
    ),
    # 6. Online admin: the separate admin panel replaces the in-app video form.
    (
        "if(state.role!=='admin'||(online&&!web.admin)) return renderLocked(ui('adminHeading'),ui('restricted'));",
        "if(state.role!=='admin'||(online&&!web.admin)) return renderLocked(ui('adminHeading'),ui('restricted'));\n"
        "  if(online) return `<h1>${esc(ui('adminHeading'))}</h1><div class=\"card section\"><p>${esc(ui('adminPanelHint'))}</p><a class=\"btn\" href=\"/admin\">${esc(ui('adminPanel'))}</a></div>`;",
    ),
    # 7. Online candidate tests: links work on any device, answers are scored and stored on the server.
    (
        '  middleName: ["Отчество"',
        '  testLinkHint: ["Кандидат может открыть ссылку на любом устройстве. Ответы и баллы увидите вы и администратор.","Namizəd keçidi istənilən cihazda aça bilər. Cavabları və balları siz və administrator görəcəksiniz.","The candidate can open the link on any device. You and the administrator will see the answers and scores.","Aday bağlantıyı herhangi bir cihazda açabilir. Cevapları ve puanları siz ve yönetici göreceksiniz."],\n'
        '  testSender: ["Чтобы отправлять тесты, войдите как участник Академии (регистрация по приглашению).","Test göndərmək üçün Akademiyanın iştirakçısı kimi daxil olun (dəvət keçidi ilə qeydiyyat).","To send tests, sign in as an Academy participant (registration by invitation).","Test göndermek için Akademi katılımcısı olarak giriş yapın (davetle kayıt)."],\n'
        '  resultsOnlineOnly: ["В онлайн-режиме здесь показываются только настоящие ответы кандидатов.","Onlayn rejimdə burada yalnız namizədlərin real cavabları göstərilir.","Online, only real candidate answers are shown here.","Çevrimiçi modda burada yalnızca adayların gerçek cevapları gösterilir."],\n'
        '  middleName: ["Отчество"',
    ),
    (
        'function lessonMaterials(key) {',
        r"""const webCache={};
function onlineRefresh(key,path,map){
  if(!online) return;
  const c=webCache[key];
  if(c&&(c.busy||Date.now()-c.at<8000)) return;
  webCache[key]={busy:true,at:Date.now()};
  callApi(path,undefined,deviceKey(activeMember())).then(d=>{web[key]=map(d);}).catch(()=>{}).finally(()=>{
    webCache[key]={busy:false,at:Date.now()};
    const h=new URLSearchParams(location.hash.slice(1));
    if(['results','dashboard','tests'].includes(state.active)&&!['take','ref','invite','access','owner-profile','registered'].some(k=>h.has(k))&&!document.getElementById('overlay').innerHTML) render();
  });
}
const testNameRu=id=>(initialTests.find(t=>t.id===Number(id))||{}).name||'';
function visibleResults(){
  if(!online) return state.results.filter(r=>currentOwner(r));
  onlineRefresh('results','test-results',d=>d.rows.map(r=>({id:'s'+r.id,token:'',testId:r.testId,testName:testNameRu(r.testId),reel:r.reel||0,name:r.name,phone:r.phone,
    answers:r.answers.map(a=>({question:a.question,option:a.option,score:a.score})),score:r.score,max:r.max,owner:'',created:r.createdAt})).reverse());
  return web.results||[];
}
function myTestLinks(){
  if(!online) return state.testLinks.filter(link=>state.role==='admin'||link.owner===state.currentUser);
  onlineRefresh('testLinks','test-links',d=>d.rows.map(r=>({token:r.token,testId:r.testId,owner:memberName(activeMember()||{})||'—',created:r.createdAt,used:r.used})).reverse());
  return web.testLinks||[];
}
function findTestLink(token){return state.testLinks.find(link=>link.token===token)||(web.serverLinks&&web.serverLinks.get(token));}
function loadServerTake(token){
  web.serverLinks=web.serverLinks||new Map(); web.badTakes=web.badTakes||new Set();
  if(web.takePending!==token){
    web.takePending=token;
    callApi('test-take?token='+encodeURIComponent(token))
      .then(d=>web.serverLinks.set(token,{token,testId:d.testId,used:d.used,reel:d.reel||0,server:true}))
      .catch(()=>web.badTakes.add(token))
      .finally(()=>{web.takePending=null;if(new URLSearchParams(location.hash.slice(1)).get('take')===token) render();});
  }
  document.getElementById('overlay').innerHTML='';
  document.getElementById('app').innerHTML=`<div class="page-take"><div class="takebox"><p role="status">${esc(ui('loading'))}</p></div></div>`;
}
async function createServerTestLink(id,takeNow){
  const t=getTest(id);
  if(!t?.active) return toast('Тест пока недоступен');
  let token;
  try{token=(await callApi('test-links',{testId:id,requestKey:uid()},deviceKey(activeMember()))).token;}
  catch(e){return toast(ui(e.message==='restricted'?'testSender':(Object.hasOwn(uiText,e.message)?e.message:'serviceError')));}
  web.testLinks=[...(web.testLinks||[]),{token,testId:id,owner:memberName(activeMember()||{})||'—',created:new Date().toISOString(),used:false}];
  if(takeNow){closeModal();location.hash='take='+token;return;}
  const url=livePage('#take='+encodeURIComponent(token));
  if(state.active==='tests') render();
  showModal('Ссылка кандидату · '+t.name,`<p class="muted small">${esc(ui('testLinkHint'))}</p><div class="linktext">${esc(url)}</div>`,
    `<button class="btn ghost" onclick="copyText('${esc(url)}')">Копировать ссылку</button><button class="btn" onclick="closeModal();location.hash='take=${token}'">Протестировать →</button>`);
}
async function submitServerTest(form,d,l,t,token){
  const button=form.querySelector('[type=submit]');
  if(button.disabled) return;
  button.disabled=true;
  const az=x=>(FULL_I18N[x]&&FULL_I18N[x].az)||'';
  const picks=t.questions.map((q,i)=>d.answers[i]);
  const texts=t.questions.map((q,i)=>({q:q.text,o:q.opts[d.answers[i]],qAz:az(q.text),oAz:az(q.opts[d.answers[i]])}));
  try{await callApi('test-submit',{token,picks,texts,name:form.name.value.trim(),phone:form.phone.value.trim(),consent:true,lang:state.lang});}
  catch(e){if(e.message!=='inviteUsed'){button.disabled=false;return toast(ui(Object.hasOwn(uiText,e.message)?e.message:'serviceError'));}}
  l.used=true;window.__answerDraft=null;
  if(webCache.results) webCache.results.at=0;
  renderPublicTake(token);
}
function lessonMaterials(key) {""",
    ),
    ('state.testLinks.find(x=>x.token===token)', 'findTestLink(token)', 2),
    ('function renderPublicTake(token){let l=findTestLink(token);',
     'function renderPublicTake(token){if(online&&!findTestLink(token)&&!(web.badTakes&&web.badTakes.has(token)))return loadServerTake(token);let l=findTestLink(token);'),
    ("if(answers.some(a=>a.option===undefined))return toast('Не все вопросы заполнены');",
     "if(answers.some(a=>a.option===undefined))return toast('Не все вопросы заполнены');if(l.server)return submitServerTest(form,d,l,t,token);"),
    ('function createTestLink(id,takeNow=false){let t=getTest(id);',
     'function createTestLink(id,takeNow=false){if(online)return createServerTestLink(id,takeNow);let t=getTest(id);'),
    ('state.results.filter(currentOwner)', 'visibleResults()', 2),
    ('state.results.find(x=>x.id===id&&currentOwner(x))', 'visibleResults().find(x=>x.id===id)', 2),
    ("state.testLinks.filter(l=>state.role==='admin'||l.owner===state.currentUser)", 'myTestLinks()'),
    ('state.testLinks.length?`<div class="tablewrap">', 'myTestLinks().length?`<div class="tablewrap">'),
    ('<p class="small muted">Ссылки работают только для пользователей этого браузера, пока не подключён сервер.</p>',
     "${online?'':'<p class=\"small muted\">Ссылки работают только для пользователей этого браузера, пока не подключён сервер.</p>'}"),
    ('function makeDemoResult(){', "function makeDemoResult(){if(online)return toast(ui('resultsOnlineOnly'));"),
    # 8. "Products" shows the official TTS International catalogue embedded in the page, in the Academy's language.
    (
        '  middleName: ["Отчество"',
        '  productsCatalog: ["Открыть каталог в новой вкладке","Kataloqu yeni vərəqdə aç","Open the catalogue in a new tab","Kataloğu yeni sekmede aç"],\n'
        '  productsCatalogTitle: ["Каталог продукции TTS International","TTS International məhsul kataloqu","TTS International product catalogue","TTS International ürün kataloğu"],\n'
        '  middleName: ["Отчество"',
    ),
    (
        'function renderProducts(){',
        r"""const PRODUCTS_URL=((window.ACADEMY_CONFIG&&window.ACADEMY_CONFIG.productsUrl)||'https://catalog.tts.international/tr/ru').replace(/\/+$/,'');
// The catalogue lives at /<region>/<language>; follow the Academy language (ru, az, en, tr).
function productsCatalogUrl(){
  const lang=['ru','az','en','tr'].includes(state.lang)?state.lang:'ru';
  return /\/(ru|az|en|tr)$/.test(PRODUCTS_URL)?PRODUCTS_URL.replace(/\/(ru|az|en|tr)$/,'/'+lang):PRODUCTS_URL;
}
// Online, the catalogue is served by the Academy at /catalog/... in the Academy colours (with full Azerbaijani).
// Ukrainian and Georgian exist only there: the Academy builds them from the Russian catalogue.
function productsEmbedUrl(){
  const url=productsCatalogUrl();
  if(!online) return url;
  try{
    let path=new URL(url).pathname;
    if(['uk','ka','uz','kk','mn','ky'].includes(state.lang)) path=path.replace(/\/ru$/,'/'+state.lang);
    return '/catalog'+path;
  }catch{return url;}
}
function renderProducts(){
  const url=productsCatalogUrl(), embed=productsEmbedUrl();
  return `<div class="products-embed-head"><h1>${esc(ui('productsCatalogTitle'))}</h1><a class="btn ghost sm" href="${esc(url)}" target="_blank" rel="noopener">${esc(ui('productsCatalog'))} ↗</a></div>
  <iframe class="products-embed" src="${esc(embed)}" title="${esc(ui('productsCatalogTitle'))}" data-preserve
    sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox allow-forms" referrerpolicy="strict-origin-when-cross-origin"></iframe>`;
}
function renderProductsOriginal(){""",
    ),
    (
        '</style>',
        '.products-embed-head{display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;margin-bottom:14px}'
        '.products-embed-head h1{margin:0}'
        '.products-embed{display:block;width:100%;height:calc(100vh - 170px);min-height:560px;border:1px solid var(--line);border-radius:17px;background:#fff}'
        '@media (max-width:750px){.products-embed{height:calc(100vh - 230px);min-height:480px;border-radius:12px}}\n</style>',
    ),
    # 9. Sharing a report: in-page confirmation instead of the browser's confirm() dialog.
    (
        '  middleName: ["Отчество"',
        '  shareAsk: ["Отправить ответы и баллы кандидата в {app}? Убедитесь, что получатель имеет право видеть эти данные.","Namizədin cavabları və balları {app} vasitəsilə göndərilsin? Alıcının bu məlumatları görməyə icazəsi olduğuna əmin olun.","Send the candidate’s answers and scores via {app}? Make sure the recipient may see this data.","Adayın cevapları ve puanları {app} ile gönderilsin mi? Alıcının bu verileri görme yetkisi olduğundan emin olun."],\n'
        '  shareSend: ["Отправить","Göndər","Send","Gönder"],\n'
        '  middleName: ["Отчество"',
    ),
    (
        "if(!confirm('Отправить выбранные ответы и баллы кандидата во внешний мессенджер? Убедитесь, что получатель имеет право видеть эти данные.'))return;",
        "if(window.__shareOk!==id+service)return askShare(id,service);window.__shareOk=null;",
    ),
    (
        'function lessonMaterials(key) {',
        r"""function askShare(id,service){
  const app=service==='whatsapp'?'WhatsApp':'Telegram';
  document.getElementById('share-confirm')?.remove();
  const box=document.createElement('div');
  box.id='share-confirm';box.className='note share-confirm';box.setAttribute('role','alertdialog');
  box.innerHTML=`<div>${esc(ui('shareAsk').replace('{app}',app))}</div><div class="share-actions"><button type="button" class="btn ghost sm" id="share-no">${esc(ui('cancel'))}</button><button type="button" class="btn sm ${service==='whatsapp'?'mint':''}" id="share-yes">${esc(ui('shareSend'))} · ${app}</button></div>`;
  const body=document.querySelector('.modal .modalbody')||document.getElementById('app');
  body.append(box);box.scrollIntoView({block:'nearest',behavior:'smooth'});
  document.getElementById('share-no').onclick=()=>box.remove();
  const yes=document.getElementById('share-yes');yes.focus();
  yes.onclick=()=>{box.remove();window.__shareOk=id+service;shareResult(id,service);};
}
function lessonMaterials(key) {""",
    ),
    (
        '</style>',
        '.share-confirm{display:grid;gap:12px;border-left-color:var(--teal)}.share-actions{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}\n</style>',
    ),
    # 10. Results: filter by test (all / compliance / final); demo button only in the local demo.
    (
        '  middleName: ["Отчество"',
        '  allTests: ["Все тесты","Bütün testlər","All tests","Tüm testler"],\n'
        '  resultsFilter: ["Фильтр по тесту","Test üzrə filtr","Filter by test","Teste göre filtre"],\n'
        '  noResultsForTest: ["По этому тесту пока нет результатов.","Bu test üzrə hələ nəticə yoxdur.","No results for this test yet.","Bu test için henüz sonuç yok."],\n'
        '  middleName: ["Отчество"',
    ),
    (
        'function renderResults(){let rs=visibleResults();',
        "function setResultsFilter(k){window.__resultsFilter=k;try{sessionStorage.setItem('academy:resultsFilter',k);}catch{}render();}\n"
        "function resultsFilterBar(all){\n"
        "  let rf=window.__resultsFilter;if(!rf){try{rf=sessionStorage.getItem('academy:resultsFilter');}catch{}}rf=['1','2'].includes(rf)?rf:'all';window.__resultsFilter=rf;\n"
        "  const n=k=>k==='all'?all.length:all.filter(r=>String(r.testId)===k).length;\n"
        "  return `<div class=\"results-filter\" role=\"group\" aria-label=\"${esc(ui('resultsFilter'))}\">${[['all',ui('allTests')],['1',testNameRu(1)],['2',testNameRu(2)]].map(([k,l])=>\n"
        "    `<button type=\"button\" class=\"filter-btn ${rf===k?'active':''}\" aria-pressed=\"${rf===k}\" onclick=\"setResultsFilter('${k}')\">${esc(l)}<span class=\"count\" data-preserve>${n(k)}</span></button>`).join('')}</div>`;\n"
        "}\n"
        "function renderResults(){const all=visibleResults();const bar=resultsFilterBar(all);const rf=window.__resultsFilter;let rs=rf==='all'?all:all.filter(r=>String(r.testId)===rf);",
    ),
    (
        '<div class="card"><div class="row"><h2>${esc(tx(\'recent\'))}</h2><button class="btn ghost sm" onclick="makeDemoResult()">+ Создать учебный пример</button></div>${rs.length?',
        '<div class="card"><div class="row card-head"><h2>${esc(tx(\'recent\'))}</h2>${online?\'\':\'<button class="btn ghost sm" onclick="makeDemoResult()">+ Создать учебный пример</button>\'}</div>${bar}${rs.length?',
    ),
    (
        ":'<div class=\"empty\">Нет результатов. Для проверки можно создать «Учебный пример» без персональных данных.</div>'}</div>`}",
        ":(all.length?`<div class=\"empty\">${esc(ui('noResultsForTest'))}</div>`:'<div class=\"empty\">Нет результатов. Для проверки можно создать «Учебный пример» без персональных данных.</div>')}</div>`}",
    ),
    # 11. Symmetry: contact stats in three equal columns.
    (
        '<div class="grid"><div class="card stat"><label>Контактов</label>',
        '<div class="grid grid-3"><div class="card stat"><label>Контактов</label>',
    ),
    (
        '</style>',
        r"""/* Symmetry fixes */
.topcontrols{gap:8px;align-items:center}
.topcontrols .pill,.topcontrols select{height:40px;box-sizing:border-box;margin:0}
.topcontrols .pill{border-radius:10px;padding:0 14px;font-size:12px;justify-content:center}
.topcontrols select{width:auto;padding:0 12px;border-radius:10px;font-size:14px}
.card>.row,.card-head{margin-bottom:14px;align-items:center}
.card>.row h2,.card-head h2{margin:0}
.grid.grid-3{grid-template-columns:repeat(3,minmax(0,1fr))}
.results-filter{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 16px}
.filter-btn{display:inline-flex;align-items:center;gap:8px;height:38px;padding:0 14px;border-radius:10px;border:1px solid var(--line);background:#fff;color:var(--teal-ink);font:inherit;font-size:13px;font-weight:700;cursor:pointer}
.filter-btn:hover{background:var(--teal-wash)}
.filter-btn.active{background:var(--teal-action);border-color:var(--teal-action);color:#fff}
.filter-btn .count{min-width:22px;height:22px;padding:0 6px;border-radius:99px;background:var(--teal-soft);color:var(--teal-ink);font-size:12px;display:inline-flex;align-items:center;justify-content:center}
.filter-btn.active .count{background:#ffffff2e;color:#fff}
.filter-btn:focus-visible{outline:3px solid var(--teal-action);outline-offset:2px}
/* contact rows: name on top, the two actions side by side and equal */
.priority-leading{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-areas:"name name" "rate del";gap:8px;align-items:center}
.priority-identity{display:contents!important}
.priority-name{grid-area:name}
.btn.priority-rate{grid-area:rate}
.remove-contact{grid-area:del}
.btn.priority-rate,.remove-contact{width:100%;min-height:40px;margin:0;justify-content:center;display:inline-flex;align-items:center}
/* page headers: title block and its action aligned to the top line everywhere */
.row:has(>div>h1){align-items:flex-start}
.row:has(>div>h1)>.btn{margin-top:2px}
/* academy: 6 intro steps and 27 modules both divide evenly into three columns */
.lesson-grid{grid-template-columns:repeat(3,minmax(0,1fr))}
@media(max-width:1100px){.lesson-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
/* test cards: the two actions share the width equally */
.testcard .actionbar .btn{flex:1 1 0;justify-content:center;align-items:center;display:inline-flex;text-align:center}
@media(max-width:750px){
  .lesson-grid{grid-template-columns:1fr}
  .row:has(>div>h1){margin-bottom:18px}
  .testcard .actionbar{flex-direction:column}
  .testcard .actionbar .btn{width:100%;flex:none;min-height:42px}
  .grid.grid-3{grid-template-columns:1fr}
  .topcontrols{width:100%;display:flex}
  .topcontrols select:last-child{flex:1;min-width:0}
  .row:has(>div>h1){flex-direction:column;align-items:stretch}
  .row:has(>div>h1)>.btn{width:100%;justify-content:center;display:inline-flex}
  .results-filter{display:grid;grid-template-columns:1fr}
  .filter-btn{justify-content:space-between}
}
</style>""",
    ),
    # 12. Translations missing in the original (forms, dialogs, half-translated phrases).
    (
        'Object.assign(FULL_I18N, finalTestTranslations);',
        'Object.assign(FULL_I18N, finalTestTranslations);\nconst I18N_ADDITIONS = {"Сохранить контакт": {"az": "Kontaktı yadda saxla", "en": "Save contact", "tr": "Kişiyi kaydet"}, "Сохранить событие": {"az": "Tədbiri yadda saxla", "en": "Save event", "tr": "Etkinliği kaydet"}, "Отправить заявку →": {"az": "Cavabları göndər →", "en": "Submit answers →", "tr": "Cevapları gönder →"}, "Завершить ответы": {"az": "Cavabları tamamla", "en": "Finish answers", "tr": "Cevapları tamamla"}, "Готовность разделов": {"az": "Bölmələrin hazırlığı", "en": "Section readiness", "tr": "Bölümlerin hazırlığı"}, "Для PDF используйте печать браузера и сохранение как PDF.": {"az": "PDF üçün brauzerin çap pəncərəsində «PDF kimi saxla» seçin.", "en": "To get a PDF, open the browser’s print dialog and choose “Save as PDF”.", "tr": "PDF için tarayıcının yazdırma penceresinde «PDF olarak kaydet»i seçin."}, "· в разработке": {"az": "· hazırlanır", "en": "· in development", "tr": "· geliştiriliyor"}, "Контакт:": {"az": "Kontakt:", "en": "Contact:", "tr": "Kişi:"}, "· вопрос 1 из 4 ·": {"az": "· sual 1 / 4 ·", "en": "· question 1 of 4 ·", "tr": "· soru 1 / 4 ·"}, "· вопрос 2 из 4 ·": {"az": "· sual 2 / 4 ·", "en": "· question 2 of 4 ·", "tr": "· soru 2 / 4 ·"}, "· вопрос 3 из 4 ·": {"az": "· sual 3 / 4 ·", "en": "· question 3 of 4 ·", "tr": "· soru 3 / 4 ·"}, "· вопрос 4 из 4 ·": {"az": "· sual 4 / 4 ·", "en": "· question 4 of 4 ·", "tr": "· soru 4 / 4 ·"}, "Ваше имя": {"az": "Adınız", "en": "Your name", "tr": "Adınız"}, "Встреча с кандидатом": {"az": "Namizədlə görüş", "en": "Meeting with a candidate", "tr": "Adayla görüşme"}, "Анкета кандидата": {"az": "Namizədin anketi", "en": "Candidate form", "tr": "Aday formu"}, "Вернуться": {"az": "Geri qayıt", "en": "Go back", "tr": "Geri dön"}, "Выберите один наиболее подходящий ответ. Баллы видит только отправитель теста.": {"az": "Ən uyğun bir cavabı seçin. Balları yalnız testi göndərən şəxs görür.", "en": "Choose the one answer that fits you best. Only the person who sent the test sees the scores.", "tr": "Size en uygun tek cevabı seçin. Puanları yalnızca testi gönderen kişi görür."}, "Выберите описание, соответствующее вашей оценке. Нажатие на звезду сразу сохраняет ответ.": {"az": "Qiymətinizə uyğun təsviri seçin. Ulduza klik cavabı dərhal yadda saxlayır.", "en": "Choose the description that matches your rating. Clicking a star saves the answer immediately.", "tr": "Değerlendirmenize uyan açıklamayı seçin. Yıldıza tıklamak cevabı hemen kaydeder."}, "Далее →": {"az": "İrəli →", "en": "Next →", "tr": "İleri →"}, "Дата и время *": {"az": "Tarix və saat *", "en": "Date and time *", "tr": "Tarih ve saat *"}, "Демонстрационный тест. Не используйте для передачи реальных персональных данных через разные устройства.": {"az": "Demo test. Real şəxsi məlumatları cihazlar arasında ötürmək üçün istifadə etməyin.", "en": "Demo test. Do not use it to send real personal data between devices.", "tr": "Demo test. Gerçek kişisel verileri cihazlar arasında aktarmak için kullanmayın."}, "Для отправки настоящему кандидату на другом устройстве необходима серверная версия.": {"az": "Başqa cihazdakı real namizədə göndərmək üçün server versiyası lazımdır.", "en": "Sending the link to a real candidate on another device requires the server version.", "tr": "Bağlantıyı başka bir cihazdaki gerçek adaya göndermek için sunucu sürümü gerekir."}, "Заметка": {"az": "Qeyd", "en": "Note", "tr": "Not"}, "Имя *": {"az": "Ad *", "en": "Name *", "tr": "Ad *"}, "Имя кандидата *": {"az": "Namizədin adı *", "en": "Candidate’s name *", "tr": "Adayın adı *"}, "Копировать": {"az": "Kopyala", "en": "Copy", "tr": "Kopyala"}, "Копировать ссылку": {"az": "Keçidi kopyala", "en": "Copy link", "tr": "Bağlantıyı kopyala"}, "Название *": {"az": "Başlıq *", "en": "Title *", "tr": "Başlık *"}, "Общий балл": {"az": "Ümumi bal", "en": "Total score", "tr": "Toplam puan"}, "Остался последний шаг — оставить контактные данные для связи.": {"az": "Son addım qaldı — əlaqə üçün məlumatlarınızı yazın.", "en": "One last step: leave your contact details.", "tr": "Son bir adım kaldı: iletişim bilgilerinizi bırakın."}, "Отчёт →": {"az": "Hesabat →", "en": "Report →", "tr": "Rapor →"}, "Пример (учебные данные)": {"az": "Nümunə (tədris məlumatları)", "en": "Example (training data)", "tr": "Örnek (eğitim verileri)"}, "Протестировать →": {"az": "Özün yoxla →", "en": "Try it yourself →", "tr": "Kendin dene →"}, "Следующий →": {"az": "Növbəti →", "en": "Next →", "tr": "Sonraki →"}, "Создан учебный отчёт для проверки интерфейса": {"az": "İnterfeysi yoxlamaq üçün tədris hesabatı yaradıldı", "en": "A training report was created to check the interface", "tr": "Arayüzü denemek için bir eğitim raporu oluşturuldu"}, "Создана ссылка на прохождение": {"az": "Keçid yaradıldı:", "en": "A link was created for", "tr": "Bağlantı oluşturuldu:"}, "В этой демоверсии она работает лишь в браузере с текущими данными.": {"az": "Bu demo versiyada keçid yalnız mövcud məlumatları olan bu brauzerdə işləyir.", "en": "In this demo it only works in this browser with the current data.", "tr": "Bu demo sürümde bağlantı yalnızca mevcut verilerin bulunduğu bu tarayıcıda çalışır."}, "Телефон или контакт для связи *": {"az": "Telefon və ya digər əlaqə vasitəsi *", "en": "Phone or other contact *", "tr": "Telefon veya diğer iletişim bilgisi *"}, "Я согласен(на) передать ответы и контактные данные отправителю ссылки для обратной связи.": {"az": "Cavablarımın və əlaqə məlumatlarımın mənimlə əlaqə saxlamaq üçün keçidi göndərən şəxsə ötürülməsinə razıyam.", "en": "I agree that my answers and contact details will be passed to the person who sent the link so that they can contact me.", "tr": "Cevaplarımın ve iletişim bilgilerimin, benimle iletişime geçmesi için bağlantıyı gönderen kişiye iletilmesini kabul ediyorum."}, "← Назад": {"az": "← Geri", "en": "← Back", "tr": "← Geri"}};\nObject.assign(FULL_I18N, I18N_ADDITIONS);',
    ),
    (
        '<span class="chip">${rated.length} оценены</span>',
        '<span class="chip"><span data-preserve>${rated.length}</span> оценены</span>',
    ),
    (
        '<div class="footer" style="margin-top:25px">Демонстрационный тест. Не используйте для передачи реальных персональных данных через разные устройства.</div>',
        "${online?'':'<div class=\"footer\" style=\"margin-top:25px\">Демонстрационный тест. Не используйте для передачи реальных персональных данных через разные устройства.</div>'}",
    ),
    # 13. Translation review corrections.
    (
        'Object.assign(FULL_I18N, I18N_ADDITIONS);',
        'Object.assign(FULL_I18N, I18N_ADDITIONS);' + '\n// Translation review corrections (all four languages)\nfor (const [ru, langs] of Object.entries({"Я систематизирую обучение (заметки, цели, обратная связь); я инвестирую в себя каждый день.": {"az": "Öyrənməni sistemləşdirirəm (qeydlər, məqsədlər, rəy); hər gün özümə sərmayə qoyuram."}, "Сомневаюсь": {"az": "Tərəddüd edirəm."}, "Деньги развращают меня, мне сложно ими управлять.": {"az": "Pul məni korlayar; onu idarə etməkdə çətinlik çəkirəm."}, "Честно говоря, это, возможно, не для меня.": {"az": "Düzünü desəm, bu iş mənə uyğun olmaya bilər."}, "Я беру ответственность на себя": {"az": "Məsuliyyəti üzərimə götürürəm"}, "Я регулярно откладываю небольшие суммы; создаю подушку безопасности на 3–6 месяцев.": {"tr": "Düzenli olarak küçük miktarlar biriktiriyorum; 3–6 aylık bir acil durum fonu oluşturuyorum."}, "Понимание бизнес-встречи, интерес, цели и готовность к действиям.": {"tr": "İş görüşmesini anlama, ilgi, hedefler ve harekete geçmeye hazırlık."}, "Я создаю широкий круг общения и активно его использую": {"tr": "Geniş bir çevre oluşturur ve onu aktif olarak kullanırım"}, "Готовность": {"tr": "Hazırlık"}, "Готовность к переменам": {"tr": "Değişime hazırlık"}, "Близость × потенциал × готовность": {"tr": "Yakınlık × potansiyel × hazırlık"}, "Приоритет учитывает близость (вопросы 1 и 2), потенциал (3) и готовность (4).": {"tr": "Öncelik; yakınlığı (1–2. sorular), potansiyeli (3) ve hazırlığı (4) dikkate alır."}, "Итоговый тест": {"tr": "Final testi"}, "Пока нет созданных ссылок": {"az": "Hələ keçid yaradılmayıb"}, "Вставьте ссылки на свои видео. Сохраняются только в текущем браузере в демоверсии.": {"az": "Video keçidlərini daxil edin. Demoda onlar yalnız bu brauzerdə saxlanılır."}, "Save ссылки на видео": {"az": "Video keçidlərini saxla"}, "Реферальные ссылки TTS": {"az": "TTS referal keçidləri"}, "Предусмотрено два типа: регистрация в бинарной структуре и маркетплейс. Настоящие ссылки будут подключены после согласования API TTS.": {"az": "İki növ nəzərdə tutulub: binar strukturda qeydiyyat və marketpleys. Real keçidlər TTS API razılaşdırıldıqdan sonra qoşulacaq."}, "Создать ссылку": {"az": "Keçid yarat"}, "Версия прототипа · 0.1": {"az": "Prototip versiyası · 0.1", "en": "Prototype version · 0.1", "tr": "Prototip sürümü · 0.1"}})) FULL_I18N[ru] = Object.assign({}, FULL_I18N[ru] || {}, langs);\nuiText.socials[1] = \'Messencerlər və sosial şəbəkələr\';\nuiText.optional[1] = \'İstəyə bağlı\';\nuiText.back[1] = \'Kabinetə qayıt\';\nuiText.finalTest[3] = \'Final testi\';\nuiText.cabinetFooter = [\'Регистрации и результаты тестов хранятся в общей базе. Контакты и календарь хранятся в этом браузере.\',\n  \'Qeydiyyatlar və test nəticələri ümumi bazada saxlanılır. Əlaqələr və təqvim bu brauzerdə saxlanılır.\',\n  \'Registrations and test results are stored in the shared database. Contacts and calendar entries are stored in this browser.\',\n  \'Kayıtlar ve test sonuçları ortak veritabanında saklanır. Kişiler ve takvim bu tarayıcıda saklanır.\'];\nuiText.localFooter[1] = \'Onlayn qeydiyyat və ümumi baza Akademiyanın saytında açılır. Demo məlumatları bu brauzerdə saxlanılır.\';\nT.az.responses = \'Alınan anketlər\';\nT.az.slogan = \'Öyrənirik · Fəaliyyət göstəririk · İnkişaf edirik\';\nT.az.newCandidate = \'Namizəd üçün keçid yarat\';\npreparatory[3].names[3] = \'Final testi\';\nmoduleTitles[1][3] = \'Ağ pazarlamanın gücü\';\nCOMPANY_CONTENT.az.marketSub = \'Karyera səviyyələri, paketlər, binar faizlər və referal keçidləri\';\nCOMPANY_CONTENT.az.links = \'İki referal keçidi\';\nCOMPANY_CONTENT.az.link1 = \'1-ci keçid — biznes strukturunun qurulması (binar)\';\nCOMPANY_CONTENT.az.link2 = \'2-ci keçid — marketpleysdə alışlar; keçid vasitəsilə edilən alışlardan 25% mükafat\';\n',
    ),
    # 14. Rewards plan page (replaces the marketing plan), renamed everywhere; contacts: list rating.
    #     The page code and styles live in tools/patches/rewards_plan.{js,css}.
    (
        'function renderPage(){',
        (ROOT / 'tools' / 'patches' / 'rewards_plan.js').read_text(encoding='utf-8') + '\nfunction renderPage(){',
    ),
    (
        'function renderMarketing(){\n const t=COMPANY_CONTENT',
        'function renderMarketingOriginal(){\n const t=COMPANY_CONTENT',
    ),
    (
        'function contactPriority(c){if(!contactReady(c))return -1;const f=contactFactors(c);return f.closeness*f.potential*f.readiness}',
        'const CONTACT_POINTS=[0,1,3,6,10,15];function contactPoints(v){return CONTACT_POINTS[v]||0}'
        'function contactPriority(c){if(!contactReady(c))return -1;return c.stars.reduce((a,v)=>a+contactPoints(v),0)}',
    ),
    (
        "  if(rank<25)return {name:'Зелёный',kind:'green'};\n  if(rank<50)return {name:'Бирюзовый',kind:'teal'};\n  if(rank<75)return {name:'Жёлтый',kind:'yellow'};\n  return {name:'Красный',kind:'red'};",
        "  const rated=state.contacts.filter(x=>currentOwner(x)&&contactReady(x)).length||1;\n  const g=Math.min(3,Math.floor(rank*4/rated));\n  return [{name:'Зелёный',kind:'green'},{name:'Бирюзовый',kind:'teal'},{name:'Жёлтый',kind:'yellow'},{name:'Красный',kind:'red'}][g];",
    ),
    (
        "    ['Близость', rated ? factors.closeness.toFixed(1) + ' ★' : '—'],\n    ['Потенциал', rated ? factors.potential + ' ★' : '—'],\n    ['Готовность', rated ? factors.readiness + ' ★' : '—']",
        "",   # no «Ответы» column (the stars stay in the evaluation; the user found the column unnecessary)
    ),
    (
        '<th scope="col">Близость</th><th scope="col">Потенциал</th><th scope="col">Готовность</th>',
        '',
    ),
    (
        '<p class="lead">Сначала добавьте контакты, затем оцените каждого по четырём вопросам. Выбирайте от 1 до 5 звёзд; оценка сохраняется сразу.</p></div><button class="btn" onclick="addContact()">+ ${esc(tx(\'newContact\'))}</button></div>',
        '<p class="lead">${esc(cl(\'lead\'))}</p></div><div class="contacts-actions"><button class="btn ghost" onclick="addContact()">+ ${esc(tx(\'newContact\'))}</button><button class="btn" id="rateList" onclick="startListEvaluation()" ${items.length?\'\':\'disabled\'}>${esc(cl(\'evalList\'))}</button></div></div>',
    ),
    (
        '<label>Модель приоритета</label><strong style="font-size:16px">Близость × потенциал × готовность</strong>',
        '<label>${esc(cl(\'statModel\'))}</label><strong style="font-size:16px">${esc(cl(\'statModelVal\'))}</strong>',
    ),
    (
        'render();evaluateContact(c.id);toast(',
        'render();toast(',
    ),
    (
        'с учётом условий маркетинг-плана.", "Marketinq planının şərtlərinə uyğun olaraq',
        'с учётом условий плана вознаграждения.", "Mükafatlandırma planının şərtlərinə uyğun olaraq',
    ),
    # 14b. Column labels of the contacts table.
    (
        'Object.assign(FULL_I18N, I18N_ADDITIONS);',
        'Object.assign(FULL_I18N, I18N_ADDITIONS);\nFULL_I18N["Ответы"]={az:"Cavablar",en:"Answers",tr:"Cevaplar"};FULL_I18N["Баллы"]=FULL_I18N["Баллы"]||{az:"Ballar",en:"Points",tr:"Puanlar"};',
    ),
    # 15. Contacts note (rank groups by quarter) and rewards plan / contacts styles.
    (
        '<div class="note section"><span class="rank-dot rank-green" aria-hidden="true"></span> Зелёный — места 1–25 &nbsp; <span class="rank-dot rank-teal" aria-hidden="true"></span> Бирюзовый — 26–50 &nbsp; <span class="rank-dot rank-yellow" aria-hidden="true"></span> Жёлтый — 51–75 &nbsp; <span class="rank-dot rank-red" aria-hidden="true"></span> Красный — 76–100. Группы зависят от <b>места в рейтинге</b>, а не от фиксированного количества звёзд. Неоценённые контакты помещаются в конец без цвета. Приоритет учитывает близость (вопросы 1 и 2), потенциал (3) и готовность (4).</div>',
        '<div class="note section"><div class="contacts-groups">${cl(\'g\').map((g,i)=>`<span><span class="rank-dot rank-${[\'green\',\'teal\',\'yellow\',\'red\'][i]}" aria-hidden="true"></span> ${esc(g)}</span>`).join(\'\')}</div>${esc(cl(\'note\'))}</div>',
    ),
    (
        '</style>',
        (ROOT / 'tools' / 'patches' / 'rewards_plan.css').read_text(encoding='utf-8'),
    ),
    # 16. Lesson covers from the admin panel; uploaded videos play inside the page with the cover as poster.
    (
        'function renderLesson(item,isModule) {',
        '\n// ---- Lesson covers (uploaded in the admin panel) and the in-page video player ----\nfunction coverOf(l){\n  const c=(l&&l.covers)||{};\n  return c[state.lang]||c.en||(l&&l.cover)||\'\';\n}\nfunction lessonCover(key,item){\n  const l=(web.lessons||{})[key]||{}, url=state.videoLinks[key]||\'\', cover=coverOf(l);\n  if(!cover) return item&&item.testId?`<div class="lesson-cover lesson-cover-test" aria-hidden="true"><span class="lesson-cover-icon">✓</span><b>${esc(lessonName(item))}</b></div>`:\'\';\n  const img=`<img src="${esc(new URL(cover,location.href).href)}" alt="" loading="lazy" decoding="async">`;\n  return /^https?:\\/\\//i.test(url)\n    ? `<button type="button" class="lesson-cover" onclick="openLessonVideo(\'${esc(key)}\')" aria-label="${esc(ui(\'video\'))}">${img}<span class="lesson-play" aria-hidden="true">▶</span></button>`\n    : `<div class="lesson-cover">${img}</div>`;\n}\nfunction openLessonVideo(key){\n  const url=state.videoLinks[key]||\'\';\n  if(!/^https?:\\/\\//i.test(url)) return;\n  let own=false; try{ const u=new URL(url); own=u.origin===location.origin&&u.pathname.startsWith(\'/media/\'); }catch{}\n  if(!own){ window.open(url,\'_blank\',\'noopener\'); return; }\n  const l=(web.lessons||{})[key]||{}, item=[...preparatory,...modules].find(x=>x.key===key);\n  const poster=coverOf(l)?` poster="${esc(new URL(coverOf(l),location.href).href)}"`:\'\';\n  showModal(item?lessonName(item):ui(\'video\'),`<video class="lesson-video" controls playsinline preload="metadata" controlsList="nodownload" oncontextmenu="return false"${poster} src="${esc(url)}"></video>`);\n}\n' + 'function renderLesson(item,isModule) {',
    ),
    (
        '<article class="lesson ${done?\'lesson-done\':\'\'}"><span class="lesson-no">',
        '<article class="lesson ${done?\'lesson-done\':\'\'}">${lessonCover(item.key,item)}<span class="lesson-no">',
    ),
    (
        "/^(https?):\\/\\//i.test(url || '') ? `<a class=\"btn sm ghost\" href=\"${esc(url)}\" target=\"_blank\" rel=\"noopener noreferrer\">${esc(ui('video'))}</a>` : '';",
        "/^(https?):\\/\\//i.test(url || '') ? `<button type=\"button\" class=\"btn sm ghost\" onclick=\"openLessonVideo('${item.key}')\">${esc(ui('video'))}</button>` : '';",
    ),
    (
        '</style>',
        '.lesson-cover{display:block;position:relative;margin:-16px -16px 14px;padding:0;border:0;background:var(--teal-wash);aspect-ratio:16/9;border-radius:13px 13px 0 0;overflow:hidden;width:calc(100% + 32px)}\nbutton.lesson-cover{cursor:pointer}\n.lesson-cover img{display:block;width:100%;height:100%;object-fit:cover;transition:transform .25s}\nbutton.lesson-cover:hover img{transform:scale(1.03)}\n.lesson-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:54px;height:54px;border-radius:50%;background:#00747ce6;color:#fff;display:grid;place-items:center;font-size:20px;box-shadow:0 8px 24px #00303340;padding-left:4px}\nbutton.lesson-cover:focus-visible{outline:3px solid var(--teal-action);outline-offset:2px}\n.lesson-video{display:block;width:100%;max-height:70vh;border-radius:12px;background:#000}\n.lesson-cover-test{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px;background:linear-gradient(135deg,var(--teal) 0%,var(--teal-action) 55%,var(--teal-deep) 100%);color:#fff;text-align:center;padding:16px}\n.lesson-cover-test b{font-size:17px;line-height:1.25}\n.lesson-cover-icon{width:48px;height:48px;border-radius:50%;background:#ffffff2e;display:grid;place-items:center;font-size:24px;font-weight:800}\n</style>',
    ),
    # 17. Test cards in the Tests section use the covers of the two test steps.
    (
        'function renderTests(){',
        '\n// ---- Test cards show the cover of their Academy step (test 1 -> p1, test 2 -> p-final) ----\nfunction testCover(id){\n  const l=(web.lessons||{})[id===1?\'p1\':\'p-final\']||{};\n  return coverOf(l)?`<div class="test-cover"><img src="${esc(new URL(coverOf(l),location.href).href)}" alt="" decoding="async"></div>`:\'\';\n}\n' + 'function renderTests(){',
    ),
    (
        '<div class="card testcard"><div class="row">',
        '<div class="card testcard">${testCover(t.id)}<div class="row">',
    ),
    (
        '</style>',
        '.test-cover{margin:-22px -22px 18px;aspect-ratio:16/9;background:var(--teal-wash);overflow:hidden}\n.test-cover img{display:block;width:100%;height:100%;object-fit:cover}\n@media(max-width:750px){.test-cover{margin:-17px -17px 14px}}\n</style>',
    ),
    (
        "if(state.active==='academy'&&!location.hash.match(",
        "if((state.active==='academy'||state.active==='tests')&&!location.hash.match(",
    ),
    # 18. Language switch under the logo in the sidebar (as in the admin panel); removed from the top bar.
    (
        '<select aria-label="Язык" onchange="setLanguage(this.value)"><option value="ru" ${state.lang===\'ru\'?\'selected\':\'\'}>RU</option><option value="az" ${state.lang===\'az\'?\'selected\':\'\'}>AZ</option><option value="en" ${state.lang===\'en\'?\'selected\':\'\'}>EN</option><option value="tr" ${state.lang===\'tr\'?\'selected\':\'\'}>TR</option></select>',
        '',
    ),
    (
        'TTS INTERNATIONAL</div></div></div><div class="navarea">',
        'TTS INTERNATIONAL</div></div></div><div class="side-lang" role="group" aria-label="Language">${[\'ru\',\'az\',\'en\',\'tr\'].map(l=>`<button type="button" data-preserve aria-pressed="${state.lang===l}" onclick="setLanguage(\'${l}\')">${l.toUpperCase()}</button>`).join(\'\')}</div><div class="navarea">',
    ),
    (
        '</style>',
        '.side-lang{display:grid;grid-template-columns:repeat(4,1fr);gap:4px;margin:-12px 6px 18px;background:#ffffff14;border-radius:11px;padding:4px}\n.side-lang button{all:unset;cursor:pointer;text-align:center;padding:6px 0;border-radius:8px;font-size:12px;font-weight:800;letter-spacing:.05em;color:var(--side-text)}\n.side-lang button[aria-pressed=true]{background:#fff;color:var(--teal-ink)}\n.side-lang button:hover:not([aria-pressed=true]){background:#ffffff24}\n.side-lang button:focus-visible{outline:3px solid #9acfd0}\n@media(max-width:750px){.side-lang{margin:4px auto 12px;width:100%;max-width:280px}}\n</style>',
    ),
    # 19. Virtual Sponsor: chat answering from the lecture knowledge base (replaces the "in development" stub).
    (
        'function renderPage(){',
        (ROOT / 'tools' / 'patches' / 'sponsor.js').read_text(encoding='utf-8') + '\nfunction renderPage(){',
    ),
    (
        "case'sponsor':return renderLocked('Виртуальный спонсор','Персональный бот с ответами по материалам Академии. Платный модуль. Подключение AI и оплата — после согласования.');",
        "case'sponsor':return renderSponsor();",
    ),
    (
        '</style>',
        (ROOT / 'tools' / 'patches' / 'sponsor.css').read_text(encoding='utf-8'),
    ),
    # 20. (patch 20) Contacts: compact Rate / Delete buttons; cabinet top bar: no DEMO badge or demo role switch.
    (
        '<span class="pill">⚠ ${esc(online?ui(\'demoOnline\'):tx(\'demo\'))}</span>${!online||web.admin?`<select aria-label="Роль" onchange="setRole(this.value)"><option value="admin" ${state.role===\'admin\'?\'selected\':\'\'}>${esc(tx(\'adminRole\'))} · demo</option><option value="user" ${state.role===\'user\'?\'selected\':\'\'}>${esc(tx(\'userRole\'))} · demo</option></select>`:\'\'}',
        '',
    ),
    (
        '</style>',
        '.priority-leading{grid-template-columns:auto auto!important;justify-content:start!important;gap:6px!important}\n.remove-contact,.btn.priority-rate{min-height:0!important;height:24px;padding:0 10px!important;font-size:11.5px!important;width:auto!important;border-radius:7px;gap:4px}\n.remove-contact svg{width:12px;height:12px}\n.topcontrols:empty{display:none}\n</style>',
    ),
    # 21. (patch 21) Ukrainian and Georgian: the fifth and sixth interface languages.
    ("state.lang==='az'?'az-AZ':state.lang==='en'?'en-US':state.lang==='tr'?'tr-TR':'ru-RU'",
     "state.lang==='az'?'az-AZ':state.lang==='en'?'en-US':state.lang==='tr'?'tr-TR':state.lang==='uk'?'uk-UA':state.lang==='ka'?'ka-GE':state.lang==='uz'?'uz-Latn-UZ':state.lang==='kk'?'kk-KZ':state.lang==='mn'?'mn-MN':state.lang==='ky'?'ky-KG':'ru-RU'", 1),
    ("state.lang==='ru'?'ru-RU':state.lang==='az'?'az-AZ':state.lang==='tr'?'tr-TR':'en-US'",
     "state.lang==='ru'?'ru-RU':state.lang==='az'?'az-AZ':state.lang==='tr'?'tr-TR':state.lang==='uk'?'uk-UA':state.lang==='ka'?'ka-GE':state.lang==='uz'?'uz-Latn-UZ':state.lang==='kk'?'kk-KZ':state.lang==='mn'?'mn-MN':state.lang==='ky'?'ky-KG':'en-US'", 1),
    ("({ru:'ru-RU',az:'az-AZ',en:'en-GB',tr:'tr-TR'})",
     "({ru:'ru-RU',az:'az-AZ',en:'en-GB',tr:'tr-TR',uk:'uk-UA',ka:'ka-GE',uz:'uz-Latn-UZ',kk:'kk-KZ',mn:'mn-MN',ky:'ky-KG'})", 1),
    ("az: {other:'bal'}, en: {one:'point', other:'points'}, tr: {other:'puan'}",
     "az: {other:'bal'}, en: {one:'point', other:'points'}, tr: {other:'puan'}, uk: {one:'бал', few:'бали', many:'балів', other:'бала'}, ka: {other:'ქულა'}, uz: {other:'ball'}, kk: {other:'ұпай'}, mn: {other:'оноо'}, ky: {other:'упай'}", 1),
    ("{az:'Sual',en:'Question',tr:'Soru'}[l]",
     "{az:'Sual',en:'Question',tr:'Soru',uk:'Запитання',ka:'კითხვა',uz:'Savol',kk:'Сұрақ',mn:'Асуулт',ky:'Суроо'}[l]", 1),
    ('tr:`${m[1]} soru · en fazla ${m[2]} puan`}[l]',
     'tr:`${m[1]} soru · en fazla ${m[2]} puan`,uk:`${m[1]} ${ukQ(m[1])} · до ${m[2]} балів`,ka:`${m[1]} კითხვა · მაქს. ${m[2]} ქულა`,uz:`${m[1]} savol · ko‘pi bilan ${m[2]} ball`,kk:`${m[1]} сұрақ · ең көбі ${m[2]} ұпай`,mn:`${m[1]} асуулт · дээд тал нь ${m[2]} оноо`,ky:`${m[1]} суроо · эң көп ${m[2]} упай`}[l]', 1),
    ('{en:`${m[1]} questions`,az:`${m[1]} sual`,tr:`${m[1]} soru`}[l]',
     '{en:`${m[1]} questions`,az:`${m[1]} sual`,tr:`${m[1]} soru`,uk:`${m[1]} ${ukQ(m[1])}`,ka:`${m[1]} კითხვა`,uz:`${m[1]} savol`,kk:`${m[1]} сұрақ`,mn:`${m[1]} асуулт`,ky:`${m[1]} суроо`}[l]', 1),
    ('tr:`(${m[1]} puan)`}[l]',
     'tr:`(${m[1]} puan)`,uk:`(${m[1]} бал.)`,ka:`(${m[1]} ქულა)`,uz:`(${m[1]} ball)`,kk:`(${m[1]} ұпай)`,mn:`(${m[1]} оноо)`,ky:`(${m[1]} упай)`}[l]', 1),
    ('tr:`Test ${m[1]}`}[l]',
     'tr:`Test ${m[1]}`,uk:`Тест ${m[1]}`,ka:`ტესტი ${m[1]}`,uz:`Test ${m[1]}`,kk:`Тест ${m[1]}`,mn:`Тест ${m[1]}`,ky:`Тест ${m[1]}`}[l]', 1),
    ('tr:`${n} soru · en fazla ${k} puan`}[l]',
     'tr:`${n} soru · en fazla ${k} puan`,uk:`${n} ${ukQ(n)} · до ${k} балів`,ka:`${n} კითხვა · მაქს. ${k} ქულა`,uz:`${n} savol · ko‘pi bilan ${k} ball`,kk:`${n} сұрақ · ең көбі ${k} ұпай`,mn:`${n} асуулт · дээд тал нь ${k} оноо`,ky:`${n} суроо · эң көп ${k} упай`}[l]', 1),
    ('{en:`${n} questions`,az:`${n} sual`,tr:`${n} soru`}[l]',
     '{en:`${n} questions`,az:`${n} sual`,tr:`${n} soru`,uk:`${n} ${ukQ(n)}`,ka:`${n} კითხვა`,uz:`${n} savol`,kk:`${n} сұрақ`,mn:`${n} асуулт`,ky:`${n} суроо`}[l]', 1),
    ("tr:'Başarı Akademisi'}[state.lang]",
     "tr:'Başarı Akademisi',uk:'Академія успіху',ka:'წარმატების აკადემია',uz:'Muvaffaqiyat akademiyasi',kk:'Табыс академиясы',mn:'Амжилтын академи',ky:'Ийгилик академиясы'}[state.lang]", 1),
    ('${[\'ru\',\'az\',\'en\',\'tr\'].map(l=>`<button type="button" data-preserve aria-pressed',
     '${[\'ru\',\'az\',\'en\',\'tr\',\'uk\',\'ka\',\'uz\',\'kk\',\'mn\',\'ky\'].map(l=>`<button type="button" data-preserve aria-pressed', 1),
    ('.side-lang{display:grid;grid-template-columns:repeat(4,1fr);',
     '.side-lang{display:grid;grid-template-columns:repeat(5,1fr);', 1),
    ("const fmtDate=(d)=>{try{return new Date(d).toLocaleDateString(",
     "const fmtDate=(d)=>{try{if(state.lang in HAND_DATE)return handDate(d);return new Date(d).toLocaleDateString(", 1),
    ("function registryDateFormatter() {\n  return new Intl.DateTimeFormat(",
     "function registryDateFormatter() {\n  if(state.lang in HAND_DATE) return {format:d=>handDate(d,true)};\n  return new Intl.DateTimeFormat(", 1),
    ('const entryHash=new URLSearchParams(location.hash.slice(1));',
     extra_langs_js() + 'const entryHash=new URLSearchParams(location.hash.slice(1));'),
    # 22. (patch 22) The site never says where the virtual sponsor's answers come from: drop the old placeholder text.
    ('"Персональный бот с ответами по материалам Академии. Платный модуль. Подключение AI и оплата — после согласования.":{"en":"Personal assistant for Academy materials. Paid module. AI integration and payments will be added later.","az":"Akademiya materiallarına dair fərdi köməkçi. Ödənişli modul. AI inteqrasiyası və ödənişlər daha sonra qoşulacaq.","tr":"Akademi içerikleri için kişisel yardımcı. Ücretli modül. Yapay zekâ ve ödemeler daha sonra eklenecek."},',
     '', 1),
    # 23. (patch 23) A missing translation shows English; a language from the link (#lang=uk) is the site language.
    ('const ui = key => uiText[key]?.[uiLanguages.indexOf(state.lang)] || uiText[key]?.[0] || key;',
     'const ui = key => uiText[key]?.[uiLanguages.indexOf(state.lang)] || uiText[key]?.[2] || uiText[key]?.[0] || key;', 1),
    (' let direct=FULL_I18N[inner]?.[l];',
     ' let direct=FULL_I18N[inner]?.[l]||FULL_I18N[inner]?.en;', 1),
    ('   const replacement=translations[l];',
     '   const replacement=translations[l]||translations.en;', 1),
    ("if(uiLanguages.includes(entryHash.get('lang'))) state.lang=entryHash.get('lang');",
     "if(uiLanguages.includes(entryHash.get('lang'))){ state.lang=entryHash.get('lang'); try{localStorage.setItem('academy-lang',state.lang)}catch{} }", 1),
    # 24. (patch 24) The member cabinet has no "Administrator" menu item: the admin panel lives at /admin.
    ("${state.role==='admin'&&(!online||web.admin)?navItem('admin','⚙'):''}", '', 1),
    # 25. (patch 25) Notifications from the admin panel: menu item with a counter, the list, a one-time pop-up.
    ('function renderPage(){',
     (ROOT / 'tools' / 'patches' / 'notices.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("case'sponsor':return renderSponsor();", "case'sponsor':return renderSponsor();case'notices':return renderNotices();", 1),
    ("${navItem('dashboard','⌂')}", "${navItem('dashboard','⌂')}${ntNav()}", 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'notices.css').read_text(encoding='utf-8'), 1),
    # 26. (patch 26) Registration: date of birth, country (both required), city (optional); WhatsApp or Telegram
    #     is required, social profiles are optional. Birthday card for the member, a reminder for the sponsor,
    #     and the site language of the member's country.
    ("${registerField('whatsapp',ui('whatsapp'),'tel',true)}${registerField('telegram',ui('telegram'),'text',true)}",
     "${registerField('whatsapp',ui('whatsapp'),'tel',false,'aria-describedby=\"msg-hint\"')}${registerField('telegram',ui('telegram'),'text',false,'aria-describedby=\"msg-hint\"')}", 1),
    ('<fieldset><legend>${esc(ui(\'contactInfo\'))}</legend><div class="formgrid">${contactFields}</div></fieldset>',
     '<fieldset><legend>${esc(ui(\'contactInfo\'))}</legend><div class="formgrid">${contactFields}</div><p id="msg-hint" class="muted reg-opt">${esc(ui(\'messengerRequired\'))}</p></fieldset>', 1),
    ('<p id="social-hint" class="muted reg-opt">${esc(ui(\'socialRequired\'))}</p>',
     '<p id="social-hint" class="muted reg-opt">${esc(ui(\'socialOptional\'))}</p>', 1),
    ("<legend>${esc(ui('socialProfiles'))} *</legend>", "<legend>${esc(ui('socialProfiles'))}</legend>", 1),
    ("${registerField('middleName',ui('middleName'),'text',true)}</div></fieldset>",
     "${registerField('middleName',ui('middleName'),'text',true)}</div>${birthFields()}</fieldset>", 1),
    ("if(!['instagram','tiktok','facebook'].some(key=>values[key]?.trim())) {\n    err.textContent=ui('socialRequired');form.elements.instagram.focus();return;\n  }",
     "if(!birthValues(values,form,err)) return;", 1),
    ("    completeDraft(draft,reply.member);\n    if(!ownerSetup) web.sponsors.set",
     "    completeDraft(draft,reply.member);\n    bdApplyLang(bdCountryLang(values.country),true);\n    if(!ownerSetup) web.sponsors.set", 1),
    ("  demoOnline: ['ДЕМО','DEMO','DEMO','DEMO'],\n};",
     "  demoOnline: ['ДЕМО','DEMO','DEMO','DEMO'],\n" + (ROOT / 'tools' / 'patches' / 'birthday_ui.js').read_text(encoding='utf-8').strip() + "\n};", 1),
    ('function renderPage(){',
     (ROOT / 'tools' / 'patches' / 'birthday.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'birthday.css').read_text(encoding='utf-8'), 1),
    # 27. (patch 27) Subscription: monthly paid access by Visa / Mastercard, off until the admin enables it.
    ('function renderPage(){',
     (ROOT / 'tools' / 'patches' / 'billing.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("case'notices':return renderNotices();", "case'notices':return renderNotices();case'billing':return renderBilling();", 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'billing.css').read_text(encoding='utf-8'), 1),
    # 28. (patch 28) Profile: photo, editable registration data, the subscription (no separate menu item).
    ('function renderPage(){',
     (ROOT / 'tools' / 'patches' / 'profile.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("case'billing':return renderBilling();", "case'billing':return renderBilling();case'profile':return renderProfile();", 1),
    ("${navItem('ai','✦')}</div>", "${navItem('ai','✦')}${navItem('profile','👤')}</div>", 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'profile.css').read_text(encoding='utf-8'), 1),
    # 29. (patch 29) Lesson videos and materials per site language; the AI section shows the course card.
    ('function renderPage(){',
     (ROOT / 'tools' / 'patches' / 'lesson_langs.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("for(const [key,item] of Object.entries(web.lessons)) if(item.video) links[key]=new URL(item.video,location.href).href;",
     "for(const [key,item] of Object.entries(web.lessons)){const v=lessonVideoFor(item); if(v) links[key]=new URL(v,location.href).href;}", 1),
    ("const list=(web.lessons&&web.lessons[key]&&web.lessons[key].materials)||[];",
     "const list=lessonMaterialsFor((web.lessons&&web.lessons[key]&&web.lessons[key].materials)||[]);", 1),
    ("return c[state.lang]||c.en||(l&&l.cover)||'';", "return lessonCoverFor(l);", 1),
    ("case'ai':return renderLocked(", "case'ai':return renderAi();case'ai-locked':return renderLocked(", 1),
    ('</style>', '.ai-hero{max-width:1280px;margin:4px 0 8px}.ai-hero img{display:block;width:100%;height:auto;border-radius:18px;'
                 'box-shadow:0 18px 50px #00303330;background:#0b3b3e}</style>', 1),
    # 30. (patch 30) The top pill shows only the current section's name (no "TTS International /").
    ('<span class="chip green">● TTS International</span> &nbsp; / &nbsp; ${esc(tx(state.active))}',
     '<span class="chip green">● ${esc(tx(state.active))}</span>', 1),
    # 31. (patch 31) «Мои приглашения»: the member's own invitees with their data, notes, hide/show.
    ('function renderPage(){',
     (ROOT / 'tools' / 'patches' / 'invites.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("case'contacts':return renderContacts();", "case'contacts':return renderContacts();case'invites':return renderInvites();", 1),
    ("${navItem('contacts','☷')}", "${navItem('contacts','☷')}${navItem('invites','✉')}", 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'invites.css').read_text(encoding='utf-8'), 1),
    # 32. (patch 32) One permanent referral link per cabinet: shown at once, no "create another invitation".
    ('  invites: ["Индивидуальные приглашения","Fərdi dəvətlər","Individual invitations","Kişiye özel davetler"],',
     '  invites: ' + json.dumps(PERM_TITLES, ensure_ascii=False) + ',', 1),
    ('  inviteHint: ["Создайте отдельную ссылку для каждого человека. После одной регистрации ссылка закроется.","Hər şəxs üçün ayrıca keçid yaradın. Bir qeydiyyatdan sonra keçid bağlanır.","Create a separate link for each person. Each link can be used for one registration.","Her kişi için ayrı bir bağlantı oluşturun. Her bağlantı tek bir kayıt için geçerlidir."],',
     '  inviteHint: ' + json.dumps(PERM_HINTS, ensure_ascii=False) + ',', 1),
    ("  const button=memberId?'accessIssue':entry.token?'nextInvite':'makeInvite';",
     "  const button=memberId?'accessIssue':'makeInvite';\n"
     "  if(!memberId&&!entry.token&&!entry.busy&&!entry.error&&online) setTimeout(()=>makeInvitation(0),0);   // the one permanent link loads by itself", 1),
    # 33. (patch 33) A cabinet blocked by the admin shows only the "blocked" screen.
    ('function renderPage(){',
     (ROOT / 'tools' / 'patches' / 'blocked.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("function render(){let hash=new URLSearchParams(location.hash.slice(1));",
     "function render(){if(typeof blkApplies==='function'&&blkApplies()){document.getElementById('overlay').innerHTML='';document.getElementById('app').innerHTML=blockedScreen();return;}let hash=new URLSearchParams(location.hash.slice(1));", 1),
    ("  if(!res.ok) {\n    const error=new Error(Object.hasOwn(uiText,data.error)?data.error:'serviceError');",
     "  if(!res.ok) {\n    if(data.error==='accountBlocked'&&typeof blkMark==='function') blkMark();\n    const error=new Error(Object.hasOwn(uiText,data.error)?data.error:'serviceError');", 1),
    ("  web.ready=true;\n  loadLessons();", "  web.ready=true;\n  loadLessons();\n  if(typeof blkCheck==='function') blkCheck();", 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'blocked.css').read_text(encoding='utf-8'), 1),
    # 34. (patch 34) Sign-in with e-mail + password, sign-out, password changes; course progress on the server,
    #     the sponsor's view of invitees' training, and the Academy certificate.
    ('function renderPage(){',
     (ROOT / 'tools' / 'patches' / 'auth.js').read_text(encoding='utf-8')
     + (ROOT / 'tools' / 'patches' / 'learning.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("document.getElementById('app').innerHTML=blockedScreen();return;}",
     "document.getElementById('app').innerHTML=blockedScreen();return;}if(typeof authGate==='function'&&authGate())return;", 1),
    ('<div class="spacer"></div><div class="sidefoot">', '<div class="spacer"></div>${authLogoutBtn()}<div class="sidefoot">', 1),
    ("${navItem('profile','👤')}", "${navItem('profile','👤')}${lnCertNav()}", 1),
    ("case'invites':return renderInvites();", "case'invites':return renderInvites();case'certificate':return renderCertificate();", 1),
    ("    ${ownerSetup?'':`<fieldset><legend>${esc(ui('sponsorDetails'))}</legend>${sponsorFields}</fieldset>`}",
     "    ${ownerSetup?'':authRegFields()}\n    ${ownerSetup?'':`<fieldset><legend>${esc(ui('sponsorDetails'))}</legend>${sponsorFields}</fieldset>`}", 1),
    ("  const ownerSetup=draft.ref==='owner-profile';\n  draft.submitted=true;",
     "  const ownerSetup=draft.ref==='owner-profile';\n  if(!ownerSetup&&!authCheckPasswords(values,form,err)) return;\n  draft.submitted=true;", 1),
    ("  progress[key]=Boolean(value); save(); render();\n}",
     "  progress[key]=Boolean(value); save(); render(); if(typeof lnSync==='function') lnSync(key,Boolean(value));\n}", 1),
    ('<progress value="${count}" max="${course.length}"></progress></div>',
     '<progress value="${count}" max="${course.length}"></progress></div>${lnAcademyBanner(count)}', 1),
    ("  loadLessons();\n  if(typeof blkCheck==='function') blkCheck();", "  loadLessons();\n  if(typeof blkCheck==='function') blkCheck();\n  if(typeof lnLoad==='function') lnLoad();", 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'learning.css').read_text(encoding='utf-8'), 1),
    # 35. (patch 35) Installable on a phone: manifest, icons, service worker.
    ('<meta name="viewport" content="width=device-width, initial-scale=1">',
     '<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">'
     '<link rel="manifest" href="/manifest.webmanifest"><link rel="icon" href="/favicon.ico" sizes="any"><link rel="icon" type="image/png" sizes="32x32" href="/img/app/icon-32.png">'
     '<link rel="apple-touch-icon" href="/img/app/icon-180.png"><meta name="apple-mobile-web-app-capable" content="yes">'
     '<meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-title" content="Академия">'
     '<meta name="apple-mobile-web-app-status-bar-style" content="default">', 1),
    ('function renderPage(){',
     "if(/^https?:$/.test(location.protocol)&&'serviceWorker' in navigator) addEventListener('load',()=>navigator.serviceWorker.register('/sw.js').catch(()=>{}));\nfunction renderPage(){", 1),
    # 36. (patch 36) The cabinet has no "Registrations" section (the tree is only in the admin panel);
    #     the referral link stays on Overview and is also shown in My invitations.
    ("${navItem('registrations','▧')}", "", 1),
    ("if(hash.has('registry'))state.active='registrations';", "if(hash.has('registry'))state.active='dashboard';", 1),
    ("case'registrations':return renderRegistry();", "case'registrations':state.active='dashboard';return renderDashboard();", 1),
    # 37. (patch 37) Privacy policy + consent, honest progress (watched videos / own tests), contacts and calendar
    #     on the server, "new" badge on My invitations.
    ('function renderPage(){',
     (ROOT / 'tools' / 'patches' / 'privacy.js').read_text(encoding='utf-8')
     + (ROOT / 'tools' / 'patches' / 'honest.js').read_text(encoding='utf-8')
     + (ROOT / 'tools' / 'patches' / 'sync.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("let hash=new URLSearchParams(location.hash.slice(1));if(hash.has('take'))",
     "let hash=new URLSearchParams(location.hash.slice(1));if(hash.has('privacy'))return privacyPage();if(hash.has('take'))", 1),
    ('    <div class="form-error" role="alert" id="registration-error"></div>',
     "    ${ownerSetup?'':privConsentField()}\n    <div class=\"form-error\" role=\"alert\" id=\"registration-error\"></div>", 1),
    ("  if(!ownerSetup&&!authCheckPasswords(values,form,err)) return;",
     "  if(!ownerSetup&&!authCheckPasswords(values,form,err)) return;\n  if(!ownerSetup&&!privCheck(values,form,err)) return;", 1),
    ("<label><input type=\"checkbox\" onchange=\"toggleProgress('${item.key}',this.checked)\" ${done?'checked':''}> ${esc(ui('completed'))}</label>",
     "${lnLessonStatus(item,done)}", 1),
    ("src=\"${esc(url)}\"></video>`);\n}",
     "src=\"${esc(url)}\"></video>`);\n  document.querySelector('#overlay .modal')?.classList.add('modal-video');\n  if(typeof plFitModal==='function') plFitModal(key);\n  lnTrackVideo(key);\n  if(typeof plSpeedBar==='function') plSpeedBar(key);\n}", 1),
    ("callApi('test-links',{testId:id,requestKey:uid()}", "callApi('test-links',{testId:id,requestKey:uid(),self:!!takeNow}", 1),
    ("${navItem('invites','✉')}", "${invNav()}", 1),
    # 39. (patch 39) The referral panel stays locked until the course is completed (first generation: open).
    ("    hint='inviteHint'; controls=issuerControls();",
     "    {const lk=typeof refLockState==='function'?refLockState():'open'; if(lk==='open'){hint='inviteHint'; controls=issuerControls();} else if(lk==='locked'){hint='linkLocked'; controls=refLockedHtml();} else {hint='inviteHint'; controls=`<p class=\"muted\">${esc(ui('loading'))}</p>`;}}", 1),
    ('</style>', '.ref-locked{display:grid;gap:10px;justify-items:start}.ref-lock-top{display:flex;gap:10px;align-items:center;font-size:15px}'
                 '.ref-lock-bar{display:inline-block;width:180px;height:10px;background:#e4eceb;border-radius:99px;overflow:hidden}'
                 '.ref-lock-bar i{display:block;height:100%;background:linear-gradient(90deg,#2aa3a3,#0b5f63)}</style>', 1),
    # 40. (patch 40) Sign out at the very bottom of every cabinet page.
    ("${online&&!web.admin?`<a target=\"_top\" href=\"${esc(signInUrl())}\">${esc(ui('signIn'))}</a>`:''}</div></main></div>`}",
     "${online&&!web.admin&&!authHasCabinet()?`<a target=\"_top\" href=\"${esc(signInUrl())}\">${esc(ui('signIn'))}</a>`:''}${authFooterLogout()}</div></main></div>`}", 1),
    ('</style>', '.au-foot-logout{all:unset;cursor:pointer;color:var(--teal-action);font-weight:700;text-decoration:underline}</style>', 1),
    # 41. (patch 41) Progress = 4 intro videos + 27 modules; the two tests stay as stages but are not counted.
    ("const course = [...preparatory,...modules];", "const course = [...preparatory.filter(p=>!p.testId),...modules];", 1),
    # 42. (patch 42) The lesson player of the first viewing (no skipping forward).
    ('</style>', '.pl-wrap{position:relative;background:#000;border-radius:12px;overflow:hidden}.pl-wrap video{display:block;width:100%;max-height:70vh;background:#000;cursor:pointer}'
                 '.pl-wrap:fullscreen{display:flex;flex-direction:column;justify-content:center;border-radius:0}.pl-wrap:fullscreen video{max-height:calc(100vh - 52px);flex:1}'
                 '.pl-bar{display:flex;gap:8px;align-items:center;padding:8px 10px;background:#0b2f32;color:#fff}'
                 '.pl-btn{all:unset;cursor:pointer;min-width:34px;height:34px;display:grid;place-items:center;border-radius:8px;font-size:14px;font-weight:800;color:#fff}'
                 '.pl-btn:hover,.pl-btn:focus-visible{background:#ffffff22}'
                 '.pl-track{position:relative;flex:1;height:8px;background:#ffffff26;border-radius:99px;overflow:hidden;cursor:not-allowed}'
                 '.pl-track i{position:absolute;left:0;top:0;bottom:0;border-radius:99px}.pl-ok{background:#ffffff55}.pl-now{background:#2ec4c4}'
                 '.pl-time{font-size:12px;font-variant-numeric:tabular-nums;white-space:nowrap}'
                 '.pl-note{font-size:12px;color:var(--muted);margin:8px 2px 0;line-height:1.45}'
                 '@media (max-width:560px){.pl-time{display:none}}</style>', 1),
    # 43. (patch 43) Branding: the platform is "Success Academy"; TTS International appears only where the company
    #     itself is presented (products, compensation plan, lesson and test content).
    ('<title>Академия успеха · TTS International</title>', '<title>Академия успеха</title>', 1),
    ('<div style="font-size:10px;letter-spacing:.08em;font-weight:500;color:var(--side-note);margin-top:3px">TTS INTERNATIONAL</div>', '', 1),
    ("[state.lang]||'Success Academy')+' · TTS International';", "[state.lang]||'Success Academy');", 1),
    ('<div class="footer">© 2026 TTS International · ', '<div class="footer">© 2026 ${esc(ui(\'academy\'))} · ', 1),
    ('<div class="reg-brand">TTS INTERNATIONAL</div><span>${esc(ui(\'academy\'))}</span>', '<span>${esc(ui(\'academy\'))}</span>', 1),
    ('<div class="micro muted">Академия успеха · TTS International</div>', '<div class="micro muted">${esc(ui(\'academy\'))}</div>', 1),
    ('<div class="printheader"><h1>Академия успеха · TTS International</h1>', '<div class="printheader"><h1>${esc(ui(\'academy\'))}</h1>', 1),
    ('let message=`Академия успеха · TTS International\\n', 'let message=`${ui(\'academy\')}\\n', 1),
    # 44. (patch 44) Whole-sentence translations where the page used to translate word by word.
    ("'<div class=\"empty\">Контактов пока нет. Нажмите «Добавить контакт».</div>'",
     "`<div class=\"empty\" data-preserve>${esc(({\"ru\": \"Контактов пока нет. Нажмите «Добавить контакт».\", \"az\": \"Hələ əlaqə yoxdur. «Əlaqə əlavə et» düyməsini basın.\", \"en\": \"No contacts yet. Press “Add contact”.\", \"tr\": \"Henüz kişi yok. «Kişi ekle» düğmesine basın.\", \"uk\": \"Контактів поки немає. Натисніть «Додати контакт».\", \"ka\": \"კონტაქტები ჯერ არ არის. დააჭირეთ «კონტაქტის დამატებას».\", \"uz\": \"Hali kontaktlar yoʻq. «Kontakt qoʻshish» tugmasini bosing.\", \"kk\": \"Әзірге байланыстар жоқ. «Байланыс қосу» түймесін басыңыз.\", \"mn\": \"Одоогоор холбоо барих хүн алга. «Холбоо барих хүн нэмэх» дээр дарна уу.\", \"ky\": \"Азырынча байланыштар жок. «Байланыш кошуу» баскычын басыңыз.\"})[state.lang]||'No contacts yet.')}</div>`", 1),
    ('<span style="color:var(--side-note)">TTS · 0.11</span>', '<span style="color:var(--side-note)">v0.11</span>', 1),
    # 45. (patch 45) Overview: the first card counts the member's own invitees; the footer says where the data really is.
    ("uiText.cabinetFooter = ['Регистрации и результаты тестов хранятся в общей базе. Контакты и календарь хранятся в этом браузере.',\n  'Qeydiyyatlar və test nəticələri ümumi bazada saxlanılır. Əlaqələr və təqvim bu brauzerdə saxlanılır.',\n  'Registrations and test results are stored in the shared database. Contacts and calendar entries are stored in this browser.',\n  'Kayıtlar ve test sonuçları ortak veritabanında saklanır. Kişiler ve takvim bu tarayıcıda saklanır.'];", "uiText.cabinetFooter = [\"Все данные кабинета хранятся на сервере Академии и доступны с любого устройства.\", \"Kabinetin bütün məlumatları Akademiyanın serverində saxlanılır və istənilən cihazdan əlçatandır.\", \"All cabinet data is kept on the Academy server and is available from any device.\", \"Kabinenin tüm verileri Akademi sunucusunda saklanır ve her cihazdan erişilebilir.\"];", 1),
    ("<div class=\"card stat\"><label>${esc(tx('users'))}</label><strong>${state.role==='admin'?state.users.length:1}</strong><div class=\"sub\">Активные кабинеты · демоданные</div></div>", "${online?dashInvitedStat():`<div class=\"card stat\"><label>${esc(tx('users'))}</label><strong>${state.role==='admin'?state.users.length:1}</strong><div class=\"sub\">Активные кабинеты · демоданные</div></div>`}", 1),
    # 47. (patch 47) A bigger video window (about 2x) and the speed buttons.
    ('</style>', '.modal.modal-video{max-width:min(1440px,96vw);transition:opacity .15s}.modal.modal-video.pl-sizing{opacity:0}.modal.modal-video .modalbody{padding:16px 20px}'
                 '.modal.modal-video .lesson-video,.modal.modal-video .pl-wrap video{max-height:calc(92vh - 250px)}'
                 '.pl-speed{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:10px 2px 0}'
                 '.pl-speed-label{font-size:13px;font-weight:700;color:var(--ink);margin-right:4px}'
                 '.pl-speed button{border:1px solid var(--line);background:#fff;border-radius:99px;padding:5px 12px;font-size:13px;font-weight:700;cursor:pointer;color:var(--ink)}'
                 '.pl-speed button[aria-pressed="true"]{background:var(--teal-action);border-color:var(--teal-action);color:#fff}'
                 '.pl-speed button:disabled{opacity:.4;cursor:not-allowed}.pl-speed-lock{flex-basis:100%;margin-top:2px}'
                 '.pl-left{margin-left:auto;font-size:14px;font-weight:600;color:var(--ink);white-space:nowrap}.pl-left b{font-variant-numeric:tabular-nums;color:var(--teal-action,#0b6b66);font-size:15px}'
                 '@media(max-width:640px){.pl-left{margin-left:0;flex-basis:100%}}</style>', 1),
    # 46. (patch 46) Older iPhones (iOS before 15.4) lack Object.hasOwn / Array.prototype.at: small stand-ins so the page works there.
    ('<div id="overlay"></div><script>', '<div id="overlay"></div><script>if(!Object.hasOwn)Object.hasOwn=function(o,k){return Object.prototype.hasOwnProperty.call(o,k)};if(!Array.prototype.at)Object.defineProperty(Array.prototype,"at",{value:function(i){i=Math.trunc(i)||0;if(i<0)i+=this.length;return this[i]},writable:true,configurable:true});\n', 1),
    # 38. (patch 38) Academy: "Technical knowledge" — 6 extra video slots after the modules, outside the progress.
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'tech.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("<div class=\"lesson-grid\">${modules.map(item=>renderLesson(item,true)).join('')}</div></section>`;",
     "<div class=\"lesson-grid\">${modules.map(item=>renderLesson(item,true)).join('')}</div></section>${renderTechSection()}`;", 1),
    ('</style>', '.tech-part{margin-top:34px;padding-top:22px;border-top:2px dashed #cfe0de}.tech-note{margin:-8px 0 14px}'
                 '.tech-lesson .lesson-no{color:#8a5a00}</style>', 1),
    ("<article class=\"lesson ${done?'lesson-done':''}\">", "<article class=\"lesson ${done?'lesson-done':''}\" data-lesson=\"${item.key}\">", 1),
    ("  if(typeof lnLoad==='function') lnLoad();", "  if(typeof lnLoad==='function') lnLoad();\n  if(typeof kvPull==='function') kvPull();\n  if(typeof invBadgePoll==='function') invBadgePoll();", 1),
    ('</style>', '.priv h3{margin:16px 0 4px;font-size:15px}.priv p{margin:0 0 6px;line-height:1.6}'
                 '.priv-consent{display:flex;gap:10px;align-items:flex-start;margin:6px 0 14px;font-size:14px;line-height:1.5;cursor:pointer}'
                 '.priv-consent input{width:20px;height:20px;flex:0 0 20px;margin-top:2px;accent-color:var(--teal-action)}'
                 '.hp-done{color:#1d6b33;font-weight:800;font-size:13px}.hp-hint{color:var(--muted);font-size:12px;line-height:1.4}'
                 '.hp-bar{display:inline-block;width:60px;height:6px;background:#e4eceb;border-radius:9px;overflow:hidden;vertical-align:middle}'
                 '.hp-bar i{display:block;height:100%;background:var(--teal-action)}'
                 '.nav-badge{margin-left:auto;min-width:20px;height:20px;padding:0 6px;border-radius:99px;background:#e5484d;color:#fff;font-size:11px;font-weight:800;display:inline-grid;place-items:center}'
                 '.nav-badge[hidden]{display:none}.nav-new{background:#fde8e8;color:#b42318}</style>', 1),
    ("    state.active=ownerSetup?'registrations':'dashboard';", "    state.active='dashboard';", 1),
    ("    history.replaceState(null,'',ownerSetup?'#registry':'#registered');", "    history.replaceState(null,'',ownerSetup?location.pathname+location.search:'#registered');", 1),
    ("    ${memberId&&entry.token?'':`<button type=\"button\" class=\"btn ${entry.token?'ghost':''}\" onclick=\"makeInvitation(${memberId})\"",
     "    ${entry.token?'':`<button type=\"button\" class=\"btn ${entry.token?'ghost':''}\" onclick=\"makeInvitation(${memberId})\"", 1),
    # 48. (patch 48) The final exam after module 27 (certificate and referral link only after passing), the first
    #     viewing strictly in order (modules 1..27, then the intro lessons), the invitation line on top of every
    #     page, the warning above the modules, a stronger blur behind the video window, a real full screen.
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'exam.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    # 49. (patch 49) The certificate from the approved template (page and print in HTML, PNG in SVG), all languages.
    ('function renderPage(){', 'const CERT_LOGO="data:image/png;base64,' + __import__('base64').b64encode((ROOT / 'tools' / 'cert' / 'logo.png').read_bytes()).decode() + '";\n'
     + 'const CERT_SEAL_RU="data:image/png;base64,' + __import__('base64').b64encode((ROOT / 'tools' / 'cert' / 'seal_ru.png').read_bytes()).decode() + '";\n'
     + (ROOT / 'tools' / 'patches' / 'cert.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    # 50. (patch 50) Referral links in packs of five one-time links; the "New link pack" page with the request form.
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'linkpack.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ('<div class="banner"><div><h2>${esc(tx(\'hello\'))}</h2><p>Единая система обучения, оценки кандидатов и ведения команды TTS International.</p></div><button class="btn" onclick="setPage(\'tests\')">${esc(tx(\'goTests\'))} →</button></div>', "${online&&typeof lpBanner==='function'?lpBanner():`<div class=\"banner\"><div><h2>${esc(tx('hello'))}</h2><p>Единая система обучения, оценки кандидатов и ведения команды TTS International.</p></div><button class=\"btn\" onclick=\"setPage('tests')\">${esc(tx('goTests'))} →</button></div>`}", 1),
    ('</style>', '.lp-banner .lp-banner-side{display:flex;flex-direction:column;align-items:flex-end;gap:8px;max-width:320px}.lp-banner .lp-banner-why{font-size:12.5px;color:#e3f7f4;text-align:right;line-height:1.35}.lp-banner .lp-banner-note{margin:8px 0 0;font-size:13px;opacity:.92}.lp-banner .lp-banner-state{background:rgba(255,255,255,.16);border-radius:10px;padding:10px 14px;font-weight:700;max-width:340px}.lp-banner .btn[disabled]{opacity:.55}@media(max-width:700px){.lp-banner .lp-banner-side{align-items:flex-start;margin-top:12px}.lp-banner .lp-banner-why{text-align:left}}' + '</style>', 1),
    ("case'certificate':return renderCertificate();", "case'certificate':return renderCertificate();case'linkpack':return renderLinkPack();", 1),
    ("${lnCertNav()}", "${lnCertNav()}${lpNav()}", 1),
    ('</style>', '.lp-links{display:grid;gap:8px;width:100%;max-width:640px}.lp-count{margin:0 0 2px}.lp-row{display:flex;gap:10px;align-items:center}.lp-row .lp-value{flex:1;min-width:0}.lp-mark{flex:0 0 30px;height:30px;border-radius:50%;display:grid;place-items:center;font-weight:900;font-size:16px;color:#0b6b66;background:#e2f5f3;border:2px solid #18a39a}.lp-used .lp-text{color:var(--muted);font-size:13px}.lp-used .lp-mark{opacity:.55}.lp-card{margin-bottom:16px}.lp-pending{padding:12px 14px;border-left:4px solid #18a39a;background:#e2f5f3;color:#0b6b66;border-radius:8px;font-weight:700}.lp-why{margin:8px 0 0}.lp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(240px,1fr));gap:12px}.lp-form select{width:100%;padding:10px;border:1px solid var(--line);border-radius:10px;font:inherit;background:#fff}.btn[disabled]{opacity:.5;cursor:not-allowed}' + '</style>', 1),
    ('<div class="topnote"><span class="chip green">● ${esc(tx(state.active))}</span></div>',
     '<div class="topnote"></div>', 1),   # 78: the dialogues moved down on the home page, above the invitation videos   # the section name pill is gone: two invitation lines come first, one under the other
    ("<section class=\"course-part\"><h2>${esc(ui('modules'))} <small>${modules.length}</small></h2><div class=\"lesson-grid\">${modules.map(item=>renderLesson(item,true)).join('')}</div></section>",
     "<section class=\"course-part course-modules\"><h2>${esc(ui('modules'))} <small>${modules.length}</small></h2><p class=\"exam-warn\" role=\"note\">⚠️ ${esc(ext('warn'))}</p><div class=\"lesson-grid\">${modules.map(item=>renderLesson(item,true)).join('')}${examCard()}</div></section>", 1),
    ("function openLessonVideo(key){\n  const url=state.videoLinks[key]||'';",
     "function openLessonVideo(key){\n  if(typeof seqBlock==='function'&&seqBlock(key)) return;\n  const url=state.videoLinks[key]||'';", 1),
    ("  document.querySelector('#overlay .modal')?.classList.add('modal-video');\n  if(typeof plFitModal",
     "  document.querySelector('#overlay .modal')?.classList.add('modal-video');\n  document.getElementById('backdrop')?.classList.add('bd-video');\n  if(typeof plFitModal", 1),
    ('</style>', '.topnote{display:flex;align-items:center;gap:14px;flex-wrap:wrap;min-width:0}.top-invites{display:flex;flex-direction:column;align-items:flex-start;gap:8px;min-width:0;max-width:920px}.top-invite-note{font-weight:600;opacity:.65}.top-invite-hint{font-size:13.5px;font-weight:600;color:#5b4a1a;line-height:1.4;max-width:920px;padding:7px 12px;border-radius:8px;background:#fff6dc;border:1px dashed #e0b64a}@media(max-width:700px){.top-invite-hint{font-size:12.5px}}.top-invite{font-size:14px;font-weight:700;font-style:italic;color:#0b6b66;line-height:1.35;max-width:920px;padding:8px 14px;border-left:4px solid #18a39a;border-radius:8px;background:linear-gradient(110deg,#e2f5f3 0%,#e2f5f3 40%,#f8fffe 50%,#e2f5f3 60%,#e2f5f3 100%);background-size:250% 100%;animation:inviteShimmer 3.2s ease-in-out infinite,inviteGlow 3.2s ease-in-out infinite}@keyframes inviteShimmer{0%{background-position:100% 0}60%,100%{background-position:-50% 0}}@keyframes inviteGlow{0%,100%{box-shadow:0 0 0 0 rgba(24,163,154,0)}50%{box-shadow:0 0 0 4px rgba(24,163,154,.22)}}@media(prefers-reduced-motion:reduce){.top-invite{animation:none}}@media(max-width:700px){.top-invite{font-size:12.5px;flex-basis:100%}}.course-part.course-modules{margin-top:60px;padding-top:28px;border-top:2px solid #dfeae8}.exam-warn{color:#0b6b66;font-weight:800;font-size:16px;line-height:1.45;margin:-4px 0 18px;padding:11px 14px;background:#e2f5f3;border-left:4px solid #18a39a;border-radius:8px}.seq-notice{position:fixed;top:16px;left:50%;transform:translateX(-50%);z-index:60;width:max-content;max-width:min(700px,calc(100vw - 32px));display:flex;gap:10px;align-items:flex-start;background:#fff4e5;border:1px solid #f0b35a;color:#6b3d00;padding:12px 14px;border-radius:12px;box-shadow:0 10px 30px #0003;font-weight:700}.seq-notice p{margin:0;line-height:1.45}.seq-notice button{border:0;background:none;font-size:20px;line-height:1;cursor:pointer;color:inherit;padding:0 2px}.seq-flash{animation:seqf 1.4s ease 2}@keyframes seqf{0%,100%{box-shadow:0 0 0 0 rgba(24,163,154,0)}50%{box-shadow:0 0 0 7px rgba(24,163,154,.55)}}.exam-card .exam-foot{flex-wrap:wrap;gap:8px}.exam-card .ln-btns{margin:0}.modal.ex-modal{max-width:760px}.modal.ex-modal-wide{max-width:920px}.ex-top{display:flex;flex-direction:column;gap:2px;margin-bottom:8px}.ex-prog{width:100%;height:8px;accent-color:var(--teal-action)}.ex-q{font-size:17px;font-weight:700;line-height:1.45;margin:14px 0}.ex-opts{display:grid;gap:10px}.ex-opt{display:flex;gap:12px;align-items:flex-start;text-align:left;border:1.5px solid var(--line);background:#fff;border-radius:12px;padding:12px 14px;font:inherit;font-size:15px;line-height:1.4;cursor:pointer;color:var(--ink)}.ex-opt:hover{border-color:var(--teal-action)}.ex-opt.on{border-color:var(--teal-action);background:#e6f6f4}.ex-l{flex:0 0 26px;height:26px;border-radius:50%;display:grid;place-items:center;background:#eef3f2;font-weight:800;font-size:13px}.ex-opt.on .ex-l{background:var(--teal-action);color:#fff}.ex-nav{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:16px;flex-wrap:wrap}.ex-wait{padding:30px 0;text-align:center;font-weight:700}.ex-fail{color:#c62828;margin-top:0}.ex-score{font-size:16px;line-height:1.5}.ex-score.ok{color:#1d6b33;font-weight:700}.ex-review{padding-left:0;list-style:none;display:grid;gap:14px;margin:12px 0 0}.ex-rq{border:1px solid var(--line);border-radius:12px;padding:12px 14px}.ex-rq .ex-q{font-size:15px;margin:0 0 8px}.ex-ropts{list-style:none;padding:0;margin:0;display:grid;gap:6px}.ex-ropts li{display:flex;gap:10px;align-items:flex-start;line-height:1.4;font-size:14px;padding:5px 8px;border-radius:8px}.ex-dot{flex:0 0 18px;text-align:center;color:#9aa9a8}.ex-ropts li.ok{background:#e6f6f4;font-weight:700}.ex-ropts li.ok .ex-dot{color:#18a39a;font-size:17px}.ex-ropts li.bad{background:#fdecec;color:#a11d1d}.ex-ropts li.bad .ex-dot{color:#e53935}.ex-why{margin:8px 0 0}.backdrop.bd-video{background:rgba(9,30,32,.62);backdrop-filter:blur(16px) saturate(.85);-webkit-backdrop-filter:blur(16px) saturate(.85)}.modal.modal-video .pl-wrap:fullscreen video,.pl-wrap:fullscreen video{max-height:none;width:100%;height:100%;flex:1;object-fit:contain}.modal.modal-video .pl-wrap:-webkit-full-screen video,.pl-wrap:-webkit-full-screen video{max-height:none;width:100%;height:100%;flex:1;object-fit:contain}.pl-wrap:-webkit-full-screen{display:flex;flex-direction:column;justify-content:center;border-radius:0;width:100%;height:100%}.pl-wrap:fullscreen{width:100%;height:100%}.modal.modal-video{max-height:calc(100vh - 32px)}.modal.modal-video .modalhead{padding:12px 20px}.modal.modal-video .modalbody{padding:14px 20px}body:has(#overlay .modal) .free-mark{display:none}.banner{position:relative;overflow:hidden;isolation:isolate}.banner>*{position:relative;z-index:1}.banner::before,.banner::after{content:"";position:absolute;border-radius:50%;pointer-events:none;z-index:0}.banner::before{width:560px;height:560px;right:-150px;top:-120px;background:radial-gradient(circle,rgba(255,255,255,.11) 0 64%,rgba(255,255,255,.04) 68%,rgba(255,255,255,0) 71%);animation:arcFlow 14s ease-in-out infinite}.banner::after{width:820px;height:820px;left:38%;top:58px;background:radial-gradient(circle,rgba(255,255,255,.08) 0 64%,rgba(255,255,255,.03) 68%,rgba(255,255,255,0) 71%);animation:arcFlow 14s ease-in-out -7s infinite}@keyframes arcFlow{0%,100%{transform:translate(0,0) scale(1);opacity:.85}50%{transform:translate(-26px,-10px) scale(1.05);opacity:1}}.side{background:radial-gradient(circle at 125% 104%,rgba(255,255,255,.075) 0 33%,rgba(255,255,255,0) 33.6%),radial-gradient(circle at -18% 112%,rgba(255,255,255,.05) 0 38%,rgba(255,255,255,0) 38.6%),var(--sidebar)}body{background:radial-gradient(circle at 104% -12%,rgba(24,163,154,.075) 0 24%,rgba(24,163,154,0) 24.4%),radial-gradient(circle at 90% -22%,rgba(24,163,154,.05) 0 31%,rgba(24,163,154,0) 31.4%),radial-gradient(circle at -6% 108%,rgba(24,163,154,.05) 0 22%,rgba(24,163,154,0) 22.4%),var(--bg);background-attachment:fixed}@media(prefers-reduced-motion:reduce){.banner::before,.banner::after{animation:none}}.lesson-grid{gap:19px}.lesson,.lesson.lesson-done{border:2px solid #2f9c96}.modal.modal-video .pl-speed-lock{flex-basis:auto;margin:0 0 0 6px}.modal.modal-video .pl-note{margin:6px 2px 0;font-size:11.5px;line-height:1.35}.free-mark{position:fixed;left:14px;bottom:14px;z-index:55;background:#0b5f63;color:#fff;font-size:12.5px;font-weight:700;padding:7px 12px;border-radius:999px;box-shadow:0 6px 18px #0003;pointer-events:none;max-width:calc(100vw - 28px)}.lesson-cover .ln-draft-cover{position:absolute;top:8px;left:8px;margin:0;z-index:2}.ln-draft{display:inline-block;margin-left:6px;padding:2px 8px;border-radius:999px;background:#fff4e5;color:#8a4b00;border:1px solid #f0b35a;font-size:11.5px;font-weight:800;vertical-align:middle}' + '</style>', 1),
    # 51. (patch 51) «Список 100 контактов»: call notes per contact (history, result chips, date -> calendar, filter,
    #     "called N of 100", call button). The code and styles live in tools/patches/contact_log.{js,css}.
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'contact_log.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("<b data-preserve>${esc(contact.name)}</b></div>", "<b data-preserve>${esc(contact.name)}</b>${clgChip(contact)}</div>", 1),
    ("<button type=\"button\" class=\"btn priority-rate\" onclick=\"evaluateContact(this.closest('tr').dataset.contactId)\">${esc(translatedText('Оценить'))}</button>",
     "<div class=\"clg-btns\"><button type=\"button\" class=\"btn priority-rate\" onclick=\"evaluateContact(this.closest('tr').dataset.contactId)\">${esc(translatedText('Оценить'))}</button>${clgButtons(contact)}</div>${clgLast(contact)}", 1),
    ("<tbody>${items.map(priorityContactRow).join('')}</tbody>", "<tbody>${clgRows(items)}</tbody>", 1),
    ("<h2>Контакты по приоритетности</h2><span class=\"chip\"><span data-preserve>${rated.length}</span> оценены</span></div>",
     "<h2>Контакты по приоритетности</h2><span class=\"chip\"><span data-preserve>${rated.length}</span> оценены</span></div>${clgBar(items)}", 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'contact_log.css').read_text(encoding='utf-8') + '</style>', 1),
    # 52. (patch 52) Leftover Russian on other languages: the "В кабинет" button after a candidate test, the contact
    #     statuses (values stay Russian, only the text is translated), "Без заметки" in the calendar, the rating chip.
    ("onclick=\"location.hash='';render()\">В кабинет</button>", "onclick=\"location.hash='';render()\">${esc(translatedText('В кабинет'))}</button>", 1),
    ("esc(e.note||'Без заметки')", "esc(e.note||translatedText('Без заметки'))", 1),
    ("${selected?`Сохранено: ${selected} ★`:'Оценка не выбрана'}", "${selected?`${translatedText('Сохранено')}: ${selected} ★`:translatedText('Оценка не выбрана')}", 1),
    ('Object.assign(FULL_I18N, I18N_ADDITIONS);', 'Object.assign(FULL_I18N, I18N_ADDITIONS);\nfor (const [ru, langs] of Object.entries(' + json.dumps(LEFTOVER_TX, ensure_ascii=False) + ')) FULL_I18N[ru] = Object.assign({}, FULL_I18N[ru] || {}, langs);', 1),    # 53. (patch 53) «Онлайн-встречи»: video meetings for up to 4 people inside the cabinet (WebRTC, browser to browser;
    #     the server only passes the connection messages). Code and styles: tools/patches/meet.{js,css}; server/meet.py.
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'meet.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("${invNav()}", "${invNav()}${navItem('meet','🎥')}", 1),
    ("case'invites':return renderInvites();", "case'invites':return renderInvites();case'meet':return renderMeet();", 1),
    ("if(typeof authGate==='function'&&authGate())return;", "if(typeof meetGuest==='function'&&meetGuest())return;if(typeof authGate==='function'&&authGate())return;if(typeof meetHash==='function')meetHash();", 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'meet.css').read_text(encoding='utf-8') + '</style>', 1),
    # 54. (patch 54) «Результаты тестирования»: a Delete button before «Отчёт →» (hidden from the sender's list only).
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'results_delete.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("""<td><button class="btn ghost sm" onclick="openReport('${esc(r.id)}')">Отчёт →</button></td></tr>""",
     """<td><span class="rs-btns"><button class="btn ghost sm rs-del" onclick="rsDelete('${esc(r.id)}')">${esc(translatedText('Удалить'))}</button><button class="btn ghost sm" onclick="openReport('${esc(r.id)}')">Отчёт →</button></span></td></tr>""", 1),
    ('</style>', '.rs-btns{display:inline-flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}.rs-del{color:#a23b2a}</style>', 1),    # 55. (patch 55) «Следующий: <next lesson> →» at the right of the speed buttons in the lesson video window.
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'next_video.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("if(typeof plSpeedBar==='function') plSpeedBar(key);", "if(typeof plSpeedBar==='function') plSpeedBar(key);\n  if(typeof nxButton==='function') nxButton(key);", 1),
    ('</style>', '.nx-next{margin-left:auto;display:inline-flex;align-items:center;gap:6px;max-width:100%;background:var(--teal-action);color:#fff;border:0;border-radius:999px;padding:8px 16px;font-size:13px;font-weight:600;cursor:pointer}.nx-next:hover{background:var(--teal-deep)}.nx-next b{font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;max-width:46vw}.nx-label{opacity:.85}@media (max-width:640px){.nx-next{margin-left:0;flex-basis:100%;justify-content:center}}</style>', 1),
    # 56. (patch 56) The candidate test link carries the sender's cabinet language (like the referral links):
    #     a candidate opens the test in the language the partner works in, not in the browser's language.
    ("  const url=livePage('#take='+encodeURIComponent(token));",
     "  const url=livePage('#'+new URLSearchParams({take:token,lang:state.lang}),{1:'fit',2:'final'}[id]);", 1),
    # 57. (patch 57) «Объём»: the same colours and background with depth (layered shadows, raised cards, convex
    #     buttons) and the background circles brighter and larger. Styles: tools/patches/depth.css (last, so it wins).
    ('</style>', (ROOT / 'tools' / 'patches' / 'depth.css').read_text(encoding='utf-8') + '</style>', 1),
    # 58. (patch 58) Phone layout: the sidebar becomes a slim top bar (logo, current section, language, «☰ Menu»);
    #     all sections open as one list. Code and styles: tools/patches/mobile.{js,css} (styles last, so they win).
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'mobile.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'mobile.css').read_text(encoding='utf-8') + '</style>', 1),
    # 59. (patch 59) Russian number agreement: «4 вопроса», «1 вопрос», «9 вопросов» (was always «вопросов»).
    ('${t.questions.length} вопросов · до', "${t.questions.length} ${ruQuestions(t.questions.length)} · до", 2),
    ('<span class="chip">${t.questions.length} вопросов</span>', '<span class="chip">${t.questions.length} ${ruQuestions(t.questions.length)}</span>', 1),
    ('function renderPage(){', "function ruQuestions(n){if(typeof state!=='undefined'&&state.lang!=='ru')return 'вопросов';const a=n%10,b=n%100;return a===1&&b!==11?'вопрос':a>=2&&a<=4&&(b<12||b>14)?'вопроса':'вопросов';}\nfunction renderPage(){", 1),
    # 60. «Список контактов»: no stat cards (contacts / fully rated / how priority works) — more room; the count «N / 100»
    #     moves next to the «Контакты по приоритетности» heading.
    ('<div class="grid grid-3"><div class="card stat"><label>Контактов</label><strong>${items.length} / 100</strong></div><div class="card stat"><label>Полностью оценено</label><strong>${rated.length}</strong></div><div class="card stat"><label>${esc(cl(\'statModel\'))}</label><strong style="font-size:16px">${esc(cl(\'statModelVal\'))}</strong></div></div>', ''),
    ('<h2>Контакты по приоритетности</h2><span class="chip">',
     '<h2>Контакты по приоритетности</h2><span class="priority-chips"><span class="chip contacts-count" data-preserve>${items.length} / 100</span><span class="chip">'),
    ('<span data-preserve>${rated.length}</span> оценены</span></div>${clgBar(items)}',
     '<span data-preserve>${rated.length}</span> оценены</span></span></div>${clgBar(items)}'),
    # 61. No «Календарь» section (the user removed it): not in the menu, no events card on the overview; an old saved page
    #     «calendar» opens the overview. Call notes keep their dates in the contact's history.
    ("${navItem('calendar','▦')}", ''),
    ('<div class="card stat"><label>${esc(tx(\'events\'))}</label><strong>${es.length}</strong><div class="sub">Встречи и задачи</div></div>', ''),
    ("case'calendar':return renderCalendar();", "case'calendar':state.active='dashboard';return renderDashboard();"),
    # 62. Candidate tests (compliance and final): only name and surname at the end, no phone; after sending, no
    #     «В кабинет» button (a candidate has nothing to open there). The exam keeps its own form.
    ('<div class="note">Остался последний шаг — оставить контактные данные для связи.</div>', '<div class="note">Остался последний шаг — укажите имя и фамилию.</div>'),
    ('<label class="field"><span>Имя кандидата *</span><input name="name" value="${esc(draft.name)}" required minlength="2" maxlength="120" placeholder="Ваше имя"></label><label class="field"><span>Телефон или контакт для связи *</span><input name="phone" value="${esc(draft.phone)}" required maxlength="100" placeholder="+994 ..."></label>',
     '<label class="field"><span>Имя и фамилия *</span><input name="name" value="${esc(draft.name)}" required minlength="2" maxlength="120" autocomplete="name" placeholder="Имя и фамилия"></label>'),
    ('<input type="checkbox" required style="margin-top:2px">Я согласен(на) передать ответы и контактные данные отправителю ссылки для обратной связи.</label>',
     '<input type="checkbox" required style="margin-top:2px">Я согласен(на) передать свои ответы и имя отправителю ссылки для обратной связи.</label>'),
    ("<p>${esc(tx('success'))}</p><button class=\"btn ghost\" onclick=\"location.hash='';render()\">${esc(translatedText('В кабинет'))}</button></div></div>", "<p>${esc(tx('success'))}</p></div></div>"),
    ("name:form.name.value.trim(),phone:form.phone.value.trim(),answers,score", "name:form.name.value.trim(),phone:(form.elements.phone?form.elements.phone.value.trim():''),answers,score"),
    ("name:form.name.value.trim(),phone:form.phone.value.trim(),consent:true", "name:form.name.value.trim(),phone:(form.elements.phone?form.elements.phone.value.trim():''),consent:true"),
    # 67. Online meeting, organiser only: «После: <lesson>» buttons in the top bar open a text only the organiser sees
    #     (to read aloud after that lesson). Code and styles: tools/patches/meet_scripts.{js,css}.
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'meet_scripts.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'meet_scripts.css').read_text(encoding='utf-8') + '</style>', 1),
    # 66. «Итоговая встреча» (p5): the cover says the name (TR «Karar görüşmesi», AZ «Qərar görüşü»); the line under
    #     the cover says its character (RU «Этап принятия решения», TR «Son görüşme», AZ «Yekun görüş»); the video
    #     window shows both: «Итоговая встреча — Этап принятия решения».
    #     Day 2 order (2026-12-18): «Итоговая встреча» (p5) is stage 5, «Условия старта бизнеса» (p4) is stage 6.
    ("{key:'p4', names:['Условия старта бизнеса','Biznesə başlama şərtləri','Conditions for starting the business','İşe başlama koşulları']},\n  {key:'p5', names:['Итоговая встреча','Yekun görüş','Final meeting','Son görüşme']}",
     "{key:'p5', names:['Итоговая встреча','Qərar görüşü','Final meeting','Karar görüşmesi']},\n  {key:'p4', names:['Условия старта бизнеса','Biznesə başlama şərtləri','Conditions for starting the business','İşe başlama koşulları']}", 1),
    ('function renderPage(){', "const LESSON_SUB={p5:{ru:'Этап принятия решения',az:'Yekun görüş',en:'Decision-making stage',tr:'Son görüşme',uk:'Етап прийняття рішення',ka:'გადაწყვეტილების მიღების ეტაპი',uz:'Qaror qabul qilish bosqichi',kk:'Шешім қабылдау кезеңі',mn:'Шийдвэр гаргах үе шат',ky:'Чечим кабыл алуу баскычы'}};\nfunction lessonSub(key){const m=LESSON_SUB[key];return m?(m[state.lang]||m.en):'';}\nfunction renderPage(){", 1),
    ('<h3>${esc(lessonName(item))}</h3>', '<h3>${esc(lessonSub(item.key)||lessonName(item))}</h3>', 1),
    ("showModal(item?lessonName(item):ui('video'),", "showModal(item?lessonName(item)+(lessonSub(key)?' — '+lessonSub(key):''):ui('video'),", 1),
    # 65. Lesson covers show how long the video is: «⏱ 5 мин» (seconds rounded to whole minutes, by the server).
    ('  const img=`<img src="${esc(new URL(cover,location.href).href)}" alt="" loading="lazy" decoding="async">`;',
     '  let lmin=0; try{ lmin=((l.minutes)||{})[new URL(url,location.href).pathname]||0; }catch{}\n'
     '  const img=`<img src="${esc(new URL(cover,location.href).href)}" alt="" loading="lazy" decoding="async">`+lessonMinHtml(lmin);', 1),
    ('function renderPage(){', 'function lessonMinHtml(n){return n?`<span class="lesson-min">⏱ ${n} ${({ru:\'мин\',az:\'dəq\',en:\'min\',tr:\'dk\',uk:\'хв\',ka:\'წთ\',uz:\'daq\',kk:\'мин\',mn:\'мин\',ky:\'мүн\'})[state.lang]||\'min\'}</span>`:\'\';}\nfunction renderPage(){', 1),
    ('</style>', '.lesson-min{position:absolute;right:8px;bottom:8px;background:rgba(0,40,44,.78);color:#fff;font-size:12px;font-weight:700;line-height:1;padding:5px 8px;border-radius:999px;pointer-events:none;letter-spacing:.2px}</style>', 1),
    # 64. Stage 1 (p2) is called «История успеха» (the lesson is Alex's story), not «Финансовая грамотность».
    ("{key:'p2', names:['Финансовая грамотность','Maliyyə savadlılığı','Financial literacy','Finansal okuryazarlık']}",
     "{key:'p2', names:['История успеха','Uğur hekayəsi','Success story','Başarı hikâyesi']}", 1),
    # 63. Everything sent from the site follows the language the cabinet is switched to: shared links carry ?l=<lang>
    #     (the server writes the link preview title in that language) and the result message is translated.
    ("const livePage = hash => (online ? new URL('/academy.html',location.href).href : academyOrigin+'/academy.html') + hash;",
     "const livePage = (hash, kind) => (online ? new URL('/academy.html',location.href).href : academyOrigin+'/academy.html') + '?l=' + encodeURIComponent((typeof state!=='undefined'&&state.lang)||'ru') + (kind?'&v='+kind:'') + hash;", 1),
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'share_msg.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ("let message=`${ui('academy')}\\n${r.testName}\\nКандидат: ${r.name}\\nИтог: ${r.score}/${r.max}\\n${r.answers.map((a,i)=>`${i+1}. ${a.score} балл. — ${a.option}`).join('\\n')}`;",
     "let message=shareMsg(r);", 1),
    # 68. Invitation examples only on the home page; «Обзор» renamed to «Главная страница».
    ("dashboard:'Обзор'", "dashboard:'Главная страница'", 1),
    ("dashboard:'İcmal'", "dashboard:'Ana səhifə'", 1),
    ("dashboard:'Overview'", "dashboard:'Home page'", 1),
    ('"dashboard":"Genel Bakış"', '"dashboard":"Ana sayfa"', 1),
    ('const FULL_I18N={', 'const FULL_I18N={"Главная страница":{"en":"Home page","az":"Ana səhifə","tr":"Ana sayfa"},', 1),
    # 69. Home page header: rules in the yellow note, example dialogues open on a click (green)
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'top_dialog.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'top_dialog.css').read_text(encoding='utf-8') + '</style>', 1),
    # 71. A tab left open across a site update reloads itself (or shows «Reload» during a meeting / lesson / typing).
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'version_check.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'version_check.css').read_text(encoding='utf-8') + '</style>', 1),
    # 70. Module 19 in Turkish: «Duplikasyon» renamed to «Kopyalama» (matches the new cover).
    ("['Дубликация','Duplikasiya','Duplication','Duplikasyon']", "['Дубликация','Duplikasiya','Duplication','Kopyalama']", 1),
    # 72. Home page: three invitation videos (reels) instead of «Последние результаты» and «Готовность разделов»;
    #     a link from a video opens only that video and «Пройти тест», the test asks name, surname and phone.
    #     «Результаты тестирования» get a «Телефон» column and the video the person watched. Code: tools/patches/reels.{js,css}.
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'reels.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'reels.css').read_text(encoding='utf-8') + '</style>', 1),
    ('<div class="two section"><div class="card"><div class="row"><h2>${esc(tx(\'recent\'))}</h2><button class="btn ghost sm" onclick="setPage(\'results\')">Все отчёты →</button></div>${rs.length?`<div class="tablewrap"><table class="tabled"><thead><tr><th>Кандидат</th><th>Тест</th><th>Балл</th><th></th></tr></thead><tbody>${rs.slice().reverse().slice(0,6).map(r=>`<tr><td>${esc(r.name)}</td><td>${esc(r.testName)}</td><td><b>${r.score}/${r.max}</b></td><td><button class="btn sm ghost" onclick="openReport(\'${esc(r.id)}\')">Открыть</button></td></tr>`).join(\'\')}</tbody></table></div>`:`<div class="empty">Нет анкет. В разделе «Тесты» создайте ссылку на тест и пройдите её для проверки механики.</div>`}</div><div class="card"><h2>Готовность разделов</h2>${state.tests.map(t=>`<div style="margin-bottom:17px"><div class="row small" style="margin-bottom:9px"><b>${esc(t.name)}</b><span class="chip ${t.active?\'green\':\'orange\'}">${t.active?\'В демо доступен\':\'Черновик\'}</span></div><div class="progress"><div style="width:${t.active?\'100\':\'0\'}%"></div></div><div class="micro muted" style="margin-top:5px">${t.questions.length} ${ruQuestions(t.questions.length)} · до ${maxScore(t)} баллов</div></div>`).join(\'\')}</div></div>', '${renderReels()}', 1),
    ('<th>Кандидат</th><th>Тест</th><th>Дата</th><th>Баллы</th><th></th></tr></thead><tbody>${rs.slice().reverse().map(r=>`<tr><td><b>${esc(r.name)}</b><div class="micro muted">${esc(r.phone)}</div></td><td>${esc(r.testName)}</td>', '<th>Кандидат</th><th>Тест</th><th>Дата</th><th>Баллы</th><th></th></tr></thead><tbody>${rs.slice().reverse().map(r=>`<tr><td><b>${esc(r.name)}</b></td><td>${esc(r.testName)}${typeof reelTag===\'function\'?reelTag(r):\'\'}</td>', 1),
    ('<div class="muted small">${esc(r.phone)} · ${fmtDate(r.created)}</div><div class="small muted" style="margin-top:4px">${esc(r.testName)}</div>', '<div class="muted small">${r.phone&&!r.reel?`<span data-preserve>${esc(r.phone)}</span> · `:\'\'}${rsDate(r.created)}</div><div class="small muted" style="margin-top:4px">${esc(r.testName)}${typeof reelTag===\'function\'?reelTag(r):\'\'}</div>', 1),
    # 75. «Результаты»: dates as day/month/year in every language (29/12/2026), in the list and in the report.
    ("<td>${fmtDate(r.created)}</td><td><span class=\"score\" style=\"font-size:15px\">${r.score}</span> / ${r.max}</td>",
     "<td>${rsDate(r.created)}</td><td><span class=\"score\" style=\"font-size:15px\">${r.score}</span> / ${r.max}</td>", 1),
    # 74. Azerbaijani dates written by hand like Georgian / Uzbek: «29 dek 2026» (the browser printed «2026 M12 29»).
    ("  ka: ['იან',", "  az: ['yan','fev','mar','apr','may','iyn','iyl','avq','sen','okt','noy','dek'],\n  ka: ['იან',", 1),
    # 73. Video invitations are tracked in «Результаты» (not on the home page): one compact table above the test results.
    ("<p class=\"lead\">${esc(tx('privacy'))} Кандидат видит лишь подтверждение отправки.</p><div class=\"card\">",
     "<p class=\"lead\">${esc(tx('privacy'))} Кандидат видит лишь подтверждение отправки.</p>${typeof reelWatchHtml==='function'?reelWatchHtml():''}<div class=\"card\">", 1),    # 76. Home page, under the invitation videos: the module-4 product video with personal links (#prod=<token>): the person
    #     gives name and surname, watches it and picks products with quantities; the table under it is the report.
    #     Code: tools/patches/prodshare.{js,css}, server/prodshare.py.
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'prodshare.js').read_text(encoding='utf-8') + '\nfunction renderPage(){', 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'prodshare.css').read_text(encoding='utf-8') + '</style>', 1),
    ('${renderReels()}', "${renderReels()}${typeof renderProd==='function'?renderProd():''}", 1),
    # 77. «Карьера»: menu item under the rewards plan; the career ladder with a certificate above every rank (sample
    #     for everyone, on the member's name for the ranks the admin ticked) and the rank conditions; a congratulation
    #     once per new rank. Code: tools/patches/career.{js,css}, server/career.py.
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'career.js').read_text(encoding='utf-8')
     + "\nconst crBaseRender=render;render=function(...a){ const r=crBaseRender.apply(this,a); setTimeout(crFit,0); requestAnimationFrame(()=>setTimeout(crFit,60)); if(!/[#&](take|prod|access|privacy|meet|room|join)=/.test(location.hash)) setTimeout(()=>crLoad(),1500); return r; };"
     + '\nfunction renderPage(){', 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'career.css').read_text(encoding='utf-8') + '</style>', 1),
    ("${navItem('marketing','▥')}", "${navItem('marketing','▥')}${crNav()}", 1),
    ("case'certificate':return renderCertificate();", "case'certificate':return renderCertificate();case'career':return renderCareer();", 1),
    # 78. Home page: sign-up for the Monday training «Система Академии Успеха» instead of the three counters (invited /
    #     answers / contacts); the sponsor gets a request once. Code: tools/patches/training.{js,css}, server/training.py.
    ('function renderPage(){', (ROOT / 'tools' / 'patches' / 'training.js').read_text(encoding='utf-8')
     + "\nconst trBaseRender=render;render=function(...a){ const r=trBaseRender.apply(this,a); if(!/[#&](take|prod|access|privacy|meet|room|join)=/.test(location.hash)) setTimeout(()=>{ trLoad(); if(trData) trInvitePopup(); },1800); return r; };"
     + '\nfunction renderPage(){', 1),
    ('</style>', (ROOT / 'tools' / 'patches' / 'training.css').read_text(encoding='utf-8') + '</style>', 1),
    #     The training block is the first line of the home page; the invitation dialogues (yellow note) sit above the videos.
    ("return `${online&&typeof lpBanner==='function'?lpBanner()", "return `${online&&typeof renderTraining==='function'?renderTraining():''}${online&&typeof lpBanner==='function'?lpBanner()", 1),
    ('${referralPanel()}<div class="grid">', "${referralPanel()}${online?'':`<div class=\"grid\">", 1),
    ('</div></div></div>${renderReels()}', "</div></div></div>`}${typeof topDialogsHtml==='function'?`<div class=\"td-dash\">${topDialogsHtml()}</div>`:''}${renderReels()}", 1),
]


# Russian spelling and punctuation fixes (2026-12-03 proofreading). Applied to the whole built page, so the
# Russian keys of the uk/ka/uz/kk/mn/ky phrase maps are renamed together with the Russian text.
RU_TEXT_FIXES = [
    ('пока не делает четкого шага', 'пока не делает чёткого шага'),
    ('Я принимаю быстрые, четкие и взвешенные решения', 'Я принимаю быстрые, чёткие и взвешенные решения'),
    ('Его все устраивает в жизни', 'Его всё устраивает в жизни'),
    ('взвешиваю все за и против', 'взвешиваю всё за и против'),
    ('сделаю все возможное', 'сделаю всё возможное'),
    ('Если бы я нашел клад', 'Если бы я нашёл клад'),
    ('попадет в серьезную аварию', 'попадёт в серьёзную аварию'),
    ('что-то действительно серьезное', 'что-то действительно серьёзное'),
    ('чтобы быстрее продвинуться вперед', 'чтобы быстрее продвинуться вперёд'),
    ('Я двигаюсь вперед, если меня направляют', 'Я двигаюсь вперёд, если меня направляют'),
    ('Я уделяю 4+ часа в день, я серьезен', 'Я уделяю 4+ часа в день, я серьёзен'),
    ('Я бы позвал его только если бы был вынужден', 'Я бы позвал его, только если бы был вынужден'),
    ('В модели бинарного маркетинга, что является', 'В модели бинарного маркетинга что является'),
    ('данная бизнес возможность', 'данная бизнес-возможность'),
    ('получить доступ к всем трём рычагам на стоимость более чем 3 миллиона долларов', 'получить доступ ко всем трём рычагам общей стоимостью более 3 миллионов долларов'),
    ('требуется более чем 1 миллион долларов', 'требуется более 1 миллиона долларов'),
    ('Вариант на 2 балл.', 'Вариант на 2 балла.'),
    ('Вариант на 4 балл.', 'Вариант на 4 балла.'),
    ('Administrator может внести URL видео в разделе «Administrator».', 'Администратор может добавить ссылку на видео в разделе «Администратор».'),
    ('Возможно, но сложно верится.', 'Возможно, но в это сложно поверить.'),
    ('Заманчиво, у меня сейчас нет таких денег, но я могу организовать в короткие сроки.', 'Заманчиво. Сейчас у меня нет таких денег, но я смогу найти их в короткие сроки.'),
    ('желание есть, но собрать такую сумму может занять некоторое время.', 'желание есть, но на то, чтобы собрать такую сумму, может уйти некоторое время.'),
    ('Calendar: встречи и действия. AI и Virtual Sponsor: платные модули позднего этапа.', 'Календарь: встречи и действия. ИИ и виртуальный спонсор: платные модули следующего этапа.'),
    ('только в свободное мне время', 'только в своё свободное время'),
    ('Я попробую, и если получится, продолжу', 'Я попробую и, если получится, продолжу'),
    ('подключение в следующем этапе', 'подключение на следующем этапе'),
]


LANG_LABEL_PATCHES = [
    # final test, question 8 (start sum): new wording, answers 2 000 / 1 000 / 500 / 200 $ scored 4 / 3 / 2 / 1
    ("    quizText(\"Учитывая возможности, о которых вы узнали на бизнес-встрече, во сколько вы оценили бы старт в этом бизнесе? Какая из указанных сумм кажется вам обоснованной и приемлемой для его начала?\", \"Biznes görüşündə öyrəndiyiniz imkanları nəzərə alaraq, bu biznesə başlamağın dəyərini necə qiymətləndirərdiniz? Göstərilən məbləğlərdən hansı sizə başlamaq üçün əsaslı və məqbul görünür?\", \"Considering the opportunities you learned about at the business meeting, how much would you expect it to cost to start this business? Which amount seems both justified and acceptable to you?\", \"İş görüşmesinde öğrendiğiniz olanakları düşündüğünüzde, bu işe başlamanın bedelini ne kadar olarak değerlendirirsiniz? Belirtilen tutarlardan hangisi başlamak için size makul ve kabul edilebilir geliyor?\"),\n    [\n      quizText(\"150 долларов.\", \"150 dollar.\", \"150 dollars.\", \"150 dolar.\"),\n      quizText(\"400 долларов.\", \"400 dollar.\", \"400 dollars.\", \"400 dolar.\"),\n      quizText(\"900 долларов.\", \"900 dollar.\", \"900 dollars.\", \"900 dolar.\"),\n      quizText(\"1 500 долларов.\", \"1 500 dollar.\", \"1,500 dollars.\", \"1.500 dolar.\"),\n    ],\n    [1, 2, 3, 4]",
     "    quizText(\"Исходя из полученной информации и возможностей, которые открывает этот бизнес, какую сумму вы считаете обоснованной для старта с учётом своего бюджета?\", \"Əldə etdiyiniz məlumatı və bu biznesin açdığı imkanları nəzərə alaraq, büdcənizi də düşünsəniz, başlamaq üçün hansı məbləği əsaslı hesab edirsiniz?\", \"Based on the information you received and the opportunities this business opens up, what amount do you consider justified for a start, given your budget?\", \"Edindiğiniz bilgiler ve bu işin sunduğu olanaklar doğrultusunda, bütçenizi de göz önünde bulundurarak başlangıç için hangi tutarı makul buluyorsunuz?\"),\n    [\n      quizText(\"Считаю, что с учётом представленных возможностей вложение 2 000 долларов вполне оправданно, и финансово готов к такому старту.\", \"Təqdim olunan imkanları nəzərə alaraq, 2 000 dollar sərmayənin tamamilə özünü doğrultduğunu düşünürəm və belə bir başlanğıca maddi cəhətdən hazıram.\", \"Given the opportunities presented, I believe investing $2,000 is fully justified, and I am financially ready for such a start.\", \"Sunulan olanakları göz önünde bulundurarak 2.000 dolarlık yatırımın tamamen yerinde olduğunu düşünüyorum ve böyle bir başlangıca maddi olarak hazırım.\"),\n      quizText(\"Оцениваю стоимость старта в этом бизнесе в 2 000 долларов, но на данном этапе с учётом своего бюджета могу вложить не более 1 000 долларов.\", \"Bu biznesə başlamağın dəyərini 2 000 dollar qiymətləndirirəm, lakin hazırkı mərhələdə büdcəmi nəzərə alaraq 1 000 dollardan çox qoya bilmərəm.\", \"I estimate the cost of starting this business at $2,000, but at this stage, given my budget, I can invest no more than $1,000.\", \"Bu işe başlamanın maliyetini 2.000 dolar olarak değerlendiriyorum, ancak şu aşamada bütçemi göz önünde bulundurarak en fazla 1.000 dolar yatırabilirim.\"),\n      quizText(\"Считаю, что 500 долларов — вполне обоснованная и доступная для меня сумма для начала бизнеса.\", \"Hesab edirəm ki, 500 dollar biznesə başlamaq üçün tamamilə əsaslı və mənim üçün əlçatan məbləğdir.\", \"I believe $500 is a fully justified and affordable amount for me to start the business.\", \"500 doların işe başlamak için tamamen makul ve benim için karşılanabilir bir tutar olduğunu düşünüyorum.\"),\n      quizText(\"Считаю, что старт в таком бизнесе может стоить до 2 000 долларов, однако сейчас мои финансовые возможности ограничены 200 долларами.\", \"Hesab edirəm ki, belə bir biznesə başlamaq 2 000 dollara qədər ola bilər, lakin hazırda maddi imkanlarım 200 dollarla məhduddur.\", \"I believe starting such a business may cost up to $2,000, but right now my financial means are limited to $200.\", \"Böyle bir işe başlamanın 2.000 dolara kadar tutabileceğini düşünüyorum, ancak şu anda maddi olanaklarım 200 dolarla sınırlı.\"),\n    ],\n    [4, 3, 2, 1]", 1),
    ('function setLanguage(v){state.lang=v;save();render()}',
     "const LANG_LABELS={ka:'GEO',kk:'KZ',ky:'KG'};\nfunction langLabel(l){return LANG_LABELS[l]||String(l).toUpperCase()}\nfunction setLanguage(v){state.lang=v;save();render()}", 1),
    ("onclick=\"setLanguage('${l}')\">${l.toUpperCase()}</button>", "onclick=\"setLanguage('${l}')\">${langLabel(l)}</button>", 2),
    ("${state.lang===lang?'selected':''}>${lang.toUpperCase()}</option>", "${state.lang===lang?'selected':''}>${langLabel(lang)}</option>", 1),
]


def main() -> int:
    raw = SOURCE.read_bytes()
    if hashlib.sha256(raw).hexdigest() != EXPECTED:
        print('reference HTML hash mismatch', file=sys.stderr)
        return 1
    text = raw.decode('utf-8')
    for item in PATCHES:
        old, new = item[0], item[1]
        expected = item[2] if len(item) > 2 else 1
        count = text.count(old)
        if count != expected:
            print(f'patch anchor found {count} times: {old[:70]!r}', file=sys.stderr)
            return 1
        text = text.replace(old, new)
    for old, new in RU_TEXT_FIXES:
        count = text.count(old)
        if count < 1:
            print(f'Russian text fix not found: {old[:70]!r}', file=sys.stderr)
            return 1
        text = text.replace(old, new)
    # Browsers that opened the site before the proofreading keep test 1 in localStorage with the old Russian
    # wording, which the translation maps no longer know (Russian lines showed up in the Turkish test).
    # Old texts are upgraded on load, and the translator also accepts the old wording. Added after the fixes
    # above, so the old phrases in this block are not rewritten.
    pairs = json.dumps([[o, n] for o, n in RU_TEXT_FIXES], ensure_ascii=False).replace('<', '\\u003c')
    stale = [
        ('function renderPage(){',
         'function ruFixPairs(){return ' + pairs + ';}\n'
         "function ruFixText(s){if(typeof s!=='string'||!s)return s;for(const [o,n] of ruFixPairs())if(s.includes(o))s=s.split(o).join(n);return s;}\n"
         "function ruFixQuestions(qs){return (qs||[]).map(q=>({...q,text:ruFixText(q.text),short:ruFixText(q.short),"
         "opts:Array.isArray(q.opts)?q.opts.map(ruFixText):q.opts}));}\n"
         'function renderPage(){'),
        ('questions:complete?prior.questions:template.questions', 'questions:complete?ruFixQuestions(prior.questions):template.questions'),
        ('let direct=FULL_I18N[inner]?.[l]||FULL_I18N[inner]?.en;',
         "let direct=FULL_I18N[inner]?.[l]||FULL_I18N[inner]?.en;if(!direct){const fx=ruFixText(inner);if(fx!==inner)direct=FULL_I18N[fx]?.[l]||FULL_I18N[fx]?.en;}"),
    ]
    for old, new in stale:
        if text.count(old) != 1:
            print(f'stale-text patch anchor found {text.count(old)} times: {old[:70]!r}', file=sys.stderr)
            return 1
        text = text.replace(old, new)
    # a link with lang=… opened for the first time on a phone in another of our languages opens in the phone's language:
    # otherwise Chrome translates the page itself (Google turned «Отчество» into a second «Soyadı» for a partner in Turkey)
    entry_old = "if(uiLanguages.includes(entryHash.get('lang'))){ state.lang=entryHash.get('lang');"
    if text.count(entry_old) != 1:
        print('entry language anchor not found', file=sys.stderr)
        return 1
    text = text.replace(entry_old, "var browserLang=(()=>{ let saved=null; try{saved=localStorage.getItem('academy-lang')}catch{} if(saved) return null; "
                        "const c=String((navigator.languages&&navigator.languages[0])||navigator.language||'').toLowerCase().split('-')[0]; return c!=='en'&&uiLanguages.includes(c)?c:null; })();\n"
                        "if(browserLang&&entryHash.has('lang')) entryHash.set('lang',browserLang);\n" + entry_old, 1)
    # the sidebar logo in the colours of the office background (yellow centre head, teal and dark blue): tools/brand/logo.webp
    logo_old = re.search(r'(class="academy-sidebar-logo" width="120" height="120" src=")data:image/webp;base64,[^"]+"', text)
    if not logo_old:
        print('sidebar logo anchor not found', file=sys.stderr)
        return 1
    text = text.replace(logo_old.group(0), logo_old.group(1) + 'data:image/webp;base64,'
                        + __import__('base64').b64encode((ROOT / 'tools' / 'brand' / 'logo.webp').read_bytes()).decode() + '"', 1)
    # language button labels: Georgian GEO, Kazakh KZ, Kyrgyz KG (the language codes ka/kk/ky stay as they are)
    for old, new, expected in LANG_LABEL_PATCHES:
        count = text.count(old)
        if count != expected:
            print(f'language label anchor found {count} times: {old[:70]!r}', file=sys.stderr)
            return 1
        text = text.replace(old, new)
    if 'chatgpt' in text.replace('signInChatGPT', '').lower():
        print('provider reference left in output', file=sys.stderr)
        return 1
    # az/tr: a web link is «link» everywhere (tools/link_words.py)
    sys.path.insert(0, str(ROOT / 'tools'))
    from link_words import link_words
    text = link_words(text)
    TARGET.parent.mkdir(parents=True, exist_ok=True)
    TARGET.write_text(text, encoding='utf-8')
    print(TARGET.relative_to(ROOT))
    return 0


if __name__ == '__main__':
    sys.exit(main())
