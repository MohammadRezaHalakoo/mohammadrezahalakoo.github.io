import pathlib,functools,http.server,threading,os
from playwright.sync_api import sync_playwright
root=pathlib.Path(os.environ.get('AF_CANDIDATE_ROOT',str(pathlib.Path(__file__).resolve().parents[2])))
class H(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
s=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(root)));threading.Thread(target=s.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{s.server_port}'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=os.environ.get('AF_CHROMIUM_PATH'),args=['--no-sandbox','--disable-dev-shm-usage'])
 for w in [390,768,1280]:
  for l in ['fa','en']:
   for mode in ['reduce','no-preference']:
    p=b.new_page(viewport={'width':w,'height':900},reduced_motion=mode);errors=[];outside=[];p.on('pageerror',lambda e:errors.append(str(e)));p.on('request',lambda r:outside.append(r.url) if not r.url.startswith((base,'data:','blob:')) else None)
    p.goto(base+('/' if l=='fa' else '/index.en.html'),wait_until='domcontentloaded')
    p.locator('[data-open-ch="12"]').click();p.locator('#motionPreviewOpen').click();p.locator('#motionPreviewLesson').select_option('2');s1=p.locator('[data-recall-stage="12:2"]');s1.wait_for()
    assert s1.locator('output').inner_text()=='1 / 3',(w,l,mode,repr(s1.locator('output').inner_text()));assert s1.locator('.recall-facts').count()==0
    assert s1.locator('.bos-controls button').evaluate_all('xs=>xs.every(e=>e.getBoundingClientRect().height>=44&&e.getBoundingClientRect().width>=44)')
    s1.locator('.bos-controls button').nth(1).focus();p.keyboard.press('Enter');assert s1.locator('output').inner_text()=='2 / 3';assert s1.locator('.recall-facts li').count()==3
    for i,e in enumerate(s1.locator('.recall-facts li').all()):
     g=e.evaluate('e=>[getComputedStyle(e).animationName,getComputedStyle(e).animationDelay,getComputedStyle(e).opacity]');assert g[0]==('none' if mode=='reduce' else 'recall-settle') and g[2]=='1'
     if mode=='no-preference':assert g[1]==('0s' if i==0 else f'0.{i*6:02d}s'),g
    s1.locator('.recall-response input').nth(1).check();s1.locator('.bos-controls button').nth(1).click();assert s1.locator('output').inner_text()=='3 / 3'
    assert ('Record missed' if l=='en' else 'موارد فراموش‌شده') in s1.locator('.recall-question').inner_text()
    s1.locator('.bos-controls button').last.click();assert s1.locator('output').inner_text()=='1 / 3';assert s1.locator('.recall-facts').count()==0
    old=s1.locator('xpath=following-sibling::details[1]');assert not old.evaluate('e=>e.open');old.locator('summary').click();assert old.locator('.motion-lab').is_visible();old.locator('summary').click()
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors;assert not outside,outside
    p.add_script_tag(path=os.environ['AF_AXE_PATH']);issues=s1.evaluate("async e=>(await axe.run(e,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>v.id)");assert not issues,issues
    p.goto(base+('/' if l=='fa' else '/index.en.html'),wait_until='domcontentloaded');p.locator('[data-open-ch="11"]').click();p.locator('#motionPreviewOpen').click();p.locator('#motionPreviewLesson').select_option('2');wf=p.locator('[data-walk-forward-stage="11:2"]');wf.wait_for()
    assert wf.locator('output').inner_text()=='1 / 3';assert wf.locator('[data-known="true"]').count()==4;assert wf.locator('[data-rules-frozen]').count()==0
    assert wf.locator('.bos-controls button').evaluate_all('xs=>xs.every(e=>e.getBoundingClientRect().height>=44&&e.getBoundingClientRect().width>=44)')
    wf.locator('.bos-controls button').nth(1).focus();p.keyboard.press('Enter');assert wf.locator('output').inner_text()=='2 / 3';assert wf.locator('[data-known="true"]').count()==6;assert wf.locator('[data-rules-frozen="yes"]').count()==1
    wf.locator('.bos-controls button').nth(1).click();assert wf.locator('output').inner_text()=='3 / 3';assert wf.locator('[data-known="true"]').count()==8
    cell=wf.locator('[data-phase="2"] .bos-enter').first
    assert cell.evaluate('e=>getComputedStyle(e).animationName')==('none' if mode=='reduce' else 'bos-appear')
    wf.locator('.bos-controls button').last.click();assert wf.locator('[data-known="true"]').count()==4;assert wf.locator('[data-rules-frozen]').count()==0
    oldwf=wf.locator('xpath=following-sibling::details[1]');assert not oldwf.evaluate('e=>e.open');oldwf.locator('summary').click();assert oldwf.locator('.motion-lab').is_visible();oldwf.locator('summary').click()
    p.add_script_tag(path=os.environ['AF_AXE_PATH']);issues=wf.evaluate("async e=>(await axe.run(e,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>v.id)");assert not issues,issues
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors;assert not outside,outside
    p.locator('#motionPreviewLesson').select_option('1');cost=p.locator('[data-cost-stage="11:1"]');cost.wait_for()
    assert cost.locator('output').inner_text()=='1 / 3';assert cost.locator('[data-value]').evaluate_all('xs=>xs.map(e=>Number(e.dataset.value))')==[2,-1,1,-1]
    assert cost.locator('[data-example-total]').inner_text()=='1';assert cost.locator('[data-drawdown]').count()==0;assert cost.locator('[data-axis-origin]').count()==1
    assert cost.locator('.bos-controls button').evaluate_all('xs=>xs.every(e=>e.getBoundingClientRect().height>=44&&e.getBoundingClientRect().width>=44)')
    shape=cost.locator('.cost-shape').first
    duration=shape.evaluate('e=>getComputedStyle(e).transitionDuration')
    assert duration==('0s' if mode=='reduce' else '0.28s, 0.28s'),duration
    before=shape.evaluate('e=>e.getBBox().height');assert before==80,before
    cost.locator('.bos-controls button').nth(1).focus();p.keyboard.press('Enter')
    assert cost.locator('output').inner_text()=='2 / 3';assert cost.locator('[data-value]').evaluate_all('xs=>xs.map(e=>Number(e.dataset.value))')==[1.75,-1.25,.75,-1.25]
    assert cost.locator('[data-example-total]').inner_text()=='0';assert cost.locator('[data-drawdown]').count()==0
    p.wait_for_function("document.querySelector('[data-cost-stage] .cost-shape').getBBox().height===70")
    cost.locator('.bos-controls button').nth(1).click();assert cost.locator('output').inner_text()=='3 / 3'
    assert cost.locator('[data-cumulative]').evaluate_all('xs=>xs.map(e=>Number(e.dataset.cumulative))')==[0,1.75,.5,1.25,0]
    assert cost.locator('[data-drawdown]').get_attribute('data-drawdown')=='1.75';assert cost.locator('[data-axis-origin]').count()==0
    assert cost.locator('.cost-metrics b').all_inner_texts()==['0','1.75','3']
    assert cost.locator('.bos-controls button').nth(1).is_disabled()
    cost.locator('.bos-controls button').first.click();assert cost.locator('[data-drawdown]').count()==0
    cost.locator('.bos-controls button').last.click();assert cost.locator('[data-example-total]').inner_text()=='1'
    oldcost=cost.locator('xpath=following-sibling::details[1]');assert not oldcost.evaluate('e=>e.open');oldcost.locator('summary').click();assert oldcost.locator('.motion-lab').is_visible();oldcost.locator('summary').click()
    issues=cost.evaluate("async e=>(await axe.run(e,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa']}})).violations.map(v=>v.id)");assert not issues,issues
    assert p.evaluate('document.documentElement.scrollWidth<=innerWidth+1');assert not errors,errors;assert not outside,outside
    print('PASS cost/drawdown dedicated',w,l,mode,flush=True)
    print('PASS walk-forward dedicated',w,l,mode,flush=True)
    print('PASS',w,l,mode,flush=True);p.close()
 b.close()
s.shutdown()
