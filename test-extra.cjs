const assert=require('node:assert/strict');
const fs=require('node:fs');
const e=require('./extra-games.js');
const code=fs.readFileSync('./extra-games.js','utf8');
// Exercise every authored target against the actual movement engine.
const fixture=code.match(/function makePuzzle\(s,n\)\{[^\n]+/)[0];
for(const game of ['military','jump']){
 const make=Function('game','holes','idx',fixture+';return makePuzzle')(game,e.holes,e.idx);
 for(let stage=0;stage<4;stage++)for(let n=0;n<4;n++){
  const p=make(stage,n);
  assert.notEqual(p.to,undefined);
  const destinations=game==='military'?e.militaryMoves(p.board,p.from):e.jumpMoves(p.board,p.from).map(m=>m.to);
  assert(destinations.includes(p.to),game+' stage '+stage+' puzzle '+n);
 }
}
const b=e.militaryInitial();
for(const c of [1,2]){
 assert.equal(b.filter(p=>p?.c===c).length,25);
 assert.equal(b.filter(p=>p?.c===c&&p.t===10).length,3);
 b.forEach((p,i)=>{if(!p||p.c!==c)return;assert(!e.camps.has(i));const row=Math.floor(i/5);if(p.t===10)assert(c===2?row<2:row>9);if(p.t===0)assert(e.hq.has(i))});
}
assert.equal(e.combat({t:1},{t:10}),'win');
assert.equal(e.combat({t:9},{t:10}),'lose');
assert.equal(e.combat({t:11},{t:9}),'both');
assert.equal(e.combat({t:4},{t:4}),'both');
let a=Array(60).fill(null);a[25]={c:1,t:1};
assert(e.militaryMoves(a,25).includes(9));a[25].t=7;
assert(!e.militaryMoves(a,25).includes(9));
a=Array(60).fill(null);a[5]={c:1,t:9};a[6]={c:2,t:1};
assert(!e.militaryMoves(a,5).includes(6));
a[1]={c:1,t:9};assert.equal(e.militaryMoves(a,1).length,0);
assert.equal(e.holes.length,121);
a=Array(121).fill(null);const f=e.idx(0,2);a[f]=1;a[e.idx(0,1)]=2;a[e.idx(0,-1)]=1;
const m=e.jumpMoves(a,f).find(m=>m.to===e.idx(0,-2));
assert.equal(m.path.length,3);
assert.equal(e.jumpApply(a,f,m.to).filter(Boolean).length,3);
assert.equal(e.jumpInitial().filter(x=>x===1).length,10);
assert(!e.jumpWon(e.jumpInitial(),1));
console.log('PASS: 32 legal lessons; army placement, combat, safe camps, railway turns; star board, chain hops, no capture.');
