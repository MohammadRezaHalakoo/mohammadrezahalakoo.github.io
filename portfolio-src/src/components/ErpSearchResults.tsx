import {useEffect,useMemo,useRef,useState} from 'react';
import {boundedErpQuery,chapters,erpSearchParams,lessons,matches,norm} from './public-erp-curriculum';
type Lang='fa'|'en';type Theme='day'|'night';
const navIcons:Record<string,string>={home:'M3 10 12 3 21 10v10h-6v-6H9v6H3Z',chapters:'M4 5h7v15H4z M13 5h7v15h-7z M7 9h1 M16 9h1',study:'M4 5h16v14H4z M10 9l5 3-5 3z',motion:'M3 15c3-10 5 10 9 0s6-8 9-3',review:'M6 4h12v10H6z M4 8v12h12 M10 8l2 2 4-4',menu:'M4 6h16M4 12h16M4 18h16',moon:'M20.9 13A9 9 0 1 1 11 3.1a9 9 0 1 0 9.9 9.9Z',sun:'M12 2v2m0 16v2M2 12h2m16 0h2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0'};
function SearchNavIcon({name}:{name:string}){return <svg viewBox="0 0 24 24" aria-hidden="true" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round"><path d={navIcons[name]}/></svg>}

function ShellText({fa,en}:{fa:string,en:string}){return <><span className="erp-shell-fa" lang="fa">{fa}</span><span className="erp-shell-en" lang="en">{en}</span></>}
export default function ErpSearchResults(){
 const [lang,setLang]=useState<Lang>('fa'),[theme,setTheme]=useState<Theme>('day'),[input,setInput]=useState(''),[query,setQuery]=useState(''),[initialized,setInitialized]=useState(false);
 const [settingsOpen,setSettingsOpen]=useState(false),menu=useRef<HTMLButtonElement>(null);
 const closeSettings=()=>{setSettingsOpen(false);if(matchMedia('(max-width:768px)').matches)requestAnimationFrame(()=>menu.current?.focus())};
 const t=(fa:string,en:string)=>lang==='fa'?fa:en;
 useEffect(()=>{
  const sync=()=>{const p=new URLSearchParams(location.search),q=boundedErpQuery(p.get('q')||''),r=p.get('theme');setLang(p.get('lang')==='en'?'en':'fa');setTheme(r==='day'||r==='night'?r:document.documentElement.dataset.erpTheme==='night'?'night':'day');setInput(q);setQuery(q);setSettingsOpen(false);setInitialized(true)};
  sync();window.addEventListener('popstate',sync);return()=>window.removeEventListener('popstate',sync);
 },[]);
 useEffect(()=>{if(!initialized)return;document.documentElement.lang=lang;document.documentElement.dir=lang==='fa'?'rtl':'ltr';document.documentElement.dataset.erpTheme=theme;document.title=t('نتایج جستجو | آکادمی ERP','Search results | ERP Learning Lab');try{localStorage.setItem('erp-public-theme',theme)}catch{}},[lang,theme,initialized]);
 useEffect(()=>{const media=matchMedia('(max-width:768px)'),reset=()=>setSettingsOpen(false);media.addEventListener('change',reset);return()=>media.removeEventListener('change',reset)},[]);
 const results=useMemo(()=>norm(query)?lessons.filter(x=>matches(x,query)).sort((a,b)=>a.chapter-b.chapter):[],[query]);
 const update=(value:string,l=lang,r=theme)=>{const q=boundedErpQuery(value);history.pushState(null,'','?'+erpSearchParams(q,l,r));setInput(q);setQuery(q);setLang(l);setTheme(r)};
 const home=new URLSearchParams({lang,theme});
 return <main className="erp-results-page" id="main">
 <header className="erp-results-header" onKeyDown={e=>{if(e.key==='Escape'&&settingsOpen){e.preventDefault();closeSettings()}}}><a className="erp-results-home erp-results-brand" href={'../?'+home}><img src="../brand-mark.svg" width={32} height={32} alt=""/><span><strong>ERP Learning Lab</strong><small><ShellText fa="آکادمی مستقل · محمدرضا هلاکو" en="Independent academy · MohammadReza Halakoo"/></small></span></a><button type="button" ref={menu} hidden={!initialized} className="erp-results-menu" aria-controls="erp-results-display-settings" aria-expanded={settingsOpen} aria-label={t('تنظیمات نمایش','Display settings')} onClick={()=>setSettingsOpen(!settingsOpen)}><SearchNavIcon name="menu"/></button><div className="erp-results-settings" id="erp-results-display-settings" data-open={settingsOpen} role="group" aria-label={t('تنظیمات نمایش','Display settings')}><button type="button" hidden={!initialized} onClick={()=>{update(query,lang==='fa'?'en':'fa');closeSettings()}} aria-label={t('EN — تغییر زبان به انگلیسی','فا — Switch to Persian')}>{lang==='fa'?'EN':'فا'}</button><button type="button" className="erp-results-theme" hidden={!initialized} onClick={()=>{update(query,lang,theme==='day'?'night':'day');closeSettings()}} aria-pressed={theme==='night'} aria-label={theme==='night'?t('حالت روشن','Switch to day theme'):t('حالت تیره','Switch to night theme')}><SearchNavIcon name={theme==='night'?'sun':'moon'}/></button></div></header>
 <nav className="erp-results-nav" aria-label={t('آزمایشگاه یادگیری ERP','ERP learning lab navigation')}>{[['home','خانه','Home','home'],['chapters','فصل‌ها','Chapters','chapters'],['study','مطالعه','Study','lesson-erp-1'],['motion','موشن','Motion','motion'],['review','مرور','Review','review']].map(([key,fa,en,hash])=><a key={key} href={'../?'+home+'#'+hash}><SearchNavIcon name={key}/><b><ShellText fa={fa} en={en}/></b></a>)}</nav>
 <section className="erp-results-body" aria-labelledby="erp-results-title">
 <h1 id="erp-results-title"><ShellText fa="جست‌وجوی درس‌های ERP" en="Search ERP lessons"/></h1>
 <form role="search" className="erp-results-form" onSubmit={e=>{e.preventDefault();update(input)}}>
 <label htmlFor="erp-results-query"><ShellText fa="۶۱ درس عمومی · آموزش فارسی با اصطلاحات انگلیسی" en="61 public lessons · Persian instruction with English terminology"/></label>
 <div><input id="erp-results-query" name="q" type="search" maxLength={160} autoComplete="off" value={input} onChange={e=>setInput(e.target.value)}/><button type="submit"><ShellText fa="جست‌وجو" en="Search"/></button></div>
 </form>
 <div role="status" className="erp-results-status" aria-live="polite">{!initialized?<ShellText fa="در حال آماده‌سازی…" en="Preparing…"/>:!norm(query)?t('عبارتی برای جست‌وجو وارد کنید.','Enter a search term.'):results.length?t(`${results.length} درس منطبق`,`${results.length} matching lessons`):t('درس منطبق پیدا نشد.','No matching lesson.')}</div>
 {initialized&&results.length>0&&<ol className="erp-results-list">{results.map(x=><li key={x.id}><a href={'../?'+home+'#lesson-'+x.id} data-lesson-id={x.id}><strong lang={lang}>{lang==='fa'?x.title:x.en}</strong><span lang={lang==='fa'?'en':'fa'} dir={lang==='fa'?'ltr':'rtl'}>{lang==='fa'?x.en:x.title}</span><small>{x.chapter+1} · {chapters[x.chapter][lang==='fa'?0:1]}</small></a></li>)}</ol>}
 </section></main>
}
