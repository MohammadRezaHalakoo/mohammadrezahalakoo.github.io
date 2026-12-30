import "./ui.css";
import "./bos-replay.css";
import "./chapter-voice.css";
const loaded=new Set<string>(),pending=new Set<string>();
for(const id of ['risk-lab','prompt-lab','two-sided-lab']){
 const panel=document.getElementById(id);
 if(!panel)continue;
 async function activate(){
  if(!panel||panel.hidden||loaded.has(id)||pending.has(id))return;
  pending.add(id);
  const placeholder=document.createElement('p');placeholder.setAttribute('role','status');placeholder.textContent='در حال آماده‌سازی ابزار یادگیری…';
  // Preserve the static content until opening; remove inactive legacy form controls while the island loads.
  const snapshot=[...panel.childNodes];panel.replaceChildren(placeholder);
  try{const module=id==='risk-lab'?await import('./mountRisk'):id==='prompt-lab'?await import('./mountPrompt'):await import('./mountTwoSided');module.mount(panel);panel.dataset.reactMounted='true';loaded.add(id)}
  catch(e){panel.replaceChildren(...snapshot);const msg=document.createElement('p');msg.setAttribute('role','alert');msg.textContent='ابزار بارگذاری نشد؛ صفحه را دوباره باز کنید.';panel.prepend(msg);console.error(e)}
  finally{pending.delete(id)}
 }
 new MutationObserver(activate).observe(panel,{attributes:true,attributeFilter:['hidden']});
 void activate();
}
declare global {
 interface Window { AFViews?:typeof import('./viewBridge').views; AFViewRefresh?:()=>void; AFWorkspace?:typeof import("./workspaceBridge").renderWorkspace; AFWorkspaceRefresh?:()=>void }
}
// React is loaded only upon navigation into a dynamic view. Dashboard and
// shell are React-generated static HTML, with typed local-progress updates.
let viewPending=false;
async function activateViews(){
 if(viewPending||window.AFViews)return;
 viewPending=true;
 try{window.AFViews=(await import('./viewBridge')).views;window.AFViewRefresh?.()}catch(e){
  for(const id of ['deck-content','gallery-content']){const el=document.getElementById(id);if(el){const p=document.createElement('p');p.setAttribute('role','alert');p.textContent='نمای یادگیری بارگذاری نشد؛ صفحه را دوباره باز کنید.';el.replaceChildren(p)}}
  console.error(e)
 }finally{viewPending=false}
}
for(const id of ['deck-view','gallery-view']){
 const panel=document.getElementById(id);
 if(panel){new MutationObserver(()=>{if(!panel.hidden)void activateViews()}).observe(panel,{attributes:true,attributeFilter:['hidden']});if(!panel.hidden)void activateViews()}
}

const learning=document.getElementById('learning');
let workspacePending=false;
async function activateWorkspace(){if(!learning||learning.hidden||workspacePending||window.AFWorkspace)return;workspacePending=true;try{window.AFWorkspace=(await import('./workspaceBridge')).renderWorkspace;window.AFWorkspaceRefresh?.()}catch(e){const el=document.getElementById('workspace');if(el)el.textContent='درس بارگذاری نشد؛ صفحه را دوباره باز کنید.';console.error(e)}finally{workspacePending=false}}
if(learning){new MutationObserver(activateWorkspace).observe(learning,{attributes:true,attributeFilter:['hidden']});void activateWorkspace()}

// Motion study is requested explicitly; no initial data/React chunk or autoplay.
declare global { interface Window { AFMotionMount?:(host:HTMLElement,chapter:number,sub:number,lang:'fa'|'en',stillCurrent:()=>boolean)=>Promise<()=>void> } }
window.AFMotionMount=async(host,chapter,sub,lang,stillCurrent)=>{
 const module=await import('./mountMotion');
 if(!stillCurrent()||!host.isConnected||host.closest('[hidden]'))return()=>{};
 return module.mount(host,chapter,sub,lang);
};

// Public local educational guide (lazy, no microphone, no API).
import './site-guide.css';
import {setupSiteGuide} from './siteGuideBoot';
setupSiteGuide();
import {setupMobileQuickNav} from './mobileQuickNav';
setupMobileQuickNav();

// Keep chapter search compact and stop the optional mic when its disclosure closes.
// Cached older HTML lacks the disclosure; its previous route-level lifecycle remains valid.
const voiceHost=document.getElementById('af-search-voice');
const chapterDisclosure=document.querySelector<HTMLDetailsElement>('#af-chapter-disclosure');
const chapterSearchVisible=()=>!!learning&&!learning.hidden&&(!chapterDisclosure||chapterDisclosure.open)&&!document.body.classList.contains('study-focus');
let voiceUnmount:(()=>void)|undefined,voicePending=false;
async function syncChapterVoice(){
 if(!learning||!voiceHost)return;
 if(learning.hidden||document.body.classList.contains('study-focus')){if(chapterDisclosure?.open)chapterDisclosure.open=false}
 if(!chapterSearchVisible()){voiceUnmount?.();voiceUnmount=undefined;return}
 if(voiceUnmount||voicePending)return;voicePending=true;
 try{const component=await import('./mountChapterVoice');if(chapterSearchVisible())voiceUnmount=component.mount(voiceHost)}catch{ /* Existing typed search remains available. */ }finally{voicePending=false}
}
if(learning&&voiceHost){
 new MutationObserver(syncChapterVoice).observe(learning,{attributes:true,attributeFilter:['hidden']});
 new MutationObserver(syncChapterVoice).observe(document.body,{attributes:true,attributeFilter:['class']});
 chapterDisclosure?.addEventListener('toggle',()=>void syncChapterVoice());
 document.getElementById('chapters')?.addEventListener('click',e=>{
  if(!chapterDisclosure?.open||!(e.target instanceof Element)||!e.target.closest('[data-ch]'))return;
  chapterDisclosure.open=false;void syncChapterVoice();
  requestAnimationFrame(()=>document.getElementById('workspace')?.focus({preventScroll:true}));
 });
 void syncChapterVoice();
}
