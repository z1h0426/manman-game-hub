(() => {
  const $=s=>document.querySelector(s), ids=['schedule','shop','route'], titles=['贴好课程表','逛文具小铺','送作业本'], desc=['按线索给课程贴排队','给手工角凑一袋零钱','绕过花坛，找到办公室'];
  const days=['手工展筹备日','作品布置日','手工展开幕日'], numbers=['一','二','三','四','五'];
  const plots=['先排三节课、买一件文具，再帮老师跑一趟。三个任务可以任选。','门口挂起了彩旗。今天多排一节课，还要数硬币、帮韩乐凡收作业！','纸窗花贴上了！五节课、优惠券和两位同学的本子，交给小班长来安排。'];
  const skills=['顺序推理','零钱组合','空间规划'];
  const stamps=[['课程小贴手','零钱小管家','校园小信使'],['排课能手','凑钱能手','送本能手'],['课表设计师','文具采购员','校园领航员']];
  const reality=['真正的课表也有顺序。明天放学时，问问同学：哪节课在美术前面？','拿几枚真硬币，把一张彩纸当作价签。和家人轮流当店主，试试换一种付法。','用纸画出教室和办公室，在中间添一个花坛。给同学画一条绕开花坛的路。'];
  const key='manman-class-diary-v1',fresh=()=>({salt:Math.floor(Math.random()*0xffffffff)>>>0,day:1,counts:Array(9).fill(0),extra:Array(5).fill(0),sound:false});
  let st=fresh(),canSave=true,active=null,clean=null,hintFn=null,helperFn=null,hintUses=0,won=false,ac=null,modalType='';
  try {const t=JSON.parse(localStorage.getItem(key));if(t&&Number.isInteger(t.salt)&&Array.isArray(t.counts)&&t.counts.length===9)st={salt:t.salt>>>0,day:Math.min(3,Math.max(1,Number(t.day)||1)),counts:t.counts.map(n=>Number.isSafeInteger(n)&&n>=0?n:0),extra:Array.isArray(t.extra)&&t.extra.length===5?t.extra.map(n=>Number.isSafeInteger(n)&&n>=0?n:0):Array(5).fill(0),sound:t.sound===true};}catch{}
  function store(){try{localStorage.setItem(key,JSON.stringify(st))}catch{canSave=false}}
  const count=()=>st.counts.filter(Boolean).length,mark=(d,i)=>st.counts[(d-1)*3+i],full=d=>ids.every((_,i)=>mark(d,i)),unlock=()=>full(1)?full(2)?3:2:1;
  const extraCount=()=>st.extra.filter(Boolean).length,extraNext=()=>st.extra.findIndex(value=>!value),totalText=()=>count()+extraCount()+'/14';
  const first=d=>ids.findIndex((_,i)=>!mark(d,i)),preferred=d=>{let next=first(d);return next<0?st.counts.slice((d-1)*3,d*3).indexOf(Math.min(...st.counts.slice((d-1)*3,d*3))):next};
  const seed=(d,i)=>{let v=(st.salt ^ Math.imul((d-1)*3+i+1,2654435761) ^ Math.imul(mark(d,i)+1,2246822507))>>>0;return v};
  function random(a){return ()=>{a=(a+0x6d2b79f5)>>>0;let n=Math.imul(a^a>>>15,1|a);n=n+Math.imul(n^n>>>7,61|n)^n;return ((n^n>>>14)>>>0)/4294967296}}
  function soundUi(){$('#sound').setAttribute('aria-pressed',String(st.sound));$('#sound').textContent='♫ 音效'+(st.sound?'开':'关')}
  function notes(list){if(!st.sound)return;try{ac||=new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume().catch(()=>{});list.forEach((hz,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+.10*i;o.type='sine';o.frequency.value=hz;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.08,t+.018);g.gain.exponentialRampToValueAtTime(.0001,t+.23);o.connect(g);g.connect(ac.destination);o.start(t);o.stop(t+.25)})}catch{}}
  function home(d=st.day,focus=null){
    if(clean){clean();clean=null}active=null;hintFn=null;helperFn=null;won=false;$('#puzzle').replaceChildren();$('#help-step').hidden=true;$('#gentle-note').hidden=true;
    st.day=Math.max(1,Math.min(d,unlock()));store();d=st.day;$('#work').hidden=true;$('#home').hidden=false;
    $('#total').textContent=totalText();$('#day-title').textContent='第'+numbers[d-1]+'天 · '+days[d-1];$('#day-story').textContent=plots[d-1];
    $('.days').innerHTML=numbers.slice(0,3).map((n,j)=>'<button data-day="'+(j+1)+'" aria-label="第'+n+'天，'+days[j]+(j+1>unlock()?'，未解锁':'')+'" aria-pressed="'+(j+1===d)+'" aria-disabled="'+(j+1>unlock())+'">第'+n+'天</button>').join('');
    $('#start').innerHTML=(full(d)?'换题再值日':first(d)===0&&!st.counts.slice((d-1)*3,d*3).some(Boolean)?'开始值日':'继续值日')+' <span aria-hidden="true">→</span>';
    $('#list').innerHTML=ids.map((id,i)=>'<button class="card" data-task="'+id+'" aria-label="'+titles[i]+(mark(d,i)?'，已盖章，可换题':'，去完成')+'"><span class="card-art"><span class="num">0'+(i+1)+'</span>'+ClassArt.art(id)+(mark(d,i)?'<span class="checked">✓ 已盖章</span>':'')+'</span><span class="card-txt"><strong>'+titles[i]+'</strong><small>'+desc[i]+'</small><span class="card-arrow" aria-hidden="true">→</span></span></button>').join('');
    $('#foot-note').textContent='本页 '+ids.filter((_,i)=>mark(d,i)).length+' / 3 枚印章';document.title='满满的值日手账 · 校园益智游戏';
    $('#adventure-progress').textContent=extraCount()+' / 5 枚新印章';
    $('#adventure-start').textContent=extraNext()<0?'再逛一次手作展 →':extraCount()?'继续新故事 →':'开始新故事 →';
    $('#adventure-path').innerHTML=Adventure.levels.map((level,index)=>'<button class="adventure-stop '+(st.extra[index]?'completed':'')+'" data-extra="'+index+'" aria-disabled="'+(extraNext()>=0&&index>extraNext())+'"><span class="adventure-number">'+(st.extra[index]?'✓':index+1)+'</span>'+Adventure.icon(level.art)+'<strong>'+level.title+'</strong><small>'+(st.extra[index]?'已收集印章':extraNext()>=0&&index>extraNext()?'完成前一关后开启':level.subtitle)+'</small></button>').join('');
    window.scrollTo(0,0);if(focus)$(focus)?.focus({preventScroll:true});
  }
  function play(d,i){
    if(clean){clean();clean=null}if(d>unlock())return;st.day=d;store();active={d,i};hintFn=null;helperFn=null;hintUses=0;won=false;$('#help-step').hidden=true;$('#gentle-note').hidden=true;
    $('#home').hidden=true;$('#work').hidden=false;$('#work-page').textContent='第'+numbers[d-1]+'天 · '+days[d-1];$('#work-label').textContent='任务 0'+(i+1)+'  /  '+skills[i];$('#work-title').textContent=titles[i];
    $('#work-icon').innerHTML=ClassArt.art(ids[i]);$('#feedback').textContent='';let a=active,v=seed(d,i);
    clean=window.Puzzles[ids[i]]($('#puzzle'),{level:d,seed:v,rng:random(v),feedback:s=>{if(active===a)$('#feedback').textContent=s},setHint:f=>{hintFn=f},win:s=>{if(active===a&&!won)reward(d,i,s)}});
    document.title=titles[i]+' · 满满的值日手账';window.scrollTo(0,0);$('#work-title').focus({preventScroll:true});notes([330]);
  }
  const dialog=$('#dialog');function show(kind,content){modalType=kind;dialog.className=kind;$('#dialog-body').innerHTML=content;dialog.showModal()}
  function dismiss(){modalType='';dialog.close()}
  function playExtra(index){
    if(index<0||index>4||extraNext()>=0&&index>extraNext())return;
    if(clean){clean();clean=null}active={extra:index};hintFn=null;helperFn=null;hintUses=0;won=false;$('#help-step').hidden=true;$('#gentle-note').hidden=false;
    const level=Adventure.levels[index],current=active;
    $('#home').hidden=true;$('#work').hidden=false;$('#feedback').textContent='';
    $('#work-page').textContent='课后创意工坊 · '+(index+1)+' / 5';$('#work-label').textContent='第'+numbers[index]+'关 · '+level.subtitle;$('#work-title').textContent=level.title;$('#work-icon').innerHTML=Adventure.icon(level.art);
    clean=level.run($('#puzzle'),{rng:random((st.salt^Math.imul(index+27,2654435761)^Math.imul(st.extra[index]+1,2246822507))>>>0),feedback:text=>{if(active===current)$('#feedback').textContent=text},setHint:handler=>hintFn=handler,setHelper:handler=>helperFn=handler,win:text=>{if(active===current&&!won)rewardExtra(index,text)}});
    document.title=level.title+' · 满满的创意工坊';window.scrollTo(0,0);$('#work-title').focus({preventScroll:true});notes([330]);
  }
  function rewardExtra(index,text){
    won=true;const already=!!st.extra[index];st.extra[index]++;store();$('#total').textContent=totalText();notes([440,554.4,659.3]);
    const complete=extraNext()<0,level=Adventure.levels[index];
    show('reward','<div class="medal">'+Adventure.icon(level.art)+'</div><div class="eyebrow">'+level.stamp+'</div><h2>'+(complete&&!already?'小小手作展，开幕啦！':already?'又解开一种新排法！':'第'+numbers[index]+'枚新印章，到手！')+'</h2><p id="extra-reason"></p>'+(complete?'<div class="adv-finale">'+Adventure.levels.map(item=>Adventure.icon(item.art)).join('')+'</div>':'')+'<p class="life-tip">'+(complete?'彩旗、书包、点心、窗花和展台都准备好了。满满、韩乐凡和赵若妍的小展览开幕！':index===1?'小书包收好了。接下来换种玩法，给朋友分点心。':'收好了 '+extraCount()+' / 5 枚新印章。可以继续，也可以先休息，进度会记住。')+'</p><div class="actions"><button class="primary" id="extra-next">'+(complete?'看看五枚印章':'去下一关 →')+'</button><button class="chip" id="extra-rest">先休息一下</button></div>');
    $('#extra-reason').textContent=text;
    $('#extra-next').onclick=()=>{dismiss();if(complete){home();album()}else playExtra(extraNext())};
    $('#extra-rest').onclick=()=>{dismiss();home(st.day,'[data-extra="'+index+'"]')};
  }
  function reward(d,i,t){
    won=true;const already=!!mark(d,i);st.counts[(d-1)*3+i]++;store();$('#total').textContent=totalText();notes([440,554.4,659.3]);
    const next=first(d),all=count()===9,last=next<0;
    let headline=already?'这道新题也解开啦！':all?'九枚印章，集齐啦！':last?'这一页，盖满啦！':'盖上「'+stamps[d-1][i]+'」！';
    let line=already?'这枚章已经在手账里，换个题还能练。':all?'满满的三天值日完成了，手工展开幕啦！':last?'明天的值日单已经打开了。':'本页已收集 '+ids.filter((_,j)=>mark(d,j)).length+' / 3 枚印章。';
    show('reward','<div class="medal">'+ClassArt.art(ids[i])+'</div><div class="eyebrow">'+stamps[d-1][i]+' · 第'+numbers[d-1]+'天</div><h2>'+headline+'</h2><p id="reason"></p><p class="life-tip"></p><div class="actions"><button class="primary" id="go-next">'+(!already&&all?'翻开印章册':last&&d<3?'翻到下一天':last?'换题再玩':'去下一个任务')+' →</button><button class="chip" id="reward-home">回手账</button></div>');
    $('#reason').textContent=t;$('.life-tip').textContent=line;
    $('#go-next').onclick=()=>{dismiss();if(all&&!already){home(d);album()}else if(last&&d<3){home(d+1,'#start')}else play(d,next<0?preferred(d):next)};
    $('#reward-home').onclick=()=>{dismiss();home(d,'[data-task="'+ids[i]+'"]')};
  }
  function album(){
    const picked=active?.i??preferred(st.day);
    show('album','<div class="eyebrow">满满的校园收藏</div><h2>我的印章册 · '+totalText()+'</h2><div class="album-row"><strong>新故事 · 课后创意工坊</strong><div class="stamps extra-stamps">'+Adventure.levels.map((level,index)=>'<span class="'+(st.extra[index]?'got':'')+'" aria-label="'+level.stamp+(st.extra[index]?'，已盖章':'，待收集')+'">'+Adventure.icon(level.art)+level.stamp+'</span>').join('')+'</div></div>'+days.map((name,j)=>'<div class="album-row"><strong>第'+numbers[j]+'天 · '+name+'</strong><div class="stamps">'+ids.map((id,i)=>'<span class="'+(mark(j+1,i)?'got':'')+'" aria-label="'+stamps[j][i]+(mark(j+1,i)?'，已盖章':'，待收集')+'">'+ClassArt.art(id)+stamps[j][i]+'</span>').join('')+'</div></div>').join('')+'<p class="life-tip"><b>回到生活里：</b>'+reality[picked]+'</p><button class="primary" id="close-album">合上印章册</button>');
    $('#close-album').onclick=dismiss;
  }
  dialog.addEventListener('cancel',e=>{if(modalType==='reward'){e.preventDefault();const previous=active;dismiss();if(previous.extra!==undefined)home(st.day,'[data-extra="'+previous.extra+'"]');else home(previous.d,'[data-task="'+ids[previous.i]+'"]')}else modalType=''});
  dialog.addEventListener('click',e=>{if(e.target===dialog&&modalType!=='reward'){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dismiss()}});
  $('#book').innerHTML=ClassArt.book;$('#campus').innerHTML=ClassArt.scene;
  $('#start').onclick=()=>play(st.day,preferred(st.day));$('#list').onclick=e=>{let b=e.target.closest('[data-task]');if(b)play(st.day,ids.indexOf(b.dataset.task))};
  $('.days').onclick=e=>{let b=e.target.closest('[data-day]');if(!b)return;let d=+b.dataset.day;if(d>unlock()){show('locked','<div class="eyebrow">下一页的约定</div><h2>先把前一页盖满吧</h2><p>完成第'+numbers[unlock()-1]+'天的三件小事，就能翻到下一天。还差 '+ids.filter((_,i)=>!mark(unlock(),i)).length+' 枚章。</p><button class="primary" id="lock-ok">回去值日</button>');$('#lock-ok').onclick=()=>{dismiss();home(unlock(),'#start')}}else home(d,'.days [data-day="'+d+'"]')};
  $('#hint').onclick=()=>{if(hintFn){$('#feedback').textContent=hintFn();hintUses++;if(helperFn&&hintUses>=2)$('#help-step').hidden=false}};$('#back').onclick=()=>{if(active){if(active.extra!==undefined)home(st.day,'[data-extra="'+active.extra+'"]');else home(active.d,'[data-task="'+ids[active.i]+'"]')}};
  $('#help-step').onclick=()=>{if(helperFn&&!won)helperFn()};
  $('#adventure-start').onclick=()=>playExtra(extraNext()<0?0:extraNext());
  $('#adventure-path').onclick=event=>{const button=event.target.closest('[data-extra]');if(!button)return;if(button.getAttribute('aria-disabled')==='true'){const next=extraNext();show('locked','<div class="eyebrow">我们一关一关来</div><h2>先帮朋友做好眼前这件事</h2><p>完成「'+Adventure.levels[next].title+'」，下一关就会打开。卡住时可以点两次提示，我们一起做一步。</p><button class="primary" id="extra-unlock">去第'+numbers[next]+'关 →</button>');$('#extra-unlock').onclick=()=>{dismiss();playExtra(next)}}else playExtra(+button.dataset.extra)};
  $('#puzzle').addEventListener('click',e=>{if(e.target.closest('button'))$('#feedback').textContent=''},true);
  $('#album').onclick=album;$('#sound').onclick=()=>{st.sound=!st.sound;store();soundUi();if(st.sound)notes([440,554.4])};soundUi();home(st.day);
})();
