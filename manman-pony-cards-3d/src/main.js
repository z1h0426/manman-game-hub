import {DeskScene} from './scene.js';
import {KEY,PACKS,SIZE,createState,validate,openPack,reveal,next,archive} from './store.js';

const $=s=>document.querySelector(s), art=window.PONY_ART;
const cards=art.profiles.map((p,i)=>({...p,serial:String(i+1).padStart(2,'0'),edition:p.scenes[0]}));
const ids=cards.map(c=>c.id),byId=id=>cards.find(c=>c.id===id);
if(new Set(cards.map(c=>c.id)).size!==12 || new Set(cards.map(c=>c.name)).size!==12)throw Error('角色池存在重复');
let state,storageOK=true,page='desk',filter='all',busy=false,scene,detail=null,toastTimer;
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
function read(){try{const data=JSON.parse(localStorage.getItem(KEY)||'null');if(data&&!validate(data,ids))throw Error('收藏记录不完整，已停止发卡以保护记录');return data;}catch(error){if(error.name==='SecurityError'){storageOK=false;return null;}throw error;}}
function save(){if(!validate(state,ids))throw Error('收藏记录检查失败');try{localStorage.setItem(KEY,JSON.stringify(state));}catch(error){storageOK=false;}updateHeader();}
function sync(){const latest=read();if(latest)state=latest;}
function toast(message){$('#toast').textContent=message;$('#toast').classList.add('visible');clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),3400);$('#announcer').textContent=message;}
const audio={};function sound(name){if(!state.sound)return;try{audio[name] ||= new Audio('assets/'+name+'.wav');audio[name].volume=.3;audio[name].currentTime=0;audio[name].play().catch(()=>{});}catch(error){}}
function updateHeader(){
 $('#collection-count').textContent=state.collected.length+' / 12';$('#sound-toggle').setAttribute('aria-pressed',String(state.sound));$('#sound-toggle').textContent=state.sound?'♫':'♩';$('#sound-toggle').setAttribute('aria-label',state.sound?'关闭音效':'开启音效');$('#save-status').textContent=storageOK?'进度自动保存在当前浏览器':'当前浏览器不能保存，请先别关闭';
 document.querySelectorAll('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===page));
}
function renderPacks(){
 $('#pack-count').textContent=state.packs.filter(p=>!p.opened).length+' 包未拆';
 $('#pack-list').innerHTML=PACKS.map((p,i)=>`<button class="pack-option ${state.selected===i?'selected':''}" data-pack="${i}" ${state.packs[i].opened||state.active||busy?'disabled':''} aria-label="${p.name} 编号00${i+1} ${state.packs[i].opened?'已拆封':'未拆封'}"><span class="mini-pack" style="--color:${p.color}">${p.icon}</span><span><strong>${p.name}</strong><small>NO.00${i+1} · ${state.packs[i].opened?'已拆封':'3 张 · 未拆封'}</small></span><span class="pack-check">${state.packs[i].opened?'✓':''}</span></button>`).join('');
 document.querySelectorAll('[data-pack]').forEach(b=>b.onclick=()=>{sync();const i=Number(b.dataset.pack);if(busy||state.active||state.packs[i].opened)return;state.selected=i;save();sound('crinkle');renderDesk();});
}
function cardSvg(c){
 const picture=art.render(c.id,0).replace('<svg ','<svg x="18" y="18" width="564" height="804" ');
 return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 840"><defs><linearGradient id="frame" x2="1" y2="1"><stop stop-color="#ba9256"/><stop offset=".18" stop-color="#fbe7b3"/><stop offset=".25" stop-color="#c5a367"/><stop offset=".5" stop-color="#fdf0cd"/><stop offset=".7" stop-color="#c1a06d"/><stop offset="1" stop-color="#f8e9c2"/></linearGradient><linearGradient id="name" x2="0" y2="1"><stop stop-color="#432653" stop-opacity="0"/><stop offset="1" stop-color="#3d2855" stop-opacity=".85"/></linearGradient></defs><rect width="600" height="840" rx="27" fill="url(#frame)"/>${picture}<rect x="10" y="10" width="580" height="820" rx="20" fill="none" stroke="#fff7de" stroke-width="2"/><path d="M29 588Q300 548 571 588V811H29Z" fill="url(#name)"/><g fill="#fff2d1" text-anchor="middle" font-family="sans-serif"><text x="300" y="690" font-size="44" letter-spacing="5" font-weight="600">${c.name}</text><text x="300" y="730" font-size="17" letter-spacing="2">${c.edition}</text><text x="300" y="769" font-size="10" letter-spacing="2.4">${c.en}</text></g><text x="40" y="58" font-size="10" letter-spacing="2" fill="#fff4d7" font-family="sans-serif">STARLIGHT · UNIQUE FRIEND</text><text x="554" y="61" font-size="24" fill="#ffefc2" font-family="serif" text-anchor="end">${c.serial}</text><text x="300" y="832" font-size="8" fill="#95754c" text-anchor="middle" font-family="sans-serif">满满的独一份收藏 · ${c.serial} / 12</text></svg>`;
}
function action(html){$('#action-panel').innerHTML=html;}
function renderDesk({keepScene=false}={}){
 page='desk';$('#desk-page').hidden=false;$('#album-page').hidden=true;updateHeader();renderPacks();$('#center-note').innerHTML='';
 const a=state.active;
 if(a?.phase==='summary'){
  if(!keepScene)scene.summary();
  $('#center-note').innerHTML=`<div class="completion-note"><span class="star">✧</span><h2>三位新朋友，<br>都收进收藏册啦。</h2><p>每位角色只收录一次。<br>这一包已经拆好，不会重新发卡。</p><div class="name-chips">${state.packs[a.pack].cards.map(id=>`<span>${byId(id).name} ✓</span>`).join('')}</div></div>`;
  action('<span class="step">NO.00'+(a.pack+1)+' · 已完成</span><button class="button primary" id="archive-pack">收好这一包的卡片 ✓</button>');$('#archive-pack').onclick=finishPack;$('#scene-hint').textContent='可以继续拆未开封的卡包，或去收藏册欣赏';return;
 }
 if(a){
  const c=byId(state.packs[a.pack].cards[a.index]);if(!keepScene)scene.showCard(c,a.flipped,SIZE-a.index-1);
  action(`<span class="step">NO.00${a.pack+1} · 第 ${a.index+1} / 3 张</span><h2>${a.flipped?c.name:'谁藏在这张卡背后？'}</h2><p>${a.flipped?'独一份的角色卡 · 已收入收藏册':'轻点卡背，让一位新的朋友出现'}</p><button class="button primary" id="${a.flipped?'next-card':'flip-card'}" ${busy?'disabled':''}>${a.flipped?(a.index===2?'收好这包卡片 ✓':'抽出下一张 →'):'翻开这张卡 ✧'}</button>`);
  if(a.flipped)$('#next-card').onclick=takeNext;else $('#flip-card').onclick=flip;
  $('#scene-hint').textContent=a.flipped?'左右拖动卡片看反光 · 点击卡片放大 · 旁边是这位朋友的立体摆件':'拖动空白处换角度 · 点卡背或按钮翻开';return;
 }
 const unopened=state.packs.findIndex(p=>!p.opened);
 if(unopened<0){
  if(!keepScene)scene.summary();
  $('#center-note').innerHTML='<div class="completion-note"><span class="star">✧</span><h2>12 位不同的朋友，<br>全部到齐了。</h2><p>每张卡都只有一份。<br>满满的收藏册，装好了这些小小的魔法。</p></div>';
  action('<span class="step">12 / 12 · 收藏完成</span><button class="button primary" id="finished-album">打开满满的收藏册 →</button>');$('#finished-album').onclick=renderAlbum;$('#scene-hint').textContent='卡包全部拆完，收藏可以随时欣赏';return;
 }
 if(state.packs[state.selected].opened)state.selected=unopened;
 const p=PACKS[state.selected];if(!keepScene)scene.showPack(state.selected);
 action(`<span class="step">NO.00${state.selected+1} · 未拆封</span><h2>${p.name}</h2><p>向左拖动卡包，慢慢撕开这份星光</p><button class="button primary" id="open-pack" ${busy?'disabled':''}>✧ 撕开封边</button>`);$('#open-pack').onclick=startPack;$('#scene-hint').textContent='拖动空白处转动桌面 · 向左拖卡包撕开封口';
}
async function startPack(){
 if(busy||detail)return;sync();const index=state.selected;if(!openPack(state,index)){renderDesk();return;}
 busy=true;save();renderPacks();action('<span class="step">NO.00'+(index+1)+' · 正在拆封</span><h2>沙沙…星光打开了。</h2><p>封口已撕开，这个卡包不会再次拆封</p>');sound('rip');await scene.tear();busy=false;renderDesk();
}
async function flip(){
 if(busy||detail)return;sync();const id=reveal(state);if(!id){renderDesk();return;}
 busy=true;save();$('#flip-card')?.setAttribute('disabled','');sound('flip');await scene.flip(byId(id));busy=false;renderDesk({keepScene:true});toast(byId(id).name+'，第一次加入满满的收藏册。');
}
async function takeNext(){
 if(busy)return;sync();if(!next(state))return;busy=true;save();$('#next-card')?.setAttribute('disabled','');sound('place');await scene.takeAway();busy=false;renderDesk();
}
function finishPack(){if(busy)return;sync();if(!archive(state))return;save();sound('place');renderDesk();}
function choosePage(target){if(busy)return toast('等这张卡轻轻翻完，就可以切换啦。');sync();if(target==='album')renderAlbum();else renderDesk();}
function renderAlbum(){
 page='album';$('#desk-page').hidden=true;$('#album-page').hidden=false;updateHeader();
 const shown=cards.filter(c=>filter==='owned'?state.collected.includes(c.id):filter==='favorites'?state.favorites.includes(c.id):true);
 $('#album-page').innerHTML=`<div class="album-heading"><div><p class="eyebrow">TWELVE FRIENDS · TWELVE UNIQUE CARDS</p><h1>满满的星光收藏册</h1><p>每位朋友只有一张，每张卡都有自己的位置。<br>点开已经收藏的卡片，可以转动欣赏。</p></div><div class="progress-box"><div class="progress-number"><span>已收藏</span><span><b>${state.collected.length}</b> / 12</span></div><div class="track"><i style="width:${state.collected.length/12*100}%"></i></div></div></div><div class="album-toolbar"><div class="filters">${[['all','整套卡片'],['owned','已收藏'],['favorites','我喜欢的']].map(([id,name])=>`<button class="filter ${filter===id?'active':''}" data-filter="${id}" aria-pressed="${filter===id}">${name}</button>`).join('')}</div><span class="album-audit">✧ 12 位角色各一张 · 没有同角色的第二款</span></div><div class="album-grid">${shown.length?shown.map(c=>`<div class="album-slot">${state.collected.includes(c.id)?`<button class="album-card" data-card="${c.id}" aria-label="欣赏${c.name}">${cardSvg(c)}</button>`:`<div class="empty-card" aria-label="编号${c.serial}还未拆出"><span><b>✧</b>等一位新的朋友</span></div>`}<div class="slot-label"><span>${state.collected.includes(c.id)?c.name+(state.favorites.includes(c.id)?' ♡':''):'留给一位朋友'}</span><small>NO.${c.serial}</small></div></div>`).join(''):'<div class="album-empty"><span>♡</span><p>还没有标记喜欢的卡片。<br>点开一张卡片，就可以收藏喜欢。</p></div>'}</div><div class="album-bottom"><p>收藏只保存在当前浏览器。<br>可以保存卡片图片和收藏清单，留下小小的纪念。</p><button class="button" id="export-album" ${state.collected.length?'':'disabled'}>保存收藏清单 ↓</button></div>`;
 document.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=b.dataset.filter;renderAlbum();});document.querySelectorAll('[data-card]').forEach(b=>b.onclick=()=>inspect(b.dataset.card));$('#export-album').onclick=exportAlbum;
}
function inspect(id){
 if(busy||detail||!state.collected.includes(id))return;
 detail=id;const c=byId(id);$('#detail-info').innerHTML=`<p class="eyebrow">NO.${c.serial} / 12</p><h2>${c.name}</h2><p class="english">${c.en}<br>${c.edition}</p><span class="tag">唯一角色卡 · 只此一张</span><blockquote>“${c.quote}”</blockquote><p class="detail-hint">在卡片上左右拖动，可以转动看反光。<br>这张卡片已经收入收藏。</p><div class="detail-buttons"><button class="button" id="favorite-card" aria-pressed="${state.favorites.includes(id)}">${state.favorites.includes(id)?'♥ 已经喜欢':'♡ 我喜欢这张'}</button><button class="button" id="download-card">保存卡片 ↓</button></div>`;
 $('#inspect-stage').append($('#scene-host'));scene.inspectMode=true;scene.showCard(c,true,0);$('#card-dialog').showModal();sound('place');
 $('#favorite-card').onclick=()=>{sync();state.favorites=state.favorites.includes(id)?state.favorites.filter(x=>x!==id):[...state.favorites,id];save();$('#favorite-card').textContent=state.favorites.includes(id)?'♥ 已经喜欢':'♡ 我喜欢这张';$('#favorite-card').setAttribute('aria-pressed',String(state.favorites.includes(id)));};$('#download-card').onclick=()=>download('满满的独一份小马卡-'+c.name+'.svg',cardSvg(c),'image/svg+xml');
}
function closeInspect(){if($('#card-dialog').open)$('#card-dialog').close();}
function download(name,content,type='text/plain'){const url=URL.createObjectURL(new Blob([content],{type:type+';charset=utf-8'}));const a=document.createElement('a');a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000);toast('已保存到下载文件夹。');}
function exportAlbum(){download('满满的星光收藏清单.txt',`满满的星光收藏册\n已收藏 ${state.collected.length} / 12\n每位角色各一张，每包仅拆一次。\n\n`+cards.filter(c=>state.collected.includes(c.id)).map(c=>`NO.${c.serial}　${c.name}　${c.en}${state.favorites.includes(c.id)?'　♡ 喜欢':''}`).join('\n'));}
class FlatScene{
 constructor(host){this.host=host;host.dataset.fallback='true';host.style.cssText='display:flex;align-items:center;justify-content:center;padding-top:35px';this.mode='fallback';}
 async prepare(){}showPack(i){this.host.innerHTML=`<div style="width:200px;height:285px;border-radius:8px;background:linear-gradient(130deg,#fff4e8,${PACKS[i].color},${PACKS[i].dark});box-shadow:12px 20px 30px #70547b55;display:grid;place-items:center;transform:rotate(-7deg);color:#fff0ce;font-size:30px">✦ 小马宝莉</div>`;}
 showCard(c,face){this.current=c;this.host.innerHTML=`<div style="width:200px;box-shadow:10px 17px 28px #70547b55;transform:perspective(700px) rotateY(-10deg)">${face?cardSvg(c):'<div style="height:280px;background:#a085b9;border:7px solid #dfc390;display:grid;place-items:center;color:#ffe9b5;font-size:70px">✦</div>'}</div>`;}
 summary(){this.host.innerHTML='';}async tear(){}async flip(c){this.showCard(c,true);}async takeAway(){}setView(){}
}
async function init(){
 try{
  state=read()||createState(ids);save();
  try{scene=new DeskScene($('#scene-host'),{art,cardSvg,reduced,onTap:()=>{if(detail||busy)return;if(!state.active)startPack();else if(state.active.phase==='cards'){if(state.active.flipped)inspect(state.packs[state.active.pack].cards[state.active.index]);else flip();}},onDragTear:()=>{if(!state.active)startPack();}});await scene.prepare(cards,PACKS);}
  catch(error){console.warn('3D renderer unavailable:',error.message);scene=new FlatScene($('#scene-host'));toast('当前浏览器的3D不可用，已切换兼容画面，开卡仍然可以玩。');}
  $('#loading').hidden=true;renderDesk();
  if(!storageOK)toast('当前浏览器无法保存，请先别关闭页面。');
 }catch(error){$('#loading').innerHTML='<span class="loading-star">✧</span><strong>收藏记录需要保留</strong><small></small>';$('#loading small').textContent=error.message;console.error(error);}
}
document.querySelectorAll('[data-page]').forEach(b=>b.onclick=()=>choosePage(b.dataset.page));
document.querySelectorAll('[data-view]').forEach(b=>b.onclick=()=>{scene?.setView(b.dataset.view);document.querySelectorAll('[data-view]').forEach(x=>x.classList.toggle('active',x===b));});
$('#sound-toggle').onclick=()=>{if(!state)return;sync();state.sound=!state.sound;save();if(state.sound)sound('place');};
$('#info-button').onclick=$('#save-status').onclick=()=>$('#info-dialog').showModal();$('#close-info').onclick=$('#info-ok').onclick=()=>$('#info-dialog').close();$('#close-card').onclick=closeInspect;
$('#card-dialog').addEventListener('close',()=>{detail=null;$('#stage-space').append($('#scene-host'));scene.inspectMode=false;if(page==='album')renderAlbum();else renderDesk();});
$('#card-dialog').addEventListener('click',e=>{if(e.target===$('#card-dialog'))closeInspect();});
window.addEventListener('storage',e=>{if(e.key===KEY&&!busy){sync();if(detail)closeInspect();if(page==='desk')renderDesk();else renderAlbum();}});
window.PONY_AUDIT=Object.freeze({characters:()=>cards.map(c=>({id:c.id,name:c.name})),snapshot:()=>structuredClone(state),renderer:()=>scene instanceof DeskScene?'webgl':'fallback'});
init();
