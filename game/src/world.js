import { ROUND_SECONDS, TARGET, LANES, FIELD } from './config.js';
import { createRandom, choose } from './random.js';
import { isWord } from './words.js';

export function createWorld(seed = 1741) {
  return { mode:'start', seed, random:createRandom(seed), time:ROUND_SECONDS, score:0,
    hearts:3, lane:2, catcher:2, tray:[], letters:[], particles:[], history:[],
    streak:0, combo:1, longestCombo:0, bestWord:'', bestPoints:0, elapsed:0,
    spawnClock:.35, sequence:'CAT', sequenceIndex:0, spawned:0, nextId:1,
    notice:'Catch letters. Make something wonderful.', noticeTime:4, shake:0,
    catchPop:0, muted:false, reducedMotion:false, endReason:'' };
}
export function startRound(s) {
  const fresh=createWorld(s.seed); fresh.mode='play'; fresh.muted=s.muted; fresh.reducedMotion=s.reducedMotion;
  Object.assign(s,fresh);
}
export function wordScore(length, golden=false, combo=1) { return length*length*10*(golden?2:1)*combo; }
export function feedback(s,text,tone='mint') { s.notice=text; s.noticeTone=tone; s.noticeTime=3.2; }
export function submitWord(s) {
  if(s.mode!=='play')return;
  if(!s.tray.length){feedback(s,'Catch at least 3 letters first.','gold'); return;}
  const word=s.tray.map(t=>t.char).join('');
  if(!isWord(word)) {
    s.hearts--;s.streak=0;s.combo=1;s.shake=.4;
    feedback(s,`${word} is not in the field guide. −1 heart`,'rose');s.tray=[];
    if(!s.hearts){s.mode='end';s.endReason='hearts';}
    return 'invalid';
  }
  s.streak++;s.combo=Math.min(3,s.streak);s.longestCombo=Math.max(s.longestCombo,s.combo);
  const golden=s.tray.some(t=>t.golden); const points=wordScore(word.length,golden,s.combo);
  s.score+=points;s.history.unshift({word,points,golden,combo:s.combo});
  if(points>s.bestPoints){s.bestPoints=points;s.bestWord=word;}
  feedback(s,`${word}  +${points}${golden?' · GOLD ×2':''}${s.combo>1?` · COMBO ×${s.combo}`:''}`);
  burst(s,450,575,16,golden);s.tray=[];
  if(s.score>=TARGET){s.mode='end';s.endReason='win';}
  return 'valid';
}
export function dropLetter(s) {
  if(s.mode==='play'&&s.tray.length){const t=s.tray.pop();feedback(s,`Dropped ${t.char} · make room for a better word.`,'gold');}
}
function burst(s,x,y,count,golden=false){for(let i=0;i<count;i++)s.particles.push({x,y,vx:(s.random()-.5)*170,vy:-60-s.random()*140,life:.7,golden});}
export function updateWorld(s,dt){
  if(s.mode!=='play')return;
  s.elapsed+=dt;s.time=Math.max(0,s.time-dt);s.shake=Math.max(0,s.shake-dt);s.catchPop=Math.max(0,s.catchPop-dt);s.noticeTime=Math.max(0,s.noticeTime-dt);
  s.catcher+=(s.lane-s.catcher)*Math.min(1,dt*20);
  for(const p of s.particles){p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=240*dt;}s.particles=s.particles.filter(p=>p.life>0);
  if(!s.time){s.mode='end';s.endReason='time';return;}
  const difficulty=Math.min(2,s.score/90);
  s.spawnClock-=dt;
  if(s.spawnClock<=0){
    if(s.sequenceIndex>=s.sequence.length){s.sequence=choose(s.random,['RAIN','SUN','CAT','DOG','STAR','WORD','GAME','SKY','SEA','TREE','BOOK','LOVE','FIRE','WIND']);s.sequenceIndex=0;}
    const char=s.sequence[s.sequenceIndex++];
    s.letters.push({id:s.nextId++,char,lane:Math.floor(s.random()*LANES),y:FIELD.y-25,golden:s.random()<.09});
    s.spawned++;s.spawnClock=1.45-difficulty*.24;
  }
  const retained=[];
  for(const letter of s.letters){
    const previous=letter.y;letter.y+=dt*(83+difficulty*24);
    if(previous<FIELD.catchY&&letter.y>=FIELD.catchY){
      if(letter.lane===s.lane&&s.tray.length<8){
        s.tray.push({char:letter.char,golden:letter.golden});s.catchPop=.22;
        burst(s,FIELD.x+(letter.lane+.5)*FIELD.w/5,FIELD.catchY,4,letter.golden);
        feedback(s,s.tray.length===8?'Tray full! Submit or drop a letter.':`${letter.golden?'Golden ':''}${letter.char} caught · ${s.tray.length}/8 letters`,letter.golden?'gold':'mint');
        s.onCatch?.(letter.golden);continue;
      }
    }
    if(letter.y>FIELD.catchY+45){s.streak=0;s.combo=1;feedback(s,`${letter.char} drifted away · combo reset`,'muted');continue;}
    retained.push(letter);
  }
  s.letters=retained;
}
