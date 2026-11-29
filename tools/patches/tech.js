
// ---- Academy: "Technical knowledge" — 6 extra video slots after the modules (not part of the progress) ----
const TECH_KEYS=['t1','t2','t3','t4','t5','t6'];
const TECH_TX={
  ru:{title:'Технические знания',item:'Техническая информация',note:'Дополнительные видео и материалы. Не входят в прогресс обучения и сертификат.',soon:'Материал скоро появится.'},
  az:{title:'Texniki biliklər',item:'Texniki məlumat',note:'Əlavə videolar və materiallar. Təhsil irəliləyişinə və sertifikata daxil deyil.',soon:'Material tezliklə əlavə olunacaq.'},
  en:{title:'Technical knowledge',item:'Technical information',note:'Extra videos and materials. Not part of the training progress or the certificate.',soon:'Coming soon.'},
  tr:{title:'Teknik bilgiler',item:'Teknik bilgi',note:'Ek videolar ve materyaller. Eğitim ilerlemesine ve sertifikaya dahil değildir.',soon:'Materyal yakında eklenecek.'},
  uk:{title:'Технічні знання',item:'Технічна інформація',note:'Додаткові відео та матеріали. Не входять до прогресу навчання та сертифіката.',soon:'Матеріал незабаром з’явиться.'},
  ka:{title:'ტექნიკური ცოდნა',item:'ტექნიკური ინფორმაცია',note:'დამატებითი ვიდეოები და მასალები. არ შედის სწავლის პროგრესსა და სერტიფიკატში.',soon:'მასალა მალე დაემატება.'},
  uz:{title:'Texnik bilimlar',item:'Texnik maʼlumot',note:'Qoʻshimcha videolar va materiallar. Oʻqish natijasi va sertifikatga kirmaydi.',soon:'Material tez orada qoʻshiladi.'},
  kk:{title:'Техникалық білім',item:'Техникалық ақпарат',note:'Қосымша бейнелер мен материалдар. Оқу прогресіне және сертификатқа кірмейді.',soon:'Материал жақында қосылады.'},
  mn:{title:'Техникийн мэдлэг',item:'Техникийн мэдээлэл',note:'Нэмэлт видео, материал. Сургалтын ахиц болон гэрчилгээнд орохгүй.',soon:'Материал удахгүй нэмэгдэнэ.'},
  ky:{title:'Техникалык билимдер',item:'Техникалык маалымат',note:'Кошумча видеолор жана материалдар. Окуу прогрессине жана сертификатка кирбейт.',soon:'Материал жакында кошулат.'}
};
const techt=k=>(TECH_TX[state.lang]||TECH_TX.en)[k];
function renderTechCard(key,i){
  const item={key,number:i+1}, url=state.videoLinks[key]||'';
  const action=/^https?:\/\//i.test(url)?`<button type="button" class="btn sm ghost" onclick="openLessonVideo('${key}')">${esc(ui('video'))}</button>`:`<span class="hp-hint">${esc(techt('soon'))}</span>`;
  return `<article class="lesson tech-lesson" data-lesson="${key}">${lessonCover(key,item)}<span class="lesson-no">🛠 ${i+1}</span><h3>${esc(techt('item'))} ${i+1}</h3><div class="lesson-foot">${action}</div>${lessonMaterials(key)}</article>`;
}
function renderTechSection(){
  return `<section class="course-part tech-part"><h2>🛠 ${esc(techt('title'))} <small>${TECH_KEYS.length}</small></h2><p class="muted small tech-note">${esc(techt('note'))}</p><div class="lesson-grid">${TECH_KEYS.map(renderTechCard).join('')}</div></section>`;
}
