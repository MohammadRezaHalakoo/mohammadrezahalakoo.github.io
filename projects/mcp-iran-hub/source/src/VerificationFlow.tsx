import React,{useEffect,useRef,useState} from 'react';import type {RecordItem} from './siteGuideEngine';
const stageNames=['هویت و منبع ناشر','مجوز و حقوق استفاده','دامنه اختیار و داده','نسخه و شواهد آزمون'];
const preference='mcp-hub-auto-motion-paused';
export function VerificationFlow({items}:{items:RecordItem[]}){
 const [id,setId]=useState(items[0].id),[step,setStep]=useState(0),[playing,setPlaying]=useState(false),[expanded,setExpanded]=useState(false),[paused,setPaused]=useState(false),[visible,setVisible]=useState(false),[active,setActive]=useState(true);
 const ref=useRef<HTMLElement>(null),current=items.find(i=>i.id===id)!;
 const notes=[current.evidence,current.license,current.permission,`${current.version} · ${current.id==='guard-fixture'?'۳۱ تست مصنوعی؛ نه گواهی امنیت یا سرویس فروشی':'اجرای مستقل هنوز تأیید نشده'}`];
 useEffect(()=>{try{setPaused(localStorage.getItem(preference)==='1')}catch{};const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));if(ref.current)observer.observe(ref.current);const change=()=>setActive(!document.hidden);change();document.addEventListener('visibilitychange',change);return()=>{observer.disconnect();document.removeEventListener('visibilitychange',change)}},[]);
 useEffect(()=>{if(!playing||!expanded)return;const tick=window.setTimeout(()=>{if(step>=3){setPlaying(false)}else setStep(s=>s+1)},1900);return()=>window.clearTimeout(tick)},[step,playing,expanded]);
 const toggle=()=>setPaused(x=>{try{localStorage.setItem(preference,x?'0':'1')}catch{}return !x});
 return <section ref={ref} className="mh-verification mh-compact-flow" id="verification-flow" aria-labelledby="mh-verification-heading">
 <div className="mh-overview-title"><h2 id="mh-verification-heading">مسیر بررسی شواهد</h2><button className="mh-motion-preference" aria-pressed={paused} onClick={toggle} type="button"><svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">{paused?<path d="M8 5L19 12 8 19Z"/>:<path d="M9 5V19M15 5V19"/>}</svg><span>توقف موشن خودکار</span></button></div>
 <div className="mh-overview-graph" data-running={!paused&&!expanded&&visible&&active?'yes':'no'}>
 <svg viewBox="0 0 316 66" aria-hidden="true" focusable="false" className="mh-verification-svg" style={{direction:'ltr'}}>
 <path d="M42 33H274" className="mh-evidence-track"/><path d="M42 33H274" className="mh-evidence-run"/>
 {[274,196,118,40].map(x=><circle key={x} cx={x} cy="33" r="23" className="mh-evidence-node"/>)}
 <g className="mh-evidence-glyph" transform="translate(274 33)"><path d="M-10 -13H4L11 -6V13H-10Z M4 -13V-6H11 M-5 0H6 M-5 6H5"/></g>
 <g className="mh-evidence-glyph" transform="translate(196 33)"><path d="M-10 -12H10V7L0 13 -10 7Z M-5 -3H5 M-5 2H5"/></g>
 <g className="mh-evidence-glyph" transform="translate(118 33)"><path d="M-5 -11H-11V11H-5M5 -11H11V11H5M-4 0H4M0 -4V4"/></g>
 <g className="mh-evidence-glyph" transform="translate(40 33)"><circle cx="-3" cy="-3" r="8"/><path d="M3 3L12 12M-6 -3H0M-3 -6V0"/></g>
 <circle className="mh-evidence-cursor" cx="274" cy="33" r="27"/>
 </svg>
 <ol className="mh-evidence-captions" aria-label="ترتیب بررسی شواهد"><li>هویت ناشر</li><li>مجوز</li><li>دامنه اختیار</li><li>شواهد آزمون</li></ol>
 </div>
 <p className="mh-evidence-disclaimer">بررسی شواهد، گواهی امنیت یا اجرای سرویس نیست.</p>
 <details className="mh-manual-evidence" open={expanded} onToggle={e=>{setExpanded(e.currentTarget.open);if(!e.currentTarget.open)setPlaying(false)}}>
 <summary>جزئیات و بازپخش مرحله‌ای منابع</summary>
 {expanded&&<><div className="mh-flow-heading"><div><p>چهار گام بررسی واقعیِ مدخل‌های کاتالوگ؛ بازپخش فقط راهنمای خواندن شواهد است، نه گواهی یا اجرای سرویس.</p></div><label>منبع نمونه<select value={id} onChange={e=>{setId(e.target.value);setPlaying(false);setStep(0)}}>{items.map(i=><option key={i.id} value={i.id}>{i.name}</option>)}</select></label></div><ol className="mh-flow-nodes" aria-label="گام‌های بررسی">{stageNames.map((x,i)=><li key={x} className={i===step?'active':i<step?'seen':''}><button type="button" aria-current={i===step?'step':undefined} onClick={()=>{setStep(i);setPlaying(false)}}><span>{i+1}</span><b>{x}</b></button></li>)}</ol><div className="mh-flow-detail" role="status" aria-live="polite"><b>گام {step+1} از ۴ · {stageNames[step]}</b><p>{notes[step]}</p><a href={current.source} target="_blank" rel="noopener noreferrer">منبع ثبت‌شده ↗</a></div><div className="mh-flow-controls"><button type="button" onClick={()=>{if(step===3)setStep(0);setPlaying(true)}} disabled={playing}>▶ پخش</button><button type="button" onClick={()=>setPlaying(false)} disabled={!playing}>Ⅱ مکث</button><button type="button" onClick={()=>{setPlaying(false);setStep(0)}}>■ توقف</button><button type="button" onClick={()=>{setStep(0);setPlaying(true)}}>↻ بازپخش</button><span>فقط مرور آموزشی · بدون اتصال</span></div></>}
 </details></section>
}
