import React from 'react';import{createRoot}from'react-dom/client';
import SiteGuide from './SiteGuide';import type{Language,Source}from'./siteGuideEngine';
type Lesson={title:string;concept:string};type Chapter={id:number;title:string;en:string;summary:string;sub:Lesson[]};
const aliases:Record<number,string[]>={1:['auction','حراج','ماهیت قیمت'],2:['candlestick','کندل','price action','پرایس اکشن'],3:['market structure','ساختار بازار'],4:['liquidity','نقدینگی','bsl','ssl'],5:['displacement','order block','اوردر بلاک'],6:['vwap','avwap','میانگین وزنی'],7:['volume profile','پروفایل حجم','poc','value area'],8:['order flow','دلتا','footprint','جریان سفارش'],9:['opening range','orb','محدوده بازگشایی'],10:['research methods','روش پژوهش','فرضیه'],11:['risk','ریسک','امید ریاضی','walk forward'],12:['journal','ژورنال','مرور جامع']};
const lessonAliases:Record<string,string[]>={'3-3':['bos','choch','mss','شکست ساختاری'],'4-2':['sweep','سویپ'],'5-2':['fvg','شکاف ارزش منصفانه'],'8-2':['delta','cvd'],'12-2':['mazaneh','مظنه','xauusd']};
export function sources(chapters:Chapter[],language:Language):Source[]{
 if(chapters.length!==12||chapters.some(c=>c.sub.length!==3||!Number.isInteger(c.id)))return [];
 return chapters.flatMap(c=>{const title={fa:c.title,en:c.title},summary={fa:c.summary,en:c.summary};return [
 {id:'ch-'+c.id,title,detail:summary,tags:[c.title,c.en,...(aliases[c.id]??[])],href:'#learning'},
 ...c.sub.map((s,i)=>({id:'ls-'+c.id+'-'+(i+1),title:{fa:s.title,en:s.title},detail:{fa:s.concept,en:s.concept},tags:[s.title,...(lessonAliases[c.id+'-'+(i+1)]??[])],href:'#learning'}))]
 });
}
export function mountGuide(host:HTMLElement){
 const lang:Language=document.documentElement.lang==='en'?'en':'fa';
 const chapters=(window as Window&{CURRICULUM?:Chapter[]}).CURRICULUM??[];
 const docs=sources(chapters,lang);
 function navigate(source:Source){
  const m=/^(?:ch|ls)-(\d+)(?:-\d+)?$/.exec(source.id);if(!m)return;
  // Delegate to the existing public chapter navigation; never bypass mastery locks.
  const tile=document.querySelector<HTMLButtonElement>('#course-library [data-open-ch="'+Number(m[1])+'"]');
  tile?.click();
 }
 createRoot(host).render(<SiteGuide docs={docs} language={lang} brand="Ashegh Flow Academy" initialOpen onNavigate={navigate}/>);
}
