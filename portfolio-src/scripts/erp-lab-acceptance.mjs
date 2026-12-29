import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const base='http://127.0.0.1:18587',server=spawn('python',['-m','http.server','18587','--bind','127.0.0.1','--directory','..'],{stdio:'ignore'});await new Promise(r=>setTimeout(r,500));
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--disable-dev-shm-usage']});
const nav=(p,n)=>p.locator('.side-nav,.bottom-nav').getByRole('button',{name:n,exact:true}).filter({visible:true});
try{
 for(const width of [320,360,390,768,1280]){
  const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'}),errors=[],external=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',r=>!r.url().startsWith(base)&&external.push(r.url()));
  await p.goto(base+'/projects/erp-learning-lab/');await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));
  assert.equal(await p.locator('.chapter-card').count(),11);assert.equal(await p.locator('html').getAttribute('dir'),'rtl');assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
  await p.getByRole('button',{name:'English',exact:true}).click();assert.equal(await p.locator('html').getAttribute('dir'),'ltr');assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
  await p.getByRole('button',{name:'فارسی',exact:true}).click();
  assert.equal(await p.locator('html').getAttribute('dir'),'rtl');assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
  await p.locator('.chapter-card').first().click();assert.equal(await p.locator('.lesson-card').count(),2);await p.locator('.lesson-card').first().click();
  assert.equal(await p.locator('.flow li').count(),4);await p.getByRole('button',{name:'بعدی',exact:true}).click();assert.match(await p.locator('.flow .active').innerText(),/تشخیص بخش/);assert.equal(await p.locator('.flow .active').evaluate(e=>getComputedStyle(e).animationName),'none');
  await p.getByRole('button',{name:'فلش‌کارت',exact:true}).click();await p.getByRole('button',{name:'نمایش پاسخ'}).click();assert(await p.locator('.answer').isVisible());
  await p.getByRole('button',{name:'آزمون',exact:true}).click();assert(await p.getByRole('button',{name:'ثبت تمرین'}).isDisabled());await p.locator('input[type=radio]').nth(0).check();await p.getByRole('button',{name:'ثبت تمرین'}).click();assert.match(await p.locator('.complete').innerText(),/ثبت شد/);
  await p.reload();await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));await p.waitForFunction(()=>document.querySelector('.hero-progress b').textContent==='1/61');
  await p.locator('#find').fill('Inventory reconciliation');assert.equal(await p.locator('.lesson-card').count(),1);await p.locator('.lesson-card').click();assert.match(await p.locator('.lesson-hero h1').innerText(),/تطبیق انبار/);await p.getByRole('button',{name:'موشن',exact:true}).click();assert.equal(await p.locator('.tour-grid button').count(),6);const v=p.locator('.motion-film video');assert.equal(await v.count(),1);assert.equal(await v.getAttribute('preload'),'none');assert.equal(await v.evaluate(e=>e.controls&&e.paused&&!e.autoplay),true);await p.locator('.tour-grid button').nth(1).click();await p.locator('.tour-stage').getByRole('button',{name:'بعدی',exact:true}).click();assert.equal(await p.locator('.tour-stage .flow .active').count(),1);
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);assert.deepEqual(errors,[]);assert.deepEqual(external,[]);await p.close();console.log('PASS',width,'FA/EN, chapter, lesson, search, recall, quiz, progress, reduced motion');
 }
 const p=await browser.newPage();await p.goto(base+'/projects/erp-learning-lab/');await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));await p.getByRole('button',{name:/ادامه یادگیری/}).click();await p.getByRole('button',{name:'پخش',exact:true}).click();await p.waitForFunction(()=>document.querySelector('.flow .active').textContent.includes('تشخیص بخش'));await p.getByRole('button',{name:'مکث',exact:true}).click();await p.waitForTimeout(1200);assert.match(await p.locator('.flow .active').innerText(),/تشخیص بخش/);
 await p.goto(base+'/');await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));await p.locator('[role=tab][id$="-tab-work"]').click();await p.locator('#erp-learning-work a[href="projects/erp-learning-lab/"]').click();assert(p.url().endsWith('/projects/erp-learning-lab/'));await p.goto(base+'/');await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));await p.locator('[role=tab][id$="-tab-project-lab"]').click();await p.locator('#project-lab a[href="projects/erp-learning-lab/"]').click();assert(p.url().endsWith('/projects/erp-learning-lab/'));await p.close();console.log('PASS actual timed replay/pause and Work/Lab card link');
}finally{await browser.close();server.kill()}
