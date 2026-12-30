import React,{useEffect,useMemo,useState} from 'react';
import {boundedQuery,matchingChapters,searchParams,type SearchIndex,type SearchLang,type SearchTheme} from './search-index';
export function SearchResults({index}:{index:SearchIndex}){
 const [lang,setLang]=useState<SearchLang>('fa'),[theme,setTheme]=useState<SearchTheme>('light'),[input,setInput]=useState(''),[query,setQuery]=useState(''),[initialized,setInitialized]=useState(false);
 const l=(fa:string,en:string)=>lang==='fa'?fa:en;
 useEffect(()=>{const sync=()=>{const p=new URLSearchParams(location.search),q=boundedQuery(p.get('q')||'');setLang(p.get('lang')==='en'?'en':'fa');setTheme(p.get('theme')==='dark'?'dark':'light');setInput(q);setQuery(q);setInitialized(true)};sync();window.addEventListener('popstate',sync);document.getElementById('af-search-root')?.setAttribute('data-hydrated','true');return()=>window.removeEventListener('popstate',sync)},[]);
 useEffect(()=>{if(!initialized)return;document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';document.documentElement.dataset.theme=theme;document.title=l('نتایج جستجو | آکادمی Ashegh Flow','Search results | Ashegh Flow Academy')},[lang,theme,initialized]);
 const results=useMemo(()=>matchingChapters(index[lang],query),[index,lang,query]);
 const update=(value:string,g=lang,r=theme)=>{const q=boundedQuery(value);history.pushState(null,'','?'+searchParams(q,g,r));setInput(q);setQuery(q);setLang(g);setTheme(r)};
 const home=lang==='fa'?'../':'../index.en.html',homeArgs=new URLSearchParams({theme});
 return <main className="af-results-page" id="main">
 <header className="af-results-header"><a className="af-results-home" href={home+'?'+homeArgs}>{l('آکادمی ترید ←','← Trade Academy')}</a><div className="af-results-settings"><button type="button" onClick={()=>update(query,lang==='fa'?'en':'fa')} aria-label={l('EN — تغییر زبان به انگلیسی','FA — Switch to Persian')}>{lang==='fa'?'EN':'FA'}</button><button type="button" onClick={()=>update(query,lang,theme==='light'?'dark':'light')} aria-pressed={theme==='dark'} aria-label={theme==='dark'?l('حالت روشن','Light theme'):l('حالت تاریک','Dark theme')}>{theme==='dark'?'☀':'☾'}</button></div></header>
 <section className="af-results-body" aria-labelledby="af-results-title"><h1 id="af-results-title">{l('جستجوی فصل‌های آموزشی','Search learning chapters')}</h1>
 <form role="search" className="af-results-form" onSubmit={e=>{e.preventDefault();update(input)}}>
 <label htmlFor="af-results-query">{l('۱۲ فصل، ۳۶ عنوان زیردرس · آموزش عمومی','12 chapters, 36 lesson titles · public education')}</label>
 <div><input id="af-results-query" name="q" type="search" maxLength={160} value={input} onChange={e=>setInput(e.target.value)} autoComplete="off"/><button type="submit">{l('جستجو','Search')}</button></div></form>
 <div className="af-results-status" role="status" aria-live="polite">{!initialized?l('در حال آماده‌سازی…','Preparing…'):!boundedQuery(query)?l('عبارتی برای جستجو وارد کنید.','Enter a search term.'):results.length?l(`${results.length} فصل منطبق`,`${results.length} matching chapters`):l('فصلی مطابق جستجو پیدا نشد.','No matching chapter.')}</div>
 <p className="af-results-note">{l('نتیجه به نمای کلی فصل می‌رود؛ پیش‌نیازها و آزمون‌های تسلط حفظ می‌شوند.','Results open chapter overviews; prerequisites and mastery assessments remain enforced.')}</p>
 {initialized&&results.length>0&&<ol className="af-results-list">{results.map(c=><li key={c.id}><a href={home+'?'+new URLSearchParams({chapter:String(c.id),theme})} data-chapter-id={c.id}><strong>{c.id} · {c.title}</strong>{c.en!==c.title&&<span lang="en" dir="ltr">{c.en}</span>}<small>{c.sub.join(' · ')}</small></a></li>)}</ol>}
 </section></main>
}
