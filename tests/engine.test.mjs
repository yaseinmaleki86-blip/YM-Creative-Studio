import test from 'node:test';import assert from 'node:assert/strict';import {templates,recommend,wrapWords,fitText} from '../src/engine.mjs';
test('25 unique initial templates',()=>{const t=templates();assert.equal(t.length,25);assert.equal(new Set(t.map(x=>x.id)).size,25);});
test('recommendation uses checklist for multiline',()=>assert.equal(recommend('سلام','یک\nدو\nسه')[0].kind,'checklist'));
test('ten candidates',()=>assert.equal(recommend('عنوان','متن').length,10));
test('wrap words',()=>assert.deepEqual(wrapWords('one two three',s=>s.length,7),['one two','three']));
test('long word wrapping',()=>assert.deepEqual(wrapWords('abcdef',s=>s.length,3),['abc','def']));
test('fit and reject overflow',()=>{assert.equal(fitText('hello',(s,z)=>s.length*z,100,100,20,10).ok,true);assert.equal(fitText('a '.repeat(100),(s,z)=>s.length*z,20,10,20,10).ok,false);});