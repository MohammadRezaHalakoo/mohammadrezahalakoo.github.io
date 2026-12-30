from pathlib import Path
import functools,http.server,threading,json,os
from playwright.sync_api import sync_playwright
ROOT=Path(os.environ['AF_CANDIDATE_ROOT']);OUT=Path(os.environ['AF_CAUSAL_QA_OUT'])
raw=(ROOT/'frontend/src/motionData.ts').read_text();data=json.JSONDecoder().raw_decode(raw.split('export const rawMotionData = ',1)[1])[0]
cases={'4:1':('sweep',[4,7,8,9,12,15,16,20]),'5:1':('fvg',[6,13,14,15,16,17,19,20]),'6:1':('market',[4,6,7,8,12,18,24,36])}
class H(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{s.server_port}'
report=[];timed=[]
js=r'''async ({cases,series,lang,width})=>{
 const q=(s,r=document)=>r.querySelector(s),qa=(s,r=document)=>[...r.querySelectorAll(s)],pause=()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))),assert=(c,m)=>{if(!c)throw Error(m)};
 const wait=async(f,m)=>{for(let i=0;i<180;i++){const r=f();if(r)return r;await pause()}throw Error(m)};
 const visible=e=>e&&e.getBoundingClientRect().width>0&&e.getBoundingClientRect().height>0;
 const out=[];assert(document.documentElement.dir===(lang==='fa'?'rtl':'ltr'),'dir');
 assert(document.querySelectorAll('title').length===1,'one title');
 const mobile=q('.af-mobile-nav'),navVisible=visible(mobile);assert(navVisible===(width<=900),'nav responsive');
 const sizes=navVisible?qa('.af-mobile-tab svg',mobile).map(e=>[e.getBoundingClientRect().width,e.getBoundingClientRect().height]):[];
 assert(!navVisible||sizes.length===4&&sizes.every(([w,h])=>w>=16&&w<=24&&h>=16&&h<=24),'icons');
 const theme=document.body.dataset.theme;q('#theme').click();await pause();assert(document.body.dataset.theme!==theme,'theme');
 for(const [key,[skey,frames]] of Object.entries(cases)){
   const [c,i]=key.split(':');q('#app-rail nav button[data-view=dashboard]').click();await pause();
   (await wait(()=>q('[data-open-ch="'+c+'"]'),'chapter')).click();await pause();
   (await wait(()=>q('#motionPreviewOpen'),'motion open')).click();await pause();
   const select=await wait(()=>q('#motionPreviewLesson'),'selector');select.value=i;select.dispatchEvent(new Event('change',{bubbles:true}));await pause();
   const lab=await wait(()=>q('[data-causal-stage="'+key+'"]'),'stage '+key);
   assert(q('[data-causal-control=play]',lab).disabled,'reduced play disabled');assert(!q('.bos-source',lab).open&&!lab.nextElementSibling.open,'details collapsed');
   const steps=[];
   for(let j=0;j<frames.length;j++){
    if(j){q('[data-causal-control=next]',lab).click();await pause()}
    const n=frames[j],rows=series[skey].bars.slice(0,n),ev=series[skey].event,svg=q('svg',lab);
    assert(q('output',lab).textContent===(j+1)+' / 8','step output '+key);
    const actual=qa('[data-closed-bar]',lab).map(e=>[e.dataset.time,+e.dataset.high,+e.dataset.low,+e.dataset.close]);assert(JSON.stringify(actual)===JSON.stringify(rows.map(b=>[b[0],b[2],b[3],b[4]])),'prefix '+key+' '+n);
    const marks=qa('[data-causal-mark]',lab).map(x=>x.dataset.causalMark);
    if(key==='4:1'){const known=n>ev.knownIndex,obs=n>ev.breakIndex;
      assert(marks.includes('sweep-level')===known&&marks.includes('sweep-return')===obs,'sweep markers');
      if(known)assert(+q('[data-causal-mark=sweep-level]',lab).dataset.level===ev.level,'level');
      if(obs){const x=q('[data-causal-mark=sweep-return]',lab).dataset;assert(+x.wick===rows[ev.breakIndex][3]&&+x.close===rows[ev.breakIndex][4],'sweep wick/close')}
    }else if(key==='5:1'){const known=n>ev.knownIndex;assert(marks.includes('geometric-gap')===known,'gap known');if(known){const g=q('[data-causal-mark=geometric-gap]',lab).dataset;assert(+g.low===ev.low&&+g.high===ev.high,'gap limits')}}
    else{assert(marks.includes('anchored-quote-average')===(n>=7),'anchor known');if(n>=7){const a=rows.slice(6),count=a.reduce((s,b)=>s+b[5],0),value=a.reduce((s,b)=>s+(b[2]+b[3]+b[4])/3*b[5],0)/count,m=q('[data-causal-mark=anchored-quote-average]',lab).dataset;assert(+m.count===count&&Math.abs(+m.last-value)<1e-8,'anchor calculation')}}
    steps.push({n,marks})
   }
   assert(document.documentElement.scrollWidth<=innerWidth+1,'overflow');
   const buttons=qa('.bos-controls button',lab).map(e=>[e.getBoundingClientRect().width,e.getBoundingClientRect().height]);assert(buttons.every(([w,h])=>w>=43.5&&h>=43.5),'targets');
   q('[data-causal-control=prev]',lab).click();await pause();assert(q('output',lab).textContent==='7 / 8','previous');
   q('[data-causal-control=reset]',lab).click();await pause();assert(q('output',lab).textContent==='1 / 8','reset');
   lab.nextElementSibling.querySelector(':scope > summary').click();await pause();assert(visible(q('.motion-lab',lab.nextElementSibling)),'legacy disclosure');lab.nextElementSibling.querySelector(':scope > summary').click();await pause();
   out.push({key,width,lang,height:lab.getBoundingClientRect().height,buttons,steps});q('#motionPreviewOpen').click();await pause();
 }
 const disclosure=q('#af-chapter-disclosure');assert(disclosure&&!disclosure.open,'default chapter disclosure');disclosure.querySelector('summary').click();await pause();const search=q('#search'),count=qa('#chapters [data-ch]').length;assert(count===12,'chapters');search.value='BOS';search.dispatchEvent(new Event('input',{bubbles:true}));await pause();const filtered=qa('#chapters [data-ch]').length;assert(filtered>0&&filtered<12,'search');search.value='';search.dispatchEvent(new Event('input',{bubbles:true}));await pause();assert(qa('#chapters [data-ch]').length===12,'search clear');
 return {scenes:out,ux:{lang,width,navVisible,mobileIcons:sizes,themeToggle:true,chapterCollapseControls:qa('#af-chapter-disclosure').length,searchFiltered:filtered}}
}'''
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ['AF_CHROMIUM_PATH'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for lang in ['fa','en']:
  ctx=b.new_context(viewport={'width':390,'height':900},reduced_motion='reduce');pg=ctx.new_page();pg.set_default_timeout(120000);errors=[];failed=[];outside=[]
  pg.on('pageerror',lambda e:errors.append(str(e)));pg.on('response',lambda r:failed.append([r.status,r.url]) if r.status>=400 else None);pg.on('request',lambda r:outside.append(r.url) if not r.url.startswith((base,'data:','blob:')) else None)
  pg.goto(base+('/' if lang=='fa' else '/index.en.html'),wait_until='domcontentloaded',timeout=120000);pg.locator('#dashboard-title').wait_for()
  for w in [390,320,360,768,1280]:
   pg.set_viewport_size({'width':w,'height':900});pg.wait_for_timeout(80)
   x=pg.evaluate(js,{'cases':cases,'series':data['series'],'lang':lang,'width':w});assert not errors and not failed and not outside,(errors,failed,outside)
   report.append(x);print('FAST PASS',lang,w,len(x['scenes']),flush=True);(OUT/'fast_receipt.json').write_text(json.dumps(report,indent=2))
  ctx.close()
 b.close()
s.shutdown();assert len(report)==10 and sum(len(r['scenes']) for r in report)==30
print('ALL 30 native layouts 240 exact frames (DOM scripted interaction); keyboard separate receipt',flush=True)
