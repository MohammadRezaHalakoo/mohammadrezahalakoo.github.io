import settingsDriver from './portfolio-settings-driver.cjs';const {openSettings,control}=settingsDriver;
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import assert from'node:assert/strict';import {chromium} from 'playwright';
const root=path.resolve('..'),mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.webp':'image/webp','.mp4':'video/mp4','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{try{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname));if(fs.existsSync(f)&&fs.statSync(f).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))}catch{res.statusCode=404;res.end()}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']});
try{for(const width of [320,390,768,1280]){
 const page=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'});let ext=[],errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('request',r=>{if(!r.url().startsWith(url)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))ext.push(r.url())});
 await page.goto(url);await page.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));
 const guide=page.locator('[data-site-guide]'),opener=guide.getByRole('button',{name:'Site guide ✦'});
 assert.equal(await opener.count(),1);await opener.click();const panel=guide.getByRole('dialog');await panel.waitFor();
 assert(await panel.getByText('Local source lookup, not an LLM').isVisible());
 assert(await panel.getByRole('button',{name:/Voice unavailable/}).isDisabled());
 assert(await panel.locator('#guide-query').evaluate(e=>e===document.activeElement));
 const b=await panel.boundingBox();assert(b.x>=0&&b.x+b.width<=width&&b.y>=0&&b.y+b.height<=844);
 if(width<=580){let tab=await page.locator('.editorial-tab-shell .ant-tabs-nav').boundingBox();assert(b.y+b.height<tab.y,'guide overlaps mobile tabs');}
 await panel.locator('#guide-query').fill('whisper');await panel.getByRole('button',{name:'Send',exact:true}).click();
 assert.equal(await panel.getByRole('link',{name:'Source: Research'}).getAttribute('href'),'#research');
 await panel.locator('#guide-query').fill('details');await panel.getByRole('button',{name:'Send',exact:true}).click();
 assert.equal(await panel.getByRole('link',{name:'Source: Research'}).count(),2);
 await panel.locator('#guide-query').fill('weather');await panel.getByRole('button',{name:'Send',exact:true}).click();assert.equal(await panel.getByText(/could not find a supported answer/).count(),1);
 await panel.getByRole('button',{name:'Clear chat'}).click();assert.equal(await panel.getByRole('link').count(),0);
 await page.keyboard.press('Escape');assert.equal(await panel.count(),0);assert(await opener.evaluate(e=>e===document.activeElement));
 await (await control(page,'#locale-toggle')).click();await page.waitForFunction(()=>document.documentElement.dir==='rtl');await guide.getByRole('button',{name:'راهنمای سایت ✦'}).click();await panel.waitFor();
 await panel.locator('#guide-query').fill('ویسپر');await panel.getByRole('button',{name:'ارسال',exact:true}).click();assert.equal(await panel.getByRole('link',{name:'منبع: پژوهش'}).getAttribute('href'),'#research');
 await (await control(page,'#theme')).click();await page.waitForFunction(()=>document.body.dataset.theme==='light');assert(await panel.isVisible());
 await page.addScriptTag({path:'node_modules/axe-core/axe.min.js'});const axe=await page.evaluate(async()=>{let x=await axe.run(document.querySelector('[data-site-guide]'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return x.violations.map(v=>[v.id,v.nodes.map(n=>n.target)])});assert.deepEqual(axe,[]);
 await panel.getByRole('link',{name:'منبع: پژوهش'}).click();await panel.waitFor({state:'hidden'});await page.waitForFunction(()=>location.hash==='#research'&&document.querySelector('[role=tab][aria-selected=true]')?.textContent?.includes('پژوهش'));
 assert.equal(ext.length,0);assert.deepEqual(errors,[]);await page.close();console.log('PASS site guide',width,'local lookup, source link/tab activation, follow-up, reset, RTL, theme, focus, axe, no external requests');
}}finally{await browser.close();server.close()}
