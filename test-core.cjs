const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const source = fs.readFileSync(require.resolve('./app.js'), 'utf8');

function browser(storage = new Map()) {
  const timers = new Map();
  const elements = new Map();
  let timerId = 0;
  const ctx = new Proxy({}, {get: (target, key) => target[key] ?? (() => ctx)});
  function element(selector) {
    if (!elements.has(selector)) {
      elements.set(selector, {
        style: {}, dataset: {}, classList: {add(){}, remove(){}, toggle(){}},
        getContext: () => ctx, addEventListener(){}, scrollIntoView(){},
        getBoundingClientRect: () => ({left: 0, top: 0, width: 660, height: 660}),
        querySelector: () => null, setAttribute(){}
      });
    }
    return elements.get(selector);
  }
  const env = vm.createContext({
    assert, timers, URLSearchParams, location: {search: ''},
    document: {querySelector: element,
      querySelectorAll: key => ['.mission-card', '[data-level] small'].includes(key)
        ? [element(key+'1'), element(key+'2'), element(key+'3')] : []},
    localStorage: {getItem: key => storage.get(key) ?? null, setItem: (key, value) => storage.set(key, value)},
    window: {scrollTo(){}, confirm: () => false},
    setTimeout: callback => {timers.set(++timerId, callback); return timerId;},
    clearTimeout: id => timers.delete(id)
  });
  const run = script => vm.runInContext(script, env);
  run(source);
  return run;
}

const storage = new Map();
browser(storage)(`
  openGame('gomoku');
  setupMode('lesson');
  $('#learnedBtn').onclick();
  for(let i=0;i<6;i++){
    assert.equal(state.puzzleIndex,i);
    const [x,y]=state.puzzle.steps[0];
    gmClick({clientX:42+x*57.6,clientY:42+y*57.6});
    $('#continueBtn').onclick();
  }
  assert.equal(state.stage,1);
  assert.equal(state.mode,'lesson');
`);
browser(storage)(`
  openGame('gomoku');
  assert.equal(state.stage,1);
  assert.equal(gameProgress().course[0].solved,6);
  assert(gameProgress().stars>0);
  setupMode('battle','hard');
  assert.equal(state.level,'hard');
  assert(gmWinOn([[1,1,1,1,1]],4,0,1));
`);

browser()(`
  for(const [game,move] of [
    ['gomoku',()=>gmClick({clientX:330,clientY:330})],
    ['xiangqi',()=>{xqClick({clientX:50,clientY:423});xqClick({clientX:50,clientY:360})}],
    ['go',()=>goClick({clientX:330,clientY:330})]
  ]){
    openGame(game);setupMode('battle','easy');move();
    assert.equal(timers.size,1,game+' queues a reply');
    let old=[...timers.values()][0];
    setupMode('battle','medium');
    assert.equal(timers.size,0);
    old();
    assert.equal(state.moves,0);
    move();old=[...timers.values()][0];
    $('#backCourse').onclick();
    openGame('cube');setupMode('lesson');const cube=JSON.stringify(state.board);
    old();
    assert.equal(JSON.stringify(state.board),cube);
    assert.equal(state.moves,0);
  }
  openGame('xiangqi');setupMode('battle','easy');
  const b=xqInitial();
  assert(!xqLegal(b,9,1,7,2) || b[8][1]===null);
  b[8][1]={t:'p',c:'r'};
  assert(!xqLegal(b,9,1,7,2),'horse leg blocked');
  assert(!xqLegal(xqInitial(),9,4,8,3),'general cannot move diagonally');
`);

