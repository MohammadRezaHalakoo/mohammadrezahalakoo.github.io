import {useEffect,useMemo,useState} from 'react';
import {boundedQuery,collectSearch,normalize,rankSearch,searchParams,searchTabs,type SearchItem} from './portfolio-search';
type LoadState='loading'|'ready'|'error';
export default function PortfolioSearchResults(){
 const [rtl,setRTL]=useState(false),[light,setLight]=useState(false),[input,setInput]=useState(''),[query,setQuery]=useState(''),[items,setItems]=useState<SearchItem[]>([]),[load,setLoad]=useState<LoadState>('loading'),[retry,setRetry]=useState(0),[initialized,setInitialized]=useState(false);
 const t=(en:string,fa:string)=>rtl?fa:en;
 useEffect(()=>{
  const sync=()=>{const p=new URLSearchParams(location.search),q=boundedQuery(p.get('q')||'');setRTL(p.get('lang')==='fa');setLight(p.get('theme')==='light');setInput(q);setQuery(q);setInitialized(true)};
  sync();window.addEventListener('popstate',sync);return()=>window.removeEventListener('popstate',sync);
 },[]);
 useEffect(()=>{
  if(!initialized)return;
  document.documentElement.lang=rtl?'fa':'en';document.documentElement.dir=rtl?'rtl':'ltr';document.body.dataset.theme=light?'light':'dark';
  document.title=rtl?'نتایج جستجو | محمدرضا هلاکو':'Search results | MohammadReza Halakoo';
 },[rtl,light,initialized]);
 useEffect(()=>{
  const controller=new AbortController();setLoad('loading');
  (async()=>{try{
   const source=new URL('../index.html',location.href);
   const response=await fetch(source,{signal:controller.signal,credentials:'same-origin',redirect:'error'});if(!response.ok)throw Error('index unavailable');
   const template=document.createElement('template');template.innerHTML=await response.text();
   const next=collectSearch(template.content);
   if(!next.length||!Object.keys(searchTabs).every(tab=>next.some(i=>i.tab===tab)))throw Error('incomplete index');
   if(!controller.signal.aborted){setItems(next);setLoad('ready')}
  }catch{if(!controller.signal.aborted)setLoad('error')}})();
  return()=>controller.abort();
 },[retry]);
 const matches=useMemo(()=>rankSearch(items,query),[items,query]);
 const params=(q=query,r=rtl,l=light)=>searchParams(q,r,l);
 const update=(q:string,r=rtl,l=light)=>{const clean=boundedQuery(q);history.pushState(null,'','?'+params(clean,r,l));setRTL(r);setLight(l);setInput(clean);setQuery(clean)};
 const home=new URLSearchParams({lang:rtl?'fa':'en',theme:light?'light':'dark'});
 return <main className="search-page" id="main">
  <header className="results-header"><a className="results-home" href={'../?'+home}>{t('← Portfolio','پورتفولیو ←')}</a><div className="results-settings"><button type="button" onClick={()=>update(query,!rtl,light)} aria-label={t('فا — Switch to Persian','EN — تغییر زبان به انگلیسی')}>{rtl?'EN':'فا'}</button><button type="button" onClick={()=>update(query,rtl,!light)} aria-pressed={light} aria-label={light?t('Switch to dark theme','حالت تیره'):t('Switch to light theme','حالت روشن')}>{light?'☾':'☀'}</button></div></header>
  <section className="results-body" aria-labelledby="results-title">
   <h1 id="results-title">{t('Search portfolio','جست‌وجو در پورتفولیو')}</h1>
   <form role="search" className="results-form" onSubmit={e=>{e.preventDefault();update(input)}}>
    <label htmlFor="results-query">{t('Projects, research and public portfolio sections','پروژه‌ها، پژوهش‌ها و بخش‌های عمومی')}</label>
    <div><input id="results-query" name="q" type="search" maxLength={160} value={input} onChange={e=>setInput(e.target.value)} autoComplete="off"/><button type="submit">{t('Search','جست‌وجو')}</button></div>
   </form>
   <div role="status" className="results-status" aria-live="polite">
   {load==='loading'?t('Loading the public index…','در حال بارگذاری فهرست عمومی…'):load==='error'?t('The public index could not be loaded.','بارگذاری فهرست عمومی ناموفق بود.'):normalize(query).length<2?t('Enter at least two characters.','دست‌کم دو نویسه وارد کنید.'):matches.length?t(`${matches.length} results`,`${matches.length} نتیجه`):t('No matching results. Try another term.','نتیجه‌ای یافت نشد. عبارت دیگری را امتحان کنید.')}
   </div>
   {load==='error'&&<button type="button" className="results-retry" onClick={()=>setRetry(x=>x+1)}>{t('Retry','تلاش دوباره')}</button>}
   {load==='ready'&&matches.length>0&&<ol className="results-list">{matches.map(item=><li key={item.key}><a href={'../?'+home+'#'+item.key}><span>{rtl?item.fa:item.en}</span><small>{searchTabs[item.tab][rtl?1:0]}</small></a></li>)}</ol>}
  </section>
 </main>
}
