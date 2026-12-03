import { BUTTONS, FIELD } from './config.js';
export function installInput(canvas,s,actions){
  const inside=(p,r)=>p.x>=r.x&&p.x<=r.x+r.w&&p.y>=r.y&&p.y<=r.y+r.h;
  const position=e=>{const r=canvas.getBoundingClientRect();return{x:(e.clientX-r.left)*1280/r.width,y:(e.clientY-r.top)*720/r.height};};
  canvas.addEventListener('pointermove',e=>{const p=position(e);if(s.mode==='play'&&p.x>=FIELD.x&&p.x<=FIELD.x+FIELD.w)s.lane=Math.max(0,Math.min(4,Math.floor((p.x-FIELD.x)/(FIELD.w/5))));});
  canvas.addEventListener('pointerdown',e=>{canvas.focus();const p=position(e);
    if(inside(p,BUTTONS.mute))actions.mute();
    else if(inside(p,BUTTONS.pause))actions.pause();
    else if(s.mode==='start'&&inside(p,BUTTONS.start))actions.start();
    else if(s.mode==='end'&&inside(p,BUTTONS.restart))actions.start();
    else if(s.mode==='paused')actions.pause();
    else if(s.mode==='play'&&inside(p,BUTTONS.submit))actions.submit();
  });
  window.addEventListener('keydown',e=>{
    const key=e.key.toLowerCase();
    if(['arrowleft','arrowright','backspace','enter',' ','escape'].includes(key))e.preventDefault();
    if(e.repeat)return;
    if(key==='m')actions.mute();
    else if(key==='p'||key==='escape')actions.pause();
    else if(key==='r')actions.start();
    else if(key==='v'){s.reducedMotion=!s.reducedMotion;}
    else if(key==='f'){if(document.fullscreenElement)document.exitFullscreen?.();else canvas.requestFullscreen?.();}
    else if(key==='enter'){if(s.mode==='start'||s.mode==='end')actions.start();else if(s.mode==='paused')actions.pause();else actions.submit();}
    else if(key==='backspace')actions.drop();
    else if(s.mode==='play'&&(key==='arrowleft'||key==='a'))s.lane=Math.max(0,s.lane-1);
    else if(s.mode==='play'&&(key==='arrowright'||key==='d'))s.lane=Math.min(4,s.lane+1);
  });
}
