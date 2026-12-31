import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {runInNewContext} from 'node:vm';
import assert from 'node:assert/strict';
const root=process.env.AF_SITE_ROOT||'..';
const get=(file,key)=>{const context={window:{}};runInNewContext(readFileSync(root+'/'+file,'utf8').split('\n(function(){')[0],context);return JSON.parse(JSON.stringify(context.window[key]))};
const fa=get('curriculum.js','CURRICULUM'),en=get('curriculum.en.js','CURRICULUM');
function shape(a,b,path=''){
 if(typeof a==='string'){assert.equal(typeof b,'string',path);assert.ok(b.trim(),path);if(/[\u0600-\u06ff]/u.test(a))assert.ok(!/[\u0600-\u06ff]/u.test(b),path);else assert.equal(a,b,path);return}
 if(a!==null&&typeof a==='object'){assert.deepEqual(Object.keys(a),Object.keys(b),path);for(const k of Object.keys(a))shape(a[k],b[k],path+'/'+k);return}assert.equal(a,b,path);
}
shape(fa,en);assert.equal(en.length,12);assert.equal(en.reduce((n,c)=>n+c.sub.length,0),36);assert.equal(en.reduce((n,c)=>n+c.sub.length+c.pre.length+c.exam.length,0),108);
shape(get('lesson-enrichment.js','AF_LESSON_EXT'),get('lesson-enrichment.en.js','AF_LESSON_EXT'));
shape(get('historical-manifest.js','AF_HISTORICAL_CHARTS'),get('historical-manifest.en.js','AF_HISTORICAL_CHARTS'));
console.log('PASS 12 chapters, 36 lessons, 108 questions and exact non-text metadata, evidence and correct answer indexes.');

for(const [htmlFile,assetDir] of [['index.html','frontend-assets'],['index.en.html','frontend-assets-en']]){
 const html=readFileSync(root+'/'+htmlFile,'utf8');
 for(const file of ['main.css','loader.js']){
  const asset=assetDir+'/'+file,hash=createHash('sha256').update(readFileSync(root+'/'+asset)).digest('hex').slice(0,12);
  assert.ok(html.includes(asset+'?v='+hash),htmlFile+' exact release asset key: '+asset);
 }
}
console.log('PASS all four bilingual final-byte cache keys.');
