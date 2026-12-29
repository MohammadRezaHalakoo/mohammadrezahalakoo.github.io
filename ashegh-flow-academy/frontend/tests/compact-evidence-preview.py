import pathlib,functools,http.server,threading,json,statistics,math
from playwright.sync_api import sync_playwright
import os
root=pathlib.Path(os.environ['AF_CANDIDATE_ROOT']).resolve();out=pathlib.Path(os.environ['AF_COMPACT_QA_OUT']).resolve();out.mkdir(parents=True,exist_ok=True);ids=[(1,1),(7,0),(7,1),(7,2),(11,0)]
class H(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(root)));threading.Thread(target=s.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{s.server_port}'
report=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ['AF_CHROMIUM_PATH'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for w,lang in [(w,l) for w in [320,360,390,768,1280] for l in ['fa','en']]:
  ctx=b.new_context(viewport={'width':w,'height':900},reduced_motion='reduce');pg=ctx.new_page();pg.set_default_timeout(60000);errors=[];outside=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.on('request',lambda r:outside.append(r.url) if not r.url.startswith((base,'data:','blob:')) else None);pg.goto(base+('/' if lang=='fa' else '/index.en.html'),wait_until='domcontentloaded');
  for c,i in ids:
   if not pg.locator('#dashboard-title').is_visible():
    if pg.locator('#mobile-nav').is_visible():pg.locator('#mobile-nav').click()
    pg.locator('#app-rail nav button[data-view=dashboard]').click()
   pg.locator(f'[data-open-ch="{c}"]').click();pg.locator('#motionPreviewOpen').wait_for();pg.locator('#motionPreviewOpen').click();pg.locator('#motionPreviewLesson').select_option(str(i));lab=pg.locator(f'[data-evidence-stage="{c}:{i}"]');lab.wait_for();assert lab.locator('[data-evidence-control=play]').is_disabled();assert lab.locator('output').inner_text()=='1 / 8';assert not lab.locator('details').evaluate('e=>e.open');assert not lab.locator('xpath=following-sibling::details[1]').evaluate('e=>e.open')
   totals=[]
   for n in range(8):
    if n:lab.locator('[data-evidence-control=next]').click()
    assert lab.locator('output').inner_text()==f'{n+1} / 8';
    if c==1:assert lab.locator('[data-quote-row]').count()==[4,8,12,16,20,24,30,36][n]
    if c==11:assert lab.locator('[data-synthetic-r]').count()==n+1
    else:totals.append(sum(int(x) for x in lab.locator('[data-quote-count]').evaluate_all('els=>els.map(e=>e.dataset.quoteCount)')))
   if c!=11:assert totals==[1332,2655,3692,4895,6163,7442,9549,11176],totals
   if (c,i)==(7,2):
    v=lab.locator('.evidence-bin-control select');orig=lab.locator('[data-quote-bin]').count();v.select_option('1');assert sum(int(x) for x in lab.locator('[data-quote-count]').evaluate_all('els=>els.map(e=>e.dataset.quoteCount)'))==totals[-1];assert lab.locator('[data-quote-bin]').count()<orig
   if c==11:assert '0.13R' in lab.locator('svg').text_content() or '0.12R' in lab.locator('svg').text_content() # sum1 /8
   height=round(lab.bounding_box()['height']);assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1');lab.evaluate("e=>window.scrollTo(0,scrollY+e.getBoundingClientRect().top-(document.querySelector('.topbar')?.getBoundingClientRect().height||108)-8)");
   if w in [390,1280]:pg.screenshot(path=str(out/f'{c}-{i}-{lang}-{w}.png'))
   lab.locator('[data-evidence-control=prev]').click();assert lab.locator('output').inner_text()=='7 / 8';lab.locator('[data-evidence-control=reset]').click();assert lab.locator('output').inner_text()=='1 / 8';lab.locator('xpath=following-sibling::details[1]/summary').click();assert lab.locator('xpath=following-sibling::details[1]').locator('.motion-lab').is_visible();lab.locator('xpath=following-sibling::details[1]/summary').click();pg.locator('#motionPreviewOpen').click();report.append({'id':f'{c}:{i}','lang':lang,'width':w,'height':height,'totals':totals});print('PASS',w,lang,c,i,height,flush=True)
  assert not errors,errors;assert not outside,outside
  if w<900:
   for view,parent in [(v,'Lessons' if lang=='en' else 'درس‌ها') for v in ('twosided','gallery','sources')]+[(v,'Practice' if lang=='en' else 'تمرین') for v in ('risk','prompt')]:
    pg.locator('#mobile-nav').click();pg.locator(f'#app-rail nav button[data-view={view}]').click();a=pg.locator('.af-mobile-nav [aria-current]');assert a.count()==1;assert a.get_attribute('aria-current')=='location';assert a.get_attribute('aria-label')==parent
  ctx.close()
 assert len(report)==50,len(report)
 # Timed playback and actual motion/a11y, separate from reduced-motion native scene sweep.
 normal_count=0
 for lang in ('fa','en'):
  ctx=b.new_context(viewport={'width':390,'height':900},reduced_motion='no-preference');pg=ctx.new_page();pg.goto(base+('/' if lang=='fa' else '/index.en.html'),wait_until='domcontentloaded');pg.add_script_tag(path=os.environ['AF_AXE_PATH']);
  for c,i in ids:
   if not pg.locator('#dashboard-title').is_visible():
    if pg.locator('#mobile-nav').is_visible():pg.locator('#mobile-nav').click()
    pg.locator('#app-rail nav button[data-view=dashboard]').click()
   pg.locator(f'[data-open-ch="{c}"]').click();pg.locator('#motionPreviewOpen').click();pg.locator('#motionPreviewLesson').select_option(str(i));lab=pg.locator(f'[data-evidence-stage="{c}:{i}"]');lab.wait_for();lab.evaluate("e=>window.scrollTo(0,scrollY+e.getBoundingClientRect().top-(document.querySelector('.topbar')?.getBoundingClientRect().height||108)-8)");play=lab.locator('[data-evidence-control=play]');assert play.is_enabled();play.click();pg.wait_for_function("e=>e.querySelector('output').textContent==='2 / 8'",arg=lab.element_handle());assert lab.locator('svg').get_attribute('data-playing')=='true';play.click();held=lab.locator('output').inner_text();pg.wait_for_timeout(2100);assert lab.locator('output').inner_text()==held and lab.locator('svg').get_attribute('data-playing')=='false';
   issues=pg.evaluate("async e=>(await axe.run(e,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])",lab.element_handle());assert not issues,(c,i,lang,issues);pg.locator('#motionPreviewOpen').click();normal_count+=1;print('PLAY PAUSE AXE PASS',lang,c,i,flush=True)
  ctx.close()
 assert normal_count==10,normal_count
 b.close()
s.shutdown();(out/'compact-evidence-browser.json').write_text(json.dumps(report,indent=2));print('ALL',len(report),'PASS')
