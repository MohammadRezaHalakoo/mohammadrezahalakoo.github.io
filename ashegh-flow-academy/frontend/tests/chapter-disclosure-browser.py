"""Native scoped chapter disclosure, search, direction and existing assessment gates."""
from pathlib import Path
import functools,http.server,threading,os,json
from playwright.sync_api import sync_playwright
ROOT=Path(os.environ['AF_CANDIDATE_ROOT']).resolve()
OUT=Path(os.environ['AF_DISCLOSURE_QA_OUT']);OUT.mkdir(parents=True,exist_ok=True)
class H(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{server.server_port}'
rows=[];header_rows=[];baseline_rows=[]
def header_metrics(pg):
 return pg.evaluate("""() => {
  const header=document.querySelector('.topbar'),h=header.getBoundingClientRect(),style=getComputedStyle(header);
  const elements=[...header.querySelectorAll('#mobile-nav,.private-entry,#export,.language-switch,#theme')].filter(e=>e.getClientRects().length>0&&getComputedStyle(e).visibility!=='hidden');
  const items=elements.map(e=>{const r=e.getBoundingClientRect();const hit=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);return {id:e.id||e.className,x:r.left,y:r.top,w:r.width,h:r.height,right:r.right,bottom:r.bottom,hit:!!hit&&(hit===e||e.contains(hit))}});
  const overlap=[];for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){const a=items[i],b=items[j];if(Math.min(a.right,b.right)-Math.max(a.x,b.x)>1&&Math.min(a.bottom,b.bottom)-Math.max(a.y,b.y)>1)overlap.push([a.id,b.id])}
  return {width:innerWidth,header:{x:h.left,y:h.top,w:h.width,h:h.height,right:h.right,bottom:h.bottom},gutter:style.paddingInlineStart,mainGutter:getComputedStyle(document.querySelector('main')).paddingInlineStart,items,overlap,scroll:document.documentElement.scrollWidth}
 }""")
def check_header(pg,width,lang,theme):
 pg.evaluate('document.fonts.ready')
 info=header_metrics(pg);expected='12px' if width<=768 else '24px'
 assert info['gutter']==expected and info['mainGutter']==expected,(width,lang,theme,info)
 assert len(info['items'])==(5 if width<=900 else 4),(width,lang,theme,info)
 assert not info['overlap'] and info['scroll']<=width+1,(width,lang,theme,info)
 assert all(t['w']>=43.99 and t['h']>=43.99 and t['hit'] and t['x']>=info['header']['x']-1 and t['right']<=info['header']['right']+1 and t['y']>=info['header']['y']-1 and t['bottom']<=info['header']['bottom']+1 for t in info['items']),(width,lang,theme,info)
 if width<=900:
  menu=pg.locator('#mobile-nav');menu.focus();pg.keyboard.press('Enter');assert menu.get_attribute('aria-expanded')=='true'
  rail=pg.locator('#app-rail');rail.wait_for(state='visible');box=rail.bounding_box();assert box['y']>=info['header']['bottom']-.5 and abs(box['y']-info['header']['bottom'])<=1,(width,lang,theme,info,box)
  assert (abs(box['x'])<=1 if lang=='en' else abs(box['x']+box['width']-width)<=1),(lang,box,width)
  pg.keyboard.press('Escape');assert menu.get_attribute('aria-expanded')=='false' and not rail.is_visible()
  assert pg.evaluate("document.activeElement?.id==='mobile-nav'")
 info.update({'lang':lang,'theme':theme});header_rows.append(info)
 return info

# Compare the exact pre-change stylesheet prefix at the same 320px render,
# retaining real baseline target violations rather than inferring a score.
old_css=(ROOT/'public-edition.css').read_text().split('/* Compact header: explicit touch targets',1)[0]

with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ['AF_CHROMIUM_PATH'],headless=True,args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu'])
 for lang in ['fa','en']:
  bc=b.new_context(viewport={'width':320,'height':900},reduced_motion='reduce');bp=bc.new_page()
  bp.route('**/public-edition.css',lambda route:route.fulfill(status=200,content_type='text/css',body=old_css))
  bp.goto(base+('/' if lang=='fa' else '/index.en.html'),wait_until='networkidle');bp.evaluate('document.fonts.ready')
  old=header_metrics(bp);old['lang']=lang;baseline_rows.append(old)
  assert any(t['w']<43.99 or t['h']<43.99 or not t['hit'] for t in old['items']) or old['overlap'],('expected baseline compact target/overlap defect missing',lang,old)
  bc.close()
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
    check_header(pg,width,lang,theme)
    go('learn');pg.locator('#learning').wait_for(state='visible');pg.locator('#workspace[data-react-mounted=true]').wait_for()
    disclosure=pg.locator('#af-chapter-disclosure');summary=disclosure.locator('summary');search=pg.locator('#search');chapters=pg.locator('#chapters [data-ch]');workspace=pg.locator('#workspace')
    assert not disclosure.evaluate('e=>e.open') and chapters.count()==12 and not search.is_visible()
    assert pg.locator('#af-search-voice .voice-mic').count()==0
    assert summary.bounding_box()['height']>=44
    assert summary.bounding_box()['y']<workspace.bounding_box()['y']
    assert pg.locator('.roadmap').evaluate('e=>getComputedStyle(e).direction')==direction
    assert workspace.evaluate('e=>getComputedStyle(e).direction')==direction
    assert pg.locator('main').evaluate('e=>getComputedStyle(e).paddingInlineStart')==('12px' if width<=768 else '24px')
    assert pg.locator('.topbar').evaluate('e=>getComputedStyle(e).paddingInlineStart')==('12px' if width<=768 else '24px')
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
 for width in [600,601,767,769]:
  for lang in ['fa','en']:
   for theme in ['light','dark']:
    c=b.new_context(viewport={'width':width,'height':900},reduced_motion='reduce');pg=c.new_page()
    pg.goto(base+('/' if lang=='fa' else '/index.en.html'),wait_until='domcontentloaded')
    if theme=='dark':pg.locator('#theme').click()
    check_header(pg,width,lang,theme);c.close()
 b.close()
(OUT/'compact-header-receipt.json').write_text(json.dumps({'scope':'Actual baseline/candidate compact header hitboxes, gutter edges, drawer overlap, Escape/focus and locale','baseline':baseline_rows,'rows':header_rows},indent=2));assert len(header_rows)==36 and len(baseline_rows)==2
print('PASS compact header 36 variants, baseline 2 cases',flush=True)
server.shutdown();(OUT/'chapter-disclosure-receipt.json').write_text(json.dumps({'scope':'Local native disclosure, search, direction and assessment gates','rows':rows},indent=2));assert len(rows)==20
