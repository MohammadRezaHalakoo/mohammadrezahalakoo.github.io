import {test} from 'node:test';import assert from 'node:assert/strict';import {ragBenchmark,retrieval,agentRun} from '../src/engine.mjs';import {readFileSync} from 'node:fs';
test('all 4 retrieval fixtures hit full context',()=>assert.equal(ragBenchmark('all').filter(x=>x.hit).length,4));
test('top2 reduces context and retrieves expected evidence',()=>{const a=ragBenchmark('all'),b=ragBenchmark('top2');assert.equal(b.filter(x=>x.hit).length,4);assert.ok(b.reduce((s,x)=>s+x.words,0)<a.reduce((s,x)=>s+x.words,0));});
test('unknown query abstains',()=>assert.deepEqual(retrieval('zzzzz'),'top2'==='all'?undefined:[]));
test('failure without verifier remains unverified',()=>assert.equal(agentRun(false,true).verified,false));
test('guard retries once and verifies actual synthetic recovery',()=>assert.deepEqual([agentRun(true,true).verified,agentRun(true,true).attempts],[true,2]));
test('actual sqlite fixture distinct result',()=>{const j=JSON.parse(readFileSync(new URL('../src/sql-result.json',import.meta.url)));assert.deepEqual(j.queries[0].result,[['North',210],['South',230]]);assert.notDeepEqual(j.queries[0].result,j.queries[1].result)});

test('success signal without verification is not a verified outcome',()=>{const r=agentRun(false,false);assert.equal(r.verified,false);assert.equal(r.attempts,1);assert.equal(r.completed,true)});

test('RAG replay ranks eight real fixtures and preserves unknown abstention',async()=>{const {rankEvidence,retrieval}=await import('../src/engine.mjs');const data=rankEvidence('What does RAG retrieval do?');assert.equal(data.ranked.length,8);assert.equal(data.ranked[0].id,'D1');assert.equal(data.ranked[0].score,2);assert.deepEqual(data.terms,['rag','retrieval']);assert.equal(retrieval('zzqnonexistent').length,0);assert.equal(retrieval('zzqnonexistent','all').length,8)});
