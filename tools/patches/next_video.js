// ---- «Следующий»: in the lesson video window, a button to the next video lesson of the same block ----
// Order as in the Academy: preparatory videos (tests skipped: they have no video), then modules 1 … 27
// (the final exam skipped). After the last lesson of a block there is no button. Forward only.
const NX_TX={ru:'Следующий',az:'Növbəti',en:'Next',tr:'Sonraki',uk:'Наступний',ka:'შემდეგი',uz:'Keyingi',kk:'Келесі',mn:'Дараах',ky:'Кийинки'};
function nxNext(key){
  for(const group of [preparatory,modules]){
    const i=group.findIndex(x=>x.key===key); if(i<0) continue;
    return group.slice(i+1).find(x=>!x.testId&&/^https?:\/\//i.test(state.videoLinks[x.key]||''))||null;
  }
  return null;
}
function nxButton(key){
  const bar=document.querySelector('#overlay .pl-speed'), next=nxNext(key);
  if(!bar||!next||bar.querySelector('.nx-next')) return;
  const b=document.createElement('button'); b.type='button'; b.className='nx-next';
  b.innerHTML=`<span class="nx-label">${esc(NX_TX[state.lang]||NX_TX.en)}:</span> <b>${esc(lessonName(next))}</b> <span aria-hidden="true">→</span>`;
  b.addEventListener('click',()=>openLessonVideo(next.key));
  bar.append(b);
}
