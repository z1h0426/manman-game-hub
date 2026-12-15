(() => {
  const drawings = {
    flag: '<path fill="#e6a568" d="M8 10h48L32 55z"/><path d="M4 10h56"/><path fill="#f9edd2" d="m24 25 8-7 8 7-8 7z"/>',
    flower: '<path d="M31 38v18m0-7q-14 2-14-8 10-2 14 8" fill="#91ad83"/><path fill="#e79d82" d="M31 14q-9-12-14-1-12-1-8 10-10 9 2 13-1 13 12 9 9 10 15-2 13 1 11-12 10-8 0-14 0-11-11-9z"/><circle cx="28" cy="27" r="8" fill="#f5d189"/>',
    leaf: '<path fill="#8eae8c" d="M12 45Q6 13 49 10q5 39-28 37z"/><path d="m9 55 29-31m-20 20 1-13m6 6 13-1" fill="none"/>',
    book: '<path fill="#dd977b" d="m13 12 36-5 5 45-37 6z"/><path fill="#fff4d4" d="m17 14 29-3 4 37-29 5z"/><path fill="#92b5a3" d="m18 9 30-4 5 40-30 6z"/><path d="m25 20 17-3m-16 9 13-2" fill="none"/>',
    pencil: '<g transform="rotate(35 32 32)"><path fill="#e6a17b" d="M26 7h12v8H26z"/><path fill="#f1c36f" d="M26 15h12v32l-6 10-6-10z"/><path fill="#ffefd1" d="m26 47 6 10 6-10z"/><path d="M32 17v27"/></g>',
    bottle: '<path fill="#93b8c3" d="M24 10h16v9q8 5 8 12v19q0 7-8 7H23q-7 0-7-7V31q0-7 8-12z"/><path fill="#7696a6" d="M23 7h18v10H23z"/><path fill="#e5f1e0" d="M17 34h30v15H17z"/><path d="m28 39 4 5 4-5" fill="none"/>',
    apple: '<path fill="#dd9373" d="M32 24q-18-12-23 7-4 22 23 27 27-5 23-27-5-19-23-7z"/><path d="m32 25 2-15"/><path fill="#95aa7c" d="M34 17q-2-14 15-11-1 11-15 11z"/><path d="M18 32q-4 5-2 11" stroke="#fce3bb" fill="none"/>',
    tissue: '<path fill="#dba9bb" d="m9 28 39-5 7 28-39 6z"/><path fill="#f8ebde" d="m9 28 11-11 37 6-9 9z"/><path fill="#fff9e9" d="m23 26-2-18 12 3 10-6 1 22z"/><path fill="#e8c9cd" d="m21 41 7-6 7 5 8-4"/>',
    sandwich: '<path fill="#e8bc79" d="m9 49 23-36 25 34z"/><path fill="#ffedbb" d="m13 44 19-27 19 25z"/><path fill="#83a37a" d="m9 49 3-5 42-2 3 5z"/><path fill="#d98f79" d="m9 49 3 6 43-2 2-6z"/>',
    cookie: '<path fill="#e0b276" d="M17 9q12-7 24 0 16 3 16 21 0 15-11 22-15 9-30-1Q2 45 7 27 4 13 17 9z"/><g fill="#967450" stroke="none"><circle cx="22" cy="21" r="3"/><circle cx="41" cy="18" r="3"/><circle cx="31" cy="35" r="4"/><circle cx="16" cy="40" r="3"/><circle cx="45" cy="42" r="3"/></g>',
    berry: '<path fill="#d4898d" d="M12 21q-3 25 20 36 22-13 20-36z"/><path fill="#829d77" d="m13 23 8-12 11 4 11-5 9 13-11-3-9 6-9-6z"/><g stroke="#ffe0ae"><path d="m24 30 1 2m13-2 1 2m-8 8 1 2m-8 0 1 2m13-4 1 2m-7 7 1 2"/></g>',
    bunny: '<path fill="#f5e3c2" d="M16 26Q4 0 15 4q9 4 10 21m9-1Q36-2 47 5q8 9-4 23"/><ellipse cx="31" cy="39" rx="23" ry="20" fill="#f7e7cf"/><path d="M20 36h1m20 0h1m-13 6 3 3 3-3m-3 3v4"/><path d="M13 44h7m24 0h7" stroke="#dda394"/>',
    boat: '<path fill="#d5a072" d="m6 41 51-4-13 17H18z"/><path d="M30 8v31"/><path fill="#95b7bd" d="M27 9 10 34h17z"/><path fill="#e9bc6d" d="M34 17v17h19z"/><path d="M7 58q8-5 15-1t14 0 18-1" fill="none" stroke="#7f9ea2"/>',
    window: '<path fill="#bf7766" d="M9 9h46v46H9z"/><path fill="#faf0d3" d="m32 14 8 12 10 6-12 8-6 10-8-12-10-6 12-8z"/><path fill="#bf7766" d="m32 23 8 9-8 9-8-9z"/>'
  };
  const icon = name => '<svg viewBox="0 0 64 64" aria-hidden="true"><g stroke="#645341" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round">' + drawings[name] + '</g></svg>';
  const labels = {flag:'小彩旗',flower:'小花',leaf:'叶子',book:'课本',pencil:'笔袋',bottle:'水杯',apple:'苹果',tissue:'纸巾',sandwich:'三明治',cookie:'饼干',berry:'草莓',bunny:'纸兔子',boat:'纸帆船'};
  const shuffle = (array, rng) => array.map(value=>({value,sort:rng()})).sort((left,right)=>left.sort-right.sort).map(item=>item.value);
  const controls = '<div class="actions"><button class="chip adv-undo">↶ 撤一步</button><button class="primary adv-check">准备好啦</button></div>';
  function setup(host, intro, content) {
    host.innerHTML='<section class="adv-game"><p class="puzzle-intro">'+intro+'</p>'+content+controls+'</section>';
    return {undo:host.querySelector('.adv-undo'),check:host.querySelector('.adv-check')};
  }
  function flags(host,ctx) {
    const pattern=shuffle(['flag','flower','leaf'],ctx.rng), sequence=Array.from({length:9},(_,index)=>pattern[index%3]), missing=[4,6,8];
    let values=sequence.map((name,index)=>missing.includes(index)?null:name), cursor=missing[0], history=[];
    const buttons=setup(host,'韩乐凡拉好了绳子。彩旗每三张重复一次，帮他补上三张漏掉的小装饰吧。','<div class="adv-bunting">'+values.map((name,index)=>'<button class="adv-flag" data-flag-slot="'+index+'" '+(missing.includes(index)?'':'disabled')+'></button>').join('')+'</div><p class="adv-note">先点空位，再选下面的图案。前面三张就是一组线索。</p><div class="choices adv-choices">'+pattern.map(name=>'<button class="chip" data-motif="'+name+'">'+icon(name)+labels[name]+'</button>').join('')+'</div>');
    const paint=()=>{host.querySelectorAll('[data-flag-slot]').forEach((button,index)=>{button.innerHTML=values[index]?icon(values[index]):'<span>?</span>';button.setAttribute('aria-label','第'+(index+1)+'张，'+(values[index]?labels[values[index]]:'等你补上'));button.setAttribute('aria-pressed',String(cursor===index));});buttons.undo.disabled=!history.length;};
    const change=(index,name)=>{history.push({values:values.slice(),cursor});values[index]=name;cursor=missing.find(position=>!values[position])??index;paint();};
    host.querySelectorAll('[data-flag-slot]').forEach(button=>button.onclick=()=>{cursor=+button.dataset.flagSlot;paint();});
    host.querySelectorAll('[data-motif]').forEach(button=>button.onclick=()=>change(cursor,button.dataset.motif));
    buttons.undo.onclick=()=>{const prior=history.pop();if(prior){values=prior.values;cursor=prior.cursor;paint();}};
    buttons.check.onclick=()=>{const wrong=missing.find(index=>values[index]!==sequence[index]);if(wrong!==undefined){cursor=wrong;paint();ctx.feedback('看看第'+(wrong+1)+'张，它和第'+(wrong%3+1)+'张在各自那组里的位置一样。再比一比图案。');}else ctx.win('三组彩旗接起来了！你找到了图案反复出现的小秘密。');};
    ctx.setHint(()=>{const wrong=missing.find(index=>values[index]!==sequence[index]);return wrong===undefined?'图案都对上了，点「准备好啦」，让彩旗飞起来。':'第'+(wrong+1)+'张，应该和第'+(wrong%3+1)+'张一样。可以把三张当成一个小队来看。';});
    ctx.setHelper(()=>{const wrong=missing.find(index=>values[index]!==sequence[index]);if(wrong!==undefined)change(wrong,sequence[wrong]);ctx.feedback('我们一起补上了一张。剩下的也按每组三张找一找吧。');});paint();
  }
  function backpack(host,ctx) {
    const items=[{id:'book',width:2,height:2},{id:'pencil',width:3,height:1},{id:'bottle',width:1,height:2},{id:'apple',width:1,height:1},{id:'tissue',width:2,height:1}];
    let placed={},selected='book',rotated=false,history=[];
    const sizes=(item,rotation)=>rotation?[item.height,item.width]:[item.width,item.height];
    const cellsFor=(item,position,rotation)=>{const [width,height]=sizes(item,rotation),column=position%4,row=Math.floor(position/4);if(column+width>4||row+height>3)return null;return Array.from({length:height},(_,vertical)=>Array.from({length:width},(_,horizontal)=>(row+vertical)*4+column+horizontal)).flat();};
    const occupied=(layout)=>{const cells=Array(12).fill(null);for(const item of items){const entry=layout[item.id];if(entry)for(const cell of cellsFor(item,entry.position,entry.rotated))cells[cell]=item.id;}return cells;};
    const solve=(layout)=>{const item=items.find(entry=>!layout[entry.id]);if(!item)return layout;const cells=occupied(layout);for(const rotation of [false,true])for(let position=0;position<12;position++){const needed=cellsFor(item,position,rotation);if(!needed||needed.some(cell=>cells[cell]))continue;const solution=solve({...layout,[item.id]:{position,rotated:rotation}});if(solution)return solution;}return null;};
    const buttons=setup(host,'赵若妍要带材料去手工展。五样东西装满书包，不能重叠，也别伸出格子。','<div class="adv-pack-layout"><div class="adv-backpack"><div class="adv-pack-handle"></div><div class="adv-pack-grid">'+Array.from({length:12},(_,index)=>'<button data-pack-cell="'+index+'"></button>').join('')+'</div></div><div><div class="adv-inventory">'+shuffle(items,ctx.rng).map(item=>'<button class="chip" data-pack-item="'+item.id+'">'+icon(item.id)+'<span>'+labels[item.id]+'<small>'+item.width+' × '+item.height+' 格</small></span></button>').join('')+'</div><button class="chip" data-rotate>↻ 转个方向</button><p class="adv-note" id="pack-direction"></p></div></div><p class="adv-note">选物品 → 点它左上角要落下的格子。点已放好的物品，可以取出重摆。</p>');
    const paint=()=>{const cells=occupied(placed);host.querySelectorAll('[data-pack-cell]').forEach((button,index)=>{const itemId=cells[index];button.className='adv-pack-cell '+(itemId?'pack-'+itemId:'');button.innerHTML=itemId&&placed[itemId].position===index?icon(itemId):'';button.setAttribute('aria-label',Math.floor(index/4)+1+'行'+(index%4+1)+'列，'+(itemId?labels[itemId]:'空位'));});host.querySelectorAll('[data-pack-item]').forEach(button=>{button.setAttribute('aria-pressed',String(button.dataset.packItem===selected));button.querySelector('small').textContent=placed[button.dataset.packItem]?'已放好 · 点选取出':items.find(item=>item.id===button.dataset.packItem).width+' × '+items.find(item=>item.id===button.dataset.packItem).height+' 格';});const item=items.find(entry=>entry.id===selected);host.querySelector('#pack-direction').textContent=item?labels[selected]+'：横着占 '+sizes(item,rotated)[0]+' 格，竖着占 '+sizes(item,rotated)[1]+' 格。':'都装好了，检查一下吧。';buttons.undo.disabled=!history.length;};
    const remember=()=>history.push({placed:structuredClone(placed),selected,rotated});
    host.querySelectorAll('[data-pack-item]').forEach(button=>button.onclick=()=>{remember();selected=button.dataset.packItem;rotated=false;delete placed[selected];paint();});
    host.querySelector('[data-rotate]').onclick=()=>{if(selected){rotated=!rotated;paint();}};
    host.querySelectorAll('[data-pack-cell]').forEach(button=>button.onclick=()=>{const position=+button.dataset.packCell,cells=occupied(placed);if(cells[position]){remember();selected=cells[position];rotated=placed[selected].rotated;delete placed[selected];paint();return;}if(!selected)return;const item=items.find(entry=>entry.id===selected),needed=cellsFor(item,position,rotated);if(!needed)return ctx.feedback('这件东西伸出书包了。往里面挪一格，或者转个方向试试。');if(needed.some(cell=>cells[cell]))return ctx.feedback('有一部分压住别的东西啦。找一块连在一起的空位试试。');remember();placed[selected]={position,rotated};selected=items.find(entry=>!placed[entry.id])?.id??null;rotated=false;paint();});
    buttons.undo.onclick=()=>{const prior=history.pop();if(prior){({placed,selected,rotated}=prior);paint();}};
    buttons.check.onclick=()=>Object.keys(placed).length===items.length?ctx.win('拉上拉链，正好装满！你把大小不同的东西安排得整整齐齐。'):ctx.feedback('还有 '+(items.length-Object.keys(placed).length)+' 样东西没放好。先找一块大空位，留给大物品。');
    ctx.setHint(()=>{const solution=solve(placed);if(!solution)return'这几样东西挤住了后面的空位。可以先撤一步，给大的物品留一整块地方。';const item=items.find(entry=>!placed[entry.id]);if(!item)return'书包装好啦，点「准备好啦」出发。';const entry=solution[item.id];return'试试把'+labels[item.id]+'的左上角放在第'+(Math.floor(entry.position/4)+1)+'行、第'+(entry.position%4+1)+'列'+(entry.rotated?'，先转个方向':'')+'。';});
    ctx.setHelper(()=>{const solution=solve(placed);if(!solution){const last=Object.keys(placed).at(-1);remember();delete placed[last];selected=last;rotated=false;paint();ctx.feedback('我们先取出'+labels[last]+'，给它换个更合适的位置。');return;}const item=items.find(entry=>!placed[entry.id]);if(item){remember();placed[item.id]=solution[item.id];selected=items.find(entry=>!placed[entry.id])?.id??null;rotated=false;paint();}ctx.feedback('我们一起摆好了一样。你来安排下一样吧。');});paint();
  }
  function picnic(host,ctx) {
    const foods=['sandwich','cookie','berry'],names=['满满','韩乐凡','赵若妍'],supply=[3,3,6];
    let baskets=names.map(()=>[0,0,0]),selected=0,history=[];
    const remaining=food=>supply[food]-baskets.reduce((sum,basket)=>sum+basket[food],0);
    const buttons=setup(host,'材料送到啦，先和朋友分享点心。每人分到四份，每人一份三明治，还要吃到草莓。','<div class="clues"><span class="clue">每人 4 份</span><span class="clue">每人 1 份三明治</span><span class="clue">每人至少 1 颗草莓</span></div><div class="choices adv-choices adv-foods">'+foods.map((food,index)=>'<button class="chip" data-food="'+index+'">'+icon(food)+'<span>'+labels[food]+'<small></small></span></button>').join('')+'</div><div class="adv-baskets">'+names.map((name,index)=>'<div class="adv-basket"><button class="adv-person" data-person="'+index+'"><span class="adv-face face-'+index+'">'+['满','乐','妍'][index]+'</span><strong>'+name+'</strong><small></small><span>＋ 放一份</span></button><div class="adv-servings">'+foods.map((food,foodIndex)=>'<button data-take="'+index+','+foodIndex+'">'+icon(food)+'<span></span></button>').join('')+'</div></div>').join('')+'</div><p class="adv-note">先选点心，再点朋友的篮子。点篮子里的小点心，就能拿回来。</p>');
    const paint=()=>{host.querySelectorAll('[data-food]').forEach((button,index)=>{button.querySelector('small').textContent='还剩 '+remaining(index)+' 份';button.setAttribute('aria-pressed',String(selected===index));button.disabled=remaining(index)===0;});host.querySelectorAll('[data-person]').forEach((button,index)=>{button.querySelector('small').textContent='篮子里 '+baskets[index].reduce((sum,value)=>sum+value,0)+' / 4 份';});host.querySelectorAll('[data-take]').forEach(button=>{const [person,food]=button.dataset.take.split(',').map(Number);button.querySelector('span').textContent='× '+baskets[person][food]+' －';button.disabled=!baskets[person][food];button.setAttribute('aria-label','从'+names[person]+'的篮子取回一份'+labels[foods[food]]+'，现在有'+baskets[person][food]+'份');});buttons.undo.disabled=!history.length;};
    const alter=(person,food,delta)=>{history.push(baskets.map(basket=>basket.slice()));baskets[person][food]+=delta;paint();};
    host.querySelectorAll('[data-food]').forEach(button=>button.onclick=()=>{selected=+button.dataset.food;paint();});
    host.querySelectorAll('[data-person]').forEach(button=>button.onclick=()=>{if(!remaining(selected))return ctx.feedback('这一种分完了。可以先选别的点心，也可以从篮子里拿回来。');alter(+button.dataset.person,selected,1);if(!remaining(selected))selected=supply.findIndex((_,index)=>remaining(index));paint();});
    host.querySelectorAll('[data-take]').forEach(button=>button.onclick=()=>{const [person,food]=button.dataset.take.split(',').map(Number);alter(person,food,-1);selected=food;paint();});
    const issue=()=>{for(let person=0;person<3;person++){const basket=baskets[person],total=basket.reduce((sum,value)=>sum+value,0);if(total!==4)return names[person]+'现在有'+total+'份，目标是4份。先'+(total<4?'补上':'拿回')+Math.abs(4-total)+'份。';if(basket[0]!==1)return names[person]+'要有且只有一份三明治，看看是不是需要和朋友调换。';if(!basket[2])return'记得给'+names[person]+'至少一颗草莓。';}return null;};
    buttons.undo.onclick=()=>{if(history.length){baskets=history.pop();if(selected<0)selected=0;paint();}};
    buttons.check.onclick=()=>{const problem=issue();if(problem)ctx.feedback(problem);else ctx.win('三只小篮子都刚刚好！每人四份，也照顾到了朋友喜欢的点心。');};
    ctx.setHint(()=>issue()||'大家都分好啦，点「准备好啦」开动。');
    ctx.setHelper(()=>{for(let person=0;person<3;person++)for(let food=0;food<3;food++)if(baskets[person][food]>[1,1,2][food]){alter(person,food,-1);selected=food;ctx.feedback('先拿回多的一份，留给还不够的朋友。');return;}for(let person=0;person<3;person++)for(let food=0;food<3;food++)if(baskets[person][food]<[1,1,2][food]&&remaining(food)>0){alter(person,food,1);selected=supply.findIndex((_,index)=>remaining(index));paint();ctx.feedback('我们给'+names[person]+'补了一份，你来接着分吧。');return;}ctx.feedback('点心分好啦！点「准备好啦」。');});paint();
  }
  function papercut(host,ctx) {
    const left=Array.from({length:10},()=>ctx.rng()>.45);if(!left.some(Boolean))left[0]=true;if(left.every(Boolean))left[0]=false;
    let right=Array(10).fill(false),history=[];
    const buttons=setup(host,'满满要做一张对折的小窗花。纸展开以后，金线两边应该像照镜子一样。','<div class="adv-fold-label"><span>已经剪好的左半边</span><span>你来补齐右半边</span></div><div class="adv-paper">'+Array.from({length:25},(_,index)=>{const column=index%5,row=Math.floor(index/5);return column===2?'<span class="adv-fold" aria-hidden="true"></span>':column<2?'<span class="adv-cut-cell fixed '+(left[row*2+column]?'cutout':'')+'" data-left="'+(row*2+column)+'" aria-label="第'+(row+1)+'行左起第'+(column+1)+'格，'+(left[row*2+column]?'已剪开':'留纸')+'"></span>':'<button class="adv-cut-cell" data-cut="'+(row*2+4-column)+'"></button>';}).join('')+'</div><p class="adv-note">点一下剪开，再点一次留纸。找镜子里的同一个位置，不是照抄左边的顺序。</p>');
    const paint=()=>{host.querySelectorAll('[data-cut]').forEach(button=>{const index=+button.dataset.cut;button.classList.toggle('cutout',right[index]);button.setAttribute('aria-pressed',String(right[index]));button.setAttribute('aria-label','第'+(Math.floor(index/2)+1)+'行右边'+(index%2===0?'最外侧':'靠金线')+'，'+(right[index]?'已剪开，再点留纸':'留纸，点一下剪开'));});buttons.undo.disabled=!history.length;};
    const cut=index=>{history.push(right.slice());right[index]=!right[index];paint();};
    host.querySelectorAll('[data-cut]').forEach(button=>button.onclick=()=>cut(+button.dataset.cut));
    buttons.undo.onclick=()=>{if(history.length){right=history.pop();paint();}};
    const wrong=()=>left.findIndex((value,index)=>value!==right[index]);
    buttons.check.onclick=()=>{const index=wrong();if(index<0)ctx.win('窗花展开了，两边一样美！你学会了沿折痕找对称的位置。');else ctx.feedback('第'+(Math.floor(index/2)+1)+'行还有一对小格子没照好镜子。'+(index%2===0?'最外边对最外边':'靠金线对靠金线')+'，再看一眼。');};
    ctx.setHint(()=>{const index=wrong();return index<0?'两边对称啦，点「准备好啦」展开窗花。':'第'+(Math.floor(index/2)+1)+'行，右边'+(index%2===0?'最外侧':'靠金线')+'的格子应该'+(left[index]?'剪开':'留着纸')+'。试着用手指同时指住它们。';});
    ctx.setHelper(()=>{const index=wrong();if(index>=0)cut(index);ctx.feedback('我们一起找好了一对。继续看看其他几行吧。');});paint();
  }
  function showcase(host,ctx) {
    const crafts=shuffle(['bunny','boat','flower'],ctx.rng),answer=Array.from({length:9},(_,index)=>(Math.floor(index/3)+index%3)%3),fixed=[0,4,8];
    let values=answer.map((value,index)=>fixed.includes(index)?value:null),cursor=1,history=[];
    const valid=(cells,index,value)=>cells.every((other,position)=>position===index||other!==value||Math.floor(position/3)!==Math.floor(index/3)&&position%3!==index%3);
    const solve=cells=>{const index=cells.indexOf(null);if(index<0)return cells;for(let value=0;value<3;value++)if(valid(cells,index,value)){const next=cells.slice();next[index]=value;const result=solve(next);if(result)return result;}return null;};
    const solution=()=>values.some((value,index)=>value!==null&&!valid(values,index,value))?null:solve(values);
    const buttons=setup(host,'手工展开幕啦！满满和朋友把作品摆上九格小展台。每一横排、每一竖列，都要有兔子、帆船和小花各一个。','<div class="clues"><span class="clue">横着看：三种各一个</span><span class="clue">竖着看：三种各一个</span><span class="clue">有图钉的作品不用挪</span></div><div class="adv-showcase">'+values.map((value,index)=>'<button data-display="'+index+'" '+(fixed.includes(index)?'disabled':'')+'></button>').join('')+'</div><div class="choices adv-choices">'+crafts.map((name,index)=>'<button class="chip" data-craft="'+index+'">'+icon(name)+labels[name]+'</button>').join('')+'</div><p class="adv-note">点空格，再选作品。摆错了可以点那一格，直接换一种。</p>');
    const paint=()=>{host.querySelectorAll('[data-display]').forEach((button,index)=>{button.innerHTML=(values[index]===null?'<span>＋</span>':icon(crafts[values[index]]))+(fixed.includes(index)?'<b class="adv-pin">●</b>':'');button.setAttribute('aria-pressed',String(cursor===index));button.setAttribute('aria-label','第'+(Math.floor(index/3)+1)+'排、第'+(index%3+1)+'列，'+(values[index]===null?'空位':labels[crafts[values[index]]])+(fixed.includes(index)?'，已固定':''));});buttons.undo.disabled=!history.length;};
    const place=(index,value)=>{history.push({values:values.slice(),cursor});values[index]=value;cursor=values.findIndex((entry,position)=>entry===null&&!fixed.includes(position));if(cursor<0)cursor=index;paint();};
    host.querySelectorAll('[data-display]').forEach(button=>button.onclick=()=>{cursor=+button.dataset.display;paint();});host.querySelectorAll('[data-craft]').forEach(button=>button.onclick=()=>place(cursor,+button.dataset.craft));
    buttons.undo.onclick=()=>{const prior=history.pop();if(prior){values=prior.values;cursor=prior.cursor;paint();}};
    buttons.check.onclick=()=>{for(let row=0;row<3;row++){const line=values.slice(row*3,row*3+3).filter(value=>value!==null);if(new Set(line).size!==line.length)return ctx.feedback('第'+(row+1)+'横排有重复的作品。看看这一排少了哪一种。');}for(let column=0;column<3;column++){const line=values.filter((value,index)=>index%3===column&&value!==null);if(new Set(line).size!==line.length)return ctx.feedback('第'+(column+1)+'竖列有重复的作品。换一种，让上下也各不相同。');}if(values.includes(null))return ctx.feedback('已经摆好的没有重复！还差'+values.filter(value=>value===null).length+'个空位，慢慢补齐吧。');ctx.win('九格展台布置好了！每排、每列都不重复，朋友的作品都亮相啦。');};
    ctx.setHint(()=>{const solved=solution();if(!solved)return'现在有作品挤在同一排或同一列。先撤一步，再看看空格的横排和竖列分别缺什么。';const index=values.indexOf(null);return index<0?'展台布置好了，点「准备好啦」邀请朋友来参观。':'第'+(Math.floor(index/3)+1)+'排、第'+(index%3+1)+'列可以放'+labels[crafts[solved[index]]]+'。同时检查它的横排和竖列。';});
    ctx.setHelper(()=>{const solved=solution();if(!solved){const wrong=values.findIndex((value,index)=>!fixed.includes(index)&&value!==null&&!valid(values,index,value));if(wrong>=0)place(wrong,null);else if(history.length){const prior=history.pop();values=prior.values;cursor=prior.cursor;paint();}ctx.feedback('先腾出一个冲突的位置，我们重新看这一排和这一列。');return;}const index=values.indexOf(null);if(index>=0)place(index,solved[index]);ctx.feedback('我们一起摆好了一件。你再看看下一格缺哪一种。');});paint();
  }
  window.Adventure={icon,levels:[
    {title:'彩旗找规律',subtitle:'先找一个重复的小队',stamp:'彩旗观察员',art:'flag',run:flags},
    {title:'书包大整理',subtitle:'给大东西留一整块空位',stamp:'收纳小达人',art:'book',run:backpack},
    {title:'点心分一分',subtitle:'让三只篮子都刚刚好',stamp:'分享小管家',art:'berry',run:picnic},
    {title:'窗花照镜子',subtitle:'沿着折痕找对称',stamp:'窗花设计师',art:'window',run:papercut},
    {title:'小展台排一排',subtitle:'横竖都要各不相同',stamp:'手作策展人',art:'bunny',run:showcase}
  ]};
})();
