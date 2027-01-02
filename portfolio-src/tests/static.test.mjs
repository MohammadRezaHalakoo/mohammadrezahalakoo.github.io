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
 const nav=html.match(/<nav[^>]*data-portfolio-route-nav[^>]*>[\s\S]*?<\/nav>/)?.[0];
 const hrefs=[...(nav?html.replace(nav,''):html).matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(m=>m[1]);
 if(page!=='index.html'){assert.ok(nav,'common route nav missing '+page);const depth=page.split('/').length-1;assert.deepEqual([...nav.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)].map(m=>m[1]),['about','work','project-lab','research','method','learning-apps'].map(k=>'../'.repeat(depth)+'#'+k));assert.equal((nav.match(/aria-current="location"/g)||[]).length,1);}
 if(page==='index.html'){assert.deepEqual([...new Set(hrefs)].sort(),[...new Set([...expected.hrefs,'https://mohammadreza-halakoo-halakoo-speech-lab.static.hf.space/index.html','https://huggingface.co/spaces/MohammadReza-Halakoo/halakoo-speech-lab','https://huggingface.co/spaces/MohammadReza-Halakoo/TrustOCR-Demo','projects/erp-learning-lab/','projects/agent-lab/','projects/mcp-iran-hub/','projects/my-company/','projects/sales-assistant/','https://huggingface.co/MohammadReza-Halakoo/persian-whisper-large-v3-10-percent-17-0-one-epoch/blob/3b32d4db7767a534bc315967e16a5fd6dd9d9cbb/README.md'])].sort());assert.equal(hrefs.length,expected.hrefs.length+14);assert.equal(hrefs.filter(h=>h==='mailto:halakoo.mohammadreza@gmail.com').length,expected.hrefs.filter(h=>h==='mailto:halakoo.mohammadreza@gmail.com').length+1);}
 else if(page==='projects/index.html'){assert.deepEqual(hrefs.filter(h=>h!=='erp-learning-lab/'&&h!=='agent-lab/'&&h!=='mcp-iran-hub/'&&h!=='sales-assistant/'),expected.hrefs);assert.equal(hrefs.filter(h=>h==='erp-learning-lab/').length,1);assert.equal(hrefs.filter(h=>h==='agent-lab/').length,1);assert.equal(hrefs.filter(h=>h==='mcp-iran-hub/').length,1);assert.equal(hrefs.filter(h=>h==='sales-assistant/').length,1);}
 else assert.deepEqual(hrefs,expected.hrefs);
 assert.equal(html.match(/<link rel="canonical" href="([^"]+)"/)?.[1],expected.targetCanonical);
 assert.equal((html.match(/<h1\b/g)||[]).length,1);
 assert.ok(html.includes('lang="en" dir="ltr"'));
 for(const path of html.matchAll(/(?:src|href)="([^"]*portfolio-astro-assets\/[^"]+)"/g))assert.ok(existsSync(resolve(dirname(join(root,page)),path[1])),path[1]);
});
test('all original media and non-page assets byte identical',()=>{
 for(const [path,digest] of Object.entries(preserved))assert.equal(sha(readFileSync(join(root,path))),digest,path);
});
test('home uses three scoped React islands, real tabs, local search and site guide with explicit opt-in local voice',()=>{
 const html=readFileSync(join(root,'index.html'),'utf8');
 assert.equal((html.match(/<astro-island\b/g)||[]).length,3);
 assert.match(html,/data-site-guide="local-source-v1"/);
 assert.match(html,/data-editorial-antd="6\.7\.5"/);
 assert.equal((html.match(/role="tab"/g)||[]).length,6);
 assert.match(html,/id="locale-toggle"/);
 assert.match(html,/id="theme"/);
 assert.match(html,/role="combobox"/);
 assert.match(html,/aria-label="Voice search"/);
 assert.doesNotMatch(html,/tinyasr|voice\.worker|\.wasm|en-fa\.tzf|silero_vad/i);
});

