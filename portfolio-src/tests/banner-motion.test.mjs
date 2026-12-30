import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {runInNewContext} from 'node:vm';
const root=new URL('../../',import.meta.url);
const script=readFileSync(new URL('../assets/chronicle-preview.js',root),'utf8');
test('banner initial HTML has no automatic playback before preference',()=>{
 for(const path of ['../index.html','src/content/home/hero.html']){
  const html=readFileSync(new URL(path,root),'utf8'), tag=html.match(/<video id="chronicle-video"[^>]+>/)?.[0];
  assert.ok(tag);assert.doesNotMatch(tag,/\bautoplay\b/);assert.match(tag,/\bmuted\b/);assert.match(tag,/\bloop\b/);
 }
});
async function scenario(initial,reduce,actions){
 const handlers={};function emitter(k){return {addEventListener:(e,fn)=>{(handlers[k+e]??=[]).push(fn)}}}
 function fire(k,e){for(const f of handlers[k+e]??[])f()}
 let pref=initial;
 const icon={textContent:''},en={},fa={},button={...emitter('b'),querySelector:()=>icon,setAttribute:(k,v)=>button[k]=v};
 const video={...emitter('v'),paused:true,ended:false,play(){this.paused=false;fire('v','play');fire('v','playing');return Promise.resolve()},pause(){if(this.paused)return;this.paused=true;fire('v','pause')}};
 const system={matches:reduce,...emitter('m')},document={...emitter('d'),querySelector:s=>({'#chronicle-video':video,'#chronicle-toggle':button,'#chronicle-label-en':en,'#chronicle-label-fa':fa}[s]),hidden:false};
 const window={...emitter('w'),matchMedia:()=>system};
 const localStorage={getItem:()=>pref,setItem:(k,v)=>pref=v};
 runInNewContext(script,{document,window,localStorage,setTimeout:()=>0});
 for(let i=0;i<5;i++)await Promise.resolve();
 const read=()=>{assert.equal(video.loop,true);assert.equal(button.hidden,false);return video.paused};
 const states=[read()];for(const action of actions){if(action==='click')fire('b','click');else {system.matches=action==='reduce';fire('m','change')}for(let i=0;i<5;i++)await Promise.resolve();states.push(read())}
 return states;
}
for(const [name,initial,reduce,actions,expected] of [
 ['default','',false,['click','click'],[false,true,false]],
 ['system reduce','',true,['normal','reduce'],[true,false,true]],
 ['saved paused','pause',false,['reduce','normal','click'],[true,true,true,false]],
 ['saved play','play',true,['normal','reduce','click'],[false,false,false,true]]
])test('banner motion '+name,async()=>assert.deepEqual(await scenario(initial,reduce,actions),expected));
