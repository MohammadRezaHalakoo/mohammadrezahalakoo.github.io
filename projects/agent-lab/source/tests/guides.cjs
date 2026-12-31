const {chromium}=require('playwright'),assert=require('node:assert/strict'),http=require('node:http'),fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'../..'),mime={'.html':'text/html','.js':'application/javascript','.css':'text/css','.woff2':'font/woff2','.txt':'text/plain','.svg':'image/svg+xml'};
const server=http.createServer((req,res)=>{try{let f=path.join(root,decodeURIComponent(new URL(req.url,'http://127.0.0.1').pathname));if(fs.statSync(f).isDirectory())f=path.join(f,'index.html');res.setHeader('content-type',mime[path.extname(f)]||'application/octet-stream');res.end(fs.readFileSync(f))}catch(e){res.statusCode=404;res.end('not found')}});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const url='http://127.0.0.1:'+server.address().port,browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--no-sandbox','--disable-dev-shm-usage']});try{
 const ids=['rag','sql','agent'];
 for(const width of [320,390,768,769,1280])for(const colorScheme of ['light','dark']){
  const page=await browser.newPage({viewport:{width,height:900},colorScheme,javaScriptEnabled:false});
  const outside=[],failed=[];page.on('request',r=>{if(!r.url().startsWith(url)&&!r.url().startsWith('data:'))outside.push(r.url())});page.on('response',r=>{if(r.status()>=400)failed.push(r.url())});
  assert.equal((await page.goto(url)).status(),200);
  const links=page.locator('[data-agent-public-guides] a');
  assert.equal(await links.count(),3);
  assert.deepEqual(await links.evaluateAll(es=>es.map(e=>e.getAttribute('href'))),ids.map(id=>'learn/'+id+'/'));
  const directory=page.locator('[data-agent-public-guides]');assert.deepEqual(await directory.evaluate(e=>{const s=getComputedStyle(e);return[s.paddingInlineStart,s.paddingInlineEnd]}),Array(2).fill(width<=768?'12px':'24px'));
  assert(await links.evaluateAll(es=>es.every(e=>e.getBoundingClientRect().height>=44&&e.getBoundingClientRect().width>=44)));
  for(const id of ids){
   assert.equal((await page.goto(url+'/learn/'+id+'/')).status(),200);
   assert.equal(await page.locator('h1').count(),1);
   const crumb=page.locator('header .crumbs'),home=crumb.locator('a'),current=crumb.locator('[aria-current=page]');
   const schema=JSON.parse(await page.locator('script[type="application/ld+json"]').textContent());assert.equal(schema['@type'],'BreadcrumbList');assert.equal(await crumb.locator('li').count(),2);assert.equal(await home.getAttribute('href'),'../../');assert.equal(await current.textContent(),await page.locator('h1').textContent());assert.deepEqual(schema.itemListElement,[{'@type':'ListItem',position:1,name:await home.textContent(),item:'https://mohammadrezahalakoo.github.io/projects/agent-lab/'},{'@type':'ListItem',position:2,name:await current.textContent(),item:'https://mohammadrezahalakoo.github.io/projects/agent-lab/learn/'+id+'/'}]);assert(await home.evaluate(e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44}));
   assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),'https://mohammadrezahalakoo.github.io/projects/agent-lab/learn/'+id+'/');
   assert.equal(await page.locator('a[href="../../#'+id+'/input"]').count(),1);
   assert.equal(await page.locator('.related a').count(),2);
   assert(await page.locator('.tap').evaluateAll(es=>es.every(e=>e.getBoundingClientRect().height>=44&&e.getBoundingClientRect().width>=44)));
   assert(await page.evaluate(()=>document.documentElement.scrollWidth===innerWidth));
   assert.deepEqual(await page.locator('main').evaluate(e=>{const s=getComputedStyle(e);return[s.paddingInlineStart,s.paddingInlineEnd]}),Array(2).fill(width<=768?'12px':'24px'));
  }
  assert.deepEqual(outside,[]);assert.deepEqual(failed,[]);console.log('PASS static links and guides',width,colorScheme,'three guides, no JS');await page.close();
 }
 for(const id of ids){const page=await browser.newPage({viewport:{width:390,height:900},reducedMotion:'reduce'});await page.goto(url+'/learn/'+id+'/');await page.locator('a[href="../../#'+id+'/input"]').click();await page.locator('#root[data-hydrated=true]').waitFor();await page.locator('.test-run').waitFor({state:'visible'});assert.equal(new URL(page.url()).hash,'#'+id+'/input');console.log('PASS existing lab deep link',id);await page.close()}
 }finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
