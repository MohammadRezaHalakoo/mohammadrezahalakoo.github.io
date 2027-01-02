"""Public-only isolated desktop/mobile browser test. No user's real state."""
import os, http.server, threading, functools, json, re
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(os.environ.get('AF_CANDIDATE_ROOT','..')).resolve()
OUT=Path(os.environ.get('AF_MOTION_EVIDENCE_OUT','motion-browser-evidence.json'))
class HTTP(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(HTTP,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}'
def go(page,c):
 if not page.locator('#dashboard-title').is_visible():
  if page.locator('#mobile-nav').is_visible():page.locator('#mobile-nav').click()
  page.locator('nav button[data-view=dashboard]').click()
 page.locator(f'[data-open-ch="{c}"]').click()
 page.locator('#motionPreviewOpen').wait_for()
def seek(page,n):
 s=page.locator('.motion-slider input');s.fill(str(n));page.wait_for_function(f"document.querySelector('.motion-progress progress')?.value==={n}")
def lab(page,c,i):
 if (c,i) in {(4,1),(5,1),(6,1)}:
  page.locator(f'.causal-replay[data-causal-stage="{c}:{i}"]').wait_for()
 if (c,i)==(11,1):
  page.locator('[data-cost-stage="11:1"]').wait_for()
 if (c,i)==(11,2):
  page.locator('[data-walk-forward-stage="11:2"]').wait_for()
 if (c,i)==(12,2):
  page.locator('.recall-replay[data-recall-stage="12:2"]').wait_for()
 if (c,i) in {(3,2),(1,1),(7,0),(7,1),(7,2),(11,0),(4,1),(5,1),(6,1),(12,2),(11,2),(11,1)}:
  page.locator(".bos-replay").wait_for()
  detail=page.locator(".bos-original")
  if detail.get_attribute("open") is None:detail.locator(":scope > summary").click()
 page.locator(f'.motion-lab[data-motion-chapter="{c}"][data-motion-sub="{i}"]').wait_for()
 return page.locator('.motion-lab')
def check_overflow(page,width,where):
 assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(width,where,'overflow')
def snapshot_state(page): return page.evaluate("localStorage.getItem('af-academy-public-v1')")
def check_sub(page,c,i,lang,width):
 page.locator('#motionPreviewLesson').select_option(str(i));lab(page,c,i);before=snapshot_state(page)
 assert page.locator('.motion-progress progress').get_attribute('value')=='1'
 kind=page.locator('.motion-lab').get_attribute('data-motion-kind')
 if lang=='en':
  assert not re.search(r'[\u0600-\u06ff]',page.locator('.motion-lab').inner_text()),(c,i,'untranslated')
 if kind=='concept':
  assert page.locator('.motion-chart').count()==0
  page.locator('[data-motion-control=next]').click();assert page.locator('.motion-stages li.active').count()==1
  marker=page.locator('.motion-stages li.active > span');assert marker.evaluate('(e)=>getComputedStyle(e).animationName')=='af-motion-marker-spring'
  page.emulate_media(reduced_motion='reduce');assert marker.evaluate('(e)=>getComputedStyle(e).animationName')=='none'
  page.emulate_media(reduced_motion='no-preference')
  seek(page,3);assert page.locator('.motion-stages li.done').count()==2
 else:
  assert page.locator('[data-candle-index]').count()==1
  seek(page,16);assert page.locator('[data-candle-index]').count()==16
  if kind=='profile':assert page.locator('[data-profile-count]').count()>0
  if kind=='quotes':assert page.locator('.motion-latest .motion-metrics>span').count()==6
  if kind=='vwap':assert page.locator('[data-motion-mark=weighted]').count()==1
  if kind=='session':assert page.locator('[data-motion-mark=orHigh]').count()==1
  if kind=='fvg':assert page.locator('[data-motion-mark=gap]').count()==1
 page.locator('[data-motion-control=reset]').click();assert page.locator('.motion-progress progress').get_attribute('value')=='1'
 assert snapshot_state(page)==before;check_overflow(page,width,(c,i,lang))
 return kind
results={}
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('AF_CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 for width in [320,360,390,768,1280]:
  for lang in ['fa','en']:
   ctx=browser.new_context(viewport={'width':width,'height':900})
   page=ctx.new_page();page.set_default_timeout(12000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
   page.goto(url+('/' if lang=='fa' else '/index.en.html'),wait_until='networkidle')
   assert page.locator('html').get_attribute('lang')==lang
   assert not any('mountMotion' in x['name'] for x in page.evaluate("performance.getEntriesByType('resource').map(e=>({name:e.name}))"))
   kinds={}
   for c in (range(1,13) if width in (390,1280) else [3]):
    go(page,c);page.locator('#motionPreviewOpen').click();lab(page,c,0)
    for i in (range(3) if width in (390,1280) else [2]):
     kinds[f'{c}:{i}']=check_sub(page,c,i,lang,width)
    page.locator('#motionPreviewOpen').click();assert page.locator('#motionLabPanel').is_hidden()
   go(page,3);page.locator('#motionPreviewLesson').select_option('2');page.locator('#motionPreviewOpen').click();lab(page,3,2)
   before=snapshot_state(page)
   seek(page,11);assert page.locator('[data-motion-mark=level]').count()==0 and page.locator('[data-event-known]').count()==0
   seek(page,12);assert page.locator('[data-motion-mark=level]').count()==1 and page.locator('[data-motion-mark=observed]').count()==0;assert '4,712.76' in page.locator('[data-event-known]').inner_text() and page.locator('[data-event-observed]').count()==0
   seek(page,15);assert page.locator('[data-motion-mark=observed]').count()==0
   seek(page,16);assert page.locator('[data-motion-mark=observed]').count()==1;assert '4,714.58' in page.locator('[data-event-observed]').inner_text()
   assert page.locator('.motion-latest time').inner_text()=='2026-04-01T00:25:00Z' and '4,714.58' in page.locator('.motion-latest').inner_text()
   if width==1280 and lang=='en':page.locator('.motion-lab').screenshot(path=str(OUT.parent/'motion-bos-desktop-en.png'))
   if width==390 and lang=='fa':page.locator('.motion-lab').screenshot(path=str(OUT.parent/'motion-bos-mobile-fa.png'))
   page.locator('[data-motion-control=reset]').click();page.locator('[data-motion-control=play]').click();page.wait_for_function("document.querySelector('.motion-progress progress').value>=2")
   page.locator('[data-motion-control=pause]').click();v=page.locator('.motion-progress progress').get_attribute('value');page.wait_for_timeout(800);assert page.locator('.motion-progress progress').get_attribute('value')==v;assert snapshot_state(page)==before
   # Turning reduced motion on while mounted disables automatic playback and allows step.
   page.emulate_media(reduced_motion='reduce');page.wait_for_function("document.querySelector('[data-motion-control=play]').disabled")
   page.locator('[data-motion-control=reset]').click();page.locator('[data-motion-control=next]').click();assert page.locator('.motion-progress progress').get_attribute('value')=='2'
   # The actual unlocked lesson tab (synthetic fixture only); use existing keys and mastery contract.
   ctx2=browser.new_context(viewport={'width':width,'height':900},reduced_motion='reduce')
   p2=ctx2.new_page();p2.set_default_timeout(12000);p2.on('pageerror',lambda e:errors.append(str(e)))
   p2.add_init_script("""localStorage.setItem('af-academy-public-v1',JSON.stringify({chap:3,sub:2,mode:'learn',progress:{1:{master:true,pre:{score:3},done:{}},2:{master:true,pre:{score:3},done:{}},3:{master:false,pre:{score:3},done:{}}},reviews:{},replays:[],versions:[],theme:'light'}));""")
   p2.goto(url+('/' if lang=='fa' else '/index.en.html'),wait_until='networkidle');go(p2,3);p2.locator('[data-sub="2"]').click();p2.locator('#motionLabTab').click();lab(p2,3,2);seek(p2,16);assert p2.locator('[data-motion-mark=observed]').count()==1
   p2.locator('[data-lesson-panel="0"]').click();assert p2.locator('#motionLabPanel').is_hidden() and p2.locator('.motion-lab').count()==0
   assert not errors,errors
   results[f'{lang}-{width}']={'lesson_previews':kinds,'causal_bos':'PASS','play_pause_reset_reduced_motion':'PASS','actual_lesson_tab':'PASS','storage_preserved':'PASS','overflow':'PASS','errors':errors}
   ctx.close();ctx2.close();print(f'{lang} {width} PASS {len(kinds)} previews',flush=True)
 browser.close()
server.shutdown();OUT.write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
