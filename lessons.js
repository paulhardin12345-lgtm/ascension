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

const levels=["Foundation","Applied","Challenge"],setSize=5,perLevel=30;
const guides=[["An arithmetic sequence changes by the same amount at every step. That change can be positive, negative or zero.","Subtract neighboring terms to find the difference. Verify it on another pair. For term n, add the difference n−1 times to the first term.","12, 8, 4, 0 has difference −4, so the next term is −4. The 10th term of 3, 7, 11, ... is 3 + 9 × 4 = 39.","Do not confuse the term number with the number of steps from term one."],["A geometric sequence multiplies each nonzero term by the same ratio. A negative ratio alternates signs.","Divide one term by the preceding term. Check the ratio on another pair. Multiply to move forward or divide to move backward.","81, 27, 9, 3 has ratio 1/3, so next is 1. In 2, −6, 18, −54 the ratio is −3 and the next term is 162.","Do not add the last gap when the pattern is multiplicative."],["An equation is a statement of equality. Applying the same inverse operation to both sides preserves its solution.","Collect x terms on one side and constants on the other. Divide by the remaining coefficient. Substitute your answer back into the original equation.","7x + 2 = 3x + 18 → 4x = 16 → x = 4. Check: 30 = 30.","Moving terms means adding or subtracting the same quantity from both sides."],["A rate is the quantity produced per unit of time, distance or another quantity.","Write down the units. Total = rate × time. Rate = total ÷ time. Time = total ÷ rate. Convert minutes and seconds if needed.","18 pages in 3 minutes means 6 pages/min. For 8 min, print 48 pages. Printing 72 pages takes 12 minutes.","Do not multiply when the question asks for time. Check which units cancel."],["Powers take precedence over multiplication and addition; parentheses override the normal order.","Evaluate parentheses, then powers, then multiplication/division, then addition/subtraction. Squaring means multiplying the base by itself.","(5 + 2)² = 49, but 5² + 2 = 27. Also 3 × 4² − 5 = 43.","2x² is 2 × (x²), not (2x)²."],["Disjoint groups can be added directly. For overlapping groups, count their shared members only once.","Identify the known groups and the quantity requested. Add disjoint groups, subtract from the total for a missing group, or subtract the overlap once.","17 chess players and 12 swimmers, including 5 who do both, gives 17 + 12 − 5 = 24 distinct people.","Adding overlapping groups without a correction counts shared members twice."],["Deduction is about what must follow, not what seems likely. A universal premise applies to every member of its category.","Rewrite all A are B as A implies B. Membership in A implies B; not-B implies not-A. Membership in B alone does not establish A.","All licensed pilots passed a test. Mara is a licensed pilot, so she passed. Someone who failed cannot be a licensed pilot under that premise.","Do not reverse an implication or infer more than the stated premises guarantee."],["Classification identifies a precise feature shared by choices. A valid odd-one-out answer fails the same criterion that the other choices satisfy.","Read the named criterion, compare each choice against it, and reject superficial similarities. When the rule involves numbers, calculate it for every option.","Oak, birch and pine are trees; copper is a metal. 9, 16 and 25 are perfect squares; 30 is not.","Use the same stated category for every option, not an arbitrary extra feature."],["An alternating sequence follows two rules in turn, not one constant difference.","Write consecutive gaps with their signs. Compare odd-position gaps and even-position gaps. Count which operation is next.","10, 15, 13, 18, 16 has gaps +5, −2, +5, −2. The next is +5, giving 21.","Do not average the gaps or repeat the most recent operation automatically."],["A letter-number code assigns a numerical value to every symbol. Always use the code explicitly stated in the question.","For A=1 to Z=26, write the alphabet position. Reverse coding uses 27 minus that position. For a shift, apply it to each letter separately.","C=3 and H=8, so C+H=11. In a reverse code C=24 and H=19, giving 43.","Check whether the code starts at zero or one and whether it is forward, reversed or shifted."],["Clock arithmetic wraps after 12 or 24 hours; minutes carry at 60 rather than 100.","Convert the starting time to minutes, add or subtract the elapsed time, wrap by 720 or 1440 minutes and convert back.","10:45 plus 2 h 30 min is 13:15 on a 24-hour clock or 1:15 on a 12-hour clock.","A 12-hour remainder of zero means 12; 24-hour midnight is 00:00."],["Analogies test the relationship between two terms, rather than a loose similarity.","Describe the first pair precisely: part to whole, tool to purpose, category to member, or another relation. Keep the direction. Apply the same rule to the second pair.","Bird : nest :: bee : hive describes animal to dwelling. Wheel : bicycle :: page : book describes part to whole.","An associated word is not necessarily the answer; preserve the relationship's direction."],["A constant second difference means the first differences themselves form an arithmetic sequence.","List first differences. Subtract adjacent first differences. Extend this pattern to find the next gap, then add that gap to the last term.","2, 5, 10, 17, 26 has gaps 3, 5, 7, 9. Their difference is 2. Next gap 11; next term 37.","Add the new first difference, not the second difference directly, to the last term."],["Composition uses one function's output as another function's input.","For f(g(x)), calculate g(x) first. Substitute its entire result into f. For f(f(x)), apply the same rule twice.","f(x)=2x+1, g(x)=x−3. f(g(8))=f(5)=11, but g(f(8))=g(17)=14.","Composition order matters; f(g(x)) is not f(x) multiplied by g(x)."],["Consecutive integers differ by one. Consecutive even or odd integers differ by two.","For an odd number of equally spaced integers, divide their sum by their count to find the middle. Move the required number of steps from the middle.","Five consecutive integers sum to 60: their middle is 12, and the values are 10, 11, 12, 13, 14.","Use step two if the question specifies consecutive even or odd integers."],["Drawing without replacement changes the population after every draw. Each later probability is conditional on earlier outcomes.","Write the first probability, remove the drawn item from the favorable and total counts as appropriate, multiply the conditional probabilities. If either order is allowed, add disjoint order probabilities.","Four red and six blue: two red = 4/10 × 3/9 = 2/15, about 13.33%. Red then blue = 4/10 × 6/9.","Do not square the original probability unless sampling is with replacement."],["A percentage change is a multiplier of the current value: 1+p/100 for an increase, 1−p/100 for a decrease.","Identify the starting value, apply each multiplier in order, and round only at the end. Reverse a change by dividing by its multiplier.","200 reduced 20% gives 160. Then increasing by 25% gives 200, but increasing by 20% gives 192.","Equal percentage increases and decreases usually do not cancel because their bases differ."],["Syllogisms combine category premises. A conclusion must hold in every arrangement consistent with those premises.","Visualize sets. All A are B means A lies inside B. No B are C means disjoint sets. Some A are B means at least one shared member. Test the conclusion against alternative arrangements.","All A are B; no B are C: no A are C. Some A are B; all B are C: some A are C.","Do not reverse containment or assume existence from a universal statement alone."],["An alternating multiplication sequence follows a repeating cycle such as multiply, add, multiply, add.","Test each operation on adjacent terms. Confirm the cycle twice, then determine which operation is next.","3, 6, 10, 20, 24 follows ×2, +4, ×2, +4. The next is 48, then 52.","Multiplying before adding is not equivalent to adding before multiplying."],["Workers contribute a fraction of a job per time unit. Their rates, not their completion times, add.","Convert time t to rate 1/t. Add simultaneous rates and invert. To find an unknown rate, subtract the known rate from the combined rate.","A takes 12 h and B takes 6 h. Together 1/12 + 1/6 = 1/4 job/h, so 4 h.","Do not add or simply average the completion times."],["A painted cube cut into n≥2 equal pieces along each edge has corners, edge interiors, face interiors and a completely unpainted interior.","Three painted faces: 8. Two: 12(n−2). One: 6(n−2)². None: (n−2)³. Select the region matching the question.","For n=4, counts are 8 corners, 24 edge cubes, 24 face-interior cubes and 8 unpainted cubes; total 64.","Exclude corners from edge counts, and exclude corners and edges from face interiors."],["Each handshake between two people is an unordered pair. Counting A–B and B–A separately doubles the total.","For n people, multiply n by n−1 and divide by two. For two disjoint groups where only cross-group pairs count, multiply group sizes.","Eight people make 8×7/2=28 handshakes. Three people greeting five others produces 3×5=15 cross-group greetings.","Divide by two only when the counting method counts every pair in both directions."],["Truth-tellers always make true statements and liars always make false statements. Their statements impose logical constraints.","Assign truth values to all people, evaluate the statements and reject assignments in which a statement's truth disagrees with its speaker's type. For two people test four assignments.","R says 'We are both liars.' If true, R is a liar, contradiction. If both lie, the claim is true, also contradiction. Thus R lies and the other tells truth.","Negating 'both' means at least one is not, not necessarily neither."],["At constant speed, distance = speed × time. For a journey with multiple legs, use total distance and total time together.","Convert units. Divide distance by time to get speed; multiply speed and time for distance; divide distance by speed for time. Average speed is total distance ÷ total time.","120 km in 2 h gives 60 km/h. A 60-km outward leg at 60 km/h and return at 30 km/h averages 120/3=40 km/h.","Do not average the speeds directly unless the time spent at each speed is equal."]];
const cache=new Map(), people=["Mara","Ivo","Lena","Tomas","Nora","Eli","Ada","Milan","Ruth","Dara","Oren","Vera","Leo","Nina","Pavel","Sara","Adam","Eva","Mira","Jonas","Alma","Karel","Iris","Hana","Dorian","Sofia","Rian","Tara","Oskar","Elin"];
const groups=[
["trees",["Oak","Birch","Pine","Maple","Cedar","Elm"],["Copper","Granite","Wool"]],
["metals",["Gold","Silver","Iron","Copper","Tin","Zinc"],["Oak","Glass","Leather"]],
["musical instruments",["Violin","Flute","Trumpet","Cello","Oboe","Harp"],["Carrot","Hammer","Compass"]],
["birds",["Robin","Owl","Eagle","Sparrow","Swan","Finch"],["Salmon","Lizard","Rabbit"]],
["planets",["Mercury","Venus","Earth","Mars","Jupiter","Saturn"],["Moon","Sun","Sirius"]],
["units of length",["Metre","Kilometre","Inch","Foot","Yard","Centimetre"],["Litre","Kilogram","Second"]],
["programming languages",["Python","Java","Ruby","Rust","Swift","Kotlin"],["HTML","JPEG","HTTP"]],
["geometric polygons",["Triangle","Square","Pentagon","Hexagon","Octagon","Nonagon"],["Circle","Sphere","Cylinder"]],
["prime numbers",["2","3","5","7","11","13"],["9","15","21"]],
["perfect squares",["4","9","16","25","36","49"],["12","20","30"]]
];
const relations=[
["animal to typical dwelling",["Bee","Hive"],["Bird","Nest"],["Rabbit","Burrow"],["Spider","Web"],["Fox","Den"]],
["tool to primary purpose",["Scissors","Cut"],["Thermometer","Measure temperature"],["Compass","Find direction"],["Scale","Measure mass"],["Clock","Measure time"]],
["part to whole",["Page","Book"],["Wheel","Bicycle"],["Key","Keyboard"],["Petal","Flower"],["Brick","Wall"]],
["young animal to adult animal",["Calf","Cow"],["Kitten","Cat"],["Puppy","Dog"],["Foal","Horse"],["Chick","Chicken"]],
["opposite meaning",["Hot","Cold"],["Early","Late"],["Open","Closed"],["Full","Empty"],["Wide","Narrow"]],
["person to typical workplace",["Librarian","Library"],["Baker","Bakery"],["Pharmacist","Pharmacy"],["Mechanic","Garage"],["Teacher","School"]],
["quantity to SI base unit",["Duration","Second"],["Mass","Kilogram"],["Length","Metre"],["Thermodynamic temperature","Kelvin"],["Electric current","Ampere"]],
["polygon to number of sides",["Triangle","3"],["Square","4"],["Pentagon","5"],["Hexagon","6"],["Octagon","8"]],
["material to common product",["Clay","Pottery"],["Wool","Yarn"],["Wood pulp","Paper"],["Milk","Cheese"],["Grapes","Wine"]],
["instrument to measured quantity",["Barometer","Air pressure"],["Speedometer","Speed"],["Voltmeter","Voltage"],["Odometer","Distance"],["Ammeter","Current"]]
];
function make(k,l,i){
 const x=i+2+31*l,a=3+i%10+l*3,b=2+Math.floor(i/10)+l,c=2+(i*3+l)%7,n=5+i%13;
 const r=(v,d=2)=>Number(v.toFixed(d)),seq=v=>v.join(", ");
 let p="",ans,wrong=[],why="",hint="",check=null,domain=()=>true;
 const put=(v,ex,others=[],verify=null)=>{ans=v;why=ex;wrong=others;check=verify||((z)=>z===v)};
 switch(k){
 case 0:{const f=2*x+1,d=l===1?-b:b,j=l===2?5+i%5:4,T=t=>f+t*d;
 p=l===2?"An arithmetic sequence begins "+seq([T(0),T(1),T(2)])+". Find term "+(j+1)+".":"Constant difference: "+seq([T(0),T(1),T(2),T(3)])+", ?. Find the next term.";
 put(T(j),"Difference = "+d+". Move "+j+" steps from "+f+": "+f+" + "+j+" × ("+d+") = "+T(j)+".",[T(j-1),T(j+1)],z=>z-f===j*d);hint="Compare adjacent terms and count the number of steps.";break}
 case 1:{const m=l===1?-2-i%3:2+i%4,T=j=>x*m**j;
 p=l===2?"A geometric sequence is ?, "+T(1)+", "+T(2)+", "+T(3)+". Find its first term.":"A geometric sequence is "+seq([T(0),T(1),T(2),T(3)])+", ?. Find the next term.";
 put(l===2?x:T(4),l===2?"The ratio is "+m+". Divide "+T(1)+" by "+m+" to obtain "+x+".":"Ratio = "+m+". Multiply "+T(3)+" by ("+m+") to obtain "+T(4)+".",[T(3)+m,T(3)*Math.abs(m),T(1),T(2)],z=>l===2?z*m===T(1):z===T(3)*m);hint="Divide adjacent nonzero terms and verify the ratio.";break}
 case 2:{const v=x,R=l===0?a*v+b:l===1?a*v-b:a*v+b;
 p=l===0?a+"x + "+b+" = "+R+". Find x.":l===1?a+"x − "+b+" = "+R+". Find x.":(a+3)+"x + "+b+" = 3x + "+R+". Find x.";
 put(v,l===0?"Subtract "+b+", then divide "+(R-b)+" by "+a+".":l===1?"Add "+b+", then divide "+(R+b)+" by "+a+".":"Subtract 3x and "+b+" from both sides: "+a+"x = "+a*v+". Divide by "+a+".",[v+b,v-b,R],z=>l===0?a*z+b===R:l===1?a*z-b===R:(a+3)*z+b===3*z+R);hint="Undo operations equally on both sides; check by substitution.";break}
 case 3:{const t=b+3,T=x*t;
 p=l===0?"A machine makes "+x+" parts per minute. How many in "+t+" minutes?":l===1?"A machine makes "+T+" parts in "+t+" minutes at a constant rate. Parts per minute?":"A machine makes "+x+" parts per minute. How many seconds to make "+T+" parts?";
 put(l===0?T:l===1?x:t*60,l===0?x+" × "+t+" = "+T+" parts.":l===1?T+" ÷ "+t+" = "+x+" parts/min.":T+" ÷ "+x+" = "+t+" min. Multiply by 60 = "+t*60+" seconds.",[x+t,T,t],z=>l===0?z===x*t:l===1?z*t===T:z*x===T*60);domain=z=>z>=0;hint="Identify total, rate and time; check units.";break}
 case 4:{const v=x+2,T=l===0?v*v+b:l===1?(v+b)**2:2*v*v-b;
 p=l===0?"Calculate "+v+"² + "+b+".":l===1?"Calculate ("+v+" + "+b+")².":"Calculate 2 × "+v+"² − "+b+".";
 put(T,l===0?v+" × "+v+" + "+b+" = "+T+".":l===1?"Add inside parentheses: "+(v+b)+"² = "+T+".":"Square first: 2 × "+v*v+" − "+b+" = "+T+".",[v*v+b,(v+b)**2,(2*v)**2-b]);hint="Follow parentheses, powers, multiplication, addition/subtraction.";break}
 case 5:{const red=x,blue=b+4,both=Math.min(blue-1,2+i%4),T=red+blue+c;
 p=l===0?"Separate groups contain "+red+" red, "+blue+" blue and "+c+" green stones. Total?":l===1?"A bag contains "+T+" stones. "+red+" are red and "+blue+" are blue; all others are green. How many green?":red+" people play chess, "+blue+" swim, and "+both+" do both. How many distinct people do at least one?";
 put(l===0?T:l===1?c:red+blue-both,l===0?"Add the disjoint groups: "+red+" + "+blue+" + "+c+".":l===1?"Subtract both known groups: "+T+" − "+red+" − "+blue+" = "+c+".":"Subtract the shared group once: "+red+" + "+blue+" − "+both+" = "+(red+blue-both)+".",[red+blue,T-red,T-blue,red+blue+both],z=>l===0?z===T:l===1?z+red+blue===T:z+both===red+blue);domain=z=>z>=0;hint="Check whether groups overlap or are disjoint.";break}
 case 6:{const pair=[["ravens","birds"],["oaks","trees"],["squares","rectangles"],["licensed pilots","people who passed a test"],["triangles","polygons"],["violins","instruments"],["gold objects","metal objects"],["even integers","integers"],["maples","plants"],["certified members","registered members"]][i%10],[A,B]=pair,P=people[i%30];
 p="Assume all "+A+" are "+B+". "+P+(l===0?" belongs to "+A:l===1?" does not belong to "+B:" belongs to "+B)+". "+(l===2?"What can be concluded about membership in "+A+"?":"What must follow?");
 if(l===0)put(P+" belongs to "+B,"The universal rule applies to this member.",[P+" does not belong to "+B,"All "+B+" are "+A,"Nothing follows"]);
 if(l===1)put(P+" does not belong to "+A,"Membership in "+A+" would imply membership in "+B+", contradicting the premise.",[P+" belongs to "+A,"All "+B+" are "+A,"Nothing follows"]);
 if(l===2)put("Cannot be determined","The implication goes only from "+A+" to "+B+". Membership in the larger category does not establish membership in the smaller one.",["Must belong to "+A,"Must not belong to "+A,"Must belong to every category"]);
 hint="Draw an implication arrow. Which direction is actually justified?";break}
 case 7:{const [g,yes,no]=groups[i%10],off=Math.floor(i/10),out=no[off%3],members=[yes[off%6],yes[(off+1)%6],yes[(off+2)%6]];
 if(l===0){p="Which is NOT in the category "+g+"?";put(out,"Only "+out+" is outside "+g+".",members)}
 if(l===1){const v=yes[(off+3)%6];p="Which option belongs to the category "+g+"?";put(v,"Only "+v+" belongs to "+g+".",no)}
 if(l===2){p="Three of these are "+g+". Which is the exception?";put(out,"The other three are "+g+"; "+out+" is not.",[yes[off%6],yes[(off+2)%6],yes[(off+4)%6]])}
 hint="Apply the named criterion to each choice.";break}
 case 8:{const first=30+x,T=j=>first+Math.ceil(j/2)*a-Math.floor(j/2)*b,last=3+l;
 p="Repeat +"+a+", then −"+b+": "+seq(Array.from({length:last+1},(_,j)=>T(j)))+", ?. Find the next term.";
 put(T(last+1),"The next operation is "+((last+1)%2?("+"+a):("−"+b))+", so the answer is "+T(last+1)+".",[T(last)+a-b,T(last)-a],z=>z===T(last+1));hint="Count the gaps to determine the next operation.";break}
 case 9:{const u=1+i%26,v=1+(i*7+Math.floor(i/26)+l*3)%26,F=j=>String.fromCharCode(64+j),shift=l===2?b:0,V=j=>l===1?27-j:j+shift;
 p=(l===0?"A=1, B=2, ..., Z=26. ":l===1?"A=26, B=25, ..., Z=1. ":"A=1 through Z=26; add "+shift+" to each position. ")+F(u)+" + "+F(v)+" = ?";
 put(V(u)+V(v),F(u)+" maps to "+V(u)+" and "+F(v)+" to "+V(v)+". Add them.",[u+v,Math.abs(V(u)-V(v))],z=>z-V(u)===V(v));hint="Translate each letter separately using the stated code.";break}
 case 10:{const h=1+i%12,mi=l===0?0:15*(i%4),ex=l===0?60*(2+Math.floor(i/12)+i%4):l===1?60*b+15*(1+i%3):60*(10+b)+15*(i%4),mod=l===2?1440:720,sign=l===2?-1:1,base=h*60+mi,T=base+sign*ex;
 const F=v=>{const u=(v%mod+mod)%mod,H=Math.floor(u/60),M=u%60;return (mod===720?(H||12):String(H).padStart(2,"0"))+":"+String(M).padStart(2,"0")};
 p="A "+(mod===720?"12":"24")+"-hour clock reads "+F(base)+". What does it read "+Math.floor(ex/60)+" h "+ex%60+" min "+(sign===1?"later":"earlier")+"?";
 put(F(T),"Convert to minutes, "+(sign===1?"add":"subtract")+" "+ex+", then wrap at "+mod/60+" hours.",[F(T+60),F(T-30),F(T+120)]);hint="Carry minutes into hours and allow for wraparound.";break}
 case 11:{const g=relations[i%10],pairs=g.slice(1),off=Math.floor(i/10),u=pairs[off%5],v=pairs[(off+1)%5],alternates=pairs.filter(z=>z!==v);
 if(l===0){p=u[0]+" : "+u[1]+" :: "+v[0]+" : ? ("+g[0]+")";put(v[1],"The relation is "+g[0]+": "+v[0]+" corresponds to "+v[1]+".",alternates.slice(0,3).map(z=>z[1]))}
 if(l===1){p=u[1]+" : "+u[0]+" :: "+v[1]+" : ? (reverse "+g[0]+")";put(v[0],"The relation is reversed. "+v[1]+" corresponds to "+v[0]+".",alternates.slice(0,3).map(z=>z[0]))}
 if(l===2){p="Complete the analogy (same direction, "+g[0]+"): ? : "+v[1]+" :: "+u[0]+" : "+u[1];put(v[0],v[0]+" pairs with "+v[1]+" in the same relation as the example.",alternates.slice(0,3).map(z=>z[0]))}
 hint="Preserve the exact relationship and its direction.";break}
 case 12:{const d=l===1?-b:b,T=j=>x+j*a+d*j*(j-1)/2,j=l===2?7:5;
 p="Constant second differences: "+seq(Array.from({length:5},(_,t)=>T(t)))+". Find term "+(j+1)+".";
 put(T(j),"First gap "+a+"; each later gap changes by "+d+". Extend the gaps "+Array.from({length:j},(_,t)=>a+t*d).join(", ")+". The term is "+T(j)+".",[T(j-1),T(4)+d],z=>z===x+Array.from({length:j},(_,t)=>a+t*d).reduce((u,v)=>u+v,0));hint="List the first differences and compare them.";break}
 case 13:{const F=t=>a*t+b,G=t=>t-c,T=l===0?F(F(x)):l===1?F(G(x)):G(F(x));
 p="f(x) = "+a+"x + "+b+(l?" and g(x) = x − "+c:"")+". Find "+(l===0?"f(f("+x+"))":l===1?"f(g("+x+"))":"g(f("+x+"))")+".";
 put(T,l===0?"f("+x+") = "+F(x)+", then f("+F(x)+") = "+T+".":l===1?"g("+x+") = "+G(x)+", then f("+G(x)+") = "+T+".":"f("+x+") = "+F(x)+", then g("+F(x)+") = "+T+".",[F(x),F(G(x)),G(F(x))]);hint="Start at the innermost parentheses.";break}
 case 14:{const count=l===0?3:5,step=l===2?2:1,mid=l===2?2*x:x,T=count*mid,ans=mid+(l===1?-1:1)*step*(count-1)/2;
 p=count+" consecutive "+(step===2?"even ":"")+"integers sum to "+T+". Find the "+(l===1?"smallest":"largest")+".";
 put(ans,"Middle = "+T+" ÷ "+count+" = "+mid+". Move "+(count-1)/2+" steps of "+step+" "+(l===1?"down":"up")+" to "+ans+".",[mid,mid+step,mid-step],z=>z===ans);hint="Use the average as the middle term and the stated spacing.";break}
 case 15:{const R=3+i%10+l*2,B=4+Math.floor(i/10)+l,N=R+B,ways=l===0?R*(R-1):l===1?R*B:2*R*B,ans=r(100*ways/(N*(N-1)));
 p="A box contains "+R+" red and "+B+" blue tokens. Draw two without replacement. Probability of "+(l===0?"two red":l===1?"red then blue":"one red and one blue in either order")+", in percent rounded to two decimal places?";
 put(ans,"Favorable ordered draws = "+ways+"; all ordered draws = "+N+" × "+(N-1)+". Divide and multiply by 100 = "+ans+"%.",[r(100*R*R/N**2),r(100*R*B/N**2),r(100*R*B/(N*(N-1))),r(100*(N-ways/(N-1))/N)],z=>z===ans);domain=z=>z>=0&&z<=100;hint="Reduce the total after the first draw. Count both orders only if requested.";break}
 case 16:{const price=10*(x+10),pct=10+5*(i%4),m=1-pct/100,up=5+5*(i%5),T=l===0?r(price*m):l===1?r(price*m*(1+up/100)):price;
 p=l===0?"A price of "+price+" falls "+pct+"%. Final price?":l===1?"A price of "+price+" falls "+pct+"%, then rises "+up+"%. Final price (round to two decimals)?":"After a "+pct+"% discount, the price is "+r(price*m)+". Original price?";
 put(T,l===0?"Multiply "+price+" by "+r(m)+" = "+T+".":l===1?"Apply "+r(m)+" then "+r(1+up/100)+": "+T+".":"Divide "+r(price*m)+" by "+r(m)+" = "+T+".",[r(price*(1+up/100)),r(price*(1+(up-pct)/100)),r(price*m)]);domain=z=>z>=0;hint="Apply percentage multipliers to the current value.";break}
 case 17:{const A="A"+(i+1),B="B"+(i+1),C="C"+(i+1);
 if(l===0){p="All "+A+" are "+B+". No "+B+" are "+C+". What necessarily follows?";put("No "+A+" are "+C,A+" lies inside "+B+", which is disjoint from "+C+".",["Some "+A+" are "+C,"All "+B+" are "+A,"All "+C+" are "+A])}
 if(l===1){p="Some "+A+" are "+B+". All "+B+" are "+C+". What necessarily follows?";put("Some "+A+" are "+C,"The existing shared members of "+A+" and "+B+" also belong to "+C+".",["All "+A+" are "+C,"No "+A+" are "+C,"All "+C+" are "+A])}
 if(l===2){p="All "+A+" are "+B+". Some "+B+" are "+C+". What necessarily follows about "+A+" and "+C+"?";put("Their overlap cannot be determined","The "+B+" members in "+C+" may or may not be in "+A+".",["Some "+A+" are "+C,"No "+A+" are "+C,"All "+A+" are "+C])}
 hint="Sketch the sets and consider alternative arrangements.";break}
 case 18:{const m=l===0?2:3+i%2,plus=b,arr=[x];for(let j=1;j<=6;j++)arr.push(j%2?arr.at(-1)*m:arr.at(-1)+plus);const at=4+l;
 p="Repeat ×"+m+", then +"+plus+": "+seq(arr.slice(0,at))+", ?. Find the next term.";
 put(arr[at],"Next operation: "+(at%2?"multiply by "+m:"add "+plus)+". The result is "+arr[at]+".",[arr[at-1]+plus,arr[at-1]*m],z=>z===arr[at]);hint="Check operation parity; do not swap the order.";break}
 case 19:{const t=3+i+l*31,A=2*t,B=3*t,T=l===0?t:l===1?r(6*t/5,1):A;
 p=l===0?"A and B each take "+A+" hours alone to complete a job. How many hours together?":l===1?"A alone takes "+A+" h; B alone "+B+" h. How many hours together, rounded to one decimal?":"A and B together finish in "+t+" h. A alone takes "+A+" h. How long does B take alone?";
 put(T,l===0?"1/"+A+" + 1/"+A+" = 1/"+t+" job/h. Invert to obtain "+t+" h.":l===1?"1/"+A+" + 1/"+B+" = 5/"+6*t+" job/h. Invert and round: "+T+" h.":"1/"+t+" − 1/"+A+" = 1/"+A+" job/h. B takes "+A+" h.",[A,A+B,t],z=>l===0?Math.abs(z*(1/A+1/A)-1)<1e-8:l===1?z===r(1/(1/A+1/B),1):z>0&&Math.abs(1/z+1/A-1/t)<1e-8);domain=z=>z>0;hint="Add or subtract rates in jobs per hour, then invert.";break}
 case 20:{const side=3+i+l*31,faces=2-l,T=faces===2?12*(side-2):faces===1?6*(side-2)**2:(side-2)**3;
 p="A cube is painted on all six faces and cut into "+side+" equal cubes along each edge. How many have exactly "+faces+" painted faces?";
 put(T,faces===2?"12 edges × "+(side-2)+" noncorner cubes = "+T+".":faces===1?"6 face interiors × ("+side+"−2)² = "+T+".":"The unpainted interior is "+(side-2)+" cubes per side, giving "+T+".",[side**3,8,12*(side-2),6*(side-2)**2]);domain=z=>z>=0&&z<=side**3;hint="Identify edge, face, or interior cubes.";break}
 case 21:{const n=x+3,g=3+i%9,T=l===0?n*(n-1)/2:l===1?n*g:n*(n-1)/2-1;
 p=l===0?n+" people each shake hands once with everyone else. How many handshakes?":l===1?"Two disjoint groups contain "+n+" and "+g+" people. Each cross-group pair shakes hands once; no within-group handshakes. Total?":n+" people all shake hands exactly once per pair except one specified pair. Total?";
 put(T,l===0?n+" × "+(n-1)+" ÷ 2 = "+T+".":l===1?n+" × "+g+" = "+T+" cross-group pairs.":"Count all pairs, then subtract 1: "+n+" × "+(n-1)+" ÷ 2 − 1 = "+T+".",[n*(n-1),n*g,n+g]);domain=z=>z>=0;hint="Count unordered pairs once.";break}
 case 22:{const A=people[i%30],B=people[(i+11+l)%30],t=(m,j)=>!!(m&(1<<j));let statement,valid;
 if(l===0){statement=A+" says, ‘We are both liars.’";valid=m=>t(m,0)===(!t(m,0)&&!t(m,1))}
 if(l===1){statement=A+" says, ‘"+B+" is a liar.’ "+B+" says, ‘We are both truth-tellers.’";valid=m=>t(m,0)===!t(m,1)&&t(m,1)===(t(m,0)&&t(m,1))}
 if(l===2){statement=A+" says, ‘At least one of us is a liar.’ "+B+" says, ‘"+A+" is a liar.’";valid=m=>t(m,0)===(!t(m,0)||!t(m,1))&&t(m,1)===!t(m,0)}
 const labels=[0,1,2,3].map(m=>A+(t(m,0)?" tells truth":" lies")+"; "+B+(t(m,1)?" tells truth":" lies")),sol=[0,1,2,3].filter(valid);
 if(sol.length!==1)throw Error("Truth puzzle not unique");p="Each person always tells the truth or always lies. "+statement+" Which assignment is consistent?";
 put(labels[sol[0]],"Test all four assignments: "+labels.map((v,j)=>v+" — "+(valid(j)?"consistent":"contradiction")).join("; ")+".",labels.filter((_,j)=>j!==sol[0]),z=>labels.includes(z)&&valid(labels.indexOf(z)));hint="Test the four possible truth-value assignments.";break}
 default:{const speed=30+x,t=b+2,d=speed*t,T=l===0?d:l===1?speed:r(2*d/(3*t));
 p=l===0?"A vehicle travels "+speed+" km/h for "+t+" hours. Distance in km?":l===1?"A vehicle covers "+d+" km in "+t+" hours at constant speed. Speed in km/h?":"A vehicle covers "+d+" km in "+t+" hours, then the same distance in "+2*t+" hours. Average speed in km/h, rounded to two decimals?";
 put(T,l===0?speed+" × "+t+" = "+T+" km.":l===1?d+" ÷ "+t+" = "+T+" km/h.":"Total distance "+2*d+" km ÷ total time "+3*t+" h = "+T+" km/h.",[d,t,speed,r(.75*speed)]);domain=z=>z>=0;hint="Use total distance divided by total elapsed time.";break}
 }
 if(typeof ans==="number"){const d=Math.max(1,Math.round(Math.abs(ans)*.08));wrong.push(ans+d,ans-d,ans+2*d,ans-2*d,ans+1,ans+2,ans+3,ans-1,ans-2,ans-3)}
 const clean=v=>typeof v==="number"?r(v,6):String(v);ans=clean(ans);
 const distractors=[...new Set(wrong.filter(z=>typeof z!=="number"||Number.isFinite(z)).map(clean))].filter(z=>z!==ans&&domain(z)&&!check(z));
 if(distractors.length<3)throw Error("Insufficient distractors "+k+"/"+l+"/"+i+" "+JSON.stringify({p,ans,distractors}));
 const options=[ans,...distractors.slice(0,3)];
 if(options.filter(check).length!==1||!check(ans))throw Error("Invalid key "+k+"/"+l+"/"+i);
 return {p,options,answer:ans,why:why+" Answer: "+ans+".",hint,verify:check};
}
function bank(k,l){
 const key=k+"|"+l;if(cache.has(key))return cache.get(key);
 const out=[],seen=new Set();for(let i=0;i<240&&out.length<perLevel;i++){
  const q=make(k,l,i),fp=q.p+"|"+q.options.map(String).sort().join("|");if(!seen.has(fp)){seen.add(fp);out.push(q)}
 }
 if(out.length!==perLevel)throw Error("Pool too small "+key+" "+out.length);
 cache.set(key,out);return out;
}
function shuffle(values,seed){const arr=values.slice(),R=rng(seed);for(let j=arr.length-1;j>0;j--){const z=Math.floor(R(4294967296)/4294967296*(j+1));[arr[j],arr[z]]=[arr[z],arr[j]]}return arr}
function practice(d,k,round=0,l=0){
 const cycle=Math.floor(round/(perLevel/setSize)),offset=(round%(perLevel/setSize))*setSize,queue=shuffle(bank(k,l),"lesson-v2|"+k+"|"+l+"|"+cycle);
 return queue.slice(offset,offset+setSize).map((q,i)=>{const options=shuffle(q.options,"options|"+k+"|"+l+"|"+round+"|"+i);return {p:q.p,options,correct:options.indexOf(q.answer),why:q.why,hint:q.hint}});
}
const idPattern=/^lesson-(\d{1,2})-(\d{1,3})$/;
function count(logs,d,k){return logs.filter(l=>l.date===d&&idPattern.test(l.id)&&Number(l.id.match(idPattern)[1])===k).length}
function entry(logs,d,k){if(!todayTopics(d).includes(k))throw Error("Lesson unavailable");let n=1;while(logs.some(l=>l.date===d&&l.id==="lesson-"+k+"-"+n))n++;if(n>288)throw Error("Daily lesson limit");return {id:"lesson-"+k+"-"+n,name:"Reasoning lesson · "+topics[k][0],desc:"5 minutes of reasoning practice",date:d,xp:1,stats:topics[k][1].slice()}}
function validLog(l){const m=l.id.match(idPattern);if(!m)return !l.id.startsWith("lesson-");const k=+m[1],n=+m[2];return n>=1&&n<=288&&todayTopics(l.date).includes(k)&&l.xp===1&&l.measurement===undefined&&JSON.stringify(l.stats)===JSON.stringify(topics[k][1])}
function validTimer(f,s,today){return f===null||!!f&&typeof f==="object"&&I.isDate(f.date)&&f.date>=s.start&&f.date<=today&&Number.isInteger(f.topic)&&todayTopics(f.date).includes(f.topic)&&Number.isInteger(f.elapsed)&&f.elapsed>=0&&f.elapsed<=blockMs&&["running","paused"].includes(f.status)}
function advance(f,delta){return {...f,elapsed:Math.min(blockMs,f.elapsed+Math.max(0,Math.min(2000,Math.floor(delta))))}}
return {blockMs,topics,todayTopics,practice,count,entry,validLog,validTimer,advance,guides,levels,setSize,perLevel,bank};
})();