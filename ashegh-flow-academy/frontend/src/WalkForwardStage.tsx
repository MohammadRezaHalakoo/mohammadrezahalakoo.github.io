import {useState} from 'react';
import {tr,type Pair,type Lang} from './motionManifest';
// Original educational time blocks, not market observations or performance.
const stages:Pair[]=[['توسعه','Development'],['قفل قواعد','Freeze rules'],['آزمون دیده‌نشده','Unseen test']];
const notes:Pair[]=[
 ['نمونه‌های ۱ تا ۴ تنها برای توسعه فرضیه‌اند؛ آزمون آینده بسته است.','Samples 1–4 are development only; future test is sealed.'],
 ['نمونه‌های ۵ و ۶ برای اعتبارسنجی جداگانه‌اند. قواعد را پیش از آزمون نهایی قفل کن؛ از آینده برای تیون استفاده نکن.','Samples 5–6 are separate validation. Freeze rules before final testing; never tune using future data.'],
 ['اکنون نمونه‌های ۷ و ۸ آشکار می‌شوند. فقط بعد از اجرای آزمون، نتیجه معتبر گزارش می‌شود؛ این مثال هیچ نتیجه معاملاتی ندارد.','Samples 7–8 are now revealed. Only after running the test may an actual result be reported; this example contains no trading results.']
];
export function WalkForwardStage({lang}:{lang:Lang}){
 const [step,setStep]=useState(0),t=(fa:string,en:string)=>tr([fa,en],lang);
 function seek(n:number){setStep(Math.max(0,Math.min(2,n)))}
 const names:Pair[]=[['توسعه','Development'],['اعتبارسنجی','Validation'],['آزمون نهایی','Final test']];
 return <section className="bos-replay recall-replay" data-walk-forward-stage="11:2" lang={lang} dir={lang==='fa'?'rtl':'ltr'} aria-label={t('تقسیم زمانی داده','Chronological data partition')}>
  <div className="bos-heading"><h3>{t('توسعه، قفل، آزمون','Develop, freeze, test')}</h3><span>{t('مثال تألیفی بدون داده بازار','Original example, no market data')}</span></div>
  <ol className="recall-sequence" aria-label={t('مراحل پژوهش','Research stages')}>{stages.map((v,i)=><li key={i} aria-current={step===i?'step':undefined}>{i+1} {tr(v,lang)}</li>)}</ol>
  <figure><svg className="bos-candle-scene evidence-graphic" data-static="false" viewBox="0 0 490 170" role="img" aria-label={t('هشت نمونه زمانی: توسعه، اعتبارسنجی، آزمون نهایی','Eight chronological samples: development, validation, final test')}>
   <rect width="490" height="170" rx="12" fill="#102536"/>
   {[0,1,2].map((g)=>{const x=[20,246,360][g],w=[216,104,104][g];return <g key={g}><rect x={x} y="25" width={w} height="110" rx="8" fill="#1e394a" stroke="#718fa5"/><text x={x+w/2} y="43" fill="#edf5fa" fontSize="12" textAnchor="middle">{tr(names[g],lang)}</text></g>})}
   {Array.from({length:8},(_,i)=>{const g=i<4?0:i<6?1:2,known=g<=step,x=26+56*i;return <g key={i+':'+known} data-sample={i+1} data-phase={g} data-known={known}><rect x={x} y="64" width="47" height="46" rx="6" fill={known?['#7ce4c8','#ffd27e','#b6d7fd'][g]:'#395365'} className={known&&g===step?'bos-enter':''}/><text x={x+23.5} y="92" textAnchor="middle" fill={known?'#102536':'#edf5fa'}>{known?i+1:'—'}</text></g>})}
   <line x1="20" x2="470" y1="145" y2="145" stroke="#a9c5d8" strokeWidth="2"/><path d="M470 145L462 140M470 145L462 150" stroke="#a9c5d8" strokeWidth="2"/><text x="20" y="162" fill="#edf5fa">{t('زمان','Time')}</text>
   {step>=1&&<g data-rules-frozen="yes"><line x1="352" x2="352" y1="20" y2="137" stroke="#ffd27e" strokeWidth="2" strokeDasharray="4 3"/><text x="352" y="16" fill="#ffd27e" textAnchor="middle">{t('قفل','FREEZE')}</text></g>}
  </svg><figcaption role="status">{tr(notes[step],lang)}</figcaption></figure>
  <div className="bos-controls"><button disabled={step===0} onClick={()=>seek(step-1)}>{t('قبلی','Previous')}</button><output dir="ltr" aria-label={t('مرحله','Step')}>{step+1} / 3</output><button disabled={step===2} onClick={()=>seek(step+1)}>{t('بعدی','Next')}</button><button onClick={()=>seek(0)}>{t('شروع دوباره','Restart')}</button></div>
  <p className="bos-note">{t('نمونه‌های شماره‌دار، واحد زمانی ساختگی‌اند؛ هیچ بازده، سیگنال یا نتیجه واقعی نمایش داده نمی‌شود.','Numbered samples are synthetic time units; no return, signal, or actual result is shown.')}</p>
 </section>
}
