export type Inputs = [number, number, number, number, number, number];
export function riskMath(gain:number,loss:number,fee:number,slippage:number,n:number,k:number){
 const values=[gain,loss,fee,slippage,n,k];
 if(values.some(x=>typeof x!=='number'||!Number.isFinite(x)||x>1e6)||gain<.01||loss<.01||fee<0||slippage<0||!Number.isInteger(n)||!Number.isInteger(k)||n<1||k<0||k>n) throw Error('اعداد معتبر وارد کن؛ شمار برد نمی‌تواند بیشتر از کل نمونه باشد.');
 const w=gain-fee,l=loss+fee+slippage,p=k/n,expected=p*w-(1-p)*l,be=w>0?l/(w+l):null;
 const z=1.959963984540054, a=z*z/n, center=(p+a/2)/(1+a),spread=z*Math.sqrt((p*(1-p)+a/4)/n)/(1+a);
 return {w,l,p,expected,be,low:Math.max(0,center-spread),high:Math.min(1,center+spread)};
}
