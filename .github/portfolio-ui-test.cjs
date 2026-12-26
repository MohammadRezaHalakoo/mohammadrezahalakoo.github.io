const { chromium, devices } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const fs = require('node:fs');
const { pathToFileURL } = require('node:url');
const { createHash } = require('node:crypto');
const root = path.resolve(process.env.PORTFOLIO_ROOT || '.');
const source = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
for (const [file, hash] of [
 ['assets/intelligence-chronicle.mp4','f4d488b2da24fd4cae00655708e2ce29a8214138f8a26a538d3505903d72a0ad'],
 ['assets/intelligence-chronicle-poster.webp','1da70717572134d6de12868b681c23813881db5b6be340cc8b93f26f530291b9'],
 ['assets/intelligence-chronicle-v15.mp4','066362930bd77558efddb26e0d7965096eb9828d86c48deb2f80c0ca0678a3c8'],
 ['assets/intelligence-chronicle-v15-poster.png','2615732345b86d89f7d0b43907b4d7f32de87af533cad7478b363c7a3f5ac10f'],
 ['assets/intelligence-chronicle-v20.mp4','da4963b4369a84577754c9d4f47631e44c70f466bff4e88b3b0426d1eab8e2b6']
]) assert.equal(createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex'),hash,file);
const originalHrefs=["#main","https://www.linkedin.com/in/mohammadreza-halakoo/","https://github.com/MohammadRezaHalakoo","https://huggingface.co/MohammadReza-Halakoo","https://x.com/MRH_Sad_Warrior","https://www.facebook.com/mohammadrezahalakoo.2026","https://www.youtube.com/@theSoulVoyager","https://www.tiktok.com/@thesoulvoyager_","mailto:halakoo.mohammadreza@gmail.com","#main","#work","#research","#method","#about","#work","#about","https://mohammadrezahalakoo.github.io/ashegh-ai-tool-atlas-/","https://mohammadrezahalakoo.github.io/trust-intelligence-academy-pages/","#research","#method","https://www.linkedin.com/pulse/open-asr-leaderboard-what-should-persian-whisper-actually-halakoo-ngr8e/","https://www.linkedin.com/in/mohammadreza-halakoo","https://github.com/MohammadRezaHalakoo","https://huggingface.co/MohammadReza-Halakoo","https://x.com/MRH_Sad_Warrior","https://www.facebook.com/mohammadrezahalakoo.2026","https://www.youtube.com/@theSoulVoyager","https://www.tiktok.com/@thesoulvoyager_"];
const keptHrefs=[...source.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(x=>x[1]);
for(const href of new Set(originalHrefs))assert.ok(keptHrefs.filter(x=>x===href).length>=originalHrefs.filter(x=>x===href).length,'original href lost '+href);
assert.equal(createHash('sha256').update(fs.readFileSync(path.join(root,'cv/mohammadreza-halakoo-public-resume.pdf'))).digest('hex'),'4cb6018cab583222890ad481c78fca964908a6cc54903c736e25ab582c9fdb04');
assert.equal(createHash('sha256').update(fs.readFileSync(path.join(root,'cv/mohammadreza-halakoo-resume-en-2026-12-26.pdf'))).digest('hex'),'5c5d5bbccb0d85a9cf9ba9906991217150bcd4ce5823ccb6c29adc8890dcdfe4');
assert.equal(createHash('sha256').update(fs.readFileSync(path.join(root,'cv/mohammadreza-halakoo-resume-en-2026-12-26.docx'))).digest('hex'),'0e48b3b4c5c423100c4009d196d67bf64b774e8d88e433893f02cc1439abfa26');
assert.match(source,/rel="canonical" href="https:\/\/mohammadrezahalakoo\.github\.io\//);
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--disable-dev-shm-usage']});
 let passed=0;
 try {
  for (const [w,h] of [[360,800],[390,844],[768,1024],[1348,936]]) {
   const page=await browser.newPage({viewport:{width:w,height:h},reducedMotion:'reduce'});
   const errors=[];page.on('pageerror',e=>errors.push(String(e)));
   await page.goto(pathToFileURL(path.join(root,'index.html')).href);
   await page.waitForLoadState('load');
   for(const lang of ['en','fa']){
    await page.reload();await page.waitForFunction(()=>{const v=document.querySelector('video');return !v.paused&&v.currentTime>0&&v.autoplay},null,{timeout:8000});
    await page.locator('#'+lang).click();
    const m=await page.evaluate(()=>{const b=(s)=>{const a=document.querySelector(s),r=a.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}};return {w:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,lang:document.documentElement.lang,dir:document.documentElement.dir,heading:b('h1'),role:b('.role'),cta:b('.cta'),video:b('video'),pause:b('#chronicle-toggle'),headerIcons:[...document.querySelectorAll('.social-icon')].map(e=>{let r=e.getBoundingClientRect();return {w:r.width,left:r.left,right:r.right}}),paused:document.querySelector('video').paused,focusable:!document.querySelector('#chronicle-toggle').hidden,hrefs:[...document.querySelectorAll('a[href^="#"]')].every(a=>!!document.querySelector(a.getAttribute('href'))),h1s:document.querySelectorAll('h1').length,links:document.querySelectorAll('a[href]').length,objectFit:getComputedStyle(document.querySelector('video')).objectFit,proof:b('.proof-strip'),work:b('#work'),proofTargets:[...document.querySelectorAll('.proof-link')].map(e=>({href:e.getAttribute('href'),height:e.getBoundingClientRect().height})),caseCards:[...document.querySelectorAll('.case-study')].map(e=>e.getBoundingClientRect().width),published:document.querySelectorAll('.paper-published').length};});
    const label=w+'x'+h+' '+lang;
    assert.equal(m.lang,lang,label);assert.equal(m.dir,lang==='fa'?'rtl':'ltr',label);assert.equal(m.scrollWidth,m.w,'horizontal overflow '+label);
    assert.ok(m.heading.bottom<=h&&m.role.bottom<=h&&m.cta.bottom<=h,'identity or CTA below fold '+label);
    assert.ok(m.pause.y>=m.video.bottom-1,'pause overlaps banner '+label);if(w>=768)assert.ok(m.pause.bottom<=h,'desktop/tablet pause below fold '+label);assert.ok(m.pause.h>=44&&m.focusable,'pause size/state '+label);
    assert.ok(m.headerIcons.length===9&&m.headerIcons.every(x=>x.w>=24&&x.left>=-1&&x.right<=w+1),'social target bounds '+label);
    assert.equal(m.paused,false,'owner-requested default motion with accessible pause '+label);assert.equal(await page.locator('video').getAttribute('src'),'assets/intelligence-chronicle-v20.mp4');assert.equal(await page.locator('video').getAttribute('poster'),'assets/intelligence-chronicle-v15-poster.png');assert.equal(m.objectFit,'contain');assert.equal(m.h1s,1);assert.equal(m.hrefs,true);assert.equal(m.links,48);const kaggle=page.locator('.social-header a[href="https://www.kaggle.com/asheghsadwarrior"]');const kaggleAbout=page.locator('#about a[href="https://www.kaggle.com/asheghsadwarrior"]');assert.equal(await kaggle.count(),1);assert.equal(await kaggleAbout.count(),1);assert.equal(await kaggle.getAttribute("target"),"_blank");assert.match(await kaggle.getAttribute("rel"),/noopener/);assert.match(await kaggle.getAttribute("aria-label"),/Kaggle/);assert.equal(await kaggleAbout.getAttribute("target"),"_blank");assert.ok(await kaggle.isVisible()&&await kaggleAbout.isVisible());assert.match(await kaggleAbout.innerText(),/Kaggle/);for(const ext of ['pdf','docx']){const dl=page.locator(`a[download][href="cv/mohammadreza-halakoo-resume-en-2026-12-26.${ext}"]`);assert.equal(await dl.count(),1);assert.ok(await dl.isVisible());}assert.ok(await page.locator('#project-lab a[href="projects/invoice/"]').isVisible());assert.ok(await page.locator('.top .navlinks a[href="projects/"]').isVisible());assert.equal(await page.locator('link[href^="assets/chronicle-preview.css"]').getAttribute('href'),'assets/chronicle-preview.css?v=16.1');assert.equal(await page.locator('.chronicle-profile').getAttribute('href'),'https://huggingface.co/MohammadReza-Halakoo');assert.ok(await page.locator('.chronicle-profile').evaluate(e=>{const r=e.getBoundingClientRect(),v=document.querySelector('video').getBoundingClientRect();return r.top>=v.bottom-1&&r.height>=44}),'profile below banner '+label);assert.ok(await page.locator('.top .navlinks a').evaluateAll(nodes=>nodes.every(e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44})),'primary touch targets '+label);assert.equal(await page.locator('.paper-published a').innerText(),lang==='en'?'Read ASR analysis':'مطالعه تحلیل گفتار');assert.equal(await page.locator('#ashegh-flow').count(),1);assert.equal(await page.locator('#ashegh-flow h3 span[lang='+lang+']').innerText(),lang==='en'?'Creator of the Ashegh Flow System':'مبدع و طراح Ashegh Flow System');assert.ok(await page.locator('#ashegh-flow .case-note').isVisible());assert.equal(await page.locator('#ashegh-flow a[href="case-studies/ashegh-flow/"]').count(),1);assert.equal(m.proofTargets.length,4);assert.ok(m.proofTargets.every(x=>x.height>=44));assert.equal(m.published,1);if(w>=1051){assert.ok(m.video.h<=360,'desktop media height '+label);assert.ok(m.proof.bottom<=h,'desktop proof below fold '+label);assert.ok(m.work.y<=h,'desktop work starts below fold '+label);assert.ok(Math.abs(m.caseCards[0]-m.caseCards[1])<=1,'unequal case studies '+label);}
    await page.locator('#theme').click();
    const colors=await page.evaluate(()=>{let a=document.querySelector('.social-icon'),p=a.querySelector('.social-cutout'),r=a.querySelector('rect');return {background:getComputedStyle(a).backgroundColor,icon:getComputedStyle(r).fill,cutout:getComputedStyle(p).fill,theme:document.body.dataset.theme}});
    assert.equal(colors.theme,'light');assert.notEqual(colors.icon,colors.cutout);assert.equal(colors.background,colors.cutout);await page.locator('#theme').click();
    await page.locator('#chronicle-toggle').focus();assert.ok(await page.locator('#chronicle-toggle').evaluate(e=>e===document.activeElement));await page.keyboard.press('Space');await page.waitForFunction(()=>document.querySelector('video').paused,null,{timeout:5000});
    await page.keyboard.press('Space');await page.waitForFunction(()=>!document.querySelector('video').paused,null,{timeout:5000});await page.waitForFunction(()=>{const v=document.querySelector('video');return v.videoWidth===1600&&v.videoHeight===900&&Math.abs(v.duration-12)<0.05&&v.currentTime>0&&v.muted},null,{timeout:5000});
    await page.keyboard.press('Space');await page.waitForFunction(()=>document.querySelector('video').paused,null,{timeout:5000});
    const navWork=page.locator('.top .navlinks a[href="#work"]');await navWork.focus();await page.keyboard.press('Enter');await page.waitForFunction(()=>document.activeElement?.id==='work'&&document.querySelector('#work').getBoundingClientRect().top>=document.querySelector('.top').getBoundingClientRect().bottom-1,null,{timeout:5000});await page.evaluate(()=>window.scrollTo(0,0));const hf=page.locator('.chronicle-profile');await hf.focus();assert.ok(await hf.evaluate(e=>document.activeElement===e),'profile keyboard focus '+label);await page.evaluate(()=>window.scrollTo(0,0));assert.deepEqual(errors,[]);const proof=page.locator('.proof-link').first();await proof.focus();assert.ok(await proof.evaluate(e=>document.activeElement===e),'proof keyboard focus '+label);await page.evaluate(()=>window.scrollTo(0,0));if(w===390||w===1348){await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});const audit=await page.evaluate(()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));const critical=audit.violations.filter(v=>v.impact==='critical'||v.impact==='serious');assert.deepEqual(critical.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],'critical/serious dark axe '+label);await page.locator('#theme').click();const lightAudit=await page.evaluate(()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));const lightCritical=lightAudit.violations.filter(v=>v.impact==='critical'||v.impact==='serious');assert.deepEqual(lightCritical.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],'critical/serious light axe '+label);await page.locator('#theme').click();}if(process.env.PORTFOLIO_QA_DIR){fs.mkdirSync(process.env.PORTFOLIO_QA_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.PORTFOLIO_QA_DIR,`portfolio-${w}-${lang}.png`),fullPage:true,animations:'disabled'});}passed++;
    console.log('PASS',label,'identity bottom',Math.round(m.role.bottom),'CTA bottom',Math.round(m.cta.bottom),'pause bottom',Math.round(m.pause.bottom),'overflow',m.scrollWidth-m.w,'icons',m.headerIcons.length);
   }
   await page.close();
  }
  assert.equal(passed,8);
  for(const w of [320,620,621,1050,1051]){const edge=await browser.newPage({viewport:{width:w,height:900}});await edge.goto(pathToFileURL(path.join(root,'index.html')).href);for(const lang of ['en','fa']){await edge.locator('#'+lang).click();const bounds=await edge.locator('.social-header .social-icon').evaluateAll(nodes=>nodes.map(e=>{const r=e.getBoundingClientRect();return {left:r.left,right:r.right,width:r.width}}));assert.equal(bounds.length,9);assert.ok(bounds.every(x=>x.left>=-1&&x.right<=w+1&&x.width>=24),'edge social bounds '+w+' '+lang);assert.equal(await edge.evaluate(()=>document.documentElement.scrollWidth),w,'edge overflow '+w+' '+lang);}await edge.close();console.log('PASS nine-icon responsive edge',w);}
  for(const viewport of [{width:390,height:844},{width:1348,height:936}]){
   const page=await browser.newPage({...((viewport.width<500)?devices['Pixel 7']:{}),viewport,reducedMotion:'no-preference'});
   await page.goto(pathToFileURL(path.join(root,'index.html')).href);
   await page.waitForFunction(()=>{const v=document.querySelector('video');return !v.paused&&v.currentTime>0&&v.loop&&v.muted&&v.playsInline&&v.autoplay},null,{timeout:8000});
   assert.equal(await page.locator('video').getAttribute('autoplay'),'');
   assert.equal(await page.locator('video').getAttribute('preload'),'auto');
   if(viewport.width<500){await page.evaluate(()=>{const v=document.querySelector('video');let previous=v.currentTime;window.__wraps=0;v.addEventListener('timeupdate',()=>{if(previous>10&&v.currentTime<2)window.__wraps++;previous=v.currentTime})});await page.waitForFunction(()=>window.__wraps>=2,null,{timeout:30000});console.log('PASS cold mobile actual two complete twelve-second wraps');}
   for(let i=0;i<2;i++){await page.evaluate(()=>document.querySelector('video').currentTime=11.6);await page.waitForFunction(()=>{const v=document.querySelector('video');return v.currentTime<1&&!v.paused},null,{timeout:5000});await page.waitForTimeout(300)}
   const button=page.locator('#chronicle-toggle');await button.click();
   await page.waitForFunction(()=>document.querySelector('video').paused);
   const pausedAt=await page.locator('video').evaluate(v=>v.currentTime);
   await page.evaluate(()=>{window.dispatchEvent(new Event('focus'));window.dispatchEvent(new Event('pageshow'));document.dispatchEvent(new Event('visibilitychange'))});
   await page.waitForTimeout(600);assert.equal(await page.locator('video').evaluate(v=>v.currentTime),pausedAt);
   await button.click();await page.waitForFunction(()=>!document.querySelector('video').paused);
   // Simulate browser suspension on hidden tab, then resume on visible.
   await page.evaluate(()=>{Object.defineProperty(document,'hidden',{configurable:true,value:true});document.querySelector('video').pause();document.dispatchEvent(new Event('visibilitychange'))});
   await page.waitForTimeout(600);assert.equal(await page.locator('video').evaluate(v=>v.paused),true);
   await page.evaluate(()=>{delete document.hidden;document.dispatchEvent(new Event('visibilitychange'))});
   await page.waitForFunction(()=>!document.querySelector('video').paused);
   await button.click();await page.waitForFunction(()=>document.querySelector('video').paused);
   await page.reload();await page.waitForFunction(()=>{const v=document.querySelector('video');return !v.paused&&v.currentTime>0&&v.autoplay},null,{timeout:8000});
   await page.close();console.log('PASS cold autoplay, wraps, manual pause persistence, simulated visibility recovery and fresh reload',viewport.width);
  }
  console.log('PASS all 8 viewport/language regression cases; no page JS errors; V15 original/poster and V20 localized speech-motion SHA256 verified');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
