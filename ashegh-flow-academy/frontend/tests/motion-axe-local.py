from pathlib import Path
import http.server,threading,functools,json,os
from playwright.sync_api import sync_playwright
ROOT=Path(os.environ['AF_CANDIDATE_ROOT']).resolve();AXE=Path(os.environ['AF_AXE_PATH']).resolve()
class HTTP(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(HTTP,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}';out={}
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('AF_CHROMIUM_PATH','/tmp/chromium'),headless=True,args=['--no-sandbox'])
 for width in [390,1280]:
  for lang in ['fa','en']:
   page=browser.new_page(viewport={'width':width,'height':900})
   page.goto(base+('/' if lang=='fa' else '/index.en.html'),wait_until='networkidle');page.add_script_tag(path=str(AXE))
   a=[]
   for c,i in [(1,0),(3,2),(4,1),(5,1),(6,1),(7,1),(8,0),(9,0),(11,0)]:
    if not page.locator('#dashboard-title').is_visible():
     if page.locator('#mobile-nav').is_visible():page.locator('#mobile-nav').click()
     page.locator('nav button[data-view=dashboard]').click()
    page.locator(f'[data-open-ch="{c}"]').click();page.locator('#motionPreviewOpen').click();page.locator('.motion-lab').wait_for()
    page.locator('#motionPreviewLesson').select_option(str(i));page.locator(f'.motion-lab[data-motion-chapter="{c}"][data-motion-sub="{i}"]').wait_for()
    s=page.locator('.motion-slider input');s.fill('3' if c==11 else '16')
    result=page.evaluate("""async()=>{const r=await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}});return r.violations.map(v=>({id:v.id,impact:v.impact,targets:v.nodes.slice(0,6).map(n=>n.target)}))}""")
    a.append({'lesson':f'{c}:{i}','violations':result})
   out[f'{lang}-{width}']=a;page.close();print(f'{lang} {width}',json.dumps(a),flush=True)
 browser.close()
server.shutdown()
Path('tests/motion-axe-evidence.json').write_text(json.dumps(out,indent=2)+'\n')
