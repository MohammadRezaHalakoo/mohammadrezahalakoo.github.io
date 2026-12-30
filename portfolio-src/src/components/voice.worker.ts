/// <reference lib="webworker" />
const scope=self as unknown as DedicatedWorkerGlobalScope;
const base='/voice/tinyasr/72d3693c/';
const hashes:Record<string,string>={'tinyasr.wasm':'feaf674f85b66ff80243397f3c10f103d5eef92ffae277490601ea45af2eb0e7','silero_vad.onnx.gz':'4f4fd094f7d05a852d037c5c190c91fd2c0b87047f4f788da63ad7322e7fbc13','en-fa.tzf.gz':'026ec5da9f9eede7619f2c18e1fe2766a389dd6368f998572d2edc7cb9e36411','runtime.js':'3924a91fa7b8f3142120f76414abf7209ea7531c784acb9a54b8736e12c9bdbb'};
Object.assign(hashes,{'en-fa.tzf.gz.part0':'63c1ad3bd52f4520d1a0d41c48ff8bf229ee01c8e8aef4cc76ea6db934cbb4c0','en-fa.tzf.gz.part1':'cfb7c862296ce79dab904fbd0ecff50c766763b95f7e16f7f5d83e0ebfe84cbf','en-fa.tzf.gz.part2':'0a6c1d03ffdb266e7919cf29ae87a0231b5f9f6cd8129b1900511bb368317c7a'});
const sizes:Record<string,number>={'tinyasr.wasm':885977,'silero_vad.onnx.gz':1936861,'en-fa.tzf.gz':30111631,'runtime.js':7623};
Object.assign(sizes,{'en-fa.tzf.gz.part0':10485760,'en-fa.tzf.gz.part1':10485760,'en-fa.tzf.gz.part2':9140111});
let engine:Worker|null=null, ready=false,busy=false;
type Emit=(x:Record<string,unknown>)=>void;
const digest=async(b:ArrayBuffer)=>Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',b)),x=>x.toString(16).padStart(2,'0')).join('');
async function file(name:string,emit:Emit,compressed=false){
 if(!hashes[name])throw Error('UNPINNED_ASSET');const request=new Request(base+name,{mode:'same-origin',credentials:'omit',cache:'force-cache'});
 let cache:Cache|undefined;try{cache=await caches.open('tinyasr-apache-72d3693c-v1')}catch{}
 let res:Response|undefined;try{res=await cache?.match(request)}catch{}const cached=Boolean(res);
 if(!res)res=await fetch(request);if(!res.ok||!res.body)throw Error('MODEL_FILE_UNAVAILABLE');
 const reader=res.body.getReader(),chunks:Uint8Array<ArrayBuffer>[]=[];let loaded=0;try{for(;;){const {done,value}=await reader.read();if(done)break;chunks.push(new Uint8Array(value));loaded+=value.length;if(loaded>sizes[name])throw Error('MODEL_FILE_TOO_LARGE');emit({type:'progress',file:name,progress:loaded/sizes[name]*100,cached})}}finally{reader.releaseLock()}
 const blob=new Blob(chunks);const array=await blob.arrayBuffer();if(array.byteLength!==sizes[name]||await digest(array)!==hashes[name]){await cache?.delete(request);throw Error('ASSET_INTEGRITY_FAILED')}
 if(!cached&&cache)try{await cache.put(request,new Response(array.slice(0),{headers:{'Content-Type':'application/octet-stream'}}))}catch{};return compressed?await new Response(blob.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer():array;
}
async function modelFile(emit:Emit){
 const parts=['en-fa.tzf.gz.part0','en-fa.tzf.gz.part1','en-fa.tzf.gz.part2'];
 // Sequential chunks bound concurrent buffers. Verify each before cache insertion, then full compressed input.
 const chunks:ArrayBuffer[]=[];
 for(const name of parts)chunks.push(await file(name,emit));
 const joined=new Blob(chunks); const full=await joined.arrayBuffer();
 if(full.byteLength!==sizes['en-fa.tzf.gz']||await digest(full)!==hashes['en-fa.tzf.gz']){
   try{const c=await caches.open('tinyasr-apache-72d3693c-v1');await Promise.all(parts.map(n=>c.delete(base+n)))}catch{}
   throw Error('MODEL_REASSEMBLY_INTEGRITY_FAILED');
 }
 return await new Response(joined.stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
}
function call(m:Record<string,unknown>,expect:string,transfer:Transferable[]=[]){return new Promise<{events:Record<string,unknown>[]}>((resolve,reject)=>{if(!engine){reject(Error('ENGINE_UNAVAILABLE'));return}const events:Record<string,unknown>[]=[];const timeout=setTimeout(()=>reject(Error('ASR_TIMEOUT')),150000);function finish(err?:Error){clearTimeout(timeout);if(err)reject(err);else resolve({events})}engine.onerror=()=>finish(Error('ENGINE_ERROR'));engine.onmessage=e=>{const p=e.data;events.push(p);if(p.type==='error')finish(Error(String(p.text)));else if(p.type===expect)finish()};engine.postMessage(m,transfer)})}

async function initialize(emit:Emit){if(!ready){emit({type:'loading'});const [wasm,vad,model,runtime]=await Promise.all([file('tinyasr.wasm',emit),file('silero_vad.onnx.gz',emit,true),modelFile(emit),file('runtime.js',emit)]);emit({type:'initializing'});const url=URL.createObjectURL(new Blob([runtime],{type:'text/javascript'}));engine=new Worker(url);try{await call({type:'init',wasm,vad,threads:1},'ready',[wasm,vad]);await call({type:'model',file:'en-fa.tzf',buf:model},'loaded',[model]);ready=true;}finally{URL.revokeObjectURL(url)}}}
type Live={id:number|string,emit:Emit,words:{text:string,join?:boolean}[],partial:{text:string,join?:boolean}[],samples:number,pending:boolean,stopping:boolean};
let live:Live|null=null;
const wordsText=(ws:{text:string,join?:boolean}[])=>ws.map((w,i)=>(i&&!w.join?' ':'')+w.text).join('').trim();
function fatal(s:Live,error:unknown){if(live!==s)return;live=null;busy=false;engine?.terminate();engine=null;ready=false;s.emit({type:'error',message:String(error).slice(0,200)});}
function streamEvent(s:Live,p:any){if(live!==s)return;if(p.type==='error'){fatal(s,p.text);return;}
 if(p.type==='events'){for(const v of p.ev??[]){if(v.type==='commit'){s.words.push(...(v.words??[]));s.partial=[]}else if(v.type==='replace'){s.words=v.words??[];s.partial=[]}else if(v.type==='partial'){s.partial=[...(v.open??[]),...(v.tail??[])]}}s.emit({type:'interim',text:wordsText([...s.words,...s.partial]),committed:wordsText(s.words)});if(s.pending){s.pending=false;s.emit({type:'audio-ack'})}}
 else if(p.type==='stopped'&&s.stopping){live=null;busy=false;s.emit({type:'complete',text:wordsText(s.words)})}}
scope.onmessage=async(e)=>{const p=e.data??{};if(!['prepare','start','audio','stop'].includes(p.type)){if(live){p.audio?.fill?.(0);scope.postMessage({type:'error',message:'ASR_BUSY',requestId:p.requestId});return;}return legacy(e)}
 const id=p.requestId; if(typeof id!=='string'&&typeof id!=='number')return;
 const emit:Emit=x=>scope.postMessage({...x,requestId:id});
 if(p.type==='prepare'){if(busy){emit({type:'error',message:'ASR_BUSY'});return}busy=true;try{await initialize(emit);emit({type:'prepared'})}catch(err){engine?.terminate();engine=null;ready=false;emit({type:'error',message:String(err).slice(0,200)})}finally{busy=false}return}
 if(p.type==='start'){if(busy||!ready||!engine||!['fa','en'].includes(p.language)){emit({type:'error',message:'NOT_READY_OR_BUSY'});return}busy=true;const s:Live={id,emit,words:[],partial:[],samples:0,pending:false,stopping:false};live=s;engine.onmessage=e=>streamEvent(s,e.data);engine.onerror=()=>fatal(s,'ENGINE_ERROR');engine.onmessageerror=()=>fatal(s,'ENGINE_MESSAGE_ERROR');engine.postMessage({type:'start',file:'en-fa.tzf',lang:p.language});emit({type:'started'});return}
 const s=live;if(!s||s.id!==id){p.audio?.fill?.(0);emit({type:'error',message:'STALE_STREAM'});return}
 if(p.type==='audio'){const pcm=p.audio;if(s.pending||s.stopping||!(pcm instanceof Float32Array)||pcm.length<1||pcm.length>3200||s.samples+pcm.length>16000*120){pcm?.fill?.(0);fatal(s,'INVALID_OR_BACKPRESSURED_AUDIO');return}s.pending=true;s.samples+=pcm.length;engine!.postMessage({type:'audio',x:pcm},[pcm.buffer]);return}
 if(p.type==='stop'){if(s.pending||s.stopping){fatal(s,'STOP_WHILE_PENDING');return}s.stopping=true;engine!.postMessage({type:'stop'})}
};
const legacy=async (e:MessageEvent)=>{
 const {audio,language,requestId}=e.data??{};
 const id=typeof requestId==='number'||typeof requestId==='string'?requestId:null;
 const emit:Emit=x=>scope.postMessage({...x,requestId:id});
 if(busy){if(audio instanceof Float32Array&&audio.byteLength)audio.fill(0);emit({type:'error',message:'ASR_BUSY'});return}
 if(!(audio instanceof Float32Array)||audio.length<1600||audio.length>16000*8||!['fa','en'].includes(language)){if(audio instanceof Float32Array&&audio.byteLength)audio.fill(0);emit({type:'error',message:'INVALID_LOCAL_AUDIO'});return}
 busy=true;
 try{
  await initialize(emit);
  emit({type:'transcribing'});const reply=await call({type:'file',file:'en-fa.tzf',lang:language,x:audio},'filedone',[audio.buffer]);const words:string[]=[];for(const x of reply.events)if(x.type==='events'&&Array.isArray(x.ev))for(const y of x.ev)if(y.type==='commit'&&Array.isArray(y.words))for(const word of y.words)if(typeof word.text==='string')words.push(word.text);emit({type:'complete',text:words.join(' ').trim()});
 }catch(err){engine?.terminate();engine=null;ready=false;emit({type:'error',message:err instanceof Error?err.message.slice(0,200):'ASR_RUNTIME_UNAVAILABLE'})}
 finally{if(audio.byteLength)audio.fill(0);busy=false}
};
