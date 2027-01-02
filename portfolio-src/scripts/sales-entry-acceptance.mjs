import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {chromium} from 'playwright';
const root=path.resolve('..');
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.woff2':'font/woff2','.png':'image/png','.webp':'image/webp','.mp4':'video/mp4'};
const server=http.createServer((req,res)=>{
 try{const rel=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);let f=path.join(root,rel);if(fs.statSync(f).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f));}
 catch{res.statusCode=404;res.end();}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
const args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'];if(process.env.CHROME_SINGLE_PROCESS==='1')args.push('--no-zygote','--single-process');
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args});
const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});const errors=[],rows=[];
page.on('pageerror',e=>errors.push(e.message));
try{
 for(const [width,locale,theme] of [[320,'fa','dark'],[390,'en','light'],[768,'fa','light'],[1280,'en','dark']]){
  await page.setViewportSize({width,height:844});
  const label=locale==='fa'?'ورود به دموی فروش‌یار':'Open Persian demo';
  for(const [route,id] of [['work','sales-assistant-work'],['project-lab','sales-assistant-card']]){
   await page.goto(base+'/?lang='+locale+'&theme='+theme+'#'+route);await page.locator('#'+id).waitFor();
   const anchor=page.locator('#'+id+' a[href="projects/sales-assistant/"]');assert.equal(await anchor.innerText(),label);await anchor.scrollIntoViewIfNeeded();
   const geometry=await anchor.evaluate(e=>{const r=e.getBoundingClientRect();return {w:r.width,h:r.height,overflow:document.documentElement.scrollWidth>innerWidth}});assert.ok(geometry.w>=44&&geometry.h>=44&&!geometry.overflow,JSON.stringify(geometry));
   await anchor.click();await page.waitForURL('**/projects/sales-assistant/');assert.equal(await page.locator('h1').innerText(),'فروش‌یار فارسی');assert.equal(await page.locator('meta[name=robots]').getAttribute('content'),'noindex,follow');assert.ok(await page.locator('#weeklyGo').isVisible());
   rows.push({width,locale,theme,route,geometry});
  }
  await page.goto(base+'/projects/');const directory=page.locator('#sales-assistant-directory a[href="sales-assistant/"]');await directory.waitFor();await directory.click();await page.waitForURL('**/projects/sales-assistant/');assert.equal(await page.locator('h1').innerText(),'فروش‌یار فارسی');rows.push({width,route:'directory'});
 }
 assert.equal(rows.length,12);assert.deepEqual(errors,[]);console.log(JSON.stringify({salesEntryPass:rows.length,rows,errors}));
}finally{await browser.close();server.close();}
