import React,{useEffect,useState} from 'react';
import SiteGuide from './SiteGuide';
import type{Language,Source}from './site-guide-engine';
const docs:Source[]=[
{id:'about',title:{fa:'درباره من',en:'About'},detail:{fa:'بخش درباره من معرفی مهندسی تحقیق و توسعه هوش مصنوعی، علایق پژوهشی و مهارت‌های عمومی را دارد.',en:'About introduces AI research and development, research interests and public skills.'},tags:['about','درباره','درباره من','معرفی','مهارت','skills'],href:'#about'},
{id:'work',title:{fa:'پروژه‌ها',en:'Work'},detail:{fa:'بخش پروژه‌ها، اطلس ابزارهای AI، نمونه‌های آموزشی و پروژه‌های عمومی مهندسی هوش مصنوعی را معرفی می‌کند.',en:'Work introduces the AI Tool Atlas, educational projects and public AI engineering case studies.'},tags:['work','پروژه ها','پروژه','portfolio'],href:'#work'},
{id:'lab',title:{fa:'آزمایشگاه',en:'Project Lab'},detail:{fa:'آزمایشگاه شامل نمونه‌های کوچک تعاملی، سازنده فاکتور و آزمایشگاه آموزشی ERP است.',en:'Project Lab contains small interactive applications, the invoice builder and the ERP learning lab.'},tags:['lab','آزمایشگاه','project lab','فاکتور','invoice'],href:'#project-lab'},
{id:'research',title:{fa:'پژوهش',en:'Research'},detail:{fa:'در بخش پژوهش موضوع‌های تشخیص گفتار فارسی، مدل‌های زبانی بهینه و مهندسی هارنس معرفی شده‌اند. نتیجه ارزیابی، همراه منبع و محدودیت ارائه می‌شود.',en:'Research covers Persian speech recognition, efficient language models and harness engineering, with source and evaluation limitations.'},tags:['research','پژوهش','ویسپر','whisper','asr','harness','هارنس','مدل زبانی'],href:'#research'},
{id:'atlas',title:{fa:'اطلس ابزارها',en:'AI Tool Atlas'},detail:{fa:'اطلس عمومی بخشی از پروژه‌هاست و به کشف و دسته‌بندی ابزارهای هوش مصنوعی کمک می‌کند.',en:'The public AI Tool Atlas is a portfolio project for discovering and categorizing AI tools.'},tags:['atlas','اطلس','اطلس ابزارها','tool atlas'],href:'/ashegh-ai-tool-atlas-/'},
{id:'erp',title:{fa:'آزمایشگاه یادگیری ERP',en:'ERP Learning Lab'},detail:{fa:'آزمایشگاه عمومی ERP یک محیط یادگیری تعاملی آموزشی با نمونه‌های نمایشی است. اطلاعات داخلی شرکت در آن ارائه نمی‌شود.',en:'ERP Learning Lab is a public interactive training demonstration. It does not expose internal company information.'},tags:['erp','آموزش erp','erp learning lab'],href:'/projects/erp-learning-lab/'},
{id:'aiacademy',title:{fa:'آکادمی هوش مصنوعی',en:'Halakoo AI Academy'},detail:{fa:'آکادمی عمومی هلاکو مسیر آموزشی هوش مصنوعی را معرفی می‌کند.',en:'The public Halakoo AI Academy presents a structured AI learning path.'},tags:['ai academy','آکادمی هوش مصنوعی','آکادمی هلاکو'],href:'/trust-intelligence-academy-pages/'},
{id:'trade',title:{fa:'آکادمی ترید',en:'Ashegh Flow Academy'},detail:{fa:'آکادمی عمومی ترید یک مسیر آموزشی است و توصیه یا سیگنال معامله زنده ارائه نمی‌کند.',en:'The public Ashegh Flow Academy is an educational resource, not live trading signals or recommendations.'},tags:['trade academy','آکادمی ترید','ashegh flow academy'],href:'/ashegh-flow-academy/'},
{id:'method',title:{fa:'روش کار',en:'Method'},detail:{fa:'بخش روش کار توضیح می‌دهد چگونه سؤال پژوهشی به شواهد، ارزیابی و تصمیم مهندسی تبدیل می‌شود.',en:'Method describes moving from questions to evidence and engineering decisions.'},tags:['method','روش کار','فرایند پژوهش'],href:'#method'},
{id:'learning',title:{fa:'یادگیری',en:'Learning'},detail:{fa:'بخش یادگیری آرشیو عمومی کتاب و ابزارهای مطالعه را معرفی می‌کند.',en:'Learning introduces the public reading archive and learning tools.'},tags:['learning','یادگیری','کتاب','book','مطالعه'],href:'#learning-apps'}
];
export default function PortfolioGuide(){
 const [lang,setLang]=useState<Language>('en');
 useEffect(()=>{const sync=()=>setLang(document.documentElement.lang==='fa'?'fa':'en');const o=new MutationObserver(sync);o.observe(document.documentElement,{attributes:true,attributeFilter:['lang','dir']});sync();return()=>o.disconnect()},[]);
 return <SiteGuide docs={docs} language={lang} brand="MohammadReza Halakoo"/>;
}
