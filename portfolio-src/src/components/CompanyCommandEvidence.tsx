import {useId,useMemo,useState} from 'react';
import {historyFor,uniqueEvidenceCount,validTimestamp,type EvidenceLang,type EvidenceDepartment,type PublicEvidenceReceipt,type EvidenceLabel} from './company-command-evidence';
export type CompanyCommandEvidenceProps={
 lang:EvidenceLang; asOf:string; events:readonly PublicEvidenceReceipt[];
 departments:readonly EvidenceDepartment[]; selectedDepartment:string;
 selectedRole?:EvidenceLabel; onSelectDepartment?:(id:string)=>void;
};
export default function CompanyCommandEvidence({lang,asOf,events,departments,selectedDepartment,selectedRole,onSelectDepartment}:CompanyCommandEvidenceProps){
 const [all,setAll]=useState(false),uid=useId(), tr=(en:string,fa:string)=>lang==='fa'?fa:en;
 const names=useMemo(()=>new Map(departments.map(d=>[d.id,d])),[departments]);
 const allRows=useMemo(()=>historyFor(events,null),[events]),rows=useMemo(()=>historyFor(events,all?null:selectedDepartment),[events,all,selectedDepartment]);
 const activeName=names.get(selectedDepartment)?.[lang]??selectedDepartment;
 const unique=uniqueEvidenceCount(allRows),coverage=new Set(allRows.map(r=>r.department)).size;
 const renderTime=(r:PublicEvidenceReceipt)=>{const ts=validTimestamp(r);return <time dir="ltr" dateTime={ts??r.date}>{r.date}{ts?' · '+ts.slice(11,16)+' UTC':''}</time>};
 return <section className="command-evidence" aria-labelledby={uid+'-title'} dir={lang==='fa'?'rtl':'ltr'} lang={lang} data-command-evidence>
 <header className="command-evidence-head"><div><p className="command-evidence-kicker">{tr('COMMAND ROOM / EVIDENCE','اتاق فرمان / شواهد')}</p><h3 id={uid+'-title'}>{tr('Release activity','تاریخچهٔ تحویل')}</h3></div><span className="command-evidence-chip">{tr('Historical snapshot','گزارش تاریخی')}</span></header>
 <p className="command-evidence-disclosure">{tr('Public release receipts as of','رسیدهای عمومی انتشار تا')} <time dateTime={asOf} dir="ltr">{asOf}</time>. {tr('No live activity is connected.','فعالیت زنده متصل نیست.')}</p>
 <div className="command-evidence-stats">
 <div><strong>{allRows.length}</strong><span>{tr('Department records','رکورد بخش‌ها')}</span></div>
 <div><strong>{unique}</strong><span>{tr('Distinct receipts','رسید یکتا')}</span></div>
 <div><strong>{coverage}/{departments.length}</strong><span>{tr('Departments with receipts','بخش‌های دارای رسید')}</span></div>
 </div>
 <div className="command-evidence-role"><span className="command-evidence-role-mark" aria-hidden="true">◎</span><div><strong>{activeName}{selectedRole?' · '+selectedRole[lang]:''}</strong><small>{tr('Illustrative role. Receipts belong to departments; no individual work is inferred.','نقش نمایشی؛ رسیدها متعلق به بخش‌ها هستند و کاری به فرد منتسب نمی‌شود.')}</small></div></div>
 <dl className="command-evidence-unknown">
 <div><dt>{tr('Live status','وضعیت زنده')}</dt><dd>{tr('Unknown','نامعلوم')}</dd></div>
 <div><dt>{tr('Token cost','هزینهٔ توکن')}</dt><dd>{tr('Unknown','نامعلوم')}</dd></div>
 <div><dt>{tr('Error rate','نرخ خطا')}</dt><dd>{tr('Unknown','نامعلوم')}</dd></div>
 </dl>
 <div className="command-evidence-controls" role="group" aria-label={tr('History filter','فیلتر تاریخچه')}>
 <button type="button" aria-pressed={!all} onClick={()=>setAll(false)}>{tr('Selected department','بخش انتخابی')}</button>
 <button type="button" aria-pressed={all} onClick={()=>setAll(true)}>{tr('All departments','همهٔ بخش‌ها')}</button>
 </div>
 <p className="command-evidence-result" aria-live="polite">{rows.length} {tr('records','رکورد')} · {all?tr('All departments','همهٔ بخش‌ها'):activeName}</p>
 {rows.length?<ol className="command-evidence-list">{rows.map(e=><li className="command-evidence-entry office-receipt" key={e.id} data-evidence-id={e.id}>
 <div className="command-evidence-entry-top">{renderTime(e)}<span>{names.get(e.department)?.[lang]??e.department}</span></div><h4>{e.title[lang]}</h4><p>{e.note[lang]}</p><div className="command-evidence-entry-actions"><a href={e.url} target="_blank" rel="noopener noreferrer">{tr('Release source','منبع انتشار')} <span aria-hidden="true">↗</span> <code dir="ltr" title={e.ref}>{e.ref.slice(0,8)}</code></a>{all&&onSelectDepartment&&e.department!==selectedDepartment&&<button type="button" onClick={()=>{onSelectDepartment(e.department);setAll(false)}}>{tr('View department','نمایش بخش')}</button>}</div>
 </li>)}</ol>:<p className="command-evidence-empty">{tr('No public release receipt in this snapshot. This does not imply inactivity.','در این گزارش رسید عمومی انتشار موجود نیست؛ این به معنای عدم فعالیت نیست.')}</p>}
 <footer className="command-evidence-note">{tr('A release may be referenced by multiple departments. Receipt counts do not measure workload, completion, performance or active agents.','ممکن است یک انتشار در چند بخش ثبت شود. شمار رسیدها معیار حجم کار، تکمیل پروژه، عملکرد یا تعداد ایجنت‌های فعال نیست.')}</footer>
 </section>
}
