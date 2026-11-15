const assert=require('node:assert/strict'),E=require('./extra-games.js'),S=E.strategies;
let b=Array(60).fill(null);b[58]={c:1,t:0};b[1]={c:2,t:0};b[52]={c:1,t:9};b[57]={c:2,t:4};
E.militaryInitial().forEach((p,i)=>{if(p?.t===9)assert(!E.hq.has(i),'commander must not start frozen in headquarters')});
for(const level of ['medium','hard']){const m=S.choose('military',b,1,level);assert.equal(m.t,57,'save flag before advancing');assert.match(m.reason,/军旗/)}
b=Array(60).fill(null);b[58]={c:1,t:0};b[1]={c:2,t:0};b[35]={c:1,t:7};b[30]={c:2,t:2};b[25]={c:2,t:9};
const avoid=S.choose('military',b,1,'hard');assert(!(avoid.f===35&&avoid.t===30),'do not trade a strong piece for bait and get recaptured');
b=E.jumpInitial();const old=JSON.stringify(b),results=['easy','medium','hard'].map(l=>S.choose('jump',b,2,l));
assert.equal(JSON.stringify(b),old,'search must not mutate game board');
assert.deepEqual(results.map(m=>m.depth),[1,2,3]);
assert(results[2].nodes>results[1].nodes&&results[1].nodes>results[0].nodes);
for(const m of results){assert(E.jumpMoves(b,m.f).some(x=>x.to===m.t));assert(m.reason.length>10)}
const target=E.idx(1,-5);b=Array(121).fill(null);
E.holes.forEach((p,i)=>{if(p.r<-4&&i!==target)b[i]=1});b[E.idx(0,-4)]=1;b[E.idx(0,0)]=2;
for(const l of ['easy','medium','hard']){const m=S.choose('jump',b,1,l);assert.equal(m.t,target);assert(E.jumpWon(E.jumpApply(b,m.f,m.t),1))}
const a=E.jumpInitial(),features=S.jumpFeatures(a,1);assert.equal(features.home,10);assert(features.worst>0);
const f=E.idx(-1,5),to=E.idx(0,4),after=E.jumpApply(a,f,to);
assert(S.jumpFeatures(after,1).home<features.home,'advancing rear team reduces home-camp penalty');
console.log('PASS: flag emergency, poisoned capture, legal three-depth AI, immutable search, finishing move, straggler/home evaluation.');
console.log('Jump search nodes by level:',results.map(m=>m.nodes).join(', '));
