from pathlib import Path
import http.server, threading, functools, os
from playwright.sync_api import sync_playwright
ROOT=Path(os.environ.get("AF_CANDIDATE_ROOT","..")).resolve()
class HTTP(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(HTTP,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}'
try:
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path=os.environ.get('AF_CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
  for width in [int(x) for x in os.environ.get('AF_GUIDE_QA_WIDTHS','320,360,390,768,1280').split(',')]:
   for lang in os.environ.get('AF_GUIDE_QA_LANGS','fa,en').split(','):
    ctx=browser.new_context(viewport={'width':width,'height':844});page=ctx.new_page();page.set_default_timeout(20000)
    out=[];errors=[];chunks=[];page.on('pageerror',lambda e: errors.append(str(e)));page.on('request',lambda r:(out.append(r.url) if not r.url.startswith((base,'data:','blob:')) else chunks.append(r.url)))
    url=base+('/' if lang=='fa' else '/index.en.html')
    block=lambda route:route.abort()
    page.route('**/*.js*',block);page.route('**/*.woff2',block);page.goto(url,wait_until='domcontentloaded')
    nav=page.locator('.af-mobile-nav');assert nav.count()==1 and nav.is_visible()==(width<=900)
    assert nav.locator('button.af-mobile-tab').count()==4 and nav.locator('#af-guide-host').count()==1
    assert nav.get_attribute('data-bound') is None
    cold=nav.bounding_box()
    if width<=900: assert nav.locator('button[aria-current=page]').count()==1 and nav.locator('button').evaluate_all('es=>es.every(e=>e.getBoundingClientRect().width>=44 && e.getBoundingClientRect().height>=44)')
    page.unroute('**/*.js*',block);page.unroute('**/*.woff2',block);page.reload(wait_until='networkidle');page.locator('.af-mobile-nav[data-bound=true]').wait_for(state='attached');page.evaluate('document.fonts.ready')
    live=nav.bounding_box()
    assert nav.count()==1 and nav.is_visible()==(width<=900)
    if width<=900: assert abs(cold['height']-live['height'])<=1 and abs(cold['width']-live['width'])<=1,(width,lang,cold,live)
    page.route('**/*.js*',block);page.reload(wait_until='domcontentloaded');returning=nav.bounding_box()
    if width<=900: assert abs(cold['height']-returning['height'])<=1,(width,lang,cold,returning)
    assert nav.get_attribute('data-bound') is None and nav.locator('button.af-mobile-tab').count()==4
    page.unroute('**/*.js*',block);page.reload(wait_until='networkidle');page.locator('.af-mobile-nav[data-bound=true]').wait_for(state='attached');assert page.locator('html').get_attribute('lang')==lang
    launcher=page.locator('.af-guide-launcher');launcher.wait_for();assert not any('mountGuide' in x for x in chunks)
    print(f'PASS first paint nav {width} {lang}: static four route controls and guide, no duplicate; cold/returning/hydrated geometry',flush=True)
    launcher.click();panel=page.locator('[data-site-guide] [role=dialog]');panel.wait_for()
    assert any('mountGuide' in x for x in chunks);assert panel.locator('#guide-query').evaluate('e=>e===document.activeElement')
    assert panel.get_by_role('button',name='🎙 صوت غیرفعال' if lang=='fa' else '🎙 Voice unavailable').is_disabled()
    b=panel.bounding_box();assert b['x']>=-1 and b['x']+b['width']<=width+1 and b['y']>=-1 and b['y']+b['height']<=844+1,(width,lang,b)
    send='ارسال' if lang=='fa' else 'Send';query=panel.locator('#guide-query')
    query.fill('BOS');panel.get_by_role('button',name=send,exact=True).click()
    links=panel.locator('a[href="#learning"]');assert links.count()==1 and 'BOS' in links.first.inner_text()
    query.fill('بیشتر' if lang=='fa' else 'details');panel.get_by_role('button',name=send,exact=True).click();assert links.count()==2
    query.fill('سیگنال BOS' if lang=='fa' else 'BOS live signal');panel.get_by_role('button',name=send,exact=True).click();assert links.count()==2
    assert ('فقط برای آموزش' if lang=='fa' else 'educational only') in panel.inner_text()
    query.fill('weather');panel.get_by_role('button',name=send,exact=True).click();assert links.count()==2
    panel.get_by_role('button',name='پاک‌کردن گفتگو' if lang=='fa' else 'Clear chat').click();assert links.count()==0
    page.keyboard.press('Escape');panel.wait_for(state='hidden');op=page.locator('[data-site-guide] > button');assert op.evaluate('e=>e===document.activeElement')
    op.click();panel.wait_for();query.fill('BOS');panel.get_by_role('button',name=send,exact=True).click()
    page.locator('#theme').click();assert panel.is_visible()
    links.first.click();panel.wait_for(state='hidden');page.locator('#learning').wait_for()
    assert page.evaluate("JSON.parse(localStorage.getItem('af-academy-public-v1')).chap")==3
    assert page.evaluate("document.documentElement.scrollWidth<=innerWidth+1")
    assert not out,out;assert not errors,errors;ctx.close();print(f'PASS site guide {width} {lang}: lazy, exact educational source, followup, trade abstention, unknown, focus, theme, locked navigation, no external requests',flush=True)
  browser.close()
finally:server.shutdown()
