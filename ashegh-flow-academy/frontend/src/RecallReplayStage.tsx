import {useState} from 'react';
import {tr,type Lang,type Pair} from './motionManifest';

const labels:Pair[]=[['بازیابی','Recall'],['تطبیق','Compare'],['ثبت و مرور','Record & review']];
const descriptions:Pair[]=[
 ['بدون نگاه به جواب، سه موردی را که باید در دفتر یادگیری ثبت شوند به خاطر بیاور.','Without viewing the answer, recall three items that belong in a learning journal.'],
 ['پاسخ خود را با سه جزء ثبت‌شده مقایسه کن: شاهد، خطا و نسخهٔ تاریخ‌دار.','Compare your recall with three recorded elements: evidence, error, and a dated version.'],
 ['خطای باقی‌مانده را به مرور بعدی منتقل کن. پاسخ واقعی تو تعیین می‌کند چه چیزی دوباره تمرین شود.','Carry the remaining error into the next review. Your actual answer determines what to practice again.']
];
const facts:Pair[]=[['شاهد مشاهده‌شده','Observed evidence'],['خطای پاسخ','Answer error'],['نسخه و تاریخ','Version and date']];
export function RecallReplayStage({lang}:{lang:Lang}){
 const [step,setStep]=useState(0),[outcome,setOutcome]=useState<'correct'|'partial'|null>(null);
 const t=(fa:string,en:string)=>tr([fa,en],lang);
 function seek(value:number){setStep(value);if(value===0)setOutcome(null)}
 return <section className="bos-replay recall-replay" data-recall-stage="12:2" dir={lang==='fa'?'rtl':'ltr'} lang={lang} aria-label={t('مرور فعال و ثبت نسخه','Active recall and version tracking')}>
  <div className="bos-heading"><h3>{t('بازیابی، مقایسه، مرور','Recall, compare, review')}</h3><span>{t('تمرین آموزشی تألیفی','Original learning exercise')}</span></div>
  <ol className="recall-sequence" aria-label={t('مسیر مرور','Review sequence')}>{labels.map((v,i)=><li key={i} aria-current={step===i?'step':undefined}><span>{i+1}</span> {tr(v,lang)}</li>)}</ol>
  <div className="recall-scene" key={step}>
   <p role="status">{tr(descriptions[step],lang)}</p>
   {step===0?<p className="recall-question">{t('قبل از ورق زدن، پاسخ را با صدای بلند بگو یا بنویس.','Say or write your answer before reviewing.')}</p>:
    <ul className="recall-facts">{facts.map((f,i)=><li key={i} style={{animationDelay:`${i*60}ms`}}>{tr(f,lang)}</li>)}</ul>}
   {step===1&&<fieldset className="recall-response"><legend>{t('چند مورد را به یاد آوردی؟','How many did you recall?')}</legend>
     <label><input type="radio" name="recall-outcome" checked={outcome==='correct'} onChange={()=>setOutcome('correct')}/>{t('هر سه','All three')}</label>
     <label><input type="radio" name="recall-outcome" checked={outcome==='partial'} onChange={()=>setOutcome('partial')}/>{t('کمتر از سه','Fewer than three')}</label></fieldset>}
   {step===2&&<p className="recall-question">{outcome==='correct'?t('همه موارد را به خاطر آوردی؛ در مرور بعدی بدون نگاه مجدد بررسی کن.','You recalled all three; check again without looking in your next review.'):outcome==='partial'?t('موارد فراموش‌شده را ثبت کن و در مرور بعدی اول از آنها شروع کن.','Record missed elements and start with them in your next review.'):t('پاسخی ثبت نکردی؛ می‌توانی به مرحله تطبیق برگردی.','No response recorded; return to comparison if you want to record one.')}</p>}
  </div>
  <div className="bos-controls"><button disabled={step===0} onClick={()=>seek(step-1)}>{t('قبلی','Previous')}</button><output dir="ltr" aria-label={t('مرحله','Step')}>{step+1} / 3</output><button disabled={step===2} onClick={()=>seek(step+1)}>{step===0?t('دیدن پاسخ','Review answer'):t('مرحله بعد','Next step')}</button><button onClick={()=>seek(0)}>{t('شروع دوباره','Restart')}</button></div>
  <p className="bos-note">{t('این تمرین نمره، سیگنال یا نتیجهٔ معاملاتی تولید نمی‌کند.','This exercise provides no grade, signal, or trading result.')}</p>
 </section>
}
