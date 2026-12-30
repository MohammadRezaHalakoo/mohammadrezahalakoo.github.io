import {readFileSync,writeFileSync} from 'node:fs';
import {renderPage,renderSearch} from '../.prerender/page.mjs';
const path=new URL('../dist/index.html',import.meta.url),html=readFileSync(path,'utf8');
const anchor='<div id="root"></div>';
if(html.split(anchor).length!==2)throw Error('Missing unique SSR root');
const responsiveGuideStyle="<style id=\"agent-lab-responsive-guide-contract\">/* Owner-scoped tablet boundary and compact accessible guide controls. */@media (max-width:768px){.app main,.app .topbar{padding-inline:12px}}.lab-guide .guide-opener,.guide-panel .guide-close,.guide-panel .guide-chips button,.guide-panel .guide-reset,.guide-panel .guide-form button[type=\"submit\"]{min-width:44px;min-height:44px}.guide-panel .guide-close{flex:none}</style>";
if(html.split('</head>').length!==2)throw Error('Missing unique head');
const markup=renderPage();
if(!markup.includes('<h1'))throw Error('SSR home is missing content');
writeFileSync(path,html.replace('</head>',responsiveGuideStyle+'</head>').replace(anchor,'<div id="root" data-prerender="home">'+markup+'</div><noscript><p>برای اجرای آزمایش و کار با ابزارهای تعاملی، جاوااسکریپت مرورگر را فعال کنید.</p></noscript>'));

const searchPath=new URL('../dist/search/index.html',import.meta.url),searchHtml=readFileSync(searchPath,'utf8');
if(searchHtml.split(anchor).length!==2)throw Error('Missing unique SSR search root');
writeFileSync(searchPath,searchHtml.replace(anchor,'<div id="root" data-prerender="search">'+renderSearch()+'</div><noscript><p>برای جستجو جاوااسکریپت لازم است. Search needs JavaScript. <a href="../">Agent Lab</a></p></noscript>'));
