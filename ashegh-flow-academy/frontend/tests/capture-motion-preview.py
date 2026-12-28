"""Optional actual viewport screenshots for review; does not change application DOM or user state."""
from pathlib import Path
import os,http.server,threading,functools
from playwright.sync_api import sync_playwright
ROOT=Path(os.environ.get('AF_CANDIDATE_ROOT','..')).resolve()
OUT=Path(os.environ.get('AF_MOTION_SCREENSHOT_OUT','.')).resolve()
class HTTP(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(HTTP,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}'
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('AF_CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 for width,lang in [(390,'fa'),(1280,'en')]:
  page=browser.new_page(viewport={'width':width,'height':900})
  page.goto(url+('/' if lang=='fa' else '/index.en.html'),wait_until='networkidle')
  page.locator('[data-open-ch="3"]').click();page.locator('#motionPreviewOpen').click();page.locator('.motion-lab').wait_for();page.locator('#motionPreviewLesson').select_option('2')
  page.locator('.motion-lab[data-motion-chapter="3"][data-motion-sub="2"]').wait_for();page.locator('.motion-slider input').fill('16');page.wait_for_function("document.querySelector('[data-event-observed]')!==null")
  # Ordinary page scroll positions; leave CSS/header DOM unmodified.
  page.evaluate("""()=>{const r=document.querySelector('.motion-lab').getBoundingClientRect();const h=document.querySelector('.topbar')?.getBoundingClientRect().height||0;window.scrollTo(0,scrollY+r.top-h-8)}""")
  page.screenshot(path=str(OUT/f'motion-preview-actual-{lang}-{width}.png'));page.close()
 browser.close()
server.shutdown()
