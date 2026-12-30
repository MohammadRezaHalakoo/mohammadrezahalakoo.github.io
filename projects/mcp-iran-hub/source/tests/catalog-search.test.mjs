import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';import {matchingItems,validKind,validCategory,itemHash,boundedQuery} from '../src/catalog-search.ts';
test('exact source catalog, existing search/filter semantics and safe item deep links',()=>{
 const json=readFileSync(new URL('../src/catalogue.json',import.meta.url));
 assert.equal(createHash('sha256').update(json).digest('hex'),'af05d32c789433cfea6abd02813e192d6fff24b224f5badca805fc5043349ffd');
 assert.deepEqual(matchingItems('MCP','همه','همه',false).map(i=>i.id),['farsimcp','yasna','iran-mcp','voyora','banana','neshan','basalam','paasta','aban']);
 assert.deepEqual(matchingItems('MCP','API','همه',false).map(i=>i.id),['aban']);
 assert.deepEqual(matchingItems('MCP','همه','همه',true).map(i=>i.id),['farsimcp']);
 assert.equal(validKind('unknown'),'همه');assert.equal(validCategory('unknown'),'همه');assert.equal(itemHash('#item-iran-mcp').id,'iran-mcp');assert.equal(itemHash('#javascript:alert(1)'),undefined);assert.equal(boundedQuery('x'.repeat(200)).length,160);
});
test('dedicated public search uses exact original catalogue and no external/model retrieval',()=>{
 const html=readFileSync(new URL('../search/index.html',import.meta.url),'utf8'),source=readFileSync(new URL('../src/McpSearchResults.tsx',import.meta.url),'utf8'),root=readFileSync(new URL('../src/main.tsx',import.meta.url),'utf8');
 assert.match(html,/name="robots" content="noindex,follow"/);assert.match(html,/name="referrer" content="same-origin"/);
 assert.match(html,/projects\/mcp-iran-hub\/search\//);assert.match(source,/matchingItems\(query,kind,category,free\)/);assert.match(root,/matchingItems\(query,kind,category,free\)/);
 assert.match(source,/#item-/);assert.match(source,/original Persian registry/);assert.doesNotMatch(source,/fetch\(|XMLHttpRequest|WebSocket|api[_-]?key|libfile_|navigator\.mediaDevices/i);
});
