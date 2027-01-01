import {chromium} from 'playwright';
import fs from 'node:fs/promises';import http from 'node:http';import path from 'node:path';import assert from 'node:assert/strict';
const root=path.resolve('..'),out=path.resolve(process.env.COMPANY_QA_DIR||'.qa/company-office-loop');await fs.mkdir(out,{recursive:true});
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.woff2':'font/woff2','.svg':'image/svg+xml'};
const server=http.createServer(async(req,res)=>{try{let p=path.resolve(root,'.'+decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname));if(!p.startsWith(root+path.sep))throw Error();if((await fs.stat(p)).isDirectory())p=path.join(p,'index.html');const b=await fs.readFile(p);res.setHeader('content-type',mime[path.extname(p)]||'application/octet-stream');res.end(b)}catch{res.writeHead(404);res.end('Not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});const rows=[];
try{for(const width of [320,360,390,768,1280])for(const lang of ['fa','en']){
 const ctx=await browser.newContext({viewport:{width,height:900},reducedMotion:'no-preference'});const p=await ctx.newPage();const errors=[],outside=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',r=>{if(!r.url().startsWith(url)&&!r.url().startsWith('data:'))outside.push(r.url())});
 await p.goto(url+'/projects/my-company/?lang='+lang+'&theme=dark');await p.waitForSelector('.office-rover');
 await p.waitForFunction(()=>document.querySelector('.office-map')?.dataset.motion==='running'&&document.querySelectorAll('.office-rover').length===6&&[...document.querySelectorAll('.office-rover')].every(e=>getComputedStyle(e).animationPlayState==='running'));
 const info=()=>p.evaluate(()=>{const f=document.querySelector('.office-floor').getBoundingClientRect();return [...document.querySelectorAll('.office-rover')].map(e=>{const b=e.getBoundingClientRect(),c=getComputedStyle(e);return {id:e.dataset.route,x:b.x,y:b.y,inside:b.x>=f.x-2&&b.right<=f.right+2&&b.y>=f.y-2&&b.bottom<=f.bottom+2,css:c.offsetPath,distance:c.offsetDistance,play:c.animationPlayState}})});
 const a=await info();await p.waitForTimeout(1000);const b=await info();
 assert.equal(new Set(a.flatMap(r=>r.id.split('-'))).size,12);
 assert.ok(a.every(r=>r.css.startsWith('path(')&&r.inside&&r.play==='running'),JSON.stringify(a));assert.ok(b.every(r=>r.inside),'robot escaped floor');
 assert.ok(b.some((r,i)=>Math.hypot(r.x-a[i].x,r.y-a[i].y)>2),'no visible movement');
 await p.locator('.office-motion-control').click();await p.waitForFunction(()=>document.querySelector('.office-map').dataset.motion==='paused'&&[...document.querySelectorAll('.office-rover')].every(e=>getComputedStyle(e).animationPlayState==='paused'));await p.waitForTimeout(100);const c=await info();await p.waitForTimeout(250);const d=await info();assert.deepEqual(c,d);await p.reload();await p.waitForSelector('.office-rover');await p.waitForFunction(()=>document.querySelector('.office-map').dataset.motion==='paused');await p.locator('.office-motion-control').click();await p.waitForFunction(()=>document.querySelector('.office-map').dataset.motion==='running');
 if(width===390||width===1280){await p.locator('[data-room=vision]').click();assert.equal(await p.locator('[data-room=vision]').getAttribute('aria-pressed'),'true');if(lang==='fa'){await p.locator('.office-map').scrollIntoViewIfNeeded();await p.screenshot({path:path.join(out,'motion-'+width+'.png'),fullPage:true})}}
 assert.deepEqual(errors,[]);assert.deepEqual(outside,[]);rows.push({width,lang,robots:6,departments:12,moved:b.filter((r,i)=>Math.hypot(r.x-a[i].x,r.y-a[i].y)>2).length,inside:true,pausePersist:true,errors:0,egress:0});await ctx.close();console.log(width,lang,'PASS')}
 await fs.writeFile(path.join(out,'loop-qa.json'),JSON.stringify(rows,null,2));
}finally{await browser.close();await new Promise(r=>server.close(r))}
