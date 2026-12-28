// Run against an isolated local or deployed copy, never an existing child's profile.
const assert=require('node:assert/strict');
const {chromium}=require('playwright');
const url=process.argv[2]||'http://127.0.0.1:4185/';
async function exercise(browser,width,height,saveImage){
  const touch=width<800;
  const page=await browser.newPage({viewport:{width,height},hasTouch:touch,isMobile:touch});
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.setDefaultTimeout(6500);
  try{
    await page.goto(url);
    await page.evaluate(()=>{
      const course=Array.from({length:5},(_,i)=>({lesson:true,solved:i<4?6:0}));
      localStorage.setItem('star-gomoku-course-v2',JSON.stringify({course,unlocked:4,currentStage:4,stars:55}));
      localStorage.setItem('star-voice','false');
    });
    const press=(id,options)=>touch?page.locator(id).tap(options):page.locator(id).click(options);
    async function play(x,y){
      const w=await page.locator('#board').evaluate(c=>c.clientWidth);
      await press('#board',{position:{x:(42+57.6*x)*w/660,y:(42+57.6*y)*w/660}});
    }
    for(const [x,y] of [[2,6],[6,2]]){
      await page.reload();
      await press('.gomoku-choice');await press('[data-mode=puzzle]');
      await play(4,4);
      await page.waitForFunction(()=>state.puzzleStep===1);
      await press('#hintBtn');
      assert.deepEqual(await page.evaluate(()=>state.hint.points),[[6,2],[2,6]]);
      if(saveImage&&x===2)await page.screenshot({path:'../gomoku-v15-'+width+'.png'});
      await play(6,4);
      await page.waitForFunction(()=>state.mistakes===1&&state.turn===1);
      await play(6,4);
      await page.waitForFunction(()=>state.mistakes===2&&state.turn===1);
      assert.deepEqual(await page.evaluate(()=>state.hint.points),[[6,2],[2,6]]);
      await play(x,y);await page.locator('#continueBtn').waitFor();
      assert.match(await page.locator('#resultText').innerText(),/活四/);
      await press('#continueBtn');
      assert.match(await page.locator('#modeKicker').innerText(),/第 2 题/);
      await page.evaluate(()=>{const key='star-gomoku-course-v2',p=JSON.parse(localStorage.getItem(key));p.course[4].solved=0;localStorage.setItem(key,JSON.stringify(p))});
    }
    assert.deepEqual(errors,[]);
    console.log('PASS',url,width,'both ends, rejected former hint, automatic hint and next puzzle');
  }finally{await page.close()}
}
(async()=>{
  const browser=await chromium.launch({channel:'msedge',headless:true});
  try{await Promise.all([[390,844],[1366,768]].map(([w,h])=>exercise(browser,w,h,process.argv.includes('--capture'))))}
  finally{await browser.close()}
})();
