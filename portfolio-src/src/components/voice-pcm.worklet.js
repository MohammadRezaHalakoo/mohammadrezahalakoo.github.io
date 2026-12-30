// Original bounded streaming 16 kHz PCM capture. No network or storage.
class HalakooPCM extends AudioWorkletProcessor {
 constructor(){super();this.weight=0;this.sum=0;this.out=[];this.closed=false;this.port.onmessage=e=>{if(e.data?.type==='flush'&&!this.closed){this.closed=true;this.flush();this.port.postMessage({type:'flushed'})}}}
 flush(){if(this.out.length){const audio=Float32Array.from(this.out);this.out=[];this.port.postMessage({type:'pcm',audio},[audio.buffer])}}
 process(inputs){if(this.closed)return true;const channels=inputs[0];if(!channels?.length)return true;const ratio=16000/sampleRate,n=channels[0].length;for(let i=0;i<n;i++){let x=0;for(const c of channels)x+=c[i]/channels.length;let left=ratio;while(left>1e-10){const use=Math.min(left,1-this.weight);this.sum+=x*use;this.weight+=use;left-=use;if(this.weight>=1-1e-10){this.out.push(this.sum);this.sum=0;this.weight=0;if(this.out.length>=3200)this.flush()}}}return true}
}
registerProcessor('halakoo-local-pcm',HalakooPCM);
