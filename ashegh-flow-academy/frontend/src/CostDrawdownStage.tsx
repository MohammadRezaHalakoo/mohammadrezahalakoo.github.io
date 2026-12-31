import {useState,type CSSProperties} from 'react';
import {tr,type Lang,type Pair} from './motionManifest';

// Original, dimensionless educational inputs. No price, asset, strategy or real returns.
const gross=[2,-1,1,-1] as const;
const fee=.25;
export function summarizeExamples(values:readonly number[]){
 const path=[0];let peak=0,drawdown=0;
 for(const v of values){const next=path[path.length-1]+v;path.push(next);peak=Math.max(peak,next);drawdown=Math.max(drawdown,peak-next)}
 return {total:path.at(-1)??0,path,drawdown,range:Math.max(...values)-Math.min(...values)}
}
const stages:Pair[]=[['ناخالص','Gross'],['پس از هزینه','Net of cost'],['افت و پراکندگی','Drawdown & dispersion']];
const notes:Pair[]=[
 ['در چهار نتیجه فرضی، دو برد و دو باخت داریم. مجموع ناخالص ۱ واحد است؛ فقط شمار بردها کافی نیست.','Two positive and two negative hypothetical outcomes: gross sum is one unit. Counting wins alone is not enough.'],
 ['از هر چهار نتیجه ۰٫۲۵ واحد هزینه فرضی کم کن. مجموع ۱ واحد هزینه، مجموع خالص را به صفر می‌رساند.','Subtract a hypothetical 0.25-unit cost from each of four outcomes. Total cost is one unit; net sum becomes zero.'],
 ['مسیر تجمعی خالص با ترتیب رخدادها ساخته می‌شود؛ بیشترین فاصله از سقف پیشین ۱٫۷۵ واحد و گستره نتایج ۳ واحد است. گستره فقط یک توصیف پراکندگی است.','The cumulative net path respects event order: largest prior-peak-to-trough drawdown is 1.75 units and the outcome range is 3 units. Range is only one descriptive measure of dispersion.']
];
export function CostDrawdownStage({lang}:{lang:Lang}){
 const [step,setStep]=useState(0),t=(fa:string,en:string)=>tr([fa,en],lang);
 const values=step===0?gross:gross.map(v=>v-fee),result=summarizeExamples(values),y=(v:number)=>115-v*40;
 const x=(i:number)=>55+i*92;
 const lineX=(i:number)=>28+i*100;
 return <section className="bos-replay cost-drawdown" data-cost-stage="11:1" data-step={step} lang={lang} dir={lang==='fa'?'rtl':'ltr'} aria-label={t('هزینه و افت فرضی','Hypothetical cost and drawdown')}>
 <div className="bos-heading"><h3>{t('اثر هزینه و ترتیب نتایج','How cost and sequence change outcomes')}</h3><span>{t('مثال فرضی بدون داده بازار','Synthetic, no market data')}</span></div>
 <ol className="recall-sequence" aria-label={t('مراحل مقایسه','Comparison stages')}>{stages.map((s,i)=><li key={i} aria-current={i===step?'step':undefined}>{i+1} {tr(s,lang)}</li>)}</ol>
 <figure>
 <svg className="bos-candle-scene evidence-graphic" viewBox="0 0 460 205" role="img" aria-label={step===2?t('مسیر تجمعی و افت فرضی','Hypothetical cumulative path and drawdown'):t('چهار نتیجه فرضی مثبت و منفی','Four hypothetical positive and negative outcomes')}>
 <rect width="460" height="205" rx="12" fill="#102536"/>
 <line x1="26" x2="434" y1="115" y2="115" stroke="#d0dfeb" strokeDasharray="5 5"/>
 {step<2&&<text data-axis-origin x="25" y="107" fill="#d0dfeb" fontSize="13">0</text>}
 {step<2?values.map((v,i)=><g key={i} data-outcome={i+1} data-value={v}><rect className="cost-shape" x={x(i)} width="65" rx="5" fill={v>=0?'#7ce4c8':'#ffb0ac'} style={{y:Math.min(115,y(v))+'px',height:Math.abs(v)*40+'px'} as CSSProperties}/><text x={x(i)+32.5} y={v>=0?y(v)-9:y(v)+16} fill="#edf5fa" textAnchor="middle" fontSize="15">{v>0?'+':''}{v}</text><text x={x(i)+32.5} y="191" fill="#d0dfeb" textAnchor="middle" fontSize="14">{i+1}</text></g>):
 <g className="bos-enter" data-drawdown={result.drawdown}><path d={result.path.map((v,i)=>(i===0?'M':'L')+lineX(i)+' '+y(v)).join(' ')} fill="none" stroke="#7ce4c8" strokeWidth="3"/>{result.path.map((v,i)=><g key={i} data-cumulative={v}><circle cx={lineX(i)} cy={y(v)} r="5" fill="#ffd27e"/><text x={lineX(i)} y={y(v)-10} fill="#edf5fa" fontSize="13" textAnchor="middle">{v}</text></g>)}<line x1={lineX(1)} x2={lineX(4)} y1={y(1.75)} y2={y(1.75)} stroke="#ffd27e" strokeDasharray="4 4"/><line x1="437" x2="437" y1={y(1.75)} y2={y(0)} stroke="#ffd27e" strokeWidth="3"/><text x="420" y="163" textAnchor="end" fill="#ffd27e" fontSize="14">{t('افت','Drawdown')} 1.75</text></g>}
 </svg>
 <div className="cost-metrics"><span><small>{t('مجموع','Total')}</small><b dir="ltr" data-example-total={result.total}>{result.total}</b></span>{step===2&&<><span><small>{t('بیشترین افت','Max drawdown')}</small><b dir="ltr">{result.drawdown}</b></span><span><small>{t('گستره نتایج','Outcome range')}</small><b dir="ltr">{result.range}</b></span></>}</div>
 <figcaption role="status">{tr(notes[step],lang)}</figcaption>
 </figure>
 <div className="bos-controls"><button disabled={step===0} onClick={()=>setStep(Math.max(0,step-1))}>{t('قبلی','Previous')}</button><output dir="ltr" aria-label={t('مرحله','Step')}>{step+1} / 3</output><button disabled={step===2} onClick={()=>setStep(Math.min(2,step+1))}>{t('بعدی','Next')}</button><button onClick={()=>setStep(0)}>{t('شروع دوباره','Restart')}</button></div>
 <p className="bos-note">{t('واحدها و هزینه‌ها ساختگی‌اند؛ این نمایش نتیجه واقعی، مدل بازده یا پیشنهاد معامله نیست.','Units and costs are hypothetical. This is not an actual result, return model or trading recommendation.')}</p>
 </section>
}
