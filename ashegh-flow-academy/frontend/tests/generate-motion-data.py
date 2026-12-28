"""Generate the public, derived educational motion subset from the exact licensed source.
Not a downloader, broker connector, strategy or signal. Refuses hash mismatch.
Usage: python generate-motion-data.py SOURCE.parquet CSV OUT.js
"""
from pathlib import Path
import numpy as np,pandas as pd,io,sys,hashlib,json
source,csv,out=map(Path,sys.argv[1:4])
expected='6bfe6e2d128220386f6c4b118a843af410dcdfa1e6b30aa8c58146c87a52b1b4'
raw=source.read_bytes();assert hashlib.sha256(raw).hexdigest()==expected and len(raw)==7828712
q=pd.read_parquet(io.BytesIO(raw),columns=['timestamp','bid_price','ask_price'])
t=pd.to_datetime(q.timestamp,utc=True);b=q.bid_price.to_numpy(float);a=q.ask_price.to_numpy(float)
assert t.is_unique and t.is_monotonic_increasing and (np.isfinite(a)&np.isfinite(b)&(a>=b)&(b>0)).all()
Q=pd.DataFrame({'mid':(a+b)/2,'bid':b,'ask':a},index=pd.DatetimeIndex(t))
G=Q.groupby(Q.index.floor('min'));X=G.agg(o=('mid','first'),h=('mid','max'),l=('mid','min'),c=('mid','last'),n=('mid','size'),bid=('bid','last'),ask=('ask','last')).iloc[1:-1]
X.index=X.index+pd.Timedelta(minutes=1)
assert len(X)==2577 and X.index.is_monotonic_increasing and X.index.is_unique and (X.h>=X[['o','c']].max(axis=1)).all() and (X.l<=X[['o','c']].min(axis=1)).all()
baseline=pd.read_csv(csv);assert len(baseline)==len(X) and (pd.to_datetime(baseline.timestamp,utc=True)==X.index).all()
assert np.allclose(baseline[['open','high','low','close','volume']].to_numpy(float),X[['o','h','l','c','n']].to_numpy(float),rtol=0,atol=1e-8)
def ts(v):return v.strftime('%Y-%m-%dT%H:%M:%SZ')
def rnd(v):return round(float(v),6)
def packet(start,profile=False):
 z=X.iloc[start:start+36];assert len(z)==36 and (z.index.to_series().diff().iloc[1:]==pd.Timedelta(minutes=1)).all()
 rows=[[ts(i),rnd(r.o),rnd(r.h),rnd(r.l),rnd(r.c),int(r.n),rnd(r.ask-r.bid)] for i,r in z.iterrows()]
 obj={'bars':rows,'start':rows[0][0],'end':rows[-1][0]}
 if profile:
  # Source quote midpoint events grouped by actual price bins (bin width $0.50), not traded volume.
  # Each element is observed quote count by exact half-dollar lower bin, per closed minute.
  counts=[]
  for dt,r in z.iterrows():
   w=Q[(Q.index>=dt-pd.Timedelta(minutes=1))&(Q.index<dt)]
   vc=np.floor(w.mid*2).astype(int).value_counts().sort_index()
   assert int(vc.sum())==int(r.n)
   counts.append([[int(k),int(v)] for k,v in vc.items()])
  obj['quoteProfileBinsHalfDollar']=counts
 return obj
series={'market':packet(0,True),'structure':packet(8),'sweep':packet(40),'fvg':packet(2),'session':packet(419)}
# Causal known swing: left2/right2, right bars fully closed, no above level prior to later close break.
r=series['structure']['bars'];j=9;confirm=11;k=15;level=r[j][2]
assert level==4712.76 and level>max(x[2] for x in r[j-2:j]+r[j+1:j+3]) and all(x[2]<level for x in r[j+1:k]) and r[k][4]>level
series['structure']['event']={'pivotIndex':j,'knownIndex':confirm,'breakIndex':k,'level':level,'direction':'high','kind':'confirmed_high_closed_break_observation'}
r=series['sweep']['bars'];j=6;confirm=8;k=15;level=r[j][3]
assert level==4704.88 and level<min(x[3] for x in r[j-2:j]+r[j+1:j+3]) and all(x[3]>level for x in r[j+1:k]) and r[k][3]<level and r[k][4]>level
series['sweep']['event']={'pivotIndex':j,'knownIndex':confirm,'breakIndex':k,'level':level,'direction':'low','kind':'confirmed_low_wick_cross_close_return'}
r=series['fvg']['bars'];k=15;assert r[k][3]>r[k-2][2];series['fvg']['event']={'firstIndex':k-2,'knownIndex':k,'low':r[k-2][2],'high':r[k][3],'kind':'three_bar_wick_gap_observation'}
session=series['session']['bars'];assert pd.Timestamp(session[0][0]).tz_convert('Europe/London').strftime('%H:%M')=='08:01'
meta={'instrument':'XAUUSD OTC quote midpoint','timeframe':'M1','timestampSemantics':'UTC bar close','volumeKind':'quote tick count (not executed volume)','spreadKind':'last ask minus bid within closed minute','sourceUrl':'https://huggingface.co/datasets/CarlosSilva1/xauusd-ticks/tree/d14fc64dc3b0452732e60662d94b500a6bb3d534','sourceSha256':expected,'derivedCsvSha256':hashlib.sha256(csv.read_bytes()).hexdigest(),'license':'CC BY 4.0 — Silva, C. (2026), XAU/USD Tick Data; derived educational observations','sourceRows':len(q),'sourceClosedBars':len(X),'seriesRows':sum(len(v['bars']) for v in series.values()),'noLiveData':True,'noSignal':True}
payload={'meta':meta,'series':series}
out.write_text('/* Public CC BY 4.0 derived historical quote study; no trading signal. Generated using exact source pin. */\nexport const rawMotionData = '+json.dumps(payload,separators=(',',':'),ensure_ascii=False)+' as const;\n')
print(json.dumps({'meta':meta,'events':{k:v.get('event') for k,v in series.items() if v.get('event')},'bytes':out.stat().st_size},indent=2))
