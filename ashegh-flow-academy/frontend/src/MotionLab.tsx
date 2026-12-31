import {CostDrawdownStage} from './CostDrawdownStage';
import {WalkForwardStage} from './WalkForwardStage';
import {RecallReplayStage} from './RecallReplayStage';
import {CausalReplayStage,causalReplayIds} from './CausalReplayStage';
import {CompactEvidenceStage,compactEvidenceIds} from './CompactEvidenceStage';
import {BosReplayStage,detailedReplayLabel} from './BosReplayStage';
import {useEffect,useState,useMemo,type CSSProperties} from 'react';
import {motionManifest,tr,type Lang,type MotionLesson,type Pair} from './motionManifest';
import {validatedSeries,visibleBars,knowledge,cumulativeAverage,profile,openingRange,meta,type Series,type Bar} from './motionCore';
const labels={
 title:['استودیوی مفاهیم متحرک','Motion study studio'],
 historical:['بازپخش تاریخی · کندل بسته','Historical replay · closed candles'],
 concept:['تصویر مفهومی مرحله‌ای · بدون داده بازار','Conceptual stages · no market data'],
 play:['پخش','Play'],pause:['مکث','Pause'],back:['قبلی','Previous'],next:['بعدی','Next'],reset:['بازنشانی','Reset'],
 progress:['مرحله','Step'],of:['از','of'],shown:['کندل آشکار','Revealed candles'],source:['منشأ داده و مجوز','Data source and license'],
 unknown:['داده معتبر در دسترس نیست؛ نمودار جایگزین ساخته نمی‌شود. از مسیر تمرین Replay برای ورود CSV استفاده کن.','Qualified data unavailable; no substitute chart is generated. Use the existing Practice Replay CSV import.'],
 reduced:['کاهش حرکت فعال است؛ فقط مرحله‌ای پیش برو.','Reduced motion is active; use manual steps only.'],
 safe:['فقط آموزش؛ بدون معامله واقعی، سیگنال یا پیش‌بینی.','Educational only; no orders, signals or predictions.'],
 pending:['پیش از تأیید: این سطح هنوز شناخته نشده است.','Before confirmation: this level is not yet known.'],
 known:['سطح پس از دو کندل راست شناخته شد؛ ادامه را آشکار کن.','The level is known after two right-hand bars; reveal the next bars.'],
 broken:['Close بالاتر از سقف شناخته‌شده ثبت شد. نام BOS به تعریف و زمینه بستگی دارد.','A close above the known high is observed. BOS classification depends on definition and context.'],
 swept:['سایه زیر کف شناخته‌شده و Close بالای آن مشاهده شد؛ سفارش توقف اثبات نشده.','Wick below known low and close back above observed; stop orders not established.'],
 beforeGap:['تا کندل سوم بسته نشود، شکاف هندسی مشخص نیست.','The geometric gap is unknown until the third candle closes.'],
 afterGap:['فاصله High اول تا Low سوم در کندل بسته مشاهده شد؛ پرشدن تضمین نیست.','Gap from first High to third Low observed after close; fill is not guaranteed.'],
 sessionWait:['قبل از بسته‌شدن ۱۵ کندل، محدوده ثابت نیست.','Opening range is not fixed until 15 bars close.'],
 sessionKnown:['محدوده ۱۵ دقیقه‌ای بسته شد؛ فقط مشاهده عبورهای بعدی.','The 15-minute window is closed; observe later crossings only.'],
 series:['نمودار کندل‌های بسته آشکار به ترتیب UTC','Chart of revealed closed candles in UTC order'],
 level:['سطح شناخته‌شده','Known level'],closeBreak:['عبور Close','Close crossing'],wickReturn:['عبور سایه / بازگشت','Wick cross / return'],
 gap:['شکاف هندسی','Geometric gap'],orHigh:['سقف محدوده','Range high'],orLow:['کف محدوده','Range low'],
 weighted:['میانگین وزنی مظنه','Quote-weighted average'],anchor:['میانگین لنگرشده · کندل ۷','Anchored average · bar 7'],
 actual:['مقادیر آخرین کندل بسته','Latest closed candle values'],quoteCount:['تعداد مظنه','Quote count'],spread:['فاصله Bid/Ask','Bid/Ask spread'],
 profile:['پروفایل فعالیت مظنه · نه حجم معاملات','Quote activity profile · not traded volume'],binWidth:['عرض bin قیمت','Price bin width'],poc:['POC مظنه','Quote POC'],va:['محدوده ۷۰٪','70% value area'],total:['کل مظنه‌های آشکار','Total revealed quotes'],hz:['تعداد بیشتر/کمتر مظنه','Higher/lower quote activity'],
 conceptualStep:['مرحله آموزشی','Learning stage'],finished:['پایان مطالعه مرحله‌ای','End of stepwise study']
} as const satisfies Record<string,Pair>;
const t=(key:keyof typeof labels,l:Lang)=>tr(labels[key],l);
const fmt=(n:number)=>n.toLocaleString('en-US',{maximumFractionDigits:4});
function Candles({s,step,kind,lang}:{s:Series;step:number;kind:MotionLesson['kind'];lang:Lang}){
 const rows=visibleBars(s,step),event=s.event,k=knowledge(s,step),range=kind==='session'?openingRange(rows):null;
 const avg=kind==='vwap'?cumulativeAverage(rows):[],anchored=kind==='vwap'?cumulativeAverage(rows,6):[];
 const levels=[...rows.map(b=>b[3]),...rows.map(b=>b[2]),...avg.map(b=>b.value),...anchored.map(b=>b.value)];
 if(k.known&&event&&'level'in event)levels.push(event.level);if(k.known&&event&&'low'in event)levels.push(event.low,event.high);if(range)levels.push(range.high,range.low);
 let lo=Math.min(...levels),hi=Math.max(...levels);const span=Math.max(.15,hi-lo);lo-=span*.13;hi+=span*.13;
 const left=34,right=570,top=28,bottom=260,dx=(right-left)/36,x=(i:number)=>left+(i+.5)*dx,y=(n:number)=>bottom-(n-lo)/(hi-lo)*(bottom-top);
 const line=(n:number,key:keyof typeof labels,color:string)=> <g key={key} data-motion-mark={key}><line x1={left} x2={right} y1={y(n)} y2={y(n)} stroke={color} strokeWidth="1.7" strokeDasharray="5 4"/><text x={right-3} y={Math.max(12,y(n)-5)} textAnchor="end" fill={color}>{t(key,lang)} · {fmt(n)}</text></g>;
 const mark=event&&'breakIndex' in event&&k.observed&&['structure','sweep'].includes(kind)?event.breakIndex:null;
 return <svg className="motion-chart" viewBox="0 0 650 285" role="img" aria-label={t('series',lang)} data-visible-bars={rows.length}>
  <rect x="0" y="0" width="650" height="285" rx="13" fill="#102536"/>
  {Array.from({length:5},(_,i)=>{const n=lo+(hi-lo)*i/4;return <g key={i}><line x1={left} x2={right} y1={y(n)} y2={y(n)} stroke="#2b4658"/><text x={right+6} y={y(n)+4} fill="#d0dfeb">{fmt(n)}</text></g>})}
  {rows.map((b,i)=>{const [ts,o,h,l,c]=b,up=c>=o;return <g key={ts} className={i===rows.length-1?'motion-enter':''} data-candle-index={i} data-candle-time={ts}>
    <line x1={x(i)} x2={x(i)} y1={y(h)} y2={y(l)} stroke={up?'#7ce4c8':'#ffb0ac'} strokeWidth="1.6"/>
    <rect x={x(i)-4.5} y={Math.min(y(o),y(c))} width="9" height={Math.max(1.7,Math.abs(y(o)-y(c)))} rx="1" fill={up?'#7ce4c8':'#ffb0ac'}/>
    {i===mark&&<circle cx={x(i)} cy={y(c)} r="9" fill="none" stroke="#ffd27e" strokeWidth="2" data-motion-mark="observed"/>}
  </g>})}
  {k.known&&event&&'level'in event&&['structure','sweep'].includes(kind)&&<>{line(event.level,'level','#ffd27e')}<circle data-motion-mark="pivot" cx={x(event.pivotIndex)} cy={y(event.level)} r="7" stroke="#ffd27e" fill="none" strokeWidth="2"/></>}
  {k.known&&event&&'low'in event&&kind==='fvg'&&<g data-motion-mark="gap"><rect x={x(event.firstIndex)-4.5} y={y(event.high)} width={Math.max(dx*3,x(rows.length-1)-x(event.firstIndex)+5)} height={Math.max(2,y(event.low)-y(event.high))} fill="#80c2fc" fillOpacity=".25" stroke="#8acbff" strokeDasharray="4 3"/><text x={x(event.firstIndex)+3} y={Math.max(12,y(event.high)-5)} fill="#c6e8ff">{t('gap',lang)}</text></g>}
  {range&&<>{line(range.high,'orHigh','#ffd27e')}{line(range.low,'orLow','#b6d7fd')}</>}
  {avg.length>1&&<polyline data-motion-mark="weighted" points={avg.map(p=>x(p.i)+','+y(p.value)).join(' ')} fill="none" stroke="#ffd27e" strokeWidth="2.2"/>}
  {anchored.length>0&&<circle data-motion-mark="anchor" cx={x(6)} cy={y(anchored[0].value)} r="5" stroke="#b8d7f8" fill="#102536" strokeWidth="2"/>}
  {anchored.length>1&&<polyline data-motion-mark="anchored" points={anchored.map(p=>x(p.i)+','+y(p.value)).join(' ')} fill="none" stroke="#b8d7f8" strokeWidth="2.2" strokeDasharray="4 3"/>}
  <text x={left} y="278" fill="#d0dfeb">M1 · UTC CLOSE</text><text x={right} y="278" textAnchor="end" fill="#d0dfeb">{rows.length} / {s.bars.length}</text>
 </svg>
}
function EventEvidence({s,step,kind,lang}:{s:Series;step:number;kind:MotionLesson['kind'];lang:Lang}){
 const e=s.event,k=knowledge(s,step);if(!e||!k.known)return null;
 if('level' in e&&['structure','sweep'].includes(kind))return <div className="motion-event-card" data-event-known="true"><div><small>{tr(['سطح تاریخی پس از تأیید','Historical level confirmed'],lang)}</small><b dir="ltr">{fmt(e.level)}</b><time dir="ltr">{s.bars[e.knownIndex][0]}</time></div>{k.observed&&<div data-event-observed="true"><small>{tr(['Close رخداد مشاهده‌شده','Observed event close'],lang)}</small><b dir="ltr">{fmt(s.bars[e.breakIndex][4])}</b><time dir="ltr">{s.bars[e.breakIndex][0]}</time></div>}</div>;
 if('low' in e&&kind==='fvg')return <div className="motion-event-card"><div><small>{tr(['محدوده شکاف هندسی','Geometric gap bounds'],lang)}</small><b dir="ltr">{fmt(e.low)} – {fmt(e.high)}</b><time dir="ltr">{s.bars[e.knownIndex][0]}</time></div></div>;
 return null;
}
function ProfilePanel({s,step,lang}:{s:Series;step:number;lang:Lang}){
 const [width,setWidth]=useState<.5|1>(.5);const p=profile(s,step,width);if(!p)return <p>{t('unknown',lang)}</p>;
 const localPeak=p.rows.filter((r,i)=>i>0&&i<p.rows.length-1&&r.key!==p.poc.key&&r.count>p.rows[i-1].count&&r.count>p.rows[i+1].count).sort((a,b)=>b.count-a.count)[0];
 const localValley=p.rows.filter((r,i)=>i>0&&i<p.rows.length-1&&r.count>0&&r.count<p.rows[i-1].count&&r.count<p.rows[i+1].count).sort((a,b)=>a.count-b.count)[0];
 const max=Math.max(...p.rows.map(r=>r.count)),dy=205/p.rows.length,y=(i:number)=>22+(p.rows.length-1-i)*dy,barW=(v:number)=>Math.max(0,235*v/max);
 return <section className="motion-extra" aria-label={t('profile',lang)}><h4>{t('profile',lang)}</h4><label>{t('binWidth',lang)} <select value={width} onChange={e=>setWidth(Number(e.currentTarget.value)===1?1:.5)}><option value=".5">$0.50</option><option value="1">$1.00</option></select></label>
 <svg className="motion-profile" viewBox="0 0 350 250" role="img" aria-label={t('profile',lang)}><rect width="350" height="250" rx="10" fill="#102536"/>
 {p.rows.map((r,i)=><rect key={r.key} x={75} y={y(i)} width={barW(r.count)} height={Math.max(1,dy-.8)} fill={r.key===p.poc.key?'#ffd27e':r.price>=p.low&&r.price<p.high?'#7ce4c8':'#8ca9c3'} data-profile-bin={r.key} data-profile-count={r.count}/>)}
 <text x="8" y="12" fill="#d0dfeb">{fmt(p.rows.at(-1)!.price)}</text><text x="8" y="242" fill="#d0dfeb">{fmt(p.rows[0].price)}</text>
 </svg><div className="motion-metrics"><span><small>{t('poc',lang)}</small><b dir="ltr">{fmt(p.poc.price)}</b></span><span><small>{t('va',lang)}</small><b dir="ltr">{fmt(p.low)} – {fmt(p.high)}</b></span><span><small>{t('total',lang)}</small><b dir="ltr">{fmt(p.total)}</b></span><span><small>{tr(['HVN-like · قله محلی مظنه','HVN-like · quote local peak'],lang)}</small><b dir="ltr">{localPeak?fmt(localPeak.price):'UNKNOWN'}</b></span><span><small>{tr(['LVN-like · دره محلی مظنه','LVN-like · quote local valley'],lang)}</small><b dir="ltr">{localValley?fmt(localValley.price):'UNKNOWN'}</b></span></div><p className="motion-note">{tr(['گره‌ها فقط بیشینه/کمینه محلی مثبت نسبت به دو bin مجاورند؛ POI ناحیه مطالعه انتخابی پژوهشگر است، نه سیگنال.','Nodes are positive local peaks/valleys relative to two adjacent bins only; POI is a researcher-selected study region, not a signal.'],lang)}</p></section>
}
function Latest({b,lang,quotes}:{b:Bar;lang:Lang;quotes:boolean}){return <div className="motion-latest"><span>{t('actual',lang)} <time dateTime={b[0]} dir="ltr">{b[0]}</time></span><div className="motion-metrics">{(['O','H','L','C'] as const).map((k,i)=><span key={k}><small>{k}</small><b dir="ltr">{fmt(b[i+1] as number)}</b></span>)}{quotes&&<><span><small>{t('quoteCount',lang)}</small><b dir="ltr">{fmt(b[5])}</b></span><span><small>{t('spread',lang)}</small><b dir="ltr">{fmt(b[6])}</b></span></>}</div></div>}
function narrative(lesson:MotionLesson,s:Series|null,step:number,lang:Lang){
 if(!s)return tr(lesson.frames[Math.min(step-1,lesson.frames.length-1)],lang);
 const k=knowledge(s,step);
 if(lesson.kind==='structure')return t(!k.known?'pending':!k.observed?'known':'broken',lang);
 if(lesson.kind==='sweep')return t(!k.known?'pending':!k.observed?'known':'swept',lang);
 if(lesson.kind==='fvg')return t(k.known?'afterGap':'beforeGap',lang);
 if(lesson.kind==='session')return t(step<15?'sessionWait':'sessionKnown',lang);
 return tr(lesson.frames[Math.min(2,Math.floor((step-1)/12))],lang);
}
function LegacyMotionLab({chapter,sub,lang}:{chapter:number;sub:number;lang:Lang}){
 const lesson=motionManifest[chapter+':'+sub];const s=useMemo(()=>lesson?.series?validatedSeries(lesson.series):null,[lesson]);const fail=!!lesson?.series&&!s;
 const max=s?s.bars.length:lesson?.frames.length||1;
 const [step,setStep]=useState(1),[playing,setPlaying]=useState(false),[reduced,setReduced]=useState(()=>window.matchMedia('(prefers-reduced-motion: reduce)').matches);
 useEffect(()=>{const q=window.matchMedia('(prefers-reduced-motion: reduce)'),change=()=>{setReduced(q.matches);if(q.matches)setPlaying(false)};q.addEventListener('change',change);return()=>q.removeEventListener('change',change)},[]);
 useEffect(()=>{const stop=()=>{if(document.hidden)setPlaying(false)};document.addEventListener('visibilitychange',stop);return()=>document.removeEventListener('visibilitychange',stop)},[]);
 useEffect(()=>{if(!playing||reduced||step>=max)return;const id=window.setTimeout(()=>setStep(n=>Math.min(max,n+1)),s?650:1500);return()=>window.clearTimeout(id)},[playing,reduced,step,max,s]);
 useEffect(()=>{if(step>=max)setPlaying(false)},[step,max]);
 if(!lesson||fail)return <p className="motion-error" role="status">{t('unknown',lang)}</p>;
 const change=(n:number)=>{setPlaying(false);setStep(Math.max(1,Math.min(max,n)))};
 const start=()=>{if(reduced)return;if(step>=max)setStep(1);setPlaying(true)};
 const current=s?visibleBars(s,step).at(-1):null;
 return <section className="motion-lab" data-motion-chapter={chapter} data-motion-sub={sub} data-motion-kind={lesson.kind} dir={lang==='fa'?'rtl':'ltr'} aria-label={t('title',lang)}>
  <div className="motion-heading"><div><p className="eyebrow">{t('title',lang)}</p><h3>{tr(lesson.title,lang)}</h3></div><span className="motion-badge">{t(s?'historical':'concept',lang)}</span></div>
  <div className="motion-progress"><progress value={step} max={max} aria-label={t('progress',lang)}/><b dir="ltr">{step} / {max}</b></div>
  {s?<><Candles s={s} step={step} kind={lesson.kind} lang={lang}/><EventEvidence s={s} step={step} kind={lesson.kind} lang={lang}/>{current&&<Latest b={current} quotes={lesson.kind==='quotes'||lesson.kind==='vwap'} lang={lang}/>}
  {lesson.kind==='profile'&&<ProfilePanel s={s} step={step} lang={lang}/>}
  {lesson.kind==='vwap'&&<div className="motion-legend"><span>● {t('weighted',lang)}: HLC3 × quote count</span><span>◌ {t('anchor',lang)}</span></div>}</>:<ol className="motion-stages">{lesson.frames.map((f,i)=><li key={i} className={i+1===step?'active motion-enter':i+1<step?'done':'pending'} aria-current={i+1===step?'step':undefined}><span>{i+1}</span><div><small>{t('conceptualStep',lang)} {i+1}</small>{i<step?<p>{tr(f,lang)}</p>:<p aria-hidden="true">···</p>}</div></li>)}</ol>}
  <div className="motion-controls" aria-label={t('progress',lang)}><button type="button" className="primary" data-motion-control="play" disabled={playing||reduced} onClick={start}>{t('play',lang)}</button><button type="button" data-motion-control="pause" disabled={!playing} onClick={()=>setPlaying(false)}>{t('pause',lang)}</button><button type="button" data-motion-control="back" disabled={step===1} onClick={()=>change(step-1)}>{t('back',lang)}</button><button type="button" data-motion-control="next" disabled={step===max} onClick={()=>change(step+1)}>{t('next',lang)}</button><button type="button" data-motion-control="reset" onClick={()=>change(1)}>{t('reset',lang)}</button></div>
  <label className="motion-slider">{t('progress',lang)} <input type="range" min="1" max={max} value={step} onChange={e=>change(Number(e.currentTarget.value))} aria-label={t('progress',lang)} dir="ltr"/></label>
  {reduced&&<p className="motion-note">{t('reduced',lang)}</p>}
  <div className="motion-explain" role="status" aria-live={playing?'off':'polite'}>{narrative(lesson,s,step,lang)}</div>
  <p className="motion-note">{lesson.limit&&tr(lesson.limit,lang)} {t('safe',lang)}</p>
  {s&&<details className="motion-provenance"><summary>{t('source',lang)}</summary><p dir="ltr">{meta.instrument} · {meta.timeframe} · {meta.timestampSemantics} · {s.start} – {s.end}</p><p>{meta.license}</p><p>{meta.volumeKind}; {meta.spreadKind}</p><p>SHA-256 <code>{meta.sourceSha256}</code></p><a href={meta.sourceUrl} target="_blank" rel="noopener noreferrer">{t('source',lang)}</a></details>}
 </section>
}

