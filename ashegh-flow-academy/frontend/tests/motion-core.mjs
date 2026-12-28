import assert from 'node:assert/strict';
import {motionManifest} from '../src/motionManifest.ts';
import * as core from '../src/motionCore.ts';
assert.equal(Object.keys(motionManifest).length,36);for(let c=1;c<=12;c++)for(let i=0;i<3;i++){const m=motionManifest[c+':'+i];assert.ok(m&&m.frames.length===3&&m.frames.every(x=>x[0]&&x[1]));if(m.kind!=='concept')assert.ok(core.validatedSeries(m.series));else assert.equal(m.series,undefined)}
const {validatedSeries,validateSeries,knowledge,visibleBars,profile,cumulativeAverage,openingRange}=core;
for(const k of ['market','structure','sweep','fvg','session'])assert.ok(validatedSeries(k));
const structure=validatedSeries('structure'),e=structure.event;
assert.equal(e.level,4712.76);assert.equal(e.knownIndex,11);assert.equal(e.breakIndex,15);
assert.equal(knowledge(structure,11).known,false);assert.equal(knowledge(structure,12).known,true);
assert.equal(knowledge(structure,15).observed,false);assert.equal(knowledge(structure,16).observed,true);
assert.equal(visibleBars(structure,16).at(-1)[0],'2026-04-01T00:25:00Z');assert.equal(visibleBars(structure,16).at(-1)[4],4714.58);
assert.ok(!validateSeries({...structure,event:{...e,knownIndex:9}}));assert.ok(!validateSeries({...structure,event:{...e,level:e.level+1}}));
const m=validatedSeries('market'),invalid=JSON.parse(JSON.stringify(m));invalid.bars[1][0]=invalid.bars[0][0];assert.ok(!validateSeries(invalid));
const inv2=JSON.parse(JSON.stringify(m));inv2.quoteProfileBinsHalfDollar[0][0][1]++;assert.ok(!validateSeries(inv2));
for(let i=1;i<=36;i++){
 const rows=visibleBars(m,i);assert.equal(rows.length,i);
 for(const width of [.5,1]){const p=profile(m,i,width);assert.equal(p.total,rows.reduce((n,b)=>n+b[5],0));assert.ok(p.coverage>=.7);assert.equal(p.poc.count,Math.max(...p.rows.map(r=>r.count)));assert.ok(p.poc.price>=p.low&&p.poc.price<p.high)}
 assert.equal(cumulativeAverage(rows).length,i);assert.equal(cumulativeAverage(rows,6).length,Math.max(0,i-6));
 const expected=rows.reduce((n,b)=>n+(b[2]+b[3]+b[4])/3*b[5],0)/rows.reduce((n,b)=>n+b[5],0);
 assert.ok(Math.abs(cumulativeAverage(rows).at(-1).value-expected)<1e-8);
}
const sess=validatedSeries('session');assert.equal(openingRange(visibleBars(sess,14)),null);assert.ok(openingRange(visibleBars(sess,15)));assert.equal(JSON.stringify(openingRange(visibleBars(sess,15))),JSON.stringify(openingRange(sess.bars)));
const sweep=validatedSeries('sweep'),fvg=validatedSeries('fvg');assert.equal(knowledge(sweep,8).known,false);assert.equal(knowledge(sweep,9).known,true);assert.equal(knowledge(sweep,16).observed,true);assert.equal(knowledge(fvg,15).known,false);assert.equal(knowledge(fvg,16).known,true);
console.log('PASS 12 chapters / 36 distinct manifest lessons; five qualified 36-bar windows; causal BOS/Sweep/FVG; 72 exact quote profile aggregations; 36 VWAP values and anchor boundaries; ORB window and malformed-data rejections.');
