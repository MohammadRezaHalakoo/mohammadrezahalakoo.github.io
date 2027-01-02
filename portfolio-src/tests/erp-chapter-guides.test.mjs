import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {guideBootstrap,guideInteraction} from '../scripts/erp-chapter-shell.mjs';
import {chapters,lessons} from '../src/components/public-erp-curriculum.ts';
import {chapterSlugs,chapterPath,chapterCanonical,attachChapterDirectory,renderChapterDirectory,renderChapter} from '../scripts/erp-chapter-guides.mjs';
const read=p=>readFileSync(new URL(p,import.meta.url),'utf8');
test('11 public chapter pages cover all 61 approved lessons exactly once and only link to existing public routes',()=>{
 assert.equal(chapters.length,11);assert.equal(chapterSlugs.length,11);assert.equal(lessons.length,61);
 assert.equal(new Set(chapterSlugs).size,11);
 const root=read('../../projects/erp-learning-lab/index.html'),sitemap=read('../../sitemap.xml');
 assert.equal(root.split(renderChapterDirectory()).length,2);
 assert.throws(()=>attachChapterDirectory(root),/clean generated shell/);
 const covered=[];
 for(let i=0;i<chapterSlugs.length;i++){
  const html=renderChapter(i),expected=lessons.filter(l=>l.chapter===i);
  assert.equal(read('../../'+chapterPath(i)),html);
  assert.equal((html.match(/<h1>/g)||[]).length,1);
  assert.equal((html.match(/data-erp-motion="erp-5"/g)||[]).length,i===2?1:0);
  if(i===2){assert.equal((html.match(/data-part="stock"/g)||[]).length,5);assert.equal((html.match(/data-part="gap"/g)||[]).length,7);assert.ok(html.includes('12 needed − 5 available = 7 units to supply'));}
  assert.equal((html.match(/data-erp-motion="erp-8"/g)||[]).length,i===3?1:0);
  if(i===3){assert.equal((html.match(/data-reconcile="ledger"/g)||[]).length,12);assert.equal((html.match(/data-reconcile="physical"/g)||[]).length,10);assert.equal((html.match(/data-reconcile="missing"/g)||[]).length,2);assert.ok(html.includes('12 recorded − 10 counted = 2 units to investigate'));assert.ok(html.includes('not authority to adjust records'));}
  assert.equal((html.match(/data-erp-motion="erp-9"/g)||[]).length,i===4?1:0);
  if(i===4){assert.equal((html.match(/data-value="cost"/g)||[]).length,4);assert.equal((html.match(/data-value="gap"/g)||[]).length,2);assert.ok(html.includes('Sale price 6 − unit cost 4 = simple difference 2'));assert.ok(html.includes('difference is not net profit'));assert.ok(html.includes('data-guide-locale="en" lang="en">Sale price'));assert.ok(html.includes('data-guide-locale="fa" lang="fa">قیمت فروش'));assert.ok(html.includes('prefers-reduced-motion:reduce'));}
  assert.ok(html.includes('href="'+chapterCanonical(i)+'"'));
  assert.ok(root.includes('href="chapters/'+chapterSlugs[i]+'/"'));
  assert.ok(html.includes('href="../../#chapter-'+(i+1)+'"'));
  assert.equal(sitemap.split('<loc>'+chapterCanonical(i)+'</loc>').length,2);
  const ids=[...html.matchAll(/data-lesson="([^"]+)"/g)].map(x=>x[1]);
  assert.deepEqual(ids,expected.map(x=>x.id));covered.push(...ids);
  for(const l of expected)assert.ok(html.includes('href="../../#lesson-'+l.id+'"'));
  // Static lessons remain crawlable without JS; only exact local display preference scripts are permitted.
  assert.equal(html.split(guideBootstrap).length,2);assert.equal(html.split(guideInteraction).length,2);
  assert.doesNotMatch(html.replace(guideBootstrap,'').replace(guideInteraction,''),/<script|<iframe|libfile_|AtraPahage|ORCA_TEACHER|chatgpt\.site|api[_-]?key/i);
  assert.equal((html.match(/data-erp-guide-shell/g)||[]).length,1);assert.ok(html.includes('src="../../brand-mark.svg"'));assert.ok(html.includes('data-erp-guide-navigation'));assert.ok(html.includes('Public chapter lessons'));
 }
 assert.equal(covered.length,61);assert.deepEqual([...covered].sort(),lessons.map(l=>l.id).sort());
 assert.equal(new Set(covered).size,61);
 assert.throws(()=>renderChapter(11),/Unknown public chapter/);
});
