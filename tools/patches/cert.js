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
function certBrand(){ return lnt('academy').toLocaleUpperCase(state.lang); }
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
// the status text of the approved vertical certificate, in every site language
const CERT_STATUS={
  ru:'владелец франшизы интернет-магазина и координатор по развитию партнёрской сети компании TTS International.',
  az:'TTS International şirkətinin onlayn mağaza françayzinqinin sahibi və partnyor şəbəkəsinin inkişafı üzrə koordinator.',
  en:'owner of an online store franchise and coordinator of partner network development at TTS International.',
  tr:'TTS International şirketinin online mağaza franchise sahibi ve iş ortağı ağı geliştirme koordinatörü.',
  uk:'власник франшизи інтернет-магазину та координатор із розвитку партнерської мережі компанії TTS International.',
  ka:'TTS International-ის ონლაინ მაღაზიის ფრანშიზის მფლობელი და პარტნიორული ქსელის განვითარების კოორდინატორი.',
  uz:'TTS International kompaniyasining internet-doʻkon franshizasi egasi va hamkorlik tarmogʻini rivojlantirish boʻyicha koordinator.',
  kk:'TTS International компаниясының интернет-дүкен франшизасының иесі және серіктестік желіні дамыту жөніндегі үйлестіруші.',
  mn:'TTS International компанийн онлайн дэлгүүрийн франчайзын эзэн, түншлэлийн сүлжээг хөгжүүлэх зохицуулагч.',
  ky:'TTS International компаниясынын интернет-дүкөн франшизасынын ээси жана өнөктөштүк тармакты өнүктүрүү боюнча координатор.'
};
function certStatus(){ return CERT_STATUS[state.lang]||CERT_STATUS.en; }
function certBody(){ return certT('body1')+' '+certT('body2'); }
// the certificate on the page (and in the congratulations window): vertical 9:16, everything scales with its width
function lnCertView(cert){
  if(!cert) return '';
  return `<article class="ac-sheet" lang="${lnEsc(state.lang)}"><div class="ac-frame">
    <img class="ac-logo" alt="" src="${CERT_LOGO}">
    <p class="ac-brand">${lnEsc(certBrand())}<small>TTS INTERNATIONAL</small></p>
    <header><h1>${lnEsc(lnt('cert'))}</h1><p class="ac-sub">${lnEsc(lnt('certSub'))}</p><div class="ac-div" aria-hidden="true"><i></i></div></header>
    <p class="ac-name">${lnEsc(certName(cert))}</p>
    <p class="ac-body">${lnEsc(certBody())}</p>
    <p class="ac-status"><strong>${lnEsc(certT('statusL'))}</strong><span>${lnEsc(certStatus())}</span></p>
    <footer class="ac-foot"><div>${lnEsc(certDate(cert.issuedAt))}<small>${lnEsc(certT('issuedL'))}</small></div>${certSealHtml()}<div>${lnEsc(cert.number)}<small>${lnEsc(certT('numberL'))}</small></div></footer>
  </div></article>`;
}
const CERT_CSS=`.ac-sheet,.ac-sheet *{box-sizing:border-box}
.ac-sheet{container-type:inline-size;width:min(100%,1080px);margin:0 auto;padding:1.6cqi;background:#fff;color:#184f4d;font-family:Arial,sans-serif;text-align:center}
.ac-frame{aspect-ratio:16/9;border:.6cqi double #195754;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;padding:2.2cqi 6cqi}
.ac-frame p,.ac-frame h1{margin:0}
.ac-logo{width:9.5cqi;height:auto}
.ac-brand{font:700 2.5cqi/1.15 Arial,sans-serif;letter-spacing:.03em;color:#184f4d}.ac-brand small{display:block;font:400 1.5cqi/1.3 Arial,sans-serif;letter-spacing:.05em;margin-top:.4cqi}
.ac-frame h1{font:700 5.2cqi/1.05 Georgia,serif;color:#184f4d}
.ac-sub{font:italic 2.5cqi/1.3 Georgia,serif;color:#89703e;margin-top:.3cqi!important}
.ac-div{position:relative;width:16cqi;height:1px;background:#d7c7a2;margin:1.2cqi auto 0}.ac-div i{position:absolute;left:50%;top:50%;width:.7cqi;height:.7cqi;border-radius:50%;background:#b39150;transform:translate(-50%,-50%)}
.ac-name{font:700 3.8cqi/1.15 Georgia,serif;color:#184f4d;overflow-wrap:anywhere}
.ac-body{font:1.9cqi/1.45 Arial,sans-serif;color:#384547;max-width:66cqi}
.ac-status{font:700 2cqi/1.4 Georgia,serif;color:#184f4d;max-width:70cqi}.ac-status strong{display:block;color:#87682f;margin-bottom:.6cqi}
.ac-foot{width:100%;display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:2cqi;color:#184f4d;font:1.8cqi/1.25 Georgia,serif;overflow-wrap:anywhere}.ac-foot small{display:block;margin-top:.5cqi;font:1.05cqi Arial,sans-serif;color:#68625a;letter-spacing:.06em}
.ac-seal{width:6.5cqi;height:6.5cqi;display:block}
@container (max-width:620px){.ac-frame{aspect-ratio:auto;padding:7cqi 5cqi;gap:3.6cqi;border-width:1.1cqi}.ac-logo{width:26cqi}.ac-brand{font-size:5cqi}.ac-brand small{font-size:3.2cqi;margin-top:1cqi}.ac-frame h1{font-size:10cqi}.ac-sub{font-size:5cqi}.ac-div{width:30cqi;margin-top:3cqi}.ac-div i{width:1.4cqi;height:1.4cqi}.ac-name{font-size:7.5cqi}.ac-body{font-size:4.3cqi;max-width:88cqi}.ac-status{font-size:4.4cqi;max-width:90cqi}.ac-status strong{margin-bottom:2cqi}.ac-foot{font-size:3.6cqi}.ac-foot small{font-size:2.3cqi;margin-top:1cqi}.ac-seal,.ln-cert svg.ac-seal,.ln-cert img.ac-seal{width:13cqi;height:13cqi}}`;
const CERT_PRINT_CSS=`@page{size:A4 landscape;margin:0}
@media print{html,body{margin:0;padding:0}body{display:flex;align-items:center;justify-content:center;height:210mm}.ac-sheet{width:297mm;height:167mm;padding:4mm;margin:0;print-color-adjust:exact;-webkit-print-color-adjust:exact}.ac-frame{break-inside:avoid}}`;
(function(){ const st=document.createElement('style'); st.textContent=CERT_CSS+'.ln-cert{background:#fff;max-width:1100px}.ln-cert .ac-sheet{width:100%}.ln-cert svg.ac-seal,.ln-cert img.ac-seal{width:6.5cqi;height:6.5cqi;display:block}'; document.head.append(st); })();
// the PNG download: the same layout at 1920x1080 (16:9)
function lnCertSvg(cert){
  const W=1920, H=1080, cx=W/2, serif="Georgia,'Times New Roman',serif", sans='Arial,Helvetica,sans-serif';
  const fit=(t,base,k,room=1500)=>Math.max(16,Math.min(base,Math.floor(room/Math.max(1,String(t).length*k))));
  const name=certName(cert), body=lnWrap(certBody(),74), status=lnWrap(certStatus(),70);
  const seal=state.lang==='ru'?`<image href="${CERT_SEAL_RU}" xlink:href="${CERT_SEAL_RU}" x="0" y="0" width="400" height="400"/>`:certSealInner();
  const out=[]; let y=0;
  const t=(txt,size,opts='')=>`<text x="${cx}" y="${y}" text-anchor="middle" font-size="${size}" ${opts}>${lnEsc(txt)}</text>`;
  y=262; out.push(t(certBrand(),fit(certBrand(),46,.7,1200),`font-family="${sans}" font-weight="700" letter-spacing="1.5" fill="#184f4d"`));
  y=300; out.push(t('TTS INTERNATIONAL',27,`font-family="${sans}" letter-spacing="2" fill="#184f4d"`));
  y=404; out.push(t(lnt('cert'),fit(lnt('cert'),98,.74,1300),`font-family="${serif}" font-weight="700" fill="#184f4d"`));
  y=460; out.push(t(lnt('certSub'),fit(lnt('certSub'),44,.5,1300),`font-family="${serif}" font-style="italic" fill="#89703e"`));
  out.push(`<path d="M${cx-150} 496h300" stroke="#d7c7a2" stroke-width="2"/><circle cx="${cx}" cy="496" r="6" fill="#b39150"/>`);
  y=580; out.push(t(name,fit(name,68,.6,1500),`font-family="${serif}" font-weight="700" fill="#184f4d"`));
  // the text block between the name and the footer: tightened a little when a language needs more lines
  const need=48*body.length+50*status.length+86, f=Math.min(1,290/need), LH=Math.round(48*f), fs=Math.round(34*f), sfs=Math.round(36*f);
  y=650; for(const l of body){ out.push(t(l,fs,`font-family="${sans}" fill="#384547"`)); y+=LH; }
  y+=Math.round(26*f); out.push(t(certT('statusL'),sfs,`font-family="${serif}" font-weight="700" fill="#87682f"`));
  y+=Math.round(56*f); for(const l of status){ out.push(t(l,sfs,`font-family="${serif}" font-weight="700" fill="#184f4d"`)); y+=Math.round(50*f); }
  const fy=982;
  return `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-label="${lnEsc(lnt('cert'))} — ${lnEsc(name)}">
  <rect width="${W}" height="${H}" fill="#fff"/>
  <rect x="26" y="26" width="${W-52}" height="${H-52}" fill="none" stroke="#195754" stroke-width="4"/>
  <rect x="38" y="38" width="${W-76}" height="${H-76}" fill="none" stroke="#195754" stroke-width="4"/>
  <image href="${CERT_LOGO}" xlink:href="${CERT_LOGO}" x="${cx-100}" y="66" width="200" height="144"/>
  ${out.join('\n  ')}
  <text x="470" y="${fy}" text-anchor="middle" font-family="${serif}" font-size="34" fill="#184f4d">${lnEsc(certDate(cert&&cert.issuedAt))}</text>
  <text x="470" y="${fy+36}" text-anchor="middle" font-family="${sans}" font-size="19" letter-spacing="1.5" fill="#68625a">${lnEsc(certT('issuedL'))}</text>
  <g transform="translate(${cx-62} ${fy-82}) scale(.31)">${seal}</g>
  <text x="1450" y="${fy}" text-anchor="middle" font-family="${serif}" font-size="34" fill="#184f4d">${lnEsc(cert?cert.number:'')}</text>
  <text x="1450" y="${fy+36}" text-anchor="middle" font-family="${sans}" font-size="19" letter-spacing="1.5" fill="#68625a">${lnEsc(certT('numberL'))}</text>
</svg>`;
}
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
