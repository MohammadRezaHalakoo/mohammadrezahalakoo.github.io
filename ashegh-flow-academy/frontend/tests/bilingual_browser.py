from pathlib import Path
import http.server, threading, functools, json, os, re
from playwright.sync_api import sync_playwright
ROOT=Path(os.environ.get("AF_CANDIDATE_ROOT","..")).resolve()
class HTTP(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a): pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(HTTP,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start()
base=f'http://127.0.0.1:{server.server_port}'
def go(page,view,mode=False):
 print("go",view,flush=True)
 if page.locator('#mobile-nav').is_visible(): page.locator('#mobile-nav').click()
 page.locator(f'nav button[data-{"mode" if mode else "view"}="{view}"]').click()
def overflow(page,width,route):
 assert page.evaluate('document.documentElement.scrollWidth <= innerWidth+1'),(width,route,'overflow')
def no_persian(page,route):
 text=page.locator('main').inner_text()
 assert not re.search(r'[\u0600-\u06ff]',text),(route,re.findall(r'[\u0600-\u06ff][\u0600-\u06ff\u200c ]*',text)[:15])
def wait_ready(page,id): page.locator('#'+id+'[data-react-mounted=true]').wait_for()
results={}
with sync_playwright() as p:
 browser=p.chromium.launch(executable_path=os.environ.get('AF_CHROMIUM_PATH','/usr/bin/chromium'),headless=True,args=['--no-sandbox'])
 for width in [int(w) for w in os.environ.get("AF_WIDTHS","320,360,390,768,1280").split(",")]:
  ctx=browser.new_context(viewport={'width':width,'height':900})
  print("starting",width,flush=True);page=ctx.new_page();page.set_default_timeout(12000);errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto(base+'/',wait_until='networkidle');assert page.locator('html').get_attribute('lang')=='fa';assert page.locator('html').get_attribute('dir')=='rtl';overflow(page,width,'FA dashboard')
  # Preserve synthetic record across both language routes; no actual user state.
  go(page,'deck');wait_ready(page,'deck-content');page.locator('#deckFlip').click();page.locator('#deckPass').click()
  before=page.evaluate("JSON.parse(localStorage.getItem('af-academy-public-v1')).reviews")
  page.locator('.language-switch').click();page.wait_for_load_state('networkidle');assert page.locator('html').get_attribute('lang')=='en';assert page.locator('html').get_attribute('dir')=='ltr';assert page.locator('#course-library .course-tile').count()==12
  assert page.evaluate("JSON.parse(localStorage.getItem('af-academy-public-v1')).reviews")==before
  assert page.locator('#dashboard-title').inner_text()=='Your path to mastery';no_persian(page,'EN dashboard');overflow(page,width,'EN dashboard')
  go(page,'gallery');wait_ready(page,'gallery-content');assert page.locator('.gallery-card').count()==12;no_persian(page,'gallery');overflow(page,width,'gallery')
  go(page,'deck');wait_ready(page,'deck-content');assert page.locator('#deck-content [data-deck-index]').count()==3
  page.locator('#deckFlip').click();assert page.locator('#deckAnswer').is_visible();page.locator('#deckPass').click();page.locator('[data-study-deck=browse]').click();assert page.locator('.deck-browse article').count()==3;page.locator('[data-study-deck=explain]').click();page.locator('#deckExplain').fill('Synthetic Feynman note');no_persian(page,'deck');overflow(page,width,'deck')
  go(page,'risk');page.locator('#risk-e').wait_for();assert '-0.46' in page.locator('#risk-e').inner_text();page.locator('#risk-k').fill('100');page.locator('#risk-form button[type=submit]').click();assert page.locator('#risk-e').inner_text()=='3.5';page.locator('#risk-note').fill('Synthetic example for cross-language storage');page.locator('#risk-save').click();no_persian(page,'risk');overflow(page,width,'risk')
  go(page,'prompt');page.locator('#prompt-results article').first.wait_for();assert page.locator('#prompt-results article').count()==8;page.locator('#prompt-category').select_option('research');assert page.locator('#prompt-results article').count()==3;page.locator('#prompt-filter').fill('OOS');assert page.locator('#prompt-results article').count()==1;no_persian(page,'prompt');overflow(page,width,'prompt')
  go(page,'twosided');wait_ready(page,'two-sided-lab');page.locator('[data-exit-price="9000000"]').click();assert page.locator('#long-result').get_attribute('data-outcome')=='loss';assert page.locator('#short-result').get_attribute('data-outcome')=='profit';page.locator('#twosided-cost').fill('50000');assert '1,050,000' in page.locator('#long-amount').inner_text();page.locator('#twosided-quiz [name=q1][value=b]').check();page.locator('#twosided-quiz [name=q2][value=a]').check();page.locator('#twosided-quiz button[type=submit]').click();assert '2 of 2' in page.locator('#twosided-feedback').inner_text();no_persian(page,'two-sided');overflow(page,width,'two-sided')
  go(page,'sources');no_persian(page,'sources');overflow(page,width,'sources')
  go(page,'learn',True);wait_ready(page,'workspace');page.locator('#preForm').wait_for();no_persian(page,'pre-test');overflow(page,width,'pre-test')
  answers=page.evaluate("window.CURRICULUM[0].pre.map(q=>q.a??q.correct)")
  for i,a in enumerate(answers):page.locator(f'#preForm input[name=q{i}][value="{a}"]').check()
  page.locator('#preForm button[type=submit]').click();page.locator('#goFirst').click();page.locator('#historicalChartTab').wait_for();no_persian(page,'lesson')
  page.locator('#historicalChartTab').click();assert page.locator('#historicalChartPanel').is_visible();no_persian(page,'historical');overflow(page,width,'historical')
  if page.locator('#historicalPlay').count():page.locator('#historicalPlay').click();page.locator('#historicalStill').click()
  page.locator('#studyContinuousMode').click();assert page.locator('#continuousReader').is_visible();no_persian(page,'continuous');page.locator('#studyCardMode').click()
  for sub in range(3):
   page.locator('[data-lesson-panel="3"]').click();a=page.evaluate(f"window.CURRICULUM[0].sub[{sub}].correct");page.locator(f'#lessonQuiz input[name=q0][value="{a}"]').check();page.locator('#lessonQuiz button[type=submit]').click();page.locator('#restate').fill('Synthetic explanation of the educational concept');page.locator('#selfcheck').check();page.locator('#saveLesson').click()
  page.locator('#goPractice').click();page.locator('#chartGraph svg').wait_for();label=page.locator('#frameLabel').inner_text();page.locator('#next').click();assert page.locator('#frameLabel').inner_text()!=label
  payload=b'time,open,high,low,close,volume\n1,2,4,1,3,9\n2,3,5,2,4,10\n3,4,6,3,5,20'
  page.locator('#csv').set_input_files({'name':'test.csv','mimeType':'text/csv','buffer':payload});page.wait_for_function("document.querySelector('#csvMsg').textContent.includes('candles')");page.locator('#evidence').fill('Synthetic observation for testing shared progress only');page.locator('#errorTag').select_option(label='Premature confirmation');page.locator('#submitReplay').click();assert page.locator('#replayFeedback').is_visible();no_persian(page,'practice');overflow(page,width,'practice')
  go(page,'learn',True);page.locator('[data-stage=exam]').click();page.locator('#finalForm').wait_for();answers=page.evaluate("window.CURRICULUM[0].exam.map(q=>q.a??q.correct)")
  for i,a in enumerate(answers):page.locator(f'#finalForm input[name=q{i}][value="{a}"]').check()
  page.locator('#finalForm button[type=submit]').click();assert page.locator('#nextChapter').is_visible();page.locator('#nextChapter').click()
  go(page,'research',True);page.locator('#versionForm').wait_for()
  for id,value in {'vname':'Fixture research','ver':'v0.1','hypo':'Synthetic hypothesis','sourceData':'Synthetic data','metricsInput':'NOT_RUN'}.items():page.locator('#'+id).fill(value)
  page.locator('#statusResearch').select_option(label='Rejected');page.locator('#versionForm button[type=submit]').click();assert 'Fixture research' in page.locator('#versionLedger').inner_text();no_persian(page,'research');overflow(page,width,'research')
  state=page.evaluate("JSON.parse(localStorage.getItem('af-academy-public-v1'))");assert state['progress']['1']['master'];assert state['replays'][0]['error']=='عجله در تأیید';assert state['versions'][0]['status']=='رد شده'
  page.locator('.language-switch').click();page.wait_for_load_state('networkidle');assert page.locator('html').get_attribute('lang')=='fa';assert page.evaluate("JSON.parse(localStorage.getItem('af-academy-public-v1'))")==state
  go(page,'risk');page.locator('#risk-note').wait_for();assert page.locator('#risk-note').input_value()=='Synthetic example for cross-language storage';assert not errors,errors
  results[str(width)]={'FA_EN_FA':'PASS','routes':10,'mastery_replay_research_shared_storage':'PASS','no_persian_in_EN_main':'PASS','overflow':'PASS','js_errors':errors};ctx.close();print(width,'PASS',flush=True)
 browser.close()
server.shutdown()
Path(os.environ.get('AF_BILINGUAL_EVIDENCE_OUT','bilingual-browser-evidence.json')).write_text(json.dumps(results,indent=2)+'\n')
