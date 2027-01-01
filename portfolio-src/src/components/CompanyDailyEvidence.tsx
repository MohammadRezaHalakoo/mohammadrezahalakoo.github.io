import {useId,useMemo,useState} from 'react';
import {availableSourceDates,summarizeSourceDay} from './company-daily-evidence';
import type {EvidenceLang,EvidenceDepartment,PublicEvidenceReceipt} from './company-command-evidence';
export type CompanyDailyEvidenceProps={lang:EvidenceLang;asOf:string;events:readonly PublicEvidenceReceipt[];departments:readonly EvidenceDepartment[];onSelectDepartment?:(id:string)=>void};
export default function CompanyDailyEvidence({lang,asOf,events,departments,onSelectDepartment}:CompanyDailyEvidenceProps){
 const uid=useId(),tr=(en:string,fa:string)=>lang==='fa'?fa:en;
 const dates=useMemo(()=>availableSourceDates(events,asOf),[events,asOf]),[date,setDate]=useState(asOf),day=dates.includes(date)?date:asOf;
 const data=useMemo(()=>summarizeSourceDay(events,day,departments.map(d=>d.id)),[events,day,departments]);
 const known=departments.filter(d=>data.byDepartment[d.id]>0);
 return <section className="daily-evidence" aria-labelledby={uid+'-title'} dir={lang==='fa'?'rtl':'ltr'} lang={lang} data-daily-evidence>
 <header className="daily-evidence-header"><div><p>{tr('DAILY BRIEF / VERIFIED RELEASES','گزارش روزانه / انتشارها')}</p><h3 id={uid+'-title'}>{tr('Daily delivery dashboard','داشبورد تحویل روزانه')}</h3></div><div className="daily-evidence-date"><label htmlFor={uid+'-date'}>{tr('Source date','تاریخ منبع')}</label><select id={uid+'-date'} value={day} onChange={e=>setDate(e.target.value)} dir="ltr">{dates.map(d=><option key={d}>{d}</option>)}</select></div></header>
 <p className="daily-evidence-summary">{tr('Historical release evidence only. Dates are as recorded in the source; not a Tehran workday. No live task feed.','فقط شواهد تاریخی انتشار. تاریخ‌ها مطابق منبع‌اند، نه روز کاری تهران. اتصال زندهٔ تسک برقرار نیست.')}</p>
 <div className="daily-evidence-figures" aria-live="polite"><div><strong>{data.recordCount}</strong><span>{tr('Records','رکورد')}</span></div><div><strong>{data.uniqueReceipts}</strong><span>{tr('Unique receipts','رسید یکتا')}</span></div><div><strong dir="ltr">{data.departmentsWithReceipts}/{data.totalDepartments}</strong><span>{tr('Departments with evidence','بخش‌های دارای شاهد')}</span></div></div>
 <div className="daily-evidence-live"><span>{tr('Live tasks','تسک‌های زنده')} <strong>{tr('Unknown','نامعلوم')}</strong></span><span>{tr('Token cost','هزینهٔ توکن')} <strong>{tr('Unknown','نامعلوم')}</strong></span><span>{tr('Failure rate','نرخ شکست')} <strong>{tr('Unknown','نامعلوم')}</strong></span></div>
 <details className="daily-evidence-breakdown"><summary>{tr('Departments with public receipts','بخش‌های دارای رسید عمومی')} ({known.length})</summary>
 {known.length?<ul className="daily-evidence-list">{known.map(d=><li key={d.id}><span>{d[lang]}</span><span>{data.byDepartment[d.id]} {tr('record(s)','رکورد')}</span>{onSelectDepartment&&<button type="button" onClick={()=>onSelectDepartment(d.id)} aria-label={tr('View '+d.en,'نمایش '+d.fa)}>{tr('View','مشاهده')} <span aria-hidden="true">↗</span></button>}</li>)}</ul>:<p>{tr('No receipt recorded. Activity remains unknown.','رسیدی ثبت نشده؛ فعالیت نامعلوم است.')}</p>}
 </details><footer>{tr('Receipts are not tasks or performance. Missing evidence is not inactivity.','رسید معادل تسک یا عملکرد نیست. نبود شاهد به معنای عدم فعالیت نیست.')}</footer></section>
}
