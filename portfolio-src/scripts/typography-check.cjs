const {openSettings,control}=require('./portfolio-settings-driver.cjs');
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const fs=require('node:fs');const path=require('node:path');const http=require('node:http');
const root=path.resolve(__dirname,'../..');
const output=process.env.PORTFOLIO_TYPE_QA_DIR||path.join(__dirname,'../.qa/type');
const baseline=process.env.PORTFOLIO_TYPE_BASELINE==='1';
const mime={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'application/javascript','.mp4':'video/mp4','.png':'image/png','.webp':'image/webp','.gif':'image/gif','.woff2':'font/woff2'};
const server=http.createServer((req,res)=>{let p;try{p=decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname);if(p.endsWith('/'))p+='index.html';p=path.resolve(root,'.'+p);}catch{res.writeHead(400);return res.end();}if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||!fs.statSync(p).isFile()){res.writeHead(404);return res.end();}const size=fs.statSync(p).size;let start=0,end=size-1;if(req.headers.range){const m=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range);if(!m){res.writeHead(416);return res.end();}start=Number(m[1]);end=m[2]?Math.min(Number(m[2]),end):end;if(start>end){res.writeHead(416);return res.end();}res.writeHead(206,{'Content-Type':mime[path.extname(p)]||'application/octet-stream','Accept-Ranges':'bytes','Content-Range':`bytes ${start}-${end}/${size}`,'Content-Length':end-start+1});}else res.writeHead(200,{'Content-Type':mime[path.extname(p)]||'application/octet-stream','Content-Length':size,'Accept-Ranges':'bytes'});if(size===0)return res.end();fs.createReadStream(p,{start,end}).pipe(res);});
async function platformFonts(page){const dev=await page.context().newCDPSession(page);await dev.send('DOM.enable');await dev.send('CSS.enable');const d=await dev.send('DOM.getDocument');const q=await dev.send('DOM.querySelector',{nodeId:d.root.nodeId,selector:'h1 [lang=fa]'});const x=q.nodeId?await dev.send('CSS.getPlatformFontsForNode',{nodeId:q.nodeId}):{fonts:[]};await dev.detach();return x.fonts;}
(async()=>{fs.mkdirSync(output,{recursive:true});await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin='http://127.0.0.1:'+server.address().port;const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--disable-dev-shm-usage']});const rows=[];
try{
 const manifest=JSON.parse(fs.readFileSync(path.join(__dirname,'../tests/baseline.json')));
 const allRoutes=Object.keys(manifest).map(p=>p==='index.html'?'/':'/'+p.slice(0,-10));
 for(const w of [320,360,390,768,1280]){
  const routes=baseline?['/']:(w===390?allRoutes:['/','/library/','/projects/','/case-studies/whisper/']);
  for(const route of routes){
   const page=await browser.newPage({viewport:{width:w,height:900},reducedMotion:'reduce'});
   const errors=[],fontRequests=[],fontWarnings=[];
   page.on('pageerror',e=>errors.push(String(e)));page.on('response',r=>{if(r.url().includes('Estedad-Variable-8.5.woff2'))fontRequests.push(r.status())});page.on('console',m=>{if(/failed to decode downloaded font|OTS parsing error|downloadable font/i.test(m.text()))fontWarnings.push(m.text())});
   await page.goto(origin+route,{waitUntil:'load'});if(await page.locator('#en').count())await page.locator('#en').click();
   for(const lang of ['en','fa']){
    if(await page.evaluate(()=>document.documentElement.lang)!==lang){const toggle=await page.locator('#locale-toggle').count()?'#locale-toggle':'#'+lang;await (await control(page,toggle)).focus();await page.keyboard.press('Enter');}await page.waitForFunction(l=>document.documentElement.lang===l,lang);
    if(!baseline&&lang==='fa')await page.evaluate(async()=>{await document.fonts.load('400 16px "Portfolio Estedad"','فارسی پژوهش');await document.fonts.load('780 36px "Portfolio Estedad"','محمدرضا هلاکو');await document.fonts.ready;});
    const metric=await page.evaluate(()=>{let s=e=>{if(!e)return null;let c=getComputedStyle(e),b=e.getBoundingClientRect();return {family:c.fontFamily,size:c.fontSize,weight:c.fontWeight,lineHeight:c.lineHeight,rect:{w:b.width,h:b.height}}};return {lang:document.documentElement.lang,dir:document.documentElement.dir,overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,body:s(document.body),h1:s(document.querySelector('h1')),visibleHeading:s(document.querySelector('html[lang=fa] h1 [lang=fa]')||document.querySelector('h1')),control:s(document.querySelector('#theme')),fontFaces:[...document.fonts].map(f=>({family:f.family,status:f.status,weight:f.weight})),fontRequests:performance.getEntriesByType('resource').filter(r=>r.name.includes('Estedad-Variable-8.5.woff2')).map(r=>r.name)}});
    const platform=lang==='fa'?await platformFonts(page):[];
    assert.equal(metric.overflow,0,'horizontal overflow '+w+' '+route+' '+lang);
    assert.equal(metric.dir,lang==='fa'?'rtl':'ltr');assert.deepEqual(errors,[]);assert.deepEqual(fontWarnings,[]);
    if(!baseline){
      if(lang==='fa'){assert.ok(metric.body.family.includes('Portfolio Estedad'));assert.ok(metric.visibleHeading.family.includes('Portfolio Estedad'));assert.ok(metric.fontFaces.some(f=>f.family.includes('Portfolio Estedad')&&f.status==='loaded'&&f.weight==='100 900'));assert.ok(fontRequests.length&&fontRequests.every(s=>s===200||s===304));if(platform.length)assert.ok(platform.some(f=>f.isCustomFont&&f.familyName.includes('Estedad')),JSON.stringify(platform));}
      else{assert.ok(!metric.body.family.includes('Portfolio Estedad'));assert.equal(fontRequests.length,0,'English should not download Persian font');}
      if(route==='/'&&[390,1280].includes(w)){await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});let audit=await page.evaluate(()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));const issues=audit.violations.filter(v=>v.impact==='critical'||v.impact==='serious');assert.deepEqual(issues.map(x=>({id:x.id,nodes:x.nodes.map(n=>n.target)})),[],'axe '+w+' '+lang);}
    }
    if(route==='/'&&[390,1280].includes(w)){await page.evaluate(()=>window.scrollTo(0,0));await page.screenshot({path:path.join(output,`${baseline?'before':'after'}-${w}-${lang}.png`),animations:'disabled'});}
    rows.push({width:w,route,lang,metric,platform});console.log('PASS',baseline?'baseline':'candidate',w,route,lang,metric.body.family,metric.h1.size,'overflow',metric.overflow,'platform',platform.map(f=>f.familyName).join(','));
   }
   await page.close();
  }
 }
 fs.writeFileSync(path.join(output,baseline?'baseline.json':'candidate.json'),JSON.stringify(rows,null,2));console.log('TOTAL',rows.length);
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);server.close();process.exitCode=1;});
