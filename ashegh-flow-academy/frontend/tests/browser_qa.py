from pathlib import Path
import http.server, threading, functools, json, statistics, time
from playwright.sync_api import sync_playwright, expect
import os,tempfile
base_root=Path(os.environ["AF_BASELINE_ROOT"]).resolve()
candidate_root=Path(os.environ.get("AF_CANDIDATE_ROOT","..")).resolve()
AXE=Path(os.environ.get("AF_AXE_PATH","/nonexistent"))
test_root=tempfile.TemporaryDirectory(prefix="af-browser-qa-")
ROOT=Path(test_root.name)
(ROOT/"baseline").symlink_to(base_root,target_is_directory=True)
(ROOT/"candidate").symlink_to(candidate_root,target_is_directory=True)
class HTTP(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(HTTP,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}'
urls={'baseline':base+'/baseline/','candidate':base+'/candidate/'}
results={}
def go(page,view):
 if page.locator('#mobile-nav').is_visible(): page.locator('#mobile-nav').click()
 page.locator('nav button[data-view="'+view+'"]').click()
def collect(page):
 return page.evaluate("""() => ({resources: performance.getEntriesByType('resource').map(e=>({path:e.name.split('/').pop(),bytes:e.decodedBodySize})),navigationBytes:performance.getEntriesByType('navigation')[0]?.decodedBodySize||0,lcp:window.__lcp||null,cls:window.__cls||0})""")
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('AF_CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 for variant,url in urls.items():
  result=results[variant]={'widths':{},'errors':[]}
  for width in [320,360,390,768,1280]:
   ctx=browser.new_context(viewport={'width':width,'height':900})
   page=ctx.new_page();page.on('pageerror',lambda e:result['errors'].append(str(e)))
   page.add_init_script("""window.__lcp=null; window.__cls=0; try{new PerformanceObserver(l=>{for(const e of l.getEntries())window.__lcp=e.startTime}).observe({type:'largest-contentful-paint',buffered:true});new PerformanceObserver(l=>{for(const e of l.getEntries())if(!e.hadRecentInput)window.__cls+=e.value}).observe({type:'layout-shift',buffered:true});}catch{}""")
   page.goto(url,wait_until='networkidle');page.wait_for_timeout(300)
   assert page.locator('#dashboard-title').is_visible(),variant
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(variant,width,'overflow dashboard')
   r=result['widths'][str(width)]={'initial':collect(page)}
   assert not any('mountRisk-' in e['path'] or 'mountPrompt-' in e['path'] or 'mountTwoSided-' in e['path'] or 'workspaceBridge-' in e['path'] or 'labs-' in e['path'] for e in r['initial']['resources']), 'eager loaded lab'
   if variant=='candidate':page.locator('#course-library[data-react-prerendered=true]').wait_for(); assert not any('jsx-runtime-' in e['path'] for e in r['initial']['resources'])
   assert page.locator('#course-library .course-tile').count()==12
   go(page,'gallery')
   if variant=='candidate':page.locator('#gallery-content[data-react-mounted=true]').wait_for()
   assert page.locator('#gallery-content .gallery-card').count()==12
   page.locator('#historical-archive img').wait_for(); assert page.locator('#historical-archive img').get_attribute('src')
   go(page,'deck')
   if variant=='candidate':page.locator('#deck-content[data-react-mounted=true]').wait_for()
   assert page.locator('#deck-content [data-deck-index]').count()==3
   assert page.locator('#deckPass').is_disabled()
   page.locator('#deckFlip').click();assert page.locator('#deckAnswer').is_visible();assert page.locator('#deckPass').is_enabled()
   page.locator('#deckPass').click()
   assert page.evaluate("Object.keys(JSON.parse(localStorage.getItem('af-academy-public-v1')).reviews).length")==1
   assert page.locator('#deckPass').is_disabled()
   page.locator('[data-study-deck=browse]').click();assert page.locator('.deck-browse article').count()==3
   page.locator('[data-study-deck=explain]').click();page.locator('#deckExplain').fill('شرح آزمایشی فاینمن موقت')
   page.locator('[data-study-deck=review]').click();page.locator('[data-study-deck=explain]').click();assert page.locator('#deckExplain').input_value()=='شرح آزمایشی فاینمن موقت'
   assert 'شرح آزمایشی فاینمن موقت' not in page.evaluate("localStorage.getItem('af-academy-public-v1')")
   page.locator('#deckStudySearch').fill('xyz no match');page.locator('#deckStudySearch').press('Enter');assert page.locator('#deck-content .empty-state').is_visible()
   page.locator('#deckClearSearch').click();assert page.locator('#deck-content [data-deck-index]').count()==3
   page.locator('[data-study-deck=review]').click()
   page.locator('#main').evaluate('(x)=>x.focus()');page.keyboard.press('Space');assert page.locator('#deckAnswer').is_visible()
   page.locator('[data-deck-mode=due]').click();assert page.locator('#deck-content .empty-state').is_visible()
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(variant,width,'overflow deck')
   go(page,'risk');page.locator('#risk-e').wait_for()
   if variant=='candidate':assert page.locator('#risk-lab').get_attribute('data-react-mounted')=='true'
   assert page.locator('#risk-e').inner_text() in ['‎−۰٫۴۶','‎−۰٫۴۶','-۰٫۴۶','−۰٫۴۶'],page.locator('#risk-e').inner_text()
   page.locator('#risk-k').fill('100');page.locator('#risk-form button[type=submit]').click();assert page.locator('#risk-e').inner_text()=='۳٫۵'
   page.locator('#risk-form button[type=reset]').click();expect(page.locator('#risk-e')).to_contain_text('۰٫۴۶')
   page.locator('#risk-note').fill('این مثال فرضی فقط برای آزمون محلی است');page.locator('#risk-save').click()
   assert page.evaluate("localStorage.getItem('af-academy-public-risk-note-v1')")=='این مثال فرضی فقط برای آزمون محلی است'
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(variant,width,'overflow risk')
   go(page,'prompt');page.locator('#prompt-results article').first.wait_for()
   if variant=='candidate':assert page.locator('#prompt-lab').get_attribute('data-react-mounted')=='true'
   assert page.locator('#prompt-results article').count()==8
   page.locator('#prompt-category').select_option('research');assert page.locator('#prompt-results article').count()==3
   page.locator('#prompt-filter').fill('OOS');assert page.locator('#prompt-results article').count()==1
   page.locator('#prompt-filter').fill('xyz no match');assert page.locator('#prompt-results article').count()==0
   page.locator('#prompt-filter').fill('');page.locator('#prompt-category').select_option('')
   assert page.locator('#prompt-results article').count()==8
   assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(variant,width,'overflow prompt')
   if width==1280 and AXE.exists():
    page.add_script_tag(path=str(AXE));audit=page.evaluate("async()=>{const r=await axe.run(document.querySelector('#prompt-lab'));return r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length}))}")
    r['prompt_axe']=audit
   go(page,'twosided')
   if variant=='candidate':page.locator('#two-sided-lab[data-react-mounted=true]').wait_for()
   page.locator('#long-amount').wait_for();assert page.locator('#long-result').get_attribute('data-outcome')=='profit' and page.locator('#short-result').get_attribute('data-outcome')=='loss'
   page.locator('[data-exit-price="9000000"]').click();assert page.locator('#long-result').get_attribute('data-outcome')=='loss' and page.locator('#short-result').get_attribute('data-outcome')=='profit'
   page.locator('#twosided-cost').fill('50000');assert '۱٬۰۵۰٬۰۰۰' in page.locator('#long-amount').inner_text()
   page.locator('#twosided-quiz [name=q1][value=b]').check();page.locator('#twosided-quiz [name=q2][value=a]').check();page.locator('#twosided-quiz button[type=submit]').click();assert '۲ از ۲' in page.locator('#twosided-feedback').inner_text()
   page.locator('#twosided-note').fill('این مثال فرضی درباره خرید و فروش دوطرفه است');page.locator('#twosided-save').click()
   assert page.evaluate("localStorage.getItem('af-academy-public-two-sided-note-v1')")=='این مثال فرضی درباره خرید و فروش دوطرفه است'
   if width==1280:
    def go_mode(mode):
     if page.locator('#mobile-nav').is_visible():page.locator('#mobile-nav').click()
     page.locator('nav button[data-mode="'+mode+'"]').click()
    go_mode('learn')
    if variant=='candidate':page.locator('#workspace[data-react-mounted=true]').wait_for()
    page.locator('#preForm').wait_for()
    answers=page.evaluate("window.CURRICULUM[0].pre.map(q=>q.a??q.correct)")
    for i,a in enumerate(answers):page.locator(f'#preForm input[name=q{i}][value="{a}"]').check()
    page.locator('#preForm button[type=submit]').click();page.locator('#goFirst').click()
    page.locator('#historicalChartTab').wait_for();page.locator('#historicalChartTab').click();assert page.locator('#historicalChartPanel').is_visible()
    if page.locator('#historicalPlay').count():page.locator('#historicalPlay').click();page.locator('#historicalStill').click()
    page.locator('#studyContinuousMode').click();assert page.locator('#continuousReader').is_visible();page.locator('#studyCardMode').click()
    for sub in range(3):
     page.locator('[data-lesson-panel="3"]').click()
     a=page.evaluate(f"window.CURRICULUM[0].sub[{sub}].a??window.CURRICULUM[0].sub[{sub}].correct")
     page.locator(f'#lessonQuiz input[name=q0][value="{a}"]').check();page.locator('#lessonQuiz button[type=submit]').click()
     page.locator('#restate').fill('بازگویی آموزشی آزمایشی برای بررسی رفتار برنامه');page.locator('#selfcheck').check();page.locator('#saveLesson').click()
    assert page.evaluate("Object.values(JSON.parse(localStorage.getItem('af-academy-public-v1')).progress[1].done).filter(x=>x.pass).length")==3
    page.locator('#goPractice').click();page.locator('#chartGraph svg').wait_for();label=page.locator('#frameLabel').inner_text();page.locator('#next').click();assert page.locator('#frameLabel').inner_text()!=label
    payload=bytes('time,open,high,low,close,volume'+chr(10)+'1,2,4,1,3,9'+chr(10)+'2,3,5,2,4,10'+chr(10)+'3,4,6,3,5,20','utf-8')
    page.locator('#csv').set_input_files({'name':'test.csv','mimeType':'text/csv','buffer':payload});expect(page.locator('#csvMsg')).to_contain_text('کندل')
    page.locator('#evidence').fill('این مشاهده آزمایشی فقط برای بررسی ثبت تمرین است');page.locator('#errorTag').select_option('عجله در تأیید');page.locator('#submitReplay').click();assert page.locator('#replayFeedback').is_visible()
    go_mode('learn');page.locator('[data-stage=exam]').click();page.locator('#finalForm').wait_for()
    answers=page.evaluate("window.CURRICULUM[0].exam.map(q=>q.a??q.correct)")
    for i,a in enumerate(answers):page.locator(f'#finalForm input[name=q{i}][value="{a}"]').check()
    page.locator('#finalForm button[type=submit]').click();assert page.locator('#nextChapter').is_visible();page.locator('#nextChapter').click()
    assert page.evaluate("JSON.parse(localStorage.getItem('af-academy-public-v1')).progress[1].master")
    go_mode('research');page.locator('#versionForm').wait_for()
    for id,value in {'vname':'Fixture research','ver':'v0.1','hypo':'فرضیه آزمون محلی','sourceData':'داده مصنوعی','metricsInput':'NOT_RUN'}.items():page.locator('#'+id).fill(value)
    page.locator('#versionForm button[type=submit]').click();assert 'Fixture research' in page.locator('#versionLedger').inner_text()
    assert page.evaluate("JSON.parse(localStorage.getItem('af-academy-public-v1')).versions.length")==1
    r['core_journey']='PASS'
   go(page,'dashboard');assert page.locator('#dashboard-title').is_visible()
   page.reload(wait_until='networkidle');go(page,'risk');page.locator('#risk-note').wait_for();assert page.locator('#risk-note').input_value()=='این مثال فرضی فقط برای آزمون محلی است'
   if width==1280 and AXE.exists():
    page.add_script_tag(path=str(AXE));r['risk_axe']=page.evaluate("async()=>{const r=await axe.run(document.querySelector('#risk-lab'));return r.violations.map(v=>({id:v.id,impact:v.impact,nodes:v.nodes.length}))}")
   r['pass']=True;ctx.close();print(f'{variant} {width}px PASS',flush=True);Path(os.environ.get('AF_BROWSER_EVIDENCE_OUT','qa-browser-result.json')).write_text(json.dumps(results,ensure_ascii=False,indent=2))
  assert not result['errors'],result['errors']
 browser.close()
server.shutdown()
Path(os.environ.get('AF_BROWSER_EVIDENCE_OUT','qa-browser-result.json')).write_text(json.dumps(results,ensure_ascii=False,indent=2))
for k,v in results.items():
 print(k, 'widths',list(v['widths']), 'errors',v['errors'])
 for w,r in v['widths'].items():print(w,'LCP',r['initial']['lcp'],'CLS',r['initial']['cls'],'decoded resource bytes',r['initial']['navigationBytes']+sum(e['bytes'] for e in r['initial']['resources']),'axe',r.get('prompt_axe'),r.get('risk_axe'))
