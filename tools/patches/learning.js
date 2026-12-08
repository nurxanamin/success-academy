
// ---- Course progress kept on the server (the sponsor sees it) and the Academy certificate ----
const LN_TX={
  ru:{cert:'СЕРТИФИКАТ',certSub:'об окончании обучения',confirms:'Настоящим подтверждается, что',done:'успешно завершил(а) полный курс обучения «Академия успеха»: вводные уроки и модули, всего видеоуроков — {n}.',issued:'Дата выдачи',number:'№',academy:'Академия успеха',status:'Сертифицированный партнёр',menu:'Мой сертификат',congrats:'Поздравляем! Вы сертифицированы',congratsText:'Вы прошли весь курс Академии успеха. Ваш сертификат готов — он всегда доступен в разделе «Мой сертификат».',open:'Открыть сертификат',download:'Скачать (PNG)',print:'Распечатать / PDF',pageLead:'Ваш именной сертификат об окончании полного курса Академии успеха. Его видят ваш спонсор и администрация.',notYet:'Сертификат появится, когда вы посмотрите все видеоуроки курса в разделе «Академия».',bannerTodo:'Посмотрите все видеоуроки курса ({n}) — и получите именной сертификат Академии успеха.',bannerDone:'Вы сертифицированы! Ваш сертификат готов.',learn:'Обучение',last:'Последняя активность',details:'Что пройдено',certified:'Сертифицирован',notStarted:'Ещё не начал(а) обучение',certCount:'Сертифицированы',step:'Шаг',module:'Модуль'},
  az:{cert:'SERTİFİKAT',certSub:'təhsilin bitirilməsi haqqında',confirms:'Bununla təsdiq edilir ki,',done:'«Uğur Akademiyası» tam təlim kursunu — {n} video dərsi: giriş dərsləri və modullar — uğurla başa vurmuşdur.',issued:'Verilmə tarixi',number:'№',academy:'Uğur Akademiyası',status:'Sertifikatlı partnyor',menu:'Sertifikatım',congrats:'Təbriklər! Siz sertifikat aldınız',congratsText:'Uğur Akademiyasının bütün kursunu keçdiniz. Sertifikatınız hazırdır — o, həmişə «Sertifikatım» bölməsindədir.',open:'Sertifikatı aç',download:'Yüklə (PNG)',print:'Çap et / PDF',pageLead:'Uğur Akademiyasının tam kursunu bitirdiyinizə dair adınıza sertifikat. Onu sponsorunuz və rəhbərlik görür.',notYet:'Sertifikat «Akademiya» bölməsində kursun bütün video dərslərini izlədikdə görünəcək.',bannerTodo:'Kursun bütün {n} video dərsini izləyin — və Uğur Akademiyasının adınıza sertifikatını alın.',bannerDone:'Siz sertifikat aldınız! Sertifikatınız hazırdır.',learn:'Təhsil',last:'Son fəaliyyət',details:'Nələr keçilib',certified:'Sertifikatlı',notStarted:'Hələ təhsilə başlamayıb',certCount:'Sertifikatlı',step:'Addım',module:'Modul'},
  en:{cert:'CERTIFICATE',certSub:'of course completion',confirms:'This is to certify that',done:'has successfully completed the full “Success Academy” training course — {n} video lessons: intro lessons and modules.',issued:'Date of issue',number:'No.',academy:'Success Academy',status:'Certified partner',menu:'My certificate',congrats:'Congratulations! You are certified',congratsText:'You have completed the whole Success Academy course. Your certificate is ready — it is always available under “My certificate”.',open:'Open certificate',download:'Download (PNG)',print:'Print / PDF',pageLead:'Your personal certificate for completing the full Success Academy course. Your sponsor and the administration can see it.',notYet:'The certificate appears once you have watched every video lesson of the course in the Academy section.',bannerTodo:'Watch all {n} video lessons of the course — and receive your personal Success Academy certificate.',bannerDone:'You are certified! Your certificate is ready.',learn:'Training',last:'Last activity',details:'What has been completed',certified:'Certified',notStarted:'Has not started the training yet',certCount:'Certified',step:'Step',module:'Module'},
  tr:{cert:'SERTİFİKA',certSub:'eğitimin tamamlanmasına dair',confirms:'İşbu belge ile onaylanır ki',done:'«Başarı Akademisi» eğitim kursunun tamamını — {n} video ders: giriş dersleri ve modüller — başarıyla tamamlamıştır.',issued:'Veriliş tarihi',number:'No.',academy:'Başarı Akademisi',status:'Sertifikalı ortak',menu:'Sertifikam',congrats:'Tebrikler! Sertifikanızı aldınız',congratsText:'Başarı Akademisi kursunun tamamını bitirdiniz. Sertifikanız hazır — her zaman «Sertifikam» bölümünde.',open:'Sertifikayı aç',download:'İndir (PNG)',print:'Yazdır / PDF',pageLead:'Başarı Akademisi kursunu tamamladığınıza dair adınıza düzenlenmiş sertifika. Sponsorunuz ve yönetim görebilir.',notYet:'Sertifika, Akademi bölümünde kursun tüm video derslerini izlediğinizde görünür.',bannerTodo:'Kursun {n} video dersinin hepsini izleyin — ve adınıza Başarı Akademisi sertifikasını alın.',bannerDone:'Sertifikanızı aldınız! Sertifikanız hazır.',learn:'Eğitim',last:'Son etkinlik',details:'Neler tamamlandı',certified:'Sertifikalı',notStarted:'Henüz eğitime başlamadı',certCount:'Sertifikalı',step:'Adım',module:'Modül'},
  uk:{cert:'СЕРТИФІКАТ',certSub:'про закінчення навчання',confirms:'Цим підтверджується, що',done:'успішно завершив(ла) повний курс навчання «Академія успіху»: вступні уроки та модулі, усього відеоуроків — {n}.',issued:'Дата видачі',number:'№',academy:'Академія успіху',status:'Сертифікований партнер',menu:'Мій сертифікат',congrats:'Вітаємо! Ви сертифіковані',congratsText:'Ви пройшли весь курс Академії успіху. Ваш сертифікат готовий — він завжди доступний у розділі «Мій сертифікат».',open:'Відкрити сертифікат',download:'Завантажити (PNG)',print:'Надрукувати / PDF',pageLead:'Ваш іменний сертифікат про закінчення повного курсу Академії успіху. Його бачать ваш спонсор і адміністрація.',notYet:'Сертифікат з’явиться, коли ви переглянете всі відеоуроки курсу в розділі «Академія».',bannerTodo:'Перегляньте всі відеоуроки курсу ({n}) — і отримайте іменний сертифікат Академії успіху.',bannerDone:'Ви сертифіковані! Ваш сертифікат готовий.',learn:'Навчання',last:'Остання активність',details:'Що пройдено',certified:'Сертифікований',notStarted:'Ще не почав(ла) навчання',certCount:'Сертифіковані',step:'Крок',module:'Модуль'},
  ka:{cert:'სერტიფიკატი',certSub:'სწავლის დასრულების შესახებ',confirms:'ამით დასტურდება, რომ',done:'წარმატებით დაასრულა «წარმატების აკადემიის» სრული კურსი — {n} ვიდეოგაკვეთილი: შესავალი გაკვეთილები და მოდულები.',issued:'გაცემის თარიღი',number:'№',academy:'წარმატების აკადემია',status:'სერტიფიცირებული პარტნიორი',menu:'ჩემი სერტიფიკატი',congrats:'გილოცავთ! თქვენ სერტიფიცირებული ხართ',congratsText:'თქვენ გაიარეთ წარმატების აკადემიის მთელი კურსი. სერტიფიკატი მზადაა — ის ყოველთვის ხელმისაწვდომია განყოფილებაში «ჩემი სერტიფიკატი».',open:'სერტიფიკატის გახსნა',download:'ჩამოტვირთვა (PNG)',print:'ბეჭდვა / PDF',pageLead:'თქვენი სახელობითი სერტიფიკატი წარმატების აკადემიის სრული კურსის დასრულებისთვის. მას ხედავენ სპონსორი და ადმინისტრაცია.',notYet:'სერტიფიკატი გამოჩნდება, როცა «აკადემიაში» კურსის ყველა ვიდეოგაკვეთილს ნახავთ.',bannerTodo:'ნახეთ კურსის ყველა {n} ვიდეოგაკვეთილი — და მიიღეთ წარმატების აკადემიის სახელობითი სერტიფიკატი.',bannerDone:'თქვენ სერტიფიცირებული ხართ! სერტიფიკატი მზადაა.',learn:'სწავლა',last:'ბოლო აქტივობა',details:'რა არის გავლილი',certified:'სერტიფიცირებული',notStarted:'ჯერ არ დაუწყია სწავლა',certCount:'სერტიფიცირებული',step:'ნაბიჯი',module:'მოდული'},
  uz:{cert:'SERTIFIKAT',certSub:'oʻqishni tamomlagani haqida',confirms:'Ushbu hujjat bilan tasdiqlanadiki,',done:'«Muvaffaqiyat akademiyasi» toʻliq oʻquv kursini — {n} ta video dars: kirish darslari va modullar — muvaffaqiyatli tamomladi.',issued:'Berilgan sana',number:'№',academy:'Muvaffaqiyat akademiyasi',status:'Sertifikatlangan hamkor',menu:'Mening sertifikatim',congrats:'Tabriklaymiz! Siz sertifikat oldingiz',congratsText:'Siz Muvaffaqiyat akademiyasining butun kursini oʻtdingiz. Sertifikatingiz tayyor — u doim «Mening sertifikatim» boʻlimida.',open:'Sertifikatni ochish',download:'Yuklab olish (PNG)',print:'Chop etish / PDF',pageLead:'Muvaffaqiyat akademiyasining toʻliq kursini tamomlaganingiz haqidagi shaxsiy sertifikatingiz. Uni homiyingiz va maʼmuriyat koʻradi.',notYet:'Sertifikat «Akademiya» boʻlimida kursning barcha video darslarini koʻrganingizda paydo boʻladi.',bannerTodo:'Kursning barcha {n} ta video darsini koʻring — va Muvaffaqiyat akademiyasining shaxsiy sertifikatini oling.',bannerDone:'Siz sertifikat oldingiz! Sertifikatingiz tayyor.',learn:'Oʻqish',last:'Soʻnggi faollik',details:'Nimalar oʻtilgan',certified:'Sertifikatlangan',notStarted:'Hali oʻqishni boshlamagan',certCount:'Sertifikatlangan',step:'Bosqich',module:'Modul'},
  kk:{cert:'СЕРТИФИКАТ',certSub:'оқуды аяқтағаны туралы',confirms:'Осымен расталады:',done:'«Табыс академиясы» толық оқу курсын — {n} бейнесабақ: кіріспе сабақтар мен модульдер — сәтті аяқтады.',issued:'Берілген күні',number:'№',academy:'Табыс академиясы',status:'Сертификатталған серіктес',menu:'Менің сертификатым',congrats:'Құттықтаймыз! Сіз сертификат алдыңыз',congratsText:'Сіз Табыс академиясының бүкіл курсын өттіңіз. Сертификатыңыз дайын — ол әрқашан «Менің сертификатым» бөлімінде.',open:'Сертификатты ашу',download:'Жүктеп алу (PNG)',print:'Басып шығару / PDF',pageLead:'Табыс академиясының толық курсын аяқтағаныңыз туралы атаулы сертификатыңыз. Оны демеушіңіз бен әкімшілік көреді.',notYet:'Сертификат «Академия» бөлімінде курстың барлық бейнесабағын көргенде пайда болады.',bannerTodo:'Курстың барлық {n} бейнесабағын көріңіз — және Табыс академиясының атаулы сертификатын алыңыз.',bannerDone:'Сіз сертификат алдыңыз! Сертификатыңыз дайын.',learn:'Оқу',last:'Соңғы белсенділік',details:'Не өтілді',certified:'Сертификатталған',notStarted:'Әлі оқуды бастамаған',certCount:'Сертификатталған',step:'Қадам',module:'Модуль'},
  mn:{cert:'ГЭРЧИЛГЭЭ',certSub:'сургалт төгссөн тухай',confirms:'Үүгээр баталгаажуулж байна:',done:'«Амжилтын академи»-ийн бүрэн сургалтыг — {n} видео хичээл: танилцуулга хичээл болон модулиудыг амжилттай төгссөн.',issued:'Олгосон огноо',number:'№',academy:'Амжилтын академи',status:'Гэрчилгээтэй түнш',menu:'Миний гэрчилгээ',congrats:'Баяр хүргэе! Та гэрчилгээ авлаа',congratsText:'Та Амжилтын академийн бүх сургалтыг дүүргэлээ. Гэрчилгээ тань бэлэн — «Миний гэрчилгээ» хэсэгт үргэлж байна.',open:'Гэрчилгээ нээх',download:'Татах (PNG)',print:'Хэвлэх / PDF',pageLead:'Амжилтын академийн бүрэн сургалтыг төгссөн таны нэрийн гэрчилгээ. Үүнийг ивээн тэтгэгч болон удирдлага харна.',notYet:'«Академи» хэсэгт сургалтын бүх видео хичээлийг үзсэний дараа гэрчилгээ гарч ирнэ.',bannerTodo:'Сургалтын бүх {n} видео хичээлийг үзээд Амжилтын академийн нэрийн гэрчилгээ аваарай.',bannerDone:'Та гэрчилгээ авлаа! Гэрчилгээ тань бэлэн.',learn:'Сургалт',last:'Сүүлийн идэвх',details:'Юу дүүргэсэн',certified:'Гэрчилгээтэй',notStarted:'Сургалтаа эхлээгүй байна',certCount:'Гэрчилгээтэй',step:'Алхам',module:'Модуль'},
  ky:{cert:'СЕРТИФИКАТ',certSub:'окууну аяктагандыгы тууралуу',confirms:'Ушуну менен тастыкталат:',done:'«Ийгилик академиясы» толук окуу курсун — {n} видеосабак: киришүү сабактары жана модулдар — ийгиликтүү аяктады.',issued:'Берилген күнү',number:'№',academy:'Ийгилик академиясы',status:'Сертификатталган өнөктөш',menu:'Менин сертификатым',congrats:'Куттуктайбыз! Сиз сертификат алдыңыз',congratsText:'Сиз Ийгилик академиясынын бүт курсун өттүңүз. Сертификатыңыз даяр — ал дайыма «Менин сертификатым» бөлүмүндө.',open:'Сертификатты ачуу',download:'Жүктөп алуу (PNG)',print:'Басып чыгаруу / PDF',pageLead:'Ийгилик академиясынын толук курсун аяктаганыңыз тууралуу атайын сертификатыңыз. Аны демөөрчүңүз жана администрация көрөт.',notYet:'Сертификат «Академия» бөлүмүндө курстун бардык видеосабагын көргөндө пайда болот.',bannerTodo:'Курстун бардык {n} видеосабагын көрүңүз — жана Ийгилик академиясынын атайын сертификатын алыңыз.',bannerDone:'Сиз сертификат алдыңыз! Сертификатыңыз даяр.',learn:'Окуу',last:'Акыркы активдүүлүк',details:'Эмне өтүлдү',certified:'Сертификатталган',notStarted:'Окууну али баштай элек',certCount:'Сертификатталган',step:'Кадам',module:'Модуль'}
};
const lnt=(k,n)=>String((LN_TX[state.lang]||LN_TX.en)[k]??LN_TX.en[k]).replace('{n}',n??'');
let lnBusy=false, lnLoadedFor='', lnAt=0;
function lnReset(){ web.cert=null; lnLoadedFor=''; }
async function lnLoad(force){
  if(!online||lnBusy||typeof authHasCabinet!=='function'||!authHasCabinet()) return;
  const code=activeMember().code;
  if(!force&&lnLoadedFor===code&&Date.now()-lnAt<20000) return;
  lnBusy=true;
  try{
    const r=await apiRaw('progress');           // the server decides what is completed (watched videos, own tests)
    const before=JSON.stringify(state.courseProgress[code]||{})+JSON.stringify(web.watch||{})+(web.cert?web.cert.number:'')+web.linkOpen+JSON.stringify(web.examSummary||null);
    state.courseProgress[code]=Object.fromEntries(Object.keys(r.done).map(k=>[k,true]));
    web.watch=r.watch||{}; web.cert=r.certificate; web.lnFree=!!r.free; if(typeof lnFreeMark==='function') lnFreeMark(); if(typeof exFromProgress==='function') exFromProgress(r); web.linkOpen=r.linkOpen!==false; lnLoadedFor=code; lnAt=Date.now(); save();
    if(before===JSON.stringify(state.courseProgress[code])+JSON.stringify(web.watch)+(web.cert?web.cert.number:'')+web.linkOpen+JSON.stringify(web.examSummary||null)&&!force){ return; }
    if(r.newCertificate){ if(typeof hpAfterClose==='function') hpAfterClose(()=>lnCelebrate()); else lnCelebrate(); }
    if(['academy','dashboard','profile','certificate','invites'].includes(state.active)){ if(document.getElementById('overlay').innerHTML&&typeof hpAfterClose==='function') hpAfterClose(()=>render()); else render(); }   // never close an open video window
  }catch{}finally{lnBusy=false;}
}
async function lnSync(key,done){
  if(!online||!authHasCabinet()) return;
  try{
    const r=await apiRaw('progress',{key,done});
    const had=!!web.cert; web.cert=r.certificate;
    if(r.newCertificate) lnCelebrate(); else if(had!==!!web.cert) render();
  }catch{}
}
function lnDate(iso){ return typeof blDate==='function'?blDate(iso):String(iso||'').slice(0,10); }
function lnWrap(text,max){
  const words=String(text).split(' '), lines=[''];
  for(const w of words){ if((lines[lines.length-1]+' '+w).trim().length>max&&lines[lines.length-1]) lines.push(w); else lines[lines.length-1]=(lines[lines.length-1]+' '+w).trim(); }
  return lines;
}
function lnEsc(s){ return String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])); }
// The certificate itself: one SVG (1600×1131, A4 landscape), shown on the page and turned into PNG / print.
function lnCertSvg(cert){
  const name=(cert&&cert.name)||memberName(activeMember()||{})||'', n=course.length;
  const size=Math.max(46,Math.min(86,Math.floor(1900/Math.max(10,name.length))));
  const lines=lnWrap(lnt('done',n),80), advice=lnt('advice')&&lnt('advice')!=='undefined'?lnWrap('«'+lnt('advice')+'»',88):[];
  const serif="Georgia,'Times New Roman',serif", sans="'Helvetica Neue',Arial,sans-serif";
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1600 1131" width="1600" height="1131" role="img" aria-label="${lnEsc(lnt('cert'))} — ${lnEsc(name)}">
  <defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#e9cf7f"/><stop offset=".5" stop-color="#c49a3c"/><stop offset="1" stop-color="#e7c870"/></linearGradient>
  <radialGradient id="bg" cx=".5" cy=".42" r=".75"><stop offset="0" stop-color="#fffdf7"/><stop offset="1" stop-color="#f4ecd9"/></radialGradient>
  <pattern id="gu" width="34" height="34" patternUnits="userSpaceOnUse"><path d="M0 17h34M17 0v34" stroke="#0b5f63" stroke-opacity=".035" stroke-width="1"/></pattern></defs>
  <rect width="1600" height="1131" fill="url(#bg)"/><rect width="1600" height="1131" fill="url(#gu)"/>
  <rect x="28" y="28" width="1544" height="1075" fill="none" stroke="#0b4f53" stroke-width="20"/>
  <rect x="58" y="58" width="1484" height="1015" fill="none" stroke="url(#lg)" stroke-width="5"/>
  <rect x="72" y="72" width="1456" height="987" fill="none" stroke="url(#lg)" stroke-width="1.6"/>
  ${[[72,72,1,1],[1528,72,-1,1],[72,1059,1,-1],[1528,1059,-1,-1]].map(([x,y,a,b])=>`<path d="M${x} ${y+b*90}v${-b*90}h${a*90}" fill="none" stroke="#0b4f53" stroke-width="7"/><circle cx="${x+a*22}" cy="${y+b*22}" r="7" fill="url(#lg)"/>`).join('')}
  <g transform="translate(800 168)"><circle r="62" fill="#0b4f53"/><circle r="54" fill="none" stroke="url(#lg)" stroke-width="3"/>
    <text y="22" text-anchor="middle" font-family="${serif}" font-size="64" font-weight="700" fill="url(#lg)">A</text></g>
  <text x="800" y="284" text-anchor="middle" font-family="${sans}" font-size="21" letter-spacing="7" fill="#0b4f53" font-weight="700">${lnEsc(lnt('academy').toUpperCase())} · TTS INTERNATIONAL</text>
  <text x="800" y="388" text-anchor="middle" font-family="${serif}" font-size="104" font-weight="700" letter-spacing="14" fill="#0b4f53">${lnEsc(lnt('cert'))}</text>
  <text x="800" y="438" text-anchor="middle" font-family="${serif}" font-size="31" font-style="italic" fill="#a07c2c">${lnEsc(lnt('certSub'))}</text>
  <path d="M560 470h480" stroke="url(#lg)" stroke-width="2"/><path d="M790 470l10-8 10 8-10 8z" fill="url(#lg)"/>
  <text x="800" y="536" text-anchor="middle" font-family="${sans}" font-size="26" fill="#556a6b">${lnEsc(lnt('confirms'))}</text>
  <text x="800" y="${600+size*.28}" text-anchor="middle" font-family="${serif}" font-size="${size}" font-weight="700" fill="#123c3f">${lnEsc(name)}</text>
  <path d="M330 ${650+size*.3}h940" stroke="url(#lg)" stroke-width="2.5"/>
  ${lines.map((l,i)=>`<text x="800" y="${712+size*.3+i*38}" text-anchor="middle" font-family="${sans}" font-size="26" fill="#3d5354">${lnEsc(l)}</text>`).join('')}
  ${advice.map((l,i)=>`<text x="800" y="${730+size*.3+lines.length*38+i*32}" text-anchor="middle" font-family="${serif}" font-size="24" font-style="italic" fill="#a07c2c">${lnEsc(l)}</text>`).join('')}
  <g font-family="${sans}" fill="#3d5354">
    <text x="300" y="968" text-anchor="middle" font-size="27" font-weight="700" fill="#123c3f">${lnEsc(cert?lnDate(cert.issuedAt):'')}</text>
    <path d="M170 986h260" stroke="#0b4f53" stroke-width="1.6"/><text x="300" y="1018" text-anchor="middle" font-size="20" letter-spacing="2">${lnEsc(lnt('issued').toUpperCase())}</text>
    <text x="1300" y="968" text-anchor="middle" font-size="27" font-weight="700" fill="#123c3f">${lnEsc(cert?cert.number:'')}</text>
    <path d="M1170 986h260" stroke="#0b4f53" stroke-width="1.6"/><text x="1300" y="1018" text-anchor="middle" font-size="20" letter-spacing="2">${lnEsc(lnt('number'))}</text>
  </g>
  <g transform="translate(800 995) scale(.8)">
    ${Array.from({length:24},(_,i)=>`<path d="M0 -92 L9 -76 L-9 -76Z" fill="url(#lg)" transform="rotate(${i*15})"/>`).join('')}
    <circle r="78" fill="url(#lg)"/><circle r="66" fill="#0b4f53"/><circle r="59" fill="none" stroke="url(#lg)" stroke-width="2"/>
    <text y="-14" text-anchor="middle" font-family="${sans}" font-size="13" font-weight="700" letter-spacing="2" fill="#e9cf7f">ACADEMY</text>
    <text y="22" text-anchor="middle" font-family="${serif}" font-size="38" fill="#e9cf7f">★</text>
    <text y="46" text-anchor="middle" font-family="${sans}" font-size="11" letter-spacing="2" fill="#e9cf7f">CERTIFIED</text></g>
</svg>`;
}
function lnDownload(){
  if(!web.cert) return;
  const svg=lnCertSvg(web.cert), img=new Image();
  img.onload=()=>{
    const c=document.createElement('canvas'); c.width=1920; c.height=1080;   // 16:9
    const g=c.getContext('2d'); g.drawImage(img,0,0,1920,1080);
    c.toBlob(b=>{ const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=`certificate-${web.cert.number}.png`; document.body.appendChild(a); a.click(); setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1500); },'image/png');
  };
  img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
}
function lnPrint(){
  if(!web.cert) return;
  const w=window.open('','_blank'); if(!w){ lnDownload(); return; }
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${lnEsc(lnt('cert'))} ${lnEsc(web.cert.number)}</title><style>@page{size:A4 landscape;margin:0}html,body{margin:0;height:100%}body{display:grid;place-items:center;background:#fff}svg{width:100vw;height:auto;max-height:100vh}<\/style><\/head><body>${lnCertSvg(web.cert)}<script>setTimeout(()=>print(),300)<\/script><\/body><\/html>`);
  w.document.close();
}
function lnCertButtons(){
  return `<div class="ln-btns"><button type="button" class="btn" onclick="lnDownload()">⤓ ${esc(lnt('download'))}</button><button type="button" class="btn ghost" onclick="lnPrint()">🖨 ${esc(lnt('print'))}</button></div>`;
}
function lnCelebrate(){
  if(!web.cert) return;
  showModal('🎓 '+lnt('congrats'),`<p>${esc(lnt('congratsText'))}</p><div class="ln-cert ln-cert-modal">${lnCertSvg(web.cert)}</div>
    <div class="ln-btns"><button type="button" class="btn" onclick="closeModal();setPage('certificate')">${esc(lnt('open'))}</button><button type="button" class="btn ghost" onclick="lnDownload()">⤓ ${esc(lnt('download'))}</button></div>`);
}
function renderCertificate(){
  const head=`<h1>🎓 ${esc(lnt('menu'))}</h1>`;
  if(!web.cert){ lnLoad(); return head+`<div class="empty">${esc(lnt('notYet'))}</div>`; }
  return head+`<p class="lead">${esc(lnt('pageLead'))}</p>
    <div class="ln-status"><span class="ln-badge">🎓 ${esc(lnt('status'))}</span><span class="small muted">${esc(lnt('number'))} <b>${esc(web.cert.number)}</b> · ${esc(lnt('issued'))}: ${esc(lnDate(web.cert.issuedAt))}</span></div>
    <div class="ln-cert">${lnCertSvg(web.cert)}</div>${lnCertButtons()}`;
}
function lnCertNav(){ return web.cert?navItem('certificate','🎓'):''; }
function lnBadge(){ return web.cert?`<button type="button" class="ln-badge ln-badge-btn" onclick="setPage('certificate')">🎓 ${esc(lnt('status'))}</button>`:''; }
function lnAcademyBanner(count){
  if(!online||!authHasCabinet()) return '';
  lnLoad();
  return web.cert
    ? `<div class="ln-banner ln-banner-done"><span>🎓 ${esc(lnt('bannerDone'))}</span><button type="button" class="btn sm" onclick="setPage('certificate')">${esc(lnt('open'))}</button></div>`
    : `<div class="ln-banner"><span>🎓 ${esc(lnt('bannerTodo',course.length))}</span><b>${count} / ${course.length}</b></div>`;
}
// the sponsor's view of one invitee's training (Мои приглашения)
function lnInviteeBlock(p){
  const pr=p.progress; if(!pr) return '';
  const done=new Set(pr.doneKeys||[]), pct=pr.total?Math.round(100*pr.done/pr.total):0;
  const steps=course.map(item=>`<li class="${done.has(item.key)?'ok':''}"><span aria-hidden="true">${done.has(item.key)?'✓':'○'}</span> ${esc(lnt(item.key[0]==='m'?'module':'step'))} ${item.number} · ${esc(lessonName(item))}</li>`).join('');
  return `<div class="inv-prog"><div class="inv-prog-top"><b>🎓 ${esc(lnt('learn'))}</b><span>${pr.done} / ${pr.total} · ${pct}%</span></div>
    <progress value="${pr.done}" max="${pr.total}"></progress>
    <div class="inv-prog-meta">${pr.certificate?`<span class="ln-badge">🎓 ${esc(lnt('certified'))} · ${esc(pr.certificate.number)}</span>`:''}
      <span class="small muted">${pr.done?`${esc(lnt('last'))}: ${esc(lnDate(pr.lastDoneAt||p.lastActiveAt))}`:esc(lnt('notStarted'))}</span></div>
    ${pr.done?`<details class="inv-steps"><summary>${esc(lnt('details'))}</summary><ul>${steps}</ul></details>`:''}</div>`;
}
Object.assign(T.ru,{certificate:'Мой сертификат'});Object.assign(T.az,{certificate:'Sertifikatım'});Object.assign(T.en,{certificate:'My certificate'});Object.assign(T.tr,{certificate:'Sertifikam'});

