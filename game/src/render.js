import { WIDTH, HEIGHT, FIELD, laneX, BUTTONS, TARGET } from './config.js';
const C={bg:'#11233a',panel:'#182e46',line:'#365069',ink:'#f6f0dc',muted:'#9cafbf',mint:'#a9e3c1',gold:'#f2c96b',rose:'#f09b96'};
export function createRenderer(canvas){
 const c=canvas.getContext('2d');
 function box(x,y,w,h,r=16,fill=C.panel,stroke){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=fill;c.fill();if(stroke){c.strokeStyle=stroke;c.lineWidth=1;c.stroke();}}
 function text(str,x,y,size=20,color=C.ink,font='sans-serif',weight=500,align='left'){c.fillStyle=color;c.font=`${weight} ${size}px ${font}`;c.textAlign=align;c.fillText(str,x,y);c.textAlign='left';}
 function line(x,y,x2,y2,color=C.line){c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.strokeStyle=color;c.lineWidth=1;c.stroke();}
 function pill(str,x,y,w,color=C.mint){box(x,y,w,30,15,'#253e4d');text(str,x+w/2,y+21,13,color,'sans-serif',700,'center');}
 function button(str,r,fill=C.mint){box(r.x,r.y+4,r.w,r.h,12,'#071a28');box(r.x,r.y,r.w,r.h,12,fill);text(str,r.x+r.w/2,r.y+r.h/2+7,20,C.bg,'sans-serif',800,'center');}
 function star(x,y,size,color){c.save();c.translate(x,y);c.fillStyle=color;c.beginPath();for(let i=0;i<8;i++){const a=i*Math.PI/4,r=i%2?size*.28:size;c.lineTo(Math.cos(a)*r,Math.sin(a)*r);}c.closePath();c.fill();c.restore();}
 function tile(char,x,y,size=56,golden=false,angle=0){c.save();c.translate(x,y);c.rotate(angle);if(golden){c.shadowColor=C.gold;c.shadowBlur=23;}box(-size/2,-size/2+5,size,size,10,'#071a28');box(-size/2,-size/2,size,size,10,golden?C.gold:C.ink);c.shadowBlur=0;text(char,0,size*.20,size*.59,C.bg,'Georgia',700,'center');if(golden)star(size*.35,-size*.36,5,C.bg);c.restore();}
 function background(){c.fillStyle=C.bg;c.fillRect(0,0,WIDTH,HEIGHT);for(let i=0;i<45;i++){const x=(i*197+31)%1280,y=(i*79+42)%720;c.globalAlpha=.15+(i%3)*.09;star(x,y,i%4===0?3:1.3,C.mint);}c.globalAlpha=1;line(48,111,1232,111);text('L E T T E R F A L L',50,73,25,C.ink,'Georgia',700);text('CATCH A LITTLE WONDER',352,71,11,C.mint,'sans-serif',700);text('01 / THE WORD GARDEN',50,690,12,C.muted,'monospace');text('NO DOWNLOADS. JUST LETTERS.',1230,690,11,C.muted,'monospace',500,'right');}
 function chrome(s){button(s.mode==='paused'?'▶':'Ⅱ',BUTTONS.pause,'#cbd9d6');button(s.muted?'♪ ×':'♪',BUTTONS.mute,s.muted?C.line:C.gold);text('P / ESC',1123,104,10,C.muted,'monospace',500,'center');text('M',1200,104,10,C.muted,'monospace',500,'center');}
 function field(s){
  text('THE LETTER RAIN',55,144,12,C.muted,'monospace',700);text('MOVE TO CATCH  ↓',854,144,12,C.mint,'monospace',600,'right');
  box(54,164,806,367,18,'#142a40',C.line);
  for(let i=0;i<5;i++){if(i===s.lane)box(57+i*161.2,167,156,360,12,'#203e4c');if(i>0){c.setLineDash([3,9]);line(54+i*161.2,178,54+i*161.2,505,'#355068');c.setLineDash([]);}text(String(i+1).padStart(2,'0'),laneX(i),193,11,C.muted,'monospace',500,'center');}
  for(const t of s.letters){if(t.y>193&&t.y<525){line(laneX(t.lane),t.y-62,laneX(t.lane),t.y-38,t.golden?'#a88b4c':'#496277');tile(t.char,laneX(t.lane),t.y,56,t.golden,Math.sin(t.id*2)*.05);}}
  const cx=laneX(s.catcher);const pop=s.reducedMotion?0:s.catchPop*15;
  box(cx-59,FIELD.catchY+7,118,16+pop,8,C.mint);box(cx-67,FIELD.catchY-6,12,24,4,C.mint);box(cx+55,FIELD.catchY-6,12,24,4,C.mint);text('CATCHER',cx,FIELD.catchY+20,9,C.bg,'monospace',800,'center');
  text('YOUR WORD',55,556,12,C.muted,'monospace',700);text(`${s.tray.length} / 8`,628,556,12,C.muted,'monospace',500,'right');
  c.save();if(s.shake>0&&!s.reducedMotion)c.translate(Math.sin(s.elapsed*75)*s.shake*12,0);
  for(let i=0;i<8;i++){const x=87+i*72;if(s.tray[i])tile(s.tray[i].char,x,600,58,s.tray[i].golden);else{box(x-29,571,58,58,10,'#192e42',C.line);text('·',x,609,22,C.line,'sans-serif',500,'center');}}
  c.restore();button('SUBMIT ↵',BUTTONS.submit,s.tray.length>=3?C.mint:'#829d98');
  const notice=s.noticeTime>0?s.notice:'Let unwanted letters fall. Catch your next word.';
  text(notice,55,657,17,C[s.noticeTone]||C.mint,'sans-serif',600);
  for(const p of s.particles){c.globalAlpha=Math.max(0,p.life/.7);star(p.x,p.y,4,p.golden?C.gold:C.mint);}c.globalAlpha=1;
 }
 function sidebar(s){
  box(890,134,342,148,18,'#20394b',C.line);text('POINTS',914,164,12,C.muted,'monospace',700);text(String(s.score).padStart(3,'0'),912,229,58,C.ink,'Georgia',700);text('/ 150',1040,228,23,C.muted,'Georgia');
  box(914,249,293,7,4,'#102538');box(914,249,293*Math.min(1,s.score/TARGET),7,4,C.mint);
  box(890,298,162,100,16);box(1067,298,165,100,16);text('TIME LEFT',910,326,11,C.muted,'monospace',700);text(`${Math.ceil(s.time)}s`,910,374,35,s.time<20?C.rose:C.ink,'Georgia',700);text('HEARTS',1086,326,11,C.muted,'monospace',700);text('♥'.repeat(s.hearts)+'♡'.repeat(3-s.hearts),1085,372,31,C.rose);
  pill(`COMBO ×${s.combo}`,891,415,151);pill('GOLD ×2',1058,415,173,C.gold);
  text('WORDS HARVESTED',893,480,12,C.muted,'monospace',700);line(893,495,1229,495);
  if(!s.history.length){text('Your first word starts here.',893,527,17,C.muted);text('Try CAT, SUN or RAIN.',893,553,15,C.mint);}
  s.history.slice(0,3).forEach((h,i)=>{text(h.word,893,527+i*33,21,C.ink,'Georgia',700);text(`+${h.points}${h.golden?' ★':''}`,1227,527+i*33,18,h.golden?C.gold:C.mint,'monospace',700,'right');});
  text('← → / A D / MOUSE   move',893,619,12,C.muted,'monospace');text('↵ submit   ⌫ drop   R restart',893,642,12,C.muted,'monospace');
 }
 function start(){
  pill('A SMALL GAME OF SKY & SPELLING',94,145,310);
  text('Letterfall',87,278,102,C.ink,'Georgia',700);text('Good words don’t grow on trees.',94,328,23,C.ink);text('They fall from the sky.',94,365,23,C.mint);
  tile('C',123,458,65,false,-.12);tile('A',210,442,65,true,.06);tile('T',298,458,65,false,.14);text('CATCH. SPELL. BLOOM.',94,527,13,C.muted,'monospace',700);
  button('LET IT RAIN   ↵',BUTTONS.start);text('150 POINTS  ·  90 SECONDS  ·  3 HEARTS',94,658,13,C.muted,'monospace');
  box(650,146,582,493,22,'#1d3549',C.line);text('A little field guide',686,193,30,C.ink,'Georgia',700);
  const rows=[['01','CATCH THE LETTERS','Move your tray across five lanes.','Caught letters join your word, in order.'],['02','MAKE A WORD','Submit 3–8 letters. Score length² × 10.','A wrong word costs a heart and clears the tray.'],['★','CATCH THE GOLD','A golden letter doubles the whole word.','Chain words without missing for ×2 / ×3.']];
  rows.forEach((r,i)=>{let y=239+i*103; text(r[0],686,y+10,21,i===2?C.gold:C.mint,'Georgia',700);text(r[1],733,y+7,14,i===2?C.gold:C.mint,'sans-serif',800);text(r[2],733,y+34,17,C.ink);text(r[3],733,y+58,15,C.muted);});
  line(686,536,1194,536);text('← → / A D / mouse  move    Enter  submit',686,568,15,C.ink,'monospace');text('Backspace  drop    P / Esc  pause    M  mute',686,596,14,C.muted,'monospace');text('R  restart    V  gentle motion    F  fullscreen',686,620,13,C.muted,'monospace');
 }
 function end(s){
  const win=s.endReason==='win';pill(win?'THE FORECAST: WONDERFUL':'EVERY CLOUD HAS A NEXT ROUND',440,145,400,win?C.mint:C.gold);
  text(win?'A word of wonder.':'Let’s catch another.',640,245,65,C.ink,'Georgia',700,'center');
  text(win?'You turned a little letter rain into a winning harvest.':s.endReason==='time'?'Time drifted away. Reach 150 points in your next rain.':'Three hearts spent. A fresh sky is waiting for you.',640,293,21,C.muted,'sans-serif',500,'center');
  const cells=[['FINAL SCORE',String(s.score)],['BEST WORD',s.bestWord||'—'],['WORDS FOUND',String(s.history.length)],['TOP COMBO',`×${s.longestCombo||1}`]];
  cells.forEach((v,i)=>{const x=114+i*267;box(x,339,250,151,17,'#20394b',C.line);text(v[0],x+125,377,12,C.muted,'monospace',700,'center');text(v[1],x+125,443,v[1].length>6?33:45,i===1?C.gold:C.ink,'Georgia',700,'center');});
  text(s.history.slice().reverse().map(h=>`${h.word}  +${h.points}${h.golden?' ★':''}`).join('     →     ')||'Catch a CAT, chase the SUN, make it RAIN.',640,530,19,C.mint,'monospace',600,'center');
  button('ANOTHER RAIN   ↵',BUTTONS.restart);text('R to restart · Golden letters double your whole word',640,656,15,C.muted,'sans-serif',500,'center');
 }
 return s=>{background();chrome(s);if(s.mode==='start')start();else if(s.mode==='end')end(s);else{field(s);sidebar(s);if(s.mode==='paused'){c.fillStyle='#081626d9';c.fillRect(0,118,1280,550);box(400,248,480,235,20,C.panel,C.line);text('A passing cloud.',640,315,43,C.ink,'Georgia',700,'center');text('Your letters can wait.',640,360,21,C.muted,'sans-serif',500,'center');text('P / Esc / Enter / click to resume',640,422,17,C.mint,'monospace',600,'center');}}
 };
}
