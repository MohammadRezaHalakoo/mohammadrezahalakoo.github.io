from playwright.sync_api import sync_playwright
from pathlib import Path
import http.server, threading, functools, json, urllib.parse, os
root=Path(os.environ['AF_CANDIDATE_ROOT']).resolve();base=root;out=Path(os.environ['AF_SEARCH_QA_OUT']);out.mkdir(parents=True,exist_ok=True)
class Handler(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Handler,directory=str(base)))
threading.Thread(target=server.serve_forever,daemon=True).start(); origin='http://127.0.0.1:'+str(server.server_port);url=origin+'/'

with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ['AF_CHROMIUM_PATH'],args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu']+(['--single-process'] if os.environ.get('AF_SINGLE_PROCESS')=='1' else []))
 page=b.new_page(viewport={'width':390,'height':900},reduced_motion='reduce')
 errors=[]; outside=[]; requestlog=[]
 page.on('pageerror',lambda e: errors.append(str(e)))
 page.on('request',lambda r:requestlog.append(r.url))
 def route(r):
  if r.request.url.startswith(origin) or r.request.url.startswith(('data:','blob:')):r.continue_()
  else:outside.append(r.request.url);r.abort()
 page.route('**/*',route)
 def get(q='',lang='fa',theme='light'):
  page.goto(url+'search/?'+urllib.parse.urlencode(dict(q=q,lang=lang,theme=theme)))
  page.wait_for_function("document.querySelector('#af-search-root').dataset.hydrated==='true' && !document.querySelector('.af-results-status').textContent.includes('آماده‌سازی') && !document.querySelector('.af-results-status').textContent.includes('Preparing')")
 def root(lang='fa'):
  page.goto(url+('index.en.html' if lang=='en' else ''));page.locator('#af-search-submit').wait_for(state='attached')
 def learn():
  page.locator('#app-rail [data-mode="learn"]').evaluate('e=>e.click()');page.locator('#workspace[data-react-mounted=true]').wait_for()
 def matched():page.locator('.af-results-list li').first.wait_for()
 root();learn();page.locator('#af-chapter-disclosure summary').click();q=page.locator('#search');q.fill('VWAP');page.locator('#chapters [data-ch]').first.wait_for()
 expected=page.locator('#chapters [data-ch]').evaluate_all("es=>es.map(e=>e.dataset.ch)");print('base match',expected)
 assert expected==['6'];assert page.locator('#af-search-submit').is_visible();q.press('Enter');page.wait_for_url('**/search/?*');matched();assert page.locator('.af-results-list a').evaluate_all("es=>es.map(e=>e.dataset.chapterId)")==expected
 page.locator('.af-results-list a').first.click();page.locator('#workspace[data-react-mounted=true]').wait_for();page.wait_for_function("document.activeElement?.id==='workspace'");assert page.locator('.chapter-heading h2').inner_text()==page.evaluate('window.CURRICULUM[5].title');assert page.locator('.subnav [data-sub]').evaluate_all('es=>es.every(e=>e.disabled)');assert page.locator('#preForm').count()==0 and page.locator('#lessonQuiz').count()==0
 page.go_back();matched();page.go_back();page.wait_for_function("document.querySelector('#search').value==='VWAP' && document.querySelectorAll('#chapters [data-ch]').length===1 && document.querySelector('#af-chapter-disclosure').open")
 q.fill('');assert page.locator('#chapters [data-ch]').count()==12;page.reload();page.locator('#af-search-submit').wait_for(state='attached');assert q.input_value()==''
 learn();page.locator('#af-chapter-disclosure summary').click();q.fill('BOS');page.locator('#af-search-submit').click();matched();assert 'q=BOS' in page.url
 print('PASS root Enter parity and gated chapter6 overview/focus, back/clear, explicit button')
 report=[]
 for w in [320,390,768,1280]:
  page.set_viewport_size({'width':w,'height':900})
  for lang in ['fa','en']:
   for theme in ['light','dark']:
    get('VWAP',lang,theme);matched()
    page.add_script_tag(path=os.environ['AF_AXE_PATH'])
    geo=page.evaluate("""async()=>({lang:document.documentElement.lang,dir:document.documentElement.dir,theme:document.documentElement.dataset.theme,padding:parseFloat(getComputedStyle(document.querySelector('main')).paddingLeft),overflow:document.documentElement.scrollWidth>innerWidth,font:await document.fonts.ready.then(()=>document.fonts.check('16px AcademyVazirmatn')),bounds:[...document.querySelectorAll('main button,main input,main a')].map(e=>{e.scrollIntoView({block:'center'});let r=e.getBoundingClientRect();return [r.height,r.width,e.contains(document.elementFromPoint(r.x+r.width/2,r.y+r.height/2))]}),axe:(await axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>[v.id,v.nodes.map(n=>n.target)])})""")
    assert geo['lang']==lang and geo['dir']==('rtl' if lang=='fa' else 'ltr') and geo['theme']==theme,geo
    assert geo['padding']==(12 if w<=768 else 24) and not geo['overflow'],geo
    assert all(x[0]>=44 and x[1]>=44 and x[2] for x in geo['bounds']),geo
    assert not geo['axe'],geo
    assert page.locator('.af-results-list a').evaluate_all("es=>es.map(e=>e.dataset.chapterId)")==['6']
    if w in [390,1280]:page.evaluate("window.scrollTo(0,0)");page.screenshot(path=str(out/f'qa-trade-search-{w}-{lang}-{theme}.png'))
    report.append([w,lang,theme,geo]);print('PASS',w,lang,theme)
 get('','fa','light');assert 'عبارتی' in page.locator('.af-results-status').inner_text()
 page.locator('#af-results-query').fill('zz_no_result_98');page.locator('#af-results-query').press('Enter');assert 'فصلی مطابق' in page.locator('.af-results-status').inner_text()
 page.locator('#af-results-query').fill('<img src=x onerror=alert(1)>');page.locator('#af-results-query').press('Enter');assert page.locator('img[src=x]').count()==0
 # Verify 12 exact overview links, current bilingual data, locked gate and unchanged quiz.
 for lang in ['fa','en']:
  root(lang)
  titles=page.evaluate('window.CURRICULUM.map(c=>c.title)')
  assert page.evaluate("()=>[window.CURRICULUM.length,window.CURRICULUM.reduce((n,c)=>n+c.sub.length,0),window.CURRICULUM.reduce((n,c)=>n+c.sub.length+c.pre.length+c.exam.length,0)]")==[12,36,108]
  for i,title in enumerate(titles,1):
   get(title,lang,'dark');matched();target=page.locator('.af-results-list a[data-chapter-id="'+str(i)+'"]');assert target.count()==1;target.click();page.locator('#workspace[data-react-mounted=true]').wait_for();assert page.locator('.chapter-heading h2').inner_text()==title;assert page.evaluate("document.body.dataset.theme==='dark'");assert page.evaluate("document.documentElement.lang")==lang
   if i>1:assert page.locator('.subnav [data-sub]').evaluate_all('es=>es.every(e=>e.disabled)')
   else:page.locator('#workspace button[data-stage=pre]').filter(visible=True).last.click();page.locator('#preForm').wait_for();assert page.locator('#preForm fieldset').count()==3
 # Existing root voice opens only with disclosure and closes on Escape.
 root('fa');learn();page.locator('#af-chapter-disclosure summary').click();page.locator('#af-search-voice .voice-mic').click();page.locator('#af-chapter-voice-panel').wait_for();page.keyboard.press('Escape');page.locator('#af-chapter-voice-panel').wait_for(state='hidden')
 assert not errors and not outside,(errors,outside);assert not any('/voice/tinyasr/' in u for u in requestlog),requestlog
 (out/'qa-trade-search-native.json').write_text(json.dumps(report,ensure_ascii=False,indent=2));print('PASS 16 native layouts, 24 actual chapter overview destinations, 12/36/108 intact and gates, back/clear, empty/no-match/literal query, voice Escape and zero external/model/errors')
 b.close()
server.shutdown()
