/* Monthly campaigns — one chosen commitment per Prague calendar month. */
const AscensionCampaigns=(()=>{
 const I=AscensionInsights;
 const defs={
 iron:{name:"The Iron Oath",title:"Oathkeeper of Iron",unit:"training days",description:"Record strength training on as many distinct days as there are normally scheduled strength sessions in the month. Workout Vault strength sessions and completed strength quests count once per day. Planned recovery and pain-free modifications matter; never train through injury to meet a target."},
 scholar:{name:"The Scholar's Crusade",title:"Scholar of the Crusade",unit:"hours",description:"Accumulate 45 hours of measured academic study during the calendar month. Checkbox-only study has no known duration and does not count."},
 bohemia:{name:"Conquest of Bohemia",title:"Voice of Bohemia",unit:"hours",description:"Accumulate 30 minutes per calendar day on average of recorded Czech practice. This is a monthly total, not a requirement to make up missed days."},
 strategist:{name:"The Grand Strategy",title:"Keeper of Strategy",unit:"days",description:"Meet the chess practice target on 20 distinct days. The target follows the mode that applied on each date."},
 academy:{name:"The Archive's Vigil",title:"Warden of the Archive",unit:"hours",description:"Complete five hours of timed reasoning lessons, 60 five-minute study blocks."},
 vitality:{name:"The Vitality Oath",title:"Steward of Vitality",unit:"days",description:"Meet all three vegetable, fruit and protein targets on at least 80% of calendar days. Extra consumption beyond a target grants no extra campaign credit."},
 treasury:{name:"The Iron Treasury",title:"Keeper of the Treasury",unit:"days",description:"Complete budget reviews on at least 80% of the month's days. This measures review consistency, not actual spending or savings."}
 };
 const month=d=>d.slice(0,7);
 function validMonth(m){return typeof m==="string"&&/^\d{4}-(0[1-9]|1[0-2])$/.test(m)&&I.isDate(m+"-01")}
 function nextMonth(m){const d=new Date(m+"-01T00:00:00Z");d.setUTCMonth(d.getUTCMonth()+1);return d.toISOString().slice(0,7)}
 function bounds(m){if(!validMonth(m))throw Error("Invalid campaign month");const start=m+"-01",end=I.dayIso(I.dayNum(nextMonth(m)+"-01")-1);return {start,end,days:I.range(start,end)}}
 function target(id,m){
  const n=bounds(m).days.length;
  if(id==="iron")return bounds(m).days.filter(d=>[1,2,4,5,6].includes(wd(d))).length;
  if(id==="scholar")return 45;
  if(id==="bohemia")return n/2;
  if(id==="strategist")return 20;
  if(id==="academy")return 5;
  if(id==="vitality"||id==="treasury")return Math.ceil(n*.8);
  throw Error("Unknown campaign");
 }
 function availableMonths(today){return [...(+today.slice(8,10)<=7?[month(today)]:[]),nextMonth(month(today))]}
 function pick(s,id,m,today){if(!Object.hasOwn(defs,id)||!availableMonths(today).includes(m))throw Error("Select the current month during its first seven days, or reserve next month.");if(s.campaigns.some(c=>c.month===m))throw Error("One campaign per month. A current selection is locked.");return {month:m,id,selected:today,target:target(id,m)}}
 function progress(s,c,today){
  const {start,end,days}=bounds(c.month),eligible=days.filter(d=>d<=today),dayset=new Set(eligible),logs=s.logs.filter(l=>dayset.has(l.date)),full=l=>I.full(l),ids=(day,id)=>logs.find(l=>l.date===day&&l.id===id);
  let value=0;
  if(c.id==="iron"){const ds=new Set(logs.filter(l=>["upper","lower"].includes(l.id)&&l.stats.includes(0)&&full(l)).map(l=>l.date));for(const w of s.workouts||[])if(dayset.has(w.date)&&w.kind==="strength")ds.add(w.date);value=ds.size}
  if(c.id==="scholar"||c.id==="bohemia"){const kinds=c.id==="scholar"?["cf","micro","research"]:["czech"];value=logs.filter(l=>kinds.includes(l.id)&&l.measurement).reduce((n,l)=>n+l.measurement.amount,0)/60}
  if(c.id==="strategist")value=new Set(logs.filter(l=>l.id==="chess"&&full(l)).map(l=>l.date)).size;
  if(c.id==="academy")value=logs.filter(l=>/^lesson-\d+-\d+$/.test(l.id)).length/12;
  if(c.id==="vitality")value=eligible.filter(d=>["veg","fruit","protein"].every(id=>full(ids(d,id)))).length;
  if(c.id==="treasury")value=new Set(logs.filter(l=>l.id==="budget"&&full(l)).map(l=>l.date)).size;
  const reached=value>=c.target-1e-8,phase=today<start?"reserved":today>end?"closed":"active";
  return {value,ratio:Math.min(1,value/c.target),reached,phase,earned:phase==="closed"&&reached,start,end,daysRemaining:today<start?days.length:Math.max(0,I.dayNum(end)-I.dayNum(today)+1)};
 }
 function validate(s,today){
  if(!Array.isArray(s.campaigns)||s.campaigns.length>1200||new Set(s.campaigns.map(c=>c.month)).size!==s.campaigns.length||!s.campaigns.every(c=>c&&validMonth(c.month)&&Object.hasOwn(defs,c.id)&&I.isDate(c.selected)&&c.selected<=today&&availableMonths(c.selected).includes(c.month)&&c.target===target(c.id,c.month)))throw Error("Invalid campaign records");
 }
 return {defs,month,nextMonth,bounds,target,availableMonths,pick,progress,validate};
})();