import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const src=resolve(dirname(fileURLToPath(import.meta.url)),'..'),root=resolve(src,'..');
const file=join(root,'assets/fonts/Estedad-Variable-8.5.woff2');
const baseline=JSON.parse(readFileSync(join(src,'tests/baseline.json'),'utf8'));
test('Estedad official unmodified OFL variable WOFF2 pinned',()=>{
 const bytes=readFileSync(file);
 assert.equal(bytes.subarray(0,4).toString(),'wOF2');
 assert.equal(createHash('sha256').update(bytes).digest('hex'),'b40ce2504e442a79e8adddf1d7b27bc4bd171bb94c9e7c93e0732d095bc051b0');
 assert.match(readFileSync(join(root,'assets/fonts/Estedad-OFL.txt'),'utf8'),/SIL Open Font License, Version 1.1/);
 for(const [name,sha] of [['Estedad-OFL.txt','b0672e6521cd32ca77db2127e23c134719efb0e5d0cf11c2dfc2b23d05b365ce'],['Estedad-AUTHORS.txt','fe5954804732d76fba587e0878271add467e9a43c1f3ddf242965068e6952119']])assert.equal(createHash('sha256').update(readFileSync(join(root,'assets/fonts',name))).digest('hex'),sha,name);
 const css=readFileSync(join(root,'assets/portfolio-persian-type-20261228.css'),'utf8');
 assert.match(css,/font-weight: 100 900;/);assert.match(css,/font-display: swap;/);assert.match(css,/html\[lang=fa\] body/);assert.doesNotMatch(css,/https?:\/\//);
});
test('all twelve generated pages reference one existing local typography stylesheet',()=>{
 for(const page of Object.keys(baseline)){
  const html=readFileSync(join(root,page),'utf8');
  const links=[...html.matchAll(/<link rel="stylesheet" href="([^"]*portfolio-persian-type-20261228\.css)"/g)];
  assert.equal(links.length,1,page);
  assert.ok(existsSync(resolve(dirname(join(root,page)),links[0][1])),page);
 }
});
