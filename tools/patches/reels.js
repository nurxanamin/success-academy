// ---- Home page: three short invitation videos (network entrepreneurs, ordinary people, students). Each send makes a
// personal one-time link: the person sees only the video and «Пройти тест», answers the compliance test and leaves
// name, surname and phone; the result comes to «Результаты тестирования». Nothing else of the cabinet opens by it.
// The videos are uploaded in the admin panel (lesson keys r1..r3, per language like the lessons).
const REEL_KEYS=['r1','r2','r3'];
const REEL_TX={
  ru:{wTitle:'Кто смотрит видео',wLead:'Каждая отправленная ссылка: открыл ли человек видео, сколько посмотрел и прошёл ли тест. Обновляется само.',wSent:'Отправлено',wVideo:'Видео',wWatched:'Просмотр',wTest:'Тест',wNot:'не открывал',wFull:'досмотрел',wNoTest:'ещё не прошёл',wEmpty:'Пока нет отправленных видео-приглашений.',wOpened:'открыл',title:'Видео-приглашения',lead:'Отправьте человеку короткое видео. После просмотра он нажмёт «Пройти тест», ответит на вопросы теста на соответствие и оставит имя и телефон. Результат придёт в «Результаты тестирования».',r1:'Для сетевых предпринимателей',r2:'Для обычных людей',r3:'Для студентов',send:'Отправить ссылку',soon:'Видео скоро появится',take:'Пройти тест',takeLead:'Посмотрите видео, затем нажмите кнопку ниже и ответьте на несколько вопросов.',phone:'Телефон *',phonePh:'+994 …',lastStep:'Остался последний шаг — укажите имя, фамилию и телефон.',msg:'Посмотрите короткое видео и пройдите тест:',once:'Каждая ссылка личная и работает один раз. Для следующего человека нажмите «Отправить ссылку» ещё раз.',copy:'Скопировать',share:'Поделиться',linkTitle:'Ссылка для отправки',open:'Открыть видео',tag:'видео'},
  az:{wTitle:'Videoya kim baxır',wLead:'Göndərilən hər keçid: insan videonu açıbmı, nə qədər baxıb və testdən keçibmi. Özü yenilənir.',wSent:'Göndərilib',wVideo:'Video',wWatched:'Baxış',wTest:'Test',wNot:'açmayıb',wFull:'sonadək baxıb',wNoTest:'hələ keçməyib',wEmpty:'Hələ göndərilmiş video-dəvət yoxdur.',wOpened:'açıb',title:'Video-dəvətlər',lead:'İnsana qısa video göndərin. Baxdıqdan sonra o, «Testdən keç» düyməsini basacaq, uyğunluq testinin suallarını cavablandıracaq və adını, telefonunu qeyd edəcək. Nəticə «Test nəticələri» bölməsinə gələcək.',r1:'Şəbəkə sahibkarları üçün',r2:'Adi insanlar üçün',r3:'Tələbələr üçün',send:'Keçidi göndər',soon:'Video tezliklə əlavə olunacaq',take:'Testdən keç',takeLead:'Videoya baxın, sonra aşağıdakı düyməni basın və bir neçə suala cavab verin.',phone:'Telefon *',phonePh:'+994 …',lastStep:'Son addım qaldı — adınızı, soyadınızı və telefonunuzu yazın.',msg:'Qısa videoya baxın və testdən keçin:',once:'Hər keçid şəxsidir və bir dəfə işləyir. Növbəti insan üçün «Keçidi göndər» düyməsini yenidən basın.',copy:'Kopyala',share:'Paylaş',linkTitle:'Göndəriləcək keçid',open:'Videonu aç',tag:'video'},
  en:{wTitle:'Who is watching',wLead:'Every link you sent: whether the person opened the video, how much they watched and whether they took the test. Updates by itself.',wSent:'Sent',wVideo:'Video',wWatched:'Watched',wTest:'Test',wNot:'not opened',wFull:'watched to the end',wNoTest:'not taken yet',wEmpty:'No invitation videos sent yet.',wOpened:'opened',title:'Video invitations',lead:'Send a person a short video. After watching it they press «Take the test», answer the compliance test and leave their name and phone. The result comes to «Test results».',r1:'For network entrepreneurs',r2:'For ordinary people',r3:'For students',send:'Send a link',soon:'The video is coming soon',take:'Take the test',takeLead:'Watch the video, then press the button below and answer a few questions.',phone:'Phone *',phonePh:'+1 …',lastStep:'One last step — enter your name, surname and phone.',msg:'Watch a short video and take the test:',once:'Every link is personal and works once. For the next person press «Send a link» again.',copy:'Copy',share:'Share',linkTitle:'Link to send',open:'Open the video',tag:'video'},
  tr:{wTitle:'Videoyu kim izliyor',wLead:'Gönderdiğiniz her bağlantı: kişi videoyu açtı mı, ne kadar izledi ve testi çözdü mü. Kendiliğinden güncellenir.',wSent:'Gönderildi',wVideo:'Video',wWatched:'İzleme',wTest:'Test',wNot:'açmadı',wFull:'sonuna kadar izledi',wNoTest:'henüz çözmedi',wEmpty:'Henüz gönderilmiş video davet yok.',wOpened:'açtı',title:'Video davetler',lead:'Kişiye kısa bir video gönderin. İzledikten sonra «Teste başla» düğmesine basacak, uygunluk testinin sorularını yanıtlayacak ve adını, telefonunu bırakacak. Sonuç «Test sonuçları» bölümüne gelecek.',r1:'Network girişimcileri için',r2:'Sıradan insanlar için',r3:'Öğrenciler için',send:'Bağlantı gönder',soon:'Video yakında eklenecek',take:'Teste başla',takeLead:'Videoyu izleyin, ardından aşağıdaki düğmeye basın ve birkaç soruyu yanıtlayın.',phone:'Telefon *',phonePh:'+90 …',lastStep:'Son bir adım kaldı — adınızı, soyadınızı ve telefonunuzu yazın.',msg:'Kısa videoyu izleyin ve testi çözün:',once:'Her bağlantı kişiseldir ve bir kez çalışır. Sonraki kişi için «Bağlantı gönder» düğmesine yeniden basın.',copy:'Kopyala',share:'Paylaş',linkTitle:'Gönderilecek bağlantı',open:'Videoyu aç',tag:'video'},
  uk:{wTitle:'Хто дивиться відео',wLead:'Кожне надіслане посилання: чи відкрила людина відео, скільки переглянула і чи пройшла тест. Оновлюється саме.',wSent:'Надіслано',wVideo:'Відео',wWatched:'Перегляд',wTest:'Тест',wNot:'не відкривав(ла)',wFull:'додивився(лась)',wNoTest:'ще не пройшов(ла)',wEmpty:'Поки немає надісланих відеозапрошень.',wOpened:'відкрив(ла)',title:'Відеозапрошення',lead:'Надішліть людині коротке відео. Після перегляду вона натисне «Пройти тест», відповість на запитання тесту на відповідність і залишить ім’я та телефон. Результат надійде в «Результати тестування».',r1:'Для мережевих підприємців',r2:'Для звичайних людей',r3:'Для студентів',send:'Надіслати посилання',soon:'Відео незабаром з’явиться',take:'Пройти тест',takeLead:'Перегляньте відео, потім натисніть кнопку нижче й дайте відповідь на кілька запитань.',phone:'Телефон *',phonePh:'+380 …',lastStep:'Залишився останній крок — вкажіть ім’я, прізвище та телефон.',msg:'Перегляньте коротке відео й пройдіть тест:',once:'Кожне посилання особисте і працює один раз. Для наступної людини натисніть «Надіслати посилання» ще раз.',copy:'Скопіювати',share:'Поділитися',linkTitle:'Посилання для надсилання',open:'Відкрити відео',tag:'відео'},
  ka:{wTitle:'ვინ უყურებს ვიდეოს',wLead:'ყოველი გაგზავნილი ბმული: გახსნა თუ არა ადამიანმა ვიდეო, რამდენი ნახა და გაიარა თუ არა ტესტი. თავისით ახლდება.',wSent:'გაგზავნილია',wVideo:'ვიდეო',wWatched:'ნახვა',wTest:'ტესტი',wNot:'არ გაუხსნია',wFull:'ბოლომდე ნახა',wNoTest:'ჯერ არ გაუვლია',wEmpty:'ჯერ არ არის გაგზავნილი ვიდეო-მოწვევები.',wOpened:'გახსნა',title:'ვიდეო-მოწვევები',lead:'გაუგზავნეთ ადამიანს მოკლე ვიდეო. ნახვის შემდეგ ის დააჭერს «ტესტის გავლას», უპასუხებს შესაბამისობის ტესტის კითხვებს და დატოვებს სახელსა და ტელეფონს. შედეგი მოვა «ტესტირების შედეგებში».',r1:'ქსელური მეწარმეებისთვის',r2:'ჩვეულებრივი ადამიანებისთვის',r3:'სტუდენტებისთვის',send:'ბმულის გაგზავნა',soon:'ვიდეო მალე დაემატება',take:'ტესტის გავლა',takeLead:'ნახეთ ვიდეო, შემდეგ დააჭირეთ ქვემოთ მოცემულ ღილაკს და უპასუხეთ რამდენიმე კითხვას.',phone:'ტელეფონი *',phonePh:'+995 …',lastStep:'დარჩა ბოლო ნაბიჯი — მიუთითეთ სახელი, გვარი და ტელეფონი.',msg:'ნახეთ მოკლე ვიდეო და გაიარეთ ტესტი:',once:'ყოველი ბმული პირადია და ერთხელ მუშაობს. შემდეგი ადამიანისთვის კვლავ დააჭირეთ «ბმულის გაგზავნას».',copy:'კოპირება',share:'გაზიარება',linkTitle:'გასაგზავნი ბმული',open:'ვიდეოს გახსნა',tag:'ვიდეო'},
  uz:{wTitle:'Videoni kim koʻrmoqda',wLead:'Yuborilgan har bir havola: inson videoni ochdimi, qancha koʻrdi va testdan oʻtdimi. Oʻzi yangilanadi.',wSent:'Yuborilgan',wVideo:'Video',wWatched:'Koʻrish',wTest:'Test',wNot:'ochmagan',wFull:'oxirigacha koʻrgan',wNoTest:'hali oʻtmagan',wEmpty:'Hali yuborilgan video-takliflar yoʻq.',wOpened:'ochgan',title:'Video-takliflar',lead:'Insonga qisqa video yuboring. Koʻrgandan soʻng u «Testdan oʻtish» tugmasini bosadi, moslik testi savollariga javob beradi va ismi hamda telefonini qoldiradi. Natija «Test natijalari» boʻlimiga keladi.',r1:'Tarmoq tadbirkorlari uchun',r2:'Oddiy odamlar uchun',r3:'Talabalar uchun',send:'Havolani yuborish',soon:'Video tez orada qoʻshiladi',take:'Testdan oʻtish',takeLead:'Videoni koʻring, soʻng quyidagi tugmani bosing va bir nechta savolga javob bering.',phone:'Telefon *',phonePh:'+998 …',lastStep:'Oxirgi qadam qoldi — ismingiz, familiyangiz va telefoningizni yozing.',msg:'Qisqa videoni koʻring va testdan oʻting:',once:'Har bir havola shaxsiy va bir marta ishlaydi. Keyingi odam uchun «Havolani yuborish» tugmasini yana bosing.',copy:'Nusxalash',share:'Ulashish',linkTitle:'Yuboriladigan havola',open:'Videoni ochish',tag:'video'},
  kk:{wTitle:'Бейнені кім көріп жатыр',wLead:'Жіберілген әр сілтеме: адам бейнені ашты ма, қаншасын көрді және тест тапсырды ма. Өзі жаңарады.',wSent:'Жіберілді',wVideo:'Бейне',wWatched:'Көру',wTest:'Тест',wNot:'ашпаған',wFull:'соңына дейін көрді',wNoTest:'әлі тапсырмаған',wEmpty:'Әзірге жіберілген бейне-шақырулар жоқ.',wOpened:'ашты',title:'Бейне-шақырулар',lead:'Адамға қысқа бейне жіберіңіз. Көргеннен кейін ол «Тест тапсыру» батырмасын басып, сәйкестік тестінің сұрақтарына жауап береді және аты мен телефонын қалдырады. Нәтиже «Тест нәтижелері» бөліміне келеді.',r1:'Желілік кәсіпкерлер үшін',r2:'Қарапайым адамдар үшін',r3:'Студенттер үшін',send:'Сілтеме жіберу',soon:'Бейне жақында қосылады',take:'Тест тапсыру',takeLead:'Бейнені көріңіз, содан кейін төмендегі батырманы басып, бірнеше сұраққа жауап беріңіз.',phone:'Телефон *',phonePh:'+7 …',lastStep:'Соңғы қадам қалды — атыңызды, тегіңізді және телефоныңызды жазыңыз.',msg:'Қысқа бейнені көріп, тест тапсырыңыз:',once:'Әр сілтеме жеке және бір рет жұмыс істейді. Келесі адам үшін «Сілтеме жіберу» батырмасын қайта басыңыз.',copy:'Көшіру',share:'Бөлісу',linkTitle:'Жіберілетін сілтеме',open:'Бейнені ашу',tag:'бейне'},
  mn:{wTitle:'Видеог хэн үзэж байна',wLead:'Илгээсэн холбоос бүр: хүн видеог нээсэн эсэх, хэр их үзсэн, тест өгсөн эсэх. Өөрөө шинэчлэгдэнэ.',wSent:'Илгээсэн',wVideo:'Видео',wWatched:'Үзсэн',wTest:'Тест',wNot:'нээгээгүй',wFull:'эцэс хүртэл үзсэн',wNoTest:'одоохондоо өгөөгүй',wEmpty:'Одоогоор илгээсэн видео урилга алга.',wOpened:'нээсэн',title:'Видео урилга',lead:'Хүнд богино видео илгээгээрэй. Үзсэний дараа тэр «Тест өгөх» товчийг дарж, тохирлын тестийн асуултад хариулаад нэр, утсаа үлдээнэ. Үр дүн «Тестийн үр дүн» хэсэгт ирнэ.',r1:'Сүлжээний бизнес эрхлэгчдэд',r2:'Энгийн хүмүүст',r3:'Оюутнуудад',send:'Холбоос илгээх',soon:'Видео удахгүй нэмэгдэнэ',take:'Тест өгөх',takeLead:'Видеог үзээд доорх товчийг дарж, хэдэн асуултад хариулна уу.',phone:'Утас *',phonePh:'+976 …',lastStep:'Сүүлийн алхам үлдлээ — нэр, овог, утсаа бичнэ үү.',msg:'Богино видеог үзээд тест өгнө үү:',once:'Холбоос бүр хувийнх бөгөөд нэг удаа ажиллана. Дараагийн хүнд «Холбоос илгээх» товчийг дахин дарна уу.',copy:'Хуулах',share:'Хуваалцах',linkTitle:'Илгээх холбоос',open:'Видеог нээх',tag:'видео'},
  ky:{wTitle:'Видеону ким көрүп жатат',wLead:'Жөнөтүлгөн ар бир шилтеме: адам видеону ачтыбы, канчасын көрдү жана тест тапшырдыбы. Өзү жаңыланат.',wSent:'Жөнөтүлдү',wVideo:'Видео',wWatched:'Көрүү',wTest:'Тест',wNot:'ачкан жок',wFull:'аягына чейин көрдү',wNoTest:'азырынча тапшыра элек',wEmpty:'Азырынча жөнөтүлгөн видео-чакыруулар жок.',wOpened:'ачты',title:'Видео-чакыруулар',lead:'Адамга кыска видео жөнөтүңүз. Көргөндөн кийин ал «Тест тапшыруу» баскычын басып, шайкештик тестинин суроолоруна жооп берет жана атын, телефонун калтырат. Жыйынтык «Тесттин жыйынтыктары» бөлүмүнө келет.',r1:'Тармактык ишкерлер үчүн',r2:'Жөнөкөй адамдар үчүн',r3:'Студенттер үчүн',send:'Шилтеме жөнөтүү',soon:'Видео жакында кошулат',take:'Тест тапшыруу',takeLead:'Видеону көрүп, андан кийин төмөнкү баскычты басып, бир нече суроого жооп бериңиз.',phone:'Телефон *',phonePh:'+996 …',lastStep:'Акыркы кадам калды — атыңызды, фамилияңызды жана телефонуңузду жазыңыз.',msg:'Кыска видеону көрүп, тест тапшырыңыз:',once:'Ар бир шилтеме жеке жана бир жолу иштейт. Кийинки адам үчүн «Шилтеме жөнөтүү» баскычын кайра басыңыз.',copy:'Көчүрүү',share:'Бөлүшүү',linkTitle:'Жөнөтүлүүчү шилтеме',open:'Видеону ачуу',tag:'видео'}
};
const reelt=k=>(REEL_TX[state.lang]||REEL_TX.en)[k]??REEL_TX.ru[k];
const REEL_FILE=/\/media\/|\.(mp4|webm|m4v|mov)(\?|#|$)/i;
let reelLoading=null;
function reelLessons(then){
  if(web.lessons||!online) return true;
  if(!reelLoading&&typeof loadLessons==='function') reelLoading=loadLessons().finally(()=>{ reelLoading=null; if(web.lessons) then(); });
  return false;
}
function reelSrc(key,lang){ const l=(web.lessons||{})[key]; const v=l&&typeof lessonVideoFor==='function'?lessonVideoFor(l,lang||state.lang):''; return v?new URL(v,location.href).href:''; }
function reelPoster(key,lang){ const l=(web.lessons||{})[key]; const c=l&&typeof lessonCoverFor==='function'?lessonCoverFor(l,lang||state.lang):''; return c?new URL(c,location.href).href:''; }
function reelMedia(key,lang){
  const v=reelSrc(key,lang), c=reelPoster(key,lang);
  if(v&&REEL_FILE.test(v)) return `<video class="reel-video" controls playsinline preload="metadata" src="${esc(v)}"${c?` poster="${esc(c)}"`:''}></video>`;
  if(v) return `<a class="reel-empty" href="${esc(v)}" target="_blank" rel="noopener">${c?`<img src="${esc(c)}" alt="">`:''}<span>▶ ${esc(reelt('open'))}</span></a>`;
  return `<div class="reel-empty">${c?`<img src="${esc(c)}" alt="">`:''}<span>${esc(reelt('soon'))}</span></div>`;
}
function renderReels(){
  reelLessons(()=>{ if(state.active==='dashboard'&&!document.getElementById('overlay').innerHTML) render(); });
  return `<section class="card section reels"><h2>🎬 ${esc(reelt('title'))}</h2><p class="muted small">${esc(reelt('lead'))}</p><div class="reel-grid">${REEL_KEYS.map((k,i)=>`<article class="reel" data-reel="${i+1}">${reelMedia(k)}<h3>${esc(reelt(k))}</h3><button type="button" class="btn reel-send" onclick="reelSend(${i+1})"${reelSrc(k)?'':' disabled'}>🔗 ${esc(reelt('send'))}</button></article>`).join('')}</div></section>`+reelWatchHtml();
}
async function reelSend(reel){
  if(!online) return toast(ui('resultsOnlineOnly'));
  let token;
  try{ token=(await callApi('test-links',{testId:1,reel,requestKey:uid()},deviceKey(activeMember()))).token; }
  catch(e){ return toast(ui(e.message==='restricted'?'testSender':(Object.hasOwn(uiText,e.message)?e.message:'serviceError'))); }
  if(typeof webCache!=='undefined'&&webCache.testLinks) webCache.testLinks.at=0;
  reelAt=0; reelFetch();
  const url=livePage('#take='+encodeURIComponent(token)), msg=reelt('msg')+' '+url;
  window.__reelShare={url,msg};
  showModal(reelt('linkTitle')+' · '+reelt('r'+reel),`<p class="muted small">${esc(reelt('once'))}</p><div class="linktext" data-preserve>${esc(url)}</div>`,
    `<button class="btn ghost" onclick="copyText(window.__reelShare.url)">${esc(reelt('copy'))}</button>`+
    (navigator.share?`<button class="btn ghost" onclick="navigator.share({text:window.__reelShare.msg}).catch(()=>{})">${esc(reelt('share'))}</button>`:'')+
    `<a class="btn" href="https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(reelt('msg'))}" target="_blank" rel="noopener">Telegram</a>`+
    `<a class="btn mint" href="https://wa.me/?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">WhatsApp</a>`);
}
// the person who opened the link: first only the video and «Пройти тест», then the test, then name, surname, phone
function reelIntro(token,l){
  document.getElementById('overlay').innerHTML='';
  const app=document.getElementById('app');
  if(!reelLessons(()=>renderPublicTake(token))){ app.innerHTML=`<div class="page-take"><div class="takebox"><p role="status">${esc(ui('loading'))}</p></div></div>`; return; }
  const key='r'+l.reel;
  app.innerHTML=`<div class="page-take"><div class="takebox reel-take"><div class="duo"><div class="brandicon" style="height:34px;width:34px">A</div><div class="micro muted">${esc(ui('academy'))}</div></div><div class="reel-take-media">${reelMedia(key,reelLinkLang())}</div><p class="muted small">${esc(reelt('takeLead'))}</p><button type="button" class="btn reel-go" onclick="reelStart('${esc(token)}')">${esc(reelt('take'))} →</button></div></div>`;
  reelTrack(token);
}
function reelTrack(token){
  const v=document.querySelector('.reel-take video.reel-video');
  const send=(pct,last)=>{ try{ fetch('/api/academy/test-watch',{method:'POST',keepalive:!!last,credentials:'same-origin',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({token,pct})}).catch(()=>{}); }catch{} };
  send(0);                                   // opened
  if(!v||v._rt) return; v._rt=1;
  let best=0, sent=0;
  const pctNow=()=>v.duration&&isFinite(v.duration)?Math.min(100,Math.floor(v.currentTime/v.duration*100)):0;
  v.addEventListener('timeupdate',()=>{ const p=pctNow(); if(p>best) best=p; if(best>=sent+10||(best>=98&&sent<100)){ sent=best>=98?100:best; send(sent); } });
  v.addEventListener('ended',()=>{ best=100; if(sent<100){ sent=100; send(100); } });
  const flush=()=>{ if(best>sent){ sent=best; send(best,true); } };
  v.addEventListener('pause',flush); window.addEventListener('pagehide',flush);
  document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden') flush(); });
}
function reelStart(token){
  document.querySelectorAll('.reel-take video').forEach(v=>{ try{v.pause();}catch{} });
  window.__answerDraft={token,index:0,answers:{},name:'',phone:'',started:true};
  renderPublicTake(token); window.scrollTo(0,0);
}
function reelForm(l){
  if(!l||!l.reel) return;
  const f=document.querySelector('.page-take form'); if(!f||f.elements.phone) return;
  const nm=f.elements.name&&f.elements.name.closest('label'); if(!nm) return;
  const d=window.__answerDraft||{};
  nm.insertAdjacentHTML('afterend',`<label class="field"><span>${esc(reelt('phone'))}</span><input name="phone" type="tel" inputmode="tel" required minlength="5" maxlength="40" autocomplete="tel" placeholder="${esc(reelt('phonePh'))}" value="${esc(d.phone||'')}" oninput="if(window.__answerDraft)window.__answerDraft.phone=this.value"></label>`);
  const note=document.querySelector('.page-take .note'); if(note) note.textContent=reelt('lastStep');
}
// the language the sender's cabinet was in rides in the link (?l=az): the person gets the video the sender chose —
// also in a private window or on a phone in another language. The page itself follows it too, unless this browser
// already has a language picked on the site (read before the page start saves one).
const REEL_LINK_LANG=(()=>{ try{ return new URLSearchParams(location.search).get('l')||''; }catch{ return ''; } })();   // checked on use: the languages list is completed later
const REEL_SAVED_LANG=(()=>{ try{ return localStorage.getItem('academy-lang')||''; }catch{ return ''; } })();
function reelLinkLang(){
  const ok=uiLanguages.includes(REEL_LINK_LANG);
  if(!ok) return state.lang;
  if(!REEL_SAVED_LANG&&!reelLinkLang.done&&state.lang!==REEL_LINK_LANG){ reelLinkLang.done=true; state.lang=REEL_LINK_LANG; try{ save(); localStorage.setItem('academy-lang',state.lang); }catch{} }
  return REEL_LINK_LANG;
}
const reelBaseTake=renderPublicTake;
renderPublicTake=function(token){
  const l=typeof findTestLink==='function'?findTestLink(token):null;
  const d=window.__answerDraft;
  if(l&&l.reel) reelLinkLang();
  if(l&&l.reel&&!l.used&&!(d&&d.token===token&&d.started)) return reelIntro(token,l);
  const out=reelBaseTake(token);
  try{ reelForm(l); }catch{}
  return out;
};
// «Кто смотрит видео»: every link sent from a video — opened or not, how far watched, the test result. The table
// refreshes itself every 20 s while the home page is open (only the table: a playing video in a card goes on).
let reelRows=null, reelAt=0;
function reelWatchHtml(){
  if(!online) return '';
  if(reelRows===null){ reelFetch(); return `<section class="card section reel-watch"><h2>👁 ${esc(reelt('wTitle'))}</h2><div id="reel-watch-body"><p class="muted small">${esc(ui('loading'))}</p></div></section>`; }
  return `<section class="card section reel-watch"><h2>👁 ${esc(reelt('wTitle'))}</h2><p class="muted small">${esc(reelt('wLead'))}</p><div id="reel-watch-body">${reelWatchBody()}</div></section>`;
}
function reelWatchBody(){
  const rows=(reelRows||[]).slice(0,30);
  if(!rows.length) return `<div class="empty">${esc(reelt('wEmpty'))}</div>`;
  const when=s=>{ try{ return typeof fmtDate==='function'?fmtDate(s):new Date(s).toLocaleString(); }catch{ return ''; } };
  return `<div class="tablewrap"><table class="tabled"><thead><tr><th>${esc(reelt('wSent'))}</th><th>${esc(reelt('wVideo'))}</th><th>${esc(reelt('wWatched'))}</th><th>${esc(reelt('wTest'))}</th></tr></thead><tbody>${rows.map(r=>{
    const p=r.watchPct||0;
    const watch=!r.openedAt?`<span class="muted">${esc(reelt('wNot'))}</span>`:`<div class="reel-bar" title="${p}%"><div style="width:${Math.max(p,2)}%"></div></div><span class="reel-pct${p>=100?' full':''}">${p>=100?'✓ '+esc(reelt('wFull')):p?p+'%':esc(reelt('wOpened'))}</span>`;
    const test=r.used?`<b data-preserve>${esc(r.name||'')}</b> · <b>${r.score==null?'':r.score+'/'+r.max}</b>`:`<span class="muted">${esc(reelt('wNoTest'))}</span>`;
    return `<tr><td>${when(r.createdAt)}</td><td>${esc(reelt('r'+r.reel))}</td><td class="reel-watch-cell">${watch}</td><td>${test}</td></tr>`;}).join('')}</tbody></table></div>`;
}
async function reelFetch(){
  if(!online||reelAt&&Date.now()-reelAt<5000) return;
  reelAt=Date.now();
  try{ const d=await callApi('test-links',undefined,deviceKey(activeMember())); reelRows=(d.rows||[]).filter(r=>r.reel); }catch{ if(reelRows===null) reelRows=[]; }
  const box=document.getElementById('reel-watch-body');
  if(box){ const lead=box.previousElementSibling; box.innerHTML=reelWatchBody(); if(lead&&lead.tagName==='H2') lead.insertAdjacentHTML('afterend',`<p class="muted small">${esc(reelt('wLead'))}</p>`); }
}
setInterval(()=>{ if(typeof state!=='undefined'&&state.active==='dashboard'&&document.visibilityState==='visible'&&document.getElementById('reel-watch-body')){ reelAt=0; reelFetch(); } },20000);

// «Результаты тестирования»: which video the person watched
function reelTag(r){ return r&&r.reel?` <span class="chip reel-chip">🎬 ${esc(reelt('r'+r.reel))}</span>`:''; }
