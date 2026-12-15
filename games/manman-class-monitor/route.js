(() => {
  const bag = window.Puzzles ||= {};
  const directions = [[0, -1, "上"], [1, 0, "右"], [0, 1, "下"], [-1, 0, "左"]];
  function around(m, i) {
    const x = i % m.n, y = Math.floor(i / m.n);
    return directions.flatMap(([dx,dy]) => {
      const a=x+dx,b=y+dy,j=b*m.n+a;
      return a>=0 && a<m.n && b>=0 && b<m.n && !m.walls.includes(j) ? [j] : [];
    });
  }
  function mark(m, i) { const k=m.stops.indexOf(i); return k<0 ? 0 : 1<<k; }
  function plan(m, i=m.start, mask=0) {
    const goalMask=(1<<m.stops.length)-1, q=[[i,mask,[]]], seen=new Set([i+":"+mask]);
    for (let p=0;p<q.length;p++) {
      const [pos,bits,trail]=q[p];
      if(pos===m.goal && bits===goalMask) return trail;
      for (const j of around(m,pos)) {
        const b=bits|mark(m,j), key=j+":"+b;
        if (!seen.has(key)) { seen.add(key); q.push([j,b,trail.concat(j)]); }
      }
    }
    return null;
  }
  function board(level,rng) {
    const n=level===3?5:4, slots=Array.from({length:n*n},(_,i)=>i);
    for(let t=0;t<90;t++) {
      const ids=slots.slice();
      for(let i=ids.length-1;i>0;i--) {const j=Math.floor(rng()*(i+1)); [ids[i],ids[j]]=[ids[j],ids[i]];}
      const m={n,start:ids.pop(),goal:ids.pop(),stops:ids.splice(0,level-1),walls:ids.slice(0,[0,3,3,5][level])};
      const short=plan(m), direct=plan({...m,stops:[]});
      if(short && direct && direct.length>=3 && short.length>=[0,4,6,8][level] && (level===1 || short.length>=direct.length+2)) return m;
    }
    return n===5 ? {n,start:20,goal:4,stops:[0,24],walls:[7,11,13,17,18]} :
      {n,start:12,goal:3,stops:level===2?[0]:[],walls:[5,7,10]};
  }
  const art={
    start:'<path fill="#e5a361" d="M6 31V14L20 6l14 8v17z"/><path fill="#b35b49" d="M2 15 20 3l18 12-2 3L20 8 4 18z"/><path fill="#fff2c9" d="M10 18h5v6h-5zm15 0h5v6h-5z"/><path fill="#587d7e" d="M17 22h6v9h-6z"/>',
    goal:'<path fill="#ebd2a0" d="M4 15h32v18H4z"/><path fill="#618b82" d="M2 16 8 9h24l6 7z"/><path fill="#d48b65" d="M14 12V7l6-5 6 5v5z"/><circle cx="20" cy="8" r="2.4" fill="#fff7d6"/><path fill="#638481" d="M8 20h5v5H8zm20 0h5v5h-5zm-11 2h7v11h-7z"/>',
    stop0:'<path fill="#f6bb6a" d="M8 7l23-2 3 26-23 4z"/><path fill="#fff5d5" d="m11 10 2 22 19-3-2-21z"/><path fill="#e59052" d="m12 8 19-2 2 22-20 3z"/><path d="m17 14 11-1m-11 4 8-1" stroke="#fff0cd" stroke-width="2"/>',
    stop1:'<path fill="#9f93ce" d="M6 8l24-2 4 25-24 4z"/><path fill="#faf2df" d="m10 12 2 20 20-3-3-18z"/><path fill="#8b83b9" d="m10 8 20-2 3 21-20 4z"/><path fill="#fff6d8" d="m21 11 1.4 3.3 3.5.4-2.5 2.4.7 3.5-3.1-1.7-3.2 1.7.7-3.5-2.5-2.4 3.4-.4z"/>',
    wall:'<ellipse cx="20" cy="29" rx="15" ry="5" fill="#87ac79"/><path d="M14 29V17m11 12V14m-11 9-5-3m16 3 4-4" fill="none" stroke="#527d63" stroke-width="2.2"/><path fill="#efac85" d="M13 11q3-3 4 1 5-1 3 4 3 3-2 4-1 5-5 2-4 3-5-1-5 0-3-4-2-4 2-4 1-4 6-2z"/><circle cx="13" cy="16" r="2.3" fill="#fff0a6"/><circle cx="25" cy="12" r="4.4" fill="#fff1a6"/>',
    player:'<path fill="#e6ae3e" d="M9 15q0-10 11-10t11 10v13q0 4-4 4H13q-4 0-4-4z"/><path d="M17 7V5q3-4 7 0v2" fill="none" stroke="#a26c39" stroke-width="2"/><path d="M10 18q8 4 20 0v9q0 3-4 3H14q-4 0-4-3z" fill="#d18643"/><path d="M15 23h11" stroke="#ffe19a" stroke-width="2"/><circle cx="24" cy="11" r="2" fill="#fbefb1"/>'
  };
  const pic=k=>'<svg aria-hidden="true" viewBox="0 0 40 38">'+art[k]+'</svg>';
  const names=["韩乐凡","赵若妍"];
  const style=`
  .rt {--rt-ink:#385853}.rt .rt-head,.rt .rt-stage {display:flex;align-items:center;gap:8px;flex-wrap:wrap}
  .rt .rt-head {margin:8px 0;justify-content:space-between}.rt .rt-meter,.rt .rt-object {font-weight:750;font-size:.86rem;padding:5px 9px;border-radius:9px;background:#efe8d4;color:#546453}
  .rt .rt-object {background:#f6e5ce}.rt .rt-object.got{background:#d9eddd;color:#226449}
  .rt .rt-map {width:min(100%,395px);margin:12px auto;border:7px solid #cab58e;border-radius:15px;background:#d7ccb0;box-shadow:inset 0 2px 5px #9b81604a,0 3px 0 #928469;box-sizing:border-box}
  .rt .rt-grid {position:relative;display:grid;grid-template-columns:repeat(var(--n),1fr);grid-auto-rows:1fr;aspect-ratio:1;isolation:isolate;overflow:hidden;border-radius:7px}
  .rt .rt-cell {position:relative;display:grid;align-content:center;justify-items:center;gap:0;min-width:0;min-height:0;padding:0;color:var(--rt-ink);border:2px solid #d5cbb4;border-radius:6px;background-color:#f4ecd8;cursor:pointer;box-shadow:none;transform:none;font:inherit;touch-action:manipulation}
  .rt .rt-cell:nth-of-type(even) {background-color:#f0e8d3}.rt .rt-cell.rt-wall {background:#dce5bd}.rt .rt-cell.rt-near {border-color:#679a89;border-style:dashed}
  .rt .rt-cell.rt-here {background:#fbe8a6;border-color:#ac7a38}.rt .rt-cell:focus-visible{outline:3px solid #295e8e;outline-offset:-4px}
  .rt .rt-cell svg,.rt .rt-cell span{position:relative;z-index:2}.rt .rt-cell svg{width:min(64%,44px);height:auto;filter:drop-shadow(0 2px 0 #74694f26)}
  .rt .rt-cell span{background:#fff8e5;border-radius:6px;padding:1px 3px;font-size:clamp(10px,2.6vw,13px);font-weight:800;line-height:1.18;white-space:nowrap}
  .rt .rt-cell.rt-road:empty::before{content:"";width:5px;height:5px;border-radius:50%;background:#c8bda8}
  .rt .rt-trace {position:absolute;inset:0;height:100%;width:100%;pointer-events:none;z-index:1}.rt .rt-trace polyline {stroke:#ba8657;stroke-width:3.5;stroke-linecap:round;stroke-linejoin:round;fill:none;opacity:.82}
  .rt .rt-note {text-align:center;color:#52675c;font-size:.88rem;margin:6px 0 11px}.rt .actions {justify-content:center}
  `;
  bag.route=function(host,ctx) {
    const level=ctx.level,m=board(level,ctx.rng),best=plan(m).length, cap=level===1?Infinity:best+(level===2?2:0);
    const path=[m.start], all=(1<<m.stops.length)-1;
    let done=false;
    host.innerHTML='<style>'+style+'</style><section class="rt" aria-label="校园送作业地图"><p class="puzzle-intro">'+
      (level===1?'上课铃快响了！把教室里的作业本送到办公室。':level===2?'韩乐凡的作业还没收。先去拿他的本子，再一起送到办公室。':'韩乐凡和赵若妍各有一本作业。先找谁都可以，想一条最省步数的路！')+
      '</p><div class="rt-head"><div class="rt-stage"></div><span class="rt-meter" aria-live="polite"></span></div><div class="rt-map"><div class="rt-grid" role="group" aria-label="校园地图，可用方向键移动" style="--n:'+m.n+'"></div></div><p class="rt-note">点身边带虚线的格子，一步走一格。花坛不能踩。</p><div class="actions"><button type="button" class="chip rt-undo">↶ 撤一步</button></div></section>';
    const grid=host.querySelector(".rt-grid"),meter=host.querySelector(".rt-meter"),stage=host.querySelector(".rt-stage"),undo=host.querySelector(".rt-undo");
    function type(i) {
      if (i===m.start) return ["start","教室"]; if(i===m.goal) return ["goal","办公室"];
      if(m.walls.includes(i)) return ["wall","花坛"]; const k=m.stops.indexOf(i);
      return k<0 ? ["road","小路"] : ["stop"+k,names[k]];
    }
    const cells=Array.from({length:m.n*m.n},(_,i)=>{
      const b=document.createElement("button"); b.type="button"; b.dataset.pos=i; grid.appendChild(b);
      b.onclick=()=>move(i); return b;
    });
    grid.insertAdjacentHTML("beforeend",'<svg class="rt-trace" aria-hidden="true" viewBox="0 0 '+(m.n*10)+' '+(m.n*10)+'"><polyline/></svg>');
    const trace=grid.querySelector("polyline");
    function bits(){return path.reduce((b,i)=>b|mark(m,i),0)}
    function draw(){
      const last=path[path.length-1],b=bits(),adj=around(m,last);
      cells.forEach((el,i)=>{
        const [k,name]=type(i), here=i===last, visited=!!(b&mark(m,i));
        el.className="rt-cell rt-"+k+(here?" rt-here":"")+(adj.includes(i) && !done?" rt-near":"");
        el.setAttribute("aria-label",(Math.floor(i/m.n)+1)+"行"+(i%m.n+1)+"列，"+name+(visited?"，已取本":"")+(here?"，满满在这里":""));
        el.innerHTML=(here?pic("player"):k==="road"?"":pic(k))+(here||k!=="road"&&k!=="wall"?"<span>"+(here?"满满":name+(visited?" ✓":""))+"</span>":"");
      });
      stage.innerHTML=m.stops.length ? m.stops.map((_,i)=>'<span class="rt-object '+((b>>i)&1?"got":"")+'">'+(((b>>i)&1)?"✓ ":"○ ")+names[i]+'的本子</span>').join("") : '<span class="rt-object">终点：办公室</span>';
      meter.textContent="已走 "+(path.length-1)+" 步"+(Number.isFinite(cap)?" ／ 最多 "+cap+" 步":""); undo.disabled=path.length<2 || done;
      trace.setAttribute("points",path.map(i=>((i%m.n)*10+5)+","+(Math.floor(i/m.n)*10+5)).join(" "));
    }
    function move(i){
      if(done)return;
      const last=path[path.length-1];
      if(i===last){ctx.feedback("黄色书包就是满满。点旁边带虚线的小路继续走。");return;}
      if(m.walls.includes(i)){ctx.feedback("这里种着花，试试绕着花坛走。");return;}
      if(!around(m,last).includes(i)){ctx.feedback("一步只能上下左右走一格。先点紧挨着书包的格子。");return;}
      if(path.length-1>=cap){ctx.feedback("步数刚好用完了。点「撤一步」，看看哪里可以少绕一圈。");return;}
      const before=bits(); path.push(i); const b=bits(); done=i===m.goal && b===all; draw();
      if(done){ctx.win("满满走了 "+(path.length-1)+" 步，把"+(m.stops.length?"大家的":"班里的")+"作业送到了办公室！");return;}
      if(path.length-1===cap){ctx.feedback("步数用完了，作业还没送齐。点「撤一步」，找一段更短的路。");return;}
      if(before!==b)ctx.feedback("拿到"+names[m.stops.indexOf(i)]+"的本子啦！"+(b===all?"现在去办公室。":"再去找另一位同学。"));
      else if(i===m.goal)ctx.feedback("办公室到了，但还少一本作业。先去找没有打勾的同学。".replace("还少一本",all===3&&b===0?"还少两本":"还少一本"));
      else ctx.feedback("");
    }
    undo.onclick=()=>{if(done||path.length<2)return;path.pop();draw();ctx.feedback("退回了一格。换个方向试试看。");};
    grid.onkeydown=e=>{
      const d={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[e.key]; if(d===undefined||done)return;
      e.preventDefault();const last=path[path.length-1],x=last%m.n+directions[d][0],y=Math.floor(last/m.n)+directions[d][1];
      if(x<0||x>=m.n||y<0||y>=m.n){ctx.feedback("这里是校园边界，试试另一个方向。");return;}
      move(y*m.n+x);if(!done)cells[path[path.length-1]].focus({preventScroll:true});
    };
    ctx.setHint(()=>{
      const pos=path[path.length-1],p=plan(m,pos,bits());
      if(!p?.length) return "看看办公室，确认作业都送到了。";
      if(path.length-1+p.length>cap) return "照这条路走，剩下的步数不够。点「撤一步」，退到上一个岔路。";
      const delta=p[0]-pos, dir=delta===1?"右":delta===-1?"左":delta>0?"下":"上";
      return "下一步可以往"+dir+"走一格。"+(m.stops.length&&bits()!==all?"先惦记着还没收的本子。":"想一想：再往哪里走能靠近办公室？");
    });
    draw();
  };
})();
