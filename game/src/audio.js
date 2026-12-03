export function createAudio(){
  let context;
  return (kind,muted)=>{
    if(muted)return;
    try{
      context??=new (window.AudioContext||window.webkitAudioContext)();
      if(context.state==='suspended')context.resume();
      const notes=kind==='valid'?[523,659,784]:kind==='invalid'?[130,110]:kind==='gold'?[880,1175]:[440];
      notes.forEach((frequency,i)=>{const oscillator=context.createOscillator(),gain=context.createGain(),t=context.currentTime+i*.07;
        oscillator.type=kind==='invalid'?'triangle':'sine';oscillator.frequency.value=frequency;
        gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.07,t+.01);gain.gain.exponentialRampToValueAtTime(.001,t+.14);
        oscillator.connect(gain);gain.connect(context.destination);oscillator.start(t);oscillator.stop(t+.15);
      });
    }catch{/* Silent fallback on browsers without WebAudio. */}
  };
}
