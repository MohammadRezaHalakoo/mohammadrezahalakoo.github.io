import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {tabs} from '../src/catalog-search.ts';
import {directoryCSS,renderDirectory,renderGuide} from './explainer-pages.mjs';
import {renderPage,renderSearch} from '../.prerender/page.mjs';
const path=new URL('../dist/index.html',import.meta.url),html=readFileSync(path,'utf8');
const anchor='<div id="root"></div>';
if(html.split(anchor).length!==2)throw Error('Missing unique SSR root');
const responsiveGuideStyle="<style id=\"agent-lab-responsive-guide-contract\">/* Owner-scoped tablet boundary and compact accessible guide controls. */@media (max-width:768px){.app main,.app .topbar{padding-inline:12px}}.lab-guide .guide-opener,.guide-panel .guide-close,.guide-panel .guide-chips button,.guide-panel .guide-reset,.guide-panel .guide-form button[type=\"submit\"]{min-width:44px;min-height:44px}.guide-panel .guide-close{flex:none}.breadcrumbs>button,.receipt summary,.test-steps summary{min-width:44px;min-height:44px;align-content:center}.breadcrumbs>button:focus-visible{outline:3px solid #d38b37;outline-offset:3px}.rag-controls button{min-width:44px}@media(max-width:390px){.rag-controls{grid-template-columns:repeat(3,minmax(44px,1fr));gap:6px}.rag-controls output{min-height:44px;align-content:center}}</style>";
if(html.split('</head>').length!==2)throw Error('Missing unique head');
const markup=renderPage();
if(!markup.includes('<h1'))throw Error('SSR home is missing content');
if(html.split('</body>').length!==2)throw Error('Missing unique body');
writeFileSync(path,html.replace('</head>',responsiveGuideStyle+directoryCSS+'</head>').replace(anchor,'<div id="root" data-prerender="home">'+markup+'</div><noscript><p>برای اجرای آزمایش و کار با ابزارهای تعاملی، جاوااسکریپت مرورگر را فعال کنید.</p></noscript>').replace('</body>',renderDirectory()+'</body>'));
for(const id of tabs){const folder=new URL('../dist/learn/'+id+'/',import.meta.url);mkdirSync(folder,{recursive:true});writeFileSync(new URL('index.html',folder),renderGuide(id));}

const searchPath=new URL('../dist/search/index.html',import.meta.url),searchHtml=readFileSync(searchPath,'utf8');
if(searchHtml.split(anchor).length!==2)throw Error('Missing unique SSR search root');
writeFileSync(searchPath,searchHtml.replace(anchor,'<div id="root" data-prerender="search">'+renderSearch()+'</div><noscript><p>برای جستجو جاوااسکریپت لازم است. Search needs JavaScript. <a href="../">Agent Lab</a></p></noscript>'));
