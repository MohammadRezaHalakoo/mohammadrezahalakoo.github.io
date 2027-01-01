#!/usr/bin/env python3
"""Original sample-free music: The Orchard Couriers.
All pitches, rhythms, phrases and sound synthesis are authored here.
No external recording, score, music model, transcription, or sample is used.
"""
from pathlib import Path
import math,json,subprocess,hashlib
import numpy as np
from scipy.signal import butter,sosfilt
from scipy.io.wavfile import write
SR=44100; DOTTED_BPM=72; EIGHTH=60/(DOTTED_BPM*3); BARS=24; N=round(BARS*6*EIGHTH*SR); T=np.arange(N)/SR
OUT=Path(__file__).parent;RNG=np.random.default_rng(20270102);mix=np.zeros((N,2),dtype=np.float64)
def hz(n):return 440*2**((n-69)/12)
def pan(p):return np.array([math.cos((p+1)*math.pi/4),math.sin((p+1)*math.pi/4)])
def add(x,slot,amp,p=0):
 s=int(round(slot*EIGHTH*SR))%N;y=x[:,None]*amp*pan(p);a=min(len(x),N-s);mix[s:s+a]+=y[:a]
 if a<len(x):mix[:len(x)-a]+=y[a:]
def bp(x,lo,hi):return sosfilt(butter(2,[lo,hi],btype='bandpass',fs=SR,output='sos'),x)
def pluck(n,dur,seed,body=1):
 t=np.arange(round(dur*SR))/SR;f=hz(n);r=np.random.default_rng(seed);x=np.zeros(len(t))
 for k in range(1,11):
  if f*k>15000:break
  w=(np.sin(k*.23*np.pi)+.18*np.sin(k*.41*np.pi))/(k**1.25)
  phase=r.uniform(0,2*np.pi);decay=(.48+.18*body)/(1+.20*k**1.25)
  x+=w*np.exp(-t/decay)*(np.sin(2*np.pi*k*f*(1+.000018*k*k)*t+phase)+.19*np.sin(2*np.pi*k*f*.9991*t+phase+.25))
 x+=.085*np.sin(2*np.pi*235*t)*np.exp(-t/.04)+.065*bp(r.normal(0,1,len(t)),800,6500)*np.exp(-t/.010)
 x*= (1-np.exp(-t/.003))*np.minimum(1,np.maximum(0,(dur-t)/.06))
 return x/(max(np.max(np.abs(x)),1e-8))
def skin(dur,seed,tap=False):
 t=np.arange(round(dur*SR))/SR;r=np.random.default_rng(seed)
 if tap:x=.34*bp(r.normal(0,1,len(t)),550,3000)*np.exp(-t/.043)+.4*np.sin(2*np.pi*175*t)*np.exp(-t/.035)
 else:
  phase=2*np.pi*np.cumsum(70+24*np.exp(-t/.04))/SR
  x=.78*np.sin(phase)*np.exp(-t/.11)+.24*bp(r.normal(0,1,len(t)),180,1400)*np.exp(-t/.07)
 return x*(1-np.exp(-t/.003))
def bowed(n,dur,seed):
 t=np.arange(round(dur*SR))/SR;f=hz(n);phase=2*np.pi*f*t+.22*np.sin(2*np.pi*4.2*t+seed)
 x=np.sin(phase)+.22*np.sin(2*phase+.3)+.09*np.sin(3*phase+.7)
 env=np.sin(np.pi*np.minimum(1,t/.30)/2)**2*np.sin(np.pi*np.minimum(1,(dur-t)/.34)/2)**2
 return x*env
