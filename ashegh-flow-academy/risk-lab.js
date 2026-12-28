"use strict";
function riskMath(gain, loss, fee, slippage, n, k) {
 const values=[gain,loss,fee,slippage,n,k];
 if(values.some(x=>typeof x!=='number'||!Number.isFinite(x)||x>1e6)||gain<.01||loss<.01||fee<0||slippage<0||!Number.isInteger(n)||!Number.isInteger(k)||n<1||k<0||k>n) throw Error('اعداد معتبر وارد کن؛ شمار برد نمی‌تواند بیشتر از کل نمونه باشد.');
 const w=gain-fee,l=loss+fee+slippage,p=k/n,expected=p*w-(1-p)*l,be=w>0?l/(w+l):null;
 const z=1.959963984540054, a=z*z/n, center=(p+a/2)/(1+a),spread=z*Math.sqrt((p*(1-p)+a/4)/n)/(1+a);
 return {w,l,p,expected,be,low:Math.max(0,center-spread),high:Math.min(1,center+spread)};
}
if(typeof module!=='undefined'&&module.exports)module.exports={riskMath};
if(typeof document!=='undefined'){
 const $r=x=>document.getElementById(x), form=$r('risk-form'), out=$r('risk-output'), note=$r('risk-note');
 const num=x=>x.toLocaleString('fa-IR',{maximumFractionDigits:4}), percent=x=>num(100*x)+'٪';
 const result=()=>{try{
 const ids=['risk-win','risk-loss','risk-cost','risk-slip','risk-n','risk-k']; const vals=ids.map(id=>$r(id).value===''?NaN:$r(id).valueAsNumber);
 const m=riskMath(...vals); $r('risk-error').textContent='';out.hidden=false;
 $r('risk-w').textContent=num(m.w);$r('risk-l').textContent=num(m.l);$r('risk-be').textContent=m.be===null?'دست‌نیافتنی':percent(m.be);$r('risk-e').textContent=num(m.expected);
 $r('risk-ci').textContent='نسبت برد نمونه '+percent(m.p)+'؛ بازه تقریبی ۹۵٪ ویلسون '+percent(m.low)+' تا '+percent(m.high)+' (با فرض استقلال نمونه‌ها؛ نه پیش‌بینی).'+(vals[4]<100?' نمونه کوچک است.':'');
 $r('risk-summary').textContent=m.be===null?'برد خالص مثبت نیست؛ باخت و هزینه‌ها جبران‌پذیر نیستند.':m.expected>0?'در همین مثال و تحت مفروضات، میانگین مثبت است؛ نه شاهد سودآوری.':m.expected<0?'در همین مثال، با وجود نسبت برد نمونه، میانگین منفی است.':'در همین مثال، میانگین تقریباً صفر است.';
 $r('risk-bar').setAttribute('width',String(292*m.p));const marker=$r('risk-marker'); marker.style.display=m.be===null?'none':'';if(m.be!==null){marker.setAttribute('x1',String(14+292*m.be));marker.setAttribute('x2',String(14+292*m.be))}
 const rows=[.25,.5,.7,.9,1].map(p=>{const tr=document.createElement('tr');[percent(p),num(p*m.w-(1-p)*m.l)].forEach(val=>{const td=document.createElement('td');td.textContent=val;tr.append(td)});return tr});$r('risk-table').replaceChildren(...rows);
 }catch(e){$r('risk-error').textContent=e.message;out.hidden=true;}};
 form.addEventListener('submit',e=>{e.preventDefault();result()});form.addEventListener('reset',()=>setTimeout(result,0));
 form.addEventListener('input',()=>{out.hidden=true;$r('risk-error').textContent='برای دیدن نتیجه تازه، محاسبه آموزشی را بزن.'});
 try {note.value=localStorage.getItem('af-academy-public-risk-note-v1')||'';}catch{}
 $r('risk-save').addEventListener('click',()=>{const v=note.value.trim();if(v.length<15){$r('risk-note-status').textContent='حداقل ۱۵ حرف از توضیح خودت بنویس.';return;}try{localStorage.setItem('af-academy-public-risk-note-v1',v);$r('risk-note-status').textContent='یادداشت روی همین دستگاه ذخیره شد؛ ارزیابی خودکار نیست.';}catch{$r('risk-note-status').textContent='ذخیره محلی در دسترس نیست.';}});
 result();
}
