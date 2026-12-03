import { startRound } from './world.js';
export function stageScreenshot(s,name){
 if(name==='start'){s.mode='start';return;}
 if(!['play','end'].includes(name))return;
 startRound(s);s.score=90;s.time=67;s.elapsed=23;s.streak=1;s.combo=1;s.longestCombo=1;s.bestWord='CAT';s.bestPoints=90;
 s.history=[{word:'CAT',points:90,golden:false,combo:1}];s.lane=3;s.catcher=3;
 s.tray=[{char:'R',golden:false},{char:'A',golden:false},{char:'I',golden:true}];
 s.letters=[{id:1,char:'N',lane:3,y:410,golden:false},{id:2,char:'E',lane:0,y:285,golden:false},{id:3,char:'S',lane:2,y:236,golden:false},{id:4,char:'T',lane:4,y:339,golden:true},{id:5,char:'O',lane:1,y:386,golden:false}];
 s.notice='Catch N → RAIN = 640 pts with gold + combo!';s.noticeTone='gold';s.noticeTime=8;
 if(name==='end'){
  s.mode='end';s.endReason='win';s.score=730;s.time=65;s.tray=[];s.bestWord='RAIN';s.bestPoints=640;s.combo=2;s.longestCombo=2;
  s.history.unshift({word:'RAIN',points:640,golden:true,combo:2});
 }
}