# E Dorian, open triads/fifths and no borrowed progressions or source motifs.
# Harmonic bass plus 3-4 lute pitches; rhythm held across all 24 bars.
chords=[(40,[52,59,64,67]),(45,[52,57,61,64]),(43,[55,59,62,67]),(40,[52,59,64,67]),
(42,[54,57,62,66]),(47,[54,59,62,66]),(45,[52,57,61,64]),(40,[52,59,64,67]),
(43,[55,59,62,67]),(45,[52,57,61,64]),(42,[54,57,62,66]),(40,[52,59,64,67]),
(47,[54,59,62,66]),(43,[55,59,62,67]),(45,[52,57,61,64]),(40,[52,59,64,67]),
(45,[52,57,61,64]),(43,[55,59,62,67]),(42,[54,57,62,66]),(47,[54,59,62,66]),
(43,[55,59,62,67]),(45,[52,57,61,64]),(47,[54,59,62,66]),(40,[52,59,64,67])]
for b,(bass,voicing) in enumerate(chords):
 base=b*6;shape=.94+.06*math.sin(2*math.pi*b/BARS)
 # each eighth is played, with 1 and 4 accented; subtle human timing and two pan positions.
 order=[0,2,1,3,2,1] if b%2==0 else [0,1,3,2,1,2]
 for k,j in enumerate(order):
  accent=1 if k in [0,3] else .69
  add(pluck(voicing[j],1.21,100+b*6+k,body=.85),base+k+RNG.uniform(-.014,.014),.066*accent*shape*RNG.uniform(.91,1.08),-.32)
  if k in [1,4]:add(pluck(voicing[j]+12,.92,600+b*6+k,body=.35),base+k+.035,.018*shape,.37)
 for k in [0,3]:add(pluck(bass if k==0 else bass+12,1.58,900+b*6+k,body=1.2),base+k+.015,.075 if k==0 else .058,.06)
 for k in [0,3]:add(skin(.46,1200+b*6+k),base+k+.025,.027 if k==0 else .016,-.05)
 for k in [2,5]:add(skin(.25,1600+b*6+k,True),base+k+.035,.011,.13)
 add(bowed(bass,2.1,2000+b),base-.25,.017,.19)
# Original continuous lyrical flute score. Durations are eighth-notes and total six per bar.
# Long->short melodic shaping is asymmetric; extended notes bridge beats and barlines.
melody=[[(79,2),(81,1),(76,2),(78,1)],[(83,2),(81,1),(79,1),(78,2)],[(76,2),(78,1),(79,2),(81,1)],[(79,3),(76,3)],
[(78,1),(81,2),(83,1),(81,2)],[(79,2),(78,1),(74,2),(76,1)],[(81,2),(79,1),(78,1),(76,2)],[(74,3),(76,3)],
[(79,1),(81,2),(83,1),(86,2)],[(85,2),(83,1),(81,1),(79,2)],[(78,2),(81,1),(79,1),(74,2)],[(76,4),(78,2)],
[(83,2),(81,1),(79,2),(78,1)],[(79,2),(76,1),(74,2),(76,1)],[(81,2),(83,1),(81,1),(79,2)],[(78,3),(76,3)],
[(81,1),(79,2),(83,1),(81,2)],[(79,2),(78,1),(76,1),(74,2)],[(78,2),(79,1),(81,2),(78,1)],[(83,2),(81,1),(79,1),(78,2)],
[(79,2),(81,1),(83,2),(81,1)],[(79,2),(78,1),(76,2),(74,1)],[(78,2),(81,1),(79,1),(78,2)],[(76,4),(78,2)]]
assert all(sum(d for n,d in bar)==6 for bar in melody)
freq=np.zeros(N);artic=np.ones(N);cursor=0;events=[]
for b,bar in enumerate(melody):
 for note,d in bar:
  start=round(cursor*EIGHTH*SR);end=round((cursor+d)*EIGHTH*SR);freq[start:end]=hz(note);events.append((start,end,note,d));cursor+=d
assert cursor==BARS*6 and np.all(freq>0)
# Legato: continuous oscillator, smooth 22ms note transitions and tiny accent contours.
for idx,(start,end,n,d) in enumerate(events):
 prev=hz(events[idx-1][2]);length=min(round(.028*SR),end-start);p=np.linspace(0,1,length);e=p*p*(3-2*p);freq[start:start+length]=prev+(hz(n)-prev)*e
 # no breath gap; subtle tonguing only, dip never below .80.
 attack=min(round(.065*SR),end-start);u=np.arange(attack)/SR;artic[start:start+attack]*=.82+.18*(1-np.exp(-u/.020))
 # breathing accents driven by note length / beat, not hard cuts.
 if end>start:artic[start:end]*=.93+.07*np.sin(np.linspace(0,np.pi,end-start))
