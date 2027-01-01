"""Original instrumental: Quiet Council. No external recording or melody.
Reproducible procedural synthesis; 16 bars, 3/4, 74 BPM, cyclic delay tails."""
import numpy as np, wave, subprocess, pathlib, tempfile
SR=32000; BEAT=60/74; BARS=16; N=round(SR*BEAT*3*BARS)
tune=[
 [(62,.0,1.4),(65,1.6,.65),(64,2.4,.5)],
 [(67,.25,1.0),(69,1.5,1.2)],
 [(64,.3,1.3),(62,1.8,.9)],
 [(57,0,1.2),(60,1.55,1.15)],
 [(65,.2,.8),(69,1.2,1.4)],
 [(67,.1,1.3),(65,1.8,.8)],
 [(64,.2,.9),(67,1.25,.85),(69,2.25,.6)],
 [(62,.1,2.2)],
 [(69,.15,.75),(67,1.0,.7),(65,1.95,.9)],
 [(64,.25,.8),(62,1.4,1.2)],
 [(60,.25,1.05),(64,1.5,1.0)],
 [(62,.0,2.3)],
 [(65,.2,.6),(67,1.05,.8),(69,2.1,.6)],
 [(71,.15,1.25),(69,1.8,.8)],
 [(67,.25,1.2),(64,1.6,.85)],
 [(62,.1,2.3)],
]
chords=[(50,57,62,65),(55,62,65,71),(48,55,60,64),(50,57,60,65),(53,60,65,69),(55,62,67,71),(52,59,64,67),(50,57,62,65),(53,60,65,69),(55,62,65,71),(48,55,60,64),(50,57,62,65),(53,60,65,69),(55,62,67,71),(52,59,64,67),(50,57,62,65)]
rng=np.random.default_rng(27);mix=np.zeros((N,2),dtype=np.float64)
def add(midi,start,dur,kind,amp,pan):
 f=440*2**((midi-69)/12); n=round(dur*BEAT*SR);t=np.arange(n)/SR
 if kind=='pluck':
  env=(1-np.exp(-t/.009))*np.exp(-t/.60); y=env*(np.sin(2*np.pi*f*t)+.40*np.sin(2*np.pi*f*2*t+.1)*np.exp(-t/.3)+.13*np.sin(2*np.pi*f*3*t)*np.exp(-t/.17))
 elif kind=='flute':
  edge=np.minimum(1,t/.085)*np.minimum(1,(n-np.arange(n))/(SR*.21));ph=2*np.pi*f*t+.025*np.sin(2*np.pi*4.4*t);y=edge*(np.sin(ph)+.17*np.sin(2*ph)+.06*np.sin(3*ph))*(.97+.03*np.sin(2*np.pi*.8*t))
 else:
  edge=np.minimum(1,t/.24)*np.minimum(1,(n-np.arange(n))/(SR*.25));y=edge*(np.sin(2*np.pi*f*t)+.24*np.sin(2*np.pi*(f*1.002)*t)+.08*np.sin(2*np.pi*f*2*t))
 y=y*amp; idx=(round(start*BEAT*SR)+np.arange(n))%N
 mix[idx,0]+=y*np.sqrt((1-pan)/2);mix[idx,1]+=y*np.sqrt((1+pan)/2)
for bar,ch in enumerate(chords):
 a=bar*3
 add(ch[0],a,2.85,'pad',.060,-.08)
 add(ch[1],a+.18,2.62,'pad',.036,.18)
 for j,k in enumerate([0,2,1,3,2,1]): add(ch[k],a+j*.5,1.12,'pluck',.095 if j%2==0 else .062,-.27)
 for midi,off,dur in tune[bar]:add(midi,a+off,dur,'flute',.062,.28)
# loop-aware warm early reflections; no clicks at the seam.
wet=mix.copy()
for delay,g in [(.079,.10),(.147,.08),(.233,.06),(.371,.04),(.521,.025)]:
 wet+=np.roll(mix[:,::-1],round(delay*SR),axis=0)*g
wet=np.tanh(wet*1.8);wet*=.34/max(np.max(np.abs(wet)),1e-9)
dest=pathlib.Path(__file__).resolve().parents[1]/'public/projects/my-company/quiet-council.mp3'
with tempfile.TemporaryDirectory() as d:
 src=pathlib.Path(d)/'s.wav'
 with wave.open(str(src),'wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes((wet*32767).astype('<i2').tobytes())
 subprocess.run(['ffmpeg','-hide_banner','-loglevel','error','-y','-i',str(src),'-c:a','libmp3lame','-b:a','64k','-metadata','title=Quiet Council (original demo ambience)',str(dest)],check=True)
print(f'{N/SR:.2f}s, peak {20*np.log10(np.max(np.abs(wet))):.2f} dBFS, {dest.stat().st_size} bytes')
