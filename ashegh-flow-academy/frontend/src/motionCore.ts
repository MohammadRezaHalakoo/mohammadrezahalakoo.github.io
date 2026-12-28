import {rawMotionData} from './motionData.ts';
import type {SeriesKey} from './motionManifest.ts';
export type Bar=readonly [string,number,number,number,number,number,number];
export type StructuralEvent={pivotIndex:number;knownIndex:number;breakIndex:number;level:number;direction:'high'|'low';kind:string};
export type GapEvent={firstIndex:number;knownIndex:number;low:number;high:number;kind:string};
export type EventRecord=StructuralEvent|GapEvent;
export interface Series{bars:readonly Bar[];start:string;end:string;quoteProfileBinsHalfDollar?:readonly (readonly (readonly [number,number])[])[];event?:EventRecord}
export const meta=rawMotionData.meta;
const allowedHash='6bfe6e2d128220386f6c4b118a843af410dcdfa1e6b30aa8c58146c87a52b1b4';
export function validatedSeries(key:SeriesKey):Series|null{
 if(meta.sourceSha256!==allowedHash||!meta.noLiveData||!meta.noSignal||meta.timestampSemantics!=='UTC bar close')return null;
 const x=rawMotionData.series[key] as unknown as Series;
 return validateSeries(x)?x:null;
}
export function validateSeries(x:Series):boolean{
 if(!x||!Array.isArray(x.bars)||x.bars.length!==36||x.start!==x.bars[0][0]||x.end!==x.bars.at(-1)?.[0])return false;
 for(let i=0;i<x.bars.length;i++){
  const b=x.bars[i];if(!Array.isArray(b)||b.length!==7||typeof b[0]!=='string'||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:00Z$/.test(b[0])||!Number.isFinite(Date.parse(b[0]))||i>0&&Date.parse(b[0])-Date.parse(x.bars[i-1][0])!==60000)return false;
  const [o,h,l,c,n,s]=b.slice(1) as number[];if(![o,h,l,c,n,s].every(Number.isFinite)||l<=0||h<Math.max(o,c,l)||l>Math.min(o,c,h)||!Number.isInteger(n)||n<=0||s<0)return false;
 }
 if(x.quoteProfileBinsHalfDollar){if(x.quoteProfileBinsHalfDollar.length!==x.bars.length)return false;for(let i=0;i<x.bars.length;i++){const bins=x.quoteProfileBinsHalfDollar[i],keys=new Set<number>();let n=0;for(const [k,v] of bins){if(!Number.isInteger(k)||k<=0||keys.has(k)||!Number.isInteger(v)||v<=0)return false;keys.add(k);n+=v}if(n!==x.bars[i][5])return false}}
 const e=x.event;if(!e)return true;const rows=x.bars;
 if('pivotIndex' in e){
  const j=e.pivotIndex,k=e.breakIndex,known=e.knownIndex;
  if(![j,k,known].every(Number.isInteger)||j<2||known!==j+2||known>=k||k>=rows.length||e.direction!=='high'&&e.direction!=='low')return false;
  if(e.direction==='high')return e.level===rows[j][2]&&rows.slice(j-2,j).concat(rows.slice(j+1,k)).every(b=>b[2]<e.level)&&rows[k][4]>e.level;
  return e.level===rows[j][3]&&rows.slice(j-2,j).concat(rows.slice(j+1,k)).every(b=>b[3]>e.level)&&rows[k][3]<e.level&&rows[k][4]>e.level;
 }
 return Number.isInteger(e.knownIndex)&&Number.isInteger(e.firstIndex)&&e.firstIndex===e.knownIndex-2&&e.firstIndex>=0&&e.knownIndex<rows.length&&e.low===rows[e.firstIndex][2]&&e.high===rows[e.knownIndex][3]&&e.low<e.high;
}
export const visibleBars=(s:Series,step:number)=>s.bars.slice(0,Math.max(1,Math.min(s.bars.length,Math.floor(step))));
export function knowledge(s:Series,step:number){
 const e=s.event;if(!e)return {known:false,observed:false};
 return {known:step>e.knownIndex,observed:step>('breakIndex' in e?e.breakIndex:e.knownIndex)};
}
export function cumulativeAverage(rows:readonly Bar[],anchor=0):Array<{i:number;value:number}>{
 let total=0,sum=0;return rows.flatMap((b,i)=>{if(i<anchor)return [];total+=b[5];sum+=(b[2]+b[3]+b[4])/3*b[5];return [{i,value:sum/total}]});
}
export function profile(s:Series,step:number,width:.5|1){
 const counts=s.quoteProfileBinsHalfDollar;if(!counts)return null;
 const bins=new Map<number,number>();let sum=0;
 for(const row of counts.slice(0,step))for(const [half,n] of row){const key=width===.5?half:Math.floor(half/2);bins.set(key,(bins.get(key)||0)+n);sum+=n}
 const min=Math.min(...bins.keys()),max=Math.max(...bins.keys());if(!sum||!Number.isFinite(min)||max-min>1000)return null;
 const rows=Array.from({length:max-min+1},(_,i)=>({key:min+i,price:(min+i)*width,count:bins.get(min+i)||0}));
 const pi=rows.reduce((best,row,i)=>row.count>rows[best].count?i:best,0);let lo=pi,hi=pi,n=rows[pi].count;
 while(n<sum*.7&&(lo>0||hi<rows.length-1)){const l=lo>0?rows[lo-1].count:-1,r=hi<rows.length-1?rows[hi+1].count:-1;if(l>=r){n+=rows[--lo].count}else{n+=rows[++hi].count}}
 return {rows,poc:rows[pi],low:rows[lo].price,high:rows[hi].price+width,total:sum,coverage:n/sum};
}
export function openingRange(rows:readonly Bar[]){if(rows.length<15)return null;const p=rows.slice(0,15);return {high:Math.max(...p.map(b=>b[2])),low:Math.min(...p.map(b=>b[3]))}}
