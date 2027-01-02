const assert=require('node:assert/strict');const fs=require('node:fs');const path=require('node:path');const vm=require('node:vm');const html=fs.readFileSync(path.join(__dirname,'../../projects/sales-assistant/index.html'),'utf8');const ctx={module:{exports:{}}};vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],ctx);const a=ctx.module.exports;let n=0;function test(name,fn){fn();n++;console.log('PASS '+name)}
test('10 synthetic SKUs',()=>{assert.equal(a.products.length,10);assert.equal(new Set(a.products.map(p=>p.sku)).size,10)});
test('Persian and Arabic numeral parsing',()=>assert.equal(a.integer('۱۲٣'),123));
test('CSV CRLF + BOM',()=>assert.equal(a.orderImport('\uFEFFsku,qty\r\nP01,۲')[0].qty,2));
test('Excel TSV input',()=>assert.equal(JSON.stringify(a.orderImport('sku\tqty\nP02\t۳')),'[{"sku":"P02","qty":3}]'));
test('unknown SKU rejected',()=>assert.throws(()=>a.orderImport('sku,qty\nP99,1')));
test('duplicate SKU rejected',()=>assert.throws(()=>a.orderImport('sku,qty\nP01,1\nP01,2')));
test('negative or zero orders rejected',()=>{assert.throws(()=>a.orderImport('sku,qty\nP01,-1'));assert.throws(()=>a.orderImport('sku,qty\nP01,0'))});
test('bounded input',()=>assert.throws(()=>a.orderImport('sku,qty\nP01,10001')));
test('bad header rejected',()=>assert.throws(()=>a.orderImport('sku,stock\nP01,1')));
test('atomic stock update',()=>{const p=a.stockImport('sku,stock\nP02,8');assert.equal(p.find(x=>x.sku==='P02').stock,8);assert.equal(a.products.find(x=>x.sku==='P02').stock,3);assert.equal(p.find(x=>x.sku==='P01').stock,12)});
test('order sum and shortages',()=>{const s=a.summary(a.products,a.orderImport('sku,qty\nP01,2\nP02,5\nP07,1'));assert.equal(s.total,250000);assert.equal(s.qty,8);assert.equal(s.count,3);assert.equal(s.shortage[0].shortage,2);assert.equal(s.low.length,5)});
test('zero stock allowed',()=>assert.equal(a.stockImport('sku,stock\nP01,0').find(p=>p.sku==='P01').stock,0));
test('FAQ deterministic source',()=>assert.equal(a.ask('زمان ارسال چقدر است؟').source,'FAQ-01'));
test('unknown/ambiguous query escalates',()=>{assert.equal(a.ask('چطور وارد حساب شوم؟').kind,'handoff');assert.equal(a.ask('ارسال و پرداخت').kind,'handoff')});
console.log('PASS total '+n);

/* DOM-stub regression: execute actual embedded script, not a browser/viewport test. */
class StubElement{constructor(){this.value='';this.textContent='';this.children=[];this.handlers={}}addEventListener(k,f){this.handlers[k]=f}click(){this.handlers.click?.()}append(e){this.children.push(e)}replaceChildren(){this.children=[]}}
const el=Object.fromEntries([...html.matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new StubElement()]));
vm.runInNewContext(html.match(/<script>([\s\S]*?)<\/script>/)[1],{document:{getElementById:id=>el[id],createElement:()=>new StubElement()},Intl});
const stale='نتیجه‌های نمایش داده‌شده مربوط به آخرین ورودی معتبر هستند؛ این ورودی اعمال نشد.';
const capture=()=>JSON.stringify([el.count.textContent,el.qty.textContent,el.total.textContent,el.low.textContent,el.warning.textContent,el.orderBody.children,el.stockBody.children]);
test('atomic live status for previous-valid-result warning',()=>assert.match(html,/<p class="notice" role="status" aria-live="polite" aria-atomic="true" id="status"><\/p>/));
test('invalid order/blank/invalid stock preserve valid output and identify it',()=>{let before=capture();for(const [field,button,value] of [['orderInput','orderGo','sku,qty\nP99,1'],['orderInput','orderGo',''],['stockInput','stockGo','sku,stock\nP02,-1']]){el[field].value=value;el[button].click();assert.ok(el.status.textContent.includes(stale));assert.match(el.status.textContent,/^خطا:/);assert.equal(capture(),before)}});
test('successful order clears prior-result warning and updates totals',()=>{el.orderInput.value='sku,qty\nP01,۲\nP02,۳';el.orderGo.click();assert.equal(el.status.textContent,'ورودی با موفقیت پردازش شد.');assert.equal(el.total.textContent,new Intl.NumberFormat('fa-IR').format(124000)+' تومان');assert.ok(!el.status.textContent.includes(stale))});
test('successful stock clears prior-result warning',()=>{el.stockInput.value='sku,stock\nP99,1';el.stockGo.click();assert.ok(el.status.textContent.includes(stale));el.stockInput.value='sku\tstock\nP02\t۸';el.stockGo.click();assert.equal(el.status.textContent,'ورودی با موفقیت پردازش شد.');assert.ok(!el.status.textContent.includes(stale));assert.match(el.warning.textContent,/ثبت نشده/)});
test('reset clears prior-result warning and restores original sample',()=>{el.orderInput.value='sku,qty\nP01,0';el.orderGo.click();assert.ok(el.status.textContent.includes(stale));el.reset.click();assert.equal(el.status.textContent,'داده نمونه بازنشانی شد.');assert.equal(el.total.textContent,new Intl.NumberFormat('fa-IR').format(250000)+' تومان');assert.equal(el.orderBody.children.length,3);assert.ok(!el.status.textContent.includes(stale))});
console.log('PASS total '+n+' (14 original logic + 5 status/DOM-stub regressions)');