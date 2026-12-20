'use strict';
(()=>{
  // Shared alert engine. Uses an unlocked AudioContext and timestamp-scheduled
  // notes, rather than setTimeout for individual beeps.
  const patterns={
    prepare:[[500,.13,0],[500,.13,.24],[620,.16,.48]],
    work:[[1040,.12,0],[1320,.19,.2]],
    rest:[[380,.55,0]],
    station:[[660,.12,0],[880,.12,.18],[1170,.22,.36]],
    end:[[523,.16,0],[659,.16,.2],[784,.16,.4],[1047,.42,.6]],
    strength:[[950,.18,0],[950,.18,.29]],
    workCount:[[880,.08,0]],restCount:[[440,.09,0]],prepCount:[[620,.1,0]]
  };
  const speech={prepare:'Get ready',work:'Work',rest:'Rest',station:'Next exercise',end:'Workout complete',strength:'Rest complete. Next set'};
  const vibrations={prepare:[70,70,70],work:[80,70,120],rest:[300],station:[80,60,80,60,150],end:[100,70,100,70,250],strength:[120,100,120]};
  let ctx,playing=[],lastKey='';
  function settings(){
    if(!state.alerts){
      const legacy=state.conditioning?.active?.prefs||state.conditioning?.prefs?.Gym||state.conditioning?.prefs?.Home||{};
      state.alerts={mode:legacy.sound===false?'Silent':'Beeps',volume:80,vibration:!!legacy.vibration};
    }
    const s=state.alerts;
    if(!['Beeps','Voice','Both','Silent'].includes(s.mode))s.mode='Beeps';
    s.volume=Number.isFinite(+s.volume)?Math.max(0,Math.min(100,+s.volume)):80;
    s.vibration=!!s.vibration;
    return s;
  }
  function unlock(){
    try{if(!ctx||ctx.state==='closed')ctx=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state!=='running')ctx.resume().catch(()=>{});}catch{}
  }
  function stop(){
    for(const o of playing){try{o.stop()}catch{}}
    playing=[];
    try{window.speechSynthesis?.cancel()}catch{}
    try{navigator.vibrate?.(0)}catch{}
  }
  function tone(kind,volume){
    if(!ctx||!volume)return;
    const start=ctx.currentTime+.025;
    for(const [freq,length,offset] of patterns[kind]||[]){
      try{
        const o=ctx.createOscillator(),g=ctx.createGain(),at=start+offset,level=volume/100*.21;
        o.type='sine';o.frequency.value=freq;
        o.connect(g);g.connect(ctx.destination);
        g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(level,at+.009);
        g.gain.setValueAtTime(level,at+length-.018);g.gain.linearRampToValueAtTime(0,at+length);
        o.onended=()=>{playing=playing.filter(x=>x!==o);try{o.disconnect();g.disconnect()}catch{}};
        playing.push(o);o.start(at);o.stop(at+length+.01);
      }catch{}
    }
  }
  function signal(kind,detail='',key=''){
    if(key&&key===lastKey)return;
    lastKey=key;
    const s=settings(),count=kind.endsWith('Count');
    // Prevent overlapping transition sounds or queued voice announcements.
    if(!count)stop();
    if(s.mode==='Silent'){if(s.vibration&&!count){try{navigator.vibrate?.(vibrations[kind]||[100])}catch{}}return;}
    const speak=s.mode==='Voice'||s.mode==='Both';
    let voiceOK=false;
    if(speak&&s.volume&&'speechSynthesis'in window&&'SpeechSynthesisUtterance'in window){
      let words=count?(s.mode==='Voice'?String(detail):''):(speech[kind]||'');
      if(kind==='station'&&detail)words='Next: '+detail+'. Work';
      if(words){try{const u=new SpeechSynthesisUtterance(words);u.lang='en-GB';u.rate=1.05;u.volume=s.volume/100;window.speechSynthesis.cancel();window.speechSynthesis.speak(u);voiceOK=true;}catch{}}
      else voiceOK=true;
    }
    if(s.mode==='Beeps'||s.mode==='Both'||(s.mode==='Voice'&&!voiceOK))tone(kind,s.volume);
    if(s.vibration&&!count){try{navigator.vibrate?.(vibrations[kind]||[100])}catch{}}
  }
  function renderSettings(){
    const s=settings();
    $('alertMode').value=s.mode;$('alertVolume').value=s.volume;$('alertVolumeLabel').textContent=s.volume+'%';$('alertVibration').checked=s.vibration;
  }
  window.fbrAlerts={unlock,signal,stop,settings,renderSettings};
  window.fbrUnlock=unlock;
  for(const k of ['alertMode','alertVolume','alertVibration'])$(k).addEventListener('input',()=>{
    const s=settings();s.mode=$('alertMode').value;s.volume=+$('alertVolume').value;s.vibration=$('alertVibration').checked;$('alertVolumeLabel').textContent=s.volume+'%';save();
  });
  document.querySelectorAll('[data-alert-test]').forEach(b=>b.addEventListener('click',()=>{
    unlock();signal(b.dataset.alertTest,b.dataset.alertTest==='station'?'Farmer’s carry':'');
  }));
  renderSettings();
})();
