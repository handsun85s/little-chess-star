/* Independently implemented teaching heuristics.
 * Design references: jmctsh/open_junqi, Zedrichu/Chinese-Checkers-AI,
 * laredding2/Chinese-Checkers. No third-party source copied.
 */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory;else root.createExtraStrategies=factory})(typeof window==='undefined'?{}:window,function(E){
 'use strict';
 const goal=[[],[],[]],dist=(a,b)=>{const x=a.q-b.q,y=a.r-b.r;return(Math.abs(x)+Math.abs(y)+Math.abs(x+y))/2};
 E.holes.forEach((p,i)=>{if(p.r<-4)goal[1].push(i);if(p.r>4)goal[2].push(i)});
 const distance=E.holes.map(a=>E.holes.map(b=>dist(a,b)));
 const color=(g,p)=>g==='military'?p?.c:p;
 const apply=(g,b,f,t)=>g==='military'?E.militaryApply(b,f,t).board:E.jumpApply(b,f,t);
 const serial=(g,b)=>g==='military'?b.map(p=>p?p.c+':'+p.t:'_').join(','):b.map(p=>p||0).join('');
 function moves(g,b,c){const out=[];b.forEach((p,f)=>{if(color(g,p)!==c)return;const ms=g==='military'?E.militaryMoves(b,f).map(to=>({to,path:[f,to]})):E.jumpMoves(b,f);ms.forEach(m=>out.push({f,t:m.to,path:m.path}))});return out}
 function terminal(g,b,c){if(g==='jump'){if(E.jumpWon(b,c))return 100000;if(E.jumpWon(b,3-c))return-100000}else{if(!b.some(p=>p?.c===c&&p.t===0))return-100000;if(!b.some(p=>p?.c===3-c&&p.t===0))return 100000}return null}
 function armyFeatures(b,c){
  const flag=b.findIndex(p=>p?.c===c&&p.t===0),enemyFlag=b.findIndex(p=>p?.c===3-c&&p.t===0),attack=new Map();let material=0,mobility=0,advance=0,shelter=0,engineers=0,threat=0;
  b.forEach((p,i)=>{if(!p)return;if(p.c===c){material+=p.t===0?0:p.t===10?75:p.t===11?140:40+p.t*25;if(p.t===1)engineers++;if(p.t>0&&p.t!==10){const ms=E.militaryMoves(b,i);mobility+=Math.min(12,ms.length);if(E.camps.has(i))shelter+=20;if(enemyFlag>=0)advance+=Math.max(0,14-(Math.abs(i%5-enemyFlag%5)+Math.abs(Math.floor(i/5)-Math.floor(enemyFlag/5))))*(p.t===1?2.5:1);if(E.hq.has(i))shelter-=40}}
   else for(const t of E.militaryMoves(b,i)){const d=b[t];if(!d||d.c===c){const r=d?E.combat(p,d):'win';if(r==='win'||r==='flag'||r==='both')attack.set(t,true)}}
  });
  if(flag>=0){if(attack.has(flag))threat+=8000;b.forEach((p,i)=>{if(p?.c===c&&p.t!==0){const d=Math.abs(i%5-flag%5)+Math.abs(Math.floor(i/5)-Math.floor(flag/5));if(d<=2)shelter+=p.t===10?22:p.t===1?8:16}});
   b.forEach((p,i)=>{if(p?.c===c&&p.t>0&&p.t!==10&&attack.has(i)&&!E.camps.has(i))threat+=p.t===1?95:p.t===11?75:25+p.t*13})}
  const mines=b.filter(p=>p?.c===3-c&&p.t===10).length;
  return{material,mobility,advance,shelter,engineers,threat,score:material+mobility*1.5+advance+shelter+engineers*(mines?70:15)-threat};
 }
 function jumpFeatures(b,c){
  const own=[];b.forEach((p,i)=>{if(p===c)own.push(i)});const empty=goal[c].filter(i=>b[i]!==c),remaining=own.filter(i=>!goal[c].includes(i));let travel=0,worst=0,bridges=0,home=0,cohesion=0;
  for(const i of remaining){const d=empty.length?Math.min(...empty.map(t=>distance[i][t])):0;travel+=d;worst=Math.max(worst,d);if(c===1?E.holes[i].r>4:E.holes[i].r<-4)home++}
  // Reward local support and adjacent-marble bridges in the direction of travel.
  for(let a=0;a<own.length;a++)for(let z=a+1;z<own.length;z++){const i=own[a],j=own[z],d=distance[i][j];if(d===1)cohesion++;if(d===2){const q=(E.holes[i].q+E.holes[j].q)/2,r=(E.holes[i].r+E.holes[j].r)/2,k=E.idx(q,r);if(k!==undefined&&!b[k])bridges++}}
  return{travel,worst,bridges,home,cohesion,arrived:own.length-remaining.length,score:(own.length-remaining.length)*100+own.filter(i=>goal[c].includes(i)).reduce((a,i)=>a+(c===1?-E.holes[i].r:E.holes[i].r)-4,0)*5-travel*12-worst*13-home*18+bridges*7+Math.min(14,cohesion)*2};
 }
 function evaluate(g,b,c){const end=terminal(g,b,c);if(end!==null)return end;const feature=g==='military'?armyFeatures:jumpFeatures;return feature(b,c).score-feature(b,3-c).score}
 function explain(g,b,m,c){
  const n=apply(g,b,m.f,m.t);
  if(g==='military'){
   if(b[m.t]?.t===0)return'目标是军旗！抓住这条通路就能获胜。';
   if(b[m.t]?.t===10&&b[m.f]?.t===1)return'工兵排掉地雷，给后面的伙伴打开通路。';
   const before=armyFeatures(b,c),after=armyFeatures(n,c);
   if(before.threat>=8000&&after.threat<8000)return'先保军旗：这一步解除了对手下一手夺旗的威胁。';
   if(after.threat+35<before.threat)return'先看反吃风险：这一步让受威胁的伙伴更安全。';
   if(E.camps.has(m.t))return'进入行营能受到保护，再观察从哪里出发更好。';
   if(b[m.t])return'比较交换后的得失，再看对方能不能马上反吃。';
   if(b[m.f]?.t===1)return'工兵很珍贵：保留排雷能力，同时寻找铁路通路。';
   return'兼顾守旗和通路，让棋子有接应，再准备下一步进攻。';
  }
  if(E.jumpWon(n,c))return'最后一颗伙伴到家，十颗棋全部完成搬家！';
  const a=jumpFeatures(b,c),z=jumpFeatures(n,c),d=goal[c].includes(m.t);
  if(d&&!goal[c].includes(m.f))return'进入目标三角区，给后来的伙伴留好通道。';
  const own=b.map((p,i)=>p===c?i:-1).filter(i=>i>=0&&!goal[c].includes(i));
  const lag=own.length?Math.max(...own.map(i=>Math.min(...goal[c].map(t=>distance[i][t])))):0;
  if(lag>0&&Math.min(...goal[c].map(t=>distance[m.f][t]))===lag&&z.travel<a.travel)return'照顾最后面的伙伴，避免其他棋都到了、只剩它走很远。';
  if(m.path.length>2)return'借桥完成 '+(m.path.length-1)+' 连跳。跳过的棋仍在原位，下一回合还能作桥。';
  if(z.bridges>a.bridges)return'让伙伴错开空孔搭成桥，为后面的连续跳跃铺路。';
  return'比较全队离目标的距离，稳步前进，也照顾伙伴之间的接应。';
 }
 function choose(g,b,c,level,recent=[]){
  let nodes=0;const cache=new Map(),value=b=>{nodes++;const k=serial(g,b);if(!cache.has(k))cache.set(k,evaluate(g,b,c));return cache.get(k)};
  const seen=new Set(recent.slice(-10).map(n=>serial(g,n))),penalty=n=>seen.has(serial(g,n))?70:0;
  function order(b,side){return moves(g,b,side).map(m=>{const n=apply(g,b,m.f,m.t);return{...m,n,score:value(n)}}).sort((a,z)=>side===c?z.score-a.score:a.score-z.score)}
  const roots=order(b,c);if(!roots.length)return null;
  // Every level takes a direct win. Beginner still makes imperfect choices.
  const win=roots.find(m=>terminal(g,m.n,c)===100000);
  const depth=level==='hard'?3:level==='medium'?2:1;
  let best=win;
  if(!best&&level==='easy'){const pool=roots.slice(0,Math.min(10,roots.length));best=pool[Math.floor(Math.random()*pool.length)]}
  function search(b,side,left,alpha,beta,ply){const end=terminal(g,b,c);if(end!==null)return end>0?end-ply:end+ply;if(left===0||nodes>=12000)return value(b);const list=order(b,side);if(!list.length)return side===c?-100000+ply:100000-ply;let v=side===c?-Infinity:Infinity;for(const m of list.slice(0,left===1?6:10)){const child=search(m.n,3-side,left-1,alpha,beta,ply+1);if(side===c){v=Math.max(v,child);alpha=Math.max(alpha,v)}else{v=Math.min(v,child);beta=Math.min(beta,v)}if(beta<=alpha)break}return v}
  if(!best){let score=-Infinity;for(const m of roots.slice(0,level==='hard'?16:10)){const s=search(m.n,3-c,depth-1,-Infinity,Infinity,1)-penalty(m.n);if(s>score){score=s;best=m}}}
  return{f:best.f,t:best.t,path:best.path,depth,nodes,reason:explain(g,b,best,c)};
 }
 return{choose,evaluate,armyFeatures,jumpFeatures,explain,moves,apply,serial};
});
