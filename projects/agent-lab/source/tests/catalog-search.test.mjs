import test from 'node:test';import assert from 'node:assert/strict';import {readFileSync} from 'node:fs';import {createHash} from 'node:crypto';import {matchingLabs,validFilter,labHash,boundedQuery} from '../src/catalog-search.ts';
test('exact original three public catalog definitions, filters and deep-link allowlist',()=>{
 const source=readFileSync(new URL('../src/catalog-search.ts',import.meta.url),'utf8'),defs=source.match(/export const defs=.*;/)?.[0].replace('export const defs=','const defs=');
 assert.equal(createHash('sha256').update(defs).digest('hex'),'bd06e1afcb33cdd097ca64135b875049377df864635f7ae7846d7b4c3492a15b');
 assert.deepEqual(matchingLabs('RAG','all'),['rag']);assert.deepEqual(matchingLabs('RAG','Evaluation'),[]);assert.deepEqual(matchingLabs('کوئری','all'),['sql']);assert.deepEqual(matchingLabs('zz_no_result_98','all'),[]);assert.equal(validFilter('unknown'),'all');
 assert.deepEqual(labHash('#rag/input'),{tab:'rag',pane:'input'});assert.deepEqual(labHash('#agent/evidence'),{tab:'agent',pane:'evidence'});assert.equal(labHash('#javascript:alert(1)'),null);assert.equal(boundedQuery('x'.repeat(200)).length,160);
});
test('dedicated public search entry does not retrieve private data or call a model',()=>{
 const html=readFileSync(new URL('../search/index.html',import.meta.url),'utf8'),source=readFileSync(new URL('../src/AgentSearchResults.tsx',import.meta.url),'utf8'),root=readFileSync(new URL('../src/main.tsx',import.meta.url),'utf8');
 assert.match(html,/name="robots" content="noindex,follow"/);assert.match(html,/name="referrer" content="same-origin"/);
 assert.match(html,/projects\/agent-lab\/search\//);assert.match(source,/matchingLabs\(query,filter\)/);assert.match(root,/matchingLabs\(search,filter\)/);
 assert.match(source,/#'\+id\+'\/input'/);assert.doesNotMatch(source,/fetch\(|XMLHttpRequest|WebSocket|api[_-]?key|libfile_|navigator\.mediaDevices/i);
});
