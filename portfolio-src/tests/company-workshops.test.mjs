import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {roleDesigns as rows} from '../src/components/company-office-specialists.ts';
test('all 45 authored conceptual role IDs match the private gateway allowlist exactly',()=>{
 const allowlist=JSON.parse(readFileSync(new URL('../office-gateway/role-allowlist.json',import.meta.url),'utf8'));
 const actual=Object.fromEntries(rows.map(x=>[x.department,x.roles.map(r=>r.id)]));
 assert.equal(Object.keys(actual).length,15);
 assert.equal(rows.reduce((n,x)=>n+x.roles.length,0),45);
 assert.ok(rows.every(x=>x.roles.length===3&&x.roles.every(r=>r.en&&r.fa&&r.taskEn&&r.taskFa&&r.signal)));
 assert.deepEqual(actual,allowlist);
});
