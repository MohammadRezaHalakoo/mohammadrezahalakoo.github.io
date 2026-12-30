import {useEffect,useMemo,useState} from 'react';
import {boundedErpQuery,chapters,erpSearchParams,lessons,matches,norm} from './public-erp-curriculum';
type Lang='fa'|'en';type Theme='day'|'night';
export default function ErpSearchResults(){
 const [lang,setLang]=useState<Lang>('fa'),[theme,setTheme]=useState<Theme>('day'),[input,setInput]=useState(''),[query,setQuery]=useState(''),[initialized,setInitialized]=useState(false);
 const t=(fa:string,en:string)=>lang==='fa'?fa:en;
 useEffect(()=>{
  const sync=()=>{const p=new URLSearchParams(location.search),q=boundedErpQuery(p.get('q')||''),r=p.get('theme');setLang(p.get('lang')==='en'?'en':'fa');setTheme(r==='day'||r==='night'?r:document.documentElement.dataset.erpTheme==='night'?'night':'day');setInput(q);setQuery(q);setInitialized(true)};
  sync();window.addEventListener('popstate',sync);return()=>window.removeEventListener('popstate',sync);
 },[]);
 useEffect(()=>{if(!initialized)return;document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';document.documentElement.dataset.erpTheme=theme;document.title=t('نتایج جستجو | آکادمی ERP','Search results | ERP Learning Lab');try{localStorage.setItem('erp-public-theme',theme)}catch{}},[lang,theme,initialized]);
 const results=useMemo(()=>norm(query)?lessons.filter(x=>matches(x,query)).sort((a,b)=>a.chapter-b.chapter):[],[query]);
 const update=(value:string,l=lang,r=theme)=>{const q=boundedErpQuery(value);history.pushState(null,'','?'+erpSearchParams(q,l,r));setInput(q);setQuery(q);setLang(l);setTheme(r)};
 const home=new URLSearchParams({lang,theme});
 return <main className="erp-results-page" id="main">
 <header className="erp-results-header"><a className="erp-results-home" href={'../?'+home}>{t('آکادمی ERP ←','← ERP Academy')}</a><div className="erp-results-settings"><button type="button" onClick={()=>update(query,lang==='fa'?'en':'fa')} aria-label={t('EN — تغییر زبان به انگلیسی','فا — Switch to Persian')}>{lang==='fa'?'EN':'فا'}</button><button type="button" onClick={()=>update(query,lang,theme==='day'?'night':'day')} aria-pressed={theme==='night'} aria-label={theme==='night'?t('حالت روشن','Switch to day theme'):t('حالت تیره','Switch to night theme')}>{theme==='night'?'☀':'☾'}</button></div></header>
 <section className="erp-results-body" aria-labelledby="erp-results-title">
 <h1 id="erp-results-title">{t('جست‌وجوی درس‌های ERP','Search ERP lessons')}</h1>
 <form role="search" className="erp-results-form" onSubmit={e=>{e.preventDefault();update(input)}}>
 <label htmlFor="erp-results-query">{t('۶۱ درس عمومی · آموزش فارسی با اصطلاحات انگلیسی','61 public lessons · Persian instruction with English terminology')}</label>
 <div><input id="erp-results-query" name="q" type="search" maxLength={160} autoComplete="off" value={input} onChange={e=>setInput(e.target.value)}/><button type="submit">{t('جست‌وجو','Search')}</button></div>
 </form>
 <div role="status" className="erp-results-status" aria-live="polite">{!initialized?t('در حال آماده‌سازی…','Preparing…'):!norm(query)?t('عبارتی برای جست‌وجو وارد کنید.','Enter a search term.'):results.length?t(`${results.length} درس منطبق`,`${results.length} matching lessons`):t('درس منطبق پیدا نشد.','No matching lesson.')}</div>
 {initialized&&results.length>0&&<ol className="erp-results-list">{results.map(x=><li key={x.id}><a href={'../?'+home+'#lesson-'+x.id} data-lesson-id={x.id}><strong lang={lang}>{lang==='fa'?x.title:x.en}</strong><span lang={lang==='fa'?'en':'fa'} dir={lang==='fa'?'ltr':'rtl'}>{lang==='fa'?x.en:x.title}</span><small>{x.chapter+1} · {chapters[x.chapter][lang==='fa'?0:1]}</small></a></li>)}</ol>}
 </section></main>
}
