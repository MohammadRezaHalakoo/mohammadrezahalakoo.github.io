import pathlib,json,urllib.parse
from playwright.sync_api import sync_playwright
import os
project=os.environ['CATALOG_VOICE_PROJECT'];dist=pathlib.Path(os.environ['CATALOG_VOICE_DIST']).resolve();out=pathlib.Path(os.environ['CATALOG_VOICE_QA_OUT']).resolve();out.mkdir(parents=True,exist_ok=True);origin='http://127.0.0.1:18581';rows=[]
fixture='''()=>{window.voiceTest={calls:0,ends:0,lang:null,denied:true,workers:0};const t=window.voiceTest;Object.defineProperty(navigator,'mediaDevices',{value:{getUserMedia:async()=>{t.calls++;if(t.denied)throw new DOMException('Denied','NotAllowedError');return {getTracks:()=>[{stop:()=>t.ends++}]}}}});window.MediaRecorder=class{state='inactive';mimeType='audio/webm';start(){this.state='recording';this.ondataavailable?.({data:new Blob(['fixture'])})}stop(){this.state='inactive';this.onstop?.()}};window.AudioContext=class{async decodeAudioData(){return{duration:1}}async close(){}};window.OfflineAudioContext=class{destination={};createBufferSource(){return{connect(){},start(){}}}async startRendering(){return{getChannelData(){return new Float32Array(16000).fill(.1)}}}};window.Worker=class{constructor(){t.workers++}postMessage(m){t.lang=m.language;queueMicrotask(()=>this.onmessage?.({data:{type:'complete',text:'RAG',requestId:m.requestId}}))}terminate(){}}}'''
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ['CHROME_PATH'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for proj,inputid,cards,navName in [x for x in [('agent-lab','agent-catalog-search','.experiment-card','بازیابی دانش'),('mcp-iran-hub','mcp-catalog-search','.cardclick','مقایسه')] if x[0]==project]:
  for w in [320,360,390,768,1280]:
   ctx=b.new_context(viewport={'width':w,'height':900},reduced_motion='reduce');pg=ctx.new_page();expect='RAG' if proj=='agent-lab' else 'FarsiMCP';pg.add_init_script('('+fixture.replace("text:'RAG'","text:'"+expect+"'")+')()');net=[];errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
   def serve(r):
    u=urllib.parse.urlsplit(r.request.url);net.append((r.request.method,r.request.url));f=dist/('index.html' if u.path=='/' else u.path.lstrip('/'));ct={'.html':'text/html','.js':'text/javascript','.css':'text/css','.woff2':'font/woff2','.svg':'image/svg+xml','.json':'application/json'}.get(f.suffix,'application/octet-stream');r.fulfill(status=200,path=str(f),content_type=ct) if f.is_file() else r.fulfill(status=404,body='not found')
   ctx.route('**/*',serve)
   # SSR home is actual application markup; script delay must not leave the page blank.
   def shape():
    return pg.evaluate("""({inputid,cards,proj})=>{const box=s=>{const e=document.querySelector(s),r=e.getBoundingClientRect();return [r.width,r.height]};return {heading:document.querySelector('h1')?.textContent,cards:document.querySelectorAll(cards).length,search:box('#'+inputid),nav:box(proj==='agent-lab'?'.bottom':'nav[aria-label="ناوبری اصلی"]'),width:innerWidth,scroll:document.documentElement.scrollWidth,hydrated:document.querySelector('#root').dataset.hydrated||null}}""",{ 'inputid':inputid,'cards':cards,'proj':proj })
   block=lambda r:r.abort()
   pg.route('**/*.js*',block)
   if proj=='agent-lab': pg.route('**/*.woff2',block)
   pg.goto(origin+'/',wait_until='domcontentloaded');cold=shape()
   if proj=='agent-lab' and w<=820:
    assert pg.locator('.bottom small').evaluate_all('els=>els.every(e=>e.scrollHeight<=e.clientHeight+1)'),(proj,w,'font fallback labels')
   assert cold['heading'] and cold['cards']>0 and cold['scroll']==cold['width'] and cold['hydrated'] is None,(proj,w,cold)
   if w==390: pg.screenshot(path=str(out/f'{proj}-cold-ssr-{w}.png'),full_page=False)
   pg.unroute('**/*.js*',block)
   if proj=='agent-lab': pg.unroute('**/*.woff2',block)
   pg.reload(wait_until='domcontentloaded');pg.locator('#root[data-hydrated=true]').wait_for();pg.evaluate('document.fonts.ready');live=shape()
   if proj=='agent-lab' and w<=820: assert pg.locator('.bottom small').evaluate_all('els=>els.every(e=>e.scrollHeight<=e.clientHeight+1)'),(proj,w,'loaded font labels')
   assert live['heading']==cold['heading'] and live['cards']==cold['cards'] and live['search']==cold['search'] and live['nav']==cold['nav'] and live['scroll']==w,(proj,w,cold,live)
   pg.route('**/*.js*',block);pg.reload(wait_until='domcontentloaded');returning=shape()
   assert returning==cold,(proj,w,cold,returning)
   pg.unroute('**/*.js*',block);pg.reload(wait_until='domcontentloaded');pg.locator('#root[data-hydrated=true]').wait_for()
   mic=pg.locator('.catalog-voice .voice-mic');mic.wait_for();search=pg.locator('#'+inputid);initial=pg.locator(cards).count();assert initial>0
   # Compare visual icon footprint separately from usable target size.
   glyph = '.card-symbol' if proj=='agent-lab' else '.mark'
   targets = '.icon-button, .lang, .filters button' if proj=='agent-lab' else '.switch button, .cardfoot .iconbtn, .cardfoot .mini'
   glyphs=pg.locator(glyph).filter(visible=True).evaluate_all("els=>els.map(e=>{const b=e.getBoundingClientRect();return [b.width,b.height]})")
   taps=pg.locator(targets).filter(visible=True).evaluate_all("els=>els.map(e=>e.getBoundingClientRect().height)")
   assert glyphs and all(0<a<=32.1 and 0<b<=32.1 for a,b in glyphs),(proj,w,glyphs)
   assert taps and min(taps)>=43.9,(proj,w,taps)
   if proj=='mcp-iran-hub' and w<=760: assert pg.locator('.heroart').count()==1 and not pg.locator('.heroart').is_visible()
   if proj=='agent-lab': assert pg.locator('.catalog-head .kicker').inner_text()=='کاتالوگ آزمایش‌ها'
   pg.screenshot(path=str(out/f'{proj}-compact-{w}.png'),full_page=False)
   mic.click();pg.keyboard.press('Escape');dialog=pg.locator('.catalog-voice [role=dialog]');assert dialog.count()==0;assert mic.evaluate('e=>e===document.activeElement');mic.click();dialog.wait_for();assert pg.evaluate('voiceTest.calls')==0;assert dialog.locator('select').input_value()=='fa';pg.add_script_tag(path=os.environ['CATALOG_VOICE_AXE_PATH']);issues=pg.evaluate("async()=> (await axe.run(document.querySelector('.catalog-voice'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>[n.target,n.failureSummary])])");assert not issues,(proj,w,issues);assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1');q=dialog.bounding_box();assert q['x']>=0 and q['x']+q['width']<=w+1 and q['y']>=0;dialog.locator('.voice-primary').click();dialog.locator('[role=alert]').wait_for();pg.keyboard.press('Escape');assert dialog.count()==0;assert mic.evaluate('e=>e===document.activeElement');pg.evaluate('voiceTest.denied=false');mic.click();dialog.locator('select').select_option('en');dialog.locator('.voice-primary').click();dialog.locator('.voice-recording').wait_for();dialog.locator('.voice-primary').click();dialog.wait_for(state='detached');assert search.input_value()==expect;assert pg.locator(cards).count()<=initial and pg.locator(cards).count()>0;assert pg.evaluate('voiceTest.lang')=='en';search.fill('');assert search.input_value()=='';assert pg.url==origin+'/';mic.click();dialog.wait_for();dialog.locator('select').select_option('fa');dialog.locator('.voice-primary').click();dialog.locator('.voice-recording').wait_for();dialog.locator('.voice-primary').click();dialog.wait_for(state='detached');assert search.input_value()==expect;assert pg.evaluate('voiceTest.workers')==1;assert pg.evaluate('voiceTest.ends')==2;search.fill('');mic.click();dialog.wait_for();dialog.locator('.voice-primary').click();dialog.locator('.voice-recording').wait_for();pg.get_by_role('button',name=navName,exact=True).filter(visible=True).first.click();dialog.wait_for(state='detached');assert pg.evaluate('voiceTest.ends')>=3;assert not errs,errs;assert all(m=='GET' and u.startswith(origin) and '/voice/tinyasr/' not in u for m,u in net);rows.append({'site':proj,'width':w,'initial':initial,'mockResult':expect,'editable':True,'noNavigation':True,'repeatWarmWorker':True,'firstPaintSSR':{'cold':cold,'hydrated':live,'returning':returning},'axe':[]});print('PASS',proj,w,flush=True);ctx.close()
 b.close()
(out/'catalog-voice-mock-qa.json').write_text(json.dumps({'scope':'Local synthetic UI mock only, not public or real ASR; underlying exact common component/worker tested independently','states':rows},indent=2));assert len(rows)==5,len(rows);print('ALL',len(rows))
