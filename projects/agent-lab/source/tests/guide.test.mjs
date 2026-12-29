import test from 'node:test';import assert from'node:assert/strict';import {answer,safeHref} from '../src/site-guide-engine.ts';
const docs=[{id:'rag',title:{fa:'بازیابی',en:'RAG'},detail:{fa:'شواهد محلی',en:'Local evidence'},tags:['rag','بازیابی'],href:'#rag/input'},{id:'sql',title:{fa:'SQL',en:'SQL'},detail:{fa:'داده ساختگی',en:'Synthetic data'},tags:['sql','کوئری'],href:'#sql/input'}];
test('bilingual source lookup and exact safe link',()=>{assert.equal(answer('کوئری',docs,'fa').source.id,'sql');assert.equal(answer('RAG',docs,'en').source.href,'#rag/input')});
test('unsupported/ambiguous queries abstain and unsafe source blocked',()=>{assert.equal(answer('weather',docs,'en').kind,'abstain');assert.equal(answer('rag sql',docs,'en').kind,'abstain');assert.equal(safeHref('javascript:alert(1)'),false)});
test('source-bound follow-up',()=>{assert.equal(answer('more',docs,'en','rag').source.id,'rag');assert.equal(answer('details',docs,'en').kind,'abstain')});