test('public WER chart is source-pinned, single-value, and reduced-motion safe',()=>{const html=readFileSync(join(root,'index.html'),'utf8'),css=readFileSync(join(src,'src/styles/editorial.css'),'utf8');assert.equal((html.match(/<figure class="research-metric"/g)||[]).length,1);assert.match(html,/38\.95/);assert.match(html,/38\.9451%/);assert.match(html,/3b32d4db7767a534bc315967e16a5fd6dd9d9cbb\/README\.md/);assert.match(html,/No matched baseline or independently reproduced evaluation is claimed/);assert.match(html,/Persian test\[:10%\] in metadata; validation in table\. Evaluation split not independently established/);assert.doesNotMatch(html,/34\.6%|26\.8%/);assert.match(css,/stroke-dasharray:38\.94514767932489 100/);assert.match(html,/data-research-component="React-TSX"/);assert.doesNotMatch(html,/Replay chart|Pause chart|Stop chart/);assert.match(html,/Visualization of one reported value, not a time series/);assert.match(html,/research-gauge-marker/);assert.match(css,/research-marker-emphasis 2100ms/);assert.doesNotMatch(css,/research-gauge-reveal|research-gauge-sweep/);assert.match(css,/prefers-reduced-motion:reduce/);});

test('public ERP academy contains no private sources or company pointers',()=>{
 const html=readFileSync(join(root,'projects/erp-learning-lab/index.html'),'utf8'),source=readFileSync(join(src,'src/components/GenericErpLab.tsx'),'utf8');
 assert.match(html,/ERP LEARNING ACADEMY · PUBLIC EDITION/);
 assert.match(html,/محمدرضا هلاکو/);
 const curriculum=readFileSync(join(src,'src/components/public-erp-curriculum.ts'),'utf8'),resultPage=readFileSync(join(src,'src/components/ErpSearchResults.tsx'),'utf8');
 assert.equal((curriculum.match(/^\[\d+,/gm)||[]).length,61);
 assert.equal(sha((curriculum.match(/^\[\d+,.*$/gm)||[]).join('\n')),'3f7d65b3690c3b227e18216ef92bf1ac6b51e20547a537a09499718862c83870');
 assert.match(source,/from '\.\/public-erp-curriculum'/);assert.match(resultPage,/from '\.\/public-erp-curriculum'/);
 assert.doesNotMatch(html+source+curriculum+resultPage,/\bTRUST\b|\bORCA\b|chatgpt\.com\/(?:c\/|library)|chatgpt\.site|libfile_[\w]+|SCM_|MSD_|AtraPahage|ORCA_TEACHER|password|api[_-]?key/i);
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

test('Agent Lab public directory links and guide are scoped and exact',()=>{const work=readFileSync(join(src,'src/content/home/work.html'),'utf8'),lab=readFileSync(join(src,'src/content/home/project-lab.html'),'utf8'),dir=readFileSync(join(src,'src/content/pages/projects/body.html'),'utf8'),guide=readFileSync(join(src,'src/components/PortfolioGuide.tsx'),'utf8');for(const text of [work,lab]){assert.equal((text.match(/href="projects\/agent-lab\/"/g)||[]).length,1);assert.match(text,/Halakoo Agent Lab/);assert.match(text,/no live model API/);}assert.equal((dir.match(/href="agent-lab\/"/g)||[]).length,1);assert.match(guide,/href:'\/projects\/agent-lab\/'/);assert.ok(existsSync(join(root,'projects/agent-lab/index.html')));});

test('MCP Iran Hub public directory links and guide are scoped and exact',()=>{const work=readFileSync(join(src,'src/content/home/work.html'),'utf8'),lab=readFileSync(join(src,'src/content/home/project-lab.html'),'utf8'),dir=readFileSync(join(src,'src/content/pages/projects/body.html'),'utf8'),guide=readFileSync(join(src,'src/components/PortfolioGuide.tsx'),'utf8');for(const text of [work,lab]){assert.equal((text.match(/href="projects\/mcp-iran-hub\/"/g)||[]).length,1);assert.match(text,/MCP Iran Hub/);assert.match(text,/No checkout, account connections or live invocation/);}assert.equal((dir.match(/href="mcp-iran-hub\/"/g)||[]).length,1);assert.match(guide,/href:'\/projects\/mcp-iran-hub\/'/);assert.ok(existsSync(join(root,'projects/mcp-iran-hub/index.html')));});

test('TinyASR versioned public assets match every actual byte and reconstruct original gzip',()=>{
 const folder=join(root,'voice/tinyasr/72d3693c');
 const manifest=JSON.parse(readFileSync(join(folder,'manifest.json'),'utf8'));
 assert.equal(manifest.modelRevision,'72d3693c9cebc8e41cdcf687e4d3c7f7dab0c92e');
 for(const [file,x] of Object.entries(manifest.files)){const bytes=readFileSync(join(folder,file));assert.equal(bytes.length,x.bytes,file);assert.equal(sha(bytes),x.sha256,file)}
 const reconstructed=Buffer.concat(manifest.reconstructedModel.parts.map(f=>readFileSync(join(folder,f))));
 assert.equal(reconstructed.length,30111631);assert.equal(sha(reconstructed),'026ec5da9f9eede7619f2c18e1fe2766a389dd6368f998572d2edc7cb9e36411');
 assert(!existsSync(join(folder,'en-fa.tzf.gz')),'no duplicated full compressed model');
 const script=readFileSync(join(src,'src/components/voice.worker.ts'),'utf8');
 assert.match(script,/MODEL_REASSEMBLY_INTEGRITY_FAILED/);assert.match(script,/ASSET_INTEGRITY_FAILED/);
});

test('every compact Work card carries a verified project brand or original research emblem',()=>{
 const work=readFileSync(join(src,'src/content/home/work.html'),'utf8'),html=readFileSync(join(root,'index.html'),'utf8');
 const expected=['work-15-my-company.svg','work-16-sales-assistant.svg','work-04-ashegh-atlas.svg','work-13-erp-learning-lab.svg','work-05-halakoo-ai-academy.svg','work-06-ashegh-flow-academy.svg','work-09-agent-lab.svg','work-10-mcp-iran-hub.svg','work-11-persian-asr-research.svg','work-12-enterprise-ai-research.svg','work-08-speech-lab.svg','work-14-halakoo-ocr.svg','work-06-ashegh-flow-academy.svg'];
 const marks=[...work.matchAll(/<span class="work-logo" aria-hidden="true"><img src="assets\/([^"]+)" alt="" width="32" height="32" data-work-mark="([^"]+)"><\/span>/g)];
 assert.deepEqual(marks.map(m=>m[1]),expected);assert.equal(marks.filter(m=>m[2]==='project-brand').length,9);assert.equal(marks.filter(m=>m[2]==='research-emblem').length,3);assert.equal(marks.filter(m=>m[2]==='research-brand').length,1);
 for(const file of expected){assert(existsSync(join(root,'assets',file)));assert(html.includes('assets/'+file));const svg=readFileSync(join(root,'assets',file),'utf8');assert(!/<script|(?:href|src)="https?:/i.test(svg),file)}
 for(const [copy,source,hash] of [
 ['work-09-agent-lab.svg','projects/agent-lab/brand-mark.svg','89043c95dd565afb83a6926170ad9bdd3c24c8b40f6b4183eb8a3b16e9c86b64'],
 ['work-10-mcp-iran-hub.svg','projects/mcp-iran-hub/brand-mark.svg','c316b30cf0ccda1d8e874a6ffd3d3c2520b754bd76d4ba0df6b3fe37f089b3aa'],
 ['work-13-erp-learning-lab.svg','projects/erp-learning-lab/brand-mark.svg','99a3e687fc29b59ab18cb61324cdc616da764ed2c2cac1e45029e62712e13b89'],
 ['work-06-ashegh-flow-academy.svg','ashegh-flow-academy/assets/brand-flow.svg','c339e678b41b7cad698362c6cef26b95e8d27e43633b9be098540207bc50dd07']]){assert.equal(sha(readFileSync(join(root,'assets',copy))),hash);assert.equal(sha(readFileSync(join(root,source))),hash)}
 assert.equal(sha(readFileSync(join(root,'assets/work-11-persian-asr-research.svg'))),'7ea10b56a8b395dc795e9fe80344c1cdc679b745a9afef82ce7b9a19ab256d80');
 assert.equal(sha(readFileSync(join(root,'assets/work-12-enterprise-ai-research.svg'))),'5c93426b9faaa1e317fd889909aed72108152d47ad4bd7c195c661f13280bbc1');
});

test('one public Halakoo OCR Work card preserves Speech Lab and the actual existing Space link',()=>{
 const work=readFileSync(join(src,'src/content/home/work.html'),'utf8'),html=readFileSync(join(root,'index.html'),'utf8'),id='id="halakoo-ocr-work"';
 assert.equal(work.split(id).length,2);assert.equal(html.split(id).length,2);assert.equal(work.split('id="speech-lab-work"').length,2);
 const card=work.match(/<article\b[^>]*id="halakoo-ocr-work"[\s\S]*?<\/article>/)?.[0];
 assert.ok(card);assert.ok(html.includes(card));assert.equal((card.match(/<a\b/g)||[]).length,1);
 assert.ok(card.includes('href="https://huggingface.co/spaces/MohammadReza-Halakoo/TrustOCR-Demo"'));
 assert.match(card,/<h3><span lang="en">Halakoo OCR<\/span><span lang="fa">تشخیص متن هلاکو<\/span><\/h3>/);
 assert.doesNotMatch(card.replace('https://huggingface.co/spaces/MohammadReza-Halakoo/TrustOCR-Demo',''),/TRUST|model weights|libfile_|private model|chatgpt\.site/i);
 assert.equal(sha(readFileSync(join(root,'assets/work-14-halakoo-ocr.svg'))),'53cfbb0e49f1e19e78b51d98b3ee49157fa91f72b33870538e1f4eca73b82721');
});

test('standalone portfolio search uses a real staged public route, shared source, and noindex query results',()=>{
 const html=readFileSync(join(root,'search/index.html'),'utf8'),home=readFileSync(join(root,'index.html'),'utf8'),engine=readFileSync(join(src,'src/components/portfolio-search.ts'),'utf8'),results=readFileSync(join(src,'src/components/PortfolioSearchResults.tsx'),'utf8'),suggestions=readFileSync(join(src,'src/components/ProfileSearch.tsx'),'utf8');
 assert.match(html,/name="robots" content="noindex,follow"/);
 assert.match(html,/name="referrer" content="same-origin"/);
 assert.match(html,/rel="canonical" href="https:\/\/mohammadrezahalakoo.github.io\/search\/"/);
 assert.match(html,/role="search"/);assert.match(html,/id="results-query"/);
 assert.match(html,/PortfolioSearchResults/);assert.match(results,/new URL\('\.\.\/index\.html',location.href\)/);
 assert.match(results,/template\.innerHTML=await response\.text\(\)/);
 assert.match(results,/collectSearch\(template\.content\)/);
 assert.match(suggestions,/rankSearch\(items,query\)\.slice\(0,8\)/);assert.match(results,/rankSearch\(items,query\)/);
 assert.match(engine,/slice\(0,160\)/);assert.match(results,/redirect:'error'/);
 assert.doesNotMatch(results,/dangerouslySetInnerHTML|localStorage|api[_-]?key|tinyasr|navigator\.mediaDevices/i);
 assert.doesNotMatch(readFileSync(join(root,'sitemap.xml'),'utf8'),/\/search\//);
 assert.equal((home.match(/<a\b[^>]*\bhref="/g)||[]).length,79);
 for(const path of html.matchAll(/(?:src|href)="([^"]*portfolio-astro-assets\/[^"]+)"/g))assert.ok(existsSync(resolve(dirname(join(root,'search/index.html')),path[1])),path[1]);
});

test('ERP standalone results use exactly the same 61 public lessons and exclude confidential data',()=>{
 const html=readFileSync(join(root,'projects/erp-learning-lab/search/index.html'),'utf8'),result=readFileSync(join(src,'src/components/ErpSearchResults.tsx'),'utf8'),curriculum=readFileSync(join(src,'src/components/public-erp-curriculum.ts'),'utf8'),main=readFileSync(join(src,'src/components/GenericErpLab.tsx'),'utf8');
 assert.match(html,/name="robots" content="noindex,follow"/);assert.match(html,/name="referrer" content="same-origin"/);
 assert.match(html,/rel="canonical" href="https:\/\/mohammadrezahalakoo.github.io\/projects\/erp-learning-lab\/search\/"/);
 assert.match(html,/role="search"/);assert.match(html,/id="erp-results-query"/);
 assert.match(result,/lessons\.filter\(x=>matches\(x,query\)\)/);assert.match(main,/matches\(x,query\)/);
 assert.match(result,/#lesson-/);assert.match(main,/location\.assign\(new URL\('search\//);
 assert.equal(sha((curriculum.match(/^\[\d+,.*$/gm)||[]).join('\n')),'3f7d65b3690c3b227e18216ef92bf1ac6b51e20547a537a09499718862c83870');
 assert.doesNotMatch(html+result+curriculum,/\bTRUST\b|\bORCA\b|chatgpt\.com\/(?:c\/|library)|chatgpt\.site|libfile_[\w]+|SCM_|MSD_|AtraPahage|ORCA_TEACHER|password|api[_-]?key|fetch\(|XMLHttpRequest|WebSocket/i);
 assert.doesNotMatch(readFileSync(join(root,'sitemap.xml'),'utf8'),/\/erp-learning-lab\/search\//);
});

test('Persian default public metadata and verified sitemap directives, without fictitious translations',()=>{
 const robots=readFileSync(join(root,'robots.txt'),'utf8').trim().split('\n');
 assert.deepEqual(robots,['User-agent: *','Allow: /','Sitemap: https://mohammadrezahalakoo.github.io/sitemap.xml','Sitemap: https://mohammadrezahalakoo.github.io/ashegh-ai-tool-atlas-/sitemap.xml','Sitemap: https://mohammadrezahalakoo.github.io/trust-intelligence-academy-pages/sitemap.xml','Sitemap: https://mohammadrezahalakoo.github.io/ashegh-flow-academy/sitemap.xml']);
 const expected=[
  ['erp-learning-lab','آکادمی آموزش ERP | آزمایشگاه یادگیری هلاکو','آموزش مفاهیم ERP در ۱۱ فصل و ۶۱ درس عمومی، بازپخش تعاملی فرایندها، فلش‌کارت و تمرین یادگیری؛ محتوای مستقل با اصطلاحات انگلیسی.'],
  ['agent-lab','آزمایشگاه مهندسی ایجنت‌ها | Halakoo Agent Lab','سه آزمایش تعاملی و مصنوعی مهندسی ایجنت‌های هوش مصنوعی؛ طراحی جریان کار، RAG و SQL با سناریوهای قابل بررسی و بدون اتصال به مدل واقعی.'],
  ['mcp-iran-hub','MCP ایران — رجیستری مستند','رجیستری منابع و ابزارهای MCP ایران؛ بررسی مستندات، قابلیت‌ها و وضعیت اعتبارسنجی، بدون ادعای نصب یا اجرای ابزارها.']
 ];
 for(const [slug,title,description] of expected){
  const html=readFileSync(join(root,'projects',slug,'index.html'),'utf8'),head=html.match(/<head>[\s\S]*?<\/head>/)?.[0]||'';
  assert.equal(head.match(/<title>([^<]+)<\/title>/)?.[1],title);
  assert.equal(head.match(/<meta name="description" content="([^"]+)"/)?.[1],description);
  assert.equal((head.match(/<meta name="description"/g)||[]).length,1);
  assert.equal(head.match(/<link rel="canonical" href="([^"]+)"/)?.[1],'https://mohammadrezahalakoo.github.io/projects/'+slug+'/');
  assert.match(html,/<html[^>]*lang="fa"/);assert.match(html,/<html[^>]*dir="rtl"/);
  assert.doesNotMatch(head,/hreflang|noindex|chatgpt\.site|libfile_/i);
  const search=readFileSync(join(root,'projects',slug,'search','index.html'),'utf8');assert.match(search,/name="robots" content="noindex,follow"/);
 }
 const sitemap=readFileSync(join(root,'sitemap.xml'),'utf8');assert.doesNotMatch(sitemap,/\/search\/|chatgpt\.site/);
});


test('My Company public Work entry has exactly one route and no live agent claims',()=>{
 const home=readFileSync(join(root,'index.html'),'utf8'),page=readFileSync(join(root,'projects/my-company/index.html'),'utf8');
 assert.equal((home.match(/href="projects\/my-company\/"/g)||[]).length,1);
 assert.match(home,/id="my-company-work"/);assert.match(page,/name="robots" content="noindex,follow"/);
 assert.match(page,/historical|Historical/);assert.match(page,/AI Operations Office/);
 assert.doesNotMatch(page,/libfile_|chatgpt\.site|Bearer|raw_prompt/i);
 assert.equal((page.match(/data-room="[^"]+"/g)||[]).length,16);
 assert.equal((page.match(/data-facility="[^"]+"/g)||[]).length,13);
 assert.match(page,/office-day-schedule/);
 assert.match(page,/class="immersive-dept-control"/);assert.match(page,/class="office-view-toggle"/);
 assert.match(page,/office-static-directory|noscript/);assert.match(page,/not live operations/i);
});

test('Persian Sales Assistant entry is explicit, bilingual and does not change indexing',()=>{
 const work=readFileSync(join(src,'src/content/home/work.html'),'utf8'),lab=readFileSync(join(src,'src/content/home/project-lab.html'),'utf8'),dir=readFileSync(join(src,'src/content/pages/projects/body.html'),'utf8'),html=readFileSync(join(root,'index.html'),'utf8'),demo=readFileSync(join(root,'projects/sales-assistant/index.html'),'utf8');
 for(const [s,id,href] of [[work,'sales-assistant-work','projects/sales-assistant/'],[lab,'sales-assistant-card','projects/sales-assistant/'],[dir,'sales-assistant-directory','sales-assistant/']]){
  const card=s.match(new RegExp('<article[^>]*id="'+id+'"[\\s\\S]*?</article>'))?.[0];assert.ok(card);assert.equal(card.split('href="'+href+'"').length,2);assert.match(card,/Local browser demo · Synthetic data/);assert.match(card,/فروش‌یار فارسی/);assert.match(card,/No server, customer data, live ERP or AI integration/);
 }
 assert.equal((html.match(/<a class="arrow" href="projects\/sales-assistant\/"/g)||[]).length,2);
 assert.match(demo,/name="robots" content="noindex,follow"/);assert.match(demo,/connect-src 'none'/);
 assert.doesNotMatch(readFileSync(join(root,'sitemap.xml'),'utf8'),/sales-assistant/);
});
