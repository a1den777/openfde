import test from 'node:test';
import assert from 'node:assert/strict';
import {showcase,archive,makeBrief} from '../src/community/showcase.mjs';
import {popular} from '../src/popular.mjs';
import {workflows} from '../src/workflows.mjs';

test('新增灵感有独立来源、原图与可复制的复用步骤',()=>{
 const all=[...showcase,...popular,...workflows];
 assert.equal(new Set(all.map(i=>i.id)).size,all.length);
 assert.equal(new Set(showcase.map(i=>i.image)).size,showcase.length);
 for(const item of showcase){
  const task=makeBrief(item);
  for(const link of [item.original,item.image,item.resource,item.imageSource]){
   assert.equal(new URL(link).protocol,'https:',item.id);
  }
  assert.ok(item.tags.length&&item.tool&&item.author&&item.reuse,item.id);
  assert.equal(item.steps.length,3);
  for(const value of [item.original,item.author,...item.steps,item.resource]){
   assert.ok(value&&task.includes(value),item.id);
  }
  if(item.format==='AI 用法')assert.ok(task.includes(archive)&&item.caseName,item.id);
 }
});
