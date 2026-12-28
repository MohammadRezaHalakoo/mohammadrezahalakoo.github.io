import {useState,useRef} from 'react';
import {promptMatches,type Category,type Prompt} from './prompts';
import {Button} from './ui';
const labels:Record<Category,string>={learn:'آموزشی',practice:'تمرین عملی',research:'پژوهشی'};
function PromptCard({p}:{p:Prompt}){
 const ref=useRef<HTMLTextAreaElement>(null),[status,setStatus]=useState('');
 async function copy(){try{await navigator.clipboard.writeText(p.text);setStatus('کپی شد.')}catch{ref.current?.focus();ref.current?.select();setStatus('متن انتخاب شد؛ دستی کپی کن.')}}
 return <article><small>{labels[p.category]}</small><h3>{p.title}</h3><textarea ref={ref} readOnly rows={6} aria-label={p.title} value={p.text}/><Button type="button" onClick={copy}>کپی پرامپت</Button><p role="status">{status}</p></article>
}
export function PromptLab(){
 const [q,setQ]=useState(''),[cat,setCat]=useState<Category|''>('');
 const matches=promptMatches(q,cat);
 return <><p className="eyebrow">PROMPT LIBRARY · ASHEGH FLOW</p><h2 id="prompt-title">کتابخانه پرامپت آموزشی و پژوهشی</h2><p>پرامپت‌های مستقل و قابل کپی برای مطالعه، تحلیل تصویر تاریخی و بازبینی پژوهش. از مدل بخواه اول شواهد را ببیند، سپس هر مرحله را بررسی کند.</p>
 <label htmlFor="prompt-filter">جست‌وجو در الگوها</label><input id="prompt-filter" type="search" placeholder="BOS، Replay، بک‌تست، Feynman…" value={q} onChange={e=>setQ(e.target.value)}/>
 <label htmlFor="prompt-category">نوع استفاده</label><select id="prompt-category" value={cat} onChange={e=>setCat(e.target.value as Category|'')}><option value="">همه</option><option value="learn">آموزشی</option><option value="practice">تمرین عملی</option><option value="research">پژوهشی</option></select>
 <p id="prompt-count" role="status">{matches.length.toLocaleString('fa-IR')} الگو</p><div id="prompt-results" className="prompt-grid">{matches.length?matches.map(p=><PromptCard key={p.title} p={p}/>):<p>الگویی پیدا نشد.</p>}</div>
 <p className="notice">ایده ساخت کتابخانه از <a href="https://code.claude.com/docs/en/prompt-library" target="_blank" rel="noopener noreferrer">Claude Code Prompt Library</a>. محتوای این بخش اصیل و متناسب با آکادمی است. کپی به کلیپ‌بورد به معنای ارسال داده یا اجرای خودکار نیست.</p></>
}
