import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {chromium} from 'playwright';
import settingsDriver from './portfolio-settings-driver.cjs';const {control}=settingsDriver;
const root=path.resolve('..');
const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.woff2':'font/woff2','.mp4':'video/mp4'};
const server=http.createServer((req,res)=>{try{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname));if(fs.statSync(f).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))}catch{res.statusCode=404;res.end('not found')}});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});
const state=p=>p.evaluate(()=>({lang:document.documentElement.lang,dir:document.documentElement.dir,theme:document.body.dataset.theme,scheme:document.documentElement.style.colorScheme,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,body:getComputedStyle(document.body).backgroundColor}));
let count=0;
try{
 for(const width of [320,360,390,768,1280])for(const lang of ['en','fa'])for(const theme of ['dark','light']){
  const p=await browser.newPage({viewport:{width,height:844},reducedMotion:'reduce'});let errors=[];p.on('pageerror',e=>errors.push(e.message));
  await p.goto(origin);await p.locator('.settings-group[data-ready]').waitFor({state:'attached'});
  // Set through the actual owner controls; explicitly set both values, even when default.
  if(lang==='en')await(await control(p,'#locale-toggle')).click();
  await(await control(p,'#locale-toggle')).click();
  if(theme==='dark')await(await control(p,'#theme')).click();
  await(await control(p,'#theme')).click();
  const expected={lang,dir:lang==='fa'?'rtl':'ltr',theme,scheme:theme,overflow:0};
  const expectUI=async()=>{const v=await state(p);assert.deepEqual({...v,body:undefined},{...expected,body:undefined});return v.body;};
  const bg=await expectUI();
  await p.route('**/*.js*',r=>r.abort());
  await p.reload({waitUntil:'domcontentloaded'});
  assert.equal(await expectUI(),bg);
  assert.equal(await p.locator('astro-island[ssr]').count()>0,true,'hydration intentionally blocked');
  assert.equal(await p.locator('h1 [lang='+lang+']').isVisible(),true);
  assert.equal(await p.locator('h1 [lang='+(lang==='en'?'fa':'en')+']').isVisible(),false);
  await p.unroute('**/*.js*');await p.reload();await p.locator('.settings-group[data-ready]').waitFor({state:'attached'});assert.equal(await expectUI(),bg);
  assert.equal(await p.locator('#theme').getAttribute('aria-pressed'),String(theme==='light'));
  assert.equal(await p.locator('#locale-toggle span').first().innerText(),lang==='fa'?'EN':'فا');
  if(width<=768)assert.equal(await p.locator('.settings-trigger').getAttribute('aria-expanded'),'false');
  await p.goto(origin+'/?lang='+(lang==='fa'?'en':'fa')+'&theme='+(theme==='light'?'dark':'light'));await p.locator('.settings-group[data-ready]').waitFor({state:'attached'});
  let s=await state(p);assert.notEqual(s.lang,lang);assert.notEqual(s.theme,theme);
  await p.goto(origin+'/?lang=invalid&theme=invalid');await p.locator('.settings-group[data-ready]').waitFor({state:'attached'});assert.equal(await expectUI(),bg);
  assert.deepEqual(errors,[]);await p.close();count++;console.log('PASS',width,lang,theme,'cold restored, hydrated, query precedence, invalid fallback');
 }
 const p=await browser.newPage();await p.addInitScript(()=>Object.defineProperty(window,'localStorage',{get(){throw new Error('Storage disabled')}}));let errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(origin);await p.locator('.settings-group[data-ready]').waitFor({state:'attached'});await(await control(p,'#theme')).click();assert.equal((await state(p)).theme,'light');await p.reload();await p.locator('.settings-group[data-ready]').waitFor({state:'attached'});assert.equal((await state(p)).theme,'dark');await p.close();console.log('PASS storage unavailable fallback');
 console.log('PASS',count,'preference combinations');
}finally{await browser.close();server.close()}
