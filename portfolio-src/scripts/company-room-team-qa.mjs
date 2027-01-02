import {chromium} from 'playwright';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import assert from 'node:assert/strict';
const root=path.resolve(process.env.COMPANY_QA_ROOT||'..');
const out=path.resolve('.qa/company-room-team');await fs.mkdir(out,{recursive:true});
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json','.mp3':'audio/mpeg'};
const server=http.createServer(async(req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);if(p.endsWith('/'))p+='index.html';const file=path.resolve(root,'.'+p);assert.ok(file.startsWith(root+path.sep));res.setHeader('content-type',mime[path.extname(file)]||'application/octet-stream');res.end(await fs.readFile(file))}catch{res.writeHead(404);res.end('Not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader']});
const rows=[];
try{for(const width of [320,390,768,1280])for(const lang of ['en','fa'])for(const theme of ['dark','light']){
 const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});const p=await context.newPage();const errors=[];const outside=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',r=>{if(!r.url().startsWith(url)&&!r.url().startsWith('data:'))outside.push(r.url())});
 await p.goto(url+'/projects/my-company/?lang='+lang+'&theme='+theme);await p.waitForFunction(()=>document.querySelector('.immersive-office')?.dataset.sceneState==='ready',{},{timeout:25000});await p.waitForFunction(([l,t])=>document.querySelector('.company-office')?.lang===l&&document.documentElement.dataset.officeTheme===t,[lang,theme]);
 await p.locator('.immersive-dept-control select').selectOption('vision');const room=p.locator('.room-context-footer');
 if(await room.getAttribute('data-view')!=='room')await room.locator('.room-context-action').click();
 await p.waitForFunction(()=>document.querySelector('.room-context-footer')?.getAttribute('data-context')==='vision');
 const action=p.locator('[data-room-team-action]');await action.waitFor({state:'visible'});
 const box=await action.boundingBox();assert.ok(box.width>=44&&box.height>=44);
 await action.focus();await p.keyboard.press('Enter');await p.waitForFunction(()=>document.activeElement?.id==='office-selected-room-title');
 assert.equal(await p.locator('#office-selected-room-title').innerText(),lang==='fa'?'آزمایشگاه بینایی':'Vision Lab');
 assert.equal(await p.locator('[data-command-evidence] [data-evidence-id]').count(),1);assert.equal(await p.locator('.office-detail-meta strong').first().innerText(),lang==='fa'?'نامعلوم':'Unknown');
 if(width<=768){assert.equal(await p.locator('[data-office-tab="team"]').getAttribute('aria-current'),'page');await p.locator('[data-room-return]').click();await p.waitForFunction(()=>document.activeElement?.hasAttribute('data-room-team-action'));assert.equal(await p.locator('.immersive-dept-control select').inputValue(),'vision');assert.equal(await room.getAttribute('data-context'),'vision');assert.equal(await p.locator('[data-office-tab="office"]').getAttribute('aria-current'),'page');
 await p.locator('[data-office-tab="network"]').click();await p.locator('.network-select').nth(2).click();await p.locator('[data-room-team-action]').click();await p.waitForFunction(()=>document.activeElement?.id==='office-selected-room-title');assert.equal(await p.locator('#office-selected-room-title').innerText(),lang==='fa'?'آزمایشگاه گفتار':'Speech Lab');await p.locator('[data-room-return]').click();assert.equal(await p.locator('[data-office-tab="network"]').getAttribute('aria-current'),'page');await p.waitForFunction(()=>document.activeElement?.hasAttribute('data-room-team-action'))}
 else{assert.equal(await p.locator('[data-room-return]').isVisible(),false);await p.locator('.office-view-toggle button').nth(1).click();await p.locator('.network-select').nth(2).click();await p.locator('[data-room-team-action]').click();await p.waitForFunction(()=>document.activeElement?.id==='office-selected-room-title');assert.equal(await p.locator('#office-selected-room-title').innerText(),lang==='fa'?'آزمایشگاه گفتار':'Speech Lab')}
 assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);rows.push({width,lang,theme,roomToDetail:true,networkToDetail:true,backFocus:width<=768,releaseEvidence:true,overflow:0,errors:0,external:0,reducedMotion:true});if(width===390&&lang==='fa'&&theme==='dark'){await p.locator('[data-room-team-action]').click();await p.screenshot({path:path.join(out,'team-fa-dark.png')})}
 await context.close();console.log(width,lang,theme,'PASS');
}await fs.writeFile(path.join(out,'room-team-qa.json'),JSON.stringify({rows},null,2));console.log('PASS',rows.length)}finally{await browser.close();await new Promise(r=>server.close(r))}
