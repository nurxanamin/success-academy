
// ---- Honest progress: a lesson counts only when its video is really watched (or its test taken) ----
const HP_TX={
  ru:{done:'Пройдено',watch:'Урок засчитается, когда вы досмотрите видео до конца.',seen:'Просмотрено',test:'Тест — этап для кандидата. В прогресс обучения не входит.',soon:'Видео урока скоро появится.',ext:'Видео открывается на внешнем сайте — урок засчитает администрация.',counted:'Урок засчитан ✓'},
  az:{done:'Keçilib',watch:'Videonu sonadək izlədikdə dərs sayılacaq.',seen:'İzlənilib',test:'Test namizəd üçün mərhələdir. Təhsil irəliləyişinə daxil deyil.',soon:'Dərsin videosu tezliklə əlavə olunacaq.',ext:'Video xarici saytda açılır — dərsi rəhbərlik sayacaq.',counted:'Dərs sayıldı ✓'},
  en:{done:'Completed',watch:'The lesson counts once you have watched the video to the end.',seen:'Watched',test:'The test is a stage for candidates. It is not part of the training progress.',soon:'The lesson video is coming soon.',ext:'The video opens on another site — the administration will count this lesson.',counted:'Lesson completed ✓'},
  tr:{done:'Tamamlandı',watch:'Videoyu sonuna kadar izlediğinizde ders sayılır.',seen:'İzlendi',test:'Test aday için bir aşamadır. Eğitim ilerlemesine dahil değildir.',soon:'Ders videosu yakında eklenecek.',ext:'Video başka bir sitede açılır — dersi yönetim sayacak.',counted:'Ders tamamlandı ✓'},
  uk:{done:'Пройдено',watch:'Урок зарахується, коли ви додивитеся відео до кінця.',seen:'Переглянуто',test:'Тест — етап для кандидата. До прогресу навчання не входить.',soon:'Відео уроку незабаром з’явиться.',ext:'Відео відкривається на зовнішньому сайті — урок зарахує адміністрація.',counted:'Урок зараховано ✓'},
  ka:{done:'გავლილია',watch:'გაკვეთილი ჩაითვლება, როცა ვიდეოს ბოლომდე ნახავთ.',seen:'ნანახია',test:'ტესტი კანდიდატისთვის ეტაპია. სწავლის პროგრესში არ შედის.',soon:'გაკვეთილის ვიდეო მალე დაემატება.',ext:'ვიდეო გარე საიტზე იხსნება — გაკვეთილს ადმინისტრაცია ჩაუთვლის.',counted:'გაკვეთილი ჩაითვალა ✓'},
  uz:{done:'Oʻtildi',watch:'Videoni oxirigacha koʻrganingizda dars hisoblanadi.',seen:'Koʻrildi',test:'Test nomzod uchun bosqich. Oʻqish natijasiga kirmaydi.',soon:'Dars videosi tez orada qoʻshiladi.',ext:'Video tashqi saytda ochiladi — darsni maʼmuriyat hisoblaydi.',counted:'Dars hisoblandi ✓'},
  kk:{done:'Өтілді',watch:'Бейнені соңына дейін көргенде сабақ есептеледі.',seen:'Көрілді',test:'Тест — үміткерге арналған кезең. Оқу прогресіне кірмейді.',soon:'Сабақ бейнесі жақында қосылады.',ext:'Бейне сыртқы сайтта ашылады — сабақты әкімшілік есептейді.',counted:'Сабақ есептелді ✓'},
  mn:{done:'Дүүргэсэн',watch:'Видеог эцэст нь хүртэл үзсэний дараа хичээл тооцогдоно.',seen:'Үзсэн',test:'Тест нь нэр дэвшигчид зориулсан үе шат. Сургалтын ахицад орохгүй.',soon:'Хичээлийн видео удахгүй нэмэгдэнэ.',ext:'Видео гадны сайтад нээгдэнэ — хичээлийг удирдлага тооцно.',counted:'Хичээл тооцогдлоо ✓'},
  ky:{done:'Өтүлдү',watch:'Видеону аягына чейин көргөндө сабак эсептелет.',seen:'Көрүлдү',test:'Тест — талапкер үчүн этап. Окуу прогрессине кирбейт.',soon:'Сабактын видеосу жакында кошулат.',ext:'Видео тышкы сайтта ачылат — сабакты администрация эсептейт.',counted:'Сабак эсептелди ✓'}
};
const hpt=k=>(HP_TX[state.lang]||HP_TX.en)[k];
function lnLessonStatus(item,done){
  if(!online) return `<label><input type="checkbox" onchange="toggleProgress('${item.key}',this.checked)"${done?' checked':''}> ${esc(ui('completed'))}</label>`;
  if(done) return `<span class="hp-done">✓ ${esc(hpt('done'))}</span>`;
  if(item.testId) return `<span class="hp-hint">${esc(hpt('test'))}</span>`;   // tests are stages, not progress
  const url=state.videoLinks[item.key]||'';
  let own=false; try{ const u=new URL(url); own=u.origin===location.origin&&u.pathname.startsWith('/media/'); }catch{}
  if(!url) return `<span class="hp-hint">${esc(hpt('soon'))}</span>`;
  if(!own) return `<span class="hp-hint">${esc(hpt('ext'))}</span>`;
  const pct=(web.watch||{})[item.key]||0;
  return `<span class="hp-hint">${pct?`<span class="hp-bar"><i style="width:${pct}%"></i></span> ${esc(hpt('seen'))} ${pct}% · `:''}${esc(hpt('watch'))}</span>`;
}
// which whole seconds of the video were really played (kept per member and lesson in this browser)
// First viewing: no skipping forward (pause and going back are allowed); once the lesson is counted the
// normal player with the full timeline comes back. The furthest point really played is remembered.
const PL_TX={
  ru:{note:'При первом просмотре перематывать вперёд нельзя — можно ставить на паузу и возвращаться назад. После просмотра до конца видео можно смотреть с любого места.',back:'Назад 10 сек',play:'Смотреть',pause:'Пауза',full:'Во весь экран',mute:'Звук',resume:'Продолжение с места, где вы остановились',noSkip:'Перемотка вперёд откроется после первого полного просмотра'},
  az:{note:'İlk baxışda irəli çəkmək olmaz — dayandırmaq və geri qayıtmaq olar. Sonadək izlədikdən sonra videonu istənilən yerdən izləyə bilərsiniz.',back:'10 san geri',play:'İzlə',pause:'Fasilə',full:'Tam ekran',mute:'Səs',resume:'Dayandığınız yerdən davam edir',noSkip:'İrəli çəkmək ilk tam baxışdan sonra açılacaq'},
  en:{note:'On the first viewing you cannot skip forward — you can pause and go back. Once watched to the end, the video can be watched from any point.',back:'Back 10 s',play:'Play',pause:'Pause',full:'Full screen',mute:'Sound',resume:'Continuing where you stopped',noSkip:'Skipping forward opens after the first full viewing'},
  tr:{note:'İlk izlemede ileri sarılamaz — durdurabilir ve geri dönebilirsiniz. Sonuna kadar izledikten sonra video istenen yerden izlenebilir.',back:'10 sn geri',play:'İzle',pause:'Duraklat',full:'Tam ekran',mute:'Ses',resume:'Kaldığınız yerden devam ediyor',noSkip:'İleri sarma ilk tam izlemeden sonra açılır'},
  uk:{note:'Під час першого перегляду перемотувати вперед не можна — можна ставити на паузу й повертатися назад. Після перегляду до кінця відео можна дивитися з будь-якого місця.',back:'Назад 10 с',play:'Дивитися',pause:'Пауза',full:'На весь екран',mute:'Звук',resume:'Продовження з місця, де ви зупинилися',noSkip:'Перемотка вперед відкриється після першого повного перегляду'},
  ka:{note:'პირველი ნახვისას წინ გადახვევა არ შეიძლება — შეგიძლიათ შეაჩეროთ და უკან დაბრუნდეთ. ბოლომდე ნახვის შემდეგ ვიდეოს ნებისმიერი ადგილიდან ნახვა შეიძლება.',back:'10 წმ უკან',play:'ყურება',pause:'პაუზა',full:'სრული ეკრანი',mute:'ხმა',resume:'გრძელდება იქიდან, სადაც შეჩერდით',noSkip:'წინ გადახვევა პირველი სრული ნახვის შემდეგ გაიხსნება'},
  uz:{note:'Birinchi koʻrishda oldinga oʻtkazib boʻlmaydi — pauza qilish va orqaga qaytish mumkin. Oxirigacha koʻrgach, videoni istalgan joydan koʻrish mumkin.',back:'10 son orqaga',play:'Koʻrish',pause:'Pauza',full:'Toʻliq ekran',mute:'Ovoz',resume:'Toʻxtagan joyingizdan davom etmoqda',noSkip:'Oldinga oʻtkazish birinchi toʻliq koʻrishdan keyin ochiladi'},
  kk:{note:'Алғашқы көруде алға айналдыруға болмайды — кідіртуге және артқа қайтуға болады. Соңына дейін көргеннен кейін бейнені кез келген жерден көруге болады.',back:'10 сек артқа',play:'Көру',pause:'Кідірту',full:'Толық экран',mute:'Дыбыс',resume:'Тоқтаған жеріңізден жалғасады',noSkip:'Алға айналдыру алғашқы толық көруден кейін ашылады'},
  mn:{note:'Анх үзэхдээ урагш гүйлгэх боломжгүй — түр зогсоож, буцааж болно. Эцэст нь хүртэл үзсэний дараа видеог хүссэн газраасаа үзэж болно.',back:'10 сек буцах',play:'Үзэх',pause:'Түр зогсоох',full:'Бүтэн дэлгэц',mute:'Дуу',resume:'Зогссон газраас тань үргэлжилж байна',noSkip:'Урагш гүйлгэх нь анх бүрэн үзсэний дараа нээгдэнэ'},
  ky:{note:'Биринчи көрүүдө алдыга түрүүгө болбойт — тыным жасап, артка кайтса болот. Аягына чейин көргөндөн кийин видеону каалаган жерден көрсө болот.',back:'10 сек артка',play:'Көрүү',pause:'Тыным',full:'Толук экран',mute:'Үн',resume:'Токтогон жериңизден уланууда',noSkip:'Алдыга түрүү биринчи толук көрүүдөн кийин ачылат'}
};
const plt=k=>(PL_TX[state.lang]||PL_TX.en)[k];
function plTime(t){ t=Math.max(0,Math.floor(t||0)); const h=Math.floor(t/3600), m=Math.floor(t%3600/60), s=t%60; return (h?h+':'+String(m).padStart(2,'0'):m)+':'+String(s).padStart(2,'0'); }
function hpMapKey(key){ const m=activeMember(); return 'academy:watch:'+(m?m.code:'')+':'+key; }
// el: a video outside the lesson window (the meeting's «Material»): counted the same way, without the locked player UI
function lnTrackVideo(key,el){
  if(!el){ const v0=document.querySelector('#overlay video.lesson-video'); if(v0&&typeof nxNext==='function') v0.addEventListener('playing',()=>{ const nx=nxNext(key); if(nx) vpPreload(state.videoLinks[nx.key],180); }); }
  const v=el||document.querySelector('#overlay video.lesson-video');
  if(!v||!online||typeof authHasCabinet!=='function'||!authHasCabinet()||!course.some(c=>c.key===key)) return;   // technical videos are not counted
  let seen=''; try{ seen=localStorage.getItem(hpMapKey(key))||''; }catch{}
  let bits=null, last=null, sentCount=0, busy=false, maxOk=0, warned=false;
  let unlocked=!!currentProgress()[key]||!!web.lnFree||!!web.cert;   // the certificate frees every video in every language   // the organiser's test cabinet: no restrictions
  const count=()=>bits?bits.reduce((a,b)=>a+b,0):0;
  const prefix=()=>{ if(!bits) return 0; let i=0; while(i<bits.length&&bits[i]) i++; return i; };
  const ensure=()=>{ if(bits||!isFinite(v.duration)||!v.duration) return; const n=Math.ceil(v.duration); bits=new Uint8Array(n); for(let i=0;i<Math.min(n,seen.length);i++) bits[i]=seen.charCodeAt(i)===49?1:0; sentCount=count(); maxOk=Math.max(maxOk,prefix()); };
  const saveBits=()=>{ if(bits) try{ localStorage.setItem(hpMapKey(key),Array.from(bits,b=>b?'1':'0').join('')); }catch{} };
  // ---- the locked player of the first viewing: own buttons, the timeline only shows progress
  let bar=null;
  function lock(){
    v.controls=false; v.setAttribute('disablePictureInPicture',''); v.setAttribute('controlsList','nodownload noplaybackrate');
    const wrap=document.createElement('div'); wrap.className='pl-wrap'; v.parentNode.insertBefore(wrap,v); wrap.appendChild(v);
    bar=document.createElement('div'); bar.className='pl-bar';
    bar.innerHTML=`<button type="button" class="pl-btn" data-pl="play" aria-label="${esc(plt('play'))}">▶</button>
      <button type="button" class="pl-btn" data-pl="back" aria-label="${esc(plt('back'))}" title="${esc(plt('back'))}">↺ 10</button>
      <div class="pl-track" title="${esc(plt('noSkip'))}"><i class="pl-ok"></i><i class="pl-now"></i></div>
      <span class="pl-time">0:00 / 0:00</span>
      <button type="button" class="pl-btn" data-pl="mute" aria-label="${esc(plt('mute'))}">🔊</button>
      <button type="button" class="pl-btn" data-pl="full" aria-label="${esc(plt('full'))}">⛶</button>`;
    wrap.appendChild(bar);
    const note=document.createElement('p'); note.className='pl-note'; note.textContent='🔒 '+plt('note'); wrap.after(note);
    bar.addEventListener('click',e=>{
      const b=e.target.closest('[data-pl]'); if(!b) return;
      const a=b.dataset.pl;
      if(a==='play') v.paused?v.play():v.pause();
      if(a==='back') v.currentTime=Math.max(0,v.currentTime-10);
      if(a==='mute'){ v.muted=!v.muted; b.textContent=v.muted?'🔇':'🔊'; }
      if(a==='full'){ if(wrap.requestFullscreen) (document.fullscreenElement?document.exitFullscreen():wrap.requestFullscreen()); else if(v.webkitEnterFullscreen) v.webkitEnterFullscreen(); }
    });
    v.addEventListener('click',()=>{ v.paused?v.play():v.pause(); });
    const paint=()=>{ const d=v.duration||0; if(!bar) return;
      bar.querySelector('[data-pl=play]').textContent=v.paused?'▶':'❚❚';
      bar.querySelector('.pl-time').textContent=plTime(v.currentTime)+' / '+plTime(d);
      if(d){ bar.querySelector('.pl-ok').style.width=(100*Math.min(1,maxOk/d))+'%'; bar.querySelector('.pl-now').style.width=(100*Math.min(1,v.currentTime/d))+'%'; } };
    ['timeupdate','play','pause','loadedmetadata','seeked'].forEach(ev=>v.addEventListener(ev,paint));
  }
  function unlock(){
    unlocked=true; v.controls=true; v.dispatchEvent(new Event('pl-unlocked'));
    const wrap=v.closest('.pl-wrap'); if(wrap){ wrap.parentNode.insertBefore(v,wrap); wrap.remove(); }
    document.querySelector('#overlay .pl-note')?.remove(); bar=null;
  }
  if(!unlocked&&!el) lock();
  v.addEventListener('loadedmetadata',()=>{
    ensure();
    if(!unlocked&&maxOk>5&&maxOk<v.duration-5){ v.currentTime=maxOk-2; toast(plt('resume')); }   // continue where they stopped
  });
  // any jump past the furthest point really played goes back to it (also in the phone's own full-screen player)
  v.addEventListener('seeking',()=>{
    last=null;
    if(unlocked||!bits) return;
    if(v.currentTime>maxOk+1){ v.currentTime=maxOk; if(!warned){ warned=true; toast('🔒 '+plt('noSkip')); } }
  });
  v.addEventListener('ratechange',()=>{ if(!unlocked&&v.playbackRate>PL_FIRST_MAX) v.playbackRate=PL_FIRST_MAX; });   // first viewing: up to 1.5x
  async function push(){
    ensure(); if(!bits||busy) return;
    const c=count(); if(c===sentCount&&!v.ended) return;
    busy=true; saveBits();
    try{
      const was=!!currentProgress()[key];
      const r=await apiRaw('progress/watch',{key,watched:c,duration:v.duration});
      sentCount=c; web.watch=r.watch||web.watch; web.lnFree=!!r.free; web.cert=r.certificate; web.linkOpen=r.linkOpen!==false;
      state.courseProgress[activeMember().code]=Object.fromEntries(Object.keys(r.done).map(k=>[k,true])); save();
      if(!was&&r.done[key]){ toast(hpt('counted')); unlock(); }
      if(r.newCertificate){ hpAfterClose(()=>lnCelebrate()); } else if(!el) hpAfterClose(()=>{ if(['academy','dashboard'].includes(state.active)) render(); });
    }catch{} finally{ busy=false; }
  }
  v.addEventListener('timeupdate',()=>{
    ensure(); if(!bits) return;
    const t=v.currentTime;
    if(last!=null&&!v.seeking&&!v.paused){
      const d=t-last;
      if(d>0&&d<2.5){ for(let s=Math.floor(last);s<=Math.floor(t)&&s<bits.length;s++) bits[s]=1; if(t<=maxOk+3) maxOk=Math.max(maxOk,t); }
    }
    last=t;
    if(count()-sentCount>=15) push();
  });
  v.addEventListener('pause',push); v.addEventListener('ended',()=>{ maxOk=v.duration; push(); });
}
addEventListener('hashchange',()=>{ try{ lnAt=0; }catch{} });   // back from taking a test: fetch the progress again
// re-render / celebrate only after the video window is closed
let hpPending=null;
function hpAfterClose(fn){
  hpPending=fn;
  const tick=()=>{ if(document.getElementById('overlay').innerHTML){ setTimeout(tick,700); return; } const f=hpPending; hpPending=null; if(f) f(); };
  tick();
}

