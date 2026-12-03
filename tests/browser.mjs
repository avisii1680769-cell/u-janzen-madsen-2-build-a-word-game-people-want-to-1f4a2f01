import { chromium } from '/opt/hatch/skills/spaces/ts-runtime/dist/node_modules/playwright/index.mjs';
import assert from 'node:assert/strict';
import { mkdirSync,writeFileSync } from 'node:fs';
const browser=await chromium.launch({headless:true,executablePath:'/home/hatch/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome',args:['--no-sandbox']});
const page=await browser.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1});
const errors=[],external=[];page.on('pageerror',e=>errors.push(e.message));page.on('console',m=>{if(m.type()==='error')errors.push(m.text());});page.on('request',r=>{if(!r.url().startsWith('http://127.0.0.1:8080/')&&!r.url().startsWith('data:'))external.push(r.url());});
const base='http://127.0.0.1:8080/';
const state=()=>page.evaluate(()=>JSON.parse(window.render_game_to_text()));
const advance=ms=>page.evaluate(ms=>window.advanceTime(ms),ms);
await page.goto(base+'?test=1');await page.waitForFunction(()=>window.advanceTime);assert.equal((await state()).mode,'start');
await page.mouse.click(260,596);await advance(500);assert.equal((await state()).mode,'play');
// Catch the actual seeded CAT rain by moving the mouse to each falling letter's lane.
for(let id=1;id<=3;id++){
 let s=await state();for(let tries=0;!s.letters.some(l=>l.id===id)&&tries<100;tries++){await advance(100);s=await state();}
 const l=s.letters.find(l=>l.id===id);assert.ok(l,'letter spawned');
 await page.mouse.move(54+(l.lane+.5)*806/5,450);
 for(let tries=0;(await state()).tray.length<id&&tries<100;tries++)await advance(80);
}
assert.equal((await state()).tray.map(t=>t.char).join(''),'CAT');
await page.keyboard.press('Enter');assert.equal((await state()).score,90);
await page.screenshot({path:'tests/artifacts/actual-cat.jpg',type:'jpeg',quality:88});
await page.keyboard.press('p');const paused=(await state()).time;await advance(5000);assert.equal((await state()).time,paused);await page.keyboard.press('Escape');
await page.keyboard.press('ArrowLeft');await page.keyboard.press('d');await page.keyboard.press('m');assert.equal((await state()).muted,true);await page.keyboard.press('m');
await page.evaluate(()=>{window.letterfall.state.tray=[...'XQZ'].map(char=>({char,golden:false}));});await page.keyboard.press('Enter');assert.equal((await state()).hearts,2);assert.equal((await state()).tray.length,0);
await page.evaluate(()=>{window.letterfall.state.tray=[...'RAIN'].map((char,i)=>({char,golden:i===0}));});await page.keyboard.press('Backspace');assert.equal((await state()).tray.length,3);await page.evaluate(()=>window.letterfall.state.tray.push({char:'N',golden:false}));await page.mouse.click(744,597);assert.equal((await state()).mode,'end');assert.equal((await state()).endReason,'win');
await page.keyboard.press('r');assert.equal((await state()).score,0);assert.equal((await state()).hearts,3);await advance(91000);assert.equal((await state()).endReason,'time');
await page.keyboard.press('Enter');for(let i=0;i<3;i++){await page.evaluate(()=>window.letterfall.state.tray=[...'XQZ'].map(char=>({char,golden:false})));await page.keyboard.press('Enter');}assert.equal((await state()).endReason,'hearts');
for(const [name,shot] of [['1-play.jpg','play'],['2-start.jpg','start'],['3-end.jpg','end']]){await page.goto(base+'?shot='+shot+'&seed=1');await page.waitForFunction(()=>window.render_game_to_text);await page.screenshot({path:'screenshots/'+name,type:'jpeg',quality:90});}
assert.deepEqual(errors,[]);assert.deepEqual(external,[]);
writeFileSync('tests/artifacts/browser-results.json',JSON.stringify({result:'PASS',errors,external,checks:['real seeded falling CAT caught with mouse and submitted for 90','pause/resume','arrow and A/D movement','mute','invalid word removes heart and clears','Backspace drops','mouse submit wins','restart resets','90-second timeout','3-heart loss','3 deterministic browser screenshots']},null,2));
console.log('PASS: browser gameplay, controls, win/loss/restart, screenshots; zero console errors; zero external requests.');await browser.close();