// ---- Referral link opens after the course and the exam (only the organiser's test cabinet: always open) ----
Object.assign(uiText,{"linkLocked": ["Ваша реферальная ссылка откроется, когда вы полностью пройдёте обучение в Академии: все видеоуроки — вводные и модули (каждое видео — минимум 90%).", "Referal keçidiniz Akademiyada təhsili tam bitirdikdə açılacaq: bütün video dərslər — giriş dərsləri və modullar (hər video ən azı 90%).", "Your referral link opens once you complete the whole Academy training: every video lesson — intro lessons and modules (each video at least 90%).", "Referans bağlantınız, Akademi eğitimini tamamen bitirdiğinizde açılır: tüm video dersler — giriş dersleri ve modüller (her video en az %90)."], "sponsorLocked": ["Эта реферальная ссылка пока не активна: её владелец ещё не завершил обучение в Академии. Попросите ссылку немного позже.", "Bu referal keçid hələ aktiv deyil: sahibi Akademiyada təhsili hələ bitirməyib. Keçidi bir az sonra istəyin.", "This referral link is not active yet: its owner has not finished the Academy training. Please ask for the link a little later.", "Bu referans bağlantısı henüz aktif değil: sahibi Akademi eğitimini henüz bitirmedi. Bağlantıyı biraz sonra isteyin."]});
function refLockState(){
  if(!online||web.admin) return 'open';
  if(web.linkOpen===true) return 'open';
  if(web.linkOpen===false) return 'locked';
  lnLoad(); return 'loading';
}
function refLockedHtml(){
  const done=Object.keys(state.courseProgress[activeMember()?.code]||{}).length, total=course.length;
  if(done>=total&&typeof examCard==='function') return `<div class="ref-locked"><p>📝 ${esc(ext('linkExam',26,30))}</p>
    <button type="button" class="btn" onclick="setPage('academy');setTimeout(()=>{document.getElementById('exam-card')?.scrollIntoView({behavior:'smooth',block:'center'});examStart();},150)">${esc(ext('start'))} →</button></div>`;
  return `<div class="ref-locked"><div class="ref-lock-top">🔒 <b>${done} / ${total}</b><span class="ref-lock-bar"><i style="width:${Math.round(100*done/total)}%"></i></span></div>
    <button type="button" class="btn" onclick="setPage('academy')">${esc(ui('academy'))} →</button></div>`;
}

