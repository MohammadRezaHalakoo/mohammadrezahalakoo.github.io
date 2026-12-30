import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {chromium} from 'playwright';
const root=path.resolve('..');
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.mp4':'video/mp4','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{try{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname));if(fs.statSync(f).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))}catch{res.statusCode=404;res.end('not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
try {
 const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'}),errors=[],outside=[],voice=[];
 p.on('pageerror',e=>errors.push(e.message));p.on('request',r=>{if(r.url().includes('/voice/tinyasr/'))voice.push(r.url())});
 await p.route('**/*',r=>{if(r.request().url().startsWith(url)||/^(data:|blob:)/.test(r.request().url()))return r.continue();outside.push(r.request().url());return r.abort()});
 await p.addInitScript(()=>{window.micCalls=0;if(navigator.mediaDevices)navigator.mediaDevices.getUserMedia=()=>{window.micCalls++;throw Error('capture prohibited in search QA')}});
 const matches=()=>p.locator('.results-list li'),ready=()=>matches().first().waitFor();
 await p.goto(url+'/');await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));
 const box=p.getByRole('combobox');await box.fill('whisper');await p.getByRole('option').first().waitFor();
 const expected=await p.getByRole('option').allTextContents();
 await box.press('Enter');await p.waitForURL('**/search/?*');await ready();assert.deepEqual(await matches().allTextContents(),expected);
 await p.locator('.results-list a').first().click();await p.waitForFunction(()=>document.activeElement?.hasAttribute('data-search-key'));
 assert.equal(await p.evaluate(()=>document.activeElement.dataset.searchKey),'portfolio-result-research-1');
 await p.goBack();await ready();await p.goBack();await p.waitForFunction(()=>document.querySelector('.ant-input').value==='whisper');
 await box.fill('');await box.fill('whisper');await p.getByRole('option').first().waitFor();await box.press('ArrowDown');await box.press('Enter');await p.waitForFunction(()=>document.activeElement?.hasAttribute('data-search-key'));assert.ok(!p.url().includes('/search/'));
 for(const width of [320,390,768,1280])for(const lang of ['fa','en'])for(const theme of ['dark','light']){
  await p.setViewportSize({width,height:844});await p.goto(url+'/search/?'+new URLSearchParams({q:lang==='fa'?'ویسپر':'whisper',lang,theme}));await ready();assert.equal(await matches().count(),3);
  assert.equal(await p.evaluate(()=>document.documentElement.dir),lang==='fa'?'rtl':'ltr');assert.equal(await p.evaluate(()=>document.body.dataset.theme),theme);
  assert.equal(await p.evaluate(()=>parseFloat(getComputedStyle(document.querySelector('main')).paddingLeft)),width<=768?12:24);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
  assert.ok(await p.locator('main :is(button,input,a)').evaluateAll(es=>es.every(e=>{e.scrollIntoView({block:'center'});const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44&&e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))})));
  if(width===390||width===1280){await p.addScriptTag({path:'node_modules/axe-core/axe.min.js'});const violations=await p.evaluate(async()=>(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})));assert.deepEqual(violations,[]);}
  assert.equal(await p.evaluate(()=>window.micCalls),0);
 }
 await p.goto(url+'/search/?lang=en');await p.locator('.results-status').getByText('Enter at least two characters.').waitFor();
 await p.locator('#results-query').fill('zz_no_result_98');await p.locator('#results-query').press('Enter');await p.locator('.results-status').getByText('No matching results. Try another term.').waitFor();
 await p.locator('#results-query').fill('<img src=x onerror=alert(1)>');await p.locator('#results-query').press('Enter');assert.equal(await p.locator('img[src=x]').count(),0);
 await p.route('**/index.html',r=>r.fulfill({status:503,body:'unavailable'}));await p.goto(url+'/search/?q=whisper');await p.locator('.results-status').getByText('The public index could not be loaded.').waitFor();
 await p.unroute('**/index.html');await p.locator('.results-retry').click();await ready();assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);assert.deepEqual(voice,[]);
 console.log('PASS standalone search 16 layouts, exact suggestion parity, deep focus, back, empty, no-match, literal text, source retry and privacy');
}finally{await browser.close();server.close()}
