import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {tabs,defs} from '../src/catalog-search.ts';
import {directoryCSS,renderDirectory,renderGuide} from '../scripts/explainer-pages.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
test('three public Agent Lab guides use canonical static routes and exact catalogue content',()=>{
 assert.deepEqual(tabs,['rag','sql','agent']);
 const root=read('../../index.html'),sitemap=read('../../../../sitemap.xml');
 assert.equal(root.split(renderDirectory()).length,2);
 assert.equal(root.split(directoryCSS).length,2);
 for(const id of tabs){
  const html=renderGuide(id),canonical='https://mohammadrezahalakoo.github.io/projects/agent-lab/learn/'+id+'/';
  assert.equal(read('../../learn/'+id+'/index.html'),html);
  assert.match(html,/<html lang="fa" dir="rtl">/);
  assert.equal((html.match(/<h1>/g)||[]).length,1);
  assert.ok(html.includes(defs[id].faDesc));
  assert.ok(html.includes(defs[id].enDesc));
  assert.ok(html.includes('href="'+canonical+'"'));
  assert.ok(html.includes('href="../../#'+id+'/input"'));
  for(const other of tabs.filter(k=>k!==id))assert.ok(html.includes('href="../'+other+'/"'));
  assert.equal(sitemap.split('<loc>'+canonical+'</loc>').length,2);
  const jsonLD=html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/g);assert.equal(jsonLD?.length,1);const schema=JSON.parse(jsonLD[0].replace(/^<script type="application\/ld\+json">|<\/script>$/g,''));assert.deepEqual(schema,{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:[{'@type':'ListItem',position:1,name:'Halakoo Agent Lab',item:'https://mohammadrezahalakoo.github.io/projects/agent-lab/'},{'@type':'ListItem',position:2,name:defs[id].fa+' '+defs[id].name,item:canonical}]});assert.doesNotMatch(html.replace(jsonLD[0],''),/<script|<iframe|libfile_|api[_-]?key|navigator\.mediaDevices/i);
 }
 assert.throws(()=>renderGuide('private'),/Unknown lab guide/);
});
