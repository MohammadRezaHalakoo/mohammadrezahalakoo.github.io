import settingsDriver from './portfolio-settings-driver.cjs';const {openSettings,control}=settingsDriver;
/** Paired cold-context lab metrics, not field Core Web Vitals. */
import {chromium} from 'playwright';
import {createServer} from 'node:http';
import {createReadStream,existsSync,statSync,writeFileSync} from 'node:fs';
import {resolve,extname,join} from 'node:path';
import assert from 'node:assert/strict';
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.mp4':'video/mp4','.png':'image/png','.webp':'image/webp','.gif':'image/gif'};
const baseline=resolve(process.argv[2]||'missing-baseline'),candidate=resolve(process.argv[3]||'..');
assert.ok(existsSync(join(baseline,'index.html'))&&existsSync(join(candidate,'index.html')));
async function serve(root){
 const server=createServer((req,res)=>{
  let p;
  try{p=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);if(p.endsWith('/'))p+='index.html';p=resolve(root,'.'+p);}catch{res.writeHead(400);return res.end();}
  if(!p.startsWith(root+'/')||!existsSync(p)||!statSync(p).isFile()){res.writeHead(404);return res.end();}
  // Byte range support for the owner's original media.
  const size=statSync(p).size;let start=0,end=size-1;
  if(req.headers.range){const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range);if(!m){res.writeHead(416);return res.end();}start=Number(m[1]);end=m[2]?Math.min(Number(m[2]),end):end;if(start>end){res.writeHead(416);return res.end();}res.writeHead(206,{'Content-Type':mime[extname(p)]||'application/octet-stream','Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${size}`,'Content-Length':end-start+1});}
  else res.writeHead(200,{'Content-Type':mime[extname(p)]||'application/octet-stream','Content-Length':size,'Accept-Ranges':'bytes'});
  if(size===0)return res.end();createReadStream(p,{start,end}).pipe(res);
 });
 await new Promise(r=>server.listen(0,'127.0.0.1',r));return {origin:'http://127.0.0.1:'+server.address().port,server};
}
const old=await serve(baseline),next=await serve(candidate);
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--disable-dev-shm-usage']});
const rows=[];
try{
 for(const width of [390,1348])for(let run=0;run<3;run++){
  // Alternate order to limit first-run and machine load bias.
  const order=run%2?[['candidate',next],['baseline',old]]:[['baseline',old],['candidate',next]];
  for(const [label,{origin}] of order){
   const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
   const errors=[];const failures=[];page.on('pageerror',e=>errors.push(String(e)));page.on('requestfailed',r=>{if(r.url().startsWith(origin)&&r.failure()?.errorText!=='net::ERR_ABORTED')failures.push(r.url())});
   await page.addInitScript(()=>{window.lab={lcp:null,cls:0};try{new PerformanceObserver(list=>{for(const entry of list.getEntries())window.lab.lcp=entry.startTime}).observe({type:'largest-contentful-paint',buffered:true})}catch{}try{new PerformanceObserver(list=>{for(const entry of list.getEntries())if(!entry.hadRecentInput)window.lab.cls+=entry.value}).observe({type:'layout-shift',buffered:true})}catch{}});
   await page.goto(origin+'/',{waitUntil:'load'});await page.waitForTimeout(1000);
   const before=await page.evaluate(()=>({...window.lab,nav:performance.getEntriesByType('navigation')[0]?.domContentLoadedEventEnd??null,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,jsBytes:performance.getEntriesByType('resource').filter(r=>r.initiatorType==='script').reduce((n,r)=>n+r.transferSize,0)}));
   await (await control(page,await page.locator('#locale-toggle').count()?'#locale-toggle':'#fa')).focus();const start=performance.now();await page.keyboard.press('Enter');await page.waitForFunction(()=>document.documentElement.lang==='fa');const interactionMs=performance.now()-start;
   await (await control(page,'#theme')).click();await page.waitForFunction(()=>document.body.dataset.theme==='light');assert.equal(await page.locator('html').getAttribute('dir'),'rtl');
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-document.documentElement.clientWidth),0);
   assert.equal(before.overflow,0);assert.deepEqual(errors,[]);assert.deepEqual(failures,[]);
   rows.push({label,width,run,...before,interactionMs});await page.close();
  }
 }
 const median=a=>a.length?a.sort((x,y)=>x-y)[Math.floor(a.length/2)]:null;
 const summary=[390,1348].flatMap(width=>['baseline','candidate'].map(label=>{const group=rows.filter(r=>r.width===width&&r.label===label);return {label,width,medianLcp:median(group.map(r=>r.lcp).filter(Number.isFinite)),medianCls:median(group.map(r=>r.cls)),medianDomContentLoaded:median(group.map(r=>r.nav).filter(Number.isFinite)),medianKeyboardInteractionMs:median(group.map(r=>r.interactionMs)),medianExternalJsTransferBytes:median(group.map(r=>r.jsBytes))};}));
 const report={classification:'LOCAL_HTTP_LAB_NOT_FIELD_CWV',chrome:browser.version(),innote:'Keyboard interaction wall duration is not field INP; LCP/CLS are lab samples.',rows,summary};
 console.log(JSON.stringify(report,null,2));if(process.env.PORTFOLIO_PERF_FILE)writeFileSync(process.env.PORTFOLIO_PERF_FILE,JSON.stringify(report,null,2));
}finally{await browser.close();old.server.close();next.server.close()}
