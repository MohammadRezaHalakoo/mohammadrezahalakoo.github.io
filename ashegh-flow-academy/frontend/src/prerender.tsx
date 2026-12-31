import {renderToStaticMarkup} from 'react-dom/server';
import {readFileSync,writeFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';
import {Shell} from './Shell';
import type {Chapter,Tile,DashboardProps} from './VisualViews';
// Read only the published owner's static curriculum and literal visual constants.
const root=process.env.AF_SITE_ROOT||'..';
const curriculum={window:{} as {CURRICULUM?:Chapter[]}};
runInNewContext(readFileSync(root+'/curriculum.js','utf8'),curriculum);
const C=curriculum.window.CURRICULUM;if(!C||C.length!==12)throw new Error('Public curriculum missing');
const app=readFileSync(root+'/app.js','utf8'),studio=readFileSync(root+'/studio.js','utf8');
function literal<T>(s:string,start:string):T{const a=s.indexOf(start);if(a<0)throw new Error(start);const b=s.indexOf(';',a);return runInNewContext('('+s.slice(a+start.length,b)+')') as T}
const sequences=literal<Record<string,number[]>>(app,'const sequences=');
const palettes=literal<[string,string,string][]>(studio,'const palettes=');
const groups=literal<[string,number,number][]>(studio,'const moduleGroups=').map(([title,a,b])=>({title,tiles:C.slice(a-1,b).map(c=>({chapter:c,points:sequences[c.diagram],palette:palettes[c.id-1],done:0,master:false,unlocked:c.id===1} satisfies Tile))}));
const props:DashboardProps={groups};
// Cache keys are derived from final emitted bytes; old hashed chunks remain available.
const head=readFileSync('src/head.html','utf8').trim().replace(/(frontend-assets(?:-en)?\/(?:main\.css|loader\.js))(?:\?[^\"']*)?/g,(_match,asset:string)=>asset+'?v='+createHash('sha256').update(readFileSync(root+'/'+asset)).digest('hex').slice(0,12));
writeFileSync(root+'/index.html','<!doctype html><html lang="fa" dir="rtl">'+head+'<body>'+renderToStaticMarkup(<Shell {...props}/>)+'</body></html>\n');
