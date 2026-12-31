import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {chromium} from 'playwright';
const root=path.resolve('..');
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.mp4':'video/mp4','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{try{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname));if(fs.statSync(f).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))}catch{res.statusCode=404;res.end('not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port,url=origin+'/projects/erp-learning-lab/';
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
try {
 const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errors=[],outside=[],voice=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(r.url().includes('/voice/tinyasr/'))voice.push(r.url())});
 await p.route('**/*',r=>{if(r.request().url().startsWith(origin)||/^(data:|blob:)/.test(r.request().url()))return r.continue();outside.push(r.request().url());return r.abort()});
 await p.addInitScript(()=>{window.micCalls=0;if(navigator.mediaDevices)navigator.mediaDevices.getUserMedia=()=>{window.micCalls++;throw Error('capture prohibited in search QA')}});
 const matches=()=>p.locator('.erp-results-list li'),ready=()=>matches().first().waitFor();
 await p.goto(url);await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));
 const box=p.locator('#find');await box.fill('سند');await p.locator('.lesson-card').first().waitFor();
 const expected=await p.locator('.lesson-card .lesson-copy b').allTextContents();assert.equal(expected.length,10);
 await box.press('Enter');await p.waitForURL('**/search/?*');await ready();assert.deepEqual(await p.locator('.erp-results-list a strong').allTextContents(),expected);
 await p.locator('.erp-results-list a').first().click();await p.waitForFunction(()=>document.activeElement?.matches('.lesson-hero h1'));assert.equal(await p.locator('.lesson-hero h1').innerText(),expected[0]);assert.ok(p.url().endsWith('#lesson-erp-1'));
 await p.goBack();await ready();await p.goBack();await p.waitForFunction(()=>document.querySelector('#find').value==='سند'&&document.querySelectorAll('.lesson-card').length===10);
 await box.fill('');assert.equal(await p.locator('.lesson-card').count(),0);await p.reload();await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));assert.equal(await box.inputValue(),'');
 await box.fill('Access');await p.locator('.erp-all-results').click();await ready();assert.ok(p.url().includes('q=Access'));
 for(const width of [320,390,768,1280])for(const lang of ['fa','en'])for(const theme of ['day','night']){
  await p.setViewportSize({width,height:844});await p.goto(url+'search/?'+new URLSearchParams({q:lang==='fa'?'سند':'Access',lang,theme}));await ready();assert.ok(await matches().count()>0);if(lang==='fa')assert.equal(await matches().count(),10);
  assert.equal(await p.evaluate(()=>document.documentElement.dir),lang==='fa'?'rtl':'ltr');assert.equal(await p.evaluate(()=>document.documentElement.dataset.erpTheme),theme);
  assert.equal(await p.evaluate(()=>parseFloat(getComputedStyle(document.querySelector('main')).paddingLeft)),width<=768?12:24);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
  const menu=p.locator('.erp-results-menu'),settings=p.locator('.erp-results-settings');assert.equal(await p.locator('.erp-results-brand img').count(),1);assert.equal(await p.locator('.erp-results-nav a').count(),5);if(width<=768){assert(!(await settings.isVisible()));await menu.click();assert(await settings.isVisible());await p.keyboard.press('Escape');assert(!(await settings.isVisible()));await menu.click();}
  assert.ok(await p.locator('main :is(button,input,a)').evaluateAll(es=>es.filter(e=>e.getClientRects().length).every(e=>{e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44&&e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})));
  if(width===390||width===1280){await p.addScriptTag({path:'node_modules/axe-core/axe.min.js'});const violations=await p.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));assert.deepEqual(violations,[]);}
  if(width<=768){await menu.focus();await p.keyboard.press('Escape');assert(!(await settings.isVisible()));assert(await menu.evaluate(e=>e===document.activeElement));}
  assert.equal(await p.evaluate(()=>window.micCalls),0);
 }
 await p.goto(url+'search/?lang=en');await p.locator('.erp-results-status').getByText('Enter a search term.').waitFor();
 await p.locator('#erp-results-query').fill('zz_no_result_98');await p.locator('#erp-results-query').press('Enter');await p.locator('.erp-results-status').getByText('No matching lesson.').waitFor();
 await p.locator('#erp-results-query').fill('<img src=x onerror=alert(1)>');await p.locator('#erp-results-query').press('Enter');assert.equal(await p.locator('img[src=x]').count(),0);
 await p.goto(url+'search/?'+new URLSearchParams({q:'Goods receipt and issue',lang:'en',theme:'night'}));await ready();assert.equal(await matches().count(),1);await p.locator('.erp-results-list a').click();await p.waitForFunction(()=>document.activeElement?.matches('.lesson-hero h1'));assert.ok(p.url().endsWith('#lesson-erp-7'));assert.equal(await p.locator('.lesson-hero h1').innerText(),'رسید و خروج موجودی');assert.equal(await p.evaluate(()=>document.documentElement.dir),'ltr');assert.equal(await p.evaluate(()=>document.documentElement.dataset.erpTheme),'night');
 await p.locator('.voice-mic').click();await p.locator('#erp-voice-search-panel').waitFor();await p.keyboard.press('Escape');await p.locator('#erp-voice-search-panel').waitFor({state:'hidden'});assert.equal(await p.evaluate(()=>window.micCalls),0);
 assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);assert.deepEqual(voice,[]);
 const nojs=await browser.newPage({viewport:{width:390,height:844},javaScriptEnabled:false});await nojs.goto(url+'search/');assert(await nojs.locator('.erp-results-brand img').evaluate(i=>i.complete&&i.naturalWidth>0));assert.equal(await nojs.locator('.erp-results-nav a').count(),5);assert(!(await nojs.locator('.erp-results-menu').isVisible()));assert.match(await nojs.locator('noscript').innerText(),/Search needs JavaScript/);assert.equal(await nojs.locator('meta[name=robots]').getAttribute('content'),'noindex,follow');assert.equal(await nojs.evaluate(()=>document.documentElement.scrollWidth),390);await nojs.close();
 const firstPaint=await browser.newPage({viewport:{width:390,height:844}});await firstPaint.addInitScript(()=>{Storage.prototype.getItem=()=>{throw Error('blocked storage')}});await firstPaint.route('**/portfolio-astro-assets/*.js',r=>r.abort());await firstPaint.goto(url+'search/?q=Access&lang=en',{waitUntil:'domcontentloaded'});assert.equal(await firstPaint.locator('html').getAttribute('lang'),'en');assert.equal(await firstPaint.locator('html').getAttribute('data-erp-theme'),'day');assert.equal(await firstPaint.locator('#erp-results-title').innerText(),'Search ERP lessons');assert.match(await firstPaint.locator('.erp-results-brand').innerText(),/Independent academy/);assert.equal(await firstPaint.locator('.erp-results-nav a').first().innerText(),'Home');assert(!(await firstPaint.locator('.erp-results-menu').isVisible()));await firstPaint.close();
 console.log('PASS ERP standalone search 16 layouts, exact inline parity, deep focus, back/clear, empty, no-match, literal text and voice privacy');
}finally{await browser.close();server.close()}