// ---- «Академия»: the intro lessons by meeting day (the tests are taken in the «Тесты» section only)
const PREP_DAYS=[['p2','p3','p4'],['p5']];
const PREP_DAY_TX={ru:['Первый день встречи','Второй день встречи'],az:['Görüşün birinci günü','Görüşün ikinci günü'],
  en:['Meeting day 1','Meeting day 2'],tr:['Görüşmenin birinci günü','Görüşmenin ikinci günü'],
  uk:['Перший день зустрічі','Другий день зустрічі'],ka:['შეხვედრის პირველი დღე','შეხვედრის მეორე დღე'],
  uz:['Uchrashuvning birinchi kuni','Uchrashuvning ikkinchi kuni'],kk:['Кездесудің бірінші күні','Кездесудің екінші күні'],
  mn:['Уулзалтын эхний өдөр','Уулзалтын хоёр дахь өдөр'],ky:['Жолугушуунун биринчи күнү','Жолугушуунун экинчи күнү']};
function prepDaysHtml(){
  const tx=PREP_DAY_TX[state.lang]||PREP_DAY_TX.en;
  return PREP_DAYS.map((keys,i)=>{
    const items=keys.map(k=>preparatory.find(p=>p.key===k)).filter(Boolean);
    return items.length?`<h3 class="prep-day">${esc(tx[i])}</h3><div class="lesson-grid prep-grid">${items.map(item=>renderLesson(item,false)).join('')}</div>`:'';
  }).join('');
}
