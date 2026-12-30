from pathlib import Path
import functools,http.server,threading,json,os,math
from playwright.sync_api import sync_playwright
ROOT=Path(os.environ['AF_CANDIDATE_ROOT']);OUT=Path(os.environ['AF_CAUSAL_QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
raw=(ROOT/'frontend/src/motionData.ts').read_text();data=json.JSONDecoder().raw_decode(raw.split('export const rawMotionData = ',1)[1])[0]
cases={'4:1':('sweep',[4,7,8,9,12,15,16,20]),'5:1':('fvg',[6,13,14,15,16,17,19,20]),'6:1':('market',[4,6,7,8,12,18,24,36])}
class H(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{s.server_port}'
report=[];ux=[];timed=[]
def open_stage(pg,key):
 c,i=map(int,key.split(':'))
 if not pg.locator('#dashboard-title').is_visible():
  if pg.locator('#mobile-nav').is_visible():pg.locator('#mobile-nav').click()
  pg.locator('#app-rail nav button[data-view=dashboard]').click()
 pg.locator(f'[data-open-ch="{c}"]').click();pg.locator('#motionPreviewOpen').click();pg.locator('#motionPreviewLesson').select_option(str(i));lab=pg.locator(f'[data-causal-stage="{key}"]');lab.wait_for()
 return lab
def verify(lab,key,n,series):
 bars=series['bars'][:n];actual=lab.locator('[data-closed-bar]').evaluate_all("els=>els.map(e=>[e.dataset.time,Number(e.dataset.high),Number(e.dataset.low),Number(e.dataset.close)])")
 expected=[[b[0],b[2],b[3],b[4]] for b in bars]
 assert actual==expected,(key,n,actual,expected)
 assert int(lab.locator('svg').get_attribute('data-closed'))==n
 marks=lab.locator('[data-causal-mark]').evaluate_all("els=>els.map(e=>e.dataset.causalMark)")
 if key=='4:1':
  e=series['event'];known=n>e['knownIndex'];observed=n>e['breakIndex']
  assert ('sweep-level' in marks)==known and ('sweep-return' in marks)==observed
  assert lab.locator('svg').get_attribute('data-known')==str(known).lower() and lab.locator('svg').get_attribute('data-observed')==str(observed).lower()
  if known:assert float(lab.locator('[data-causal-mark=sweep-level]').get_attribute('data-level'))==e['level']
  if observed:
   mark=lab.locator('[data-causal-mark=sweep-return]');assert float(mark.get_attribute('data-wick'))==bars[e['breakIndex']][3] and float(mark.get_attribute('data-close'))==bars[e['breakIndex']][4]
  if not known:assert str(e['level']) not in lab.locator('.bos-source').text_content()
 elif key=='5:1':
  e=series['event'];known=n>e['knownIndex'];assert ('geometric-gap' in marks)==known
  if known:
   mark=lab.locator('[data-causal-mark=geometric-gap]');assert float(mark.get_attribute('data-low'))==e['low'] and float(mark.get_attribute('data-high'))==e['high']
  else:
   assert str(e['low']) not in lab.locator('.bos-source').text_content() and str(e['high']) not in lab.locator('.bos-source').text_content()
 else:
  assert ('anchored-quote-average' in marks)==(n>=7)
  if n>=7:
   b=bars[6:];count=sum(v[5] for v in b);weight=sum((v[2]+v[3]+v[4])/3*v[5] for v in b)/count
   mark=lab.locator('[data-causal-mark=anchored-quote-average]');assert int(mark.get_attribute('data-count'))==count and abs(float(mark.get_attribute('data-last'))-weight)<1e-8
 return marks
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ['AF_CHROMIUM_PATH'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for w,l in [(390,'fa'),(1280,'en'),(320,'fa'),(320,'en'),(360,'fa'),(360,'en'),(390,'en'),(768,'fa'),(768,'en'),(1280,'fa')]:
  ctx=b.new_context(viewport={'width':w,'height':900},reduced_motion='reduce');pg=ctx.new_page();pg.set_default_timeout(60000);errors=[];failed=[];outside=[]
  pg.on('pageerror',lambda e:errors.append(str(e)));pg.on('response',lambda r:failed.append([r.status,r.url]) if r.status>=400 else None);pg.on('request',lambda r:outside.append(r.url) if not r.url.startswith((base,'data:','blob:')) else None)
  print('START',w,l,flush=True);pg.goto(base+('/' if l=='fa' else '/index.en.html'),wait_until='domcontentloaded',timeout=60000);pg.locator('#dashboard-title').wait_for()
  assert pg.locator('html').get_attribute('dir')==('rtl' if l=='fa' else 'ltr');assert pg.locator('title').count()==1;assert pg.title()==('Ashegh Flow Academy | آکادمی عمومی آموزش ترید' if l=='fa' else 'Ashegh Flow Academy | Public trading education')
  nav=pg.locator('.af-mobile-nav'); assert nav.is_visible()==(w<=900)
  icon=nav.locator('.af-mobile-tab svg')
  sizes=icon.evaluate_all('els=>els.map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height}))') if w<=900 else []
  if sizes:assert len(sizes)==4 and all(16<=z['w']<=24 and 16<=z['h']<=24 for z in sizes)
  prev=pg.locator('body').get_attribute('data-theme');pg.locator('#theme').click();new=pg.locator('body').get_attribute('data-theme');assert prev!=new
  for key,(series_key,nums) in cases.items():
   lab=open_stage(pg,key);assert lab.locator('[data-causal-control=play]').is_disabled()
   assert lab.get_attribute('dir')==('rtl' if l=='fa' else 'ltr')
   assert lab.locator('output').inner_text()=='1 / 8'
   assert not lab.locator('details').evaluate('e=>e.open')
   old=lab.locator('xpath=following-sibling::details[1]');assert not old.evaluate('e=>e.open')
   statuses=[]
   for n,closed in enumerate(nums):
    if n:lab.locator('[data-causal-control=next]').press('Enter')
    assert lab.locator('output').inner_text()==f'{n+1} / 8'
    marks=verify(lab,key,closed,data['series'][series_key]);statuses.append({'bars':closed,'marks':marks})
   assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1')
   buttons=lab.locator('.bos-controls button').evaluate_all('els=>els.map(e=>({w:e.getBoundingClientRect().width,h:e.getBoundingClientRect().height}))')
   assert all(x['w']>=43.5 and x['h']>=43.5 for x in buttons),buttons
   lab.scroll_into_view_if_needed();height=round(lab.bounding_box()['height'])
   if w in (390,1280):pg.screenshot(path=str(OUT/f'{key.replace(":","-")}-{l}-{w}.png'))
   lab.locator('[data-causal-control=prev]').press('Enter');assert lab.locator('output').inner_text()=='7 / 8'
   lab.locator('[data-causal-control=reset]').press('Enter');assert lab.locator('output').inner_text()=='1 / 8'
   old.locator(':scope > summary').press('Enter');assert old.locator('.motion-lab').is_visible()
   old.locator(':scope > summary').press('Enter');assert not old.evaluate('e=>e.open')
   pg.locator('#motionPreviewOpen').click()
   report.append({'id':key,'width':w,'lang':l,'theme':new,'height':height,'buttons':buttons,'steps':statuses,'keyboardPreviousReset':True,'legacyDisclosure':True,'futureMarkersSuppressed':True});print('PASS',key,w,l,height,flush=True);(OUT/'manual_receipt.json').write_text(json.dumps({'scenes':report,'ux':ux},indent=2))
  chapters=pg.locator('#chapters [data-ch]');search=pg.locator('#search');assert chapters.count()==12
  collapse=pg.locator('#af-chapter-disclosure').count();assert collapse==1;disclosure=pg.locator('#af-chapter-disclosure');assert not disclosure.evaluate('e=>e.open');disclosure.locator('summary').click()
  search.fill('BOS');assert chapters.count()>0 and chapters.count()<12;filtered=chapters.count();search.fill('');assert chapters.count()==12
  assert not errors,errors;assert not outside,outside;assert not failed,failed
  ux.append({'width':w,'lang':l,'themeToggle':True,'mobileNav':nav.is_visible(),'mobileIcons':sizes,'chapterList':12,'chapterSearchFiltered':filtered,'chapterCollapseControls':collapse,'pageErrors':errors,'failed':failed,'outside':outside});ctx.close()
  (OUT/'manual_receipt.json').write_text(json.dumps({'scenes':report,'ux':ux},indent=2))
 assert len(report)==30 and sum(len(r['steps']) for r in report)==240
 for l in ('fa','en'):
  ctx=b.new_context(viewport={'width':390,'height':900},reduced_motion='no-preference');pg=ctx.new_page();pg.set_default_timeout(60000);pg.goto(base+('/' if l=='fa' else '/index.en.html'),wait_until='domcontentloaded');pg.add_script_tag(path=os.environ['AF_AXE_PATH'])
  for key in cases:
   lab=open_stage(pg,key);lab.evaluate("e=>window.scrollTo(0,scrollY+e.getBoundingClientRect().top-(document.querySelector('.topbar')?.getBoundingClientRect().height||108)-8)")
   play=lab.locator('[data-causal-control=play]');play.press('Enter')
   pg.wait_for_function("e=>e.querySelector('output').textContent==='2 / 8'",arg=lab.element_handle())
   assert lab.locator('svg').get_attribute('data-playing')=='true';play.press('Enter');held=lab.locator('output').inner_text();pg.wait_for_timeout(2050);assert lab.locator('output').inner_text()==held
   issues=pg.evaluate("async e=>(await axe.run(e,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])",lab.element_handle());assert not issues,(key,l,issues)
   timed.append({'id':key,'lang':l,'playPauseKeyboard':True,'axeViolations':issues});pg.locator('#motionPreviewOpen').click();print('PLAY PAUSE AXE PASS',key,l,flush=True)
  ctx.close();(OUT/'timed_receipt.json').write_text(json.dumps(timed,indent=2))
 b.close()
s.shutdown();assert len(timed)==6
print('ALL 30 layouts / 240 source-bound frames / 6 timed keyboard and scoped axe PASS',flush=True)
