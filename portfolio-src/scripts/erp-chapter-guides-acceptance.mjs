import {chromium} from 'playwright';
import {runChapterShellAcceptance} from './erp-chapter-shell-acceptance.mjs';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {chapters,lessons} from '../src/components/public-erp-curriculum.ts';
import {chapterSlugs,chapterCanonical} from './erp-chapter-guides.mjs';
const base='http://127.0.0.1:18591',root=base+'/projects/erp-learning-lab/',server=spawn('python',['-m','http.server','18591','--bind','127.0.0.1','--directory','..'],{stdio:'ignore'});await new Promise(r=>setTimeout(r,500));
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--disable-dev-shm-usage']});
const hit=async(locator)=>assert(await locator.evaluateAll(es=>es.every(e=>{let b=e.getBoundingClientRect();return b.width>=44&&b.height>=44})));
const gutter=async(locator,width)=>assert.deepEqual(await locator.evaluate(e=>{const s=getComputedStyle(e);return[s.paddingInlineStart,s.paddingInlineEnd]}),Array(2).fill(width<=768?'12px':'24px'));
try{
 for(const width of [320,390,768,769,1280])for(const colorScheme of ['light','dark']){
  const page=await browser.newPage({viewport:{width,height:900},colorScheme,javaScriptEnabled:false}),outside=[],failed=[];
  page.on('request',r=>{if(!r.url().startsWith(base)&&!r.url().startsWith('data:'))outside.push(r.url())});
  page.on('response',r=>{if(r.status()>=400)failed.push(r.url())});
  assert.equal((await page.goto(root)).status(),200);
  const directory=page.locator('[data-erp-public-chapters]'),links=directory.locator('a');
  assert.equal(await links.count(),11);assert.deepEqual(await links.evaluateAll(es=>es.map(e=>e.getAttribute('href'))),chapterSlugs.map(s=>'chapters/'+s+'/'));
  await gutter(directory,width);await hit(links);
  for(let i=0;i<chapterSlugs.length;i++){
   const expected=lessons.filter(l=>l.chapter===i);
   assert.equal((await page.goto(root+'chapters/'+chapterSlugs[i]+'/')).status(),200);
   assert.equal(await page.locator('h1').count(),1);
   assert.equal(await page.locator('link[rel=canonical]').getAttribute('href'),chapterCanonical(i));
   assert.deepEqual(await page.locator('[data-lesson]').evaluateAll(es=>es.map(e=>e.dataset.lesson)),expected.map(l=>l.id));
   assert.equal(await page.locator('a[href="../../#chapter-'+(i+1)+'"]').count(),1);
   assert.deepEqual(await page.locator('[data-lesson] a').evaluateAll(es=>es.map(e=>e.getAttribute('href'))),expected.map(l=>'../../#lesson-'+l.id));
   assert.equal(await page.locator('.guide-brand img').count(),1);assert.equal(await page.locator('.guide-nav a').count(),5);await hit(page.locator('.guide-nav a'));assert.equal(await page.locator('.guide-settings').isVisible(),false);
   await hit(page.locator('.tap'));await hit(page.locator('summary'));await gutter(page.locator('main'),width);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
   const motion=page.locator('[data-erp-motion="erp-5"]');assert.equal(await motion.count(),i===2?1:0);if(i===2){assert.equal(await motion.locator('[data-part=stock]').count(),5);assert.equal(await motion.locator('[data-part=gap]').count(),7);assert.match(await motion.locator('figcaption').innerText(),/12 needed − 5 available = 7 units/);await motion.scrollIntoViewIfNeeded();const cell=motion.locator('[data-part=stock]').first(),transform=()=>cell.evaluate(e=>getComputedStyle(e,'::after').transform);await page.waitForTimeout(1000);const x=await transform();await page.waitForTimeout(400);assert.notEqual(x,await transform());await hit(motion.locator('label'));await motion.locator('input').focus();await page.keyboard.press('Space');assert(await motion.locator('input').isChecked());assert.equal(await cell.evaluate(e=>getComputedStyle(e,'::after').animationName),'none');await page.keyboard.press('Space');await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await cell.evaluate(e=>getComputedStyle(e,'::after').animationName),'none');await page.emulateMedia({reducedMotion:'no-preference'});console.log('PASS public procurement semantic motion and still-view',width,colorScheme);}
   const recon=page.locator('[data-erp-motion="erp-8"]');assert.equal(await recon.count(),i===3?1:0);if(i===3){assert.equal(await recon.locator('[data-reconcile=ledger]').count(),12);assert.equal(await recon.locator('[data-reconcile=physical]').count(),10);assert.equal(await recon.locator('[data-reconcile=missing]').count(),2);assert.match(await recon.locator('figcaption').innerText(),/12 recorded − 10 counted = 2 units to investigate/);assert.match(await recon.locator('p').innerText(),/not authority to adjust records/);await recon.scrollIntoViewIfNeeded();const cell=recon.locator('[data-reconcile=missing]').first(),transform=()=>cell.evaluate(e=>getComputedStyle(e,'::after').transform);await page.waitForTimeout(750);const before=await transform();await page.waitForTimeout(300);assert.notEqual(before,await transform());await hit(recon.locator('label'));await recon.locator('input').focus();await page.keyboard.press('Space');assert(await recon.locator('input').isChecked());assert.equal(await cell.evaluate(e=>getComputedStyle(e,'::after').animationName),'none');await page.keyboard.press('Space');await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await cell.evaluate(e=>getComputedStyle(e,'::after').animationName),'none');await page.emulateMedia({reducedMotion:'no-preference'});console.log('PASS public inventory reconciliation and still-view',width,colorScheme);}
   const finance=page.locator('[data-erp-motion="erp-9"]');assert.equal(await finance.count(),i===4?1:0);if(i===4){const details=finance.locator('details'),summary=details.locator('summary');assert.equal(await details.getAttribute('open'),null);await hit(summary);await summary.focus();await page.keyboard.press('Enter');assert.notEqual(await details.getAttribute('open'),null);assert.equal(await finance.locator('[data-value=cost]').count(),4);assert.equal(await finance.locator('[data-value=gap]').count(),2);assert.match(await finance.innerText(),/سود خالص نیست/);assert.equal(await finance.locator('[data-guide-locale=en]').filter({hasText:'difference is not net profit'}).isVisible(),false);const cell=finance.locator('i').first();assert.equal(await cell.evaluate(e=>getComputedStyle(e).animationName),'erp-finance-reveal');await page.emulateMedia({reducedMotion:'reduce'});assert.equal(await cell.evaluate(e=>getComputedStyle(e).animationName),'none');await page.emulateMedia({reducedMotion:'no-preference'});await summary.focus();await page.keyboard.press('Enter');assert.equal(await details.getAttribute('open'),null);assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);console.log('PASS public finance open-on-demand calculation',width,colorScheme);}
   const learningDetails=page.locator('.lesson-outline > details');assert.equal(await learningDetails.count(),expected.length);const detail=learningDetails.first();assert.equal(await detail.getAttribute('open'),null);await detail.locator('summary').click();assert.notEqual(await detail.getAttribute('open'),null);assert(await detail.locator('ol').isVisible());
  }
  assert.deepEqual(outside,[]);assert.deepEqual(failed,[]);console.log('PASS 11 static chapters and directory',width,colorScheme,'all 61 lesson links, JS disabled');await page.close();
 }
 for(let i=0;i<chapterSlugs.length;i++){
  const l=lessons.find(x=>x.chapter===i),p=await browser.newPage({viewport:{width:390,height:900},reducedMotion:'reduce'}),guide=root+'chapters/'+chapterSlugs[i]+'/';
  await p.goto(guide);await p.locator('a[href="../../#chapter-'+(i+1)+'"]').click();
  await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));
  const button=p.locator('#erp-chapter-title-'+i);await button.waitFor({state:'visible'});assert.equal(await button.getAttribute('aria-expanded'),'true');assert.equal(new URL(p.url()).hash,'#chapter-'+(i+1));
  await p.goto(guide);await p.locator('a[href="../../#lesson-'+l.id+'"]').click();await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));
  const heading=p.locator('.lesson-hero h1');await heading.waitFor({state:'visible'});assert((await heading.innerText()).includes(l.title));assert.equal(new URL(p.url()).hash,'#lesson-'+l.id);
  console.log('PASS existing chapter+lesson interactive hashes',chapterSlugs[i],l.id);await p.close();
 }
 await runChapterShellAcceptance(browser,root,base);
}finally{await browser.close();server.kill()}
