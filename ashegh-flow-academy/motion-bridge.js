/* Public motion tab adapter. No chart/business state or localStorage writes. */
(function(){
 'use strict';
 const locale=()=>document.documentElement.lang==='en'?'en':'fa';
 const label=(fa,en)=>locale()==='fa'?fa:en;
 let cleanup=null,epoch=0;
 function stop(){epoch++;if(cleanup){cleanup();cleanup=null}}
 function mount(host,chapter,sub){
  stop();const call=epoch;
  host.textContent=label('در حال آماده‌سازی استودیوی حرکت…','Preparing motion study…');
  if(typeof window.AFMotionMount!=='function'){host.textContent=label('استودیو هنوز آماده نیست؛ دوباره این تب را باز کن.','Studio not ready; reopen this tab.');return}
  window.AFMotionMount(host,chapter,sub,locale(),()=>call===epoch).then(unmount=>{if(call!==epoch||!host.isConnected){unmount?.();return}cleanup=unmount;host.dataset.reactMounted='true'}).catch(()=>{if(call===epoch&&host.isConnected)host.textContent=label('خطا در بارگذاری؛ بدون نمودار جایگزین.','Unable to load; no substitute chart is generated.')});
 }
 const priorEnhance=enhanceLesson;
 enhanceLesson=function(){
  stop();priorEnhance();if(state.mode!=='learn')return;
  const w=document.querySelector('#workspace'),c=current();if(!w||w.dataset.reactMounted!=='true'||!c||w.querySelector('#motionLabPanel'))return;
  if(w.querySelector('#preForm')||w.querySelector('#finalForm')||stage==='exam')return;
  const bar=w.querySelector('.lesson-tabs'),panel=document.createElement('section'),host=document.createElement('div');
  panel.className='motion-panel';panel.id='motionLabPanel';panel.dir=locale()==='fa'?'rtl':'ltr';host.id='motionLabHost';panel.append(host);
  if(bar&&w.querySelector('#lessonQuiz')&&unlocked(c.id)&&cp(c.id).pre){
   const b=document.createElement('button');b.type='button';b.id='motionLabTab';b.dataset.lessonPanel='5';b.textContent=label('تمرین متحرک','Motion study');b.setAttribute('aria-pressed','false');b.setAttribute('aria-controls',panel.id);bar.append(b);
   panel.hidden=true;w.append(panel);
   function sync(){
    const selected=b.getAttribute('aria-pressed')==='true'&&studyReadMode==='card';panel.hidden=!selected;
    if(selected&&!cleanup&&!host.dataset.reactMounted)mount(host,c.id,state.sub);
    if(!selected){stop();host.replaceChildren();delete host.dataset.reactMounted}
   }
   bar.addEventListener('click',sync);document.querySelector('#studyCardMode')?.addEventListener('click',sync);document.querySelector('#studyContinuousMode')?.addEventListener('click',sync);
   b.disabled=studyReadMode==='continuous';return;
  }
  // Existing chapter overview/gallery lets learners preview concepts while exams and
  // mastery remain locked. Never open quizzes, save state or reveal their answers.
  if(stage!=='overview'&&unlocked(c.id))return;
  const intro=document.createElement('div');intro.className='motion-overview';
  const h=document.createElement('h3');h.textContent=label('پیش‌نمایش تعاملی فصل','Interactive chapter preview');
  const p=document.createElement('p');p.textContent=label('مراحل آموزشی هر سه زیردرس را ببین؛ قفل تسلط و آزمون‌ها تغییر نمی‌کند.','Explore all three lesson motion previews; mastery and exam locks remain unchanged.');
  const fields=document.createElement('div');fields.className='motion-overview-controls';
  const labelNode=document.createElement('label');labelNode.htmlFor='motionPreviewLesson';labelNode.textContent=label('زیردرس','Lesson');
  const select=document.createElement('select');select.id='motionPreviewLesson';c.sub.forEach((s,i)=>{const o=document.createElement('option');o.value=String(i);o.textContent=s.title;select.append(o)});
  const open=document.createElement('button');open.type='button';open.className='primary';open.id='motionPreviewOpen';open.textContent=label('باز کردن پیش‌نمایش','Open motion preview');open.setAttribute('aria-controls',panel.id);open.setAttribute('aria-expanded','false');
  fields.append(labelNode,select,open);intro.append(h,p,fields);panel.hidden=true;w.append(intro,panel);
  open.onclick=()=>{if(panel.hidden){panel.hidden=false;open.setAttribute('aria-expanded','true');open.textContent=label('بستن پیش‌نمایش','Close motion preview');mount(host,c.id,Number(select.value))}else{stop();panel.hidden=true;host.replaceChildren();delete host.dataset.reactMounted;open.setAttribute('aria-expanded','false');open.textContent=label('باز کردن پیش‌نمایش','Open motion preview')}};
  select.onchange=()=>{if(!panel.hidden){delete host.dataset.reactMounted;mount(host,c.id,Number(select.value))}};
 };
 const priorOpen=openView;openView=function(view,opts){if(view!=='learn'){stop();const host=document.querySelector('#motionLabHost');if(host){host.replaceChildren();delete host.dataset.reactMounted}}priorOpen(view,opts)};
})();
