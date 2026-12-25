/* Optional local inference worker. No paid inference API; loads model weights on demand. */
let busy=false;
self.onmessage=async e=>{
 if(busy||e.data?.type!=="generate")return;
 const prompt=e.data.prompt;
 if(typeof prompt!=="string"||!prompt.trim()||prompt.length>12000){self.postMessage({type:"error",message:"This session is too large for the small local model. Use the ChatGPT prompt or calculated report."});return}
 busy=true;
 let generator=null;
 const send=(type,message)=>self.postMessage({type,message});
 try{
  send("progress","Loading local AI runtime…");
  const {pipeline,env}=await import("https://cdn.jsdelivr.net/npm/@huggingface/transformers@4.3.2");
  env.allowLocalModels=false;env.useBrowserCache=true;
  if(env.backends?.onnx?.wasm)env.backends.onnx.wasm.numThreads=1;
  const options={dtype:"q4",device:self.navigator?.gpu?"webgpu":"wasm",progress_callback:p=>{
   if(p.status==="progress")send("progress","Downloading "+String(p.file||"model").split("/").at(-1)+": "+Math.round(Number(p.progress)||0)+"%");
   else if(p.status==="ready")send("progress","Model ready; generating report…");
  }};
  send("progress","Downloading or loading the 4-bit local model…");
  try{generator=await pipeline("text-generation","HuggingFaceTB/SmolLM2-360M-Instruct",options)}
  catch(e){if(options.device!=="webgpu")throw e;send("progress","GPU unavailable; trying CPU inference…");generator=await pipeline("text-generation","HuggingFaceTB/SmolLM2-360M-Instruct",{...options,device:"wasm"})}
  send("progress","Writing coaching report on this device…");
  const out=await generator([{role:"system",content:"You are a workout log editor. Use only supplied facts. Never invent exercise records or medical conclusions."},{role:"user",content:prompt}],{max_new_tokens:260,do_sample:false,return_full_text:false,repetition_penalty:1.08});
  const result=out?.[0]?.generated_text;
  const text=(Array.isArray(result)?result.filter(x=>x.role==="assistant").at(-1)?.content:result);
  if(typeof text!=="string"||!text.trim())throw Error("The model did not return a usable report.");
  send("result",text.trim().slice(0,8000));
 }catch(e){send("error",String(e?.message||e).slice(0,300))}
 finally{try{await generator?.dispose?.()}catch{}busy=false}
};