/* V5. Lesson-specific licensed historical charts; no new API, storage, or external media requests. */
"use strict";
const HistoricalChart = Object.freeze({
  validAsset(path,extensions){
    if(typeof path!=='string'||path.length>400||!/^\/?(?:[a-zA-Z0-9_-]+\/)+[a-zA-Z0-9_.-]+$/.test(path))return false;
    const sections=path.split('/').filter(Boolean);
    return !sections.some(p=>p==='.'||p==='..')&&extensions.some(ext=>path.toLowerCase().endsWith('.'+ext));
  },
  validSource(source){if(typeof source!=='string'||!/^https:\/\//.test(source))return false;try{const u=new URL(source);return u.protocol==='https:'&&!!u.hostname&&!u.username&&!u.password}catch{return false}},
  validDate(v){if(typeof v!=='string'||!/^\d{4}-\d{2}-\d{2}(?:T\d{2}:\d{2}(?::\d{2})?Z)?$/.test(v))return false;const d=Date.parse(v);return Number.isFinite(d)&&new Date(d).toISOString().slice(0,10)===v.slice(0,10)},
  validText(v){return typeof v==='string'&&v.trim().length>0&&v.length<=1200},
  validDigest(v){return typeof v==='string'&&/^[a-f0-9]{64}$/i.test(v)},
  record(manifest,chapterId,subIndex){
    if(!Number.isInteger(chapterId)||chapterId<1||chapterId>12||!Number.isInteger(subIndex)||subIndex<0||subIndex>2)return null;
    const key=chapterId+':'+subIndex,r=manifest&&Object.hasOwn(manifest,key)?manifest[key]:null;
    if(!r||r.status!=='VERIFIED'||!this.validAsset(r.still,['png','jpg','jpeg','webp'])||!this.validAsset(r.gif,['gif'])||r.still===r.gif)return null;
    if(!['instrument','timeframe','license','caption'].every(k=>this.validText(r[k]))||!this.validSource(r.sourceUrl)||!this.validDate(r.start)||!this.validDate(r.end)||Date.parse(r.start)>Date.parse(r.end))return null;
    if(!r.sha256||!this.validDigest(r.sha256.still)||!this.validDigest(r.sha256.gif)||r.sha256.still===r.sha256.gif)return null;
    return Object.freeze({...r,key});
  },
  count(manifest){let n=0;for(let c=1;c<=12;c++)for(let i=0;i<3;i++)if(this.record(manifest,c,i))n++;return n}
});
const getHistorical=(c,i)=>HistoricalChart.record(window.AF_HISTORICAL_CHARTS,c.id,i);
const getHistoricalCount=()=>HistoricalChart.count(window.AF_HISTORICAL_CHARTS);
const chartBaseEnhance=enhanceLesson,chartBaseOpen=openView,chartBaseDeck=buildDeck;
function makeNode(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!==undefined)n.textContent=text;return n}
function chartButton(label,id){const b=makeNode('button','',label);b.type='button';b.id=id;return b}
function stopHistorical(panel){if(panel&&typeof panel.stopHistorical==='function')panel.stopHistorical()}
function buildHistoricalPanel(c,i,relatedRecord=null,relatedIndex=0){
 const secondary=!!relatedRecord,suffix=secondary?'-related-'+relatedIndex:'',s=c.sub[i],r=secondary?relatedRecord:getHistorical(c,i),section=makeNode('section','historical-panel'+(secondary?' historical-related':''));section.id='historicalChartPanel'+suffix;section.hidden=!secondary;section.setAttribute('aria-labelledby','historicalChartTitle'+suffix);
 const header=makeNode('div','historical-heading');const left=makeNode('div','historical-heading-copy');
 left.append(makeNode('span','historical-kicker','Historical gallery · Lesson '+fa(c.id)+'.'+fa(i+1)));
 const title=makeNode('h3','',secondary?'Independent comparison chart':'Animated historical chart');title.id='historicalChartTitle'+suffix;left.append(title,makeNode('p','',s.title));header.append(left,makeNode('span','historical-status '+(r?'evidence-confirmed':'evidence-unavailable'),r?'Documented historical evidence':'Historical evidence unavailable'));section.append(header);
 if(!r){
   const empty=makeNode('div','historical-empty');empty.append(makeNode('span','historical-icon','◫'),makeNode('h4','','No verified historical chart is available for this lesson yet.'),makeNode('p','','Images and GIFs are shown when the date, timeframe, license and data source are known and file integrity is documented. The synthetic educational chart remains in a separate section.'));
   const b=chartButton('View educational schematic chart','historicalGoSynthetic');b.addEventListener('click',()=>$('#workspace').querySelector('[data-lesson-panel="1"]')?.click());empty.append(b);section.append(empty);return section
 }
 const media=makeNode('figure','historical-media'),img=makeNode('img','historical-image');
 img.alt='Historical chart '+r.instrument+', '+r.timeframe+', educational only; no trading recommendation. '+r.caption;
 img.decoding='async';img.loading='lazy';img.src=r.still;
 media.append(img,makeNode('figcaption','',r.caption));section.append(media);
 const controls=makeNode('div','historical-controls');const still=chartButton('Show still image','historicalStill'+suffix),play=chartButton('Play historical GIF','historicalPlay'+suffix);
 still.setAttribute('aria-pressed','true');play.setAttribute('aria-pressed','false');still.setAttribute('aria-controls',section.id);play.setAttribute('aria-controls',section.id);play.className='primary';
 const status=makeNode('span','historical-play-state','Still image · manual playback');status.setAttribute('role','status');
 controls.append(still,play,status);section.append(controls);let requestedAnimation=false;
 const setPressed=(moving)=>{still.setAttribute('aria-pressed',String(!moving));play.setAttribute('aria-pressed',String(moving));still.classList.toggle('primary',moving);play.classList.toggle('primary',!moving)};
 function showStill(){requestedAnimation=false;if(img.getAttribute('src')!==r.still)img.src=r.still;setPressed(false);status.textContent='Still image · manual playback'}
 function showAnimation(){requestedAnimation=true;img.src=r.gif;setPressed(true);status.textContent='GIF playback active · select the still image to stop'}
 section.stopHistorical=showStill;
 still.onclick=showStill;play.onclick=showAnimation;
 img.addEventListener('error',()=>{if(requestedAnimation){showStill();status.textContent='GIF unavailable; playback stopped.'}else{play.disabled=true;still.disabled=true;img.hidden=true;status.textContent='Image unavailable; visual evidence could not be verified.';const badge=header.querySelector('.historical-status');badge.textContent='File loading error';badge.className='historical-status evidence-unavailable'}});
 img.addEventListener('load',()=>{if(!requestedAnimation&&img.getAttribute('src')===r.still){play.disabled=false;still.disabled=false;img.hidden=false}});
 if(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)status.textContent='Reduced motion enabled · play only when you choose';
 const info=makeNode('dl','historical-metadata');
 for(const [k,v] of [['Instrument',r.instrument],['Timeframe',r.timeframe],['Start (UTC)',r.start],['End (UTC)',r.end],['License',r.license]]){const part=makeNode('div','');part.append(makeNode('dt','',k),makeNode('dd','',v));info.append(part)}
 const src=makeNode('div','historical-source'),a=makeNode('a','','View data source');a.href=r.sourceUrl;a.rel='noopener noreferrer';a.target='_blank';src.append(a,makeNode('span','','This is retrospective educational evidence, not proof of signal validity, a trade recommendation or a backtest result.'));
 const details=makeNode('details','historical-evidence');details.append(makeNode('summary','','File hashes and provenance evidence'));
 for(const [k,v] of [['Still image SHA-256',r.sha256.still],['GIF SHA-256',r.sha256.gif]]){const row=makeNode('p','');row.append(makeNode('strong','',k),makeNode('code','historical-hash',v));details.append(row)}
 if(HistoricalChart.validText(r.evidence))details.append(makeNode('p','',r.evidence));
 section.append(info,src,details);
 if(!secondary&&Array.isArray(r.related)){
   const used=new Set([r.still,r.gif]),relatedPanels=[];
   for(const candidate of r.related.slice(0,2)){const x=HistoricalChart.record({[c.id+':'+i]:candidate},c.id,i);if(!x||used.has(x.still)||used.has(x.gif))continue;used.add(x.still);used.add(x.gif);const sub=buildHistoricalPanel(c,i,x,relatedPanels.length+1);relatedPanels.push(sub);section.append(sub)}
   if(relatedPanels.length){const stopMain=section.stopHistorical;section.stopHistorical=()=>{stopMain();relatedPanels.forEach(stopHistorical)}}
 }return section;
}
function appendHistoricalTab(c,i){
 const el=$('#workspace'),bar=el.querySelector('.lesson-tabs');if(!bar||!$('#lessonQuiz')||!unlocked(c.id)||!cp(c.id).pre)return;
 // Existing V4 tab listener owns selection and original four panels. Add a fifth (real historical) panel independently.
 const synthetic=bar.querySelector('[data-lesson-panel="1"]');if(synthetic)synthetic.textContent='Schematic chart';
 const historical=chartButton('Animated historical chart','historicalChartTab');historical.setAttribute('data-lesson-panel','4');historical.setAttribute('aria-pressed','false');historical.setAttribute('aria-controls','historicalChartPanel');bar.append(historical);
 const panel=buildHistoricalPanel(c,i);el.append(panel);
 function sync(){const selected=historical.getAttribute('aria-pressed')==='true'&&studyReadMode==='card';panel.hidden=!selected;if(!selected)stopHistorical(panel)}
 bar.addEventListener('click',sync);
 $('#studyCardMode')?.addEventListener('click',sync);$('#studyContinuousMode')?.addEventListener('click',sync);
 const whole=$('#continuousReader');if(whole){whole.querySelectorAll('.reader-apply').forEach((a,j)=>{const b=makeNode('button','reader-chart-link',getHistorical(c,j)?'View the historical chart for this lesson':'Historical chart status for this lesson');b.type='button';b.onclick=()=>{studyReadMode='card';state.sub=j;stage='lesson';save();render();$('#historicalChartTab')?.click();$('#historicalChartPanel')?.scrollIntoView({block:'start'})};a.append(b)})}
 historical.disabled=studyReadMode==='continuous';sync();
}
function chapterCompass(c){const heading=$('#workspace').querySelector('.chapter-heading');if(!heading||heading.querySelector('.compass'))return;const compass=makeNode('div','compass');const chapter=makeNode('span','compass-label','Chapter '+fa(c.id)+' of '+fa(C.length));const count=makeNode('span','compass-count',fa(c.sub.length)+' lessons · '+fa(c.sub.filter((_,i)=>!!getHistorical(c,i)).length)+' historical examples');const prev=chartButton('Previous chapter','chapterPrevV5'),next=chartButton('Next chapter','chapterNextV5');prev.disabled=c.id===1;next.disabled=c.id===C.length;prev.onclick=()=>selectChap(c.id-1);next.onclick=()=>selectChap(c.id+1);const actions=makeNode('div','compass-actions');actions.append(prev,next);compass.append(chapter,count,actions);heading.prepend(compass)}
enhanceLesson=function(){
 chartBaseEnhance();if(state.mode!=='learn')return;
 const c=current();chapterCompass(c);appendHistoricalTab(c,state.sub);
};
openView=function(view,opts){if(view!=='learn')stopHistorical($('#historicalChartPanel'));chartBaseOpen(view,opts)};
document.addEventListener('visibilitychange',()=>{if(document.hidden)stopHistorical($('#historicalChartPanel'))});
// The deck's continuous list now supports a real anchor jump, not merely a re-render.
buildDeck=function(){
 chartBaseDeck();
 if(deckStudyMode!=='browse')return;
 $('#deck-content').querySelectorAll('.deck-browse .reader-article').forEach((a,i)=>{a.id='deck-browse-card-'+i});
 $('#deck-content').querySelectorAll('[data-deck-index]').forEach((b,i)=>{b.removeAttribute('data-deck-index');b.addEventListener('click',()=>{deckSelection=i;$('#deck-browse-card-'+i)?.scrollIntoView({block:'start'});$('#deck-content').querySelectorAll('.study-deck-index>button').forEach(x=>x.setAttribute('aria-pressed',String(x===b)))})});
};
function addEvidenceSummary(){
 const dashboard=$('#dashboard');if(!dashboard||dashboard.querySelector('#historicalCoverage'))return;
 const el=makeNode('div','historical-coverage');el.id='historicalCoverage';const count=getHistoricalCount();el.append(makeNode('span','historical-coverage-icon','◫'),makeNode('div','historical-coverage-copy','Documented historical gallery'),makeNode('strong','historical-coverage-number',fa(count)+' of 36 lessons'));
 if(count<36)el.append(makeNode('small','','Lessons without historical evidence have separately labeled schematic charts.'));
 const metrics=dashboard.querySelector('.metrics');metrics?.after(el);
}
addEvidenceSummary();
openView(activeView,{focus:false});
