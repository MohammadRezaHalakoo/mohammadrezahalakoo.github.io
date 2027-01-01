import {readFileSync,writeFileSync,mkdirSync,existsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {chapterSlugs,chapterPath,attachChapterDirectory,renderChapter} from './erp-chapter-guides.mjs';
const src=resolve(dirname(fileURLToPath(import.meta.url)),'..');
const root=resolve(src,'..');
const dist=join(src,'dist');
const baseline=JSON.parse(readFileSync(join(src,'tests/baseline.json'),'utf8'));
const verify=process.argv.includes('--verify');
const assetPattern=/\/(portfolio-astro-assets\/[\w.-]+)/g;
const referenced=new Set();
let count=0;
function writeOrVerify(path,bytes){
 const target=join(root,path);
 if(verify){
  if(!existsSync(target)||!readFileSync(target).equals(bytes))throw new Error('Generated mismatch '+path);
 }else{
  mkdirSync(dirname(target),{recursive:true});writeFileSync(target,bytes);
 }
 count++;
}
const pages=[...Object.keys(baseline),"projects/erp-learning-lab/index.html","search/index.html","projects/erp-learning-lab/search/index.html","projects/my-company/index.html"];
for(const page of pages){
 let html=readFileSync(join(dist,page),'utf8');
 // Root-only assets use a relative URL so existing file-based QA stays valid.
 const depth=page.split('/').length-1;
 html=html.replace(assetPattern,(_,asset)=>{referenced.add(asset);return '../'.repeat(depth)+asset});
 if(page==='projects/erp-learning-lab/index.html')html=attachChapterDirectory(html);
 writeOrVerify(page,Buffer.from(html));
}
// Generate public chapter documents from the approved curriculum, independently of interactive islands.
for(let i=0;i<chapterSlugs.length;i++)writeOrVerify(chapterPath(i),Buffer.from(renderChapter(i)));
// Stage ERP product brand from canonical Astro public assets.
const erpBrand="projects/erp-learning-lab/brand-mark.svg";
writeOrVerify(erpBrand,readFileSync(join(dist,erpBrand)));
const officeAmbience="projects/my-company/quiet-council.mp3";
writeOrVerify(officeAmbience,readFileSync(join(dist,officeAmbience)));
const newAmbience="projects/my-company/the-orchard-couriers.mp3";
writeOrVerify(newAmbience,readFileSync(join(dist,newAmbience)));
// Follow relative static-module chunk imports from hydrated islands; do not stage unrelated outputs.
const chunkPattern=/["'`](?:\.\/|\/portfolio-astro-assets\/)([A-Za-z0-9._-]+\.js)["'`]/g;
const pending=[...referenced];
while(pending.length){
 const asset=pending.pop();
 if(!asset.endsWith('.js'))continue;
 const contents=readFileSync(join(dist,asset),'utf8');
 for(const match of contents.matchAll(chunkPattern)){
  const child='portfolio-astro-assets/'+match[1];
  if(!referenced.has(child)){referenced.add(child);pending.push(child);}
 }
}
for(const asset of [...referenced].sort())writeOrVerify(asset,readFileSync(join(dist,asset)));
console.log(`${verify?'VERIFIED':'STAGED'} ${pages.length + chapterSlugs.length} pages + ${referenced.size} referenced assets = ${count} files`);

