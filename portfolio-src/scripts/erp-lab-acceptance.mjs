import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
const base='http://127.0.0.1:18587',server=spawn('python',['-m','http.server','18587','--bind','127.0.0.1','--directory','..'],{stdio:'ignore'});await new Promise(r=>setTimeout(r,500));
const browser=await chromium.launch({executablePath:process.env.CHROME_PATH,headless:true,args:['--disable-dev-shm-usage']});
try {
 for(const width of [320,360,390,768,1280]){
  const p=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'}),errors=[],external=[];p.on('pageerror',e=>errors.push(String(e)));p.on('request',r=>!r.url().startsWith(base)&&external.push(r.url()));
  await p.goto(base+'/projects/erp-learning-lab/');await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));
  for(const lang of ['en','fa']){
    if(lang==='fa')await p.getByRole('button',{name:'فارسی'}).click();
    assert.equal(await p.locator('html').getAttribute('dir'),lang==='fa'?'rtl':'ltr');
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width);
    assert(await p.locator('.erp-lab button').evaluateAll(bs=>bs.every(b=>b.getBoundingClientRect().height>=44)));
    assert.equal(await p.locator('.erp-active').evaluate(e=>getComputedStyle(e).transitionDuration),'0s');
    if([390,1280].includes(width)){await p.addScriptTag({path:'node_modules/axe-core/axe.min.js'});const errors=await p.evaluate(async()=>{return (await window.axe.run({runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>v.id)});assert.deepEqual(errors,[]);}
  }
  await p.getByRole('button',{name:'بعدی',exact:true}).focus();await p.keyboard.press('Enter');assert.equal(await p.locator('.erp-active strong').innerText(),'بازبینی');
  await p.getByRole('button',{name:'نمایش پاسخ'}).click();assert.match(await p.locator('.erp-flash').innerText(),/کامل بودن/);
  assert(await p.getByRole('button',{name:'ثبت نتیجه تمرین'}).isDisabled());await p.locator('input[type=radio]').nth(1).check();await p.getByRole('button',{name:'ثبت نتیجه تمرین'}).click();assert.equal(await p.locator('progress').getAttribute('value'),'1');
  await p.locator('#erp-scenario').selectOption('1');assert.equal(await p.locator('.erp-active strong').innerText(),'شمارش');assert(await p.getByRole('button',{name:'ثبت نتیجه تمرین'}).isDisabled());assert.equal(await p.locator('progress').getAttribute('value'),'0');await p.locator('input[type=radio]').nth(0).check();await p.getByRole('button',{name:'ثبت نتیجه تمرین'}).click();assert.equal(await p.locator('progress').getAttribute('value'),'1');await p.locator('#erp-scenario').selectOption('2');assert.equal(await p.locator('progress').getAttribute('value'),'0');await p.locator('input[type=radio]').nth(2).check();await p.getByRole('button',{name:'ثبت نتیجه تمرین'}).click();assert.equal(await p.locator('progress').getAttribute('value'),'1');await p.locator('#erp-scenario').selectOption('0');assert.equal(await p.locator('progress').getAttribute('value'),'1');await p.reload();await p.waitForFunction(()=>document.querySelector('progress').value===1);await p.getByRole('button',{name:'Reset demo'}).click();assert.equal(await p.locator('progress').getAttribute('value'),'0');
  assert.deepEqual(errors,[]);assert.deepEqual(external,[]);await p.close();console.log('PASS',width,'EN/FA, touch, reduced motion, keyboard, quiz, persistence, no external requests');
 }
 const p=await browser.newPage();await p.goto(base+'/projects/erp-learning-lab/');await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));await p.getByRole('button',{name:'Play',exact:true}).click();await p.waitForFunction(()=>document.querySelector('.erp-active strong').textContent==='Review');await p.getByRole('button',{name:'Pause'}).click();await p.waitForTimeout(1500);assert.equal(await p.locator('.erp-active strong').innerText(),'Review');await p.getByRole('button',{name:'Replay'}).click();assert.equal(await p.locator('.erp-active strong').innerText(),'Request');await p.goto(base+'/');await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));await p.locator('[role=tab][id$="-tab-work"]').click();await p.locator('#erp-learning-work a[href="projects/erp-learning-lab/"]').click();assert(p.url().endsWith('/projects/erp-learning-lab/'));await p.goto(base+'/');await p.waitForFunction(()=>!document.querySelector('astro-island[ssr]'));await p.locator('[role=tab][id$="-tab-project-lab"]').click();await p.locator('#project-lab a[href="projects/erp-learning-lab/"]').click();assert(p.url().endsWith('/projects/erp-learning-lab/'));await p.locator('.erp-top a').click();assert(p.url().endsWith('/projects/'));assert.equal(await p.locator('a[href="erp-learning-lab/"]').count(),1);await p.close();console.log('PASS play/pause/replay + home tab and projects route');
} finally {await browser.close();server.kill()}