// The only vNext preview: keep the complete previously released detailed player as optional evidence.
export function MotionLab(props:{chapter:number;sub:number;lang:Lang}){if(props.chapter===11&&props.sub===1)return <><CostDrawdownStage lang={props.lang}/><details className="bos-original"><summary>{detailedReplayLabel(props.lang)}</summary><LegacyMotionLab {...props}/></details></>;if(props.chapter===11&&props.sub===2)return <><WalkForwardStage lang={props.lang}/><details className="bos-original"><summary>{detailedReplayLabel(props.lang)}</summary><LegacyMotionLab {...props}/></details></>;if(props.chapter===12&&props.sub===2)return <><RecallReplayStage lang={props.lang}/><details className="bos-original"><summary>{detailedReplayLabel(props.lang)}</summary><LegacyMotionLab {...props}/></details></>;if(props.chapter===3&&props.sub===2)return <><BosReplayStage lang={props.lang}/><details className="bos-original"><summary>{detailedReplayLabel(props.lang)}</summary><LegacyMotionLab {...props}/></details></>;if(causalReplayIds.has(`${props.chapter}:${props.sub}`))return <><CausalReplayStage id={`${props.chapter}:${props.sub}`} lang={props.lang}/><details className="bos-original"><summary>{detailedReplayLabel(props.lang)}</summary><LegacyMotionLab {...props}/></details></>;if(compactEvidenceIds.has(`${props.chapter}:${props.sub}`))return <><CompactEvidenceStage id={`${props.chapter}:${props.sub}`} lang={props.lang}/><details className="bos-original"><summary>{detailedReplayLabel(props.lang)}</summary><LegacyMotionLab {...props}/></details></>;return <LegacyMotionLab {...props}/>;}
