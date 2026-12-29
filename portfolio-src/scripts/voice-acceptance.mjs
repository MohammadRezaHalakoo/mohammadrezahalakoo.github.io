import fs from 'node:fs';import path from 'node:path';import assert from 'node:assert/strict';import {chromium} from 'playwright';
const root=path.resolve('..'),origin='http://127.0.0.1:18579',fixture=path.resolve('tests/fixtures/voice-fa-synthetic.wav');
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream','--use-file-for-fake-audio-capture='+fixture]});
let report={};
try{
 const c=await browser.newContext({viewport:{width:390,height:844},reducedMotion:'reduce'}),network=[],errors=[];
 await c.addInitScript(()=>{window.micStreams=[];const m=navigator.mediaDevices;if(m){const fn=m.getUserMedia.bind(m);m.getUserMedia=async a=>{const s=await fn(a);window.micStreams.push(s);return s}}});
 await c.route('**/*',r=>{let u=new URL(r.request().url());if(u.origin!==origin)return r.abort();network.push({url:u.pathname,method:r.request().method()});let f=path.resolve(root,u.pathname==='/'?'index.html':u.pathname.slice(1));if(!f.startsWith(root+'/')||!fs.existsSync(f))return r.fulfill({status:404});if(fs.statSync(f).isDirectory())f=path.join(f,'index.html');const mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.mp4':'video/mp4','.woff2':'font/woff2','.wasm':'application/wasm'};return r.fulfill({status:200,path:f,contentType:mime[path.extname(f)]||'application/octet-stream'})});
 const p=await c.newPage();p.on('pageerror',e=>errors.push(e.message));await p.goto(origin);await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));
 await p.locator('#locale-toggle').click();await p.waitForFunction(()=>document.documentElement.dir==='rtl');
 await p.locator('.voice-mic').click();await p.locator('#voice-search-panel').waitFor();
 assert.equal(await p.evaluate(()=>window.micStreams.length),0);assert.equal(network.filter(x=>x.url.includes('/voice/tinyasr/')).length,0);
 await p.locator('.voice-primary').click();await p.locator('.voice-recording').waitFor();await p.waitForTimeout(3000);await p.locator('.voice-primary').click();
 await p.locator('#voice-search-panel').waitFor({state:'hidden',timeout:190000});const text=await p.getByRole('combobox').inputValue();
 assert.equal(text.trim(),'پژوهش هوش مصنوعی');assert.equal(await p.evaluate(()=>window.micStreams.every(s=>s.getTracks().every(t=>t.readyState==='ended'))),true);
 assert.equal(await p.evaluate(()=>location.hash),'');const assets=network.filter(x=>x.url.startsWith('/voice/tinyasr/'));assert.equal(assets.length,6);assert(network.every(x=>x.method==='GET'));assert.deepEqual(errors,[]);
 await p.getByRole('combobox').fill('ویرایش');assert.equal(await p.getByRole('combobox').inputValue(),'ویرایش');
 await p.evaluate(()=>{navigator.mediaDevices.getUserMedia=async()=>{throw new DOMException('Denied fixture','NotAllowedError')}});await p.locator('.voice-mic').click();await p.locator('.voice-primary').click();await p.getByRole('alert').waitFor();await p.waitForFunction(()=>document.querySelector('#voice-search-panel').contains(document.activeElement));await p.keyboard.press('Escape');await p.locator('#voice-search-panel').waitFor({state:'hidden'});assert(await p.locator('.voice-mic').evaluate(e=>e===document.activeElement));
 report={result:'PASS',transcript:text,assets,noAudioUpload:true,denialEscapeRestoredFocus:true,physicalMic:'NOT_RUN',errors};
 console.log(JSON.stringify(report));await c.close();
}finally{await browser.close()}
