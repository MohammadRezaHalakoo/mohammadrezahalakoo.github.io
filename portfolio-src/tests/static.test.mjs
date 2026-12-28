import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync,existsSync} from 'node:fs';
import {resolve,dirname,join} from 'node:path';
import {fileURLToPath} from 'node:url';
import {createHash} from 'node:crypto';
const src=resolve(dirname(fileURLToPath(import.meta.url)),'..'),root=resolve(src,'..');
const baseline=JSON.parse(readFileSync(join(src,'tests/baseline.json'),'utf8'));
const preserved=JSON.parse(readFileSync(join(src,'tests/preserved-files.json'),'utf8'));
const sha=bytes=>createHash('sha256').update(bytes).digest('hex');
for(const [page,expected] of Object.entries(baseline))test('static page parity '+page,()=>{
 const html=readFileSync(join(root,page),'utf8');
 assert.deepEqual([...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(m=>m[1]),expected.hrefs);
 assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1],expected.targetCanonical);
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 assert.ok(html.includes('lang="en" dir="ltr"'));
 for(const path of html.matchAll(/(?:src|href)="([^"]*portfolio-astro-assets\/[^"]+)"/g))assert.ok(existsSync(resolve(dirname(join(root,page)),path[1])),path[1]);
});
test('all original media and non-page assets byte identical',()=>{
 for(const [path,digest] of Object.entries(preserved))assert.equal(sha(readFileSync(join(root,path))),digest,path);
});
test('home uses build-time React, not a downloaded React hydration runtime',()=>{
 const html=readFileSync(join(root,'index.html'),'utf8');
 assert.doesNotMatch(html,/<astro-island\b|renderer-url=/);
 assert.match(html,/<div class="controls gap-2">/);
 assert.match(html,/<script type="module">/);
 assert.match(html,/<button id="en"/);assert.match(html,/<button id="fa"/);
 assert.match(html,/<button id="theme"/);
});
