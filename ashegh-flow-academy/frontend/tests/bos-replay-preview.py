"""Private before/after candidate gate for historical closed-bar replay and mirrored mobile nav."""
from pathlib import Path
import http.server,threading,functools,os,json,re
from playwright.sync_api import sync_playwright
root=Path(os.environ.get('AF_CANDIDATE_ROOT','..')).resolve();out=Path(os.environ.get('AF_BOS_QA_OUT','.')).resolve();out.mkdir(parents=True,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(root)));threading.Thread(target=s.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{s.server_port}'
counts=[4,8,10,11,12,14,15,16];marks=['','','candidate','candidate','known','known','known','known'];rows=json.loads((root/'frontend/tests/motion-data-receipt.json').read_text());assert rows['events']['structure']['level']==4712.76
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('AF_CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [int(x) for x in os.environ.get('AF_BOS_QA_WIDTHS','320,360,390,768,1280').split(',')]:
  for lang in os.environ.get('AF_BOS_QA_LANGS','fa,en').split(','):
   ctx=b.new_context(viewport={'width':w,'height':900},reduced_motion='reduce' if w!=1280 else 'no-preference');pg=ctx.new_page();pg.set_default_timeout(30000);errors=[];outside=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.on('request',lambda r:outside.append(r.url) if not r.url.startswith((base,'data:','blob:')) else None);pg.goto(base+('/' if lang=='fa' else '/index.en.html'),wait_until='networkidle');assert pg.locator('html').get_attribute('lang')==lang
   nav=pg.locator('.af-mobile-nav');assert nav.count()==1
   if w<=900:
    assert nav.is_visible();assert nav.locator('button.af-mobile-tab').count()==4;assert nav.locator('button.af-mobile-tab svg').count()==4;assert nav.locator('#af-guide-host').count()==1;assert nav.locator('button[aria-current=page]').count()==1;assert nav.locator('button.af-mobile-tab').evaluate_all('es=>es.every(e=>e.getBoundingClientRect().width>=44 && e.getBoundingClientRect().height>=44)');assert pg.locator('#app-rail nav button').count()==10
    y=nav.bounding_box()['y'];launcher=pg.locator('.af-guide-launcher');assert launcher.bounding_box()['y']>=y-1 and launcher.bounding_box()['y']+launcher.bounding_box()['height']<=900+1
    nav.locator('button').nth(2).click();pg.locator('#deck-view').wait_for();assert nav.locator('button').nth(2).get_attribute('aria-current')=='page';nav.locator('button').first.click();pg.locator('#dashboard-title').wait_for();assert nav.locator('button').first.get_attribute('aria-current')=='page';assert nav.locator('button[aria-current=page]').count()==1;assert pg.locator('.af-guide-launcher').evaluate('e=>getComputedStyle(e).backgroundColor')!=nav.locator('button[aria-current=page]').evaluate('e=>getComputedStyle(e).backgroundColor');pg.locator('#mobile-nav').click();assert pg.locator('#app-rail').is_visible();assert not nav.is_visible();pg.keyboard.press('Escape');assert nav.is_visible()
   else:assert not nav.is_visible()
   pg.locator('[data-open-ch="3"]').click();pg.locator('#motionPreviewOpen').click();pg.locator('#motionPreviewLesson').select_option('2');bos=pg.locator('[data-bos-stage="3:2"]');bos.wait_for();legacy=pg.locator('.bos-original');assert legacy.get_attribute('open') is None;assert pg.locator('.motion-lab').count()==1 and not pg.locator('.motion-lab').is_visible();state=pg.evaluate("localStorage.getItem('af-academy-public-v1')")
   for index,count in enumerate(counts):
    if index:bos.locator('[data-bos-control=next]').click()
    assert bos.locator('output').inner_text()==f'{index+1} / 8';assert bos.locator('[data-bos-candle]').count()==count;assert bos.locator('svg').get_attribute('data-known')==str(index>=4).lower();assert bos.locator('svg').get_attribute('data-observed')==str(index==7).lower();assert bos.locator('svg').get_attribute('data-static')=='true';assert bos.locator('[data-bos-mark=candidate]').count()==int(index in [2,3]);assert bos.locator('[data-bos-mark=known]').count()==int(index>=4);assert bos.locator('[data-bos-mark=crossing]').count()==int(index==7)
    if lang=='en':assert not re.search(r'[\u0600-\u06ff]',bos.inner_text())
    assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert bos.locator('.bos-source').get_attribute('open') is None;
    if index==7:
     assert bos.locator('[data-bos-candle="15"]').get_attribute('data-close')=='4714.58';assert bos.locator('[data-bos-candle="15"]').get_attribute('data-time')=='2026-04-01T00:25:00Z';assert '4,714.58' in bos.locator('figcaption').inner_text();assert '4,712.76' in bos.locator('figcaption').inner_text()
    if w in [390,1280] and index in [2,4,7]:
     bos.evaluate("e=>{const h=document.querySelector('.topbar')?.getBoundingClientRect().height||0;window.scrollTo(0,scrollY+e.getBoundingClientRect().top-h-8)}");pg.screenshot(path=str(out/f'bos-stage-{lang}-{w}-step{index+1}.png'))
   bos.locator('.bos-source summary').click();assert '6bfe6e2d128220386f6c4b118a843af410dcdfa1e6b30aa8c58146c87a52b1b4' in bos.locator('.bos-source').inner_text();assert bos.locator('.bos-source a').get_attribute('href').endswith('d14fc64dc3b0452732e60662d94b500a6bb3d534');bos.locator('.bos-source summary').click();bos.locator('[data-bos-control=prev]').click();assert bos.locator('[data-bos-mark=crossing]').count()==0;bos.locator('[data-bos-control=reset]').click();assert bos.locator('output').inner_text()=='1 / 8'
   if w==1280:
    bos.locator('[data-bos-control=play]').click();pg.wait_for_function("document.querySelector('.bos-replay output').textContent==='2 / 8'");bos.locator('[data-bos-control=play]').click();before=bos.locator('output').inner_text();pg.wait_for_timeout(2400);assert bos.locator('output').inner_text()==before;bos.locator('[data-bos-control=next]').click();assert bos.locator('svg').get_attribute('data-static')=='true' and bos.locator('[data-bos-mark=candidate]').count()==1
   else:assert bos.locator('[data-bos-control=play]').is_disabled();assert bos.locator('svg').evaluate('e=>getComputedStyle(e.querySelector(".bos-enter")).animationName')=='none'
   legacy.locator(':scope > summary').click();assert pg.locator('.motion-lab').is_visible();pg.locator('.motion-slider input').fill('16');pg.wait_for_function("document.querySelector('[data-event-observed]')!==null");assert pg.locator('[data-candle-index]').count()==16;assert '4,714.58' in pg.locator('[data-event-observed]').inner_text();legacy.locator(':scope > summary').click();assert pg.evaluate("localStorage.getItem('af-academy-public-v1')")==state
   axe=Path(os.environ['AF_AXE_PATH']);pg.add_script_tag(path=str(axe));v=pg.evaluate("async()=> (await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])");assert not v,(w,lang,v);assert not errors,errors;assert not outside,outside;ctx.close();print(f'PASS {w} {lang}: 8 causal snapshots, actual UTC & source, no early event, complete pause/manual frame, original detail preserved, mobile quick nav/active/touch/guide offset, axe and no network',flush=True)
 b.close()
s.shutdown()
