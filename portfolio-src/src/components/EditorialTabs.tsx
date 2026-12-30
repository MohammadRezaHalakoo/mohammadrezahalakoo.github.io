import ResearchMetric from './ResearchMetric';
import React,{useEffect,useState} from 'react';
import {ConfigProvider,Tabs,theme} from 'antd';
import type {TabsProps} from 'antd';
type Panel={key:string;en:string;fa:string;html:string};
type Props={panels:Panel[]};
import {icons} from './portfolioNav';
import {collectSearch,resultTab} from './portfolio-search';
function Glyph({name}:{name:string}){
 return <svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{(icons[name]||[]).map((d,i)=><path key={i} d={d}/>)}</svg>;
}
const links:Record<string,string>={work:'work',about:'about','project-lab':'project-lab',research:'research',method:'method','learning-apps':'learning-apps','ashegh-flow':'work','ashegh-flow-academy':'work'};
export default function EditorialTabs({panels}:Props){
 const [active,setActive]=useState('work');
 const [fa,setFa]=useState(false);
 const [light,setLight]=useState(false);
 useEffect(()=>{
  const sync=()=>{setFa(document.documentElement.lang==='fa');setLight(document.body.dataset.theme==='light');};
  const go=()=>{let id:string;try{id=decodeURIComponent(location.hash.slice(1))}catch{return}const targetTab=resultTab(id);if(targetTab){setActive(targetTab);requestAnimationFrame(()=>requestAnimationFrame(()=>{collectSearch(document,true);const target=document.querySelector<HTMLElement>('[data-search-key='+JSON.stringify(id)+']');if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({block:'center',behavior:'auto'})}else document.getElementById(targetTab)?.scrollIntoView({block:'start'})}));return}if(links[id]){setActive(links[id]); requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start'})));}};
  const observer=new MutationObserver(sync);observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});observer.observe(document.body,{attributes:true,attributeFilter:['data-theme']});
  sync();go();
  const href=(event:MouseEvent)=>{const a=(event.target as Element)?.closest('a[href^="#"]');const id=a?.getAttribute('href')?.slice(1);if(id&&links[id]){event.preventDefault();history.pushState(null,'','#'+id);go();}};
  const onSearch=(e:Event)=>{const d=(e as CustomEvent).detail;if(!d||!links[d.tab]||typeof d.key!=='string')return;setActive(d.tab);history.pushState(null,'','#'+d.tab);requestAnimationFrame(()=>requestAnimationFrame(()=>{const target=document.querySelector<HTMLElement>('[data-search-key='+JSON.stringify(d.key)+']')||document.getElementById(d.tab);if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}}))};
  document.addEventListener('click',href);window.addEventListener('hashchange',go);window.addEventListener('popstate',go);window.addEventListener('portfolio-search-select',onSearch);
  return ()=>{observer.disconnect();document.removeEventListener('click',href);window.removeEventListener('hashchange',go);window.removeEventListener('popstate',go);window.removeEventListener('portfolio-search-select',onSearch);};
 },[]);
 const items:TabsProps['items']=panels.map(p=>({key:p.key,label:<span className="editorial-tab-label"><Glyph name={p.key}/><span lang="en">{p.en}</span><span lang="fa">{p.fa}</span></span>,children:p.key==='research'?<ResearchMetricPanel html={p.html}/>:<div className="editorial-panel" dangerouslySetInnerHTML={{__html:p.html}}/>,forceRender:true}));
 return <ConfigProvider direction={fa?'rtl':'ltr'} theme={{algorithm:light?theme.defaultAlgorithm:theme.darkAlgorithm,token:{colorPrimary:light?'#165d58':'#93e3d3',fontFamily:fa?'"Portfolio Estedad", Tahoma,Arial,sans-serif':'system-ui, sans-serif',borderRadius:3,colorBgContainer:light?'#f8f6f0':'#101917',colorText:light?'#142924':'#e6f4ee'}}}>
  <div className="editorial-tab-shell" data-editorial-antd="6.7.5"><Tabs activeKey={active} onChange={(key)=>{setActive(key);history.pushState(null,'','#'+key);if(window.innerWidth<=767)requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById(key)?.scrollIntoView({block:'start'})));}} items={items} animated={false} tabBarGutter={24} destroyOnHidden={false} id="editorial-portfolio-tabs"/></div>
 </ConfigProvider>;
}

// The existing source fragment retains its section, heading and research articles in SSR. Insert the verified chart after the introduction.
function ResearchMetricPanel({html}:{html:string}){
 const start=html.indexOf('<div class="sec-head">'),middle=html.indexOf('<div class="research">'),end=html.lastIndexOf('</section>');
 if(start<0||middle<start||end<middle)return <div className="editorial-panel" dangerouslySetInnerHTML={{__html:html}}/>;
 return <div className="editorial-panel"><section id="research" className="section" tabIndex={-1}><div dangerouslySetInnerHTML={{__html:html.slice(start,middle)}}/><ResearchMetric/><div dangerouslySetInnerHTML={{__html:html.slice(middle,end)}}/></section></div>;
}