browser()(`
  openGame('go');setupMode('battle','easy');
  $('#passBtn').onclick();
  assert.equal(state.passes,1);assert.equal(state.over,false);assert.equal(state.turn,2);
  assert.equal($('#goEndBtn').disabled,true);
  [...timers.values()][0]();
  assert.equal(state.passes,0);assert.equal(state.over,false);assert.equal(state.turn,1);
  $('#goEndBtn').onclick();assert.equal(state.over,false,'cancel preserves match');
  window.confirm=()=>true;$('#goEndBtn').onclick();
  const reward=gameProgress().stars;
  $('#goEndBtn').onclick();assert.equal(gameProgress().stars,reward);
  setupMode('battle','easy');
  state.board=Array.from({length:9},()=>Array(9).fill(2));state.board[4][4]=0;state.board[8][8]=0;
  state.goHistory=[goSerial(state.board)];
  $('#passBtn').onclick();assert(!state.over);
  [...timers.values()].at(-1)();assert(state.over);assert.equal(state.passes,2);
  const board=goEmpty();
  board[1][1]=2;
  board[0][1]=board[1][0]=board[1][2]=1;
  assert.equal(goTry(board,1,2,1).captured,1);
  board[1][1]=0;board[0][1]=board[1][0]=board[1][2]=board[2][1]=2;
  assert.equal(goTry(board,1,1,1),null);
`);

browser()(`
  openGame('cube');setupMode('puzzle');
  const wrong=cubeExpand(['R']).find(move=>move!==state.cubeSequence[0])||'U';
  cubeChoose(wrong);assert.equal(state.puzzleStep,0);
  state.cubeSequence.slice().forEach(cubeChoose);
  assert(cubeIsSolved());assert(state.over);
  [...timers.values()][0]();
  assert.equal(gameProgress().course[0].solved,1);
`);
browser()(`
  openGame('gomoku');setupMode('puzzle');
  // Both ends of an open four win. Finish the exercises before the knowledge card.
  gmPuzzleMove(1,5);
  assert.equal(stageProgress().solved,1);
  for(let i=1;i<6;i++){
    $('#continueBtn').onclick();
    gmPuzzleMove(...state.puzzle.steps[0]);
  }
  assert.equal(state.nextAction,'nextLesson');
  $('#continueBtn').onclick();
  assert.equal(state.stage,0);
  $('#learnedBtn').onclick();
  assert.equal(state.stage,1);
  assert.equal(state.mode,'lesson');
  assert.equal(gameProgress().unlocked,1);
  for(const [game,move] of [
    ['gomoku',()=>gmClick({clientX:330,clientY:330})],
    ['xiangqi',()=>{xqClick({clientX:50,clientY:423});xqClick({clientX:50,clientY:360})}],
    ['go',()=>goClick({clientX:330,clientY:330})],
    ['go',()=>goPass(1)]
  ]){
    openGame(game);setupMode('battle','easy');
    const snapshot=()=>JSON.stringify([state.board,state.moves,state.turn,state.goHistory,state.passes,state.last]);
    const before=snapshot();move();const late=[...timers.values()].at(-1);
    undoRound();late();assert.equal(snapshot(),before);
    move();[...timers.values()].at(-1)();assert.equal(state.moves,2);
    undoRound();assert.equal(snapshot(),before);
    assert.equal($('#undoBtn').disabled,true);
  }
`);
browser()(`
  for(const puzzles of XQ_PUZZLES)for(const p of puzzles)
    assert(xqLegal(xqFromPieces(p.pieces),...p.from,...p.to),p.coach);
  for(const puzzles of GO_PUZZLES)for(const p of puzzles)
    assert(goTry(goFromPuzzle(p),...p.to,1),p.coach);
  for(const puzzles of CUBE_PUZZLES)for(const p of puzzles){
    cubePrepare(p.solution);state.cubeSequence.forEach(cubeMove);
    assert(cubeIsSolved(),p.coach);
  }
  openGame('gomoku');
  for(let s=0;s<GM_BASES.length;s++)for(let n=0;n<6;n++){
    state.stage=s;stageProgress().solved=n;
    setupMode('puzzle');
    const reward=gameProgress().stars;
    for(const [x,y] of state.puzzle.steps){
      assert.equal(state.board[y][x],0);
      gmPuzzleMove(x,y);
      if(!state.over)[...timers.values()].at(-1)();
    }
    assert(state.over);assert.equal(stageProgress().solved,n+1);
    assert.equal(gameProgress().stars-reward,Number($('#rewardStars').textContent));
  }
  localStorage.setItem=()=>{throw Error('storage unavailable')};
  save();
`);
console.log('PASS: unlock in either order, reload, round undo, Go passes, delayed actions and puzzle targets.');
