import test from 'node:test';
import assert from 'node:assert/strict';
import {ventures,interviewGuide} from '../src/ventures.mjs';
import {projects} from '../src/reproduce/projects.mjs';
import {popular} from '../src/popular.mjs';

test('创业案例的公开出处、限制、假设和验证方法齐全',()=>{
 assert.equal(new Set(ventures.map(v=>v.id)).size,ventures.length);
 for(const v of ventures){
  for(const key of ['name','topic','author','title','facts','limit','evidence','buyer','ai','cost','channel','edge','pilot','metric']){
   assert.ok(v[key]?.trim(),v.id+' missing '+key);
  }
  const guide=interviewGuide(v);
  assert.ok(guide.includes(v.limit)&&guide.includes(v.metric));
  assert.ok(v.sources.length);
  for(const [name,source] of v.sources){
   assert.ok(name&&new URL(source).protocol==='https:'&&guide.includes(source));
  }
 }
});
test('案例链接指向存续中的实践工具和原作',()=>{
 const known=['resources/',...projects.map(p=>'reproduce/'+p.id+'/'),...popular.map(p=>'projects/'+p.id+'/')];
 for(const v of ventures)assert.ok(known.includes(v.tool[1]),v.id);
 for(const p of projects)assert.ok(ventures.some(v=>v.tool[1]==='reproduce/'+p.id+'/'),p.id);
});
