import {useState} from 'react';
import {personas,groupLabel,personaName} from './company-personas';
import {specialistsFor} from './company-office-specialists';
const groups=['project','product','engineering','people','devops','database','trade','agents','ai','health','quality'];
export function CompanyPersonaDirectory({lang,onSelect}:{lang:'fa'|'en';onSelect:(department:string,index:number)=>void}){
 const [group,setGroup]=useState('project'),tr=(en:string,fa:string)=>lang==='fa'?fa:en;
 const members=Object.entries(personas).filter(([key,p])=>key.includes(':')&&(p.group===group||(group==='ai'&&p.group==='ai-lead')||(group==='trade'&&p.group==='trade-lead')));
 return <details className="persona-directory"><summary>{tr('Specialist teams','تیم‌های تخصصی')} <span>{tr('Illustrative','نمایشی')}</span></summary><label><span>{tr('Choose a team','انتخاب تیم')}</span><select value={group} onChange={e=>setGroup(e.target.value)}>{groups.map(g=><option value={g} key={g}>{groupLabel(Object.values(personas).find(p=>p.group===g),lang)}</option>)}</select></label><div className="persona-directory-members">{members.map(([key,p])=>{const [dept,role]=key.split(':'),idx=specialistsFor(dept).findIndex(r=>r.id===role);return <button type="button" key={key} data-persona={key} onClick={()=>onSelect(dept,idx)}><i style={{background:p.accent}} aria-hidden="true"/><span>{personaName(p,lang)}<small>{groupLabel(p,lang)}</small></span><b aria-hidden="true">↗</b></button>})}</div><small>{tr('Fictional display identities, not a staff roster.','نام‌های نمایشی ربات‌ها؛ نه فهرست کارکنان واقعی.')}</small></details>
}
