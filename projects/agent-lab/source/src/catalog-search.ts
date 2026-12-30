export const tabs=['rag','sql','agent'] as const;
export const defs={rag:{name:'RAG',fa:'بازیابی شواهد',en:'Evidence retrieval',tag:'Retrieval',icon:'search',faDesc:'مقایسه زمینه کامل و بازیابی دو سند مرتبط؛ مشاهده واقعی حجم واژه‌ها و شاهد.',enDesc:'Compare full context with two retrieved snippets; inspect real evidence and word counts.',id:'01'},sql:{name:'Text-to-SQL',fa:'اعتبارسنجی پرس‌وجو',en:'Query validation',tag:'Evaluation',icon:'database',faDesc:'بررسی دو کوئری SQLite که هر دو اجرا می‌شوند، اما فقط یکی درست است.',enDesc:'Inspect two SQLite statements that both execute, but only one answers correctly.',id:'02'},agent:{name:'Agent Loop',fa:'اجرای کنترل‌شده عامل',en:'Controlled agent execution',tag:'Harness',icon:'loop',faDesc:'خطا تزریق کنید، مشاهده را بررسی کنید و مسیر بازبینی را بازپخش کنید.',enDesc:'Inject a failure, inspect the observation and replay the verification path.',id:'03'}};
export type LabId=typeof tabs[number];
export type CatalogFilter='all'|'Retrieval'|'Evaluation'|'Harness';
export const boundedQuery=(q:string)=>q.trim().slice(0,160);
export const validFilter=(f:string|null):CatalogFilter=>f==='Retrieval'||f==='Evaluation'||f==='Harness'?f:'all';
export const matchingLabs=(q:string,filter:string)=>tabs.filter(k=>{const d=defs[k];return(filter==='all'||d.tag===filter)&&[d.name,d.fa,d.en,d.tag,d.faDesc,d.enDesc].join(' ').toLowerCase().includes(q.toLowerCase().trim())});
export const catalogSearchParams=(q:string,filter:string,lang:'fa'|'en',theme:string)=>new URLSearchParams({q:boundedQuery(q),filter:validFilter(filter),lang,theme:theme==='dark'?'dark':'light'});
export const labHash=(hash:string)=>{const m=/^#(rag|sql|agent)\/(input|trace|evidence)$/.exec(hash);return m?{tab:m[1] as LabId,pane:m[2] as 'input'|'trace'|'evidence'}:null};
