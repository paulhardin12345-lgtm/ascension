/* Ascension planning and focus tools. No server, personal data or paid APIs. */
const AscensionDuty=(()=>{
 const I=AscensionInsights;
 const modes={normal:{name:"Normal",description:"Balanced weekday study, five weekly strength sessions, 30 minutes Czech daily, and 15 minutes chess."},finals:{name:"Finals",description:"120 minutes of study daily, five weekly strength sessions, 30 minutes Czech daily, and 10 minutes chess."},fitness:{name:"Fitness",description:"Five weekly strength sessions, daily mobility, planned recovery, 30 minutes of weekday study, 30 minutes Czech daily and 15 minutes chess."}};
 function modeAt(s,d){const keys=Object.keys(s.modeHistory||{}).filter(x=>x<=d).sort();return keys.length?s.modeHistory[keys.at(-1)]:"normal"}
 function revised(s,d){return !s||!s.scheduleRevisionDate||d>=s.scheduleRevisionDate}
 function strengthRevised(s,d){return !s||!s.scheduleRevisionDate||d>=(s.strengthRevisionDate||s.scheduleRevisionDate)}
 function planFor(d,mode="normal",modern=true,strengthModern=modern){
  const day=wd(d);let base=[...core,...schedules[day]];
  if(modern)base=base.map(x=>x.id==="czech"?{...x,desc:"30 minutes"}:x);
  if(strengthModern&&day===6)base=base.map(x=>x.id==="optional"?q("upper","Upper-body accessory strength","Moderate accessory session; avoid repeating heavy Friday lower-body work",8,[0,1,5]):x);
  if(mode==="normal")return base;
  if(mode==="finals"){
   let out=base.filter(q=>!["career","creative","communicate"].includes(q.id));
   if(!strengthModern&&(day===2||day===4)){out=out.filter(q=>!["upper","lower"].includes(q.id));out.push(q("conditioning","Active recovery","20 minutes of gentle movement or mobility",6,[2,9,10]))}
   if(!out.some(q=>["cf","micro","research"].includes(q.id)))out.push(q("cf","Study for class","120 minutes, any subject",8,[15,4,19]));
   return out;
  }
  if(mode==="fitness"){
   const out=base.filter(q=>q.id!=="creative");
   if(!out.some(q=>q.id==="mobility"))out.push(sidequests.find(q=>q.id==="mobility"));
   return out;
  }
  throw Error("Unknown schedule mode");
 }
 function spec(id,d,mode="normal",modern=true){
  const old=I.def(id,d);if(!old)return null;
  let goal=old.goal;
  if(["cf","micro","research"].includes(id)){if(mode==="finals")goal=120;if(mode==="fitness")goal=30}
  if(id==="czech"&&modern)goal=30;
  if(mode==="finals"&&(id==="chess"||(!modern&&id==="czech")))goal=10;
  if(mode==="fitness"&&["conditioning","rest"].includes(id))goal=30;
  return {...old,goal};
 }
 function knownQuest(s,id,d){const planned=planFor(d,modeAt(s,d),revised(s,d),strengthRevised(s,d));return [...planned,...sidequests].find(q=>q.id===id)||(id==="cf"&&!planned.some(q=>["cf","micro","research"].includes(q.id))?schedules[1].find(q=>q.id==="cf"):undefined)||(id==="conditioning"&&!revised(s,d)&&strengthRevised(s,d)?planFor(d,modeAt(s,d),false,false).find(q=>q.id===id):undefined)}
 function measured(q,d,amount,mode,modern=true){
  const sp=spec(q.id,d,mode,modern);if(!sp||typeof amount!=="number"||!Number.isFinite(amount)||amount<0||amount>sp.max||Math.abs(amount/sp.step-Math.round(amount/sp.step))>1e-6)throw Error("Enter a valid "+(sp?.unit||"amount")+".");
  return {...q,date:d,xp:I.earned(amount,sp.goal,q.xp),measurement:{amount,target:sp.goal,unit:sp.unit,maxXp:q.xp}};
 }
 function validMeasurement(s,l){
  if(l.measurement===undefined)return I.validMeasurement(l,()=>null);
  const m=l.measurement,mode=modeAt(s,l.date),sp=spec(l.id,l.date,mode,revised(s,l.date)),q=knownQuest(s,l.id,l.date);
  if(!m||!sp||!q)return false;
  try{const expected=measured(q,l.date,m.amount,mode,revised(s,l.date));return m.target===expected.measurement.target&&m.unit===sp.unit&&m.maxXp===q.xp&&l.xp===expected.xp&&JSON.stringify(l.stats)===JSON.stringify(q.stats)}catch{return false}
 }
 function modeChange(s,today,mode){
  if(!Object.hasOwn(modes,mode))throw Error("Unknown schedule mode");
  const tomorrow=I.dayIso(I.dayNum(today)+1);
  const locked=s.logs.some(l=>l.date===today)||!!(s.focus&&s.focus.date===today);
  const effective=locked?tomorrow:today,history={...s.modeHistory};
  // Remove pending changes when switching again. Keep past dates intact.
  for(const d of Object.keys(history))if(d>=effective)delete history[d];
  history[effective]=mode;
  return {history,effective,locked};
 }
 const areas=[
  {id:"all",name:"All scheduled quests",ids:null},
  {id:"physical",name:"Physical activity",ids:["upper","lower","conditioning","rest","optional","mobility"]},
  {id:"health",name:"Nutrition and sleep",ids:["veg","fruit","protein","sleep"]},
  {id:"study",name:"Academic work",ids:["cf","micro","research"]},
  {id:"czech",name:"Czech language",ids:["czech"]},
  {id:"mind",name:"Mind and focus",ids:["chess","discern","meditation"]},
  {id:"finance",name:"Financial discipline",ids:["budget"]},
  {id:"growth",name:"Planning and personal growth",ids:["plan","review","social","communicate","career","creative"]}
 ];
 function dayStats(s,d,area="all"){
  const a=areas.find(x=>x.id===area)||areas[0],tasks=planFor(d,modeAt(s,d),revised(s,d),strengthRevised(s,d)).filter(q=>!a.ids||a.ids.includes(q.id));
  const logs=s.logs.filter(l=>l.date===d),rows=tasks.map(q=>({q,l:logs.find(l=>l.id===q.id)}));
  const logged=rows.filter(x=>!!x.l).length;
  return {date:d,mode:modeAt(s,d),expected:rows.length,logged,completed:rows.filter(x=>I.full(x.l)).length,ratio:rows.length?Math.round(rows.reduce((n,x)=>n+I.completion(x.l),0)/rows.length*100):null,rows};
 }
 function heatmap(s,today,area="all"){
  const first=I.dayIso(I.dayNum(today)-89),start=I.monday(first),end=I.dayIso(I.dayNum(I.monday(today))+6);
  return I.range(start,end).map(d=>d<first||d<s.start||d>today?{date:d,outside:true}:dayStats(s,d,area));
 }
 function neglect(s,today){
  const days=I.range(I.dayIso(Math.max(I.dayNum(s.start),I.dayNum(today)-13)),today);
  const history=Array.from({length:attrs.length},()=>[]);
  for(const l of s.logs)if(!l.measurement||l.measurement.amount>0)for(const i of l.stats)history[i].push(l.date);
  const all=attrs.map((name,i)=>{
   const last=history[i].sort().at(-1)||null,age=last?I.dayNum(today)-I.dayNum(last):null;
   const planned=days.filter(d=>planFor(d,modeAt(s,d),revised(s,d),strengthRevised(s,d)).some(q=>q.stats.includes(i))).length;
   const active=new Set(history[i].filter(d=>days.includes(d))).size;
   return {id:i,name,last,age,planned,active,priority:planned>0&&(last===null?days.length>=3:age>=3)};
  });
  return all.sort((a,b)=>Number(b.priority)-Number(a.priority)||(b.age??days.length+1)-(a.age??days.length+1)||b.planned-a.planned||a.name.localeCompare(b.name));
 }
 const objectiveTypes={manual:{label:"Manual milestone",unit:""},...Object.fromEntries(Object.entries(I.series).filter(([,x])=>x.unit==="min").map(([id,x])=>["sum:"+id,{label:"Total "+x.label.toLowerCase(),unit:"hours",kind:"sum"}])),...Object.fromEntries(Object.entries(I.metrics).map(([id,x])=>["metric:"+id,{label:x.label,unit:x.unit,kind:"metric",best:!["weight","rating","czechTest","exam"].includes(id)}]))};
 function validObjective(o,today){
  const t=objectiveTypes[o?.type];
  return !!o&&typeof o.id==="string"&&/^[a-zA-Z0-9-]{1,80}$/.test(o.id)&&typeof o.title==="string"&&o.title.trim().length>0&&o.title.length<=100&&Object.hasOwn(objectiveTypes,o.type)&&!!t&&typeof o.unit==="string"&&o.unit.length<=25&&(o.type==="manual"||o.unit===t.unit)&&Number.isFinite(o.target)&&o.target>0&&o.target<=1e9&&Number.isFinite(o.value)&&o.value>=0&&o.value<=1e9&&["atLeast","atMost"].includes(o.direction)&&(t.kind!=="sum"||o.direction==="atLeast")&&I.isDate(o.start)&&o.start>= "1900-01-01"&&o.start<=today&&(o.deadline===""||I.isDate(o.deadline)&&o.deadline>=o.start)&&typeof o.archived==="boolean";
 }
 function objectiveValue(s,o){
  const t=objectiveTypes[o.type];if(o.type==="manual")return {value:o.value,count:1};
  if(t.kind==="sum"){const rows=s.logs.filter(l=>l.date>=o.start&&l.measurement&&I.def(l.id,l.date)?.series===o.type.slice(4));return {value:rows.reduce((n,l)=>n+l.measurement.amount,0)/60,count:rows.length}}
  const rows=s.metrics.filter(m=>m.id===o.type.slice(7)&&m.date>=o.start).sort((a,b)=>a.date.localeCompare(b.date));
  return {value:rows.length?(t.best&&o.direction==="atLeast"?Math.max(...rows.map(m=>m.value)):rows.at(-1).value):null,count:rows.length};
 }
 function objectiveProgress(s,o){
  const {value,count}=objectiveValue(s,o),done=value!==null&&count>0&&(o.direction==="atLeast"?value>=o.target:value<=o.target),ratio=value===null||!count?0:o.direction==="atLeast"?Math.min(1,value/o.target):done?1:Math.min(1,o.target/Math.max(value,1e-9));
  return {value,count,done,ratio};
 }
 function focusOptions(s,d){
  const options=planFor(d,modeAt(s,d),revised(s,d),strengthRevised(s,d)).filter(q=>spec(q.id,d,modeAt(s,d),revised(s,d))?.unit==="min");
  const legacy=knownQuest(s,"conditioning",d);if(legacy&&!options.some(q=>q.id==="conditioning")&&!revised(s,d)&&strengthRevised(s,d))options.push(legacy);
  const mobility=sidequests.find(q=>q.id==="mobility");
  if(mobility&&!options.some(q=>q.id==="mobility"))options.push(mobility);
  return options;
 }
 function validFocus(f,today,s){
  if(f===null)return true;
  return !!f&&typeof f==="object"&&["running","paused","finished"].includes(f.status)&&I.isDate(f.date)&&f.date<=today&&f.date>=s.start&&typeof f.id==="string"&&focusOptions(s,f.date).some(q=>q.id===f.id)&&Number.isInteger(f.totalMs)&&f.totalMs>=60000&&f.totalMs<=180*60000&&f.totalMs%60000===0&&Number.isFinite(f.remainingMs)&&f.remainingMs>=0&&f.remainingMs<=f.totalMs&&Number.isFinite(f.deadline)&&f.deadline>=0&&(f.status==="finished"?f.remainingMs===0:f.remainingMs>0);
 }
 function remaining(f,now){return !f?0:f.status==="running"?Math.max(0,Math.min(f.totalMs,f.deadline-now)):f.remainingMs}
 function startFocus(id,minutes,d,now,s){
  if(!Number.isInteger(minutes)||minutes<1||minutes>180||!focusOptions(s,d).some(q=>q.id===id))throw Error("Choose a scheduled timed quest and 1–180 minutes.");
  return {id,date:d,totalMs:minutes*60000,remainingMs:minutes*60000,deadline:now+minutes*60000,status:"running"};
 }
 function pauseFocus(f,now){
  if(!f||f.status!=="running")return f;
  const r=remaining(f,now);return {...f,remainingMs:r,deadline:0,status:r>0?"paused":"finished"};
 }
 function resumeFocus(f,now){return f?.status==="paused"?{...f,status:"running",deadline:now+f.remainingMs}:f}
 function finishFocus(f,now){return f?.status==="running"&&remaining(f,now)<=0?{...f,status:"finished",remainingMs:0,deadline:0}:f}
 function migrateSchedule(s,today){if(s.scheduleRevisionDate===undefined){const locked=(Array.isArray(s.logs)&&s.logs.some(l=>l?.date===today))||s.focus?.date===today;s.scheduleRevisionDate=locked?I.dayIso(I.dayNum(today)+1):today}
  if(s.strengthRevisionDate===undefined)s.strengthRevisionDate=s.scheduleRevisionDate>today?today:s.scheduleRevisionDate;
 }
 function validate(s,today){
  if(!I.isDate(s.scheduleRevisionDate)||s.scheduleRevisionDate<s.start||I.dayNum(s.scheduleRevisionDate)>I.dayNum(today)+1)throw Error("Invalid schedule revision");
  if(!I.isDate(s.strengthRevisionDate)||s.strengthRevisionDate<s.start||s.strengthRevisionDate>s.scheduleRevisionDate||I.dayNum(s.scheduleRevisionDate)-I.dayNum(s.strengthRevisionDate)>1)throw Error("Invalid strength schedule revision");
  const obj=x=>x&&typeof x==="object"&&!Array.isArray(x);
  if(!obj(s.modeHistory)||Object.keys(s.modeHistory).length>10000||!Object.entries(s.modeHistory).every(([d,m])=>I.isDate(d)&&d>=s.start&&I.dayNum(d)<=I.dayNum(today)+1&&Object.hasOwn(modes,m)))throw Error("Invalid schedule history");
  if(!Array.isArray(s.objectives)||s.objectives.length>100||!s.objectives.every(o=>validObjective(o,today))||new Set(s.objectives.map(o=>o.id)).size!==s.objectives.length)throw Error("Invalid objectives");
  if(!validFocus(s.focus,today,s))throw Error("Invalid focus timer");
 }
 return {modes,modeAt,revised,strengthRevised,migrateSchedule,planFor,spec,knownQuest,measured,validMeasurement,modeChange,areas,dayStats,heatmap,neglect,objectiveTypes,validObjective,objectiveProgress,focusOptions,startFocus,remaining,pauseFocus,resumeFocus,finishFocus,validate};
})();
