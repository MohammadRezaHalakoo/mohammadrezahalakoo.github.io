import {readFileSync,writeFileSync,readdirSync,mkdirSync,cpSync} from 'node:fs';
import {resolve} from 'node:path';
const root=resolve(process.env.AF_SITE_ROOT||'..');
const regex=/[\u0600-\u06ff][\u0600-\u06ff\u200c\u200f .·…،؛؟:!()0-9/%+–\-]*/gu;
const out='.english-src';
mkdirSync(out,{recursive:true});
cpSync('src',out,{recursive:true,force:true});
const encode=s=>JSON.stringify(s).replace(/[\u0600-\u06ff\u200c]/gu,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'));
const labels=['عجله در تأیید','اختلاط مشاهده و فرضیه','داده یا واحد نامناسب','نادیده‌گرفتن ابطال','خطایی تشخیص ندادم','فرضیه · NOT_RUN','در حال بررسی','آزمون تاریخی · خوداظهاری','رد شده','نیازمند شاهد مستقل','CSV کاربر','تصویر کاربر + تمرین مصنوعی','تمرین مصنوعی'];
const translations=['Premature confirmation','Mixing observation and hypothesis','Inappropriate data or unit','Ignoring invalidation','No error identified','Hypothesis · NOT_RUN','Under review','Historical test · self-reported','Rejected','Needs independent evidence','CSV user','User image + synthetic exercise','Synthetic exercise'];
const canonicalMap=labels.map((v,i)=>[encode(v),JSON.stringify(translations[i])]);
for(const name of readdirSync('i18n').filter(n=>n.endsWith('.json'))){
 const f=name.slice(0,-5),path=f.endsWith('.js')?root+'/'+f:'src/'+f,t=readFileSync(path,'utf8'),dict=JSON.parse(readFileSync('i18n/'+name,'utf8'));
 const seen=new Set();let en=t.replace(regex,chunk=>{const key=chunk.trim();if(!(key in dict))throw Error('Missing translation: '+f+' '+key);seen.add(key);return chunk.replace(key,dict[key])});
 if(seen.size!==Object.keys(dict).length)throw Error('Stale translation: '+f);
 en=en.replaceAll("'fa-IR'","'en-US'").replaceAll('"fa-IR"','"en-US"');
 if(f==='VisualViews.tsx')en=en.replace('Previous card <kbd dir="ltr">→','Previous card <kbd dir="ltr">←').replace('Next card <kbd dir="ltr">←','Next card <kbd dir="ltr">→').replace('<span className="english-title" dir="ltr">{t.chapter.en}</span>','<span className="english-title" dir="ltr">{t.chapter.en!==t.chapter.title?t.chapter.en:""}</span>');
 if(f==='TwoSidedLab.tsx')en=en.replace('dir="rtl"','dir="ltr"').replace('10,000,000 toman {long?\'pay\':\'receive\'} .','You {long?\'pay\':\'receive\'} 10,000,000 toman.').replace("{money(price)} {long?'receive':'pay'} .","You {long?'receive':'pay'} {money(price)}.");
 if(f==='Workspace.tsx') {
  en=en.replace('<option key={x}>{x}</option>','<option key={x} value={canonicalLabel(x)}>{x}</option>').replace('<option key={x}>{x}</option>','<option key={x} value={canonicalLabel(x)}>{x}</option>');
  en='const canonicalLabel=(label:string):string=>('+JSON.stringify(Object.fromEntries(labels.map((label,i)=>[translations[i],label]))).replace(/[\u0600-\u06ff\u200c]/gu,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'))+' as Record<string,string>)[label]||label;\n'+en;
 }
 if(f==='app.js'){
  const map='{'+canonicalMap.map(([l,t])=>l+':'+t).join(',')+'}';
  en=en.replace('"use strict";','"use strict";\nconst afEnglishTag=(v)=>('+map+')[v]||v;');
  // Persist the original categorization labels in both languages; only render translated labels.
  for(let i=10;i<labels.length;i++)en=en.replace("'"+translations[i]+"'",encode(labels[i]));
  en=en.replace('esc(k)+', 'esc(afEnglishTag(k))+').replace('esc(r.source)','esc(afEnglishTag(r.source))').replace("esc(r.error||'No label')","esc(afEnglishTag(r.error)||'No label')").replace('esc(v.status)','esc(afEnglishTag(v.status))');
  // Tidy translated score sentence generated from discontinuous text.
  en=en.replace('Correct answer: option ${fa((items[i].a??items[i].correct)+1)} .','Correct answer: option ${fa((items[i].a??items[i].correct)+1)}.');
 }
 if(f==='Shell.tsx')en=en.replace('Guide from Clarkson','Clarkson University guide').replace('Learn the difference between Long and Short through','Learn the difference between Long and Short through').replace('href="./index.en.html" lang="en"','href="./" lang="fa"').replace('aria-label="EN — Switch to English">EN','aria-label="FA — Switch to Persian">FA');
 if(f==='Shell.tsx'){const a=en.indexOf('export function MobileQuickNavShell'),b=en.indexOf('export function Shell',a);if(a<0||b<a)throw Error('Missing mobile SSR shell');en=en.slice(0,a)+en.slice(a,b).replace('aria-label="Dashboard"','aria-label="Home"').replace('<span>Dashboard</span>','<span>Home</span>')+en.slice(b);}
 writeFileSync(f.endsWith('.js')?root+'/'+f.replace('.js','.en.js'):out+'/'+f,en);
}
const head=readFileSync('src/head.html','utf8').replace('href="https://mohammadrezahalakoo.github.io/ashegh-flow-academy/"','href="https://mohammadrezahalakoo.github.io/ashegh-flow-academy/index.en.html"').replace(/<meta name="description" content="[^"]*">/,'<meta name="description" content="Public trading education: market structure, historical gold charts, flashcards, and long/short practice">').replace(/<title>[^<]*<\/title>/,'<title>Ashegh Flow Academy | Public trading education</title>').replace(/src="(curriculum|app|studio|study-plus|historical-manifest|historical-charts|lesson-enrichment)\.js"/g,'src="$1.en.js"').replaceAll('frontend-assets/','frontend-assets-en/').replace('</head>','<link rel="stylesheet" href="english.css"></head>');
writeFileSync(out+'/head.html',head);
let pre=readFileSync(out+'/prerender.tsx','utf8').replaceAll("'/curriculum.js'","'/curriculum.en.js'").replaceAll("'/app.js'","'/app.en.js'").replaceAll("'/studio.js'","'/studio.en.js'").replaceAll("'src/head.html'","'.english-src/head.html'").replaceAll("'/index.html'","'/index.en.html'").replace('lang="fa" dir="rtl"','lang="en" dir="ltr"');
writeFileSync(out+'/prerender.tsx',pre);
