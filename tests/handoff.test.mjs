import test from 'node:test';
import assert from 'node:assert/strict';
import {workflows,guide} from '../src/workflows.mjs';
import {creatorFlows} from '../src/creator-flows.mjs';
import {handoff,withMaterial} from '../src/handoff.mjs';

test('每条任务书保留步骤、来源、交付与验收，不默认附加模拟素材',()=>{
 assert.equal(new Set(workflows.map(w=>w.id)).size,workflows.length);
 for(const w of workflows){
  assert.match(w.id,/^[a-z0-9-]+$/);
  const task=handoff(w);
  for(const part of [w.author,w.prompt,w.check,...w.steps.flat(),...(w.skills||[])]){
   assert.ok(task.includes(part),w.id+' 缺少 '+part);
  }
  for(const [,link] of w.links){
   assert.equal(new URL(link).protocol,'https:');
   assert.ok(task.includes(link)&&guide(w).includes(link));
  }
  assert.ok(!task.includes(w.sample));
  assert.equal(withMaterial(task,'   '),task);
  assert.ok(withMaterial(task,w.sample,true).endsWith(w.sample));
 }
});
test('创作与图文流程均有原项目、X 来源和改编说明',()=>{
 for(const w of creatorFlows){
  assert.ok(w.links.some(([,u])=>u.startsWith('https://github.com/')));
  assert.ok(w.links.some(([,u])=>/^https:\/\/x\.com\/\w+\/status\/\d+$/.test(u)));
  assert.ok(handoff(w).includes(w.attribution));
 }
});
