/* Optional isolated Edge UI verification. Serve dist locally before running. */
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const url=process.argv[2]||'http://127.0.0.1:4184/';
const sizes=[[320,640],[390,844],[820,1024],[1366,768]];
async function exercise(browser,[width,height]){
  const touch=width<900, page=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch,reducedMotion:width===320?'reduce':'no-preference'});
  const errors=[];
  page.setDefaultTimeout(4500);
  page.on('pageerror',e=>errors.push(e.message));
  let agree=false, dialogs=0;
  page.on('dialog',d=>{dialogs++;return agree?d.accept():d.dismiss()});
  const at=q=>page.locator(q).first();
  const press=(q,opts={})=>touch?at(q).tap(opts):at(q).click(opts);
  const text=q=>at(q).innerText();
  const wait=q=>at(q).waitFor({state:'visible'});
  const check=async name=>{
    assert.deepEqual(errors,[],width+' '+name+' exceptions '+errors);
    const w=await page.evaluate(()=>document.documentElement.scrollWidth);
    assert(w<=width,width+' '+name+' horizontal overflow '+w);
  };
  const canvas=async (x,y,q='#board')=>{
    const point=await at(q).evaluate((el,[x,y])=>({x:x*el.clientWidth/el.width,y:y*el.clientHeight/el.height}),[x,y]);
    await press(q,{position:point});
  };
  const board=()=>page.evaluate(()=>[state.moves,state.turn,state.passes,state.goHistory.length,JSON.stringify(state.board)]);
  const mode=name=>press('[data-mode='+name+']');
  const home=()=>press('#hallBtn');
  const open=name=>press('[data-open-game='+name+']');
  const level=async name=>{
    await press('[data-level='+name+']');
    assert.equal(await at('[data-level='+name+']').getAttribute('aria-pressed'),'true');
  };
  const next=async()=>{await wait('#continueBtn');await check('reward');await press('#continueBtn')};
  try{
    await page.goto(url);
    await check('home');
    assert.equal(await page.locator('.game-choice').count(),7);
    if(width>=390){const box=await at('.international-choice').boundingBox();assert(box.y+box.height<=height)}
    await open('gomoku');await press('#startJourney');await press('#soundBtn');
    await check('knowledge');await press('#learnedBtn');
    await canvas(42,42);await page.waitForFunction(()=>state.turn===1&&state.mistakes===1);
    await press('#hintBtn');assert.match(await text('#coachText'),/红色/);
    for(let i=0;i<6;i++){
      const [x,y]=i===0?[1,5]:await page.evaluate(()=>state.puzzle.steps[0]);
      await canvas(42+57.6*x,42+57.6*y);await next();
    }
    assert.match(await text('#modeKicker'),/第 2/);
    const stars=await text('#totalStars');
    await page.reload();await open('gomoku');assert.equal(await text('#totalStars'),stars);
    assert.match(await text('#courseBadge'),/第 2/);
    await mode('battle');assert.equal(await at('#soundBtn').getAttribute('aria-pressed'),'false');
    for(const game of ['gomoku','xiangqi','go','cube']){
      if(game!=='gomoku'){
        await open(game);await press('#startJourney');await check(game+' lesson');await press('#learnedBtn');await press('#hintBtn');
        if(game==='cube'){
          const sequence=await page.evaluate(()=>state.cubeSequence);
          assert.equal(await at('.suggested').getAttribute('data-cube-move'),sequence[0]);
          for(const move of sequence)await press('[data-cube-move="'+move+'"]');
        }else if(game==='go'){
          const [x,y]=await page.evaluate(()=>state.puzzle.to);await canvas(50+x*70,50+y*70);
        }else{
          const {from,to}=await page.evaluate(()=>state.puzzle);
          for(const [y,x] of [from,to])await canvas(45+63*x,45+63*y);
        }
        await next();await press('#backCourse');assert.match(await text('#startJourney'),/第 2 题/);
        await mode('battle');
      }
      for(const l of ['medium','hard','easy'])await level(l);
      await check(game+' battle');
      if(game!=='cube'){
        const initial=await board();
        const move=async()=>{if(game==='xiangqi'){await canvas(45,423);await canvas(45,360)}else await canvas(330,330)};
        await move();await press('#undoBtn');assert.deepEqual(await board(),initial);
        await move();await page.waitForFunction(()=>state.moves===2);const after=await board();
        await level('easy');assert.deepEqual(await board(),after);
        const before=dialogs;
        await press('#resetBtn');await press('[data-level=hard]');await home();
        assert.equal(dialogs,before+3);assert.deepEqual(await board(),after);
        await press('#undoBtn');assert.deepEqual(await board(),initial);
        if(game==='go'){
          await press('#passBtn');await press('#undoBtn');assert.deepEqual(await board(),initial);
          await press('#goEndBtn');assert.equal(await at('#continueBtn').isVisible(),false);
          agree=true;await press('#goEndBtn');await next();agree=false;
        }
        await move();agree=true;await level('hard');agree=false;assert.deepEqual(await board(),initial);
        await press('#backCourse');await mode('battle');assert.equal(await at('[data-level=hard]').getAttribute('aria-pressed'),'true');
      }
      await home();
    }
    for(const game of ['military','jump','international']){
      const id=game==='international'?'#international':'#extra';
      await press(game==='military'?'.extra-choice':game==='jump'?'.jump':'.international-choice');
      await check(game+' lesson');await press(id+'Ready');await check(game+' puzzle');await press(id+'Hint');
      if(game==='international')await press('.international-square.target');
      else if(game==='military')await canvas(70,525,'#extraBoard');
      else await canvas(252,327.7,'#extraBoard');
      await press(id+'Next');await press(id+'Battle');await check(game+' battle');
      for(const l of ['hard','medium','easy']){await at(id+'Level').selectOption(l);assert.equal(await at(id+'Level').inputValue(),l)}
      if(game==='international'){
        await press('[aria-label^="e2 "]');await press('[aria-label^="e4 "]');
        await page.waitForFunction(()=>document.querySelector('#internationalTurn').innerText.includes('轮到你'));
        await press('.international-card details summary');assert.match(await text('#internationalHistory'),/e4/);await press(id+'Undo');assert.match(await text('#internationalHistory'),/还没有/);
      }
      await home();
    }
    await check('finish');console.log('PASS',width,height,touch?'touch':'mouse','7 modules');
  }catch(e){
    console.error(width,errors,await page.locator('main .active.view').innerText().catch(()=>''));throw e;
  }finally{await page.close()}
}
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try{const results=await Promise.allSettled(sizes.map(size=>exercise(browser,size)));
    for(const result of results)if(result.status==='rejected'){console.error(result.reason);process.exitCode=1}
  }finally{await browser.close()}
})();