vibrato=.0019*np.sin(2*np.pi*5.1*T)+.00085*np.sin(2*np.pi*3.2*T+.4)
freq*=1+vibrato
phase=2*np.pi*np.cumsum(freq)/SR;phase+=np.linspace(0,round(phase[-1]/(2*np.pi))*2*np.pi-phase[-1],N)
lead=np.sin(phase)+.21*np.sin(2*phase+.28)+.055*np.sin(3*phase+.75)+.018*np.sin(4*phase)
breath=bp(RNG.normal(0,1,N),1100,6500)*.021
phrase=.92+.05*np.sin(2*np.pi*T/(6*EIGHTH*4)+.25)+.025*np.sin(2*np.pi*T/(6*EIGHTH))
lead=(lead+breath)*artic*phrase
mix+=lead[:,None]*.104*pan(.14)
# Synthetic circular acoustic room, shorter and clearer than ambient wash.
for ch in range(2):
 mix[:,ch]=sosfilt(butter(2,42,btype='highpass',fs=SR,output='sos'),mix[:,ch]);r=np.random.default_rng(500+ch);L=round(1.3*SR);t=np.arange(L)/SR;ir=np.zeros(L)
 for delay,amp in [(.016,.20),(.027,.14),(.047,.09),(.069,.06),(.099,.03)]:ir[round((delay+ch*.003)*SR)]=amp
 ir+=.014*bp(r.normal(0,1,L),260,6200)*np.exp(-t/.30)*(1-np.exp(-t/.035));ir/=np.sqrt(np.sum(ir*ir))
 mix[:,ch]+=.14*np.fft.irfft(np.fft.rfft(mix[:,ch])*np.fft.rfft(ir,N),N)
mix=np.tanh(mix*1.25)/1.25
peak=np.max(np.abs(mix));rms=np.sqrt(np.mean(mix**2));mix*=min(10**(-19.1/20)/rms,10**(-3.2/20)/peak)
# Tiny 12ms cyclic boundary bridge preserving the moving pulse and no silence.
bridge=round(.012*SR);seam=(mix[0]+mix[-1])/2
for j in range(bridge):
 w=.5*(1+math.cos(math.pi*j/bridge));mix[j]=mix[j]*(1-w)+seam*w;mix[-1-j]=mix[-1-j]*(1-w)+seam*w
write(OUT/'the-orchard-couriers.wav',SR,np.round(mix*2147483647).astype(np.int32))
subprocess.run(['ffmpeg','-y','-hide_banner','-loglevel','error','-i',str(OUT/'the-orchard-couriers.wav'),'-c:a','libmp3lame','-b:a','160k','-metadata','title=The Orchard Couriers','-metadata','artist=Original procedural composition',str(OUT/'the-orchard-couriers.mp3')],check=True)
x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(OUT/'the-orchard-couriers.mp3'),'-f','f32le','-acodec','pcm_f32le','-']),dtype='<f4').reshape(-1,2)
window=round(.1*SR);rms_windows=np.sqrt(np.mean(x[:len(x)//window*window].reshape(-1,window,2)**2,axis=(1,2)));db=20*np.log10(np.maximum(rms_windows,1e-10))
receipt={'composition':'The Orchard Couriers','source':'Original procedural sample-free composition','duration_seconds':N/SR,'decoded_duration_seconds':len(x)/SR,'sample_rate':SR,'channels':2,'meter':'6/8','dotted_quarter_bpm':DOTTED_BPM,'bars':BARS,'eighth_pulse_slots':BARS*6,'lead_notes':len(events),'lead_continuous_fraction':float(np.mean(freq>0)),'min_lead_articulation':float(np.min(artic)),'decoded_peak_dbfs':float(20*np.log10(np.max(np.abs(x)))),'decoded_rms_dbfs':float(20*np.log10(np.sqrt(np.mean(x*x)))),'clipped_samples':int(np.sum(np.abs(x)>=1)),'100ms_rms_dbfs_min':float(np.min(db)),'100ms_rms_dbfs_max':float(np.max(db)),'100ms_windows_below_minus40dbfs':int(np.sum(db<-40)),'100ms_windows':len(db),'wav_seam_sample_delta':float(np.max(np.abs(mix[0]-mix[-1]))),'decoded_seam_sample_delta':float(np.max(np.abs(x[0]-x[-1]))),'mp3_sha256':hashlib.sha256((OUT/'the-orchard-couriers.mp3').read_bytes()).hexdigest()}
(OUT/'receipt.json').write_text(json.dumps(receipt,indent=2));print(json.dumps(receipt,indent=2))
