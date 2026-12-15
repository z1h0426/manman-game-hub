import test from 'node:test';
import assert from 'node:assert/strict';
import {createState,validate,openPack,reveal,next,archive} from '../src/store.js';

const ids=['twilight','rainbow','pinkie','fluttershy','applejack','rarity','celestia','luna','cadance','starlight','trixie','spike'];
test('Every shuffle deals each character once across all four packs',()=>{
 for(let seed=1;seed<=100;seed++){
  let n=seed;const random=()=>((n=n*16807%2147483647)/2147483647);
  const s=createState(ids,random),deck=s.packs.flatMap(p=>p.cards);
  assert.equal(deck.length,12);assert.equal(new Set(deck).size,12);assert.deepEqual([...deck].sort(),[...ids].sort());assert.ok(validate(s,ids));
 }
});
test('Complete opening remains unique through repeated actions and save round trips',()=>{
 let s=createState(ids,()=>.25);
 for(const pack of [2,0,3,1]){
  assert.ok(openPack(s,pack));assert.equal(openPack(s,pack),false);assert.equal(openPack(s,(pack+1)%4),false);
  for(let j=0;j<3;j++){
   const id=reveal(s);assert.ok(ids.includes(id));assert.equal(reveal(s),null);assert.ok(validate(s,ids));
   s=JSON.parse(JSON.stringify(s));assert.equal(reveal(s),null);assert.ok(next(s));assert.equal(next(s),false);assert.ok(validate(s,ids));
  }
  assert.ok(archive(s));assert.equal(archive(s),false);assert.equal(openPack(s,pack),false);assert.ok(validate(s,ids));
 }
 assert.equal(s.collected.length,12);assert.equal(new Set(s.collected).size,12);assert.ok(s.packs.every(p=>p.opened&&p.finished));
});
test('A duplicate identity or a contradictory save is rejected',()=>{
 assert.throws(()=>createState([...ids.slice(0,11),ids[0]]));
 const s=createState(ids);s.packs[1].cards[0]=s.packs[0].cards[0];assert.equal(validate(s,ids),false);
 const good=createState(ids);good.collected.push(ids[0]);assert.equal(validate(good,ids),false);
 const broken=createState(ids);openPack(broken,0);broken.active.index=20;assert.equal(validate(broken,ids),false);
});
