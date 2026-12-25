/* Daily contemplations and Annual Chronicle. Original Ascension maxims, no fabricated attributions. */
const AscensionChronicle=(()=>{
 const I=AscensionInsights;
 const maxims=[
  [
    "Sovereignty",
    "Let the world demand an audience. Your will answers to no throne but reason.",
    "Consider a decision shaped by other people's approval. What would you choose on the evidence alone?"
  ],
  [
    "The Iron Crown",
    "The hour does not ask whether its king is weary. It arrives, and the duty stands.",
    "Name the obligation before you today. Decide how to meet it, including any necessary rest, without bargaining with your mood."
  ],
  [
    "The Wasteland",
    "When the road turns to ash, count what remains and keep your direction.",
    "Recall a setback. Identify the resources still at your disposal and the next useful step."
  ],
  [
    "The Grey Blade",
    "A blade drawn in anger has already escaped its master's hand.",
    "Recall a moment of irritation. Picture a response that serves your purpose rather than your temper."
  ],
  [
    "The Citadel",
    "The fortress is built in the hours no herald announces.",
    "Which ordinary, uncelebrated effort would make your position stronger a month from now?"
  ],
  [
    "The Silent Sentinel",
    "Let your conduct be the witness. The darkness needs no applause.",
    "Imagine completing a worthwhile task without telling anyone. What makes it worth doing?"
  ],
  [
    "Sovereignty",
    "A borrowed conviction is a chain disguised as a crown.",
    "Choose a belief you inherited from someone else. Examine the reasons for holding it."
  ],
  [
    "The Iron Crown",
    "An oath is not a garment to be changed with the weather.",
    "Recall a commitment that matters. What realistic action would honor it today?"
  ],
  [
    "The Wasteland",
    "The dust cannot erase the road behind you, nor decide the road ahead.",
    "Separate what has already happened from what remains within your control."
  ],
  [
    "The Grey Blade",
    "Choose your battles by their purpose, not by the insult that began them.",
    "Consider a disagreement. Is engaging with it actually worth your time and energy?"
  ],
  [
    "The Citadel",
    "A commander who cannot govern his attention commands nothing.",
    "Identify your most persistent distraction. Decide where your attention should go instead."
  ],
  [
    "The Silent Sentinel",
    "Be formidable in the work, not theatrical in the entrance.",
    "Visualize beginning a task quietly and carrying it through with full attention."
  ],
  [
    "Sovereignty",
    "Power over others is a poor substitute for power over oneself.",
    "Think about an impulse you can govern without attempting to control anyone else."
  ],
  [
    "The Iron Crown",
    "The burden of a crown is not its gold, but the promises beneath it.",
    "Consider a responsibility you accepted. What does fulfilling it actually require?"
  ],
  [
    "The Wasteland",
    "A broken engine is no reason to burn the map.",
    "Think of a method that failed. How could you repair the method without abandoning the objective?"
  ],
  [
    "The Grey Blade",
    "The sharpest edge is useless when the hand cannot distinguish friend from foe.",
    "Reflect on how better judgment could improve your use of a skill or capability."
  ],
  [
    "The Citadel",
    "The walls that matter are erected before the siege.",
    "Identify an approaching challenge. What can you prepare before it arrives?"
  ],
  [
    "The Silent Sentinel",
    "A reputation is a shadow; train the thing that casts it.",
    "Name a real ability you would develop even if no one knew your level of skill."
  ],
  [
    "Sovereignty",
    "Knowledge is not a relic to worship. It is an instrument to wield with judgment.",
    "Recall a principle you studied recently. Explain its meaning and one practical application in your mind."
  ],
  [
    "The Iron Crown",
    "A verdict must survive the same law, whether it favors the king or the beggar.",
    "Examine a choice where you might apply a different standard to yourself than to someone else."
  ],
  [
    "The Wasteland",
    "Save your strength for the distance, not the spectacle at the roadside.",
    "Think of an effort you can sustain. Distinguish useful intensity from exhaustion for its own sake."
  ],
  [
    "The Grey Blade",
    "An untested assumption is the monster you invited through the gate.",
    "Identify an assumption behind a current plan. What evidence would test it?"
  ],
  [
    "The Citadel",
    "Orders given to yourself are measured in deeds, not declarations.",
    "Choose one item on your schedule. Mentally rehearse the first practical step."
  ],
  [
    "The Silent Sentinel",
    "Silence is not surrender when it is chosen with purpose.",
    "Think of a situation where listening, observing or withholding a response would serve you better."
  ],
  [
    "Sovereignty",
    "No prophecy can relieve you of the work of becoming.",
    "Consider a future you want. Which present action contributes to it regardless of whether success is guaranteed?"
  ],
  [
    "The Iron Crown",
    "The throne is no excuse to abandon the watch.",
    "Reflect on a routine obligation that deserves attention even while you pursue larger ambitions."
  ],
  [
    "The Wasteland",
    "Repair what carries you. The road is longer than your anger.",
    "Consider the sleep, food or maintenance your next effort requires. How will you provide it?"
  ],
  [
    "The Grey Blade",
    "A scar is a record, not a commandment.",
    "Recall a past mistake or disappointment. What lesson is useful without letting the event dictate every new decision?"
  ],
  [
    "The Citadel",
    "He who mistakes the map for victory has yet to march.",
    "Identify a plan that needs execution. What observable result would show that work has begun?"
  ],
  [
    "The Silent Sentinel",
    "Stand watch over your principles when no one stands watch over you.",
    "Picture an easy shortcut that would compromise your standards. Decide how you will avoid it."
  ],
  [
    "Sovereignty",
    "The mind that cannot admit error has merely exchanged one master for another.",
    "Consider a conclusion you defend strongly. What would count as sufficient evidence to change your mind?"
  ],
  [
    "The Iron Crown",
    "Do not ask the day to be merciful. Ask your actions to be just.",
    "Consider a difficult but fair responsibility. How can you fulfill it without treating yourself or others unfairly?"
  ],
  [
    "The Wasteland",
    "Water before speed. Direction before distance.",
    "Identify the basic resources and clear destination needed before you intensify today's efforts."
  ],
  [
    "The Grey Blade",
    "The strongest guard is the one you can hold without shaking.",
    "Picture maintaining controlled technique or steady attention rather than forcing an impressive result."
  ],
  [
    "The Citadel",
    "The first victory of a campaign is an honest account of its supplies.",
    "Take a mental inventory of your available time, energy and resources. What plan fits them?"
  ],
  [
    "The Silent Sentinel",
    "Make your absence from the crowd a workshop, not a prison.",
    "Consider how solitude can help you study or reflect while preserving meaningful relationships."
  ],
  [
    "Sovereignty",
    "The highest tower is still a prison if you cannot question its foundations.",
    "Examine a rule or habit you follow. Does it serve your objective, or is it maintained by inertia?"
  ],
  [
    "The Iron Crown",
    "Justice loses its edge when it is sharpened only against your enemies.",
    "Think of someone with whom you disagree. What would a fair account of their position sound like?"
  ],
  [
    "The Wasteland",
    "The road takes its toll from everyone. Spend your strength where it buys distance.",
    "Consider where your effort produces the greatest meaningful progress and where it is being wasted."
  ],
  [
    "The Grey Blade",
    "A sword kept clean outlasts the sword swung at every shadow.",
    "Identify an unnecessary conflict or distraction you can leave alone."
  ],
  [
    "The Citadel",
    "A breach demands a repair, not a funeral for the fortress.",
    "Recall a missed task or lapse in routine. Decide how you will return to the plan."
  ],
  [
    "The Silent Sentinel",
    "Let the night find you prepared, not consumed by what it might bring.",
    "Think about an uncertainty. Identify one practical precaution, then release the rest for now."
  ],
  [
    "Sovereignty",
    "Mastery is the freedom to choose your response when instinct demands the reins.",
    "Notice a recurring urge. Imagine observing it and selecting a deliberate response."
  ],
  [
    "The Iron Crown",
    "A crown without accountability is only a heavier mask.",
    "Consider where honest measurement or feedback could make you more responsible."
  ],
  [
    "The Wasteland",
    "Keep the engine cool; a burned machine travels nowhere.",
    "Reflect on the difference between dedication and neglecting recovery. What does sustainable training look like?"
  ],
  [
    "The Grey Blade",
    "A warrior's measure is not the number of blows, but the precision of the necessary one.",
    "Choose a task where quality, accuracy or technique matters more than volume."
  ],
  [
    "The Citadel",
    "The enemy of the campaign is often a thousand small diversions.",
    "Name a recurring interruption. Picture protecting a single period of focused work."
  ],
  [
    "The Silent Sentinel",
    "The strongest presence in a room need not demand the room's attention.",
    "Consider how calm, attentive conduct can speak for itself in an upcoming interaction."
  ],
  [
    "Sovereignty",
    "Do not kneel to the image of the person you intend to become. Build him.",
    "Identify one measurable action that supports your desired development rather than merely imagining it."
  ],
  [
    "The Iron Crown",
    "A ledger of excuses cannot settle a debt of duty.",
    "Choose an unfinished responsibility. Consider how to address it, or honestly revise the commitment if circumstances changed."
  ],
  [
    "The Wasteland",
    "Even the longest night yields one more mile at dawn.",
    "Recall a period of slow progress. Picture one manageable step forward today."
  ],
  [
    "The Grey Blade",
    "The wise hunter studies the tracks before naming the beast.",
    "Consider a claim or suspicion. What facts would distinguish a plausible explanation from a confident guess?"
  ],
  [
    "The Citadel",
    "A garrison fed on promises will fall before the first winter.",
    "Identify the concrete habits that support your ambitions: study, training, nutrition, recovery or planning."
  ],
  [
    "The Silent Sentinel",
    "Never falsify the record to make the legend greater.",
    "Think about a measurement you keep. What would an accurate record reveal, even if it is less impressive?"
  ],
  [
    "Sovereignty",
    "A will forged in solitude is proven in how it meets the world.",
    "Reflect on one principle you practice alone. How will you apply it in your dealings with other people?"
  ],
  [
    "The Iron Crown",
    "The rightful standard is not the easiest one to enforce upon yourself.",
    "Choose a demanding but reasonable standard. Define what meeting it today would look like."
  ],
  [
    "The Wasteland",
    "Carry only what serves the journey; leave the wreckage where it belongs.",
    "Consider a past grievance or unnecessary obligation. What can you release without avoiding real responsibility?"
  ],
  [
    "The Grey Blade",
    "The hand that sheathes the blade at the proper hour is no less skilled than the hand that draws it.",
    "Identify when stopping, resting or changing approach would demonstrate better judgment than persisting."
  ],
  [
    "The Citadel",
    "A stronghold endures because every stone has its place.",
    "Consider the balance of your physical, intellectual and practical development. Which area requires appropriate attention?"
  ],
  [
    "The Silent Sentinel",
    "At the final bell, let the day's work speak in your place.",
    "Imagine looking back tonight. Which worthwhile completed action would make the day meaningful?"
  ]
];
 function daily(d){if(!I.isDate(d))throw Error("Invalid date");const i=((I.dayNum(d)%maxims.length)+maxims.length)%maxims.length;return {theme:maxims[i][0],quote:maxims[i][1],prompt:maxims[i][2],index:i}}
 const yearOf=d=>Number(d.slice(0,4)),sum=a=>a.reduce((n,x)=>n+x,0),strength=l=>["upper","lower"].includes(l.id)&&l.stats.includes(0)&&I.full(l);
 function years(s,today){const earliest=Math.min(yearOf(s.start),...((s.workouts||[]).map(w=>yearOf(w.date))),...((s.metrics||[]).map(w=>yearOf(w.date))),...Object.values(s.milestones||{}).map(w=>yearOf(w.date)));return Array.from({length:Math.max(1,yearOf(today)-earliest+1)},(_,i)=>yearOf(today)-i)}
 function upto(s,d){return {...s,logs:s.logs.filter(x=>x.date<=d),workouts:(s.workouts||[]).filter(x=>x.date<=d),metrics:(s.metrics||[]).filter(x=>x.date<=d),attempts:(s.attempts||[]).filter(x=>x.date<=d),raider:{...(s.raider||{}),outcomes:(s.raider?.outcomes||[]).filter(x=>x.date<=d)},milestones:Object.fromEntries(Object.entries(s.milestones||{}).filter(([,x])=>x.date<=d))}}
 const datedXP=(s,d)=>sum(s.logs.filter(l=>l.date<=d).map(l=>l.xp))+sum((s.attempts||[]).filter(a=>a.date<=d&&a.won).map(a=>bossAt(a.boss).reward));
 function annual(s,y,today,achievementList){
  if(!Number.isInteger(y)||!years(s,today).includes(y))throw Error("Invalid chronicle year");
  const start=y+"-01-01",last=y+"-12-31",end=today<last?today:last,prev=I.dayIso(I.dayNum(start)-1),inRange=x=>x.date>=start&&x.date<=end;
  const logs=s.logs.filter(inRange),workouts=(s.workouts||[]).filter(inRange),metrics=(s.metrics||[]).filter(inRange);
  const days=(rows)=>new Set(rows.map(x=>x.date)).size,allDates=new Set([...logs,...workouts,...metrics].map(x=>x.date));
  const strengthDays=new Set([...logs.filter(strength),...workouts.filter(w=>w.kind==="strength")].map(x=>x.date)).size;
  const measure=(ids)=>{const a=logs.filter(l=>ids.includes(l.id)&&l.measurement);return {total:a.length?sum(a.map(l=>l.measurement.amount)):null,days:days(a),count:a.length}};
  const study=measure(["cf","micro","research"]),czech=measure(["czech"]),chess=measure(["chess"]),meditation=measure(["meditation"]);
  const lessons=logs.filter(l=>/^lesson-\d+-\d+$/.test(l.id));
  const campaigns=(s.campaigns||[]).filter(c=>c.month.startsWith(String(y)+"-")&&c.month<=end.slice(0,7)).map(c=>({...c,...AscensionCampaigns.progress(s,c,today)}));
  const previousAchievements=new Set(achievementList(upto(s,prev)).filter(a=>a.earned).map(a=>a.id));
  const unlocked=achievementList(upto(s,end)).filter(a=>a.earned&&!previousAchievements.has(a.id));
  const skillXp=attrs.map((name,i)=>({name,xp:sum(logs.filter(l=>l.stats.includes(i)).map(l=>l.xp))})).sort((a,b)=>b.xp-a.xp||a.name.localeCompare(b.name));
  const before=datedXP(s,prev),after=datedXP(s,end);
  const months=Array.from({length:12},(_,i)=>{const m=y+"-"+String(i+1).padStart(2,"0"),d=m+"-01";if(d>end)return {month:m,future:true,value:null};
   const next=AscensionCampaigns.nextMonth(m)+"-01",last=I.dayIso(I.dayNum(next)-1),stop=last<end?last:end,rows=logs.filter(l=>l.date>=d&&l.date<=stop),ws=workouts.filter(w=>w.date>=d&&w.date<=stop),ms=metrics.filter(w=>w.date>=d&&w.date<=stop);
   const covered=stop>=s.start;
   const xp=datedXP(s,stop)-datedXP(s,I.dayIso(I.dayNum(d)-1));
   return {month:m,covered,active:new Set([...rows,...ws,...ms].map(x=>x.date)).size,training:new Set([...rows.filter(strength),...ws.filter(w=>w.kind==="strength")].map(x=>x.date)).size,xp,value:covered?1+Math.floor(datedXP(s,stop)/250):null};
  });
  const metricTrends=Object.entries(I.metrics).map(([id,spec])=>{const a=metrics.filter(m=>m.id===id).sort((a,b)=>a.date.localeCompare(b.date));return a.length?{id,label:spec.label,unit:spec.unit,first:a[0],last:a.at(-1),count:a.length,change:a.length>1?a.at(-1).value-a[0].value:null}:null}).filter(Boolean);
  return {year:y,start,end,partial:end<last,recordedFrom:s.start>start?s.start:start,active:allDates.size,strengthDays,workoutSessions:workouts.length,workoutMinutes:workouts.some(w=>w.duration!==null)?sum(workouts.filter(w=>w.duration!==null).map(w=>w.duration)):null,study,czech,chess,meditation,lessonMinutes:lessons.length*5,lessonDays:days(lessons),quests:logs.filter(I.full).filter(l=>!/^lesson-\d+-\d+$/.test(l.id)&&l.id!=="raider-victory").length,bossWins:(s.attempts||[]).filter(a=>a.won&&inRange(a)).length,huntWins:(s.raider?.outcomes||[]).filter(a=>a.won&&inRange(a)).length,campaigns,unlocked,skillXp,earnedXP:after-before,levelStart:1+Math.floor(before/250),levelEnd:1+Math.floor(after/250),legacyUndatedXP:100*Object.values(s.wins||{}).filter(Boolean).length,months,metricTrends};
 }
 function narrative(a){const hrs=m=>m.total===null?"not measured":I.fmt(m.total/60)+" hours",top=a.skillXp.filter(x=>x.xp>0).slice(0,3);
  return ["This "+(a.partial?"year-to-date":"annual")+" chronicle covers "+a.start+" through "+a.end+". It contains "+a.active+" distinct dates with recorded activity, "+a.strengthDays+" strength-training days and "+a.earnedXP+" dated XP earned. "+(a.active?"Your records document effort, not every action you took. Missing entries are unknown.":"No activity has been recorded in this period yet; this is not evidence that you did nothing."),
  "Measured academic study: "+hrs(a.study)+"; Czech: "+hrs(a.czech)+"; chess: "+hrs(a.chess)+"; meditation: "+hrs(a.meditation)+". Reasoning Academy completed blocks total "+I.fmt(a.lessonMinutes/60)+" hours. You earned "+a.unlocked.length+" rare achievement(s) and completed "+a.campaigns.filter(c=>c.earned).length+" closed campaign(s). "+(top.length?"The largest recorded skill-XP gains were "+top.map(x=>x.name+" (+"+x.xp+")").join(", ")+".":"No skill gains are recorded."),
  "For the next period, choose a small number of measurable objectives and compare like-for-like records. Preserve regular training and appropriate recovery, deliberate learning and honest logging. Use the record to guide a sustainable plan, not to infer ability, health or personal worth from game XP."];
 }
 return {maxims,daily,years,annual,narrative};
})();