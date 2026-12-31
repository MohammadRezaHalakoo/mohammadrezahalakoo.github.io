import {chromium} from 'playwright';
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
   await hit(page.locator('.tap'));await hit(page.locator('summary'));await gutter(page.locator('main'),width);
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth),width);
   const detail=page.locator('details').first();assert.equal(await detail.getAttribute('open'),null);await detail.locator('summary').click();assert.notEqual(await detail.getAttribute('open'),null);assert(await detail.locator('ol').isVisible());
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
}finally{await browser.close();server.kill()}
