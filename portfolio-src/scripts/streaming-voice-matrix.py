"""Private integration fixture: native model and synthetic input; not a physical mic test."""
import functools,http.server,threading,os,json,re,sys,time
from pathlib import Path
from playwright.sync_api import sync_playwright
ROOT=Path(__file__).resolve().parents[2]
class H(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*a):pass
server=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory=str(ROOT)));threading.Thread(target=server.serve_forever,daemon=True).start();base=f'http://127.0.0.1:{server.server_port}'
routes=[
 ('portfolio','/','.voice-mic','.profile-search .ant-input[role=combobox]'),
 ('erp','/projects/erp-learning-lab/','.search-bar .voice-mic','#find'),
 ('agent','/projects/agent-lab/','.catalog-voice .voice-mic','#agent-catalog-search'),
 ('mcp','/projects/mcp-iran-hub/','.catalog-voice .voice-mic','#mcp-catalog-search'),
 ('trade','/ashegh-flow-academy/','#af-search-voice .voice-mic','#search')]
rows=[]
init="""()=>{window.voiceTest={streams:[],created:0,terminated:0,source:null};const NativeWorker=window.Worker;window.Worker=class extends NativeWorker{constructor(...a){super(...a);window.voiceTest.created++}terminate(){window.voiceTest.terminated++;return super.terminate()}};const media=navigator.mediaDevices;if(media){media.getUserMedia=async()=>{if(window.voiceTest.source)await window.voiceTest.source.ctx.close();const ctx=new AudioContext();await ctx.resume();const dest=ctx.createMediaStreamDestination();const bytes=await fetch('/__qa_speech.wav').then(r=>r.arrayBuffer());const buffer=await ctx.decodeAudioData(bytes);window.voiceTest.source={ctx,dest,buffer};window.voiceTest.streams.push(dest.stream);return dest.stream};window.voiceTest.play=()=>{const {ctx,dest,buffer}=window.voiceTest.source;const n=ctx.createBufferSource();n.buffer=buffer;n.connect(dest);n.start();window.voiceTest.source.node=n}}}"""
try:
 with sync_playwright() as pw:
  for lang in ['en','fa']:
   fixture=ROOT/'portfolio-src/tests/fixtures'/('streaming-voice-'+lang+'-synthetic.wav')
   b=pw.chromium.launch(executable_path=os.environ.get('CHROME_PATH'),args=['--no-sandbox','--disable-dev-shm-usage','--disable-gpu','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream',f'--use-file-for-fake-audio-capture={fixture}'])
   ctx=b.new_context(viewport={'width':390,'height':930},reduced_motion='reduce')
   ctx.add_init_script('('+init+')()')
   req=[];ctx.on('request',lambda r:req.append((r.method,r.url)))
   ctx.route('**/*',lambda r:r.fulfill(path=fixture,content_type='audio/wav') if r.request.url==base+'/__qa_speech.wav' else r.continue_() if r.request.url.startswith(base) else r.abort())
   for name,route,micsel,inputsel in routes:
    p=ctx.new_page();errs=[];p.on('pageerror',lambda e:errs.append(str(e)))
    p.goto(base+route,wait_until='load')
    if name in ('portfolio','erp'):p.wait_for_function("!document.querySelector('astro-island[ssr]')",timeout=60000)
    if name in ('agent','mcp'):p.locator('#root[data-hydrated=true]').wait_for(timeout=60000)
    if name=='trade':p.locator('[data-open-ch="6"]').click()
    mic=p.locator(micsel);inp=p.locator(inputsel);mic.wait_for();before=len([u for m,u in req if '/voice/tinyasr/' in u])
    p.locator(inputsel).fill('prior edit')
    for attempt in range(2 if name=='portfolio' else 1):
     attempt_before=len([u for m,u in req if '/voice/tinyasr/' in u])
     mic.click();dialog=p.locator('[role=dialog]').filter(has=p.locator('.voice-language'));dialog.wait_for();dialog.locator('select').select_option(lang)
     assert p.evaluate('voiceTest.streams.length')==attempt,(name,lang,'unexpected microphone before start')
     dialog.locator('.voice-primary').click();p.locator('.voice-recording').wait_for(timeout=190000);p.evaluate('voiceTest.play()')
     p.wait_for_function("""sel=>{let i=document.querySelector(sel),x=document.querySelector('.voice-interim');return !!x&&x.textContent.trim()&&i&&i.value===x.textContent.trim()}""",arg=inputsel,timeout=90000)
     interim=inp.input_value();print(name,lang,attempt,'interim:',interim,flush=True)
     elapsed=0;limit=time.monotonic()+80
     while time.monotonic()<limit:
      msg=p.evaluate("document.querySelector('.voice-recording')?.textContent || null")
      if msg is None:break
      m=re.search(r'(\d+)/120s',msg);elapsed=max(elapsed,int(m.group(1))) if m else elapsed
      if attempt==1 and elapsed>=10:p.locator('.voice-primary').click();break
      p.wait_for_timeout(200)
     p.locator('.voice-search-panel').wait_for(state='detached',timeout=200000)
     final=inp.input_value();tracks=p.evaluate('voiceTest.streams.every(s=>s.getTracks().every(t=>t.readyState==="ended"))');assert final and tracks and elapsed>=9,(name,lang,elapsed,final,tracks)
     if lang=='en': assert 'speech' in final.lower() and 'recognition' in final.lower() and 'local' in final.lower(),(name,final)
     if lang=='fa': assert all(x in final for x in ['فارسی','آزمایش']),(name,final)
     workers=p.evaluate('voiceTest.created');assert workers==1,(name,lang,workers)
     asset_delta=len([u for m,u in req if '/voice/tinyasr/' in u])-attempt_before;assert asset_delta==(6 if name=='portfolio' and attempt==0 else 0),(name,lang,asset_delta)
     rows.append({'site':name,'language':lang,'attempt':attempt+1,'interimActualInput':interim,'final':final,'elapsedAtLeast':elapsed,'tracksClosed':tracks,'workerCreated':workers,'modelGETsThisRequest':asset_delta,'errors':errs[:]})
     assert not errs,errs;print('PASS',name,lang,elapsed,final,flush=True)
     inp.fill('edited')
    p.close()
   assert all(m=='GET' and u.startswith(base) for m,u in req),req
   print(lang,'modelGETs',len([u for m,u in req if '/voice/tinyasr/' in u]),flush=True)
   ctx.close();b.close()
  assert len(rows)==12 and all(x['tracksClosed'] for x in rows)
finally:
 Path(os.environ.get('ASR_STREAMING_RECEIPT','asr-streaming-receipt.json')).write_text(json.dumps({'scope':'Synthetic native browser MediaStream; real pinned TinyASR model and actual site inputs, no physical mic or word-error-rate claim','states':rows},ensure_ascii=False,indent=2));server.shutdown()