// ---- Playback speed (1x … 2x, like YouTube): up to 1.5x on the first viewing, every speed after the lesson is completed ----
const PL_SPEEDS=[1,1.15,1.25,1.5,1.75,2], PL_FIRST_MAX=1.5;
const PL_SP_TX={"ru": ["Скорость", "1.75x и 2x откроются после первого полного просмотра урока"], "az": ["Sürət", "1.75x və 2x dərsə ilk tam baxışdan sonra açılacaq"], "en": ["Speed", "1.75x and 2x unlock after the first full viewing of the lesson"], "tr": ["Hız", "1.75x ve 2x, dersin ilk tam izlenmesinden sonra açılır"], "uk": ["Швидкість", "1.75x і 2x відкриються після першого повного перегляду уроку"], "ka": ["სიჩქარე", "1.75x და 2x გაიხსნება გაკვეთილის პირველი სრული ნახვის შემდეგ"], "uz": ["Tezlik", "1.75x va 2x darsni birinchi toʻliq koʻrgandan keyin ochiladi"], "kk": ["Жылдамдық", "1.75x және 2x сабақты алғаш толық көргеннен кейін ашылады"], "mn": ["Хурд", "1.75x ба 2x хичээлийг анх бүрэн үзсэний дараа нээгдэнэ"], "ky": ["Ылдамдык", "1.75x жана 2x сабакты биринчи толук көргөндөн кийин ачылат"]};
function plSpeedBar(key){
  const v=document.querySelector('#overlay video.lesson-video'); if(!v) return;
  const tx=PL_SP_TX[state.lang]||PL_SP_TX.en;
  const counted=!course.some(c=>c.key===key)||!!currentProgress()[key]||!online||!!web.lnFree||!!web.cert;   // technical videos and completed lessons
  let saved=1; try{ saved=+localStorage.getItem('academy:speed')||1; }catch{}
  if(!PL_SPEEDS.includes(saved)) saved=1;
  const bar=document.createElement('div'); bar.className='pl-speed'; bar.setAttribute('role','group'); bar.setAttribute('aria-label',tx[0]);
  bar.innerHTML=`<span class="pl-speed-label">⏩ ${esc(tx[0])}</span>${PL_SPEEDS.map(r=>`<button type="button" data-rate="${r}">${r}x</button>`).join('')}<span class="pl-left" role="timer" aria-live="off">⏳ ${esc((typeof MEET_TX!=='undefined'&&(MEET_TX[state.lang]||MEET_TX.en).timeLeft)||'Time left')}: <b>—</b></span><span class="pl-speed-lock small muted"></span>`;
  (v.closest('.pl-wrap')||v).after(bar);
  const paint=()=>bar.querySelectorAll('[data-rate]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.rate===v.playbackRate)));
  const setLocked=locked=>{
    bar.classList.toggle('pl-locked',locked);
    bar.querySelectorAll('[data-rate]').forEach(b=>{ b.hidden=b.disabled=locked&&+b.dataset.rate>PL_FIRST_MAX; });   // 1.75x and 2x appear after the lesson is completed
    bar.querySelector('.pl-speed-lock').textContent=locked?'🔒 '+tx[1]:'';
  };
  setLocked(!counted);
  const first=counted?saved:Math.min(saved,PL_FIRST_MAX);   // the chosen speed (up to 1.5x while the lesson is watched the first time)
  v.playbackRate=first; v.defaultPlaybackRate=first;
  bar.addEventListener('click',e=>{
    const b=e.target.closest('[data-rate]'); if(!b||b.disabled) return;
    const r=+b.dataset.rate; v.playbackRate=r; v.defaultPlaybackRate=r; saved=r;
    try{ localStorage.setItem('academy:speed',String(r)); }catch{}
    paint();
  });
  v.addEventListener('ratechange',paint);
  // the time left at the chosen speed: 16:00 at 1x is 12:48 at 1.25x
  const left=bar.querySelector('.pl-left b');
  const tick=()=>{ left.textContent=isFinite(v.duration)&&v.duration?plTime(Math.max(0,v.duration-(v.currentTime||0))/(v.playbackRate||1)):'—'; };
  ['timeupdate','loadedmetadata','durationchange','seeked','ratechange'].forEach(ev=>v.addEventListener(ev,tick));
  tick();
  v.addEventListener('pl-unlocked',()=>{ setLocked(false); if(saved>v.playbackRate&&saved>PL_FIRST_MAX){ v.playbackRate=saved; v.defaultPlaybackRate=saved; } const w=document.querySelector('#overlay .pl-wrap'); (w||v).after(bar); });
  paint();
}

// ---- The video window takes the proportions of the video itself (no black bars) ----
// It opens right away in the proportions of the lesson cover and appears once the real video size is known,
// so it never opens big and then shrinks.
function plFitModal(key){
  const v=document.querySelector('#overlay video.lesson-video'), m=document.querySelector('#overlay .modal.modal-video');
  if(!v||!m) return;
  // as big as the screen allows: the height left after the window's own title, padding and speed buttons (measured)
  const size=ar=>{
    const vh=v.getBoundingClientRect().height, mh=m.scrollHeight;   // the full content, also when the window is cut by the screen
    const chrome=vh>40&&mh>vh?mh-vh:190;
    const maxH=Math.max(180,innerHeight-36-chrome);
    v.style.maxHeight=Math.round(maxH)+'px';
    m.style.maxWidth=Math.round(Math.min(innerWidth-32,1900,maxH*ar+40))+'px';
  };
  const cover=key&&document.querySelector('[data-lesson="'+key+'"] .lesson-cover img');
  size(cover&&cover.naturalWidth?cover.naturalWidth/cover.naturalHeight:16/9);
  m.classList.add('pl-sizing');
  const reveal=()=>m.classList.remove('pl-sizing');
  const fit=()=>{ if(!document.body.contains(m)) return; if(v.videoWidth){ size(v.videoWidth/v.videoHeight); size(v.videoWidth/v.videoHeight); } reveal(); };
  if(v.readyState>=1) fit(); else { v.addEventListener('loadedmetadata',fit,{once:true}); setTimeout(reveal,900); }
  addEventListener('resize',()=>{ if(document.body.contains(m)&&v.videoWidth) size(v.videoWidth/v.videoHeight); });
  // the player bar, the speed buttons and the notes are added after the window opens: measure again when they appear
  if(window.ResizeObserver){ const ro=new ResizeObserver(()=>{ if(!document.body.contains(m)){ ro.disconnect(); return; } if(v.videoWidth&&m.scrollHeight>m.clientHeight+1) size(v.videoWidth/v.videoHeight); }); ro.observe(m.querySelector('.modalbody')||m); }
}

// ---- Preloading lesson videos (only the start: 20 s when the cabinet opens, 3 min in a meeting and for the next lesson): the next lesson opens without waiting.
// A hidden muted video fills the browser cache; it never takes the connection from a video being watched:
// it waits while a playing lesson video has less than 30 s loaded ahead, and stops at once if that happens.
const VP_DONE=new Map(); let vpQueue=[], vpBusy=null;   // src -> seconds loaded
function vpAhead(v){ let a=0; try{ const t=v.currentTime; for(let i=0;i<v.buffered.length;i++) if(v.buffered.start(i)<=t+0.5&&v.buffered.end(i)>t) a=v.buffered.end(i)-t; }catch{} return a; }
function vpAllowed(){
  if(typeof mtSlowNet==='function'&&mtSlowNet()) return false;
  return [...document.querySelectorAll('#mt-show video,#overlay video.lesson-video')].every(v=>v.paused||v.ended||!isFinite(v.duration)||vpAhead(v)>=Math.min(30,Math.max(0,v.duration-v.currentTime-1)));
}
function vpOwn(src){ try{ const u=new URL(src,location.href); return u.origin===location.origin&&u.pathname.startsWith('/media/'); }catch{ return false; } }
function vpPreload(src,sec,warm){
  if(!src||!vpOwn(src)) return;
  src=new URL(src,location.href).href;
  sec=sec||20;
  if(vpBusy&&vpBusy.src===src){ vpBusy.it.sec=Math.max(vpBusy.it.sec,sec); return; }    // already loading: load further
  const q=vpQueue.find(x=>x.src===src); if(q){ q.sec=Math.max(q.sec,sec); return; }
  if((VP_DONE.get(src)||0)>=sec) return;
  vpQueue.push({src,sec,warm:!!warm}); vpNext();
}
// a lesson was opened: the lessons loaded "just in case" give the connection to it (the next lesson is loaded later)
function vpCancelWarm(){ vpQueue=vpQueue.filter(x=>!x.warm); if(vpBusy&&vpBusy.it.warm){ VP_DONE.set(vpBusy.src,1); vpStop(); } }
function vpStop(){ if(!vpBusy) return; clearInterval(vpBusy.tm); try{ vpBusy.v.removeAttribute('src'); vpBusy.v.load(); }catch{} vpBusy=null; }
// A hidden muted video loads the start into the browser's media cache. The browser itself decides how far it loads a
// paused video (Chrome: about half a minute); when the loaded part stops growing, the next lesson is loaded.
function vpNext(){
  if(vpBusy||!vpQueue.length) return;
  if(!vpAllowed()){ clearTimeout(vpNext._t); vpNext._t=setTimeout(vpNext,5000); return; }
  const it=vpQueue.shift(), v=document.createElement('video'), started=Date.now();
  let last=0, lastAt=Date.now();
  v.muted=true; v.preload='auto'; v.playsInline=true;
  vpBusy={v,it,src:it.src,tm:setInterval(()=>{
    let end=0; try{ if(v.buffered.length) end=v.buffered.end(0); }catch{}
    if(end>last+0.5){ last=end; lastAt=Date.now(); }
    const stalled=Date.now()-lastAt>10000&&end>0;
    if(end>=it.sec||stalled||Date.now()-started>180000){ VP_DONE.set(it.src,Math.max(it.sec,VP_DONE.get(it.src)||0)); vpStop(); setTimeout(vpNext,500); return; }
    if(!vpAllowed()){ vpStop(); vpQueue.unshift(it); clearTimeout(vpNext._t); vpNext._t=setTimeout(vpNext,5000); }   // the lesson being watched needs the connection
  },700)};
  v.src=it.src; v.load();
}
// in the cabinet: the two lessons people start with — financial literacy and module 1 — are loaded ahead
function vpWarm(){
  if(!online||typeof state!=='object'||!state.videoLinks) return;
  if(document.querySelector('#mt-show video,#overlay video.lesson-video')) return;     // a lesson is open: it has the connection
  for(const k of ['p2','m1']) if(state.videoLinks[k]) vpPreload(state.videoLinks[k],20,true);
}
setInterval(()=>{ if(document.visibilityState==='visible') vpWarm(); },10000);
setTimeout(vpWarm,6000);
