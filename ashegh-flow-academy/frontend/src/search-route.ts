import {boundedQuery,searchParams,type SearchLang,type SearchTheme} from './search-index';
import './search-bridge.css';
const input=document.querySelector<HTMLInputElement>('#search'),disclosure=document.querySelector<HTMLDetailsElement>('#af-chapter-disclosure'),panel=document.querySelector<HTMLElement>('.af-chapter-disclosure .panel-head');
if(input&&disclosure&&panel){
 const lang:SearchLang=document.documentElement.lang==='en'?'en':'fa';
 const theme=():SearchTheme=>document.body.dataset.theme==='dark'?'dark':'light';
 input.maxLength=160;
 const action=document.createElement('button');action.type='button';action.id='af-search-submit';action.className='af-search-submit';action.textContent=lang==='fa'?'همه نتایج ↗':'All results ↗';action.hidden=true;panel.append(action);
 const sync=()=>{action.hidden=!boundedQuery(input.value);const u=new URL(location.href);if(u.searchParams.has('q')){if(boundedQuery(input.value))u.searchParams.set('q',boundedQuery(input.value));else u.searchParams.delete('q');history.replaceState(null,'',u)}};
 const submit=()=>{if(!boundedQuery(input.value))return;const p=searchParams(input.value,lang,theme()),u=new URL(location.href);u.searchParams.delete('chapter');u.searchParams.set('q',p.get('q')!);u.searchParams.set('theme',theme());history.replaceState(null,'',u);location.assign(new URL('search/?'+p,location.href).href)};
 input.addEventListener('input',sync);input.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();submit()}});action.addEventListener('click',submit);
 let restored=false;
 const restore=()=>{
  const p=new URLSearchParams(location.search),desired=p.get('theme');if((desired==='light'||desired==='dark')&&theme()!==desired)document.getElementById('theme')?.click();
  const chapter=p.get('chapter'),q=boundedQuery(p.get('q')||'');
  if(chapter&&/^(?:[1-9]|1[0-2])$/.test(chapter)){
   document.querySelector<HTMLButtonElement>('#app-rail [data-mode="learn"]')?.click();input.value='';input.dispatchEvent(new Event('input',{bubbles:true}));
   document.querySelector<HTMLButtonElement>('#chapters [data-ch="'+chapter+'"]')?.click();
   disclosure.open=false;requestAnimationFrame(()=>document.getElementById('workspace')?.focus({preventScroll:true}));
  }else if(q){document.querySelector<HTMLButtonElement>('#app-rail [data-mode="learn"]')?.click();disclosure.open=true;input.value=q;input.dispatchEvent(new Event('input',{bubbles:true}));}
  sync();restored=true;
 };
 restore();window.addEventListener('pageshow',e=>{if(e.persisted||!restored)restore()});
 // Explicit subsequent navigation owns the view; do not reopen stale search/deep-link state on reload.
 document.addEventListener('click',e=>{if(!e.isTrusted||!(e.target instanceof Element))return;const u=new URL(location.href);if(e.target.closest('#theme')){u.searchParams.set('theme',theme());history.replaceState(null,'',u);return}if(e.target.closest('[data-mode],[data-view],[data-ch],[data-open-ch],[data-af-quick]')&&(u.searchParams.has('chapter')||u.searchParams.has('q'))){u.searchParams.delete('chapter');u.searchParams.delete('q');history.replaceState(null,'',u)}});
}
