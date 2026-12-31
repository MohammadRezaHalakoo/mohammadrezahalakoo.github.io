import React,{useEffect,useRef,useState} from 'react';
import {docs,questions,retrieval} from './engine.mjs';
type Lang='fa'|'en';
const fixture=questions[2],chosen=retrieval(fixture.q,'top2').map(d=>d.id),preference='agent-lab-auto-motion-paused';
export function HomeEvidenceGraph({lang}:{lang:Lang}){
 const l=(a:string,b:string)=>lang==='fa'?a:b;
 const [paused,setPaused]=useState(false),[visible,setVisible]=useState(false),[active,setActive]=useState(true),ref=useRef<HTMLElement>(null);
 useEffect(()=>{try{setPaused(localStorage.getItem(preference)==='1')}catch{};const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));if(ref.current)observer.observe(ref.current);const change=()=>setActive(!document.hidden);change();document.addEventListener('visibilitychange',change);return()=>{observer.disconnect();document.removeEventListener('visibilitychange',change)}},[]);
 const toggle=()=>setPaused(x=>{try{localStorage.setItem(preference,x?'0':'1')}catch{}return !x});
 const coords=(i:number)=>[91+(i%4)*36,16+Math.floor(i/4)*34];
 return <figure className="home-evidence-graph" ref={ref} data-running={!paused&&visible&&active?'yes':'no'}>
 <div className="home-evidence-title"><strong>{l('نمونهٔ محلی بازیابی','Local retrieval example')}</strong><button className="home-motion-preference" aria-pressed={paused} type="button" aria-label={l('توقف موشن خودکار','Pause automatic motion')} onClick={toggle}><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">{paused?<path d="M8 5L19 12 8 19Z"/>:<path d="M9 5V19M15 5V19"/>}</svg><span>{l('توقف موشن خودکار','Pause automatic motion')}</span></button></div>
 <svg viewBox="0 0 320 88" aria-hidden="true" focusable="false" className="home-evidence-svg" style={{direction:'ltr'}}>
 <rect x="4" y="21" width="55" height="46" rx="8" className="he-query"/><path d="M16 33H45M16 42H40M16 51H34" className="he-glyph"/>
 {docs.map((d,i)=>{const[x,y]=coords(i);return <g key={d.id}><path d={`M59 44 C74 44 75 ${y+13} ${x} ${y+13}`} className="he-branch"/>{chosen.includes(d.id)&&<path d={`M${x+26} ${y+13} C242 ${y+13} 246 44 264 44`} className="he-selected-path"/>}</g>})}
 {docs.map((d,i)=>{const[x,y]=coords(i),yes=chosen.includes(d.id);return <g key={d.id} transform={`translate(${x} ${y})`} data-doc={d.id} data-selected={yes?'yes':'no'}><rect width="26" height="26" rx="4" className={yes?'he-doc selected':'he-doc'}/><text x="13" y="17" textAnchor="middle" className="he-doc-label">{d.id}</text></g>})}
 <rect x="265" y="21" width="50" height="46" rx="8" className="he-evidence"/><text x="290" y="39" textAnchor="middle" className="he-doc-label">{chosen.length}/{docs.length}</text><text x="290" y="54" textAnchor="middle" className="he-doc-label">{fixture.expected.join(',')}</text>
 </svg>
 <figcaption className="home-evidence-caption"><span>{l('پرسش نمونه: چه وقت پاسخ مستند باید خودداری کند؟','Fixed question: When should a grounded answer abstain?')}</span><strong>{l('بازیابی:','Retrieved:')} <bdi dir="ltr">{chosen.join(', ')} · {chosen.length}/{docs.length}</bdi></strong><span>{l('شاهد مورد انتظار:','Expected:')} <bdi dir="ltr">{fixture.expected.join(', ')}</bdi> · {l('بازیابی، پاسخ نهایی نیست.','Retrieval is not a final answer.')}</span></figcaption>
 <details className="evidence-explain"><summary>{l('چرا دو سند انتخاب شدند؟','Why were two documents selected?')}</summary><div>
 <p>{l('الگوریتم، واژه‌های مشترک با پرسش را می‌شمارد و حداکثر دو سند دارای امتیاز مثبت را برمی‌گرداند. منتخب بودن یک سند، درستی پاسخ را ثابت نمی‌کند.','The retriever counts matching words and returns at most two documents with positive scores. Selection alone does not establish that the answer is correct.')}</p>
 <ul>{retrieval(fixture.q,'top2').map(d=><li key={d.id}><bdi>{d.id}</bdi>: {l('امتیاز تطابق','match score')} <bdi>{d.score}</bdi> · {fixture.expected.includes(d.id)?l('شاهد مورد انتظار','expected evidence'):l('انتخاب‌شده، نه شاهد مورد انتظار','retrieved, not expected evidence')}</li>)}</ul>
 </div></details>
 </figure>
}
