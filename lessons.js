/* Daily reasoning lessons: original practice variants, not an IQ test. */
const AscensionLessons=(()=>{
const blockMs=300000, I=AscensionInsights;
const topics=[
["Arithmetic sequences",[4,19],"Subtract consecutive terms. A constant difference means add the same amount each time.","3, 7, 11, 15 → 19, because the difference is +4."],
["Geometric sequences",[4,19],"Divide consecutive terms to identify a constant ratio. Multiply the last term by that ratio.","2, 6, 18, 54 → 162, using ×3."],
["Linear equations",[4,14],"Isolate the variable by undoing addition or subtraction, then division.","3x + 5 = 20 → 3x = 15 → x = 5."],
["Unit rates",[4,14],"Multiply a per-unit rate by the quantity. Keep track of units.","7 items per minute for 4 minutes = 28 items."],
["Squares and operations",[4,19],"Apply powers before addition. Squaring a number means multiplying it by itself.","6² + 3 = 36 + 3 = 39."],
["Part-whole counting",[4,19],"Add disjoint groups to find their combined count. Do not count the same item twice.","4 red and 7 blue stones = 11 stones."],
["Deduction",[4,14],"Apply universal premises to a specific member. Do not reverse a one-way implication.","All oaks are trees; this is an oak; therefore it is a tree."],
["Classification",[4,14],"Identify the shared category of most items, then choose the one outside it.","Oak, birch, pine, copper: copper is a metal, not a tree."],
["Alternating differences",[4,19],"Look for two repeating operations instead of forcing a single pattern.","10, 15, 13, 18, 16 → 21 (+5, −2)."],
["Letter-number codes",[4,19],"Translate each letter into its alphabet position before calculating.","A=1, C=3, F=6; C+F=9."],
["Clock arithmetic",[4,19],"Add elapsed hours and wrap around after 12.","9 + 5 hours = 2 on a 12-hour clock."],
["Analogies",[4,14],"Describe the exact relationship, then apply it to the second pair.","Hand : glove :: foot : sock (a garment worn on that body part)."],
["Second differences",[4,19],"Calculate adjacent differences, then the differences between those differences. Extend both layers.","2, 5, 10, 17, 26 → differences 3, 5, 7, 9; next +11 → 37."],
["Function composition",[4,14],"Evaluate the inner function first, then use its output as the outer input.","f(x)=2x+1; f(3)=7, f(f(3))=15."],
["Consecutive integers",[4,14],"For three consecutive integers, divide their sum by 3 to find the middle, then add 1 for the largest.","Sum 24 → middle 8 → largest 9."],
["Probability without replacement",[4,14],"Multiply conditional probabilities, reducing both the desired count and total after the first success.","3 red out of 5: P(two red)=3/5 × 2/4 = 0.30."],
["Percentage changes",[4,14],"Convert percentages to multipliers. Successive percentages use different bases.","100 reduced 20%, then raised 25%: 100 × .8 × 1.25 = 100."],
["Syllogisms",[4,14],"If A is contained in B and B excludes C, then A excludes C. Do not assume the reverse.","All squares are rectangles; no rectangles are circles; no squares are circles."],
["Alternating multiplication",[4,19],"Track operation parity: multiply, add, multiply, add. Follow the next operation.","3, 6, 10, 20, 24 → 48 (×2, +4)."],
["Combined work rates",[4,14],"Add rates, not times. Subtract the known worker's rate from the combined rate.","Together 6 days; A takes 10: 1/6 − 1/10 = 1/15, so B takes 15 days."],
["Painted cubes",[4,19],"Exactly two painted faces occur on edges, excluding corner cubes. There are 12 edges.","A 4×4×4 cube: 12(4−2)=24 edge cubes."],
["Handshake counting",[4,14],"Each pair counts once. Multiply n by n−1, then divide by 2.","6 people → 6×5/2 = 15 handshakes."],
["Truth-tellers and liars",[4,14],"Test each possible truth value against its own statement, rejecting contradictions.","R says both are liars. If true, R would lie; impossible. R lies and S tells the truth."],
["Distance and speed",[4,14],"Distance equals rate multiplied by time. Find the rate first if needed.","120 km in 2 hours = 60 km/h; in 5 hours = 300 km."]
];
const todayTopics=d=>Array.from({length:3},(_,i)=>((I.dayNum(d)*3+i)%24+24)%24);
function practice(d,k,round=0){
 const r=rng("lesson-v1|"+d+"|"+k+"|"+round),pick=n=>Math.floor(r(4294967296)/4294967296*n);
 return Array.from({length:3},(_,i)=>{
 const a=2+pick(7),b=2+pick(6),c=2+pick(5),n=5+pick(7);let p="",answer,wrong=[],why="";
 switch(k){
 case 0:p=[a,a+b,a+2*b,a+3*b].join(", ")+", ?";answer=a+4*b;why="Add "+b+".";break;
 case 1:p=[a,a*c,a*c*c,a*c**3].join(", ")+", ?";answer=a*c**4;why="Multiply by "+c+".";break;
 case 2:p=a+"x + "+b+" = "+(a*c+b)+". Find x.";answer=c;why="Subtract "+b+", then divide by "+a+".";break;
 case 3:p=a+" items per minute for "+b+" minutes. Total?";answer=a*b;why=a+" × "+b;break;
 case 4:p=a+"² + "+b+" = ?";answer=a*a+b;why=a+" × "+a+" + "+b;break;
 case 5:p=a+" red, "+b+" blue and "+c+" green stones. Total?";answer=a+b+c;why="Add all three disjoint groups.";break;
 case 6:{const pairs=[["ravens","birds"],["oaks","trees"],["squares","rectangles"]],z=pairs[i];p="All "+z[0]+" are "+z[1]+". X belongs to "+z[0]+". What follows?";answer="X belongs to "+z[1];wrong=["All "+z[1]+" are "+z[0],"X is not among "+z[1],"Nothing follows"];why="Apply the universal premise to X.";break}
 case 7:{const z=[["Copper","Oak","Birch","Pine"],["Triangle","Gold","Silver","Iron"],["Carrot","Violin","Flute","Trumpet"]][i];p="Which does not share the others' category?";answer=z[0];wrong=z.slice(1);why="The other three belong to the same category.";break}
 case 8:p=[20,20+a,20+a-b,20+2*a-b].join(", ")+", ? (alternate +"+a+" and −"+b+")";answer=20+2*a-2*b;why="Subtract "+b+" from the last term.";break;
 case 9:p="A=1, B=2, etc. "+String.fromCharCode(64+a)+" + "+String.fromCharCode(64+b)+" = ?";answer=a+b;why="Add alphabet positions "+a+" and "+b+".";break;
 case 10:p=a+":00 plus "+n+" hours, on a 12-hour clock?";answer=(a+n-1)%12+1;wrong=[(answer%12)+1,((answer+2)%12)+1,((answer+5)%12)+1];why="Wrap around after 12.";break;
 case 11:{const z=[["Hand : glove :: foot : ?","Sock","Hat","Belt","Scarf"],["Bird : nest :: bee : ?","Hive","Web","Den","Pond"],["Book : read :: song : ?","Listen","Write","Draw","Measure"]][i];p=z[0];answer=z[1];wrong=z.slice(2);why="Match the same relationship.";break}
 case 12:p=Array.from({length:5},(_,j)=>a+j*b+c*j*(j-1)/2).join(", ")+", ? (constant second difference)";answer=a+5*b+10*c;why="The next difference is "+(b+4*c)+".";break;
 case 13:p="f(x) = "+a+"x + "+b+". Find f(f("+c+")).";answer=a*(a*c+b)+b;why="Inner result "+(a*c+b)+", then apply f again.";break;
 case 14:p="Three consecutive integers sum to "+(3*a+3)+". Largest?";answer=a+2;why="Middle = "+(a+1)+", largest = middle + 1.";break;
 case 15:p=a+" red and "+b+" blue. Probability of two red without replacement × 1000, rounded?";answer=Math.round(1000*a*(a-1)/((a+b)*(a+b-1)));why="Multiply "+a+"/"+(a+b)+" by "+(a-1)+"/"+(a+b-1)+".";break;
 case 16:p="Price "+a*100+" reduced 20%, then raised 25%. Final price?";answer=a*100;why="0.8 × 1.25 = 1.";break;
 case 17:{const z=[["A","B","C"],["X","Y","Z"],["P","Q","R"]][i];p="All "+z[0]+" are "+z[1]+". No "+z[1]+" are "+z[2]+". What follows?";answer="No "+z[0]+" are "+z[2];wrong=["All "+z[2]+" are "+z[0],"Some "+z[0]+" are "+z[2],"All "+z[1]+" are "+z[0]];why="Containment plus exclusion gives exclusion.";break}
 case 18:p=[b,2*b,2*b+a,4*b+2*a,4*b+3*a].join(", ")+", ? (×2, then +"+a+")";answer=8*b+6*a;why="Multiply the last term by 2.";break;
 case 19:p="A and B together take "+a+" days. A alone takes "+2*a+" days. B alone?";answer=2*a;why="1/"+a+" − 1/"+(2*a)+" = 1/"+(2*a)+" job/day.";break;
 case 20:p="Painted cube divided into "+n+" cubes per edge. Exactly two painted faces?";answer=12*(n-2);why="12 edges × "+(n-2)+" non-corner cubes per edge.";break;
 case 21:p=n+" people each shake hands once with every other person. How many?";answer=n*(n-1)/2;why="Count unordered pairs: n(n−1)/2.";break;
 case 22:{const names=[["R","S"],["A","B"],["X","Y"]][i];p=names[0]+" says ‘We are both liars.’ Both are either truth-tellers or liars. Which is true?";answer=names[0]+" lies; "+names[1]+" tells truth";wrong=["Both tell truth","Both lie",names[0]+" tells truth; "+names[1]+" lies"];why="If the statement were true it would contradict the speaker's truthfulness. If both lied, the statement would be true.";break}
 default:p="A train covers "+a*60+" km in "+b+" hours. Distance in "+(b*2)+" hours?";answer=a*120;why="Twice the duration at the same speed means twice the distance.";
 }
 if(!wrong.length){const step=Math.max(1,Math.floor(Math.abs(answer)*.12));wrong=[answer+step,answer-step,answer+2*step]}
 const options=[answer,...wrong];for(let j=3;j>0;j--){const z=pick(j+1);[options[j],options[z]]=[options[z],options[j]]}
 return {p,options,correct:options.indexOf(answer),why:why+" Answer: "+answer+"."};
 });
}
const idPattern=/^lesson-(\d{1,2})-(\d{1,3})$/;
function count(logs,d,k){return logs.filter(l=>l.date===d&&idPattern.test(l.id)&&Number(l.id.match(idPattern)[1])===k).length}
function entry(logs,d,k){if(!todayTopics(d).includes(k))throw Error("Lesson unavailable");let n=1;while(logs.some(l=>l.date===d&&l.id==="lesson-"+k+"-"+n))n++;if(n>288)throw Error("Daily lesson limit");return {id:"lesson-"+k+"-"+n,name:"Reasoning lesson · "+topics[k][0],desc:"5 minutes of reasoning practice",date:d,xp:1,stats:topics[k][1].slice()}}
function validLog(l){const m=l.id.match(idPattern);if(!m)return !l.id.startsWith("lesson-");const k=+m[1],n=+m[2];return n>=1&&n<=288&&todayTopics(l.date).includes(k)&&l.xp===1&&l.measurement===undefined&&JSON.stringify(l.stats)===JSON.stringify(topics[k][1])}
function validTimer(f,s,today){return f===null||!!f&&typeof f==="object"&&I.isDate(f.date)&&f.date>=s.start&&f.date<=today&&Number.isInteger(f.topic)&&todayTopics(f.date).includes(f.topic)&&Number.isInteger(f.elapsed)&&f.elapsed>=0&&f.elapsed<=blockMs&&["running","paused"].includes(f.status)}
function advance(f,delta){return {...f,elapsed:Math.min(blockMs,f.elapsed+Math.max(0,Math.min(2000,Math.floor(delta))))}}
return {blockMs,topics,todayTopics,practice,count,entry,validLog,validTimer,advance};
})();