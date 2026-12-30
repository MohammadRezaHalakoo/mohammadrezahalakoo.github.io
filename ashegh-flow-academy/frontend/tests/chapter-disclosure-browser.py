"""Native scoped chapter disclosure, search, direction and existing assessment gates."""
from pathlib import Path
import functools,http.server,threading,os,json
from playwright.sync_api import sync_playwright
ROOT=Path(os.environ['AF_CANDIDATE_ROOT']).resolve()
OUT=Path(os.environ['AF_DISCLOSURE_QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{server.server_port}'
rows=[]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ['AF_CHROMIUM_PATH'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for width in [320,360,390,768,1280]:
  for lang in ['fa','en']:
   for theme in ['light','dark']:
    c=b.new_context(viewport={'width':width,'height':900},reduced_motion='reduce');pg=c.new_page();pg.set_default_timeout(12000);errors=[];outside=[];pg.on('pageerror',lambda e:errors.append(str(e)));pg.on('request',lambda r:outside.append(r.url) if not r.url.startswith(base) and not r.url.startswith('data:') else None)
    pg.goto(base+('/' if lang=='fa' else '/index.en.html'),wait_until='domcontentloaded')
    if theme=='dark':pg.locator('#theme').click()
    direction='rtl' if lang=='fa' else 'ltr';assert pg.locator('html').get_attribute('dir')==direction
    assert pg.evaluate("()=>[window.CURRICULUM.length,window.CURRICULUM.reduce((n,c)=>n+c.sub.length,0),window.CURRICULUM.reduce((n,c)=>n+c.sub.length+c.pre.length+c.exam.length,0)]")==[12,36,108]
    def go(view):
     if width<=900:pg.locator(f'[data-af-quick="{view}"]').click()
     elif view=='learn':pg.locator('#app-rail nav button[data-mode="learn"]').click()
     else:pg.locator(f'#app-rail nav button[data-view="{view}"]').click()
    go('learn');pg.locator('#learning').wait_for(state='visible');pg.locator('#workspace[data-react-mounted=true]').wait_for()
    disclosure=pg.locator('#af-chapter-disclosure');summary=disclosure.locator('summary');search=pg.locator('#search');chapters=pg.locator('#chapters [data-ch]');workspace=pg.locator('#workspace')
    assert not disclosure.evaluate('e=>e.open') and chapters.count()==12 and not search.is_visible()
    assert pg.locator('#af-search-voice .voice-mic').count()==0
    assert summary.bounding_box()['height']>=44
    assert summary.bounding_box()['y']<workspace.bounding_box()['y']
    assert pg.locator('.roadmap').evaluate('e=>getComputedStyle(e).direction')==direction
    assert workspace.evaluate('e=>getComputedStyle(e).direction')==direction
    assert pg.locator('main').evaluate('e=>getComputedStyle(e).paddingInlineStart')==('12px' if width<768 else '24px')
    assert pg.locator('.topbar').evaluate('e=>getComputedStyle(e).paddingInlineStart')==('12px' if width<768 else '24px')
    if width<=900:
     nav=pg.locator('.af-mobile-nav');assert nav.is_visible()
     assert nav.locator('.af-mobile-tab').evaluate_all("es=>es.every(e=>e.getBoundingClientRect().width>=44&&e.getBoundingClientRect().height>=44&&e.querySelector('svg').getBoundingClientRect().width>=20&&e.querySelector('svg').getBoundingClientRect().width<=24)")
    compact=round(disclosure.bounding_box()['height'],2);assert compact<80
    if width in (390,1280):
     pg.add_script_tag(path=os.environ['AF_AXE_PATH']);issues=pg.evaluate("async()=> (await axe.run(document.querySelector('.roadmap'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])");assert not issues,(width,lang,theme,issues)
     disclosure.screenshot(path=str(OUT/f'closed-{width}-{lang}-{theme}.png'))
    summary.focus();pg.keyboard.press('Enter');assert disclosure.evaluate('e=>e.open');search.wait_for(state='visible');search_y=search.bounding_box()['y'];assert search_y<900,(width,lang,search_y)
    assert chapters.count()==12;search.fill('BOS');filtered=chapters.count();assert 0<filtered<12;search.fill('no-matching-chapter-999');assert chapters.count()==0;search.fill('');assert chapters.count()==12
    if width in (390,1280):
     issues=pg.evaluate("async()=> (await axe.run(document.querySelector('.roadmap'),{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])");assert not issues,(width,lang,theme,issues)
     disclosure.screenshot(path=str(OUT/f'open-{width}-{lang}-{theme}.png'))
    pg.locator('#chapters [data-ch="6"]').click();pg.wait_for_function("!document.querySelector('#af-chapter-disclosure').open");pg.wait_for_function("document.activeElement?.id==='workspace'")
    assert pg.locator('.chapter-heading h2').inner_text()==pg.evaluate('window.CURRICULUM[5].title')
    assert pg.locator('.subnav [data-sub]').evaluate_all('es=>es.every(e=>e.disabled)')
    assert pg.locator('#preForm').count()==0 and pg.locator('#lessonQuiz').count()==0
    summary.press('Enter');search.wait_for();pg.locator('#chapters [data-ch="1"]').click();pg.wait_for_function("!document.querySelector('#af-chapter-disclosure').open");pg.wait_for_function("document.activeElement?.id==='workspace'");assert pg.locator('.chapter-heading h2').inner_text()==pg.evaluate('window.CURRICULUM[0].title')
    pre=pg.locator('#workspace button[data-stage=pre]').filter(visible=True).last;pre.click();pg.locator('#preForm').wait_for();assert pg.locator('#preForm fieldset').count()==3
    summary.press('Enter');assert disclosure.evaluate('e=>e.open');go('dashboard');go('learn');assert not disclosure.evaluate('e=>e.open')
    assert pg.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors;assert not outside,outside
    rows.append({'w':width,'lang':lang,'theme':theme,'closedHeight':compact,'searchTop':search_y,'searchFiltered':filtered,'lockedGate':True,'preQuestions':3,'focus':True})
    print('PASS',width,lang,theme,'collapsed',compact,'search top',search_y,'filter',filtered,'locked/pre gate preserved',flush=True);c.close()
 b.close()
server.shutdown();(OUT/'chapter-disclosure-receipt.json').write_text(json.dumps({'scope':'Local native disclosure, search, direction and assessment gates','rows':rows},indent=2));assert len(rows)==20
