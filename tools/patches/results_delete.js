// ---- «Результаты тестирования»: the sender can delete a result from their list (the admin panel keeps it) ----
const RSD_ASK={ru:'Удалить этот результат из списка?',az:'Bu nəticə siyahıdan silinsin?',en:'Delete this result from the list?',tr:'Bu sonuç listeden silinsin mi?',uk:'Видалити цей результат зі списку?',ka:'წაიშალოს ეს შედეგი სიიდან?',uz:'Bu natija roʻyxatdan oʻchirilsinmi?',kk:'Бұл нәтиже тізімнен жойылсын ба?',mn:'Энэ үр дүнг жагсаалтаас устгах уу?',ky:'Бул жыйынтык тизмеден өчүрүлсүнбү?'};
async function rsDelete(id){
  if(!await siteDialog({text:RSD_ASK[state.lang]||RSD_ASK.en,ok:translatedText('Удалить'),cancel:ui('cancel')||'×',danger:true})) return;
  if(!online){ state.results=state.results.filter(r=>r.id!==id); save(); render(); return; }
  try{
    await apiRaw('test-results/hide',{id:Number(String(id).replace(/^s/,''))});
    web.results=(web.results||[]).filter(r=>r.id!==id); render();
  }catch{ siteDialog({text:ui('serviceError')||'Error'}); }
}
