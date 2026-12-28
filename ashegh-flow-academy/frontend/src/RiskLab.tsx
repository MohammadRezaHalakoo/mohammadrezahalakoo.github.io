import {useState, type FormEvent} from 'react';
import {riskMath,type Inputs} from './riskMath';
import {Button} from './ui';
const initial=['4','9','0.5','0.2','100','70'];
const fields=[
 ['risk-win','برد ناخالص هر معامله (واحد فرضی)',0.01,'any'],
 ['risk-loss','باخت ناخالص هر معامله (واحد فرضی)',0.01,'any'],
 ['risk-cost','هزینه رفت و برگشت هر معامله',0,'any'],
 ['risk-slip','هزینه اضافی در معامله زیان‌ده',0,'any'],
 ['risk-n','تعداد نمونه فرضی/تاریخی',1,'1'],
 ['risk-k','تعداد برد در نمونه',0,'1'],
] as const;
const num=(x:number)=>x.toLocaleString('fa-IR',{maximumFractionDigits:4});
const percent=(x:number)=>num(100*x)+'٪';
const parse=(a:string[])=>a.map(s=>s.trim()===''?NaN:Number(s)) as Inputs;
const noteKey='af-academy-public-risk-note-v1';
function readNote(){try{return localStorage.getItem(noteKey)||''}catch{return ''}}
export function RiskLab(){
 const [values,setValues]=useState(initial),[result,setResult]=useState<ReturnType<typeof riskMath>|null>(()=>riskMath(...parse(initial))),[error,setError]=useState(''),[note,setNote]=useState(readNote),[status,setStatus]=useState('');
 function compute(e:FormEvent){e.preventDefault();try{setResult(riskMath(...parse(values)));setError('')}catch(e){setError(e instanceof Error?e.message:'اعداد نامعتبر است.');setResult(null)}}
 function reset(e:FormEvent){e.preventDefault();setValues(initial);setError('');setResult(riskMath(...parse(initial)))}
 function save(){const v=note.trim();if(v.length<15){setStatus('حداقل ۱۵ حرف از توضیح خودت بنویس.');return}try{localStorage.setItem(noteKey,v);setStatus('یادداشت روی همین دستگاه ذخیره شد؛ ارزیابی خودکار نیست.')}catch{setStatus('ذخیره محلی در دسترس نیست.')}}
 return <><p className="eyebrow">RISK LAB · SIMULATED DATA</p><h2 id="risk-title">آزمایشگاه نقطه سربه‌سر و امید ریاضی</h2><p>آیا درصد برد بالا به‌تنهایی کافی است؟ با اعداد تمرینی یا آمار تاریخی واردشده، تفاوت برد، باخت و هزینه را یاد بگیر. این ابزار معامله یا قیمت واقعی پیشنهاد نمی‌کند.</p>
 <div className="risk-layout"><form id="risk-form" className="card" onSubmit={compute} onReset={reset}><h3>۱. مفروضات آموزشی</h3><div className="grid2">{fields.map(([id,label,min,step],i)=><label key={id}>{label}<input type="number" id={id} min={min} max={1000000} step={step} required value={values[i]} onChange={e=>{setValues(v=>v.map((s,j)=>j===i?e.target.value:s));setResult(null);setError('برای دیدن نتیجه تازه، محاسبه آموزشی را بزن.')}}/></label>)}</div>
 <Button className="primary" type="submit">محاسبه آموزشی</Button><Button type="reset">بازگشت به مثال</Button><p className="notice">واحدها باید یکسان باشند. برد و باخت میانگین‌های ثابت فرض شده‌اند؛ هزینه‌ها تقریبی‌اند و توزیع واقعی ممکن است متفاوت باشد. شمار برد و باخت به‌صورت فرضی وارد شده است، نه از بازار.</p><p id="risk-error" role="alert">{error}</p></form>
 <div className="card" id="risk-output" aria-live="polite" hidden={!result}><h3>۲. نتیجه محاسبه</h3>{result&&<><div className="risk-kpis">{[['برد خالص','risk-w',num(result.w)],['بزرگی باخت خالص','risk-l',num(result.l)],['نرخ سربه‌سر','risk-be',result.be===null?'دست‌نیافتنی':percent(result.be)],['میانگین فرضی هر معامله','risk-e',num(result.expected)]].map(([label,id,value])=><article key={id}><small>{label}</small><strong id={id}>{value}</strong></article>)}</div>
 <p id="risk-ci" className="notice">نسبت برد نمونه {percent(result.p)}؛ بازه تقریبی ۹۵٪ ویلسون {percent(result.low)} تا {percent(result.high)} (با فرض استقلال نمونه‌ها؛ نه پیش‌بینی).{Number(values[4])<100?' نمونه کوچک است.':''}</p>
 <p id="risk-summary">{result.be===null?'برد خالص مثبت نیست؛ باخت و هزینه‌ها جبران‌پذیر نیستند.':result.expected>0?'در همین مثال و تحت مفروضات، میانگین مثبت است؛ نه شاهد سودآوری.':result.expected<0?'در همین مثال، با وجود نسبت برد نمونه، میانگین منفی است.':'در همین مثال، میانگین تقریباً صفر است.'}</p>
 <div className="risk-graphic"><svg viewBox="0 0 320 88" role="img" aria-labelledby="risk-graphic-label"><title id="risk-graphic-label">مقایسه نسبت برد نمونه و نرخ سربه‌سر</title><rect x="14" y="27" width="292" height="12" rx="6" fill="#cbd9d8"/><rect id="risk-bar" x="14" y="27" width={292*result.p} height="12" rx="6" fill="#0b796b"/>{result.be!==null&&<line id="risk-marker" x1={14+292*result.be} x2={14+292*result.be} y1="15" y2="49" stroke="#ad6b20" strokeWidth="3"/>}<text x="14" y="70" fontSize="12">0%</text><text x="282" y="70" fontSize="12">100%</text></svg><p className="risk-legend">سبز: نسبت برد نمونه · خط طلایی: سربه‌سر</p></div><details><summary>جدول حساسیت به نرخ برد</summary><table className="risk-table"><thead><tr><th>نرخ فرضی برد</th><th>میانگین خالص فرضی</th></tr></thead><tbody id="risk-table">{[.25,.5,.7,.9,1].map(p=><tr key={p}><td>{percent(p)}</td><td>{num(p*result.w-(1-p)*result.l)}</td></tr>)}</tbody></table></details></>}</div></div>
 <div className="card"><h3>۳. تمرین فاینمن</h3><p>چرا ممکن است ۷۰ معامله از ۱۰۰ برنده باشد ولی میانگین نتیجه منفی بماند؟ ابتدا با زبان خودت توضیح بده؛ سپس پاسخ نمونه را باز کن.</p><label htmlFor="risk-note">بازگویی خودت</label><textarea id="risk-note" rows={3} maxLength={1600} placeholder="با مثال عددی یا رابطه ریاضی…" value={note} onChange={e=>setNote(e.target.value)}/><Button type="button" id="risk-save" onClick={save}>ثبت یادداشت روی دستگاه</Button><p id="risk-note-status" role="status">{status}</p><details><summary>پاسخ نمونه و فرمول</summary><p dir="ltr">W = gross win − fee; L = gross loss + fee + extra loss cost; E = pW − (1−p)L; p_BE = L/(W+L) if W &gt; 0.</p><p>وقتی بزرگی باخت بیشتر از برد است، تعداد برد زیاد ممکن است همچنان هزینه و باخت را جبران نکند. اگر برد خالص مثبت نباشد و باخت منفی باشد، نرخ سربه‌سر قابل دستیابی نداریم. نسبت برد مشاهده‌شده و بازه ویلسون توصیف نمونه‌اند و تضمین آینده نیستند.</p></details><p className="notice">مبنای ایده: ابزار عمومی <a href="https://salazarcapital.netlify.app/breakeven/" target="_blank" rel="noopener noreferrer">Breakeven Win Rate</a>؛ پیاده‌سازی مستقل فارسی، بدون کپی کد یا ادعای صحت بک‌تست سازنده.</p></div></>
}
