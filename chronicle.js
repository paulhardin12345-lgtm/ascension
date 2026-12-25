/* Daily contemplations and Annual Chronicle. Original Ascension maxims, no fabricated attributions. */
const AscensionChronicle=(()=>{
 const I=AscensionInsights;
 const maxims=[
 ["Duty","Do the necessary thing before the convenient thing.","What responsibility have you been postponing? Picture the first concrete action you can take today."],
 ["Discipline","A promise to yourself deserves the same respect as a promise to another.","Which commitment deserves your attention today, even without an audience?"],
 ["Composure","The noise of the world need not become the noise of your mind.","Notice a thought without pursuing it. What can you control in the situation?"],
 ["Judgment","Confidence is earned by testing your conclusions, not repeating them.","Recall one belief. What evidence would cause you to revise it?"],
 ["Strength","Strength is measured not only by what you can lift, but by what you can carry responsibly.","Consider how your abilities can help you fulfill a responsibility without neglecting recovery."],
 ["Integrity","Be the same person when the room is empty.","Consider an action you would take even if nobody ever learned about it."],
 ["Patience","A foundation is built one stone at a time; haste cannot replace the stones.","What small, repeatable effort will matter more than a dramatic gesture?"],
 ["Focus","A thousand unfinished intentions weigh more than one completed task.","Choose one task and imagine giving it your undivided attention."],
 ["Courage","Courage is useful when it serves a purpose greater than proving courage.","Which reasonable discomfort is worth accepting today? Which risk is unnecessary?"],
 ["Humility","A mistake acknowledged is knowledge recovered.","Recall a mistake without defending or condemning yourself. What lesson can you apply?"],
 ["Time","An hour spent deliberately is worth more than a day spent drifting.","Where would a focused hour have the greatest practical benefit?"],
 ["Restraint","The ability to act is not an obligation to react.","Think of a recent irritation. What would a measured response look like?"],
 ["Learning","Understanding begins where imitation ends.","Pick something you recently learned. Can you explain why it works?"],
 ["Honor","A standard is revealed by the choices made when following it costs something.","What reasonable standard will you uphold today?"],
 ["Consistency","The ordinary day is where the extraordinary result is built.","What simple habit would you keep if progress were invisible for a month?"],
 ["Perspective","An obstacle is information before it is a verdict.","What has a recent obstacle taught you about your method?"],
 ["Preparation","The best response to uncertainty is preparation, not certainty invented.","Identify one uncertainty and one useful preparation within your control."],
 ["Self-command","Do not surrender the next decision to the last mistake.","Recall a setback. What choice is still available to you now?"],
 ["Restoration","A blade sharpened without pause becomes a blade worn away.","Consider how planned rest supports your next effort rather than competing with it."],
 ["Resolve","Begin with the work, not the feeling you wish would precede it.","What is the smallest useful beginning to an important task?"],
 ["Attention","What you repeatedly attend to becomes what you repeatedly practice.","Where has your attention been going? Choose one deliberate use of it."],
 ["Justice","Hold others to fair standards and yourself to honest ones.","Where might you be judging a situation by a different standard for yourself?"],
 ["Leadership","Authority without example is only noise.","How can you demonstrate a useful standard rather than demand it?"],
 ["Simplicity","A clear objective makes unnecessary battles easier to refuse.","Which distraction can you decline because it does not serve your objective?"],
 ["Persistence","Progress does not require the absence of setbacks; it requires a useful response.","What adjustment would help you continue after a difficulty?"],
 ["Temperance","More is not always better; enough is a decision made with judgment.","Think of one area where restraint would serve your goal better than excess."],
 ["Competence","Seek the skill, and let the reputation take care of itself.","What capability would you develop even without recognition?"],
 ["Accuracy","The truth does not become less useful because it is inconvenient.","What fact are you tempted to overlook, and how can you account for it?"],
 ["Purpose","Effort becomes direction when it answers a clear question: why?","Name the purpose of today's most important responsibility."],
 ["Fortitude","Steadiness is more valuable than a dramatic display of endurance.","What would a sustainable effort look like today?"],
 ["Decisions","A good decision can have a bad outcome; judge the reasoning as well as the result.","Separate one recent outcome from the quality of the decision that preceded it."],
 ["Ownership","You cannot own every outcome, but you can own your next reasonable action.","Distinguish the result you want from the action you can take."],
 ["Opportunity","Preparation makes a passing opportunity usable.","Which skill or task would prepare you for an opportunity you value?"],
 ["Perspective","Compare yourself to your own record, not another person's highlight.","What measurable improvement have you made, and what remains to be learned?"],
 ["Duty","A plan has value only when it meets the day it was made for.","Consider the next item in your plan. What will actually make it happen?"],
 ["Discernment","A strong argument welcomes a strong question.","Choose a conclusion and examine its weakest assumption."],
 ["Composure","Silence gives judgment room to arrive.","Let your breathing settle naturally. Notice the difference between an urge and a decision."],
 ["Sincerity","Do not manufacture a reason after you have already chosen the answer.","Recall a preference. What is the honest reason for it?"],
 ["Resolve","Consistency is not a punishment for being imperfect.","What would returning to your routine look like after a missed day?"],
 ["Balance","A strong life is built across several pillars, not one impressive tower.","Which important area deserves reasonable attention this week?"],
 ["Responsibility","Your word is strengthened when your actions and your limits are both honest.","Which commitment can you meet realistically?"],
 ["Courage","Acting carefully is not the opposite of acting courageously.","Where can you reduce unnecessary risk while doing something worthwhile?"],
 ["Learning","The question you avoid may contain the lesson you need.","Identify a topic you find difficult and a manageable way to study it."],
 ["Focus","The next useful action is often clearer than the perfect plan.","Choose one action that moves an important objective forward."],
 ["Respect","Self-respect grows from conduct, not contempt for others.","Think of a way to uphold your standards while treating someone else fairly."],
 ["Independence","Independent judgment includes the willingness to listen.","What sound criticism could improve your approach?"],
 ["Discipline","Structure makes effort repeatable.","Imagine arranging your environment so the useful action is the easy action."],
 ["Patience","The harvest is not improved by digging up the seed every morning.","Which result needs time, and what routine can you maintain meanwhile?"],
 ["Strength","Control is a form of power.","Choose a moment in which controlled effort would be better than maximum effort."],
 ["Perspective","A number is a record, not a definition of your worth.","Consider what a measurement can tell you, and what it cannot."],
 ["Integrity","Earn trust by making the record accurate, not impressive.","What would an honest record of your efforts look like today?"],
 ["Preparation","The quiet work before the challenge is part of the challenge.","Visualize preparing for a task before beginning it."],
 ["Wisdom","Knowing when to change the method is different from abandoning the objective.","What method might be improved without giving up the goal?"],
 ["Duty","Carry your responsibilities without making them a spectacle.","Which obligation can you fulfill quietly and well?"],
 ["Adaptability","A changed circumstance calls for a changed plan, not a false record.","What can you adjust while staying faithful to your underlying purpose?"],
 ["Gratitude","Notice the resources you already possess before demanding more.","Identify one useful ability, opportunity or relationship you can care for today."],
 ["Fortitude","A setback is not permission to abandon the rest of the day.","What worthwhile action remains possible right now?"],
 ["Discernment","Do not mistake familiarity for evidence.","Think of a claim you hear often. What would verify it?"],
 ["Self-command","A deliberate pause can be the strongest action available.","Consider a decision that benefits from waiting until you have the facts."],
 ["Purpose","Leave the day with one task done well, not ten intentions defended.","Choose a meaningful task and picture completing it with care."]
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