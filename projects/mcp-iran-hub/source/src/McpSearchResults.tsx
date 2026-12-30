import React,{useEffect,useMemo,useState} from 'react';
import {createRoot,hydrateRoot} from 'react-dom/client';
import {boundedQuery,categories,kinds,matchingItems,validCategory,validKind,searchParams} from './catalog-search';
import './search-results.css';
type Lang='fa'|'en';type Theme='light'|'dark';
const categoryEn:Record<string,string>={'همه':'All','داده و پژوهش':'Data & research','توسعه':'Development','امنیت':'Security','کسب‌وکار':'Business','زیرساخت':'Infrastructure','رسانه':'Media'};
export function McpSearchResults(){
 const [lang,setLang]=useState<Lang>('fa'),[theme,setTheme]=useState<Theme>('light'),[input,setInput]=useState(''),[query,setQuery]=useState(''),[kind,setKind]=useState('همه'),[category,setCategory]=useState('همه'),[free,setFree]=useState(false),[mode,setMode]=useState<'A'|'B'>('A'),[view,setView]=useState<'home'|'discover'>('home'),[initialized,setInitialized]=useState(false);
 const l=(fa:string,en:string)=>lang==='fa'?fa:en;
 useEffect(()=>{const sync=()=>{const p=new URLSearchParams(location.search),q=boundedQuery(p.get('q')||'');setLang(p.get('lang')==='en'?'en':'fa');setTheme(p.get('theme')==='dark'?'dark':'light');setInput(q);setQuery(q);setKind(validKind(p.get('kind')));setCategory(validCategory(p.get('category')));setFree(p.get('free')==='1');setMode(p.get('mode')==='B'?'B':'A');setView(p.get('view')==='discover'?'discover':'home');setInitialized(true)};sync();window.addEventListener('popstate',sync);document.getElementById('root')?.setAttribute('data-hydrated','true');return()=>window.removeEventListener('popstate',sync)},[]);
 useEffect(()=>{if(!initialized)return;document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';document.documentElement.dataset.theme=theme;document.title=l('نتایج جستجو | MCP ایران','Search results | MCP Iran Hub')},[lang,theme,initialized]);
 const results=useMemo(()=>boundedQuery(query)?matchingItems(query,kind,category,free):[],[query,kind,category,free]);
 const update=(value:string,k=kind,c=category,f=free,g=lang,r=theme)=>{const q=boundedQuery(value);history.pushState(null,'','?'+searchParams(q,k,c,f,mode,view,g,r));setInput(q);setQuery(q);setKind(k);setCategory(c);setFree(f);setLang(g);setTheme(r)};
 const home=searchParams(query,kind,category,free,mode,view);const target=searchParams(query,kind,category,free,mode,'discover');
 return <main className="mcp-results-page" id="main">
 <header className="mcp-results-header"><a className="mcp-results-home" href={'../?'+home}>{l('MCP ایران ←','← MCP Iran Hub')}</a><div className="mcp-results-settings"><button type="button" onClick={()=>update(query,kind,category,free,lang==='fa'?'en':'fa')} aria-label={l('EN — تغییر زبان به انگلیسی','FA — Switch to Persian')}>{lang==='fa'?'EN':'FA'}</button><button type="button" onClick={()=>update(query,kind,category,free,lang,theme==='light'?'dark':'light')} aria-pressed={theme==='dark'} aria-label={theme==='dark'?l('حالت روشن','Light theme'):l('حالت تاریک','Dark theme')}>{theme==='dark'?'☀':'☾'}</button></div></header>
 <section className="mcp-results-body" aria-labelledby="mcp-results-title"><h1 id="mcp-results-title">{l('جستجوی منابع مستند','Search documented resources')}</h1>
 <form role="search" className="mcp-results-form" onSubmit={e=>{e.preventDefault();update(input)}}>
 <label htmlFor="mcp-results-query">{l('۱۲ مدخل مستند · وجود مدخل نشانهٔ اجرای مستقل نیست','12 documented entries · inclusion does not establish independent execution')}</label>
 <div><input id="mcp-results-query" name="q" type="search" maxLength={160} value={input} onChange={e=>setInput(e.target.value)} autoComplete="off"/><button type="submit">{l('جستجو','Search')}</button></div></form>
 <div className="mcp-results-filters" aria-label={l('فیلتر منابع','Resource filters')}>
 <label>{l('نوع','Type')}<select value={kind} onChange={e=>update(query,e.target.value)}>{kinds.map(k=><option key={k} value={k}>{k==='همه'?l('همه','All'):k}</option>)}</select></label>
 <label>{l('حوزه','Category')}<select value={category} onChange={e=>update(query,kind,e.target.value)}>{categories.map(c=><option key={c} value={c}>{lang==='fa'?c:categoryEn[c]}</option>)}</select></label>
 <label className="mcp-results-check"><input type="checkbox" checked={free} onChange={e=>update(query,kind,category,e.target.checked)}/>{l('فقط رایگان','Free entries only')}</label>
 <button type="button" onClick={()=>update(query,'همه','همه',false)}>{l('پاک کردن فیلترها','Clear filters')}</button>
 </div>
 <div className="mcp-results-status" role="status" aria-live="polite">{!initialized?l('در حال آماده‌سازی…','Preparing…'):!boundedQuery(query)?l('عبارتی برای جستجو وارد کنید.','Enter a search term.'):results.length?l(`${results.length} منبع منطبق`,`${results.length} matching resources`):l('نتیجه‌ای پیدا نشد.','No matching result.')}</div>
 <p className="mcp-results-note">{l('جزئیات به رجیستری اصلی فارسی می‌رود؛ منبع ناشر و محدودیت هر مدخل در آن قابل مشاهده است.','Details open the original Persian registry; publisher evidence and limitations are available there.')}</p>
 {initialized&&results.length>0&&<ol className="mcp-results-list">{results.map(i=><li key={i.id}><a href={'../?'+target+'#item-'+i.id} data-item-id={i.id}><strong lang={lang}>{lang==='fa'?i.name:i.en}</strong><span lang={lang==='fa'?'en':'fa'} dir={lang==='fa'?'ltr':'rtl'}>{lang==='fa'?i.en:i.name}</span><small>{i.kind} · {lang==='fa'?i.category:categoryEn[i.category]} · {i.version}</small><small lang="fa" dir="rtl">{i.price} · {i.id==='guard-fixture'?'آزمون مصنوعی':'مدرک منبع'}</small></a></li>)}</ol>}
 </section></main>
}
if(typeof document!=='undefined'){const host=document.getElementById('root');if(host){if(host.dataset.prerender==='search')hydrateRoot(host,<McpSearchResults/>);else createRoot(host).render(<McpSearchResults/>)}}
