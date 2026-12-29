from pathlib import Path
import functools,http.server,threading,json,os
from playwright.sync_api import sync_playwright
ROOT=Path(os.environ['AF_CANDIDATE_ROOT']);OUT=Path(os.environ['AF_CAUSAL_QA_OUT'])
class H(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(ROOT)));threading.Thread(target=s.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{s.server_port}'
report=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ['AF_CHROMIUM_PATH'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 ctx=b.new_context(viewport={'width':390,'height':900},reduced_motion='no-preference');pg=ctx.new_page();pg.set_default_timeout(120000)
 for l in ['fa','en']:
  pg.goto(base+('/' if l=='fa' else '/index.en.html'),wait_until='domcontentloaded',timeout=120000);pg.locator('#dashboard-title').wait_for();pg.add_script_tag(path=os.environ['AF_AXE_PATH'])
  for key in ['4:1','5:1','6:1']:
   c,i=map(int,key.split(':'))
   pg.evaluate("()=>document.querySelector('#app-rail nav button[data-view=dashboard]').click()")
   pg.locator(f'[data-open-ch="{c}"]').click();pg.locator('#motionPreviewOpen').click();pg.locator('#motionPreviewLesson').select_option(str(i));lab=pg.locator(f'[data-causal-stage="{key}"]');lab.wait_for()
   lab.evaluate("e=>window.scrollTo(0,scrollY+e.getBoundingClientRect().top-(document.querySelector('.topbar')?.getBoundingClientRect().height||108)-8)")
   play=lab.locator('[data-causal-control=play]');play.press('Enter')
   pg.wait_for_function("e=>e.querySelector('output').textContent==='2 / 8'",arg=lab.element_handle(),timeout=10000)
   assert lab.locator('svg').get_attribute('data-playing')=='true';play.press('Enter');held=lab.locator('output').inner_text();pg.wait_for_timeout(2050);assert lab.locator('output').inner_text()==held and lab.locator('svg').get_attribute('data-playing')=='false'
   issues=pg.evaluate("async e=>(await axe.run(e,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])",lab.element_handle());assert not issues,(l,key,issues)
   report.append({'id':key,'lang':l,'width':390,'keyboardPlayPause':True,'pauseHeld':held,'axeViolations':issues});(OUT/'timed_receipt.json').write_text(json.dumps(report,indent=2));print('TIMED AXE PASS',l,key,flush=True)
   pg.locator('#motionPreviewOpen').click()
 b.close()
s.shutdown();assert len(report)==6
print('ALL 6 native timed play/pause keyboard + scoped axe PASS',flush=True)
