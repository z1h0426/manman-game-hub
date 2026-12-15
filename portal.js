(() => {
  const library=window.ManmanLibrary,findGame=id=>library.find(game=>game.id===id),query=selector=>document.querySelector(selector);
  const frame=query('#game-frame'),storageKey='manman-game-hub-v1';
  let currentId=null,lastId='diary',filter='all';
  try{const saved=JSON.parse(localStorage.getItem(storageKey));if(findGame(saved?.lastId))lastId=saved.lastId;}catch{}
  const pictures={
    book:'<path fill="#92b3a1" d="m15 18 55-8 7 58-55 9z"/><path fill="#fff0cf" d="m23 18 48-6 5 49-48 9z"/><path d="m26 26 32-5m-30 14 24-4m-21 21 8 5 15-17" fill="none"/>',
    rabbit:'<path fill="#ffeacb" d="M25 40Q8-1 24 7q11 5 12 32m14-1Q52-1 68 8q10 12-8 35"/><ellipse fill="#fff3db" cx="44" cy="56" rx="30" ry="26"/><path d="M30 54h1m26 0h1m-17 8 4 4 4-4m-4 4v7" fill="none"/><path stroke="#dcaa9a" d="m19 64 9 1m32 0 9-1"/>',
    flower:'<path d="M44 51v32m0-12Q22 76 19 56q14-2 25 15" fill="#8da681"/><path fill="#e7ad90" d="M44 21q-5-22-20-10-19-8-19 10-15 11 1 23-1 20 20 16 14 16 26-1 21 0 18-20 12-16-5-24-2-18-21-10z"/><circle fill="#f4d793" cx="34" cy="33" r="12"/>',
    pony:'<path fill="#d4c4e2" d="M29 46 22 73l9 4 9-18 14 2 3 16h11l1-29q9-8 1-19L48 15l-7 15z"/><path fill="#bba1cb" d="M46 15q-19-2-17 20L16 46l13 7 14-24 10 4 8-9z"/><path fill="#f4dca4" d="m49 15 1-10 8 15z"/><path d="m65 39 1 1" stroke="#654f73" stroke-width="4"/><path fill="#ab8cbc" d="M27 49Q6 47 7 70l10-3q-2-8 10-8z"/><path fill="#e3b35f" d="m54 46 2 4 5 1-4 3 1 5-4-3-4 2 1-5-3-3 4-1z"/>',
    star:'<path fill="#a8bdcb" d="M15 14h51v62H15z"/><path fill="#f4ead6" d="M24 9h51v62H24z"/><path fill="#e3b770" d="m48 22 5 10 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2z"/><path d="M33 62h33" fill="none"/>'
  };
  const picture=game=>'<svg viewBox="0 0 88 88" aria-hidden="true"><g stroke="#615641" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round">'+pictures[game.icon]+'</g></svg>';
  function shelf(){query('#game-shelf').innerHTML=library.filter(game=>filter==='all'||game.category===filter).map(game=>'<article class="game-card '+game.tone+'"><div class="card-picture"><span class="game-badge">'+game.badge+'</span>'+picture(game)+'</div><div class="card-info"><span class="card-tag">'+game.tag+'</span><h3>'+game.title+'</h3><p>'+game.description+'</p><div class="card-bottom"><small>'+game.detail+'</small><button data-game="'+game.id+'" aria-label="开始玩'+game.title+'">进来玩 →</button></div></div></article>').join('');}
  function continueLabel(){query('#continue-game').textContent=lastId==='diary'?'去玩最新的五关 →':'继续玩「'+findGame(lastId).title+'」→';query('#continue-note').textContent=lastId==='diary'?'新故事已放进「值日手账」':'上次的小世界还在这里等你';}
  function showGame(game){
    if(game?.id===currentId)return;
    currentId=game?.id??null;document.body.classList.toggle('playing',!!game);query('#lobby').hidden=!!game;query('#player').hidden=!game;query('.player-controls').hidden=!game;query('.hub-home-note').hidden=!!game;
    if(!game){frame.src='about:blank';frame.title='满满的游戏';document.body.classList.remove('expanded');query('#expand').setAttribute('aria-pressed','false');query('#expand').textContent='⛶ 铺满';document.title='满满游戏屋 · 一个入口，慢慢探索';continueLabel();window.scrollTo(0,0);return;}
    lastId=game.id;try{localStorage.setItem(storageKey,JSON.stringify({lastId}));}catch{}
    query('#game-switch').value=game.id;frame.title=game.title;query('#frame-loading').hidden=false;frame.src=game.path;document.title=game.title+' · 满满游戏屋';
  }
  function route(){const params=new URLSearchParams(location.hash.slice(1));showGame(findGame(params.get('play')));}
  function navigate(game){const hash=game?'#play='+encodeURIComponent(game.id):'#home';if(location.hash===hash)route();else location.hash=hash;}
  query('#hub-scene').innerHTML=ClassArt.scene;query('#game-count').textContent=library.length+' 个小世界';query('#game-switch').innerHTML=library.map(game=>'<option value="'+game.id+'">'+game.title+'</option>').join('');
  query('#game-shelf').onclick=event=>{const button=event.target.closest('[data-game]');if(button)navigate(findGame(button.dataset.game));};
  query('.filters').onclick=event=>{const button=event.target.closest('[data-filter]');if(!button)return;filter=button.dataset.filter;queryAllFilters().forEach(item=>item.setAttribute('aria-pressed',String(item===button)));shelf();};
  function queryAllFilters(){return [...document.querySelectorAll('[data-filter]')];}
  query('#continue-game').onclick=()=>navigate(findGame(lastId));query('#hub-back').onclick=()=>navigate(null);query('#game-switch').onchange=event=>navigate(findGame(event.target.value));
  query('#expand').onclick=()=>{const expanded=document.body.classList.toggle('expanded');query('#expand').setAttribute('aria-pressed',String(expanded));query('#expand').textContent=expanded?'⛶ 还原':'⛶ 铺满';};
  frame.onload=()=>{query('#frame-loading').hidden=true;};window.addEventListener('hashchange',route);shelf();continueLabel();route();
})();
