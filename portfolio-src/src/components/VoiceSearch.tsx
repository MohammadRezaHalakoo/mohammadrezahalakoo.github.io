import {useEffect,useRef,useState} from 'react';
/** Public UI placeholder: no recording, worker, microphone permission, model or network audio. */
export default function VoiceSearch({rtl}:{rtl:boolean,onTranscript?: (s:string)=>void}){
 const [open,setOpen]=useState(false);
 const mic=useRef<HTMLButtonElement>(null),dialog=useRef<HTMLDivElement>(null);
 const tr=(en:string,fa:string)=>rtl?fa:en;
 const label=tr('Experimental voice search — unavailable','جست‌وجوی صوتی آزمایشی — غیرفعال');
 const close=()=>{setOpen(false);mic.current?.focus()};
 useEffect(()=>{if(!open)return;dialog.current?.focus();const esc=(event:KeyboardEvent)=>{if(event.key==='Escape'){event.preventDefault();setOpen(false);mic.current?.focus()}};document.addEventListener('keydown',esc,true);return()=>document.removeEventListener('keydown',esc,true)},[open]);
 return <div className="voice-control"><button ref={mic} type="button" className="voice-mic" data-voice-unavailable="true" aria-label={label} title={label} aria-expanded={open} aria-controls={open?'voice-search-panel':undefined} onClick={()=>open?close():setOpen(true)}><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3"/><path d="M5 11v1a7 7 0 0 0 14 0v-1M12 19v3m-4 0h8M3 3l18 18"/></svg></button>{open&&<div ref={dialog} role="dialog" tabIndex={-1} aria-modal="false" aria-labelledby="voice-search-title" id="voice-search-panel" className="voice-search-panel" onKeyDown={e=>{if(e.key==='Escape'){e.preventDefault();close()}}}><h3 id="voice-search-title">{label}</h3><p>{tr('Voice recognition is experimental and unavailable in this public release. No audio is recorded, uploaded or processed. Text search is fully available.','تشخیص گفتار آزمایشی است و در نسخه عمومی فعال نیست. هیچ صدایی ضبط، ارسال یا پردازش نمی‌شود. جست‌وجوی متنی در دسترس است.')}</p><div className="voice-actions"><button type="button" className="voice-secondary" onClick={close}>{tr('Close','بستن')}</button></div></div>}</div>
}
