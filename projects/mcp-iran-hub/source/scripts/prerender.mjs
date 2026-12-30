import {readFileSync,writeFileSync} from 'node:fs';
import {renderPage,renderSearch} from '../.prerender/page.mjs';
const path=new URL('../dist/index.html',import.meta.url),html=readFileSync(path,'utf8');
const anchor='<div id="root"></div>';
if(html.split(anchor).length!==2)throw Error('Missing unique SSR root');
const markup=renderPage();
if(!markup.includes('<h1'))throw Error('SSR home is missing content');
writeFileSync(path,html.replace(anchor,'<div id="root" data-prerender="home">'+markup+'</div><noscript><p>برای اجرای آزمایش و کار با ابزارهای تعاملی، جاوااسکریپت مرورگر را فعال کنید.</p></noscript>'));

const searchPath=new URL('../dist/search/index.html',import.meta.url),searchHtml=readFileSync(searchPath,'utf8');
if(searchHtml.split(anchor).length!==2)throw Error('Missing unique SSR search root');
writeFileSync(searchPath,searchHtml.replace(anchor,'<div id="root" data-prerender="search">'+renderSearch()+'</div><noscript><p>برای جستجو جاوااسکریپت لازم است. Search needs JavaScript. <a href="../">MCP ایران</a></p></noscript>'));
