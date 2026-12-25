const { chromium } = require('playwright');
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
 ['assets/intelligence-chronicle-v15-poster.png','2615732345b86d89f7d0b43907b4d7f32de87af533cad7478b363c7a3f5ac10f']
]) assert.equal(createHash('sha256').update(fs.readFileSync(path.join(root,file))).digest('hex'),hash,file);
const originalHrefs=["#main","https://www.linkedin.com/in/mohammadreza-halakoo/","https://github.com/MohammadRezaHalakoo","https://huggingface.co/MohammadReza-Halakoo","https://x.com/MRH_Sad_Warrior","https://www.facebook.com/mohammadrezahalakoo.2026","https://www.youtube.com/@theSoulVoyager","https://www.tiktok.com/@thesoulvoyager_","mailto:halakoo.mohammadreza@gmail.com","#main","#work","#research","#method","#about","#work","#about","https://mohammadrezahalakoo.github.io/ashegh-ai-tool-atlas-/","https://mohammadrezahalakoo.github.io/trust-intelligence-academy-pages/","#research","#method","https://www.linkedin.com/pulse/open-asr-leaderboard-what-should-persian-whisper-actually-halakoo-ngr8e/","https://www.linkedin.com/in/mohammadreza-halakoo","https://github.com/MohammadRezaHalakoo","https://huggingface.co/MohammadReza-Halakoo","https://x.com/MRH_Sad_Warrior","https://www.facebook.com/mohammadrezahalakoo.2026","https://www.youtube.com/@theSoulVoyager","https://www.tiktok.com/@thesoulvoyager_"];
const keptHrefs=[...source.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(x=>x[1]);
for(const href of new Set(originalHrefs))assert.ok(keptHrefs.filter(x=>x===href).length>=originalHrefs.filter(x=>x===href).length,'original href lost '+href);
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
    await page.locator('#'+lang).click();
    const m=await page.evaluate(()=>{const b=(s)=>{const a=document.querySelector(s),r=a.getBoundingClientRect();return {x:r.x,y:r.y,w:r.width,h:r.height,right:r.right,bottom:r.bottom}};return {w:document.documentElement.clientWidth,scrollWidth:document.documentElement.scrollWidth,lang:document.documentElement.lang,dir:document.documentElement.dir,heading:b('h1'),role:b('.role'),cta:b('.cta'),video:b('video'),pause:b('#chronicle-toggle'),headerIcons:[...document.querySelectorAll('.social-icon')].map(e=>{let r=e.getBoundingClientRect();return {w:r.width,left:r.left,right:r.right}}),paused:document.querySelector('video').paused,focusable:!document.querySelector('#chronicle-toggle').hidden,hrefs:[...document.querySelectorAll('a[href^="#"]')].every(a=>!!document.querySelector(a.getAttribute('href'))),h1s:document.querySelectorAll('h1').length,links:document.querySelectorAll('a[href]').length,objectFit:getComputedStyle(document.querySelector('video')).objectFit,proof:b('.proof-strip'),work:b('#work'),proofTargets:[...document.querySelectorAll('.proof-link')].map(e=>({href:e.getAttribute('href'),height:e.getBoundingClientRect().height})),caseCards:[...document.querySelectorAll('.case-study')].map(e=>e.getBoundingClientRect().width),published:document.querySelectorAll('.paper-published').length};});
    const label=w+'x'+h+' '+lang;
    assert.equal(m.lang,lang,label);assert.equal(m.dir,lang==='fa'?'rtl':'ltr',label);assert.equal(m.scrollWidth,m.w,'horizontal overflow '+label);
    assert.ok(m.heading.bottom<=h&&m.role.bottom<=h&&m.cta.bottom<=h,'identity or CTA below fold '+label);
    assert.ok(m.pause.y>=0&&m.pause.bottom<=h,'pause below fold '+label);assert.ok(m.pause.h>=44&&m.focusable,'pause size/state '+label);
    assert.ok(m.headerIcons.length===8&&m.headerIcons.every(x=>x.w>=24&&x.left>=-1&&x.right<=w+1),'social target bounds '+label);
    assert.equal(m.paused,true,'reduced motion '+label);assert.equal(await page.locator('video').getAttribute('src'),'assets/intelligence-chronicle-v15.mp4');assert.equal(await page.locator('video').getAttribute('poster'),'assets/intelligence-chronicle-v15-poster.png');assert.equal(m.objectFit,'contain');assert.equal(m.h1s,1);assert.equal(m.hrefs,true);assert.equal(m.links,32);assert.ok(await page.locator('.top .navlinks a').evaluateAll(nodes=>nodes.every(e=>{const r=e.getBoundingClientRect();return r.width>=44&&r.height>=44})),'primary touch targets '+label);assert.equal(await page.locator('.paper-published a').innerText(),lang==='en'?'Read ASR analysis':'مطالعه تحلیل گفتار');assert.equal(await page.locator('#ashegh-flow').count(),1);assert.equal(await page.locator('#ashegh-flow h3 span[lang='+lang+']').innerText(),lang==='en'?'Creator of the Ashegh Flow System':'مبدع و طراح Ashegh Flow System');assert.ok(await page.locator('#ashegh-flow .case-note').isVisible());assert.equal(await page.locator('#ashegh-flow a').count(),0);assert.equal(m.proofTargets.length,4);assert.ok(m.proofTargets.every(x=>x.height>=44));assert.equal(m.published,1);if(w>=1051){assert.ok(m.video.h<=360,'desktop media height '+label);assert.ok(m.proof.bottom<=h,'desktop proof below fold '+label);assert.ok(m.work.y<=h,'desktop work starts below fold '+label);assert.ok(Math.abs(m.caseCards[0]-m.caseCards[1])<=1,'unequal case studies '+label);}
    await page.locator('#theme').click();
    const colors=await page.evaluate(()=>{let a=document.querySelector('.social-icon'),p=a.querySelector('.social-cutout'),r=a.querySelector('rect');return {background:getComputedStyle(a).backgroundColor,icon:getComputedStyle(r).fill,cutout:getComputedStyle(p).fill,theme:document.body.dataset.theme}});
    assert.equal(colors.theme,'light');assert.notEqual(colors.icon,colors.cutout);assert.equal(colors.background,colors.cutout);await page.locator('#theme').click();
    await page.locator('#chronicle-toggle').focus();assert.ok(await page.locator('#chronicle-toggle').evaluate(e=>e===document.activeElement));await page.keyboard.press('Space');await page.waitForFunction(()=>!document.querySelector('video').paused,null,{timeout:5000});await page.waitForFunction(()=>{const v=document.querySelector('video');return v.videoWidth===1600&&v.videoHeight===900&&Math.abs(v.duration-12)<0.05&&v.currentTime>0&&v.muted},null,{timeout:5000});
    await page.keyboard.press('Space');await page.waitForFunction(()=>document.querySelector('video').paused,null,{timeout:5000});
    const navWork=page.locator('.top .navlinks a[href="#work"]');await navWork.focus();await page.keyboard.press('Enter');await page.waitForFunction(()=>document.activeElement?.id==='work'&&document.querySelector('#work').getBoundingClientRect().top>=document.querySelector('.top').getBoundingClientRect().bottom-1,null,{timeout:5000});await page.evaluate(()=>window.scrollTo(0,0));assert.deepEqual(errors,[]);const proof=page.locator('.proof-link').first();await proof.focus();assert.ok(await proof.evaluate(e=>document.activeElement===e),'proof keyboard focus '+label);await page.evaluate(()=>window.scrollTo(0,0));if(w===390||w===1348){await page.addScriptTag({path:require.resolve('axe-core/axe.min.js')});const audit=await page.evaluate(()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));const critical=audit.violations.filter(v=>v.impact==='critical'||v.impact==='serious');assert.deepEqual(critical.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],'critical/serious dark axe '+label);await page.locator('#theme').click();const lightAudit=await page.evaluate(()=>axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}}));const lightCritical=lightAudit.violations.filter(v=>v.impact==='critical'||v.impact==='serious');assert.deepEqual(lightCritical.map(v=>({id:v.id,nodes:v.nodes.map(n=>n.target)})),[],'critical/serious light axe '+label);await page.locator('#theme').click();}if(process.env.PORTFOLIO_QA_DIR){fs.mkdirSync(process.env.PORTFOLIO_QA_DIR,{recursive:true});await page.screenshot({path:path.join(process.env.PORTFOLIO_QA_DIR,`portfolio-${w}-${lang}.png`),fullPage:true,animations:'disabled'});}passed++;
    console.log('PASS',label,'identity bottom',Math.round(m.role.bottom),'CTA bottom',Math.round(m.cta.bottom),'pause bottom',Math.round(m.pause.bottom),'overflow',m.scrollWidth-m.w,'icons',m.headerIcons.length);
   }
   await page.close();
  }
  assert.equal(passed,8);console.log('PASS all 8 viewport/language regression cases; no page JS errors; approved V15 video/poster SHA256 verified; previous banner preserved');
 }finally{await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
