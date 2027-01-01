import {chromium} from 'playwright';
import fs from 'node:fs/promises';import http from 'node:http';import path from 'node:path';import assert from 'node:assert/strict';
const root=path.resolve('dist'),out=path.resolve('.qa/company-activity');await fs.mkdir(out,{recursive:true});
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2','.svg':'image/svg+xml','.mp3':'audio/mpeg'};
const server=http.createServer(async(req,res)=>{try{let p=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);if(p.endsWith('/'))p+='index.html';const f=path.resolve(root,'.'+p);if(!f.startsWith(root+path.sep))throw Error();res.setHeader('content-type',mime[path.extname(f)]||'application/octet-stream');res.end(await fs.readFile(f))}catch{res.writeHead(404);res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--enable-unsafe-swiftshader']});
const rows=[];try{
for(const [width,lang] of [[1280,'fa'],[390,'en']]){
 const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:'no-preference'});const p=await ctx.newPage();const errors=[];p.on('pageerror',e=>errors.push(String(e)));
 await p.goto(base+'/projects/my-company/?lang='+lang+'&theme=dark');await p.waitForSelector('[data-scene=three]',{timeout:40000});
 const card=p.locator('.office-specialist-activity'),next=card.locator('[data-activity-next]'),motion=p.locator('.office-motion-control');
 assert.equal(await card.getAttribute('data-activity-count'),'48');
 const first=await card.getAttribute('data-activity-actor');
 await p.waitForFunction(a=>document.querySelector('[data-activity-actor]')?.getAttribute('data-activity-actor')!==a,first,{timeout:12000});
 const second=await card.getAttribute('data-activity-actor');assert.notEqual(first,second);
 await motion.click();await p.waitForFunction(()=>document.querySelector('[data-scene=three]')?.dataset.activeMotion==='paused');const paused=await card.getAttribute('data-activity-actor');await p.waitForTimeout(5400);assert.equal(await card.getAttribute('data-activity-actor'),paused);
 const ids=[],names=[],depts=[];const box=await next.boundingBox();assert.ok(box.height>=44&&box.width>=44);
 for(let i=0;i<48;i++){const id=await card.getAttribute('data-activity-actor');ids.push(id);names.push(await card.locator('strong').innerText());depts.push(id.replace(/-\d+$/,''));assert.ok((await card.locator('.office-activity-task').innerText()).trim().length>8);await next.click();await p.waitForFunction(a=>document.querySelector('[data-activity-actor]')?.getAttribute('data-activity-actor')!==a,id)}
 assert.equal(new Set(ids).size,48);assert.equal(new Set(depts).size,16);assert.equal(new Set(depts.slice(0,16)).size,16);
 assert.equal(await card.getAttribute('data-activity-actor'),paused);assert.ok(names.some(n=>/نوشین|Noushin/.test(n)));assert.ok(names.some(n=>/امیرحسین|Amirhossein/.test(n)));
 if(width===1280){
  await motion.click();const slider=p.locator('.company-schedule input[type=range]');await slider.fill('555');
  await p.waitForFunction(()=>{const card=document.querySelector('[data-activity-actor]');return card?.getAttribute('data-report-status')==='reporting'&&card.getAttribute('data-activity-actor')==='speech-1'},{},{timeout:120000});
  assert.match(await card.locator('.office-activity-task').innerText(),/گزارش نمونه/);
  await p.waitForFunction(()=>document.querySelector('[data-activity-actor]')?.getAttribute('data-activity-actor')!=='speech-1',{},{timeout:15000});
  rows.push({briefingSpotlight:'speech-1',resumedRotation:true});
 }
 assert.deepEqual(errors,[]);await card.screenshot({path:path.join(out,'activity-'+width+'.png')});rows.push({width,lang,distinctSpecialists:48,distinctDepartments:16,autoRotation:true,pausedStable:true,manualWrap:true,errors});console.log('PASS',width,lang,48);
 await ctx.close();
}
await fs.writeFile(path.join(out,'receipt.json'),JSON.stringify(rows,null,2))
}finally{await browser.close();await new Promise(r=>server.close(r))}
