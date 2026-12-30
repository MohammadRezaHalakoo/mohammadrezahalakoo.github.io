import React from 'react';
import {renderToString} from 'react-dom/server';
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
import {SearchResults} from './SearchResults';
import {validIndex,type SearchIndex} from './search-index';
const root=process.env.AF_SITE_ROOT||'..';
function titles(file:string){
 const box={window:{CURRICULUM:[] as {id:number;title:string;en:string;sub:{title:string}[]}[]}};
 runInNewContext(readFileSync(root+'/'+file,'utf8'),box);
 return box.window.CURRICULUM.map(c=>({id:c.id,title:c.title,en:c.en,sub:c.sub.map(s=>s.title)}));
}
const index:SearchIndex={fa:titles('curriculum.js'),en:titles('curriculum.en.js')};
if(!validIndex(index))throw Error('Expected 12 chapters × three original sublesson titles per locale');
const indexText=JSON.stringify(index).replace(/</g,'\\u003c');
const html='<!doctype html><html lang="fa" dir="rtl" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,follow"><meta name="referrer" content="same-origin"><script>const p=new URLSearchParams(location.search);if(p.get("lang")==="en"){document.documentElement.lang="en";document.documentElement.dir="ltr"}if(p.get("theme")==="dark")document.documentElement.dataset.theme="dark"</script><title>نتایج جستجو | Ashegh Flow Academy</title><link rel="canonical" href="https://mohammadrezahalakoo.github.io/ashegh-flow-academy/search/"><link rel="icon" href="../assets/brand-flow.svg" type="image/svg+xml"><link rel="stylesheet" href="../typography.css"><link rel="stylesheet" href="assets/results.css?v=1"></head><body><div id="af-search-root" data-prerender="search">'+renderToString(<SearchResults index={index}/>)+'</div><script type="application/json" id="af-search-index">'+indexText+'</script><script type="module" src="assets/results.js?v=1"></script><noscript><p>برای جستجو جاوااسکریپت لازم است. Search needs JavaScript. <a href="../">Ashegh Flow Academy</a></p></noscript></body></html>\n';
mkdirSync(root+'/search',{recursive:true});writeFileSync(root+'/search/index.html',html);
