
// ---- Contact list and calendar kept on the server (same on every device) ----
const KV_NAMES=['contacts','events'];
let kvLast={contacts:null,events:null}, kvTimer=null, kvReady=false, kvBusy=false;
function kvMine(name){ const o=owner(); return (state[name]||[]).filter(x=>x.owner===o); }
async function kvPull(){
  if(!online||kvBusy||typeof authHasCabinet!=='function'||!authHasCabinet()) return;
  kvBusy=true;
  try{
    const r=await apiRaw('store'), o=owner();
    let changed=false;
    for(const name of KV_NAMES){
      const remote=r[name], mine=kvMine(name);
      if(remote){
        const items=remote.items.map(x=>({...x,owner:o})), js=JSON.stringify(items);
        if(js!==JSON.stringify(mine)){ state[name]=(state[name]||[]).filter(x=>x.owner!==o).concat(items); changed=true; }
        kvLast[name]=js;
      } else if(mine.length){                       // lists made before they were kept on the server
        await apiRaw('store',{name,items:mine}); kvLast[name]=JSON.stringify(mine);
      } else kvLast[name]='[]';
    }
    kvReady=true;
    if(changed){ kvRawSave(); if(['contacts','calendar','dashboard'].includes(state.active)&&!document.getElementById('overlay').innerHTML) render(); }
  }catch{}finally{kvBusy=false;}
}
function kvRawSave(){ try{ localStorage.setItem(KEY,JSON.stringify(state)); }catch{} }
function kvSchedule(){
  if(!online||!kvReady) return;
  clearTimeout(kvTimer);
  kvTimer=setTimeout(async()=>{
    for(const name of KV_NAMES){
      const mine=kvMine(name), js=JSON.stringify(mine);
      if(js!==kvLast[name]){ try{ await apiRaw('store',{name,items:mine}); kvLast[name]=js; }catch{} }
    }
  },700);
}
if(typeof save==='function'){ const _kvSave=save; save=function(){ _kvSave(); try{kvSchedule();}catch{} }; }
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'&&!kvTimer) kvPull(); });

// ---- "New" badge on My invitations (people who registered since the sponsor last looked) ----
const NEWTAG={ru:'Новый',az:'Yeni',en:'New',tr:'Yeni',uk:'Новий',ka:'ახალი',uz:'Yangi',kk:'Жаңа',mn:'Шинэ',ky:'Жаңы'};
let invSeenBefore;
function invNav(){
  const n=(typeof web!=='undefined'&&web.invNew)||0;
  return navItem('invites','✉').replace(/<\/button>$/,`<span class="nav-badge" id="inv-badge"${n?'':' hidden'}>${n}</span></button>`);
}
function invBadgeDom(){ const b=document.getElementById('inv-badge'); if(b){ b.textContent=web.invNew||0; b.hidden=!web.invNew; } }
async function invBadgePoll(){
  if(!online||typeof authHasCabinet!=='function'||!authHasCabinet()) return;
  try{ const r=await apiRaw('invites/badge'); web.invNew=r.new||0; invBadgeDom(); }catch{}
}
setInterval(()=>{ if(document.visibilityState==='visible') invBadgePoll(); },90000);
function invIsNew(p){ return invSeenBefore!==undefined&&p.createdAt>(invSeenBefore||''); }
function invNewChip(p){ return invIsNew(p)?` <span class="chip nav-new">🆕 ${esc(NEWTAG[state.lang]||NEWTAG.en)}</span>`:''; }
