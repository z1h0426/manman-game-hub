(() => {
  const courses = [
    ['语文','#fce3db','#93412f','<path d="M3 5q5-2 9 1 4-3 9-1v13q-5-2-9 1-4-3-9-1zM12 6v13"/>'],
    ['数学','#daf0e5','#31644f','<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M6 8h12M6 12h12M6 16h12" /><path stroke-width="4" d="M8 8h2m3 4h2m-6 4h2"/>'],
    ['美术','#ffe9ac','#815b17','<path d="M19 4c-4 1-8 6-10 10l3 2c4-3 8-8 7-12zM9 14c-5-1-3 5-6 5 4 3 9 1 9-3"/>'],
    ['音乐','#e9e0fb','#6e498b','<path d="M8 16V6l12-2v10M8 9l12-2"/><ellipse cx="5.5" cy="17.5" rx="3" ry="2.6"/><ellipse cx="17.5" cy="15.5" rx="3" ry="2.6"/>'],
    ['体育','#dcecf8','#386887','<circle cx="12" cy="12" r="9"/><path d="M4 8q9 0 14 10M7 19Q10 9 19 6M3 13q5 1 6 7m6-17q0 6 6 7"/>'],
    ['科学','#f1e8d7','#79552e','<path d="M9 3h6m-5 1v6L5 18q-1 2 2 2h10q3 0 2-2l-5-8V4M8 15h8"/><circle cx="12" cy="17" r=".5"/>']
  ];
  const ord = ['一','二','三','四','五'];
  function shuffle(list, rng) {
    list=list.slice();
    for(let i=list.length-1;i>0;i--){let j=Math.floor(rng()*(i+1));[list[i],list[j]]=[list[j],list[i]];}
    return list;
  }
  function orders(list){return list.length?list.flatMap(v=>orders(list.filter(x=>x!==v)).map(rest=>[v,...rest])):[[]];}
  function fit(row,[kind,a,b]) {
    const x=row.indexOf(a), y=row.indexOf(b);
    if(kind==='slot')return x===b;
    if(kind==='before')return x<y;
    if(kind==='next')return x+1===y;
    return Math.abs(x-y)===(kind==='beside'?1:2);
  }
  function line([kind,a,b]) {
    const A=courses[a][0], B=courses[b][0];
    if(kind==='slot')return A+'是第'+ord[b]+'节。';
    if(kind==='before')return A+'比'+B+'早上课。';
    if(kind==='next')return A+'一上完，下一节就是'+B+'。';
    if(kind==='beside')return A+'和'+B+'挨在一起。';
    return A+'和'+B+'中间隔了一节课。';
  }
  function make(level,rng){
    const n=level+2, answer=shuffle(courses.map((_,i)=>i),rng).slice(0,n), all=orders(answer);
    let rules=[];
    if(level===1){
      let k=Math.floor(rng()*n), rest=answer.filter((_,i)=>i!==k);
      rules=[['slot',answer[k],k],['before',...rest]];
    }else{
      let pool=[];
      answer.forEach((a,i)=>{
        if(level===2)pool.push(['slot',a,i]);
        for(let j=i+1;j<n;j++){
          let b=answer[j];pool.push(['before',a,b]);
          if(j===i+1)pool.push(['beside',a,b],['next',a,b]);
          if(j===i+2)pool.push(['gap',a,b]);
        }
      });
      pool=shuffle(pool,rng);
      const first=pool.find(r=>r[0]===(level===3?'gap':'next')); rules.push(first);
      let possibilities=all.filter(row=>fit(row,first));
      for(let i=1;i<(level===2?3:5)&&possibilities.length>1;i++){
        const candidates=pool.map(r=>[r,possibilities.filter(row=>fit(row,r))]).filter(([r,list])=>list.length<possibilities.length);
        if(!candidates.length)break;
        candidates.sort(([ra,a],[rb,b])=>a.length-b.length || Number(rules.some(r=>r[0]===ra[0]))-Number(rules.some(r=>r[0]===rb[0])));
        const [r,list]=candidates[0];rules.push(r);possibilities=list;
      }
      rules=shuffle(rules,rng);
    }
    let deck=shuffle(answer,rng);
    if(rules.every(r=>fit(deck,r)))deck=[...deck.slice(1),deck[0]];
    if(rules.every(r=>fit(deck,r)))deck=all.find(row=>!rules.every(r=>fit(row,r)));
    return {n,deck,rules,valid:all.filter(row=>rules.every(r=>fit(row,r)))};
  }
  const style=`
  .sc-pins{list-style:none;margin:0;padding:0;display:grid;gap:5px}.sc-pins li{display:flex;align-items:baseline;gap:8px}
  .sc-pins i{font-style:normal;display:inline-grid;place-items:center;flex:none;width:21px;height:21px;border-radius:50%;background:#fae9af;color:#655023;font-size:12px;font-weight:800}
  .sc-board{margin:12px 0;padding:12px;border:1.5px solid #bbd1ba;border-radius:14px;background:repeating-linear-gradient(0deg,transparent,transparent 17px,#a9c9ad25 18px),#f0f5e4}
  .sc-board h3,.sc-deck h3{margin:0 0 7px;font-size:14px;color:#435e4a;letter-spacing:.07em}.sc-slots,.sc-list{display:flex;flex-wrap:wrap;gap:7px}
  .sc-slot{flex:1 1 50px;min-height:64px;border:1.5px dashed #a7bca1;border-radius:9px;padding:5px 2px;background:#fbfcf4;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;cursor:pointer;color:#435e4a;font:inherit}
  .sc-slot.is-next{outline:2px solid #3a7964;outline-offset:0}.sc-slot small{font-size:11px;line-height:1.3}.sc-slot b{font-size:15px;display:flex;align-items:center;gap:3px;white-space:nowrap}
  .sc-sticker{font:inherit;font-weight:800;display:inline-flex;align-items:center;justify-content:center;gap:4px;min-height:43px;padding:5px 10px;border-radius:9px;border:1.5px solid currentColor;box-shadow:0 2px 0 #4d5e4b28;cursor:pointer}
  .sc-sticker:disabled{opacity:.44;cursor:default;box-shadow:none}.sc-icon{width:18px;height:18px;flex:none}.sc-deck{margin:12px 0}.sc-slot:focus-visible,.sc-sticker:focus-visible{outline:3px solid #245450;outline-offset:3px}
  @media(max-width:500px){.sc-board{padding:8px}.sc-slots{gap:4px}.sc-slot{flex-basis:38px}.sc-slot b{display:grid;justify-items:center;font-size:14px}.sc-sticker{padding:4px 7px}.sc-slot .sc-icon{width:15px;height:15px}}
  `;
  function badge(id){
    const [name,,,path]=courses[id];
    return '<svg class="sc-icon" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round">'+path+'</svg>'+name;
  }
  (window.Puzzles ||= {}).schedule=(host,ctx)=>{
    const {n,deck,rules,valid}=make(ctx.level,ctx.rng);
    let row=Array(n).fill(null),target=0,history=[],done=false;
    host.innerHTML='<style>'+style+'</style><p class="puzzle-intro">韩乐凡把课程贴带来了！照着线索，把它们贴回班里的课表。</p><ol class="clues sc-pins">'+rules.map((r,i)=>'<li class="clue" data-rule="'+r.join(':')+'"><i>'+ (i+1)+'</i><span>'+line(r)+'</span></li>').join('')+'</ol><div class="sc-board"><h3>我的课表</h3><div class="sc-slots">'+row.map((_,i)=>'<button type="button" class="sc-slot" data-slot="'+i+'"><small>第'+ord[i]+'节</small><b></b></button>').join('')+'</div></div><div class="sc-deck"><h3>点课程贴，放到绿框里</h3><div class="sc-list">'+deck.map(id=>'<button type="button" class="sc-sticker" data-course="'+id+'" style="background:'+courses[id][1]+';color:'+courses[id][2]+'">'+badge(id)+'</button>').join('')+'</div></div><div class="actions"><button type="button" class="chip" data-act="undo">撤回一步</button><button type="button" class="primary" data-act="check">检查课表</button></div>';
    const slots=[...host.querySelectorAll('[data-slot]')],stickers=[...host.querySelectorAll('[data-course]')],undo=host.querySelector('[data-act="undo"]');
    function paint(){
      slots.forEach((b,i)=>{const id=row[i];b.classList.toggle('is-next',i===target&&id===null);b.style.background=id===null?'':courses[id][1];b.style.color=id===null?'':courses[id][2];
        b.lastElementChild.innerHTML=id===null?'＋':badge(id);b.setAttribute('aria-label','第'+ord[i]+'节，'+(id===null?'空，点选这个位置':courses[id][0]+'，点一下取下'));});
      stickers.forEach(b=>b.disabled=row.includes(Number(b.dataset.course)));undo.disabled=!history.length;
    }
    function remember(){history.push([row.slice(),target]);}
    function hint(){
      const matches=valid.filter(v=>row.every((id,i)=>id===null||id===v[i]));
      if(!matches.length){
        let possible=valid;
        for(let i=0;i<n;i++)if(row[i]!==null){
          possible=possible.filter(v=>v[i]===row[i]);if(!possible.length)return '前面几张贴纸合起来有点冲突。先取下第'+ord[i]+'节的'+courses[row[i]][0]+'，再看看线索。';
        }
      }
      if(row.every(x=>x!==null))return '每节课都贴好了，试试「检查课表」吧。';
      const fixed=row.findIndex((id,i)=>id===null&&matches.every(v=>v[i]===matches[0][i]));
      if(fixed>=0)return '先贴一个确定的位置：第'+ord[fixed]+'节可以放'+courses[matches[0][fixed]][0]+'。再用其他线索推下一节。';
      const i=row.indexOf(null);return '试一种排法：第'+ord[i]+'节可以放'+courses[matches[0][i]][0]+'。';
    }
    function onClick(e){
      const b=e.target.closest('button');if(!b||!host.contains(b)||b.disabled||done)return;
      if(b.hasAttribute('data-slot')){const i=Number(b.dataset.slot);if(row[i]!==null){remember();row[i]=null;}target=i;paint();}
      else if(b.hasAttribute('data-course')){if(target<0)return;remember();row[target]=Number(b.dataset.course);target=row.indexOf(null);paint();if(target>=0)stickers.find(x=>!x.disabled)?.focus({preventScroll:true});else host.querySelector('[data-act="check"]').focus({preventScroll:true});}
      else if(b.dataset.act==='undo'){if(history.length){[row,target]=history.pop();paint();}}
      else if(b.dataset.act==='check'){
        if(row.includes(null))return ctx.feedback('还有'+row.filter(x=>x===null).length+'个空位。选一张课程贴放进去吧。');
        const k=rules.findIndex(r=>!fit(row,r));
        if(k>=0)return ctx.feedback('看看第'+ord[k]+'条线索：'+line(rules[k])+' 点课表上的课程，可以把它取下来换位置。');
        done=true;ctx.win('课表贴好了！'+row.map(id=>courses[id][0]).join(' → ')+'。');
      }
    }
    ctx.setHint(hint);paint();host.addEventListener('click',onClick);return ()=>host.removeEventListener('click',onClick);
  };
})();
