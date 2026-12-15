import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {topics} from '../src/community/topics.mjs';

test('每个社区话题都能追溯到正文，且有对应的 3:4 海报',async()=>{
 assert.equal(new Set(topics.map(t=>t.id)).size,topics.length);
 const captions=await readFile('public/share/captions.txt','utf8');
 for(const t of topics){
  assert.match(t.id,/^[a-z0-9-]+$/);
  const source=await readFile('src/articles/'+t.path.slice(0,-1)+'.md','utf8');
  assert.ok(source.trim() && captions.includes(t.title) && captions.includes(t.question));
  const img=await readFile('public/share/'+t.id+'.png');
  assert.deepEqual([img.readUInt32BE(16),img.readUInt32BE(20)],[1080,1440]);
 }
});
