/* Ascension quantitative tracking and weekly analysis. All data stays local. */
const AscensionInsights=(()=>{
 const defs={
  veg:{goal:300,unit:"g",max:5000,step:1,series:"vegetables"},
  fruit:{goal:200,unit:"g",max:5000,step:1,series:"fruit"},
  protein:{goal:160,unit:"g",max:1000,step:1,series:"protein"},
  sleep:{goal:8,unit:"h",max:24,step:.25,series:"sleep"},
  czech:{goal:15,unit:"min",max:1440,step:1,series:"czech"},
  meditation:{goal:10,unit:"min",max:1440,step:1,series:"meditation"},
  chess:{goal:15,unit:"min",max:1440,step:1,series:"chess"},
  cf:{goal:60,unit:"min",max:1440,step:1,series:"study"},
  micro:{goal:60,unit:"min",max:1440,step:1,series:"study"},
  research:{goal:60,unit:"min",max:1440,step:1,series:"study"},
  rest:{goal:20,unit:"min",max:1440,step:1,series:"conditioning"},
  conditioning:{goal:20,unit:"min",max:1440,step:1,series:"conditioning"},
  career:{goal:20,unit:"min",max:1440,step:1,series:"career"},
  creative:{goal:30,unit:"min",max:1440,step:1,series:"creative"},
  reading:{goal:10,unit:"pages",max:2000,step:1,series:"reading"},
  mobility:{goal:10,unit:"min",max:1440,step:1,series:"mobility"},
  investigate:{goal:20,unit:"min",max:1440,step:1,series:"research"}
 };
 const metrics={
  bench:{label:"Bench press · heaviest single",unit:"kg",min:0,max:500,step:.5},
  squat:{label:"Squat · heaviest single",unit:"kg",min:0,max:600,step:.5},
  deadlift:{label:"Deadlift · heaviest single",unit:"kg",min:0,max:600,step:.5},
  clean:{label:"Hang clean · heaviest single",unit:"kg",min:0,max:300,step:.5},
  pullups:{label:"Pull-ups · consecutive reps",unit:"reps",min:0,max:200,step:1},
  weight:{label:"Body weight",unit:"kg",min:20,max:400,step:.1},
  rating:{label:"Chess rating (same platform/time control)",unit:"rating",min:0,max:4000,step:1},
  czechTest:{label:"Czech assessment score",unit:"%",min:0,max:100,step:.1},
  exam:{label:"Academic assessment score",unit:"%",min:0,max:100,step:.1}
 };
 const series={
  vegetables:{label:"Vegetables",unit:"g"},fruit:{label:"Whole fruit",unit:"g"},protein:{label:"Protein",unit:"g"},sleep:{label:"Sleep",unit:"h"},
  czech:{label:"Czech practice",unit:"min"},meditation:{label:"Meditation",unit:"min"},chess:{label:"Chess practice",unit:"min"},study:{label:"Study for class",unit:"min"},conditioning:{label:"Walking / conditioning",unit:"min"},career:{label:"Career work",unit:"min"},creative:{label:"Creative work",unit:"min"},reading:{label:"Reading",unit:"pages"},mobility:{label:"Mobility",unit:"min"},research:{label:"Independent research",unit:"min"}
 };
 const dayNum=d=>Date.parse(d+"T00:00:00Z")/86400000,dayIso=n=>new Date(n*86400000).toISOString().slice(0,10);
 const isDate=d=>typeof d==="string"&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(dayNum(d))&&dayIso(dayNum(d))===d;
 const dayOf=d=>new Date(dayNum(d)*86400000).getUTCDay();
 const monday=d=>dayIso(dayNum(d)-(dayOf(d)+6)%7);
 const range=(from,to)=>dayNum(to)<dayNum(from)?[]:Array.from({length:dayNum(to)-dayNum(from)+1},(_,i)=>dayIso(dayNum(from)+i));
 const fmt=n=>Number.isInteger(n)?String(n):String(Math.round(n*100)/100);
 const def=(id,d)=>Object.hasOwn(defs,id)?{...defs[id],goal:id==="micro"&&dayOf(d)===2?90:defs[id].goal}:null;
 const validNumber=(n,spec,min=0)=>typeof n==="number"&&Number.isFinite(n)&&n>=min&&n<=spec.max&&Math.abs(n/spec.step-Math.round(n/spec.step))<1e-6;
 const earned=(amount,target,maxXp)=>Math.floor(Math.min(1,amount/target)*maxXp+1e-9);
 const completion=l=>!l?0:l.measurement?Math.max(0,Math.min(1,l.measurement.amount/l.measurement.target)):1;
 const full=l=>completion(l)>=1;
 function measured(q,d,amount){
  const spec=def(q.id,d);if(!spec||!validNumber(amount,spec))throw Error("Enter a valid "+(spec?.unit||"amount")+".");
  return {...q,date:d,xp:earned(amount,spec.goal,q.xp),measurement:{amount,target:spec.goal,unit:spec.unit,maxXp:q.xp}};
 }
 function validMeasurement(l,knownQuest){
  if(l.measurement===undefined)return Number.isInteger(l.xp)&&l.xp>0&&l.xp<=30;
  const m=l.measurement,spec=def(l.id,l.date),q=knownQuest(l.id,l.date);
  return !!m&&!!spec&&!!q&&validNumber(m.amount,spec)&&m.target===spec.goal&&m.unit===spec.unit&&m.maxXp===q.xp&&l.xp===earned(m.amount,m.target,m.maxXp)&&JSON.stringify(l.stats)===JSON.stringify(q.stats);
 }
 function replaceLog(logs,entry){return [...logs.filter(l=>l.id!==entry.id||l.date!==entry.date),entry]}
 const categories=[
  {name:"Physical activity",ids:["upper","lower","conditioning","rest","optional"]},
  {name:"Nutrition and sleep",ids:["veg","fruit","protein","sleep"]},
  {name:"Academic work",ids:["cf","micro","research"]},
  {name:"Czech language",ids:["czech"]},
  {name:"Mind and focus",ids:["chess","discern","meditation"]},
  {name:"Financial discipline",ids:["budget"]},
  {name:"Planning and personal growth",ids:["plan","review","social","communicate","career","creative"]}
 ];
 function summary(s,start,end,scheduled){
  const days=range(start,end).filter(d=>d>=s.start),rows=s.logs.filter(l=>days.includes(l.date)),byKey=new Map(rows.map(l=>[l.date+"|"+l.id,l]));
  const tasks=days.flatMap(d=>scheduled(d).map(q=>({q,l:byKey.get(d+"|"+q.id)})));
  const calc=arr=>({expected:arr.length,logged:arr.filter(x=>x.l).length,complete:arr.filter(x=>full(x.l)).length,ratio:arr.length?Math.round(100*arr.reduce((a,x)=>a+completion(x.l),0)/arr.length):null});
  const byCategory=categories.map(c=>({name:c.name,...calc(tasks.filter(x=>c.ids.includes(x.q.id)))}));
  const measured=Object.entries(series).map(([id,sp])=>{const hits=rows.filter(l=>l.measurement&&def(l.id,l.date)?.series===id);return {id,label:sp.label,unit:sp.unit,count:hits.length,days:new Set(hits.map(l=>l.date)).size,total:hits.length?Math.round(hits.reduce((a,l)=>a+l.measurement.amount,0)*100)/100:null}});
  const skills=Array.from({length:31},(_,i)=>rows.reduce((n,l)=>n+(l.stats.includes(i)?l.xp:0),0));
  return {start,end,days:days.length,active:new Set(rows.map(l=>l.date)).size,...calc(tasks),categories:byCategory,measured,skills,questXp:rows.reduce((n,l)=>n+l.xp,0),bossXp:(s.attempts||[]).filter(a=>a.won&&days.includes(a.date)).reduce((n,a)=>n+bossAt(a.boss).reward,0),bossWins:(s.attempts||[]).filter(a=>a.won&&days.includes(a.date)).length,huntWins:(s.raider?.outcomes||[]).filter(a=>a.won&&days.includes(a.date)).length};
 }
 function week(s,today,offset,scheduled){
  const start=dayIso(dayNum(monday(today))-7*offset),end=dayIso(Math.min(dayNum(today),dayNum(start)+6));
  const current=summary(s,start,end,scheduled),previous=summary(s,dayIso(dayNum(start)-7),dayIso(dayNum(end)-7),scheduled);
  const comparable=current.days===previous.days&&current.logged>0&&previous.logged>0;
  return {current,previous,comparable};
 }
 function narrative(w){
  const c=w.current,p=w.previous;
  if(!c.days||!c.logged)return ["There are not enough recorded scheduled activities in this period to assess your progress. Unlogged tasks are unknown, not proof that you did nothing. Start by logging a few actual quantities or completed quests.","A good starting point is one achievable study or language session, balanced meals, and an appropriate workout or rest day. Consistency matters more than maximizing XP.","Return to this report once you have logged activity. The analysis will update as your week develops."];
  const known=c.categories.filter(x=>x.expected&&x.logged).sort((a,b)=>b.ratio-a.ratio),low=[...c.categories].filter(x=>x.expected).sort((a,b)=>a.ratio-b.ratio),best=known[0],focus=low.slice(0,2);
  const delta=w.comparable?c.ratio-p.ratio:null;
  const metrics=c.measured.filter(x=>x.count&&["study","czech","sleep","meditation","chess"].includes(x.id)).map(x=>x.id==="sleep"?fmt(x.total/x.count)+" h average sleep on "+x.count+" logged entries":fmt(x.total)+" "+x.unit+" "+x.label.toLowerCase()+" across "+x.days+" logged day"+(x.days===1?"":"s"));
  return [
   "You recorded "+c.logged+" of "+c.expected+" scheduled quests across "+c.active+" of "+c.days+" elapsed days, with "+c.complete+" fully completed and "+c.ratio+"% recorded target completion. You earned "+(c.questXp+c.bossXp)+" XP. "+(delta===null?"A like-for-like comparison is not yet available.":delta===0?"Recorded completion was unchanged from the comparable period last week.":"Recorded completion "+(delta>0?"rose":"fell")+" by "+Math.abs(delta)+" percentage points against the comparable period last week."),
   (best?"Your strongest recorded area was "+best.name.toLowerCase()+" ("+best.ratio+"% of scheduled targets). ":"")+(metrics.length?"Measured activity included "+metrics.join("; ")+". ":"Actual quantities are not available for older checkbox-only completions. ")+(c.bossWins||c.huntWins?"You also won "+c.bossWins+" Friday boss encounter(s) and "+c.huntWins+" daily hunt(s). ":"")+"These are activity records, not objective measures of ability or health.",
   "For the next week, review "+focus.map(x=>x.name.toLowerCase()).join(" and ")+", the areas with the lowest recorded target completion. Pick one manageable action in each area and log the actual amount. If a target was missed because of illness, workload or recovery, adjust expectations rather than trying to compensate by overtraining or overconsuming. Missing records may simply mean you did not log them."
  ];
 }
 function aiPrompt(w){
  const clean=c=>({start:c.start,end:c.end,elapsedDays:c.days,loggedDays:c.active,scheduled:c.expected,logged:c.logged,fullyCompleted:c.complete,recordedCompletionPercent:c.ratio,questXp:c.questXp,bossXp:c.bossXp,bossWins:c.bossWins,huntWins:c.huntWins,categories:c.categories,quantities:c.measured.filter(x=>x.count).map(({label,unit,count,days,total})=>({label,unit,count,days,total}))});
  return "Write a candid, constructive 2–3 paragraph weekly self-improvement report for my Ascension app. Use only these aggregate records. Compare equivalent periods only when comparable is true. Identify strengths and one or two practical priorities with concrete, sustainable next steps. Separate incomplete targets from missing logs; do not infer IQ, health, fitness or actual ability from game XP. No invented measurements or shaming; do not recommend excessive exercise or food. Return only the report paragraphs.\n\n"+JSON.stringify({current:clean(w.current),previous:clean(w.previous),comparable:w.comparable},null,2);
 }
 function validateExtras(s,today){
  const obj=x=>x&&typeof x==="object"&&!Array.isArray(x);
  if(!Array.isArray(s.metrics)||s.metrics.length>10000||!s.metrics.every(m=>obj(m)&&Object.hasOwn(metrics,m.id)&&isDate(m.date)&&m.date>="1900-01-01"&&m.date<=today&&validNumber(m.value,metrics[m.id],metrics[m.id].min)&&typeof m.note==="string"&&m.note.length<=120)||new Set(s.metrics.map(m=>m.date+"|"+m.id)).size!==s.metrics.length)throw Error("Invalid performance records");
  if(!obj(s.aiReports)||Object.keys(s.aiReports).length>3000||!Object.entries(s.aiReports).every(([d,v])=>isDate(d)&&monday(d)===d&&d<=today&&obj(v)&&typeof v.text==="string"&&v.text.trim().length>0&&v.text.length<=6000&&typeof v.signature==="string"&&v.signature.length<=16000))throw Error("Invalid weekly reports");
 }
 const signature=w=>aiPrompt(w);
 function metricRecord(id,d,value,note,today){
  if(!Object.hasOwn(metrics,id)||!isDate(d)||d<"1900-01-01"||d>today||!validNumber(value,metrics[id],metrics[id].min)||typeof note!=="string"||note.length>120)throw Error("Enter a valid measurement and date.");
  return {id,date:d,value,note};
 }
 function timeline(s,kind,today,length){
  const days=range(dayIso(dayNum(today)-length+1),today);
  if(kind.startsWith("skill:")){
   const i=+kind.slice(6);if(!Number.isInteger(i)||i<0||i>30)return [];
   return days.filter(d=>d>=s.start).map(d=>({date:d,value:s.logs.filter(l=>l.date<=d&&l.stats.includes(i)).reduce((a,l)=>a+l.xp,0)}));
  }
  if(kind.startsWith("metric:")){
   const id=kind.slice(7);return days.map(d=>({date:d,value:s.metrics.find(m=>m.id===id&&m.date===d)?.value??null}));
  }
  if(kind==="xp")return days.map(d=>{const rows=s.logs.filter(l=>l.date===d),wins=(s.attempts||[]).filter(a=>a.won&&a.date===d);return {date:d,value:d<s.start||(!rows.length&&!wins.length)?null:rows.reduce((n,l)=>n+l.xp,0)+wins.reduce((n,a)=>n+bossAt(a.boss).reward,0)}});
  return days.map(d=>{const hits=s.logs.filter(l=>l.date===d&&l.measurement&&def(l.id,d)?.series===kind);return {date:d,value:hits.length?Math.round(hits.reduce((a,l)=>a+l.measurement.amount,0)*100)/100:null}});
 }
 return {defs,metrics,series,dayNum,dayIso,isDate,monday,range,fmt,def,earned,completion,full,measured,validMeasurement,replaceLog,week,narrative,aiPrompt,signature,validateExtras,metricRecord,timeline};
})();