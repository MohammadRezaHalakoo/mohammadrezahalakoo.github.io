export type SearchItem={key:string,tab:string,en:string,fa:string,text:string};
export const searchTabs:Record<string,[string,string]>={about:['About','درباره'],work:['Work','پروژه‌ها'],'project-lab':['Lab','آزمایشگاه'],research:['Research','پژوهش'],method:['Method','روش کار'],'learning-apps':['Learning','یادگیری']};
export const normalize=(s:string)=>s.toLocaleLowerCase().replace(/ویسپر/g,'whisper').replace(/ويـسپر/g,'whisper').replace(/واکشی/g,'rag').replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[\u200c\u200d]/g,' ').replace(/\s+/g,' ').trim();
export const boundedQuery=(q:string)=>q.trim().slice(0,160);
export function collectSearch(root:ParentNode,mark=false):SearchItem[]{
 const out:SearchItem[]=[];
 for(const tab of Object.keys(searchTabs)){
  const section=root.querySelector('#'+tab);if(!section)continue;
  for(const [n,h] of [...section.querySelectorAll<HTMLElement>('h2,h3')].entries()){
   const key=`portfolio-result-${tab}-${n}`;
   if(mark)h.dataset.searchKey=key;
   const en=h.querySelector('[lang=en]')?.textContent?.trim()||h.textContent?.trim()||'';
   const fa=h.querySelector('[lang=fa]')?.textContent?.trim()||en;
   const text=h.closest('article')?.textContent||h.parentElement?.textContent||en;
   out.push({key,tab,en,fa,text:normalize(en+' '+fa+' '+text+' '+searchTabs[tab].join(' '))});
  }
 }
 return out;
}
export function rankSearch(items:SearchItem[],query:string):SearchItem[]{
 const term=normalize(boundedQuery(query));
 return term.length>=2?items.filter(i=>term.split(' ').every(w=>i.text.includes(w))).sort((a,b)=>Number(normalize(b.en+' '+b.fa).includes(term))-Number(normalize(a.en+' '+a.fa).includes(term))):[];
}
export function searchParams(q:string,rtl:boolean,light:boolean){
 return new URLSearchParams({q:boundedQuery(q),lang:rtl?'fa':'en',theme:light?'light':'dark'});
}
export function resultTab(key:string){
 return Object.keys(searchTabs).find(tab=>new RegExp('^portfolio-result-'+tab+'-\\d{1,3}$').test(key));
}
