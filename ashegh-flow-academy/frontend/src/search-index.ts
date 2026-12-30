export type ChapterTitle={id:number;title:string;en:string;sub:string[]};
export type SearchIndex={fa:ChapterTitle[];en:ChapterTitle[]};
export type SearchLang='fa'|'en';export type SearchTheme='light'|'dark';
export const boundedQuery=(q:string)=>q.trim().slice(0,160);
export const matchingChapters=(index:ChapterTitle[],query:string)=>{const term=boundedQuery(query).toLowerCase();return term?index.filter(c=>(c.title+' '+c.en+' '+c.sub.join(' ')).toLowerCase().includes(term)):[]};
export const searchParams=(q:string,lang:SearchLang,theme:SearchTheme)=>new URLSearchParams({q:boundedQuery(q),lang,theme});
export function validIndex(raw:unknown):raw is SearchIndex{
 if(!raw||typeof raw!=='object')return false;
 return (['fa','en'] as const).every(lang=>{const arr=(raw as Record<string,unknown>)[lang];return Array.isArray(arr)&&arr.length===12&&arr.every((x,i)=>x.id===i+1&&typeof x.title==='string'&&typeof x.en==='string'&&Array.isArray(x.sub)&&x.sub.length===3&&x.sub.every((s:unknown)=>typeof s==='string'))});
}
