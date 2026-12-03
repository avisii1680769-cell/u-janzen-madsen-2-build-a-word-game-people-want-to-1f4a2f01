import { createWorld, startRound, updateWorld, submitWord, dropLetter } from './world.js';
import { createRenderer } from './render.js';
import { installInput } from './input.js';
import { createAudio } from './audio.js';
import { stageScreenshot } from './shots.js';
const canvas=document.querySelector('#game');
const params=new URLSearchParams(location.search);
const state=createWorld(Number(params.get('seed'))||1741);
const draw=createRenderer(canvas),sound=createAudio();
const shot=['start','play','end'].includes(params.get('shot'))?params.get('shot'):null;
if(shot)stageScreenshot(state,shot);
let staged=Boolean(shot),manual=false;
function catchSound(gold){sound(gold?'gold':'catch',state.muted);}
state.onCatch=catchSound;
const actions={
 start(){staged=false;startRound(state);state.onCatch=catchSound;sound('catch',state.muted);},
 submit(){staged=false;const result=submitWord(state);if(result)sound(result,state.muted);},
 drop(){staged=false;dropLetter(state);},
 pause(){if(state.mode==='play')state.mode='paused';else if(state.mode==='paused')state.mode='play';},
 mute(){state.muted=!state.muted;},
};
installInput(canvas,state,actions);
let last=performance.now();
function frame(now){const dt=Math.min(.05,(now-last)/1000);last=now;if(!manual&&!staged)updateWorld(state,dt);draw(state);requestAnimationFrame(frame);}
requestAnimationFrame(frame);
window.advanceTime=ms=>{manual=true;for(let t=0;t<ms;t+=1000/60)updateWorld(state,Math.min(1000/60,ms-t)/1000);draw(state);};
window.render_game_to_text=()=>JSON.stringify({coordinates:'1280x720; origin top-left; x right, y down',mode:state.mode,lane:state.lane,time:state.time,score:state.score,hearts:state.hearts,tray:state.tray,letters:state.letters,combo:state.combo,history:state.history,endReason:state.endReason,notice:state.notice,muted:state.muted});
// A local-only test hook exposes the same simulation used by normal play, never a second rules implementation.
if(params.has('test'))window.letterfall={state,actions,updateWorld,submitWord};
