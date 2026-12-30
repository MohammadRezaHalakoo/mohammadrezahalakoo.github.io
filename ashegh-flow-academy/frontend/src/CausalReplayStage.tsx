import {useEffect,useRef,useState} from 'react';
import {validatedSeries,meta,cumulativeAverage,type Series,type StructuralEvent,type GapEvent} from './motionCore';
import {tr,type Pair,type Lang,type SeriesKey} from './motionManifest';

export const causalReplayIds=new Set(['4:1','5:1','6:1']);
export const configs={
 '4:1':{series:'sweep',frames:[4,7,8,9,12,15,16,20],title:['سایه زیر کف، بسته‌شدن بالای آن','Wick below, close back above']},
 '5:1':{series:'fvg',frames:[6,13,14,15,16,17,19,20],title:['شکاف سه‌کندلی؛ زمان شناخت','Three-bar gap: knowledge time']},
 '6:1':{series:'market',frames:[4,6,7,8,12,18,24,36],title:['مقایسه میانگین مظنه از دو مبدأ','Two origins for quote-weighted average']}
} as const satisfies Record<string,{series:SeriesKey;frames:readonly number[];title:Pair}>;
type Id=keyof typeof configs;
const t=(l:Lang,f:string,e:string)=>tr([f,e],l);
const fmt=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:4});
function isSweep(e:Series['event']):e is StructuralEvent{return !!e&&'pivotIndex' in e&&e.direction==='low'}
function isGap(e:Series['event']):e is GapEvent{return !!e&&'firstIndex' in e}
export function observable(id:Id,s:Series,n:number){
 const rows=s.bars.slice(0,n),e=s.event;
 const sweep=id==='4:1'&&isSweep(e)?e:undefined,gap=id==='5:1'&&isGap(e)?e:undefined;
 const known=!!(sweep&&n>sweep.knownIndex||gap&&n>gap.knownIndex);
 const observed=!!(sweep&&n>sweep.breakIndex);
 const later=gap&&known?rows.slice(gap.knownIndex+1):[];
 const inside=gap&&known?later.filter(b=>b[3]<gap.high&&b[2]>gap.low).length:0;
 const below=gap&&known?later.filter(b=>b[3]<=gap.low).length:0;
 // The anchor is declared before playback. No weights or values are exposed before the seventh close.
 const regular=id==='6:1'?cumulativeAverage(rows):[],anchored=id==='6:1'?cumulativeAverage(rows,6):[];
 const count=id==='6:1'?rows.slice(6).reduce((a,b)=>a+b[5],0):0;
 return {rows,known,observed,sweep,gap,inside,below,regular,anchored,count};
}
function ReplayGraphic({id,s,n,lang,playing,stat}:{id:Id;s:Series;n:number;lang:Lang;playing:boolean;stat:boolean}){
 const o=observable(id,s,n),rows=o.rows,cap=id==='6:1'?36:20;
 const values=rows.flatMap(b=>[b[3],b[2]]),span=Math.max(0.1,Math.max(...values)-Math.min(...values));
 const lo=Math.min(...values)-span*.1,hi=Math.max(...values)+span*.1;
 const left=18,right=413,top=30,bottom=210,dx=(right-left)/cap,x=(i:number)=>left+(i+.5)*dx,y=(v:number)=>bottom-(v-lo)/(hi-lo)*(bottom-top);
 const textx=lang==='fa'?465:18,dir=lang==='fa'?'rtl':'ltr';
 const latest=rows.at(-1)!;
 const series=(a:ReturnType<typeof cumulativeAverage>)=>a.map(v=>x(v.i)+','+y(v.value)).join(' ');
 return <svg className="bos-candle-scene evidence-graphic causal-chart" viewBox="0 0 490 260" role="img" aria-label={tr(configs[id].title,lang)} data-closed={n} data-known={o.known} data-observed={o.observed} data-playing={playing} data-static={stat}>
  <rect width="490" height="260" rx="12" fill="#102536"/>
  <text x={textx} y="18" direction={dir} fill="#d0dfeb">{t(lang,`${n} کندل بستهٔ تاریخی · UTC`,`${n} historical closed bars · UTC`)}</text>
  {[0,1,2,3].map(i=>{const v=lo+(hi-lo)*i/3;return <g key={i}><line x1={left} x2={right} y1={y(v)} y2={y(v)} stroke="#2b4658"/><text x={right+6} y={y(v)+4} fill="#d0dfeb">{v.toFixed(2)}</text></g>})}
  {rows.map((b,i)=>{const [ts,op,h,l,c]=b,up=c>=op,color=up?'#7ce4c8':'#ffb0ac';return <g key={ts} data-closed-bar={i} data-time={ts} data-high={h} data-low={l} data-close={c} className={i===n-1?'bos-enter':''}><line x1={x(i)} x2={x(i)} y1={y(h)} y2={y(l)} stroke={color} strokeWidth="1.8"/><rect x={x(i)-Math.min(dx*.32,5)} y={Math.min(y(op),y(c))} width={Math.min(dx*.64,10)} height={Math.max(1.7,Math.abs(y(op)-y(c)))} rx="1" fill={color}/></g>})}
  {o.sweep&&o.known&&<g data-causal-mark="sweep-level" data-level={o.sweep.level}><line x1={x(o.sweep.pivotIndex)} x2={right} y1={y(o.sweep.level)} y2={y(o.sweep.level)} stroke="#ffd27e" strokeWidth="2" strokeDasharray="4 4"/><circle cx={x(o.sweep.pivotIndex)} cy={y(o.sweep.level)} r="5" stroke="#ffd27e" fill="#102536" strokeWidth="2"/></g>}
  {o.sweep&&o.observed&&<g data-causal-mark="sweep-return" data-wick={rows[o.sweep.breakIndex][3]} data-close={rows[o.sweep.breakIndex][4]}><circle cx={x(o.sweep.breakIndex)} cy={y(rows[o.sweep.breakIndex][3])} r="5" fill="#102536" stroke="#ffb0ac" strokeWidth="2"/><circle cx={x(o.sweep.breakIndex)} cy={y(rows[o.sweep.breakIndex][4])} r="5" fill="#102536" stroke="#7ce4c8" strokeWidth="2"/></g>}
  {o.gap&&o.known&&<g data-causal-mark="geometric-gap" data-low={o.gap.low} data-high={o.gap.high}><rect x={x(o.gap.firstIndex)-dx*.35} y={y(o.gap.high)} width={Math.max(dx*3,x(n-1)-x(o.gap.firstIndex)+dx*.7)} height={Math.max(1,y(o.gap.low)-y(o.gap.high))} fill="#80c2fc" fillOpacity=".18" stroke="#b6d7fd" strokeDasharray="4 3"/><circle cx={x(o.gap.firstIndex)} cy={y(o.gap.low)} r="4" fill="#102536" stroke="#b6d7fd" strokeWidth="2"/><circle cx={x(o.gap.knownIndex)} cy={y(o.gap.high)} r="4" fill="#102536" stroke="#b6d7fd" strokeWidth="2"/></g>}
  {id==='6:1'&&<><polyline data-causal-mark="all-quote-average" points={series(o.regular)} fill="none" stroke="#ffd27e" strokeWidth="2"/>{o.anchored.length>0&&<g data-causal-mark="anchored-quote-average" data-count={o.count} data-last={o.anchored.at(-1)!.value}><circle cx={x(6)} cy={y(o.anchored[0].value)} r="5" stroke="#b6d7fd" fill="#102536" strokeWidth="2"/><polyline points={series(o.anchored)} fill="none" stroke="#b6d7fd" strokeWidth="2" strokeDasharray="4 3"/></g>}</>}
  <text x={left} y="230" fill="#d0dfeb" fontSize="12">{rows[0][0].slice(11,16)} → {latest[0].slice(11,16)} UTC</text>
  <text x={textx} y="249" direction={dir} fill="#ffd27e">{id==='6:1'?t(lang,'زرد: همهٔ مظنه‌ها · آبی: از کندل ۷','Amber: all quotes · blue: from bar 7'):o.known?t(lang,'مرز فقط بعد از تأیید رسم شد','Boundary revealed only after confirmation'):t(lang,'مرز هنوز مشخص نیست','Boundary is not yet known')}</text>
 </svg>;
}
function describe(id:Id,o:ReturnType<typeof observable>,n:number,l:Lang){
 if(id==='4:1'){
  if(!o.known)return t(l,'کف احتمالی هنوز شاهد کامل دو کندل سمت راست را ندارد.','The candidate low lacks both right-hand closed bars.');
  if(!o.observed)return t(l,`کف ${fmt(o.sweep!.level)} فقط پس از دو کندل سمت راست مشخص است.`,`Low ${fmt(o.sweep!.level)} is known only after two right-hand bars.`);
  const b=o.rows[o.sweep!.breakIndex];return t(l,`سایه ${fmt(b[3])} زیر کف و Close ${fmt(b[4])} بالای آن است؛ سفارش توقف اثبات نشده.`,`Wick ${fmt(b[3])} below the low, close ${fmt(b[4])} above it; stop orders not established.`);
 }
 if(id==='5:1'){
  if(!o.known)return t(l,'High اول و Low سوم فقط پس از بسته‌شدن سوم قابل مقایسه‌اند.','First high and third low can be compared only after the third closes.');
  const g=o.gap!;return t(l,`شکاف هندسی ${fmt(g.low)} تا ${fmt(g.high)}؛ ${o.inside} کندل بعدی با همپوشانی، ${o.below} کندل با Low ≤ مرز پایین.`,`Geometric gap ${fmt(g.low)}–${fmt(g.high)}; ${o.inside} later bars overlap, ${o.below} have Low ≤ lower bound.`);
 }
 if(n<7)return t(l,'لنگر از قبل کندل هفتم است؛ تا بسته‌شدن آن خط آبی نداریم.','Bar 7 was preselected; no blue line until that bar closes.');
 return t(l,`از کندل ۷ تا اکنون ${fmt(o.count)} مظنه؛ میانگین لنگردار ${fmt(o.anchored.at(-1)!.value)} در برابر ${fmt(o.regular.at(-1)!.value)}.`,`${fmt(o.count)} quotes since bar 7; anchored mean ${fmt(o.anchored.at(-1)!.value)} vs ${fmt(o.regular.at(-1)!.value)}.`);
}
export function CausalReplayStage({id,lang}:{id:string;lang:Lang}){
 const key=id as Id,c=configs[key],s=validatedSeries(c.series);
 const [step,setStep]=useState(0),[playing,setPlaying]=useState(false),[reduced,setReduced]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches),ref=useRef<HTMLElement>(null);
 useEffect(()=>{const q=matchMedia('(prefers-reduced-motion: reduce)'),sync=()=>{setReduced(q.matches);if(q.matches)setPlaying(false)};q.addEventListener('change',sync);const obs=new IntersectionObserver(x=>{if(x.some(v=>!v.isIntersecting))setPlaying(false)});if(ref.current)obs.observe(ref.current);const hidden=()=>{if(document.hidden)setPlaying(false)};document.addEventListener('visibilitychange',hidden);return()=>{q.removeEventListener('change',sync);obs.disconnect();document.removeEventListener('visibilitychange',hidden)}},[]);
 useEffect(()=>{if(!playing||reduced)return;const tick=window.setTimeout(()=>{if(step===7)setPlaying(false);else setStep(step+1)},1900);return()=>clearTimeout(tick)},[step,playing,reduced]);
 if(!s||(key==='4:1'&&!isSweep(s.event))||(key==='5:1'&&!isGap(s.event)))return <p role="status">{t(lang,'دادهٔ تأییدشده در دسترس نیست.','Qualified data unavailable.')}</p>;
 const n=c.frames[step],o=observable(key,s,n),title=tr(c.title,lang);
 return <section ref={ref} className="bos-replay compact-evidence causal-replay" data-causal-stage={key} dir={lang==='fa'?'rtl':'ltr'} lang={lang} aria-label={title}>
  <div className="bos-heading"><h3>{title}</h3><span>{t(lang,'تاریخی · کندل بسته','Historical · closed bars')}</span></div>
  <figure><ReplayGraphic id={key} s={s} n={n} lang={lang} playing={playing} stat={!playing||reduced}/><figcaption aria-live={playing?'off':'polite'}>{describe(key,o,n,lang)}</figcaption></figure>
  <div className="bos-controls"><button type="button" className="primary" data-causal-control="play" disabled={reduced} aria-pressed={playing} onClick={()=>{if(!playing&&step===7)setStep(0);setPlaying(!playing)}}>{playing?t(lang,'مکث','Pause'):t(lang,'پخش','Play')}</button><button type="button" data-causal-control="prev" disabled={step===0} onClick={()=>{setPlaying(false);setStep(step-1)}}>{t(lang,'قبلی','Previous')}</button><output dir="ltr" aria-label={t(lang,'مرحله','Step')}>{step+1} / 8</output><button type="button" data-causal-control="next" disabled={step===7} onClick={()=>{setPlaying(false);setStep(step+1)}}>{t(lang,'بعدی','Next')}</button><button type="button" data-causal-control="reset" onClick={()=>{setStep(0);setPlaying(false)}}>{t(lang,'شروع دوباره','Restart')}</button></div>
  <p className="bos-note">{key==='6:1'?t(lang,'HLC3 × تعداد مظنه؛ نه VWAP حجم واقعی، نه سیگنال یا پیش‌بینی.','HLC3 × quote count; not real-volume VWAP, a signal or forecast.'):t(lang,'فقط مشاهدهٔ هندسی تاریخی؛ نه نقدینگی اثبات‌شده، سیگنال یا پیش‌بینی.','Historical geometry only; no established liquidity, signals or predictions.')}</p>
  <details className="bos-source"><summary>{t(lang,'منبع و محدودیت‌ها','Source and limitations')}</summary><p dir="ltr">{meta.instrument} · {meta.timeframe} · {meta.timestampSemantics}; series <code>{c.series}</code> ({n} of 36 closed bars)</p><p>{meta.license} · {meta.volumeKind}</p><p dir="ltr">SHA-256 <code>{meta.sourceSha256}</code></p><p dir="ltr">Derived CSV SHA-256 <code>{meta.derivedCsvSha256}</code></p>{o.sweep&&o.known&&<p dir="ltr">Pivot {s.bars[o.sweep.pivotIndex][0]} · confirmed {s.bars[o.sweep.knownIndex][0]}</p>}{o.gap&&o.known&&<p dir="ltr">First {s.bars[o.gap.firstIndex][0]} · known after {s.bars[o.gap.knownIndex][0]}</p>}{key==='6:1'&&n>=7&&<p dir="ltr">Anchor 7: {s.bars[6][0]} · Σ(HLC3 × quote count) / Σ(quote count)</p>}<a href={meta.sourceUrl} target="_blank" rel="noopener noreferrer">{t(lang,'منبع اصلی','Original source')} ↗</a></details>
 </section>;
}
