import test from 'node:test';
import assert from 'node:assert/strict';
import { inventoryTrace, ERP_INVENTORY_LESSON } from '../src/inventory-observability.mjs';

test('verified synthetic difference is 12 minus 10, not a cause claim',()=>{const r=inventoryTrace();assert.equal(r.result.difference,2);assert.equal(r.result.status,'VERIFIED_SYNTHETIC');assert.equal(r.result.meaning,'UNEXPLAINED_VARIANCE_REQUIRES_INVESTIGATION');});
test('route, policy, read, verify and report are ordered',()=>assert.deepEqual(inventoryTrace().trace.map(e=>e.stage),['Route','Policy','Read','Verify','Report']));
test('evidence references resolve to the two synthetic records',()=>{const r=inventoryTrace();assert.deepEqual(r.evidence.map(e=>e.quantity),[12,10]);for(const e of r.trace)for(const id of e.evidence_ids)assert.ok(r.evidence.some(x=>x.id===id));});
test('missing count abstains, not zero or invented variance',()=>{const r=inventoryTrace('missing');assert.equal(r.result.status,'ABSTAIN');assert.equal(r.result.difference,null);assert.equal(r.evidence.length,1);});
test('denied write halts before tool call',()=>{const r=inventoryTrace('denied');assert.equal(r.result.status,'DENIED');assert.equal(r.attempted_read_calls,0);assert.equal(r.attempted_write_calls,0);assert.deepEqual(r.trace.map(e=>e.stage),['Route','Policy','Report']);});
test('schema mismatch abstains before arithmetic',()=>{const r=inventoryTrace('schema-mismatch');assert.equal(r.result.difference,null);assert.equal(r.trace.find(e=>e.stage==='Verify').code,'QUANTITY_SCHEMA_INVALID');});
test('no billed telemetry fabricated in any mode',()=>{for(const mode of ['verified','missing','denied','schema-mismatch']){const r=inventoryTrace(mode);assert.equal(r.source,'SYNTHETIC_OFFLINE');assert.equal(r.billed_tokens,null);assert.equal(r.cost_usd,null);assert.equal(r.latency_ms,null);assert.equal(r.attempted_write_calls,0);for(const e of r.trace)assert.ok(Object.values(e.telemetry).every(x=>x===null));}});
test('trace ids form an acyclic chain and owner never changes',()=>{for(const mode of ['verified','missing','denied','schema-mismatch']){const r=inventoryTrace(mode);assert.equal(new Set(r.trace.map(x=>x.id)).size,r.trace.length);for(let i=0;i<r.trace.length;i++){assert.equal(r.trace[i].parent_id,i?r.trace[i-1].id:null);assert.equal(r.trace[i].owner,r.owner);}}});
test('unrecognized scenario fails closed',()=>assert.throws(()=>inventoryTrace('write'),TypeError));
test('lesson route points to existing ERP inventory guide',()=>assert.equal(ERP_INVENTORY_LESSON,'/projects/erp-learning-lab/chapters/04-inventory/#erp-8'));
