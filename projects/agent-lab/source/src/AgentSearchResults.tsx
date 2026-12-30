import React,{useEffect,useMemo,useState} from 'react';
import {createRoot,hydrateRoot} from 'react-dom/client';
import {boundedQuery,catalogSearchParams,defs,matchingLabs,validFilter,type CatalogFilter} from './catalog-search';
import './search-results.css';
export function AgentSearchResults(){
 const [lang,setLang]=useState<'fa'|'en'>('fa'),[theme,setTheme]=useState('light'),[input,setInput]=useState(''),[query,setQuery]=useState(''),[filter,setFilter]=useState<CatalogFilter>('all'),[initialized,setInitialized]=useState(false);
 const l=(fa:string,en:string)=>lang==='fa'?fa:en;
 useEffect(()=>{const sync=()=>{const p=new URLSearchParams(location.search),q=boundedQuery(p.get('q')||'');setLang(p.get('lang')==='en'?'en':'fa');setTheme(p.get('theme')==='dark'?'dark':'light');setInput(q);setQuery(q);setFilter(validFilter(p.get('filter')));setInitialized(true)};sync();window.addEventListener('popstate',sync);document.getElementById('root')?.setAttribute('data-hydrated','true');return()=>window.removeEventListener('popstate',sync)},[]);
 useEffect(()=>{if(!initialized)return;document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';document.documentElement.dataset.theme=theme;document.title=l('نتایج جستجو | آزمایشگاه ایجنت','Search results | Halakoo Agent Lab')},[lang,theme,initialized]);
 const results=useMemo(()=>boundedQuery(query)?matchingLabs(query,filter):[],[query,filter]);
 const update=(value:string,f=filter,g=lang,r=theme)=>{const q=boundedQuery(value);history.pushState(null,'','?'+catalogSearchParams(q,f,g,r));setInput(q);setQuery(q);setFilter(f);setLang(g);setTheme(r)};
 const home=new URLSearchParams({lang,theme});
 return <main className="agent-results-page" id="main">
 <header className="agent-results-header"><a className="agent-results-home" href={'../?'+home}>{l('آزمایشگاه ←','← Agent Lab')}</a><div className="agent-results-settings"><button type="button" onClick={()=>update(query,filter,lang==='fa'?'en':'fa')} aria-label={l('EN — تغییر زبان به انگلیسی','FA — Switch to Persian')}>{lang==='fa'?'EN':'FA'}</button><button type="button" onClick={()=>update(query,filter,lang,theme==='light'?'dark':'light')} aria-pressed={theme==='dark'} aria-label={theme==='dark'?l('حالت روشن','Light theme'):l('حالت تاریک','Dark theme')}>{theme==='dark'?'☀':'☾'}</button></div></header>
 <section className="agent-results-body" aria-labelledby="agent-results-title"><h1 id="agent-results-title">{l('جستجوی آزمایش‌ها','Search experiments')}</h1>
 <form role="search" className="agent-results-form" onSubmit={e=>{e.preventDefault();update(input)}}>
 <label htmlFor="agent-results-query">{l('۳ آزمایش تعاملی و قطعی · بدون API مدل','3 deterministic interactive labs · no model API')}</label>
 <div><input id="agent-results-query" name="q" type="search" maxLength={160} value={input} onChange={e=>setInput(e.target.value)} autoComplete="off"/><button type="submit">{l('جستجو','Search')}</button></div></form>
 <div className="agent-results-filters" aria-label={l('فیلتر موضوع','Filter by topic')}>{(['all','Retrieval','Evaluation','Harness'] as const).map(f=><button type="button" key={f} aria-pressed={filter===f} onClick={()=>update(query,f)}>{f==='all'?l('همه','All'):f==='Retrieval'?'RAG':f==='Evaluation'?'SQL':'Agent'}</button>)}</div>
 <div className="agent-results-status" role="status" aria-live="polite">{!initialized?l('در حال آماده‌سازی…','Preparing…'):!boundedQuery(query)?l('عبارتی برای جستجو وارد کنید.','Enter a search term.'):results.length?l(`${results.length} آزمایش منطبق`,`${results.length} matching experiments`):l('آزمایشی پیدا نشد.','No matching experiment.')}</div>
 {initialized&&results.length>0&&<ol className="agent-results-list">{results.map(id=>{const d=defs[id];return <li key={id}><a href={'../?'+home+'#'+id+'/input'} data-lab-id={id}><strong>{d.name}</strong><span>{l(d.fa,d.en)}</span><small>{l(d.faDesc,d.enDesc)}</small></a></li>})}</ol>}
 </section></main>
}
if(typeof document!=='undefined'){const host=document.getElementById('root');if(host){if(host.dataset.prerender==='search')hydrateRoot(host,<AgentSearchResults/>);else createRoot(host).render(<AgentSearchResults/>)}}
