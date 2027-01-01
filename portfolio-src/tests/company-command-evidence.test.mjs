import test from 'node:test';import assert from'node:assert/strict';import fs from'node:fs/promises';import{historyFor,isPublicReceipt,validTimestamp,uniqueEvidenceCount}from'../src/components/company-command-evidence.ts';
const {events}=JSON.parse(await fs.readFile(new URL('../src/components/company-office-events.json',import.meta.url)));const all=historyFor(events,null);
test('9 records exactly; 8 distinct receipts',()=>{assert.equal(all.length,9);assert.equal(uniqueEvidenceCount(all),8);assert.equal(new Set(all.map(e=>e.department)).size,9)});
test('newest verified timestamp first',()=>assert.equal(all[0].id,'speech-5647a35'));
test('unknown-time entries do not receive invented times',()=>{const u=all.filter(e=>!validTimestamp(e));assert.equal(u.length,3);assert.ok(u.every(e=>e.timestamp===undefined))});
test('date and time conflicts are not shown',()=>assert.equal(validTimestamp({...all[0],timestamp:'2026-01-01T10:00:00Z'}),null));
test('department scoped history',()=>{assert.equal(historyFor(events,'engineering').length,1);assert.equal(historyFor(events,'health').length,0)});
test('reject unsupported or credentialed URLs and non-public provenance',()=>{for(const r of [{...all[0],url:'javascript:alert(1)'},{...all[0],url:'https://evil.example.com'},{...all[0],url:'https://u:p@github.com/'},{...all[0],sourceKind:'internal'}])assert.equal(isPublicReceipt(r),false)});
test('does not mutate source content',()=>assert.deepEqual(events[0].id,'ai-18'));
