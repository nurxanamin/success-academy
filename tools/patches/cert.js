// ---- The certificate (the approved template): the page and the print are HTML, the PNG download draws the same
// layout in SVG. Name as "First Last", the "Your status:" block, date and number from the certificate record.
// CERT_LOGO and CERT_SEAL_RU (data URIs from tools/cert/*.png) are added in front of this file by the build.
const CERT_TX={
  ru:{body1:'Сертификат подтверждает прохождение полного курса «Академия успеха»',body2:'из {n} видеоурока и успешную сдачу итогового экзамена.',statusL:'Ваш статус:',st1:'владелец собственного онлайн-магазина товаров для здоровья и красоты,',st2:'специалист по развитию клиентской базы и руководству командой партнёров.',issuedL:'ДАТА ВЫДАЧИ',numberL:'НОМЕР СЕРТИФИКАТА',seal:['АКАДЕМИЯ','УСПЕХА'],loc:'ru-RU'},
  az:{body1:'Sertifikat «Uğur Akademiyası» tam kursunun — {n} video dərsin — keçildiyini',body2:'və yekun imtahanın uğurla verildiyini təsdiq edir.',statusL:'Statusunuz:',st1:'sağlamlıq və gözəllik məhsullarının öz onlayn mağazasının sahibi,',st2:'müştəri bazasının inkişafı və partnyor komandasına rəhbərlik üzrə mütəxəssis.',issuedL:'VERİLMƏ TARİXİ',numberL:'SERTİFİKAT NÖMRƏSİ',seal:['UĞUR','AKADEMİYASI'],loc:'az-Latn-AZ'},
  en:{body1:'This certificate confirms completion of the full “Success Academy” course',body2:'of {n} video lessons and successful passing of the final exam.',statusL:'Your status:',st1:'owner of your own online store of health and beauty products,',st2:'specialist in growing a customer base and leading a team of partners.',issuedL:'DATE OF ISSUE',numberL:'CERTIFICATE NUMBER',seal:['SUCCESS','ACADEMY'],loc:'en-GB'},
  tr:{body1:'Bu sertifika, {n} video dersten oluşan «Başarı Akademisi» kursunun tamamının',body2:'tamamlandığını ve final sınavının başarıyla geçildiğini onaylar.',statusL:'Statünüz:',st1:'sağlık ve güzellik ürünlerinden oluşan kendi online mağazanızın sahibi,',st2:'müşteri tabanını geliştirme ve iş ortakları ekibini yönetme uzmanı.',issuedL:'VERİLİŞ TARİHİ',numberL:'SERTİFİKA NUMARASI',seal:['BAŞARI','AKADEMİSİ'],loc:'tr-TR'},
  uk:{body1:'Сертифікат підтверджує проходження повного курсу «Академія успіху»',body2:'з {n} відеоуроку та успішне складання підсумкового іспиту.',statusL:'Ваш статус:',st1:'власник власного онлайн-магазину товарів для здоров’я та краси,',st2:'фахівець із розвитку клієнтської бази та керівництва командою партнерів.',issuedL:'ДАТА ВИДАЧІ',numberL:'НОМЕР СЕРТИФІКАТА',seal:['АКАДЕМІЯ','УСПІХУ'],loc:'uk-UA'},
  ka:{body1:'სერტიფიკატი ადასტურებს «წარმატების აკადემიის» სრული კურსის — {n} ვიდეოგაკვეთილის — გავლას',body2:'და დასკვნითი გამოცდის წარმატებით ჩაბარებას.',statusL:'თქვენი სტატუსი:',st1:'ჯანმრთელობისა და სილამაზის პროდუქტების საკუთარი ონლაინ მაღაზიის მფლობელი,',st2:'კლიენტთა ბაზის განვითარებისა და პარტნიორთა გუნდის ხელმძღვანელობის სპეციალისტი.',issuedL:'გაცემის თარიღი',numberL:'სერტიფიკატის ნომერი',seal:['წარმატების','აკადემია'],loc:'ka-GE'},
  uz:{body1:'Sertifikat «Muvaffaqiyat akademiyasi» to‘liq kursi — {n} ta video dars — o‘tilganini',body2:'va yakuniy imtihon muvaffaqiyatli topshirilganini tasdiqlaydi.',statusL:'Maqomingiz:',st1:'sog‘liq va go‘zallik mahsulotlari bo‘yicha shaxsiy onlayn do‘kon egasi,',st2:'mijozlar bazasini rivojlantirish va hamkorlar jamoasiga rahbarlik qilish bo‘yicha mutaxassis.',issuedL:'BERILGAN SANA',numberL:'SERTIFIKAT RAQAMI',seal:['MUVAFFAQIYAT','AKADEMIYASI'],loc:'uz-Latn-UZ'},
  kk:{body1:'Сертификат «Табыс академиясы» толық курсының — {n} бейнесабақтың — өтілгенін',body2:'және қорытынды емтиханның сәтті тапсырылғанын растайды.',statusL:'Мәртебеңіз:',st1:'денсаулық пен сұлулық тауарларының жеке онлайн-дүкенінің иесі,',st2:'клиенттік базаны дамыту және серіктестер командасын басқару жөніндегі маман.',issuedL:'БЕРІЛГЕН КҮНІ',numberL:'СЕРТИФИКАТ НӨМІРІ',seal:['ТАБЫС','АКАДЕМИЯСЫ'],loc:'kk-KZ'},
  mn:{body1:'Энэхүү гэрчилгээ нь «Амжилтын академи»-ийн {n} видео хичээлээс бүрдсэн бүрэн сургалтыг',body2:'дүүргэж, төгсөлтийн шалгалтад амжилттай тэнцсэнийг баталгаажуулна.',statusL:'Таны статус:',st1:'эрүүл мэнд, гоо сайхны бүтээгдэхүүний өөрийн онлайн дэлгүүрийн эзэн,',st2:'харилцагчийн баазыг хөгжүүлэх, түншүүдийн багийг удирдах мэргэжилтэн.',issuedL:'ОЛГОСОН ОГНОО',numberL:'ГЭРЧИЛГЭЭНИЙ ДУГААР',seal:['АМЖИЛТЫН','АКАДЕМИ'],loc:'mn-MN'},
  ky:{body1:'Сертификат «Ийгилик академиясынын» толук курсу — {n} видеосабак — өтүлгөнүн',body2:'жана жыйынтыктоочу экзамен ийгиликтүү тапшырылганын тастыктайт.',statusL:'Сиздин статусуңуз:',st1:'ден соолук жана сулуулук товарларынын жеке онлайн-дүкөнүнүн ээси,',st2:'кардарлар базасын өнүктүрүү жана өнөктөштөр командасын жетектөө боюнча адис.',issuedL:'БЕРИЛГЕН КҮНҮ',numberL:'СЕРТИФИКАТТЫН НОМЕРИ',seal:['ИЙГИЛИК','АКАДЕМИЯСЫ'],loc:'ky-KG'}
};
const certT=k=>{ const v=(CERT_TX[state.lang]||CERT_TX.en)[k]; return typeof v==='string'?v.replace('{n}',course.length):v; };
function certName(cert){
  const f=String((cert&&cert.firstName)||'').trim(), l=String((cert&&cert.lastName)||'').trim();
  return (f||l)?(f+' '+l).trim():String((cert&&cert.name)||'');
}
// the date in words in every site language (the browser's own formatter does not know all ten)
const CERT_MONTHS={
  ru:['января','февраля','марта','апреля','мая','июня','июля','августа','сентября','октября','ноября','декабря'],
  az:['yanvar','fevral','mart','aprel','may','iyun','iyul','avqust','sentyabr','oktyabr','noyabr','dekabr'],
  en:['January','February','March','April','May','June','July','August','September','October','November','December'],
  tr:['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'],
  uk:['січня','лютого','березня','квітня','травня','червня','липня','серпня','вересня','жовтня','листопада','грудня'],
  ka:['იანვარი','თებერვალი','მარტი','აპრილი','მაისი','ივნისი','ივლისი','აგვისტო','სექტემბერი','ოქტომბერი','ნოემბერი','დეკემბერი'],
  uz:['yanvar','fevral','mart','aprel','may','iyun','iyul','avgust','sentabr','oktabr','noyabr','dekabr'],
  kk:['қаңтар','ақпан','наурыз','сәуір','мамыр','маусым','шілде','тамыз','қыркүйек','қазан','қараша','желтоқсан'],
  mn:['1','2','3','4','5','6','7','8','9','10','11','12'],
  ky:['январь','февраль','март','апрель','май','июнь','июль','август','сентябрь','октябрь','ноябрь','декабрь']
};
function certDate(iso){
  const d=new Date(iso); if(!iso||isNaN(d)) return lnDate(iso);
  const D=d.getDate(), Y=d.getFullYear(), L=CERT_MONTHS[state.lang]?state.lang:'en', M=CERT_MONTHS[L][d.getMonth()];
  return ({ru:`${D} ${M} ${Y} г.`,uk:`${D} ${M} ${Y} р.`,uz:`${D}-${M} ${Y}`,kk:`${Y} жылғы ${D} ${M}`,mn:`${Y} оны ${M}-р сарын ${D}`,ky:`${Y}-жылдын ${D}-${M}`}[L])||`${D} ${M} ${Y}`;
}
function certBrand(){ return lnt('academy').toLocaleUpperCase(state.lang)+'   ·   TTS INTERNATIONAL'; }
// the seal: the approved picture in Russian; for the other languages the same seal drawn with the translated name
function certSealInner(){
  const [a,b]=certT('seal'), pts=[];
  for(let i=0;i<64;i++){ const r=i%2?176:196, t=Math.PI*i/32-Math.PI/2; pts.push((200+r*Math.cos(t)).toFixed(1)+','+(200+r*Math.sin(t)).toFixed(1)); }
  const star=[]; for(let i=0;i<10;i++){ const r=i%2?20:48, t=Math.PI*i/5-Math.PI/2; star.push((200+r*Math.cos(t)).toFixed(1)+','+(196+r*Math.sin(t)).toFixed(1)); }
  const fs=t=>Math.min(36,Math.floor(250/Math.max(4,t.length*.66)));
  return `<polygon points="${pts.join(' ')}" fill="#ad8a43"/><circle cx="200" cy="200" r="158" fill="#124e4c"/><circle cx="200" cy="200" r="146" fill="none" stroke="#e3c47f" stroke-width="4"/>
    <polygon points="${star.join(' ')}" fill="#e3c47f"/>
    <text x="200" y="118" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="${fs(a)}" letter-spacing="1.5" fill="#fff">${lnEsc(a)}</text>
    <text x="200" y="298" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="${fs(b)}" letter-spacing="1.5" fill="#fff">${lnEsc(b)}</text>`;
}
function certSealHtml(){
  return state.lang==='ru'?`<img class="ac-seal" alt="" src="${CERT_SEAL_RU}">`:`<svg class="ac-seal" viewBox="0 0 400 400" aria-hidden="true">${certSealInner()}</svg>`;
}
// the certificate on the page (and in the congratulations window): the template markup
function lnCertView(cert){
  if(!cert) return '';
  return `<article class="ac-sheet" lang="${lnEsc(state.lang)}"><div class="ac-frame">
    <img class="ac-logo" alt="" src="${CERT_LOGO}">
    <p class="ac-brand">${lnEsc(certBrand())}</p><header><h1>${lnEsc(lnt('cert'))}</h1><p class="ac-sub">${lnEsc(lnt('certSub'))}</p></header>
    <p class="ac-name">${lnEsc(certName(cert))}</p>
    <p class="ac-body">${lnEsc(certT('body1'))} <br>${lnEsc(certT('body2'))}</p>
    <p class="ac-status"><strong>${lnEsc(certT('statusL'))}</strong> ${lnEsc(certT('st1'))} <br>${lnEsc(certT('st2'))}</p>
    <footer class="ac-foot"><div>${lnEsc(certDate(cert.issuedAt))}<small>${lnEsc(certT('issuedL'))}</small></div>${certSealHtml()}<div>${lnEsc(cert.number)}<small>${lnEsc(certT('numberL'))}</small></div></footer>
  </div></article>`;
}
const CERT_CSS=`.ac-sheet,.ac-sheet *{box-sizing:border-box}
.ac-sheet{container-type:inline-size;width:min(100%,1080px);margin:0 auto;padding:clamp(18px,3.6vw,42px);background:white;color:#184f4d;font-family:Arial,sans-serif;text-align:center}
.ac-frame{min-height:0;aspect-ratio:1.49;border:6px double #195754;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;gap:12px;padding:4% 4.5%}
.ac-frame p,.ac-frame h1{margin:0}.ac-logo{height:76px;width:auto;max-width:40%}.ac-brand{font-weight:700;font-size:14px;letter-spacing:.08em;white-space:pre-wrap}
.ac-frame h1{font:700 clamp(28px,5.5vw,60px)/1.1 Georgia,serif;color:#184f4d}.ac-sub{font:italic 23px Georgia,serif;color:#89703e}
.ac-name{font:700 clamp(24px,4vw,44px)/1.15 Georgia,serif;overflow-wrap:anywhere}
.ac-body{font-size:17px;line-height:1.4;color:#384547}.ac-status{font:700 clamp(17px,2.3vw,24px)/1.3 Georgia,serif;font-size:clamp(12px,1.85cqi,24px)}.ac-status strong{color:#87682f}
.ac-foot{width:100%;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:12px;color:#184f4d;font:16px Georgia,serif;overflow-wrap:anywhere}.ac-foot small{display:block;margin-top:5px;font:10px Arial,sans-serif;color:#68625a;letter-spacing:.07em}.ac-seal{width:65px;height:65px}
@container (max-width:520px){.ac-status{font-size:15px}}@media(max-width:520px){.ac-frame{aspect-ratio:auto;gap:15px}.ac-sheet{padding:8px}.ac-foot{font-size:13px}.ac-logo{height:54px;width:auto}.ac-seal{width:48px;height:48px}.ac-body br,.ac-status br{display:none}}`;
const CERT_PRINT_CSS=`@page{size:A4 landscape;margin:0}
@media print{html,body{margin:0;padding:0}.ac-sheet{width:297mm;height:210mm;padding:7mm;print-color-adjust:exact;-webkit-print-color-adjust:exact}.ac-frame{width:100%;height:196mm;aspect-ratio:auto;break-inside:avoid;padding:8mm 12mm}.ac-name{font-size:32pt}.ac-frame h1{font-size:42pt}.ac-status{font-size:15pt}}`;
(function(){ const st=document.createElement('style'); st.textContent=CERT_CSS+'.ln-cert{background:#fff}.ln-cert .ac-sheet{width:100%}.ln-cert svg.ac-seal,.ln-cert .ac-seal{width:65px;height:65px;display:block}@media(max-width:520px){.ln-cert svg.ac-seal,.ln-cert .ac-seal{width:48px;height:48px}}'; document.head.append(st); })();
// the PNG download: the same layout drawn at 1600x1131 (A4 landscape)
function lnCertSvg(cert){
  const W=1600, fit=(t,base,k,room=1330)=>Math.max(14,Math.min(base,Math.floor(room/Math.max(1,String(t).length*k))));
  const name=certName(cert), b1=certT('body1'), b2=certT('body2'), sl=certT('statusL'), s1=certT('st1'), s2=certT('st2');
  const nameSize=fit(name,64,.58), bodySize=Math.min(fit(b1,25,.5),fit(b2,25,.5)), stSize=Math.min(fit(sl+' '+s1,31,.56),fit(s2,31,.56));
  const serif="Georgia,'Times New Roman',serif", sans='Arial,Helvetica,sans-serif';
  const seal=state.lang==='ru'?`<image href="${CERT_SEAL_RU}" xlink:href="${CERT_SEAL_RU}" x="0" y="0" width="400" height="400"/>`:certSealInner();
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} 1131" width="${W}" height="1131" role="img" aria-label="${lnEsc(lnt('cert'))} — ${lnEsc(name)}">
  <rect width="${W}" height="1131" fill="#fff"/>
  <rect x="46" y="46" width="1508" height="1039" fill="none" stroke="#195754" stroke-width="3"/>
  <rect x="55" y="55" width="1490" height="1021" fill="none" stroke="#195754" stroke-width="3"/>
  <image href="${CERT_LOGO}" xlink:href="${CERT_LOGO}" x="725" y="92" width="150" height="108"/>
  <text x="800" y="246" text-anchor="middle" font-family="${sans}" font-size="21" font-weight="700" letter-spacing="2.5" fill="#184f4d" xml:space="preserve">${lnEsc(certBrand())}</text>
  <text x="800" y="348" text-anchor="middle" font-family="${serif}" font-size="${fit(lnt('cert'),88,.7,1200)}" font-weight="700" fill="#184f4d">${lnEsc(lnt('cert'))}</text>
  <text x="800" y="402" text-anchor="middle" font-family="${serif}" font-size="34" font-style="italic" fill="#89703e">${lnEsc(lnt('certSub'))}</text>
  <text x="800" y="512" text-anchor="middle" font-family="${serif}" font-size="${nameSize}" font-weight="700" fill="#184f4d">${lnEsc(name)}</text>
  <text x="800" y="600" text-anchor="middle" font-family="${sans}" font-size="${bodySize}" fill="#384547">${lnEsc(b1)}</text>
  <text x="800" y="${600+bodySize*1.45}" text-anchor="middle" font-family="${sans}" font-size="${bodySize}" fill="#384547">${lnEsc(b2)}</text>
  <text x="800" y="718" text-anchor="middle" font-family="${serif}" font-size="${stSize}" font-weight="700" fill="#184f4d"><tspan fill="#87682f">${lnEsc(sl)}</tspan> ${lnEsc(s1)}</text>
  <text x="800" y="${718+stSize*1.35}" text-anchor="middle" font-family="${serif}" font-size="${stSize}" font-weight="700" fill="#184f4d">${lnEsc(s2)}</text>
  <text x="440" y="930" text-anchor="middle" font-family="${serif}" font-size="26" fill="#184f4d">${lnEsc(certDate(cert&&cert.issuedAt))}</text>
  <text x="440" y="962" text-anchor="middle" font-family="${sans}" font-size="15" letter-spacing="1.5" fill="#68625a">${lnEsc(certT('issuedL'))}</text>
  <g transform="translate(740 862) scale(.3)">${seal}</g>
  <text x="1160" y="930" text-anchor="middle" font-family="${serif}" font-size="26" fill="#184f4d">${lnEsc(cert?cert.number:'')}</text>
  <text x="1160" y="962" text-anchor="middle" font-family="${sans}" font-size="15" letter-spacing="1.5" fill="#68625a">${lnEsc(certT('numberL'))}</text>
