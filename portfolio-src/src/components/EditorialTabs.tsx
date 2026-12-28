import ResearchMetric from './ResearchMetric';
import React,{useEffect,useState} from 'react';
import {ConfigProvider,Tabs,theme} from 'antd';
import type {TabsProps} from 'antd';
type Panel={key:string;en:string;fa:string;html:string};
type Props={panels:Panel[]};
const icons:Record<string,string[]>={
 about:['M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z','M4 20v-2a6 6 0 0 1 6-6h4a6 6 0 0 1 6 6v2'],
 work:['M3 7h18v13H3z','M8 7V4h8v3','M3 13h18','M10 13v2h4v-2'],
 'project-lab':['M9 3h6','M10 3v6L4.5 18a2 2 0 0 0 1.7 3h11.6a2 2 0 0 0 1.7-3L14 9V3','M8 15h8'],
 research:['M5 3h10l4 4v14H5z','M14 3v5h5','M8 12h8','M8 16h6'],
 method:['M4 6h4v4H4z','M16 14h4v4h-4z','M16 4h4v4h-4z','M8 8h4v8h4','M12 8V6h4'],
 'learning-apps':['M3 5a8 8 0 0 1 9 2v14a8 8 0 0 0-9-2z','M21 5a8 8 0 0 0-9 2v14a8 8 0 0 1 9-2z']
};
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
  const go=()=>{let id=decodeURIComponent(location.hash.slice(1)); if(links[id]){setActive(links[id]); requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById(id)?.scrollIntoView({block:'start'})));}};
  const observer=new MutationObserver(sync);observer.observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});observer.observe(document.body,{attributes:true,attributeFilter:['data-theme']});
  sync();go();
  const href=(event:MouseEvent)=>{const a=(event.target as Element)?.closest('a[href^="#"]');const id=a?.getAttribute('href')?.slice(1);if(id&&links[id]){event.preventDefault();history.pushState(null,'','#'+id);go();}};
  const onSearch=(e:Event)=>{const d=(e as CustomEvent).detail;if(!d||!links[d.tab]||typeof d.key!=='string')return;setActive(d.tab);history.pushState(null,'','#'+d.tab);requestAnimationFrame(()=>requestAnimationFrame(()=>{const target=document.querySelector<HTMLElement>('[data-search-key='+JSON.stringify(d.key)+']')||document.getElementById(d.tab);if(target){target.setAttribute('tabindex','-1');target.focus({preventScroll:true});target.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}}))};
  document.addEventListener('click',href);window.addEventListener('hashchange',go);window.addEventListener('popstate',go);window.addEventListener('portfolio-search-select',onSearch);
  return ()=>{observer.disconnect();document.removeEventListener('click',href);window.removeEventListener('hashchange',go);window.removeEventListener('popstate',go);window.removeEventListener('portfolio-search-select',onSearch);};
 },[]);
 const items:TabsProps['items']=panels.map(p=>({key:p.key,label:<span className="editorial-tab-label"><Glyph name={p.key}/><span lang="en">{p.en}</span><span lang="fa">{p.fa}</span></span>,children:p.key==='research'?<ResearchMetricPanel html={p.html}/>:<div className="editorial-panel" dangerouslySetInnerHTML={{__html:p.html}}/>,forceRender:true}));
 return <ConfigProvider direction={fa?'rtl':'ltr'} theme={{algorithm:light?theme.defaultAlgorithm:theme.darkAlgorithm,token:{colorPrimary:light?'#165d58':'#93e3d3',fontFamily:fa?'"Portfolio Estedad", Tahoma,Arial,sans-serif':'system-ui, sans-serif',borderRadius:3,colorBgContainer:light?'#f8f6f0':'#101917',colorText:light?'#142924':'#e6f4ee'}}}>
  <div className="editorial-tab-shell" data-editorial-antd="6.7.5"><Tabs activeKey={active} onChange={(key)=>{setActive(key);history.pushState(null,'','#'+key);if(window.innerWidth<=580)requestAnimationFrame(()=>requestAnimationFrame(()=>document.getElementById(key)?.scrollIntoView({block:'start'})));}} items={items} animated={false} tabBarGutter={24} destroyOnHidden={false} id="editorial-portfolio-tabs"/></div>
 </ConfigProvider>;
}

// The existing source fragment retains its section, heading and research articles in SSR. Insert the verified chart after the introduction.
function ResearchMetricPanel({html}:{html:string}){
 const start=html.indexOf('<div class="sec-head">'),middle=html.indexOf('<div class="research">'),end=html.lastIndexOf('</section>');
 if(start<0||middle<start||end<middle)return <div className="editorial-panel" dangerouslySetInnerHTML={{__html:html}}/>;
 return <div className="editorial-panel"><section id="research" className="section" tabIndex={-1}><div dangerouslySetInnerHTML={{__html:html.slice(start,middle)}}/><ResearchMetric/><div dangerouslySetInnerHTML={{__html:html.slice(middle,end)}}/></section></div>;
}
