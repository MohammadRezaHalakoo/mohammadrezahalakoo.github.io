import numpy as np, subprocess, hashlib
from scipy.ndimage import map_coordinates
from pathlib import Path
repo=Path(__file__).resolve().parents[1]
source=repo/'assets/intelligence-chronicle-v15.mp4'; target=repo/'assets/intelligence-chronicle-v20.mp4'
assert hashlib.sha256(source.read_bytes()).hexdigest()=='066362930bd77558efddb26e0d7965096eb9828d86c48deb2f80c0ca0678a3c8'
W,H=1600,900; FPS=24; N=288
# Exact source coordinates from the approved V15 newspaper photograph. Feathered mask confined to speaker's existing gesture, excluding face, photograph edge, audience and surrounding paper.
x0,y0,x1,y1=949,856,985,880
Y,X=np.mgrid[y0:y1,x0:x1].astype(np.float32)
# Smooth compact support: arm moves at hand/elbow; transition held at shoulder and toward the existing background.
r=np.sqrt(((X-971)/13)**2+((Y-865)/8)**2)
w=np.clip(1-r,0,1); w=w*w*(3-2*w)
# A natural raised-hand rhythm, starting/ending at neutral posture: two slow explanatory gestures separated by a rest.
def gate(t):
 return np.sin(np.pi*t/12)**2*(0.6*np.sin(2*np.pi*t/4)+0.4*np.sin(2*np.pi*t/6))
dec=subprocess.Popen(['ffmpeg','-v','error','-i',str(source),'-f','rawvideo','-pix_fmt','rgb24','-'],stdout=subprocess.PIPE)
enc=subprocess.Popen(['ffmpeg','-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',f'{W}x{H}','-r',str(FPS),'-i','-','-an','-c:v','libx264','-preset','medium','-crf','16','-pix_fmt','yuv420p','-movflags','+faststart',str(target)],stdin=subprocess.PIPE)
count=0
for i in range(N):
 raw=dec.stdout.read(W*H*3)
 if len(raw)!=W*H*3: raise RuntimeError(f'short source frame {i}')
 frame=np.frombuffer(raw,np.uint8).reshape((H,W,3)).copy()
 t=i/FPS; a=gate(t); coords=[Y-y0+6.6*w*a,X-x0-1.6*w*a]
 patch=frame[y0:y1,x0:x1].copy()
 for c in range(3): frame[y0:y1,x0:x1,c]=map_coordinates(patch[:,:,c],coords,order=1,mode='nearest')
 original=np.frombuffer(raw,np.uint8).reshape(H,W,3)
 assert all(np.array_equal(a,b) for a,b in [(frame[:y0],original[:y0]),(frame[y1:],original[y1:]),(frame[y0:y1,:x0],original[y0:y1,:x0]),(frame[y0:y1,x1:],original[y0:y1,x1:])])
 enc.stdin.write(frame.tobytes()); count+=1
enc.stdin.close(); dec.stdout.close(); assert enc.wait()==0; assert dec.wait()==0
print('Rendered source-preserving 12-second loop:',count,'frames',target.stat().st_size)
