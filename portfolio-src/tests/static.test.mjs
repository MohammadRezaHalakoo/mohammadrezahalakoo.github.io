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
 const hrefs=[...html.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(m=>m[1]);
 if(page==='index.html'){assert.deepEqual([...new Set(hrefs)].sort(),[...new Set([...expected.hrefs,'projects/erp-learning-lab/','https://huggingface.co/MohammadReza-Halakoo/persian-whisper-large-v3-10-percent-17-0-one-epoch/blob/3b32d4db7767a534bc315967e16a5fd6dd9d9cbb/README.md'])].sort());assert.equal(hrefs.length,expected.hrefs.length+4);assert.equal(hrefs.filter(h=>h==='mailto:halakoo.mohammadreza@gmail.com').length,expected.hrefs.filter(h=>h==='mailto:halakoo.mohammadreza@gmail.com').length+1);}
 else if(page==='projects/index.html'){assert.deepEqual(hrefs.filter(h=>h!=='erp-learning-lab/'),expected.hrefs);assert.equal(hrefs.filter(h=>h==='erp-learning-lab/').length,1);}
 else assert.deepEqual(hrefs,expected.hrefs);
 assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1],expected.targetCanonical);
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 assert.ok(html.includes('lang="en" dir="ltr"'));
 for(const path of html.matchAll(/(?:src|href)="([^"]*portfolio-astro-assets\/[^"]+)"/g))assert.ok(existsSync(resolve(dirname(join(root,page)),path[1])),path[1]);
});
test('all original media and non-page assets byte identical',()=>{
 for(const [path,digest] of Object.entries(preserved))assert.equal(sha(readFileSync(join(root,path))),digest,path);
});
test('home uses three scoped React islands, real tabs, local search and site guide with unavailable voice only',()=>{
 const html=readFileSync(join(root,'index.html'),'utf8');
 assert.equal((html.match(/<astro-island\b/g)||[]).length,3);
 assert.match(html,/data-site-guide="local-source-v1"/);
 assert.match(html,/data-editorial-antd="6\.7\.5"/);
 assert.equal((html.match(/role="tab"/g)||[]).length,6);
 assert.match(html,/id="locale-toggle"/);
 assert.match(html,/id="theme"/);
 assert.match(html,/role="combobox"/);
 assert.match(html,/data-voice-unavailable="true"/);
 assert.doesNotMatch(html,/tinyasr|voice\.worker|\.wasm|en-fa\.tzf|silero_vad/i);
});

test('public WER chart is source-pinned, single-value, and reduced-motion safe',()=>{const html=readFileSync(join(root,'index.html'),'utf8'),css=readFileSync(join(src,'src/styles/editorial.css'),'utf8');assert.equal((html.match(/<figure class="research-metric"/g)||[]).length,1);assert.match(html,/38\.95/);assert.match(html,/38\.9451%/);assert.match(html,/3b32d4db7767a534bc315967e16a5fd6dd9d9cbb\/README\.md/);assert.match(html,/No matched baseline or independently reproduced evaluation is claimed/);assert.doesNotMatch(html,/34\.6%|26\.8%/);assert.match(css,/stroke-dasharray:38\.94514767932489 100/);assert.match(html,/data-research-component="React-TSX"/);assert.match(html,/Replay chart/);assert.match(html,/Pause chart/);assert.match(html,/Stop chart/);assert.match(css,/animation-play-state:paused/);assert.match(css,/2600ms/);assert.match(css,/prefers-reduced-motion:reduce/);});

test('public ERP academy contains no private sources or company pointers',()=>{
 const html=readFileSync(join(root,'projects/erp-learning-lab/index.html'),'utf8'),source=readFileSync(join(src,'src/components/GenericErpLab.tsx'),'utf8');
 assert.match(html,/ERP LEARNING ACADEMY · PUBLIC EDITION/);
 assert.match(html,/MohammadReza Halakoo/);
 assert.equal((source.match(/^\[\d+,/gm)||[]).length,61);
 assert.doesNotMatch(html+source,/\bTRUST\b|\bORCA\b|chatgpt\.com\/(?:c\/|library)|chatgpt\.site|libfile_[\w]+|SCM_|MSD_|AtraPahage|ORCA_TEACHER|password|api[_-]?key/i);
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
});
test('owner-approved original personal brand vector is used without modification',()=>{
 const html=readFileSync(join(root,'index.html'),'utf8'),logo=readFileSync(join(root,'assets/personal-mh.svg'));
 assert.equal(sha(logo),'e745669ad207ac1136c83912bbc34ce4fc6fca54feec7df33cc166c91a569024');
 assert.match(html,/rel="icon" href="assets\/personal-mh.svg"/);
 assert.match(html,/class="brand-vector"[^>]*><img src="assets\/personal-mh.svg"/);
});
test('full academy chapter navigation, search, progress, replay, recall and quiz',()=>{
 const html=readFileSync(join(root,'projects/erp-learning-lab/index.html'),'utf8'),source=readFileSync(join(src,'src/components/GenericErpLab.tsx'),'utf8');
 assert.equal((html.match(/class="chapter-card"/g)||[]).length,11);
 assert.doesNotMatch(html,/Notebook request|Library stock discrepancy|Community workshop registration/);
 assert.match(source,/answer!==lesson.answer/);
 assert.match(source,/independent-erp-academy-v3/);
 assert.match(source,/view==='chapters'/);
 assert.match(source,/aria-label="Mobile navigation"/);
});
test('ERP learning lab directly accessible from Work without private sources',()=>{const html=readFileSync(join(src,'src/content/home/work.html'),'utf8');assert.match(html,/id="erp-learning-work"/);assert.match(html,/href="projects\/erp-learning-lab\/"/);assert.match(html,/Synthetic data only/);assert.doesNotMatch(html,/libfile_|AtraPahage|ORCA_TEACHER/i)});

test('approved ERP motion clip remains exact, controlled, silent preview',()=>{const source=readFileSync(join(src,'src/components/GenericErpLab.tsx'),'utf8');assert.equal(sha(readFileSync(join(root,'assets/erp-motion-tour.mp4'))),'0411711d51c9904d0e97547be6a920741aa25b83a6084c35af4fe450442bba5a');assert.match(source,/video controls playsInline muted preload="none"/);assert.match(source,/poster="..\/..\/assets\/erp-motion-tour-poster.png"/);assert.doesNotMatch(source,/autoPlay|autoplay=/);});
