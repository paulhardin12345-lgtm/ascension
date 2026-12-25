/* Daily mobility: seven ten-minute, equipment-light routines. */
const AscensionMobility=(()=>{
 const duration=600000;
 // Each station is one minute. Bilateral stations switch sides at 30 seconds.
 const moves={
  march:{name:"Easy march and arm swings",area:"Whole body",sides:false,how:"Stand tall and march gently in place, swinging your arms naturally. Increase the range only as you warm up."},
  shoulders:{name:"Shoulder circles",area:"Shoulders",sides:false,how:"Roll the shoulders gently backward and forward. Make slow, comfortable circles; avoid forcing them upward."},
  slides:{name:"Wall slides",area:"Shoulders and upper back",sides:false,how:"Stand near a wall with elbows bent. Slowly slide your arms upward and down within a comfortable range. Keep ribs relaxed and do 6–10 repetitions."},
  thoracic:{name:"Standing thoracic rotations",area:"Upper back",sides:true,how:"Stand with feet planted and arms folded loosely across your chest. Rotate the upper back gently toward the indicated side and return. Keep hips mostly still; do 4–6 slow repetitions."},
  pec:{name:"Doorway chest stretch",area:"Chest",sides:true,how:"Place the indicated forearm on a doorframe at or below shoulder height. Step forward slightly until a gentle chest stretch is felt. Keep the shoulder relaxed."},
  lat:{name:"Supported lat stretch",area:"Lats and upper back",sides:false,how:"Rest both hands on a stable counter. Step back, hinge at the hips and let your chest lower gently. Keep the knees soft and avoid arching the lower back."},
  cross:{name:"Cross-body shoulder stretch",area:"Rear shoulder",sides:true,how:"Bring the indicated arm across your chest and support it with the opposite arm. Keep the shoulder low; avoid pulling hard on the elbow."},
  wrists:{name:"Wrist flexor and extensor mobility",area:"Forearms and wrists",sides:true,how:"Extend the indicated arm with a soft elbow. Gently move the wrist toward extension for 15 seconds, then flexion for 15 seconds. Use light pressure only."},
  hipflex:{name:"Standing hip-flexor stretch",area:"Front of hip",sides:true,how:"Step the indicated leg behind you, keep your torso upright and gently tuck your pelvis. Shift forward slightly until the front of that hip feels a mild stretch. Avoid deep lunges."},
  calves:{name:"Wall calf stretch",area:"Calves and ankles",sides:true,how:"Place the indicated leg behind you, toes facing forward. Keep its heel down and lean gently toward a wall. Stay within a comfortable ankle range."},
  ankle:{name:"Supported ankle rocks",area:"Ankles",sides:true,how:"Hold a counter for balance. Place the indicated foot slightly forward and gently guide the knee toward the toes with the heel grounded. Use a shallow, pain-free range; repeat slowly."},
  ankleCircles:{name:"Seated ankle circles",area:"Ankles",sides:true,how:"Sit comfortably and lift the indicated foot just off the floor. Trace slow ankle circles in both directions. Keep the knee relaxed."},
  hamstring:{name:"Supine hamstring stretch",area:"Back of thigh",sides:true,how:"Lie on your back. Lift the indicated leg, supporting behind the thigh with your hands. Slowly extend the knee until you feel a gentle stretch, keeping it slightly bent if needed."},
  glute:{name:"Supine glute stretch",area:"Glutes and hips",sides:true,how:"Lie on your back and gently draw the indicated thigh toward your torso while supporting behind it. Keep the knee in a comfortable bend. Skip if it causes knee or hip pain."},
  hinge:{name:"Supported hip hinges",area:"Posterior chain",sides:false,how:"Hold a stable counter lightly. Push your hips backward with soft knees and a neutral back, then stand tall. Perform 6–10 slow repetitions without descending deeply."},
  adductor:{name:"Standing adductor shifts",area:"Inner thighs",sides:true,how:"Take a modestly wide stance with toes forward. Shift a little toward the opposite leg to lengthen the indicated inner thigh. Keep both knees comfortably soft, without deep side lunges."},
  pelvis:{name:"Supine pelvic tilts",area:"Lower back and pelvis",sides:false,how:"Lie on your back with knees bent comfortably and feet supported. Gently flatten and release the lower back against the floor. Repeat 6–10 times without straining."},
  bridge:{name:"Gentle glute bridges",area:"Glutes and hip extension",sides:false,how:"Lie on your back with knees comfortably bent. Gently raise the hips a short distance and lower slowly. Perform 6–8 controlled repetitions, or use pelvic tilts if uncomfortable."},
  neck:{name:"Gentle neck rotations",area:"Neck",sides:true,how:"Sit or stand tall. Slowly turn your head toward the indicated side and return to center, keeping the chin level. Do not pull on your head or force end range."},
  sidebend:{name:"Standing side reach",area:"Sides of torso",sides:true,how:"Raise the indicated arm comfortably and reach gently toward the opposite side. Keep feet stable and breathe normally; avoid twisting or pinching the shoulder."},
  openbook:{name:"Side-lying upper-back rotation",area:"Thoracic spine",sides:true,how:"Lie on the opposite side with legs supported in a comfortable bend. Reach the indicated arm forward, then gently open the chest toward the ceiling. Return slowly; keep the range comfortable."},
  breathe:{name:"Easy walk and relaxed breathing",area:"Cooldown",sides:false,how:"Walk slowly or stand comfortably. Relax your shoulders and breathe naturally. Finish without pushing any stretch further."}
 };
 const plans=[
  {name:"Recovery reset",keys:["march","neck","shoulders","openbook","sidebend","hipflex","hamstring","calves","pelvis","breathe"]},
  {name:"Upper-body foundation",keys:["march","shoulders","slides","thoracic","pec","lat","cross","wrists","hipflex","breathe"]},
  {name:"Lower-body power preparation",keys:["march","ankleCircles","ankle","calves","hipflex","hinge","hamstring","glute","adductor","breathe"]},
  {name:"Full-body restoration",keys:["march","neck","slides","openbook","lat","hipflex","hamstring","calves","pelvis","breathe"]},
  {name:"Shoulders and thoracic mobility",keys:["march","neck","shoulders","slides","thoracic","pec","cross","lat","wrists","breathe"]},
  {name:"Lower-body strength mobility",keys:["march","ankle","calves","hipflex","adductor","hinge","glute","hamstring","bridge","breathe"]},
  {name:"Upper-body accessory mobility",keys:["march","shoulders","slides","openbook","pec","lat","cross","wrists","sidebend","breathe"]}
 ];
 function routine(d){const plan=plans[wd(d)];if(!plan)throw Error("Invalid mobility date");return {name:plan.name,steps:plan.keys.map(k=>({...moves[k],key:k,seconds:60}))}}
 function phase(d,elapsed){const r=routine(d),ms=Math.max(0,Math.min(duration,elapsed));if(ms>=duration)return null;
  const index=Math.floor(ms/60000),step=r.steps[index],within=ms-index*60000,half=step.sides&&within>=30000?1:0,ends=step.sides?(half+1)*30000:60000;
  return {index,step,side:step.sides?(half===0?"Left":"Right"):"Both / continuous",secondsLeft:Math.ceil((ends-within)/1000),key:index+":"+half,next:step.sides&&half===0?step.name+" · Right":r.steps[index+1]?.name||"Session complete"}
 }
 return {duration,moves,plans,routine,phase};
})();