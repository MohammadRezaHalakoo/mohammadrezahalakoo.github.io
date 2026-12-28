/* V3 focused application shell. Independent UI over the V2 curriculum and local state. */
"use strict";
const views={dashboard:'Dashboard',learn:'Lessons',practice:'Practice & Replay',research:'Research notebook',deck:'Flashcards',gallery:'Concept gallery',risk:'Risk lab',prompt:'Prompt library',sources:'Methods and sources',twosided:'Two-sided market'};
const panels={dashboard:'dashboard',learn:'learning',practice:'learning',research:'learning',deck:'deck-view',gallery:'gallery-view',risk:'risk-lab',prompt:'prompt-lab',sources:'sources-view',twosided:'two-sided-lab'};
let activeView='dashboard', deckSelection=0, deckMode='all';
const originalMode=setMode, originalChapter=selectChap, originalMetrics=metrics, originalRender=render;
const moduleGroups=[['Foundations and structure',1,4],['Analysis tools and evidence',5,9],['Research and mastery',10,12]];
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
 const c=getNext();$('#resume-title').textContent=c.title;$('#resume-description').textContent=c.summary;$('#resume-position').textContent='Chapter '+fa(c.id)+' of '+fa(C.length);$('#resume-art').innerHTML=art(c,true);
 // The dashboard tiles were rendered by React at build time. Update only the
 // learner's mutable local progress, without rebuilding or hydrating static SVGs.
 for(const tile of $('#course-library').querySelectorAll('[data-open-ch]')){const id=Number(tile.dataset.openCh),p=state.progress[id],n=Object.values(p?.done||{}).filter(x=>x.pass).length;
  const meta=tile.querySelector('.course-meta'),sep=document.createElement('i');sep.textContent='·';
  meta.replaceChildren(document.createTextNode('Chapter '+fa(id)+' '),sep,document.createTextNode(' '+(p?.master?'Mastery recorded':unlocked(id)?'Open for study':'Overview')));
  tile.querySelector('.course-foot>span:first-child').textContent=fa(n)+' of 3 lessons';tile.querySelector('.meter>i').style.width=100*n/3+'%';
 }
}
function buildGallery(){
 if(window.AFViews){window.AFViews.gallery($('#gallery-content'),C.map(c=>({chapter:c,points:sequences[c.diagram],palette:palettes[c.id-1]})));return}
 const p=document.createElement('p');p.setAttribute('role','status');p.textContent='Preparing gallery…';$('#gallery-content').replaceChildren(p);
}
function deckItems(){const d=C.filter(c=>unlocked(c.id)).flatMap(c=>c.sub.map((s,i)=>({c,s,i,key:c.id+':'+i})));return deckMode==='due'?d.filter(d=>state.reviews[d.key]?.due<=Date.now()):d}
function buildDeck(){const p=document.createElement('p');p.setAttribute('role','status');p.textContent='Preparing cards…';$('#deck-content').replaceChildren(p)}
function enhanceLesson(){
 const el=$('#workspace');if(state.mode!=='learn')return;
 if($('#lessonQuiz')){
  const cards=[...el.querySelectorAll(':scope > section')];if(cards.length!==3)return;
  cards[0].classList.add('lesson-reading');cards[1].classList.add('lesson-flash');cards[2].classList.add('lesson-exercise');
  const chartTitle=[...cards[0].querySelectorAll('h3')].find(x=>x.textContent==='Illustrated step-by-step chart'),chart=cards[0].querySelector('.chartbox');const diagram=document.createElement('section');diagram.className='card lesson-diagram';diagram.append(chartTitle,chart);const disclaimer=cards[0].querySelector('.notice');if(disclaimer)diagram.append(disclaimer);cards[0].after(diagram);
  const items=[['Lesson text',cards[0]],['Chart and example',diagram],['Flashcard',cards[1]],['Practice and assessment',cards[2]]];
  const bar=document.createElement('div');bar.className='lesson-tabs';bar.setAttribute('aria-label','Lesson sections');bar.innerHTML=items.map(([t],i)=>'<button data-lesson-panel="'+i+'" aria-pressed="'+(i===0)+'">'+t+'</button>').join('');cards[0].before(bar);items.forEach(([,panel],i)=>panel.hidden=i!==0); bar.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const n=Number(b.dataset.lessonPanel);items.forEach(([,panel],i)=>panel.hidden=i!==n);bar.querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===n)));if(n!==1)clearInterval(interval)});
 }else if(!$('#preForm')&&stage==='overview'){
  const card=el.querySelector(':scope > .card');if(card){const c=current(),head=document.createElement('div');head.className='overview-art';head.innerHTML=art(c);card.prepend(head)}
 }
}
metrics=function(){originalMetrics();if(activeView==='dashboard'&&$('#course-library'))buildDashboard()};
render=function(){originalRender();enhanceLesson();if(['learn','practice','research'].includes(activeView))openView(state.mode,{focus:false})};
setMode=function(mode){originalMode(mode);openView(mode)};
selectChap=function(id){originalChapter(id);stage='overview';render();openView(state.mode)};
$('#main').addEventListener('click',e=>{const route=e.target.closest('[data-open-view]');if(route){openView(route.dataset.openView);return}const ch=e.target.closest('[data-open-ch]');if(ch){state.mode='learn';selectChap(Number(ch.dataset.openCh));return}const dm=e.target.closest('[data-deck-mode]');if(dm){deckMode=dm.dataset.deckMode;deckSelection=0;buildDeck();return}const di=e.target.closest('[data-deck-index]');if(di){deckSelection=Number(di.dataset.deckIndex);buildDeck()}});
document.querySelector('nav').addEventListener('click',e=>{const b=e.target.closest('[data-view]');if(b)openView(b.dataset.view)});
$('#review').onclick=()=>{deckMode='due';deckSelection=0;openView('deck')};
$('#mobile-nav').onclick=()=>{const open=$('#app-rail').classList.toggle('mobile-open');$('#mobile-nav').setAttribute('aria-expanded',String(open))};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#app-rail').classList.contains('mobile-open')){$('#app-rail').classList.remove('mobile-open');$('#mobile-nav').setAttribute('aria-expanded','false');$('#mobile-nav').focus()}});
openView('dashboard',{focus:false});

document.addEventListener('click',e=>{if($('#app-rail').classList.contains('mobile-open')&&!e.target.closest('#app-rail')&&!e.target.closest('#mobile-nav')){$('#app-rail').classList.remove('mobile-open');$('#mobile-nav').setAttribute('aria-expanded','false')}});

window.AFViewRefresh=()=>{if(activeView==="dashboard")buildDashboard();else if(activeView==="gallery")buildGallery();else if(activeView==="deck")buildDeck()};

const twoSideLessonBase=enhanceLesson;enhanceLesson=function(){twoSideLessonBase();if(state.mode!=='learn'||current().id!==1)return;const dest=$('#workspace')?.querySelector('.lesson-reading');if(!dest||dest.querySelector('.twosided-lesson-link'))return;const a=document.createElement('button');a.className='twosided-lesson-link';a.type='button';a.textContent='Related exercise: two-sided market Long / Short';a.onclick=()=>openView('twosided');dest.append(a)};
