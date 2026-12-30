import {useEffect,useRef,useState} from 'react';
const WER=38.94514767932489;
const SOURCE='https://huggingface.co/MohammadReza-Halakoo/persian-whisper-large-v3-10-percent-17-0-one-epoch/blob/3b32d4db7767a534bc315967e16a5fd6dd9d9cbb/README.md';
const SCALE='M16 22 H304',point=(value:number)=>16+288*value/100,marker=point(WER);
const ticks=[0,25,50,75,100];
export default function ResearchMetric(){
 const chart=useRef<HTMLDivElement>(null),played=useRef(false),visible=useRef(false),timer=useRef<number|null>(null);
 const [emphasis,setEmphasis]=useState(false);
 useEffect(()=>{
  if(!chart.current||typeof IntersectionObserver==='undefined')return;
  const media=matchMedia('(prefers-reduced-motion: reduce)');
  const stop=()=>{if(timer.current!==null)window.clearTimeout(timer.current);timer.current=null;setEmphasis(false)};
  const sync=()=>{if(media.matches||document.hidden||!visible.current){stop();return}if(!played.current){played.current=true;setEmphasis(true);timer.current=window.setTimeout(stop,2200)}};
  const io=new IntersectionObserver(entries=>{visible.current=entries.some(e=>e.isIntersecting&&e.intersectionRatio>=.25);sync()},{threshold:[0,.25]});
  io.observe(chart.current);media.addEventListener('change',sync);document.addEventListener('visibilitychange',sync);
  return()=>{io.disconnect();media.removeEventListener('change',sync);document.removeEventListener('visibilitychange',sync);if(timer.current!==null)window.clearTimeout(timer.current)};
 },[]);
 return <figure className="research-metric" aria-labelledby="research-metric-title" aria-describedby="research-metric-note" data-motion-emphasis={emphasis?'':undefined} data-research-component="React-TSX">
 <div className="research-metric-head"><div><div className="eyebrow"><span lang="en">PUBLIC MODEL EVIDENCE · ASR</span><span lang="fa">شواهد مدل عمومی · تشخیص گفتار</span></div><h3 id="research-metric-title"><span lang="en">Persian Whisper: word error rate</span><span lang="fa">ویسپر فارسی: نرخ خطای واژه</span></h3></div><div className="research-metric-number" dir="ltr">{WER.toFixed(2)}<span>%</span></div></div>
 <div className="research-metric-description"><span lang="en">Whisper Large v3 · Common Voice 17.0 · one epoch. Model card: Persian test[:10%] in metadata; validation in table. Evaluation split not independently established.</span><span lang="fa">Whisper Large v3 · Common Voice 17.0 · یک دوره آموزش. کارت مدل: test[:10%] فارسی در فراداده؛ validation در جدول. بخش ارزیابی مستقلاً احراز نشده.</span></div>
 <div ref={chart} className="research-metric-plot" dir="ltr" aria-hidden="true"><svg className="research-gauge" viewBox="0 0 320 56" preserveAspectRatio="xMidYMid meet"><path className="research-gauge-track" pathLength="100" d={SCALE}/><path className="research-gauge-value" pathLength="100" d={SCALE}/>{ticks.map(value=><g key={value}><path className="research-gauge-tick" d={`M${point(value)} 29 V35`}/><text x={point(value)} y="49" textAnchor="middle">{value}%</text></g>)}<circle className="research-gauge-emphasis" cx={marker} cy="22" r="8"/><circle className="research-gauge-marker" cx={marker} cy="22" r="5"/></svg></div>
 <figcaption id="research-metric-note"><span lang="en">Model-card reported WER: 38.9451% (lower is better). The scale shows 0–100% for this result; WER may exceed 100%. No matched baseline or independently reproduced evaluation is claimed. This is the separate public one-epoch experiment, not the private thesis benchmark. Visualization of one reported value, not a time series.</span><span lang="fa">نرخ خطای واژه طبق کارت مدل: ۳۸٫۹۴۵۱٪ (کمتر بهتر است). محور ۰ تا ۱۰۰٪ برای نمایش این نتیجه است؛ WER می‌تواند از ۱۰۰٪ هم بیشتر شود. خط پایه همسان یا آزمون مستقلِ بازتولیدشده ادعا نمی‌شود. این آزمایش عمومی مستقل یک‌دوره‌ای است، نه ارزیابی خصوصی پایان‌نامه. نمایش بصری یک مقدار گزارش‌شده، نه روند زمانی.</span></figcaption>
 <a className="research-metric-source" href={SOURCE} target="_blank" rel="noopener noreferrer"><span lang="en">View source model card ↗</span><span lang="fa">مشاهده کارت مدل منبع ↗</span></a>
 </figure>;
}
