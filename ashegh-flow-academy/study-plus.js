/* V4 Additive study workspace, independent design. No network or new persistence. */
"use strict";
const StudyTools = Object.freeze({
  matches(d,q){return [d.s.title,d.s.cardQ,d.c.title,d.c.en].join(' ').toLocaleLowerCase().includes(q.trim().toLocaleLowerCase())},
  progress(reviewed,total){return total?Math.min(100,Math.round(reviewed/total*100)):0},
  keyboardAction(key,editable,interactive,modifiers){
    if(editable||interactive||modifiers)return null;
    return ({ArrowLeft:'next',ArrowRight:'previous',' ':'reveal','1':'needs-review','2':'remembered'})[key]||null;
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
 $('#studyCardMode').setAttribute('aria-pressed',String(!useContinuous));$('#studyContinuousMode').setAttribute('aria-pressed',String(useContinuous));status.textContent=useContinuous?'مرور پیوسته سه بخش فصل':'مطالعه متمرکز یک بخش';
 side.querySelectorAll('[data-study-jump]').forEach((b,i)=>b.setAttribute('aria-current',!useContinuous&&i===state.sub?'true':'false'));
}
function studyTextCard(c,s,i){
 return '<article id="read-section-'+i+'" class="reader-article"><header class="reader-heading"><div><span class="reader-kicker">درس '+fa(c.id)+'.'+fa(i+1)+'</span><h3>'+esc(s.title)+'</h3></div><span class="study-state">'+(cp(c.id).done[i]?.pass?'✓ تسلط ثبت شد':'آموزشی')+'</span></header><div class="reader-copy"><h4>مفهوم به زبان ساده</h4><p>'+esc(s.concept)+'</p><h4>تعریف فنی</h4><p>'+esc(s.technical)+'</p><h4>مثال آموزشی</h4><p>'+esc(s.example)+'</p><h4>تفاوت‌ها و دام رایج</h4><p>'+esc(s.compare)+'<br>'+esc(s.mistake)+'</p><div class="reader-apply"><h4>کاربرد در تمرین</h4><p>'+esc(s.application)+'</p><button data-reader-exercise="'+i+'">تمرین این بخش</button></div></div></article>'
}
enhanceLesson=function(){
 baseLessonEnhance();const el=$('#workspace'),c=current();
 if(state.mode!=='learn'||!$('#lessonQuiz')||!unlocked(c.id)||!cp(c.id).pre){$('#studyCardList')?.remove();clearReadFocus();return}
 const bar=el.querySelector('.lesson-tabs'),regular=el.querySelector('.lesson-reading'),pieces=[regular,el.querySelector('.lesson-diagram'),el.querySelector('.lesson-flash'),el.querySelector('.lesson-exercise')];
 if(!bar||pieces.some(x=>!x))return;
 const progress=Object.values(cp(c.id).done).filter(x=>x.pass).length;
 const controls=document.createElement('section');controls.className='reading-tools';controls.setAttribute('aria-label','ابزارهای مطالعه فصل');
 controls.innerHTML='<div class="reading-topline"><div><p class="study-caption">فضای مطالعه فصل '+fa(c.id)+'</p><strong>'+esc(c.title)+'</strong></div><div class="reading-progress"><span>'+fa(progress)+' درس از ۳ تکمیل‌شده</span><progress aria-label="پیشرفت این فصل" max="3" value="'+progress+'"></progress></div></div><div class="reading-actions"><div class="segmented reading-toggle" aria-label="نوع نمایش"><button id="studyCardMode" aria-pressed="true">کارتی</button><button id="studyContinuousMode" aria-pressed="false">پیوسته</button></div><span id="readingModeStatus" role="status"></span><button id="studyFocus" type="button" aria-pressed="false">حالت تمرکز</button></div>';
 bar.before(controls);
 const whole=document.createElement('section');whole.className='continuous-reader';whole.id='continuousReader';whole.hidden=true;whole.innerHTML=c.sub.map((s,i)=>studyTextCard(c,s,i)).join('');regular.before(whole);
 const existingIndex=$('#studyCardList');if(existingIndex)existingIndex.remove();
 const index=document.createElement('section');index.id='studyCardList';index.className='study-chapter-index';index.innerHTML='<div class="study-index-header"><strong>فهرست کارت‌های فصل</strong><span>'+fa(c.sub.length)+' درس</span></div><label class="sr-only" for="studyCardSearch">جست‌وجو در کارت‌های فصل</label><input id="studyCardSearch" type="search" placeholder="جست‌وجو در این فصل"><div class="study-jump-list">'+c.sub.map((s,i)=>'<button data-study-jump="'+i+'" aria-current="false"><span>'+fa(i+1)+'</span><strong>'+esc(s.title)+'</strong><span>'+ (cp(c.id).done[i]?.pass?'✓':'')+'</span></button>').join('')+'</div>';
 $('#chapters').before(index);
 const switchMode=v=>{studyReadMode=v;updateReadingMode(c,pieces,bar,regular);if(v==='continuous')clearInterval(interval)};
 $('#studyCardMode').onclick=()=>switchMode('card');$('#studyContinuousMode').onclick=()=>switchMode('continuous');
 $('#studyFocus').onclick=()=>{let on=document.body.classList.toggle('study-focus');$('#studyFocus').setAttribute('aria-pressed',String(on));$('#studyFocus').textContent=on?'خروج از تمرکز':'حالت تمرکز'};
 $('#studyCardSearch').oninput=e=>{let q=e.target.value.trim().toLocaleLowerCase();index.querySelectorAll('[data-study-jump]').forEach((b,i)=>{b.hidden=!(c.sub[i].title+' '+c.sub[i].concept+' '+c.sub[i].technical).toLocaleLowerCase().includes(q)})};
 index.onclick=e=>{const b=e.target.closest('[data-study-jump]');if(!b)return;const i=+b.dataset.studyJump;if(studyReadMode==='continuous'){document.getElementById('read-section-'+i).scrollIntoView({block:'start'});return}state.sub=i;stage='lesson';save();render();$('#workspace').scrollIntoView({block:'start'})};
 whole.onclick=e=>{const b=e.target.closest('[data-reader-exercise]');if(!b)return;studyReadMode='card';state.sub=+b.dataset.readerExercise;stage='lesson';save();render();$('#workspace').querySelector('[data-lesson-panel="3"]')?.click();$('#workspace').scrollIntoView({block:'start'})};
 bar.addEventListener('click',()=>updateReadingMode(c,pieces,bar,regular));
 if(document.body.classList.contains('study-focus')){$('#studyFocus').setAttribute('aria-pressed','true');$('#studyFocus').textContent='خروج از تمرکز'}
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
   onGrade:pass=>{if(!d)return;sessionScores.set(d.key,pass);scheduleCard(d.c,d.i,pass);tip(pass?'مرور بعدی ذخیره شد.':'مرور برای فردا ثبت شد.');if(deckMode==='all')deckSelection=Math.min(deckSelection+1,ds.length-1);buildDeck();$('#deckFlip')?.focus()},
   onDraft:value=>{if(d)explainDrafts.set(d.key,value)}
  });return
 }
 const toolbar='<div class="study-deck-toolbar"><div class="study-mode-buttons" aria-label="روش مطالعه">'+[['review','مرور کارتی'],['browse','مطالعه پیوسته'],['explain','توضیح فاینمن']].map(([m,t])=>'<button data-study-deck="'+m+'" aria-pressed="'+(deckStudyMode===m)+'"><span class="study-mode-icon" aria-hidden="true">'+({review:'▣',browse:'☷',explain:'✎'}[m])+'</span>'+t+'</button>').join('')+'</div><div class="deck-progress-row"><div><span class="study-caption">پیشرفت همین نشست · کارت‌های دیده‌شده</span><strong>'+fa(done)+' از '+fa(total)+' کارت خودارزیابی شده</strong></div><div class="deck-session-progress"><progress value="'+pct+'" max="100" aria-label="پیشرفت نشست مرور"></progress><span>'+fa(pct)+'٪</span></div></div></div>';
 const index='<aside class="deck-index study-deck-index" aria-label="فهرست کارت‌ها"><div class="study-index-header"><strong>فهرست کارت‌ها</strong><span>'+fa(ds.length)+' کارت</span></div><div class="segmented deck-scope"><button data-deck-mode="all" aria-pressed="'+(deckMode==='all')+'">همه بازها</button><button data-deck-mode="due" aria-pressed="'+(deckMode==='due')+'">موعددار</button></div><label class="sr-only" for="deckStudySearch">جست‌وجو در کارت‌ها</label><div class="deck-search"><input type="search" id="deckStudySearch" placeholder="جست‌وجو در کارت‌ها" value="'+esc(deckQuery)+'"><button id="deckSearchGo">جست‌وجو</button></div>'+ds.map((x,j)=>'<button data-deck-index="'+j+'" aria-pressed="'+(j===deckSelection)+'"><span>'+fa(j+1)+'</span><span class="deck-index-title">'+esc(x.s.title)+'</span><span class="deck-index-status">'+(sessionScores.has(x.key)?'✓':'')+'</span></button>').join('')+'</aside>';
 const empty='<div class="empty-state"><h2>'+(deckQuery?'کارت مطابق جست‌وجو پیدا نشد.':'فعلاً کارت موعددار نداری.')+'</h2><p>برای مطالعه می‌توانی به مجموعه کارت‌های باز برگردی.</p><button id="deckClearSearch">پاک کردن جست‌وجو</button><button data-deck-mode="all">همه کارت‌های باز</button></div>';
 const browse='<section class="deck-browse">'+ds.map((x,j)=>'<article class="reader-article"><header class="reader-heading"><div><span class="reader-kicker">کارت '+fa(j+1)+' · فصل '+fa(x.c.id)+'</span><h3>'+esc(x.s.title)+'</h3></div></header><div class="reader-copy"><h4>پرسش</h4><p>'+esc(x.s.cardQ)+'</p><h4>پاسخ</h4><p>'+esc(x.s.cardA)+'</p><button data-start-card="'+j+'">مرور این کارت</button></div></article>').join('')+'</section>';
 let interactive='';
 if(d){
 const draft=explainDrafts.get(d.key)||'';
 interactive='<section class="study-deck-main"><div class="deck-card study-card"><div class="deck-top"><span>فصل '+fa(d.c.id)+' · '+esc(d.c.title)+'</span><span class="deck-position">'+fmtCount(deckSelection+1,ds.length)+'</span></div><div class="deck-question"><span class="question-chip">'+(deckStudyMode==='explain'?'تمرین فاینمن':'یادآوری فعال')+'</span><h2>'+esc(d.s.cardQ)+'</h2>'+(deckStudyMode==='explain'?'<div class="self-explain"><label for="deckExplain">با زبان خودت توضیح بده؛ مثال خودت را بنویس.</label><textarea id="deckExplain" rows="4" placeholder="توضیح من…">'+esc(draft)+'</textarea><p class="study-caption">یادداشت موقت نشست است؛ هیچ ارزیابی خودکار یا ذخیره دائمی ندارد.</p></div>':'<p class="recall-tip">ابتدا از حافظه پاسخ بده، بعد آن را مقایسه کن.</p>')+'<button id="deckFlip" class="primary" aria-expanded="false" aria-controls="deckAnswer">نمایش پاسخ <kbd>Space</kbd></button><div id="deckAnswer" class="deck-answer" hidden><span class="question-chip answer-chip">پاسخ و مقایسه</span><p>'+esc(d.s.cardA)+'</p>'+(deckStudyMode==='explain'?'<details><summary>خودارزیابی فاینمن</summary><ul><li>تعریف را ساده و دقیق گفتم؟</li><li>یک مثال مستقل و محدودیت را مشخص کردم؟</li><li>مشاهده را از فرضیه جدا کردم؟</li></ul></details>':'')+'</div></div><div class="deck-footer"><button id="deckPrev" '+(deckSelection===0?'disabled':'')+' aria-label="کارت قبلی">کارت قبلی <kbd dir="ltr">→</kbd></button><button id="deckNext" '+(deckSelection===ds.length-1?'disabled':'')+' aria-label="کارت بعدی">کارت بعدی <kbd dir="ltr">←</kbd></button></div></div><div class="deck-rate"><button id="deckFail" disabled>نیاز به مرور <kbd>1</kbd></button><button id="deckPass" class="primary" disabled>درست یادم بود <kbd>2</kbd></button></div><p class="notice">مرور زمان‌بندی‌شده بر پایه خودارزیابی است؛ تسلط تنها از مسیر آزمون ثبت می‌شود. کلیدهای میانبر وقتی در کادر یا دکمه نیستی کار می‌کنند.</p></section>';
 }
 $('#deck-content').innerHTML=toolbar+'<div class="deck-layout study-deck-layout"><div class="study-deck-body">'+(!d?empty:deckStudyMode==='browse'?browse:interactive)+'</div>'+index+'</div>';
 $('#deckStudySearch').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();deckQuery=e.target.value;deckSelection=0;buildDeck();$('#deckStudySearch').focus()}};
 $('#deckSearchGo').onclick=()=>{deckQuery=$('#deckStudySearch').value;deckSelection=0;buildDeck();$('#deckStudySearch').focus()};
 $('#deckClearSearch')?.addEventListener('click',()=>{deckQuery='';deckSelection=0;buildDeck()});
 if(!d||deckStudyMode==='browse')return;
 $('#deckExplain')?.addEventListener('input',e=>explainDrafts.set(d.key,e.target.value));
 const flip=$('#deckFlip'),answer=$('#deckAnswer');
 flip.onclick=()=>{answer.hidden=!answer.hidden;flip.setAttribute('aria-expanded',String(!answer.hidden));flip.innerHTML=answer.hidden?'نمایش پاسخ <kbd>Space</kbd>':'پنهان کردن پاسخ <kbd>Space</kbd>';$('#deckPass').disabled=$('#deckFail').disabled=answer.hidden};
 function move(i){deckSelection=i;buildDeck();$('#deckFlip')?.focus()}
 $('#deckPrev').onclick=()=>move(deckSelection-1);$('#deckNext').onclick=()=>move(deckSelection+1);
 function grade(pass){sessionScores.set(d.key,pass);scheduleCard(d.c,d.i,pass);tip(pass?'مرور بعدی ذخیره شد.':'مرور برای فردا ثبت شد.');if(deckMode==='all')deckSelection=Math.min(deckSelection+1,ds.length-1);buildDeck();$('#deckFlip')?.focus()}
 $('#deckPass').onclick=()=>grade(true);$('#deckFail').onclick=()=>grade(false);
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