</svg>`;
}
// printing: the template with its own @page rules, one A4 landscape page
function lnPrint(){
  if(!web.cert) return;
  const w=window.open('','_blank'); if(!w){ lnDownload(); return; }
  w.document.write(`<!doctype html><html lang="${lnEsc(state.lang)}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${lnEsc(lnt('cert'))} ${lnEsc(web.cert.number)}</title><style>html,body{margin:0;background:#fff}${CERT_CSS}${CERT_PRINT_CSS}<\/style><\/head><body>${lnCertView(web.cert)}<script>addEventListener('load',()=>setTimeout(()=>print(),300))<\/script><\/body><\/html>`);
  w.document.close();
}
function lnCelebrate(){
  if(!web.cert) return;
  showModal('🎓 '+lnt('congrats'),`<p>${esc(lnt('congratsText'))}</p><div class="ln-cert ln-cert-modal">${lnCertView(web.cert)}</div>
    <div class="ln-btns"><button type="button" class="btn" onclick="closeModal();setPage('certificate')">${esc(lnt('open'))}</button><button type="button" class="btn ghost" onclick="lnDownload()">⤓ ${esc(lnt('download'))}</button></div>`);
}
function renderCertificate(){
  const head=`<h1>🎓 ${esc(lnt('menu'))}</h1>`;
  if(!web.cert){ lnLoad(); return head+`<div class="empty">${esc(lnt('notYet'))}</div>`; }
  return head+`<p class="lead">${esc(lnt('pageLead'))}</p>
    <div class="ln-status"><span class="ln-badge">🎓 ${esc(lnt('status'))}</span><span class="small muted">${esc(lnt('number'))} <b>${esc(web.cert.number)}</b> · ${esc(lnt('issued'))}: ${esc(certDate(web.cert.issuedAt))}</span></div>
    <div class="ln-cert">${lnCertView(web.cert)}</div>${lnCertButtons()}`;
}
