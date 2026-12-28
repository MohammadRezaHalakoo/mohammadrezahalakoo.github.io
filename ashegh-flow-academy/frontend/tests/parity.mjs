import assert from 'node:assert/strict';
import {createRequire} from 'node:module';
import {fileURLToPath} from 'node:url';
import {riskMath} from '../src/riskMath.ts';
import {promptMatches,promptTemplates} from '../src/prompts.ts';
const require=createRequire(import.meta.url);
const baselineDir=process.env.AF_BASELINE_DIR||'../..';
const legacyRisk=require(fileURLToPath(new URL(baselineDir+'/risk-lab.js',import.meta.url)));
const legacyPrompt=require(fileURLToPath(new URL(baselineDir+'/prompt-lab.js',import.meta.url)));
let tested=0;
for(const gain of [.01,1,4,50])for(const loss of [.01,1,9,20])for(const fee of [0,.5,5])for(const slip of [0,.2])for(const n of [1,10,100])for(const k of [...new Set([0,Math.floor(n/2),n])]){
 assert.deepEqual(riskMath(gain,loss,fee,slip,n,k),legacyRisk.riskMath(gain,loss,fee,slip,n,k));tested++;
}
for(const a of [[0,1,0,0,1,0],[1,1,-1,0,1,0],[1,1,0,-1,1,0],[1,1,0,0,1,2],[1,1,0,0,0,0],[1,1,0,0,2,1.3],[NaN,1,0,0,2,1],[1,1,0,0,1000001,1],[1,1,0,0,2,-1]])assert.throws(()=>riskMath(...a));
assert.deepEqual(promptTemplates,legacyPrompt.promptTemplates);
for(const q of ['','REPLAY','BOS','OOS','xyz no match','Feynman'])for(const cat of ['','learn','practice','research'])assert.deepEqual(promptMatches(q,cat),legacyPrompt.promptMatches(q,cat));
console.log('PASS',tested,'risk numeric parity cases, 9 invalid cases, 8 exact prompt templates and 24 filter parity cases.');
