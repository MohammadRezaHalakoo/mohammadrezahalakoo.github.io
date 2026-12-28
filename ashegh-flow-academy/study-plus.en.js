/* V4 Additive study workspace, independent design. No network or new persistence. */
"use strict";
const StudyTools = Object.freeze({
  matches(d,q){return [d.s.title,d.s.cardQ,d.c.title,d.c.en].join(' ').toLocaleLowerCase().includes(q.trim().toLocaleLowerCase())},
  progress(reviewed,total){return total?Math.min(100,Math.round(reviewed/total*100)):0},
  keyboardAction(key,editable,interactive,modifiers){
    if(editable||interactive||modifiers)return null;
    return ({ArrowLeft:'previous',ArrowRight:'next',' ':'reveal','1':'needs-review','2':'remembered'})[key]||null;
  }
});
let studyReadMode='card', deckStudyMode='review', deckQuery='', sessionScores=new Map(), sessionTargets=new Set(), explainDrafts=new Map();
const baseLessonEnhance=enhanceLesson, baseOpenView=openView;
const fmtCount=(n,all)=>'<span dir="ltr">'+fa(n)+' / '+fa(all)+'</span>';
function clearReadFocus(){document.body.classList.remove('study-focus')}
function updateReadingMode(c,cards,bar,regular){
 const continuous=$('#continuousReader'),side=$('#studyCardList'),status=$('#readingModeStatus');
 if(!continuous||!bar)return;
 const useContinuous=studyReadMode==='continuous';
 continuous.hidden=!useContinuous;
 regular.hidden=useContinuous||bar.querySelector('[data-lesson-panel="0"]').getAttribute('aria-pressed')!=='true';
 const selected=Array.from(bar.querySelectorAll('button')).findIndex(b=>b.getAttribute('aria-pressed')==='true');
 cards.forEach((card,i)=>{if(i>0)card.hidden=useContinuous||i!==selected});
 bar.querySelectorAll('button').forEach(b=>b.disabled=useContinuous);
 $('#studyCardMode').setAttribute('aria-pressed',String(!useContinuous));$('#studyContinuousMode').setAttribute('aria-pressed',String(useContinuous));status.textContent=useContinuous?'Continuous review of all three lessons':'Focused study of one lesson';
 side.querySelectorAll('[data-study-jump]').forEach((b,i)=>b.setAttribute('aria-current',!useContinuous&&i===state.sub?'true':'false'));
}
function studyTextCard(c,s,i){
 return '<article id="read-section-'+i+'" class="reader-article"><header class="reader-heading"><div><span class="reader-kicker">Lesson '+fa(c.id)+'.'+fa(i+1)+'</span><h3>'+esc(s.title)+'</h3></div><span class="study-state">'+(cp(c.id).done[i]?.pass?'✓ Mastery recorded':'Educational')+'</span></header><div class="reader-copy"><h4>Concept in plain language</h4><p>'+esc(s.concept)+'</p><h4>Technical definition</h4><p>'+esc(s.technical)+'</p><h4>Educational example</h4><p>'+esc(s.example)+'</p><h4>Differences and common pitfalls</h4><p>'+esc(s.compare)+'<br>'+esc(s.mistake)+'</p><div class="reader-apply"><h4>Practical application</h4><p>'+esc(s.application)+'</p><button data-reader-exercise="'+i+'">Practice this lesson</button></div></div></article>'
}
enhanceLesson=function(){
 baseLessonEnhance();const el=$('#workspace'),c=current();
 if(state.mode!=='learn'||!$('#lessonQuiz')||!unlocked(c.id)||!cp(c.id).pre){$('#studyCardList')?.remove();clearReadFocus();return}
 const bar=el.querySelector('.lesson-tabs'),regular=el.querySelector('.lesson-reading'),pieces=[regular,el.querySelector('.lesson-diagram'),el.querySelector('.lesson-flash'),el.querySelector('.lesson-exercise')];
 if(!bar||pieces.some(x=>!x))return;
 const progress=Object.values(cp(c.id).done).filter(x=>x.pass).length;
 const controls=document.createElement('section');controls.className='reading-tools';controls.setAttribute('aria-label','Chapter study tools');
 controls.innerHTML='<div class="reading-topline"><div><p class="study-caption">Chapter study space '+fa(c.id)+'</p><strong>'+esc(c.title)+'</strong></div><div class="reading-progress"><span>'+fa(progress)+' of 3 lessons completed</span><progress aria-label="Chapter progress" max="3" value="'+progress+'"></progress></div></div><div class="reading-actions"><div class="segmented reading-toggle" aria-label="Display mode"><button id="studyCardMode" aria-pressed="true">Card</button><button id="studyContinuousMode" aria-pressed="false">Continuous</button></div><span id="readingModeStatus" role="status"></span><button id="studyFocus" type="button" aria-pressed="false">Focus mode</button></div>';
 bar.before(controls);
 const whole=document.createElement('section');whole.className='continuous-reader';whole.id='continuousReader';whole.hidden=true;whole.innerHTML=c.sub.map((s,i)=>studyTextCard(c,s,i)).join('');regular.before(whole);
 const existingIndex=$('#studyCardList');if(existingIndex)existingIndex.remove();
 const index=document.createElement('section');index.id='studyCardList';index.className='study-chapter-index';index.innerHTML='<div class="study-index-header"><strong>Chapter card index</strong><span>'+fa(c.sub.length)+' lessons</span></div><label class="sr-only" for="studyCardSearch">Search chapter cards</label><input id="studyCardSearch" type="search" placeholder="Search this chapter"><div class="study-jump-list">'+c.sub.map((s,i)=>'<button data-study-jump="'+i+'" aria-current="false"><span>'+fa(i+1)+'</span><strong>'+esc(s.title)+'</strong><span>'+ (cp(c.id).done[i]?.pass?'✓':'')+'</span></button>').join('')+'</div>';
 $('#chapters').before(index);
 const switchMode=v=>{studyReadMode=v;updateReadingMode(c,pieces,bar,regular);if(v==='continuous')clearInterval(interval)};
 $('#studyCardMode').onclick=()=>switchMode('card');$('#studyContinuousMode').onclick=()=>switchMode('continuous');
 $('#studyFocus').onclick=()=>{let on=document.body.classList.toggle('study-focus');$('#studyFocus').setAttribute('aria-pressed',String(on));$('#studyFocus').textContent=on?'Exit focus':'Focus mode'};
 $('#studyCardSearch').oninput=e=>{let q=e.target.value.trim().toLocaleLowerCase();index.querySelectorAll('[data-study-jump]').forEach((b,i)=>{b.hidden=!(c.sub[i].title+' '+c.sub[i].concept+' '+c.sub[i].technical).toLocaleLowerCase().includes(q)})};
 index.onclick=e=>{const b=e.target.closest('[data-study-jump]');if(!b)return;const i=+b.dataset.studyJump;if(studyReadMode==='continuous'){document.getElementById('read-section-'+i).scrollIntoView({block:'start'});return}state.sub=i;stage='lesson';save();render();$('#workspace').scrollIntoView({block:'start'})};
 whole.onclick=e=>{const b=e.target.closest('[data-reader-exercise]');if(!b)return;studyReadMode='card';state.sub=+b.dataset.readerExercise;stage='lesson';save();render();$('#workspace').querySelector('[data-lesson-panel="3"]')?.click();$('#workspace').scrollIntoView({block:'start'})};
 bar.addEventListener('click',()=>updateReadingMode(c,pieces,bar,regular));
 if(document.body.classList.contains('study-focus')){$('#studyFocus').setAttribute('aria-pressed','true');$('#studyFocus').textContent='Exit focus'}
 updateReadingMode(c,pieces,bar,regular);
};
openView=function(view,opts){
 if(view!=='learn'){clearReadFocus();$('#studyCardList')?.remove()}
 if(view!=='deck'&&view!=='learn')document.body.classList.remove('study-view');else document.body.classList.add('study-view');
 baseOpenView(view,opts);
 if(view==='learn'&&!$('#lessonQuiz')){$('#studyCardList')?.remove();clearReadFocus()}
};
function studyCards(){
 const ds=deckItems();
 return ds.filter(d=>StudyTools.matches(d,deckQuery));
}
function completedSession(ds){return ds.filter(x=>sessionScores.has(x.key)).length}
function deckChapterSelect(ds){
 const ids=[...new Set(ds.map(d=>d.c.id))];
 return ids.map(id=>'<span class="deck-chapter-tag">'+fa(id)+' · '+esc(C.find(c=>c.id===id).title)+'</span>').join('');
}
buildDeck=function(){
 const ds=studyCards();ds.forEach(x=>sessionTargets.add(x.key));deckSelection=Math.min(deckSelection,Math.max(0,ds.length-1));const d=ds[deckSelection],done=sessionScores.size,total=sessionTargets.size,pct=StudyTools.progress(done,total);
 if(window.AFViews){
  window.AFViews.deck($('#deck-content'),{cards:ds.map(x=>({...x,scored:sessionScores.has(x.key)})),mode:deckStudyMode,scope:deckMode,selected:deckSelection,query:deckQuery,done,total,pct,draft:d?explainDrafts.get(d.key)||'':'',
   onSearch:q=>{deckQuery=q;deckSelection=0;buildDeck();$('#deckStudySearch')?.focus()},
   onMove:i=>{deckSelection=i;buildDeck();$('#deckFlip')?.focus()},
   onGrade:pass=>{if(!d)return;sessionScores.set(d.key,pass);scheduleCard(d.c,d.i,pass);tip(pass?'Next review saved.':'Review scheduled for tomorrow.');if(deckMode==='all')deckSelection=Math.min(deckSelection+1,ds.length-1);buildDeck();$('#deckFlip')?.focus()},
   onDraft:value=>{if(d)explainDrafts.set(d.key,value)}
  });return
 }
 const loading=document.createElement('p');loading.setAttribute('role','status');loading.textContent='Preparing flashcards…';$('#deck-content').replaceChildren(loading);

};
$('#deck-content').addEventListener('click',e=>{const m=e.target.closest('[data-study-deck]');if(m){deckStudyMode=m.dataset.studyDeck;buildDeck();$('#deck-content').querySelector('[data-study-deck="'+deckStudyMode+'"]')?.focus()}const b=e.target.closest('[data-start-card]');if(b){deckStudyMode='review';deckSelection=+b.dataset.startCard;buildDeck();$('#deckFlip')?.focus()}});
document.addEventListener('keydown',e=>{
 if(activeView!=='deck'||deckStudyMode==='browse'||e.defaultPrevented)return;
 const t=e.target, action=StudyTools.keyboardAction(e.key,t?.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(t?.tagName||''),!!t?.closest?.('button,a,summary,[role="button"]'),e.ctrlKey||e.altKey||e.metaKey||e.shiftKey);
 const id=({next:'deckNext',previous:'deckPrev',reveal:'deckFlip','needs-review':'deckFail',remembered:'deckPass'})[action], b=id&&document.getElementById(id);
 if(b&&!b.disabled){e.preventDefault();b.click();$('#main').focus({preventScroll:true})}
});
document.querySelectorAll('.app-rail nav button').forEach(b=>{b.title=b.textContent.trim();b.setAttribute('aria-label',b.textContent.trim())});
openView(activeView,{focus:false});
