import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {roleDesigns as rows} from '../src/components/company-office-specialists.ts';
test('45 existing operational roles match private allowlist; 3 health roles are illustrative only',()=>{
 const allowlist=JSON.parse(readFileSync(new URL('../office-gateway/role-allowlist.json',import.meta.url),'utf8'));
 const actual=Object.fromEntries(rows.map(x=>[x.department,x.roles.map(r=>r.id)]));
 assert.equal(Object.keys(actual).length,16);
 assert.deepEqual(actual.health,['psychologist','medical','wellness']);
 assert.equal(Object.hasOwn(allowlist,'health'),false);
 assert.equal(rows.reduce((n,x)=>n+x.roles.length,0),48);
 assert.ok(rows.every(x=>x.roles.length===3&&x.roles.every(r=>r.en&&r.fa&&r.taskEn&&r.taskFa&&r.signal)));
 const {health,...operational}=actual;assert.deepEqual(operational,allowlist);
});
