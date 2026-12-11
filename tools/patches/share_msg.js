// Candidate result sent to WhatsApp / Telegram: written in the language the cabinet is switched to.
const SHARE_MSG_TX={
  ru:['Кандидат','Итог','балл.'], az:['Namizəd','Nəticə','bal'], en:['Candidate','Total','pts'], tr:['Aday','Sonuç','puan'],
  uk:['Кандидат','Підсумок','бал.'], ka:['კანდიდატი','შედეგი','ქულა'], uz:['Nomzod','Yakun','ball'],
  kk:['Үміткер','Қорытынды','ұпай'], mn:['Нэр дэвшигч','Дүн','оноо'], ky:['Талапкер','Жыйынтык','упай']
};
function shareMsg(r){
  const L=SHARE_MSG_TX[state.lang]||SHARE_MSG_TX.en;
  const T=s=>typeof translatedText==='function'?translatedText(String(s||'')):String(s||'');
  return [ui('academy'),T(r.testName),L[0]+': '+r.name,L[1]+': '+r.score+'/'+r.max,
    ...(r.answers||[]).map((a,i)=>`${i+1}. ${a.score} ${L[2]} — ${T(a.option)}`)].join('\n');
}
