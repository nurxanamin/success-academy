
// ---- Lesson videos, covers and materials in the member's language ----
// Without its own content a language shows the one set by the owner:
// EN, UK, KA, UZ, KK, MN, KY -> Russian; AZ -> Turkish. An uploaded English video always wins over the Russian one.
const LESSON_FALLBACK={ru:[],en:['ru'],tr:[],az:['tr'],uk:['ru'],ka:['ru'],uz:['ru'],kk:['ru'],mn:['ru'],ky:['ru']};
function lessonChain(lang){
  lang=lang||state.lang;
  return [lang,...(LESSON_FALLBACK[lang]||['en'])];
}
function lessonVideoFor(item,lang){
  const v=Object.assign({},(item&&item.videos)||{});
  if(!v.ru&&item&&item.video&&!(item.videos&&Object.keys(item.videos).length)) v.ru=item.video;
  for(const c of lessonChain(lang)) if(v[c]) return v[c];
  return '';
}
function lessonCoverFor(l,lang){
  const c=Object.assign({},(l&&l.covers)||{});
  if(!c.ru&&l&&l.cover&&!Object.keys(c).length) c.ru=l.cover;
  for(const x of lessonChain(lang)) if(c[x]) return c[x];
  return '';
}
function lessonMaterialsFor(all,lang){
  for(const c of lessonChain(lang)){
    const x=all.filter(m=>(m.lang||'ru')===c);
    if(x.length) return x;
  }
  return [];
}
function relinkLessons(lang){
  if(!web.lessons) return;
  const links={};
  for(const [key,item] of Object.entries(web.lessons)){const v=lessonVideoFor(item,lang); if(v) links[key]=new URL(v,location.href).href;}
  state.videoLinks=links;
}
if(typeof setLanguage==='function'){
  const _setLanguage=setLanguage;
  setLanguage=function(lang,...rest){ try{relinkLessons(lang);}catch{} return _setLanguage.call(this,lang,...rest); };
}
// ---- AI section: the course card in the site's language ----
function renderAi(){
  const lang=['ru','az','en','tr','uk','ka','uz','kk','mn','ky'].includes(state.lang)?state.lang:'en';
  return `<div class="ai-hero"><img src="/img/ai/${lang}.jpg?v=3" alt="AI" decoding="async" onerror="this.onerror=null;this.src='/img/ai/en.jpg?v=3'"></div>`;
}
