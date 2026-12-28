/* V3 focused application shell. Independent UI over the V2 curriculum and local state. */
"use strict";
const views={dashboard:'میز کار',learn:'درس‌ها',practice:'تمرین و Replay',research:'دفتر پژوهش',deck:'فلش‌کارت‌ها',gallery:'گالری مفاهیم',risk:'آزمایشگاه ریسک',prompt:'کتابخانه پرامپت',sources:'روش و منابع'};
const panels={dashboard:'dashboard',learn:'learning',practice:'learning',research:'learning',deck:'deck-view',gallery:'gallery-view',risk:'risk-lab',prompt:'prompt-lab',sources:'sources-view'};
let activeView='dashboard', deckSelection=0, deckMode='all';
const originalMode=setMode, originalChapter=selectChap, originalMetrics=metrics, originalRender=render;
const moduleGroups=[['مبانی و ساختار',1,4],['ابزارهای تحلیل و شواهد',5,9],['پژوهش و تسلط',10,12]];
const palettes=[['#152b3f','#7dd3c7','#e7b66c'],['#443725','#f3c983','#bce0c7'],['#233d4b','#86c5e1','#efb27b'],['#342b4c','#b9a6f2','#e1bf8c'],['#223b3b','#83d5b9','#d7bbeb'],['#26394d','#83bded','#ffd17f'],['#2f3648','#d0bfea','#86d1c7'],['#293c30','#b3d988','#e8bf76'],['#44384a','#edb3cb','#acd8d0'],['#293745','#9cc9e6','#e8d099'],['#3b3426','#e9c987','#b0d7d2'],['#293a39','#9de1c7','#c4b8ef']];
function art(c,main=false){
 const [bg,ink,alt]=palettes[c.id-1], pts=sequences[c.diagram], ymin=Math.min(...pts)-1, ymax=Math.max(...pts)+1, y=v=>120-88*(v-ymin)/Math.max(1,ymax-ymin), x=i=>23+i*22;
 let g='<svg viewBox="0 0 300 150" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false"><rect width="300" height="150" rx="8" fill="'+bg+'"/><g stroke="'+ink+'" opacity=".12"><path d="M0 25H300M0 50H300M0 75H300M0 100H300M0 125H300M25 0V150M75 0V150M125 0V150M175 0V150M225 0V150M275 0V150"/></g>';
 pts.forEach((v,i)=>{let o=i?pts[i-1]:v-1, col=v>=o?ink:alt;g+='<path d="M'+x(i)+' '+Math.min(y(o),y(v)-6)+'V'+Math.max(y(o),y(v)+6)+'" stroke="'+col+'" stroke-width="1.5"/><rect x="'+(x(i)-4)+'" y="'+Math.min(y(v),y(o))+'" width="8" height="'+Math.max(2,Math.abs(y(v)-y(o)))+'" rx="1" fill="'+col+'"/>'});
 if(c.diagram==='profile'){for(let i=0;i<7;i++)g+='<rect x="'+(280-[32,45,72,100,66,47,18][i])+'" y="'+(23+15*i)+'" width="'+[32,45,72,100,66,47,18][i]+'" height="10" rx="1" fill="'+alt+'" opacity=".55"/>'}
 else if(c.diagram==='vwap'||c.diagram==='auction'){g+='<path d="M23 104 Q100 97 155 79T267 54" fill="none" stroke="'+alt+'" stroke-width="2.5"/>'}
 else if(c.diagram==='fvg'||c.diagram==='orb'){g+='<rect x="68" y="46" width="'+(c.diagram==='orb'?75:190)+'" height="33" fill="'+ink+'" fill-opacity=".12" stroke="'+ink+'" stroke-dasharray="4 4"/>'}
 else {g+='<path d="M20 69H280M20 105H280" stroke="'+alt+'" stroke-dasharray="6 6" opacity=".8"/>'}
 return g+'<text x="15" y="142" fill="'+ink+'" font-family="Arial" font-size="9" letter-spacing="2">EDU / '+String(c.id).padStart(2,'0')+' · SCHEMATIC</text></svg>';
}
function getNext(){return C.find(c=>!state.progress[c.id]?.master)||C[C.length-1]}
function openView(view,{focus=true}={}){
 if(!views[view])view='dashboard';activeView=view;
 document.querySelectorAll('.view-panel').forEach(el=>{el.hidden=el.id!==panels[view]});
 $('#page-title').textContent=views[view];
 document.querySelectorAll('nav button').forEach(b=>{const selected=(b.dataset.view||b.dataset.mode)===view;b.classList.toggle('selected',selected);if(b.dataset.mode)b.setAttribute('aria-pressed',String(selected));if(selected)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')});
 $('#app-rail').classList.remove('mobile-open');$('#mobile-nav').setAttribute('aria-expanded','false');
 if(view==='dashboard')buildDashboard();
 if(view==='deck')buildDeck();
 if(view==='gallery')buildGallery();
 if(!['learn','practice','research'].includes(view))clearInterval(interval);
 if(focus){window.scrollTo(0,0);$('#main').tabIndex=-1;$('#main').focus({preventScroll:true})}
}
function buildDashboard(){
 const c=getNext();$('#resume-title').textContent=c.title;$('#resume-description').textContent=c.summary;$('#resume-position').textContent='فصل '+fa(c.id)+' از '+fa(C.length);$('#resume-art').innerHTML=art(c,true);
 if(window.AFViews){window.AFViews.dashboard($('#course-library'),{groups:moduleGroups.map(([title,a,b])=>({title,tiles:C.slice(a-1,b).map(c=>{const p=state.progress[c.id];return {chapter:c,points:sequences[c.diagram],palette:palettes[c.id-1],done:Object.values(p?.done||{}).filter(x=>x.pass).length,master:!!p?.master,unlocked:unlocked(c.id)}})}))});return}
 $('#course-library').innerHTML=moduleGroups.map(([t,a,b],idx)=>'<section class="course-module"><div class="module-caption"><span class="module-index">'+fa(idx+1)+'</span><h3>'+t+'</h3><span>'+fa(b-a+1)+' فصل</span></div><div class="chapter-grid">'+C.slice(a-1,b).map(c=>{const p=state.progress[c.id], n=Object.values(p?.done||{}).filter(x=>x.pass).length;return '<button class="course-tile" data-open-ch="'+c.id+'"><div class="course-art">'+art(c)+'</div><div class="course-info"><span class="course-meta">فصل '+fa(c.id)+' <i>·</i> '+(p?.master?'تسلط ثبت شد':unlocked(c.id)?'قابل مطالعه':'نمای کلی')+'</span><strong>'+esc(c.title)+'</strong><span class="english-title" dir="ltr">'+esc(c.en)+'</span><div class="course-foot"><span>'+fa(n)+' از ۳ درس</span><span class="meter"><i style="width:'+100*n/3+'%"></i></span></div></div></button>'}).join('')+'</div></section>').join('');
}
function buildGallery(){
 if(window.AFViews){window.AFViews.gallery($('#gallery-content'),C.map(c=>({chapter:c,points:sequences[c.diagram],palette:palettes[c.id-1]})));return}
 $('#gallery-content').innerHTML='<div class="gallery-grid">'+C.map(c=>'<article class="gallery-card"><div class="course-art">'+art(c)+'</div><div class="course-info"><span class="course-meta">فصل '+fa(c.id)+' · نمونه شماتیک</span><h2>'+esc(c.title)+'</h2><p>'+esc(c.summary)+'</p><button data-open-ch="'+c.id+'">مشاهده درس و نمودار مرحله‌ای</button></div></article>').join('')+'</div>';
}
function deckItems(){const d=C.filter(c=>unlocked(c.id)).flatMap(c=>c.sub.map((s,i)=>({c,s,i,key:c.id+':'+i})));return deckMode==='due'?d.filter(d=>state.reviews[d.key]?.due<=Date.now()):d}
function buildDeck(){
 const ds=deckItems();deckSelection=Math.min(deckSelection,Math.max(0,ds.length-1));const d=ds[deckSelection];
 $('#deck-content').innerHTML='<div class="deck-toolbar"><div class="segmented"><button data-deck-mode="all" aria-pressed="'+(deckMode==='all')+'">همه کارت‌های باز</button><button data-deck-mode="due" aria-pressed="'+(deckMode==='due')+'">موعددار</button></div><span>'+fa(ds.length)+' کارت در دسترس</span></div>'+
 (!d?'<div class="empty-state"><h2>فعلاً کارت موعددار نداری.</h2><p>پس از مطالعه، کارت‌ها برای مرور زمان‌بندی می‌شوند.</p><button data-deck-mode="all">مرور کارت‌های باز</button></div>':'<div class="deck-layout"><aside class="deck-index"><h2>کارت‌ها</h2>'+ds.map((x,j)=>'<button data-deck-index="'+j+'" aria-pressed="'+(j===deckSelection)+'"><span>'+fa(j+1)+'</span>'+esc(x.s.title)+'</button>').join('')+'</aside><div><div class="deck-card"><div class="deck-top"><span>فصل '+fa(d.c.id)+' · '+esc(d.c.title)+'</span><span>'+fa(deckSelection+1)+' / '+fa(ds.length)+'</span></div><div class="deck-question"><small>پرسش</small><h2>'+esc(d.s.cardQ)+'</h2><button id="deckFlip" class="primary">نمایش پاسخ</button><div id="deckAnswer" class="deck-answer" hidden><small>پاسخ</small><p>'+esc(d.s.cardA)+'</p></div></div><div class="deck-footer"><button id="deckPrev" '+(deckSelection===0?'disabled':'')+'>کارت قبلی</button><button id="deckNext" '+(deckSelection===ds.length-1?'disabled':'')+'>کارت بعدی</button></div></div><div class="deck-rate"><button id="deckFail" disabled>نیاز به مرور</button><button id="deckPass" class="primary" disabled>درست یادم بود</button></div><p class="notice">زمان مرور بر اساس ارزیابی خودت تنظیم می‌شود؛ امتیاز فلش‌کارت جای آزمون فصل را نمی‌گیرد.</p></div></div>');
 if(!d)return;
 $('#deckFlip').onclick=()=>{$('#deckAnswer').hidden=!$('#deckAnswer').hidden;$('#deckFlip').textContent=$('#deckAnswer').hidden?'نمایش پاسخ':'پنهان کردن پاسخ';$('#deckPass').disabled=$('#deckFail').disabled=$('#deckAnswer').hidden};
 $('#deckPrev').onclick=()=>{deckSelection--;buildDeck()};$('#deckNext').onclick=()=>{deckSelection++;buildDeck()};$('#deckPass').onclick=()=>{scheduleCard(d.c,d.i,true);tip('مرور بعدی ذخیره شد.');if(deckMode==='all')deckSelection=Math.min(deckSelection+1,ds.length-1);buildDeck()};$('#deckFail').onclick=()=>{scheduleCard(d.c,d.i,false);tip('مرور برای فردا ثبت شد.');if(deckMode==='all')deckSelection=Math.min(deckSelection+1,ds.length-1);buildDeck()};
}
function enhanceLesson(){
 const el=$('#workspace');if(state.mode!=='learn')return;
 if($('#lessonQuiz')){
  const cards=[...el.querySelectorAll(':scope > section')];if(cards.length!==3)return;
  cards[0].classList.add('lesson-reading');cards[1].classList.add('lesson-flash');cards[2].classList.add('lesson-exercise');
  const chartTitle=[...cards[0].querySelectorAll('h3')].find(x=>x.textContent==='نمودار مصور و مرحله‌ای'),chart=cards[0].querySelector('.chartbox');const diagram=document.createElement('section');diagram.className='card lesson-diagram';diagram.append(chartTitle,chart);const disclaimer=cards[0].querySelector('.notice');if(disclaimer)diagram.append(disclaimer);cards[0].after(diagram);
  const items=[['متن درس',cards[0]],['نمودار و مثال',diagram],['فلش‌کارت',cards[1]],['تمرین و آزمون',cards[2]]];
  const bar=document.createElement('div');bar.className='lesson-tabs';bar.setAttribute('aria-label','بخش‌های زیردرس');bar.innerHTML=items.map(([t],i)=>'<button data-lesson-panel="'+i+'" aria-pressed="'+(i===0)+'">'+t+'</button>').join('');cards[0].before(bar);items.forEach(([,panel],i)=>panel.hidden=i!==0); bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=Number(b.dataset.lessonPanel);items.forEach(([,panel],i)=>panel.hidden=i!==n);bar.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));if(n!==1)clearInterval(interval)});
 }else if(!$('#preForm')&&stage==='overview'){
  const card=el.querySelector(':scope > .card');if(card){const c=current(),head=document.createElement('div');head.className='overview-art';head.innerHTML=art(c);card.prepend(head)}
 }
}
metrics=function(){originalMetrics();if(activeView==='dashboard'&&$('#course-library'))buildDashboard()};
render=function(){originalRender();enhanceLesson();if(['learn','practice','research'].includes(activeView))openView(state.mode,{focus:false})};
setMode=function(mode){originalMode(mode);openView(mode)};
selectChap=function(id){originalChapter(id);stage='overview';render();openView(state.mode)};
$('#main').addEventListener('click',e=>{const ch=e.target.closest('[data-open-ch]');if(ch){state.mode='learn';selectChap(Number(ch.dataset.openCh));return}const dm=e.target.closest('[data-deck-mode]');if(dm){deckMode=dm.dataset.deckMode;deckSelection=0;buildDeck();return}const di=e.target.closest('[data-deck-index]');if(di){deckSelection=Number(di.dataset.deckIndex);buildDeck()}});
document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b)openView(b.dataset.view)});
$('#review').onclick=()=>{deckMode='due';deckSelection=0;openView('deck')};
$('#mobile-nav').onclick=()=>{const open=$('#app-rail').classList.toggle('mobile-open');$('#mobile-nav').setAttribute('aria-expanded',String(open))};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#app-rail').classList.contains('mobile-open')){$('#app-rail').classList.remove('mobile-open');$('#mobile-nav').setAttribute('aria-expanded','false');$('#mobile-nav').focus()}});
openView('dashboard',{focus:false});

document.addEventListener('click',e=>{if($('#app-rail').classList.contains('mobile-open')&&!e.target.closest('#app-rail')&&!e.target.closest('#mobile-nav')){$('#app-rail').classList.remove('mobile-open');$('#mobile-nav').setAttribute('aria-expanded','false')}});

window.AFViewRefresh=()=>{if(activeView==="dashboard")buildDashboard();else if(activeView==="gallery")buildGallery();else if(activeView==="deck")buildDeck()};
