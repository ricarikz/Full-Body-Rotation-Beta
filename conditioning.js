'use strict';
(()=>{
const root=$('hiitRoot'),dialog=$('exerciseGuide');
const eq={Home:['Bodyweight','Dumbbells','Step bench','Exercise mat'],Gym:['Bodyweight','Dumbbells','Kettlebells','Sled push/pull','Wall balls','Slam balls','Plyometric box','Sandbags','Rowing machine','Exercise bike','SkiErg','Treadmill']};
const spaces=['Small stationary space','Open floor space','Functional training track','Suitable wall ball target'];
const slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-');
const library=new Map();
function add(name,category,equipment,space,impact,technical,unit,instructions,muscles,pattern=category){let x={id:slug(name),name,aliases:[],category,equipment,space,impact,difficulty:technical?'Intermediate':'Beginner',technical,units:[unit,'time',...(equipment.some(e=>e!=='Bodyweight')?['weight']:[])],unit,target:unit==='distance'?20:unit==='time'?30:8,instructions:instructions.split('|'),primary:muscles,secondary:'Trunk stabilisers',pattern,cues:'Keep control and breathe steadily.',mistakes:'Rushing or continuing after technique deteriorates.',safety:technical?'Practise while fresh before using in intervals.':'Stop if pain, dizziness or unusual breathlessness occurs.',easier:[],substitutions:[],skill:{level:null,holdSeconds:null,milestones:[]}};library.set(x.id,x);return x;}
const B='Bodyweight',D='Dumbbells',S=spaces[0],O=spaces[1],T=spaces[2],W=spaces[3];
const rows=[
['Burpees','Full-body conditioning',B,S,'mixed',0,'reps','Squat and place hands down|Step or jump feet back into plank|Return feet and stand','Legs, chest'],
['Step-back burpees','Full-body conditioning',B,S,'low',0,'reps','Place hands on floor|Step back one foot at a time|Step forward and stand','Legs, chest'],
['Frog jumps','Explosive power',B,T,'mixed',1,'reps','Squat comfortably|Jump forward a short distance|Land softly and reset','Quads, glutes'],
['Mountain climbers','Core conditioning',B,S,'low',0,'reps','Start in high plank|Draw alternating knees forward|Keep hips steady','Abdominals, shoulders'],
['Lateral skater jumps','Speed and agility',B,O,'mixed',1,'reps','Hop sideways|Land softly on one leg|Regain balance before switching','Glutes, quads'],
['Fast feet','Speed and agility',B,S,'mixed',0,'time','Bend knees slightly|Take quick short steps in place|Keep breathing','Calves, quads'],
['Dumbbell thrusters','Loaded conditioning',D,S,'low',1,'reps','Hold weights at shoulders|Squat with control|Stand and press overhead','Quads, shoulders'],
['Alternating step-ups','Loaded conditioning','Step bench',S,'low',0,'reps','Use a stable step|Plant whole foot|Stand and lower slowly, alternating legs','Quads, glutes'],
["Dumbbell farmer’s march",'Loaded carries',D,S,'low',0,'time','Hold weights at sides|Stand tall|March slowly without leaning','Grip, trunk'],
['Standing cross-body knee drives','Low-impact cardio',B,S,'low',0,'reps','Stand tall|Raise knee toward opposite elbow|Alternate with control','Hip flexors, abdominals'],
['Squat jumps','Explosive power',B,S,'mixed',1,'reps','Squat shallowly|Jump gently|Land softly and reset','Quads, glutes'],
['Dumbbell clean and press','Loaded conditioning',D,S,'low',1,'reps','Hinge with weights close|Drive hips and bring weights to shoulders|Press overhead with control','Glutes, shoulders'],
['Bear crawl','Core conditioning',B,O,'low',0,'distance','Start on hands and toes|Lift knees slightly|Move opposite hand and foot together','Core, shoulders'],
['Dumbbell reverse lunges','Loaded conditioning',D,S,'low',0,'reps','Hold weights at sides|Step backward|Drive through front foot to stand','Quads, glutes'],
['Burpee broad jumps','Explosive power',B,T,'mixed',1,'reps','Perform a controlled burpee|Jump forward a short distance|Land softly and reset','Legs, chest'],
['Sled push','Loaded conditioning','Sled push/pull',T,'low',0,'distance','Set a manageable load|Brace and grip handles|Walk forward with short steady steps','Quads, glutes'],
['Sled pull','Loaded conditioning','Sled push/pull',T,'low',1,'distance','Check rope and lane are clear|Brace and pull hand over hand|Keep rope away from feet','Back, legs'],
['Kettlebell swings','Posterior chain','Kettlebells',S,'low',1,'reps','Hinge with bell between legs|Drive hips forward|Let bell float to chest height','Glutes, hamstrings'],
["Farmer’s carry",'Loaded carries',D,O,'low',0,'distance','Hold weights at sides|Walk tall with short steps|Set weights down carefully','Grip, trunk'],
['Track jog','Low-impact cardio',B,T,'mixed',0,'distance','Check lane is clear|Jog at a sustainable pace|Slow to walk as needed','Legs'],
['Wall balls','Loaded conditioning','Wall balls',W,'low',1,'reps','Hold ball at chest|Squat then drive up to toss at target|Catch softly and reset','Quads, shoulders'],
['Ball slams','Full-body conditioning','Slam balls',S,'low',1,'reps','Use a non-bouncing slam ball|Raise overhead with clearance|Slam down and squat to retrieve','Core, shoulders'],
['Weighted walking lunges','Loaded conditioning',D,T,'low',0,'distance','Hold weights at sides|Step forward and lower|Stand and alternate legs','Quads, glutes'],
['Shuttle runs','Speed and agility',B,T,'mixed',1,'distance','Mark a clear lane|Run at controlled pace|Slow before turning','Legs'],
['March in place','Low-impact cardio',B,S,'low',0,'time','Stand tall|Alternate knee lifts|Swing arms gently','Legs'],
['Bodyweight squat','Loaded conditioning',B,S,'low',0,'reps','Feet comfortably apart|Sit down between hips|Stand through whole foot','Quads, glutes'],
['Stationary bear plank','Core conditioning',B,S,'low',0,'time','Hands under shoulders|Lift knees slightly|Hold without arching back','Core, shoulders'],
['Dumbbell RDL','Posterior chain',D,S,'low',0,'reps','Hold weights close|Hinge hips backward|Stand by squeezing glutes','Hamstrings, glutes'],
['Loaded step-ups','Loaded conditioning',[D,'Plyometric box'],S,'low',0,'reps','Use a stable low box|Step up through whole foot|Lower slowly','Quads, glutes'],
['Rowing machine','Low-impact cardio','Rowing machine',S,'low',0,'distance','Push with legs|Lean slightly and pull handle|Return arms, torso, then legs','Legs, back'],
['Exercise bike','Low-impact cardio','Exercise bike',S,'low',0,'time','Adjust seat|Pedal smoothly|Use manageable resistance','Legs'],
['SkiErg','Low-impact cardio','SkiErg',S,'low',0,'distance','Grip handles high|Hinge and pull down|Return with control','Back, core'],
['Treadmill walk','Low-impact cardio','Treadmill',S,'low',0,'time','Attach safety clip|Start slowly|Walk without holding rails if stable','Legs'],
['Box step-ups','Loaded conditioning','Plyometric box',S,'low',0,'reps','Check box stability|Step up fully|Step down slowly','Quads, glutes'],
['Sandbag carry','Loaded carries','Sandbags',O,'low',0,'distance','Hug bag close|Walk upright|Set down with control','Grip, trunk'],
['Box jumps','Explosive power','Plyometric box',S,'mixed',1,'reps','Use a low stable box|Jump and land softly|Step down and reset','Quads, glutes']];
for(const [n,c,e,s,i,t,u,g,m] of rows)add(n,c,Array.isArray(e)?e:[e],[s],i,!!t,u,g,m);
for(const x of GYM_LIBRARY){if(!library.has(slug(x.name)))add(x.name,'Strength',[x.equipment==='Dumbbell'?D:x.equipment],[S],'low',false,'reps',x.tip,({'Squat / lunge':'Quads, glutes','Hip hinge':'Hamstrings, glutes','Upper-body push':'Chest, shoulders, triceps','Upper-body pull':'Back, biceps','Core':'Abdominals'})[x.pattern],x.pattern)}
for(const day of ['A','B','C'])for(const x of allExercises(day))if(!library.has(slug(x.name)))add(x.name,'Strength',[D],[S],'low',false,'reps','Use the prescribed movement with a controlled range|Keep a stable position and breathe|Stop before form deteriorates',x.group,x.group);
for(const [name,g] of Object.entries(window.fbrGuides||{})){
  const x=library.get(slug(name));if(!x)continue;
  x.equipment=g[0].split(', ');x.primary=g[1];x.instructions=g[2].split('|');x.cues=g[3];x.mistakes=g[4];x.easier=[g[5]];x.safety='Choose a manageable load and range; stop if a movement causes pain.';
}
for(const [name,alternatives] of Object.entries(window.fbrAlternatives||{})){const x=library.get(slug(name));if(x){x.substitutions=alternatives.map(slug);x.easier=alternatives.filter(n=>library.get(slug(n))?.impact==='low');}}
const presets={H1:['Athletic Conditioning',[0,2,3,4,5]],H2:['Functional Strength & Cardio',[6,7,8,9,1]],H3:['Full-Body Power',[10,11,12,13,0]],G1:['HYROX Endurance',[14,15,17,18,19]],G2:['Functional Power',[20,16,21,17,0]],G3:['Athletic Conditioning',[2,15,22,18,23]]};
function data(){
  const c=state.conditioning??={};
  for(const k of ['history','templates','skills'])if(!Array.isArray(c[k]))c[k]=[];
  for(const k of ['prefs','familiarity'])if(!c[k]||typeof c[k]!=='object')c[k]={};
  c.active??=null;return c;
}
const defaults={location:'Gym',minutes:15,entry:'Quick Start',mode:'Station',format:'30/30',work:30,rest:30,rounds:3,impact:'low',intensity:'Moderate',newExercises:false,equipment:[B,D],space:[S],sound:true,vibration:false};let p={...defaults},plan=[],linked=null,title='Quick Start',guideOpen=false,wake=null;
const formats={Circuit:['30/30','40/20','Custom intervals','AMRAP','EMOM','Fixed rounds'],Station:['30/30','40/20','Custom intervals','EMOM','Fixed rounds'],Freestyle:['30/30','40/20','Custom intervals','Flexible countdown']};
const get=k=>library.get(k),active=()=>data().active, isTimed=f=>['30/30','40/20','Custom intervals','EMOM'].includes(f);
function eligible(x,auto=false){return !!x&&x.category!=='Strength'&&x.equipment.every(e=>p.equipment.includes(e))&&x.space.every(s=>p.space.includes(s))&&(p.impact!=='low'||x.impact==='low')&&(!auto||(!x.technical||data().familiarity[x.id]==='Familiar')&&(p.newExercises||['Familiar','Learning'].includes(data().familiarity[x.id])))&&(!auto||x.name!=='Box jumps')}
function choices(original,auto=false){return [...library.values()].filter(x=>eligible(x,auto)&&x.id!==original?.id).sort((a,b)=>score(b)-score(a));function score(x){return (original?.substitutions?.includes(x.id)?30:0)+(x.category===original?.category?10:0)+(data().familiarity[x.id]==='Familiar'?4:0)+(x.impact==='low'?1:0)-(x.technical&&data().familiarity[x.id]!=='Familiar'?8:0)}}
function item(x){return {id:x.id,reps:x.unit==='reps'?x.target:'',distance:x.unit==='distance'?x.target:'',seconds:x.unit==='time'?x.target:'',weight:''}}
function generate(){let pool=choices(null,true).sort((a,b)=>Number(data().familiarity[b.id]==='Familiar')-Number(data().familiarity[a.id]==='Familiar')||Number(b.equipment.some(e=>e!==B))-Number(a.equipment.some(e=>e!==B))),used=new Set();plan=[];for(let x of pool){if(used.has(x.category))continue;if(x.impact==='mixed'&&plan.some(y=>get(y.id).impact==='mixed'))continue;plan.push(item(x));used.add(x.category);if(plan.length===(p.intensity==='Challenging'?5:4))break}title='Quick Start';if(!plan.length)toast('Mark exercises familiar or enable Include new exercises');render()}
const opt=(arr,v)=>arr.map(x=>`<option ${String(x)===String(v)?'selected':''}>${esc(x)}</option>`).join('');
const btn=(action,label,cls='secondary')=>`<button class="${cls}" data-h="${action}">${label}</button>`;
function pref(){data().prefs[p.location]={...p};save()}
function setup(){return `<div class="panel"><div class="two"><label class="field">Location<select data-p="location">${opt(['Home','Gym'],p.location)}</select></label><label class="field">Minutes<select data-p="minutes">${opt([10,15,20],p.minutes)}</select></label></div><label class="field">Start option<select data-p="entry">${opt(['Quick Start','Preset Finishers','Custom Builder','Freestyle'],p.entry)}</select></label><div class="two"><label class="field">Mode<select data-p="mode">${opt(Object.keys(formats),p.mode)}</select></label><label class="field">Timing<select data-p="format">${opt(formats[p.mode],p.format)}</select></label></div><details><summary>Equipment, space & preferences</summary><h4>Equipment</h4><div class="hi-chips">${eq[p.location].map(e=>`<label class="hi-check"><input type="checkbox" data-e="${esc(e)}" ${p.equipment.includes(e)?'checked':''}>${esc(e)}</label>`).join('')}</div><h4>Space</h4><div class="hi-chips">${spaces.map(e=>`<label class="hi-check"><input type="checkbox" data-s="${esc(e)}" ${p.space.includes(e)?'checked':''}>${esc(e)}</label>`).join('')}</div><label class="field">Impact<select data-p="impact">${opt(['low','mixed'],p.impact)}</select></label><label class="field">Intensity<select data-p="intensity">${opt(['Moderate','Challenging'],p.intensity)}</select></label>${['newExercises'].map(k=>`<label class="hi-check"><input type="checkbox" data-p="${k}" ${p[k]?'checked':''}>${{newExercises:'Include new exercises',sound:'Sound alerts',vibration:'Vibration'}[k]}</label>`).join('')}<div class="two">${[...(p.format==='Custom intervals'?['work','rest']:[]),...(p.mode==='Station'||p.format==='Fixed rounds'?['rounds']:[])].map(k=>`<label class="field">${k}<input type="number" min="1" max="300" data-p="${k}" value="${p[k]}"></label>`).join('')}</div></details><p class="hint">Timer sounds can be changed in Settings. Keep effort controlled after lifting. Practise technical movements while fresh; avoid jumping when fatigued.</p>${p.entry==='Quick Start'?btn('generate','Generate routine','primary'):''}${p.entry==='Preset Finishers'?Object.entries(presets).filter(([k])=>k.startsWith(p.location[0])).map(([k,v])=>btn('preset:'+k,k+' · '+v[0])).join(''):''}${data().templates.map((t,i)=>btn('template:'+i,esc(t.name))).join('')}</div>`}
function editor(){return `<div class="panel"><h3>${esc(title)}</h3>${plan.map((x,i)=>`<div class="hi-item"><b>${esc(get(x.id)?.name)}</b> ${eligible(get(x.id))?'':'<small>Unavailable — swap or remove</small>'}<div class="hi-actions">${btn('guide:'+x.id,'ⓘ Guide')}${btn('up:'+i,'↑')}${btn('down:'+i,'↓')}${btn('remove:'+i,'Remove')}</div><div class="hi-targets">${fields(x).map(k=>`<label>${k}<input type="number" min="0" data-i="${i}" data-k="${k}" value="${esc(x[k])}"></label>`).join('')}</div></div>`).join('')}<label class="field">Add available exercise<select id="hiAdd">${choices().map(x=>`<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select></label>${btn('add','+ Add')}${btn('preview','Preview all')}${btn('templateSave','Save routine')}${btn('start','Start finisher','primary')}</div>`}
function render(){let a=active(),opened=[...root.querySelectorAll('details')].map(d=>d.open),y=window.scrollY;root.innerHTML=a?activeMarkup(a):setup()+editor();root.querySelectorAll('details').forEach((d,i)=>d.open=!!opened[i]);window.scrollTo(0,y);}
function fields(x){let ex=get(x?.id);return ['reps','distance','seconds','weight'].filter(k=>ex?.units.includes(k==='seconds'?'time':k)&& (k!=='seconds'||ex.unit==='time') && (k!=='weight'||ex.equipment.some(e=>[D,'Kettlebells','Sled push/pull','Wall balls','Slam balls','Sandbags'].includes(e))));}
// Active elapsed excludes preparation and paused time. All countdowns use timestamps.
const PREP=5000;
function isPrep(a){return a.phase==='prepare'}
function elapsed(a,now=Date.now()){return Math.min(a.cap,Math.max(0,a.elapsed+(a.running&&!isPrep(a)?Math.max(0,now-a.since):0)))}
function prepRemaining(a,now=Date.now()){return Math.max(0,(a.prepRemaining??PREP)-(a.running?Math.max(0,now-a.since):0))}
function pause(a,quiet=false){
  if(isPrep(a))a.prepRemaining=prepRemaining(a);
  else a.elapsed=elapsed(a);
  a.running=false;a.checkpoint=a.elapsed;a.prepCheckpoint=a.prepRemaining;
  if(!quiet)window.fbrAlerts.stop();
  save();
}
function resume(a){
  if(a.finished||a.running||a.elapsed>=a.cap)return;
  window.fbrAlerts.unlock();a.since=Date.now();a.running=true;a.waiting=false;
  a.checkpoint=a.elapsed;a.prepCheckpoint=a.prepRemaining;save();requestWake();
  if(!isPrep(a)&&a.phase==='work')window.fbrAlerts.signal('work');
}
function phaseLength(a){return a.phase==='rest'?a.rest:a.work}
function current(a){return a.plan[a.index]}
function nextIndex(a){return a.mode==='Station'&&a.stationCount+1<a.roundTarget?a.index:(a.index+1)%a.plan.length}
function advance(a){
  if(a.mode==='Station'){a.stationCount++;if(a.stationCount>=a.roundTarget){a.stationCount=0;a.index++;if(a.index>=a.plan.length){a.index=0;a.round++;if(a.format==='Fixed rounds'){end(a);return false}}}}
  else if(a.mode==='Freestyle'){a.index=(a.index+1)%a.plan.length;}
  else {a.index++;if(a.index>=a.plan.length){a.index=0;a.round++;if(a.format==='Fixed rounds'&&a.round>a.roundTarget){end(a);return false}}}
  return true;
}
function record(a,status){
  const x=current(a);if(x)a.logs.push({...x,name:get(x.id)?.name||x.id,status,at:elapsed(a),round:a.round,station:a.index+1});
}
function cue(kind,detail='',key=''){window.fbrAlerts.signal(kind,detail,key)}
function beginWork(a,at,changed=false){
  a.phase='work';a.phaseAt=at;
  if(guideOpen||!eligible(get(current(a)?.id))){
    a.elapsed=at;a.running=false;a.waiting=true;a.checkpoint=at;save();return;
  }
  a.emomDone=false;if(a.running)cue(changed?'station':'work',get(current(a)?.id)?.name);
  save();
}
function transition(a,at){
  if(a.phase==='work'){
    if(!a.emomDone)record(a,'interval elapsed');
    if(a.format==='EMOM'){a.emomDone=false;const before=a.index;if(!advance(a))return;beginWork(a,at,before!==a.index)}
    else {a.phase='rest';a.phaseAt=at;cue('rest');save()}
  }else{
    const before=a.index;if(!advance(a))return;beginWork(a,at,before!==a.index);
  }
}
let lastBeep='',lastCheckpoint=0;
function tick(){
  const a=active();if(!a||a.finished)return;
  const now=Date.now();
  if(isPrep(a)){
    let left=prepRemaining(a,now);
    if(a.running&&left===0){
      // Preparation never counts as work. If the app was suspended, wait rather than silently starting.
      const late=now-a.since-(a.prepRemaining??PREP);
      a.phase='work';a.phaseAt=0;a.elapsed=0;a.since=now;a.prepRemaining=0;
      if(late>3000||guideOpen||!eligible(get(current(a)?.id))){a.running=false;a.waiting=true}
      else cue('work');
      save();render();return;
    }
    const remaining=Math.ceil(left/1000),key=a.id+':prepare:'+remaining;
    if(a.running&&remaining>=1&&remaining<=3&&lastBeep!==key){lastBeep=key;cue('prepCount',remaining,key)}
    if($('hiPhase'))$('hiPhase').textContent=clock(left);
  }else{
    const e=elapsed(a,now);
    if(a.running&&e>=a.cap){end(a);return}
    if(a.running&&isTimed(a.format)&&e-a.phaseAt>=phaseLength(a)){
      const boundary=a.phaseAt+phaseLength(a);
      if(e>boundary+3000){
        // No invented intervals while the app was suspended. Pause at the boundary.
        a.elapsed=boundary;a.since=now;pause(a,true);a.waiting=true;transition(a,boundary);save();render();return;
      }
      transition(a,boundary);render();return;
    }
    const remaining=Math.ceil((phaseLength(a)-(e-a.phaseAt))/1000),key=a.id+':'+a.phaseAt+':'+a.phase+':'+remaining;
    if(a.running&&isTimed(a.format)&&remaining>=1&&remaining<=3&&key!==lastBeep){lastBeep=key;cue(a.phase==='rest'?'restCount':'workCount',remaining,key)}
    if($('hiOverall'))$('hiOverall').textContent=clock(a.cap-e);
    if($('hiPhase'))$('hiPhase').textContent=isTimed(a.format)?clock(Math.max(0,phaseLength(a)-(e-a.phaseAt))):'At your pace';
    const progress=root.querySelector('progress');if(progress)progress.value=e;
  }
  if(a.running&&now-lastCheckpoint>=2000){lastCheckpoint=now;a.checkpoint=elapsed(a,now);a.prepCheckpoint=prepRemaining(a,now);save()}
}
function clock(ms){let s=Math.max(0,Math.ceil(ms/1000));return `${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`}
async function requestWake(){
  try{if(!wake||wake.released)wake=await navigator.wakeLock?.request('screen')}catch{}
  if(!active()?.running){try{await wake?.release()}catch{}}
}
function start(){
  if(active())return;
  if(!plan.length&&p.mode==='Freestyle'){let x=choices()[0];if(x)plan=[item(x)]}
  if(!plan.length||plan.some(x=>!eligible(get(x.id))))return toast('Choose available exercises first');
  if(plan.some(x=>get(x.id).technical&&data().familiarity[x.id]!=='Familiar')&&!confirm('Technical exercise selected. Practise first and use controlled effort. Continue?'))return;
  window.fbrAlerts.unlock();pref();
  data().active={id:id(),name:title,location:p.location,linked,mode:p.mode,format:p.format,cap:p.minutes*60000,work:(p.format==='30/30'?30:p.format==='40/20'?40:p.format==='EMOM'?60:p.work)*1000,rest:(p.format==='30/30'?30:p.format==='40/20'?20:p.rest)*1000,roundTarget:p.rounds,plan:structuredClone(plan),prefs:{...p},logs:[],swaps:[],index:0,round:1,stationCount:0,phase:'prepare',phaseAt:0,elapsed:0,checkpoint:0,prepRemaining:PREP,prepCheckpoint:PREP,since:Date.now(),running:true,started:new Date().toISOString()};
  cue('prepare');save();requestWake();render();
}
function end(a){
  if(a.finished)return;
  pause(a,true);a.finished=true;cue('end');wake?.release().catch(()=>{});save();render();
}
function activeMarkup(a){let x=current(a),ex=get(x?.id);if(a.finished)return `<div class="panel"><h3>Save conditioning session</h3><p>${clock(a.elapsed)} · ${a.logs.length} logged efforts</p><label class="field">Effort 1–10<input id="hiEffort" type="number" min="1" max="10" value="6"></label><label class="field">Notes<textarea id="hiNotes"></textarea></label>${btn('save','Save session','primary')}</div>`;return `<div class="panel hi-active"><small>${esc(a.name)} · ${esc(a.mode)} · Round ${a.round} · Station ${a.index+1}${a.mode==='Station'?' · Interval '+(a.stationCount+1)+'/'+a.roundTarget:''}</small><div id="hiOverall" class="hi-clock">${clock(a.cap-elapsed(a))}</div><progress max="${a.cap}" value="${elapsed(a)}"></progress><h2>${esc(ex?.name||'Choose exercise')}</h2>${!eligible(ex)?'<p class="hint">Equipment or space unavailable — swap before resuming.</p>':''}<p class="phase-${a.phase}">${(isPrep(a)?'GET READY':a.phase.toUpperCase())} · ${a.running?'Running':'Paused'}</p>${a.emomDone?'<p class="hint">Minute complete. Recover until the next minute starts.</p>':''}${a.waiting?'<p class="hint">Timer paused. Check the next movement, then tap Resume.</p>':''}<div id="hiPhase" class="hi-clock">${isPrep(a)?clock(prepRemaining(a)):isTimed(a.format)?clock(Math.max(0,phaseLength(a)-(elapsed(a)-a.phaseAt))):'At your pace'}</div><div class="hi-targets">${fields(x).map(k=>`<label>${k}<input type="number" min="0" data-active-k="${k}" value="${esc(x?.[k]??'')}"></label>`).join('')}</div><div class="hi-actions">${btn('pause',a.running?'Pause':'Resume','primary')}${a.phase==='work'&&!a.emomDone?btn('complete','Complete exercise'):''}${!isPrep(a)?btn('skip','Skip'):''}${btn('swap','Swap')}${btn('guide:'+x?.id,'ⓘ Guide')}${a.phase==='rest'?btn('extend','+15s rest'):''}${btn('finish','Finish early')}</div><p>Next: ${esc(get(a.plan[nextIndex(a)]?.id)?.name||'—')}</p><details><summary>Adjust equipment / upcoming exercises</summary><h4>Equipment</h4><div class="hi-chips">${eq[p.location].map(e=>`<label class="hi-check"><input type="checkbox" data-e="${esc(e)}" ${p.equipment.includes(e)?'checked':''}>${esc(e)}</label>`).join('')}</div><h4>Space</h4><div class="hi-chips">${spaces.map(e=>`<label class="hi-check"><input type="checkbox" data-s="${esc(e)}" ${p.space.includes(e)?'checked':''}>${esc(e)}</label>`).join('')}</div>${a.plan.map((y,i)=>`<div>${esc(get(y.id).name)} ${i>a.index?btn('aup:'+i,'↑')+btn('adown:'+i,'↓')+btn('arem:'+i,'Remove'):''}</div>`).join('')}<select id="hiAdd">${choices().map(y=>`<option value="${y.id}">${esc(y.name)}</option>`).join('')}</select>${btn('aadd','Add exercise')}</details></div>`}
function swapButton(x){return `<button class="secondary full" data-swap="${x.id}">${esc(x.name)}<small class="swap-meta">${esc(x.impact)} impact · ${esc(data().familiarity[x.id]||'New')}</small></button>`}
function historyMarkup(h){
 return '<div class="panel"><h3>Conditioning history</h3>'+(h.length?h.slice().reverse().map(x=>`<details><summary>${esc(x.name)} · ${esc(x.started.slice(0,10))} · ${clock(x.elapsed)}</summary><p>${esc(x.location)} · ${esc(x.mode)} · ${esc(x.format)} · Effort ${esc(x.effort)} · ${Math.max(0,x.round-1)} full rounds</p><p>Time: ${clock(x.elapsed)} of ${clock(x.cap)}${x.linked?' · After Day '+esc(x.linked.day):''}</p>${x.logs.map(l=>`<p>${esc(l.name)} · ${esc(l.status)}${l.status==='interval elapsed'?' (targets, not confirmed reps)':''} · ${[l.reps!==''&&l.reps!=null?esc(l.reps)+' reps':'',l.distance!==''&&l.distance!=null?esc(l.distance)+' m':'',l.seconds!==''&&l.seconds!=null?esc(l.seconds)+' s':'',l.weight!==''&&l.weight!=null?esc(l.weight)+' kg':''].filter(Boolean).join(' / ')}</p>`).join('')}${(x.swaps||[]).map(z=>`<p>Swap: ${esc(get(z.from)?.name||z.from)} → ${esc(get(z.to)?.name||z.to)}</p>`).join('')}<p>${esc(x.notes)}</p><button class="delete" data-hi-delete="${esc(x.id)}">Delete finisher</button></details>`).join(''):'<p class="hint">No finishers logged yet.</p>')+'</div>';
}
let selectedHiExercise='',selectedHiMetric='reps';
function conditioningTrends(){
 const from=dateRange(),h=data().history.filter(x=>!from||x.started.slice(0,10)>=from).sort((a,b)=>a.started.localeCompare(b.started));
 const week=h.filter(x=>Date.now()-Date.parse(x.started)<7*864e5),minutes=h.reduce((n,x)=>n+x.elapsed,0)/60000;
 const names=[...new Set(h.flatMap(x=>x.logs.filter(l=>l.status==='completed').map(l=>l.name)))].sort();
 if(!names.includes(selectedHiExercise))selectedHiExercise=names[0]||'';
 const units={reps:'Repetitions',distance:'Distance (m)',weight:'Weight (kg)',seconds:'Duration (s)'},groups=new Map();
 for(const x of h){
  if((x.swaps||[]).length||!x.plan?.length||x.logs.some(l=>l.status==='skipped'))continue;
  const key=JSON.stringify([x.name,x.mode,x.format,x.cap,x.work,x.rest,x.roundTarget,x.plan.map(y=>[y.id,y.reps,y.distance,y.seconds,y.weight])]),rounds=Math.max(0,x.round-1);
  if(groups.has(key)){const g=groups.get(key);g.count++;g.rounds=Math.max(g.rounds,rounds)}
  else groups.set(key,{name:x.name,count:1,rounds,mode:x.mode,format:x.format,cap:x.cap});
 }
 $('hiTrends').innerHTML=`<div class="panel"><h3>Conditioning progress</h3><div class="stats"><div><strong>${h.length}</strong><span>Sessions</span></div><div><strong>${minutes.toFixed(1)}</strong><span>Minutes</span></div><div><strong>${(week.reduce((n,x)=>n+x.elapsed,0)/60000).toFixed(1)}</strong><span>Last 7 days (min)</span></div></div><h4>Weekly conditioning minutes</h4><canvas id="hiMinutesChart" role="img" aria-label="Weekly conditioning minutes"></canvas><h4>Full rounds completed</h4><canvas id="hiRoundsChart" role="img" aria-label="Full conditioning rounds"></canvas><h4>Confirmed exercise performance</h4><p class="hint">Efforts marked Complete count here; timed intervals alone do not confirm targets.</p><label class="field">Exercise<select id="hiMetricExercise">${names.map(x=>`<option ${x===selectedHiExercise?'selected':''}>${esc(x)}</option>`).join('')}</select></label><label class="field">Metric<select id="hiMetric">${Object.entries(units).map(([k,v])=>`<option value="${k}" ${k===selectedHiMetric?'selected':''}>${v}</option>`).join('')}</select></label><canvas id="hiExerciseChart" role="img" aria-label="Confirmed exercise performance"></canvas><p class="hint" id="hiBest"></p><details><summary>Comparable routine bests</summary>${[...groups.values()].filter(x=>x.count>1).map(x=>`<p><b>${esc(x.name)}</b> · ${esc(x.mode)} / ${esc(x.format)} · ${clock(x.cap)} · Best full rounds: ${x.rounds} · ${x.count} sessions</p>`).join('')||'<p class="hint">Repeat an unchanged routine to compare rounds.</p>'}</details></div>`;
 const weeks=new Map();
 for(const x of h){let d=new Date(x.started);d.setHours(12,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));let k=[d.getFullYear(),String(d.getMonth()+1).padStart(2,'0'),String(d.getDate()).padStart(2,'0')].join('-');weeks.set(k,(weeks.get(k)||0)+x.elapsed/60000)}
 drawChart('hiMinutesChart',[...weeks].sort(([a],[b])=>a.localeCompare(b)).map(([date,value])=>({date,value})),'min');
 drawChart('hiRoundsChart',h.map(x=>({date:x.started.slice(0,10),value:Math.max(0,x.round-1)})),'rounds');
 const points=h.flatMap(x=>{const vals=x.logs.filter(l=>l.status==='completed'&&l.name===selectedHiExercise&&l[selectedHiMetric]!==''&&l[selectedHiMetric]!=null&&Number.isFinite(Number(l[selectedHiMetric]))).map(l=>Number(l[selectedHiMetric]));return vals.length?[{date:x.started.slice(0,10),value:selectedHiMetric==='distance'?vals.reduce((a,b)=>a+b,0):Math.max(...vals)}]:[]});
 drawChart('hiExerciseChart',points,units[selectedHiMetric]);
 $('hiBest').textContent=points.length?'Best recorded '+(selectedHiMetric==='distance'?'session distance':'effort')+': '+Math.max(...points.map(x=>x.value)).toFixed(1)+' · '+units[selectedHiMetric]:'No confirmed results for this metric yet.';
 $('hiMetricExercise').onchange=e=>{selectedHiExercise=e.target.value;conditioningTrends()};
 $('hiMetric').onchange=e=>{selectedHiMetric=e.target.value;conditioningTrends()};
}
$('hiHistory').addEventListener('click',e=>{const b=e.target.closest('[data-hi-delete]');if(!b||!confirm('Delete this conditioning session permanently? Strength history is not affected.'))return;const previous=data().history;data().history=previous.filter(x=>x.id!==b.dataset.hiDelete);if(!save())data().history=previous;$('hiHistory').innerHTML=historyMarkup(data().history)});
function guide(ids){let a=active();if(a?.running&&(a.phase==='work'||isPrep(a)))pause(a);guideOpen=true;dialog.innerHTML=`<button class="secondary" id="closeGuide">Close guide</button>`+ids.map(k=>{let x=get(k);return x?`<h3>${esc(x.name)}</h3><p>${esc(x.primary)} · ${esc(x.equipment.join(', '))} · ${esc(x.space.join(', '))}</p><ol>${x.instructions.map(t=>`<li>${esc(t)}</li>`).join('')}</ol><p><b>Technique:</b> ${esc(x.cues)}</p><p><b>Common mistakes:</b> ${esc(x.mistakes)}</p><p><b>Safety:</b> ${esc(x.safety)}</p>${x.easier?.length?'<p><b>Easier options:</b> '+x.easier.map(esc).join(', ')+'</p>':''}<p>Available substitutions: ${(x.category==='Strength'?[...library.values()].filter(y=>y.category==='Strength'&&y.pattern===x.pattern&&y.id!==x.id):choices(x)).slice(0,3).map(y=>esc(y.name)).join(', ')||'See easier options above.'}</p><label class="field">Familiarity<select data-fam="${x.id}">${opt(['New','Learning','Familiar'],data().familiarity[x.id]||'New')}</select></label>`:'<p>No verified guide for this custom exercise.</p>'}).join('');dialog.showModal();$('closeGuide').onclick=()=>dialog.close()}
dialog.addEventListener('close',()=>{guideOpen=false;render()});dialog.addEventListener('change',e=>{if(e.target.dataset.fam){data().familiarity[e.target.dataset.fam]=e.target.value;save()}});
root.addEventListener('change',e=>{let t=e.target,k=t.dataset.p,a=active();if(k){if(k==='location'){p={...defaults,...data().prefs[t.value],location:t.value,equipment:data().prefs[t.value]?.equipment||[B,D],space:data().prefs[t.value]?.space||[S]};plan=[]}else p[k]=t.type==='checkbox'?t.checked:t.type==='number'||k==='minutes'?Math.max(1,Math.min(k==='rounds'?30:k==='minutes'?20:300,Number(t.value)||1)):t.value;if(k==='entry'&&p.entry==='Freestyle'){p.mode='Freestyle';p.format='Flexible countdown'}if(!formats[p.mode].includes(p.format))p.format=formats[p.mode][0];pref();render()}else if(t.dataset.e||t.dataset.s){let k=t.dataset.e?'equipment':'space',v=t.dataset.e||t.dataset.s;p[k]=t.checked?[...new Set([...p[k],v])]:p[k].filter(x=>x!==v);if(a){pause(a);a.prefs={...p}}pref();render()}else if(t.dataset.k){plan[+t.dataset.i][t.dataset.k]=t.value}else if(t.dataset.activeK&&a){current(a)[t.dataset.activeK]=t.value;save()}});
root.addEventListener('click',e=>{let b=e.target.closest('[data-h]');if(!b)return;let [cmd,arg]=b.dataset.h.split(':'),a=active(),i=+arg;if(cmd==='guide')return guide([arg]);if(cmd==='preview')return guide(plan.map(x=>x.id));if(cmd==='generate')return generate();if(cmd==='preset'){let z=presets[arg];title=arg+' · '+z[0];plan=z[1].map(i=>get(slug(rows[i][0]))).map(x=>item(eligible(x)?x:choices(x).find(y=>!y.technical||data().familiarity[y.id]==='Familiar')||x));}if(cmd==='template'){let t=data().templates[i];title=t.name;plan=structuredClone(t.plan)}if(cmd==='templateSave'){let name=prompt('Routine name',title);if(name){data().templates.push({name,plan:structuredClone(plan)});save()}}if(cmd==='add'||cmd==='aadd'){let x=get($('hiAdd')?.value);if(x)(a?a.plan:plan).push(item(x));save()}if(cmd==='remove')plan.splice(i,1);if(cmd==='up'||cmd==='down'){let j=i+(cmd==='up'?-1:1);if(j>=0&&j<plan.length)[plan[i],plan[j]]=[plan[j],plan[i]]}if(cmd==='start')return start();if(a){if(cmd==='pause'){if(a.running)pause(a);else if(eligible(get(current(a).id)))resume(a);else toast('Swap unavailable exercise first')}if(cmd==='complete'||cmd==='skip'){
  if(isPrep(a))return;
  const before=a.index,at=elapsed(a);
  if(a.phase==='work'&&!a.emomDone)record(a,cmd==='complete'?'completed':'skipped');
  if(cmd==='complete'&&a.format==='EMOM'){a.emomDone=true;save();render();return}
  a.emomDone=false;
  if(cmd==='complete'&&isTimed(a.format)&&a.format!=='EMOM'&&a.phase==='work'){
    a.phase='rest';a.phaseAt=at;if(a.running)cue('rest');save();
  }else{if(!advance(a))return;beginWork(a,at,before!==a.index)}
}if(cmd==='extend'&&a.phase==='rest'){a.phaseAt+=15000;save()}if(cmd==='finish'){if(confirm('Finish this session and save your progress?'))return end(a);return;}if(cmd==='swap'){pause(a);let options=choices(get(current(a).id));dialog.innerHTML='<h3>Choose replacement</h3>'+options.slice(0,3).map(swapButton).join('')+'<details><summary>Browse all alternatives</summary>'+options.slice(3).map(swapButton).join('')+'</details>'+'<button id="closeSwap">Cancel</button>';dialog.showModal();$('closeSwap').onclick=()=>dialog.close();dialog.querySelectorAll('[data-swap]').forEach(b=>b.onclick=()=>{a.swaps.push({from:current(a).id,to:b.dataset.swap,at:elapsed(a)});a.plan[a.index]=item(get(b.dataset.swap));if(!isPrep(a)){a.phase='work';a.phaseAt=a.elapsed;a.emomDone=false;}save();dialog.close()});return}if(cmd==='aup'||cmd==='adown'){let j=i+(cmd==='aup'?-1:1);if(i>a.index&&j>a.index&&j<a.plan.length){[a.plan[i],a.plan[j]]=[a.plan[j],a.plan[i]];save()}}if(cmd==='arem'&&i>a.index&&a.plan.length>1){a.plan.splice(i,1);if(i<a.index)a.index--;save()}if(cmd==='save'){let effort=Number($('hiEffort').value);if(effort<1||effort>10)return toast('Enter effort 1–10');a.effort=effort;a.notes=$('hiNotes').value;data().history.push(a);data().active=null;if(!save()){data().history.pop();data().active=a;return}linked=null;plan=[]}}render()});
window.startLinkedFinisher=r=>{if(active()){go('hiit');toast('Your strength workout is saved. Finish the existing finisher first.');return}linked={id:r.id,day:r.day};go('hiit')};$('saveAndHiit').onclick=()=>saveSession(true);
window.conditioningPage=page=>{if(page==='hiit'){if(active())p={...active().prefs};render()}if(page==='history')$('hiHistory').innerHTML=historyMarkup(data().history);if(page==='trends')conditioningTrends()};
function attachStrengthGuides(){document.querySelectorAll('.exercise[data-name] .exercise-head').forEach(h=>{if(h.querySelector('[data-strength-guide]'))return;let b=document.createElement('button');b.className='secondary';b.textContent='ⓘ';b.dataset.strengthGuide='1';b.onclick=()=>guide([slug(h.closest('.exercise').dataset.name)]);b.setAttribute('aria-label','Guide for '+h.closest('.exercise').dataset.name);h.append(b)})}attachStrengthGuides();new MutationObserver(attachStrengthGuides).observe($('workout'),{childList:true,subtree:true});
function restoreActive(){
  if(active()){
    const a=active();p={...p,...a.prefs};
    if(a.running&&!a.finished){
      a.elapsed=Math.min(a.cap,Math.max(0,a.checkpoint??a.elapsed));
      if(isPrep(a))a.prepRemaining=a.prepCheckpoint??a.prepRemaining??PREP;
      a.running=false;a.waiting=true;save();
    }
  }else{p={...defaults,...data().prefs.Gym};linked=null;plan=[]}
}
window.conditioningStateChanged=()=>{window.fbrAlerts.stop();restoreActive();render()};
restoreActive();
if(active())go('hiit');
setInterval(tick,200);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&active()?.running){tick();requestWake()}else if(document.hidden&&active()?.running){let a=active();a.checkpoint=elapsed(a);a.prepCheckpoint=prepRemaining(a);save()}});
window.addEventListener('pagehide',()=>{const a=active();if(a?.running){a.checkpoint=elapsed(a);a.prepCheckpoint=prepRemaining(a);save()}});
render();
})();
