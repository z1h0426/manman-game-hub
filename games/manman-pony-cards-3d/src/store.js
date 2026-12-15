export const KEY = 'manman-pony-3d-unique-v1';
export const SIZE = 3;
export const PACKS = [
  { id:'friendship', name:'友谊星光', en:'FRIENDSHIP', color:'#b99bd7', dark:'#7e58aa', icon:'✦' },
  { id:'rainbow', name:'彩虹来信', en:'RAINBOW LETTER', color:'#8ccbd2', dark:'#3d939f', icon:'☁' },
  { id:'moonlight', name:'月光秘语', en:'MOONLIGHT', color:'#8f9acd', dark:'#4e609e', icon:'☾' },
  { id:'garden', name:'花园心愿', en:'GARDEN WISH', color:'#dfa8bd', dark:'#b26c89', icon:'❀' }
];

export function shuffled(ids, random = secureRandom) {
  const copy = [...ids];
  for(let i=copy.length-1;i>0;i--) { const j=Math.floor(random()*(i+1)); [copy[i],copy[j]]=[copy[j],copy[i]]; }
  return copy;
}
function secureRandom() { const values=new Uint32Array(1); crypto.getRandomValues(values); return values[0]/4294967296; }
export function createState(ids, random) {
  if(ids.length!==12 || new Set(ids).size!==12) throw Error('必须是12位不同角色');
  const deck=shuffled(ids, random);
  return {version:1, packs:PACKS.map((p,i)=>({id:p.id,cards:deck.slice(i*SIZE,(i+1)*SIZE),opened:false,finished:false})),selected:0,active:null,collected:[],favorites:[],sound:true};
}
export function validate(s, ids) {
  if(!s || s.version!==1 || !Array.isArray(s.packs) || s.packs.length!==4) return false;
  const all=s.packs.flatMap(p=>p.cards||[]);
  if(all.length!==12 || new Set(all).size!==12 || all.some(id=>!ids.includes(id))) return false;
  if(!s.packs.every((p,i)=>p.id===PACKS[i].id && p.cards.length===3 && typeof p.opened==='boolean' && typeof p.finished==='boolean' && (!p.finished||p.opened))) return false;
  if(!Array.isArray(s.collected) || new Set(s.collected).size!==s.collected.length || s.collected.some(id=>!ids.includes(id))) return false;
  if(!Array.isArray(s.favorites) || new Set(s.favorites).size!==s.favorites.length || s.favorites.some(id=>!s.collected.includes(id))) return false;
  if(!Number.isInteger(s.selected) || s.selected<0 || s.selected>3 || typeof s.sound!=='boolean') return false;
  for(const p of s.packs) {
    if(!p.opened && p.cards.some(id=>s.collected.includes(id))) return false;
    if(p.finished && !p.cards.every(id=>s.collected.includes(id))) return false;
  }
  if(s.active) {
    const a=s.active;
    if(!Number.isInteger(a.pack)||a.pack<0||a.pack>3||!s.packs[a.pack].opened||s.packs[a.pack].finished) return false;
    if(!Number.isInteger(a.index)||a.index<0||a.index>=SIZE||!['cards','summary'].includes(a.phase)||typeof a.flipped!=='boolean') return false;
    if(a.flipped!==s.collected.includes(s.packs[a.pack].cards[a.index])) return false;
    if(a.phase==='summary' && !s.packs[a.pack].cards.every(id=>s.collected.includes(id))) return false;
  }
  return true;
}
export function openPack(state, i) {
  if(state.active || !Number.isInteger(i) || !state.packs[i] || state.packs[i].opened) return false;
  state.selected=i; state.packs[i].opened=true; state.active={pack:i,index:0,flipped:false,phase:'cards'}; return true;
}
export function reveal(state) {
  const a=state.active;
  if(!a||a.phase!=='cards'||a.flipped) return null;
  const id=state.packs[a.pack].cards[a.index];
  // Identity is the character itself. An edition or a finish cannot bypass this guard.
  if(state.collected.includes(id)) throw Error('角色重复，停止发卡');
  a.flipped=true; state.collected.push(id); return id;
}
export function next(state) {
  const a=state.active;
  if(!a||a.phase!=='cards'||!a.flipped) return false;
  if(a.index===SIZE-1) a.phase='summary'; else {a.index++;a.flipped=false;}
  return true;
}
export function archive(state) {
  if(!state.active || state.active.phase!=='summary') return false;
  state.packs[state.active.pack].finished=true; state.active=null;
  const next=state.packs.findIndex(p=>!p.opened); if(next>=0) state.selected=next;
  return true;
}
