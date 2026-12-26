(function(){
 'use strict';
 const {Chess}=typeof module==='object'&&module.exports?require('./chess-rules.js'):globalThis.StarChess;
 const names={k:'王',q:'后',r:'车',b:'象',n:'马',p:'兵'},icons={w:{k:'♔',q:'♕',r:'♖',b:'♗',n:'♘',p:'♙'},b:{k:'♚',q:'♛',r:'♜',b:'♝',n:'♞',p:'♟'}};
 const values={p:100,n:320,b:335,r:500,q:900,k:0};
 function position(pieces,extra='w - - 0 1'){const cells=Array.from({length:8},()=>Array(8).fill(''));for(const[s,p]of Object.entries(pieces))cells[8-Number(s[1])][s.charCodeAt(0)-97]=p;return cells.map(row=>{let out='',n=0;for(const p of row){if(!p)n++;else{if(n)out+=n;n=0;out+=p}}return out+(n||'')}).join('/')+' '+extra}
 const P=(pieces,from,to,coach,extra,promotion)=>({fen:position(pieces,extra),from,to,coach,promotion});
 const lessons=[
 {title:'棋盘、车、象和后',icon:'🏰',text:'棋盘有 64 个格子，白方先走，棋子放在格子里。车走横线和竖线，象走斜线，后可以沿横、竖、斜线走。它们都不能跳过挡路的棋子。',rule:'先看道路有没有被挡，再看能不能吃到对方。',puzzles:[
 P({a1:'K',h8:'k',d4:'R',d7:'p'},'d4','d7','用车沿竖线吃掉 d7 的黑兵。'),
 P({a1:'K',h8:'k',c3:'B',f6:'p'},'c3','f6','象沿着同色斜线前进，吃掉 f6 的黑兵。'),
 P({a1:'K',h7:'k',d4:'Q',g4:'r'},'d4','g4','后也能横着走，拿下 g4 的黑车。'),
 P({a1:'K',h8:'k',d4:'R',d6:'P'},'d4','d5','白兵挡住了道路，车只能走到它前面的 d5。')]},
 {title:'马、兵和王',icon:'🐴',text:'马走一个 L 形，能跳过其他棋子。兵向前走一格，第一次可走两格，但吃子要斜着吃。王可以向任意方向走一格，不能走进对方控制的格子。',rule:'兵直走斜吃，王必须安全，马能跳过伙伴。',puzzles:[
 P({a1:'K',h8:'k',d4:'N',f5:'r'},'d4','f5','马跳到 f5，吃掉黑车。'),
 P({a1:'K',h8:'k',e2:'P'},'e2','e4','这个兵还没走过，可以从 e2 一次前进到 e4。'),
 P({a1:'K',h8:'k',e4:'P',d5:'p'},'e4','d5','兵斜着吃子：从 e4 吃到 d5。'),
 P({d4:'K',h8:'k',d8:'r'},'d4','e4','白王被黑车将军，走到安全的 e4。')]},
 {title:'将军与解除危险',icon:'🛡️',text:'王正在被攻击，就是将军。必须马上解除：移开王、挡住攻击路线，或吃掉攻击者。被钉住的棋子不能随便离开保护王的位置。',rule:'被将军时先保王；任何一步都不能让自己的王受攻击。',puzzles:[
 P({e1:'K',a8:'k',e8:'r'},'e1','f1','离开黑车控制的 e 线，把王移到 f1。'),
 P({e1:'K',b8:'k',e8:'r',a2:'R'},'a2','e2','用车挡在 e2，切断黑车的攻击。'),
 P({e1:'K',a8:'k',e2:'r'},'e1','e2','黑车没有伙伴保护，白王可以吃掉它。'),
 P({e1:'K',a8:'k',e8:'r',e2:'R'},'e2','e8','白车被钉在 e 线上，沿直线吃掉黑车就能解除牵制。')]},
 {title:'三种特别走法',icon:'✨',text:'王车易位让王走两格、车移到王旁边：王和那辆车都没动过，中间无子，王当前、经过和到达的格子都不能受攻击。兵到最后一排可升后、车、象或马。吃过路兵只在对方兵刚走两格后的下一手有效。',rule:'特殊走法也必须保护王；升变时可以自己选择棋子。',puzzles:[
 P({e1:'K',h1:'R',e8:'k'},'e1','g1','王翼易位：点击白王，再点 g1。','w K - 0 1'),
 P({e1:'K',a1:'R',e8:'k'},'e1','c1','后翼易位：白王移到 c1，车会自动到 d1。','w Q - 0 1'),
 P({a1:'K',h8:'k',e7:'P'},'e7','e8','把白兵送到 e8，并选择升变为后。',undefined,'q'),
 P({a1:'K',h8:'k',e5:'P',d5:'p'},'e5','d6','黑兵刚从 d7 走到 d5，白兵可以马上吃过路兵到 d6。','w - d6 0 2')]},
 {title:'将杀与和棋',icon:'👑',text:'对方王被将军且没有合法应对，就叫将杀。目标是将杀，不能吃王。王没被将军却无子可走叫逼和；子力不足、三次重复局面等情况也会和棋。',rule:'先确认正在将军，再检查对方是否还能逃、挡或吃。',puzzles:[
 P({f6:'K',g6:'Q',h8:'k'},'g6','g7','后走到 g7 将杀；白王在保护后。'),
 P({c6:'K',b6:'Q',a8:'k'},'b6','b7','后移到 b7，将黑王困在角落。'),
 P({e1:'K',g8:'k',f7:'p',g7:'p',h7:'p',a1:'R'},'a1','a8','车进入第八排，将军并封住逃路。'),
 P({f6:'K',g5:'Q',h8:'k'},'g5','g6','后走到 g6 后，黑王没被将军却无路可走：这是逼和。')]},
 {title:'战术与开局计划',icon:'⚔️',text:'开局先争取中心，出动马和象，保护王。观察对方没有保护的棋子，学习一子双攻。每次落子前问：我在威胁谁？对方下一手能吃什么？',rule:'先查王的安全，再看吃子和双攻，最后选择有计划的发展。',puzzles:[
 P({a2:'K',h8:'k',d4:'N',c7:'r',g7:'q'},'d4','e6','马跳到 e6，同时攻击 c7 的车和 g7 的后。'),
 P({a1:'K',h8:'k',d1:'R',d6:'q'},'d1','d6','看见没有保护的黑后，用车吃掉它。'),
 P({a1:'K',h8:'k',c3:'B',f6:'q'},'c3','f6','象沿斜线拿下黑后。'),
 P({e1:'K',e8:'k',g1:'N',d2:'P',e2:'P'},'g1','f3','出动马到 f3，控制中心，为王的安全做准备。')]}
 ];
 function evaluate(chess){if(chess.isCheckmate())return chess.turn()==='w'?-100000:100000;if(chess.isDraw())return 0;let total=0;for(const row of chess.board())for(const p of row){if(!p)continue;const x=p.square.charCodeAt(0)-97,y=Number(p.square[1])-1,center=3.5-(Math.abs(x-3.5)+Math.abs(y-3.5))/2,advance=p.color==='w'?y:7-y;let s=values[p.type];if(p.type==='n'||p.type==='b')s+=center*12;if(p.type==='p')s+=advance*6+center*3;if(p.type==='k')s+=advance<2&&[1,2,6].includes(x)?28:0;total+=(p.color==='w'?1:-1)*s}return total}
 function moveReason(move){if(move.san.includes('#'))return'这一步将杀：对方没有合法的解围办法。';if(move.flags.includes('k')||move.flags.includes('q'))return'王车易位，让王更安全，也让车更容易参加战斗。';if(move.promotion)return'兵到达最后一排，升变成了'+names[move.promotion]+'。';if(move.flags.includes('e'))return'抓住下一手的时机，完成吃过路兵。';if(move.san.includes('+'))return'这一步将军，对方必须先保护自己的王。';if(move.captured)return'吃掉对方的'+names[move.captured]+'，同时留意对方能否反吃。';if(move.piece==='n'||move.piece==='b')return'出动轻子、控制中心，再观察王的安全。';return'先保护王，再协调棋子，为下一步创造机会。'}
 function choose(chess,level='medium',recent=[],budget=900){
  let nodes=0,aborted=false;const end=Date.now()+budget,side=chess.turn()==='w'?1:-1;
  const order=()=>chess.moves({verbose:true}).sort((a,b)=>priority(b)-priority(a));
  const priority=m=>(m.captured?values[m.captured]*10-values[m.piece]:0)+(m.promotion?8000:0)+(m.san.includes('#')?100000:m.san.includes('+')?100:0);
  const legal=order();if(!legal.length)return null;
  if(level==='easy'){const m=legal[Math.floor(Math.random()*legal.length)];return{move:{from:m.from,to:m.to,promotion:m.promotion},reason:moveReason(m),depth:1,nodes:legal.length}}
  function search(depth,alpha,beta,ply,extension=1){nodes++;if(nodes>7000||Date.now()>end){aborted=true;return evaluate(chess)*side}if(chess.isCheckmate())return chess.turn()===(side===1?'w':'b')?-100000+ply:100000-ply;if(chess.isDraw())return 0;if(depth<=0){if(extension&&chess.isCheck()){depth=1;extension=0}else return evaluate(chess)*side}const max=chess.turn()===(side===1?'w':'b');let best=max?-Infinity:Infinity;const list=order().slice(0,depth>1?14:12);for(const m of list){chess.move({from:m.from,to:m.to,promotion:m.promotion});const score=search(depth-1,alpha,beta,ply+1,extension);chess.undo();best=max?Math.max(best,score):Math.min(best,score);if(max)alpha=Math.max(alpha,best);else beta=Math.min(beta,best);if(beta<=alpha||aborted)break}return best}
  let best=legal[0],completed=0;for(let depth=1;depth<=(level==='hard'?3:2);depth++){let candidate=best,score=-Infinity;const roots=legal.slice(0,level==='hard'?24:18);for(const m of roots){chess.move({from:m.from,to:m.to,promotion:m.promotion});let v=search(depth-1,-Infinity,Infinity,1);const fen=chess.fen().split(' ').slice(0,4).join(' ');if(recent.includes(fen))v-=35;chess.undo();if(aborted)break;if(v>score){score=v;candidate=m}}if(aborted)break;best=candidate;completed=depth}
  return{move:{from:best.from,to:best.to,promotion:best.promotion},reason:moveReason(best),depth:completed,nodes};
 }
 const API={Chess,lessons,choose,evaluate,moveReason,position};
 if(typeof module==='object'&&module.exports){module.exports=API;return}
 globalThis.StarChessLearning=API;if(typeof document==='undefined')return;
 const $=s=>document.querySelector(s),key='star-international-chess-v1';let progress;try{progress=JSON.parse(localStorage.getItem(key))}catch{}if(!progress||progress.course?.length!==lessons.length)progress={current:0,unlocked:0,stars:0,course:lessons.map(()=>({lesson:false,solved:0}))};
 let stage=progress.current,mode='lesson',chess=new Chess(),selected=null,options=[],last=null,puzzle=null,hinted=false,finished=false,level=progress.level||'easy',worker=null,job=0,thinking=false,promotion=null;
 const root=document.createElement('section');root.id='internationalView';root.className='view';$('main').append(root);
 const card=document.createElement('button');card.className='game-choice international-choice';card.innerHTML='<span class="international-art" aria-hidden="true">♞</span><span class="choice-copy"><span class="choice-kicker">推理与远见</span><strong>国际象棋城堡</strong><small>从认识棋子到将杀与战术</small><span class="choice-progress"><b id="internationalProgress">0%</b><i><u id="chessBar"></u></i></span><em>进入学习</em></span>';$('.game-choice-grid').append(card);
 const originalHub=updateHub;updateHub=function(){originalHub();badge()};
 function badge(){const percent=Math.round(progress.course.reduce((n,p)=>n+(p.lesson?20:0)+Math.min(p.solved,4)*20,0)/lessons.length);$('#internationalProgress').textContent=percent+'%';$('#chessBar').style.width=percent+'%';const base=Number($('#totalStars').textContent);$('#totalStars').textContent=base+progress.stars}
 function save(){storeProgress(key,progress);updateHub()}
 function stop(){job++;if(worker)worker.terminate();worker=null;thinking=false}
 card.onclick=()=>{stop();state.game=null;showView('internationalView');stage=progress.current;render('lesson')};
 for(const s of ['#brandHome','#hallBtn'])$(s).addEventListener('click',stop);
 function status(t){$('#internationalStatus').textContent=t}
 const playing=()=>mode==='battle'&&!finished&&(chess.history().length>0||promotion);
 guardExit(root,playing,'#internationalHome,#internationalLesson,#internationalPuzzle,[data-international-stage]');
 function render(next){stop();root.dataset.mode=next;window.scrollTo({top:0,behavior:'instant'});mode=next;selected=null;options=[];last=null;puzzle=null;hinted=false;finished=false;promotion=null;const l=lessons[stage],p=progress.course[stage];
  chess=new Chess(next==='puzzle'?(puzzle=l.puzzles[p.solved%4]).fen:undefined);
  root.innerHTML=`<div class="international-heading"><button class="back-btn" id="internationalHome">回大厅</button><h1>国际象棋城堡</h1></div><details class="road"><summary>成长路线 · 第 ${stage+1} 站</summary><div class="international-road">${lessons.map((l,i)=>`<button data-international-stage="${i}" class="${i===stage?'active':''}" ${i>progress.unlocked?'disabled':''}>${i>progress.unlocked?'🔒':l.icon} ${i+1}. ${l.title}<small>${progress.course[i].solved}/4 题 ${progress.course[i].lesson?'· 已学习':''}</small></button>`).join('')}</div></details><div class="international-layout"><aside class="international-card"><span class="section-kicker">第 ${stage+1} 站 · ${next==='lesson'?'学一招':next==='puzzle'?'动手练习':'电脑挑战'}</span><h2>${l.title}</h2><p>${l.text}</p><div class="international-rule">${l.rule}</div><div class="international-tools"><button id="internationalLesson">💡 学习</button><button id="internationalPuzzle">🏆 练习 ${p.solved}/4</button><button id="internationalBattle" ${mode==='battle'?'disabled':''}>🚀 完整对局</button></div><div id="internationalStatus" role="status" aria-live="polite"></div><div id="internationalResult" aria-live="polite"></div><div id="internationalActions" class="international-tools"></div><p class="international-note">你执白棋，白方先走。点击棋子后，绿色圆点是合法落点。王不能被吃，将杀才是胜利。</p></aside><div class="international-card"><div id="internationalTurn"></div><div id="internationalBoard" class="international-board" role="group" aria-label="国际象棋棋盘，白方在下方"></div><div class="international-files" aria-hidden="true">${[...'abcdefgh'].map(f=>'<span>'+f+'</span>').join('')}</div><div id="internationalPromotion" class="international-tools" aria-live="polite"></div><div class="international-tools"><button id="internationalHint">💡 提示</button><button id="internationalReset">↻ 重新开始</button><button id="internationalUndo" ${mode==='battle'?'':'hidden'}>↶ 悔棋一回合</button></div><details><summary>本盘棋谱</summary><p id="internationalHistory" class="international-note">还没有走子</p></details></div></div><details class="strategy-sources"><summary>给家长：规则与训练方法</summary><p>规则使用 <a href="https://github.com/jhlywa/chess.js" target="_blank" rel="noopener">chess.js 1.4.0</a>，按 <a href="chess-LICENSE.txt" target="_blank" rel="noopener">BSD-2-Clause 授权</a>保留原许可。支持易位、升变、吃过路兵、将杀与和棋判断。电脑为独立儿童版搜索：小鸡练走法、狐狸推演两层、狮子最多三层；有候选数量和思考时间限制。</p></details>`;
  $('#internationalHome').onclick=()=>{stop();goHub()};document.querySelectorAll('[data-international-stage]').forEach(b=>b.onclick=()=>{stage=Number(b.dataset.internationalStage);progress.current=stage;save();render('lesson')});
  $('#internationalLesson').onclick=()=>render('lesson');$('#internationalPuzzle').onclick=()=>render('puzzle');$('#internationalBattle').onclick=()=>render('battle');$('#internationalReset').onclick=()=>{if(confirmRestart(playing()))render(mode)};
  $('#internationalHint').onclick=()=>{if(finished||promotion||thinking)return;if(mode==='lesson'){status(l.rule);return}if(mode==='puzzle'){hinted=true;selected=puzzle.from;options=chess.moves({square:selected,verbose:true});status(puzzle.coach);draw()}else askAI(true)};
  $('#internationalUndo').onclick=()=>{stop();promotion=null;$('#internationalPromotion').textContent='';if(chess.history().length){chess.undo();if(chess.turn()==='b')chess.undo()}selected=null;options=[];last=null;finished=false;$('#internationalResult').textContent='';status('已回到你上一步之前，重新看一看对方的威胁。');draw()};
  if(next==='lesson'){status(l.rule);$('#internationalActions').innerHTML='<button class="primary-btn" id="internationalReady">我学会了，去练习</button>';$('#internationalReady').onclick=()=>{if(!p.lesson){p.lesson=true;progress.stars++}if(p.solved===4&&stage<lessons.length-1){stage++;progress.unlocked=Math.max(progress.unlocked,stage);progress.current=stage;save();render('lesson')}else{save();render('puzzle')}}}
  else if(next==='puzzle')status(puzzle.coach);
  else{$('#internationalActions').innerHTML='<label>挑战伙伴 <select id="internationalLevel"><option value="easy">🐣 小鸡 · 练习走法</option><option value="medium">🦊 狐狸 · 推演两层</option><option value="hard">🦁 狮子 · 最多三层</option></select></label>';$('#internationalLevel').value=level;$('#internationalLevel').onchange=e=>{if(!confirmRestart(playing())){e.target.value=level;return}level=progress.level=e.target.value;save();render('battle')};status('轮到白方。先控制中心，出动马和象，别忘记保护王。')}
  draw();
 }
 function draw(){const b=$('#internationalBoard');b.innerHTML='';for(let r=8;r>=1;r--)for(let f=0;f<8;f++){const sq=String.fromCharCode(97+f)+r,p=chess.get(sq),button=document.createElement('button'),move=options.some(m=>m.to===sq);button.type='button';button.className='international-square '+((r+f)%2?'dark':'light')+(selected===sq?' selected':'')+(move?' legal':'')+(last&&(last.from===sq||last.to===sq)?' last':'')+(hinted&&puzzle?.to===sq?' target':'');button.setAttribute('aria-label',sq+' '+(p?(p.color==='w'?'白':'黑')+names[p.type]:'空格'));button.setAttribute('aria-pressed',String(selected===sq));if(p){const span=document.createElement('span');span.className='international-piece '+p.color;span.textContent=icons[p.color][p.type];button.append(span)}if(f===0){const label=document.createElement('small');label.textContent=r;button.append(label)}button.onclick=()=>clickSquare(sq);b.append(button)}
  $('#internationalHint').disabled=finished||thinking||!!promotion;
  $('#internationalUndo').disabled=!chess.history().length&&!promotion;
  $('#internationalTurn').textContent=mode==='lesson'?'认识棋盘 · 白棋在下方':thinking?'电脑思考中…':finished?'本次练习已结束':chess.isCheck()?'将军！请先保护自己的王。':chess.turn()==='w'?'轮到你啦 · 白方':'黑方走棋';
  $('#internationalHistory').textContent=chess.history().join('　')||'还没有走子';
 }
 function clickSquare(sq){if(mode==='lesson'||thinking||finished||promotion||chess.turn()!=='w')return;const p=chess.get(sq);if(p?.color==='w'){selected=sq;options=chess.moves({square:sq,verbose:true});status(options.length?'绿色点都是合法落点。先想一想对方会怎样回答。':'这颗棋暂时不能动，可能被挡住或必须保护王。');draw();return}const ms=options.filter(m=>m.to===sq);if(!selected||!ms.length){status('这里不是合法落点。不能走进将军，也不能跳过挡路的棋子。');return}if(mode==='puzzle'&&(selected!==puzzle.from||sq!==puzzle.to)){status('这步符合走法，再想想本题的目标。');return}const from=selected;if(ms.some(m=>m.promotion)){promotion={from,to:sq};draw();$('#internationalPromotion').innerHTML='<b>兵到达终点！选择升变：</b>'+['q','r','b','n'].map(t=>`<button data-promotion="${t}">升为${names[t]}</button>`).join('');document.querySelectorAll('[data-promotion]').forEach(b=>b.onclick=()=>{if(mode==='puzzle'&&puzzle.promotion&&b.dataset.promotion!==puzzle.promotion){status('本题练习升为后，请选择“升为后”。');return}const move={...promotion,promotion:b.dataset.promotion};promotion=null;perform(move);$('#internationalPromotion').textContent=''});return}perform({from,to:sq})}
 function perform(m){const move=chess.move(m);last=move;selected=null;options=[];hinted=false;draw();if(mode==='puzzle'){complete();return}if(checkEnd())return;status('电脑正在思考，留意它下一步的威胁。');askAI(false)}
 function complete(){finished=true;const p=progress.course[stage];if(p.solved<4){p.solved++;progress.stars+=2}let next='puzzle',text='⭐ 第 '+p.solved+'/4 题完成！'+(chess.isStalemate()?'这一步造成逼和：黑王没被将军，却无路可走。':moveReason(last));if(p.solved===4){next='lesson';if(p.lesson&&stage<lessons.length-1){stage++;progress.current=stage;progress.unlocked=Math.max(progress.unlocked,stage);text+='新阶段“'+lessons[stage].title+'”解锁！'}else text+=p.lesson?'这一阶段完成，可以回到完整对局练习。':'读完知识卡，点「我学会了」完成这一站。'}save();$('#internationalResult').textContent=text;$('#internationalActions').innerHTML='<button class="primary-btn" id="internationalNext">'+(next==='puzzle'?'挑战下一题 →':'继续学习 →')+'</button>';$('#internationalNext').onclick=()=>render(next);draw();$('#internationalNext').focus()}
 function checkEnd(){if(!chess.isGameOver())return false;finished=true;let text;if(chess.isCheckmate()){const won=chess.turn()==='b';text=won?'⭐ 将杀成功，你获胜了！':'这盘被将杀了，看看怎样提前保护王。';progress.stars+=won?4:1}else{text=chess.isStalemate()?'本盘逼和：没有被将军，却没有合法走法。':chess.isThreefoldRepetition()?'本盘和棋：相同局面出现三次。':chess.isInsufficientMaterial()?'本盘和棋：双方剩余子力不足以将杀。':'本盘和棋：达到五十回合规则。';progress.stars++}save();$('#internationalResult').textContent=text;status('可以悔棋复盘，或重新挑战。');draw();return true}
 function askAI(hintOnly){stop();const token=job;thinking=true;draw();const recent=chess.history({verbose:true}).slice(-10).map(m=>m.before.split(' ').slice(0,4).join(' '));const finish=result=>{if(token!==job||!root.classList.contains('active'))return;thinking=false;worker?.terminate();worker=null;if(!result){checkEnd();return}if(hintOnly){selected=result.move.from;options=chess.moves({square:selected,verbose:true});status('建议 '+result.move.from+' → '+result.move.to+'。'+result.reason);draw();return}const moved=chess.move(result.move);last=moved;draw();if(!checkEnd())status('轮到你啦！电脑刚才：'+result.reason)};
  try{worker=new Worker('chess-worker.js?v=12');worker.onmessage=e=>{if(e.data.error){failed();return}finish(e.data.result)};worker.onerror=failed;worker.postMessage({fen:chess.fen(),level:hintOnly?'medium':level,recent})}catch{failed()}
  function failed(){if(token!==job)return;worker?.terminate();worker=null;setTimeout(()=>{if(token===job)finish(choose(new Chess(chess.fen()),hintOnly?'medium':level,recent,600))},0)}
 }
 updateHub();
})();
