import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {projects} from '../src/reproduce/projects.mjs';
import {parseInput,requestFor,validate} from '../src/reproduce/engine.mjs';
import {jump,artifact} from '../src/reproduce/export.mjs';

const [travel,shots,chapters,inquiries,timeline]=projects;
for(const p of projects)test('recorded run '+p.id,async()=>{
 const record=JSON.parse(await readFile(new URL('../src/reproduce/results/'+p.id+'.json',import.meta.url),'utf8'));
 assert.equal(record.input,p.sample);
 assert.equal(requestFor(p,p.sample).prompt,record.prompt);
 assert.ok(record.seconds>0&&record.outputTokens>0);
 assert.deepEqual(validate(p,p.sample,record.answer),record.rows);
 assert.throws(()=>validate(p,p.sample,'{}'));
 if(p===chapters)assert.match(record.answer,/00127/);
 if(p===inquiries)assert.deepEqual(record.rows.map(x=>x[1]),['询价','售后','系统通知','询价']);
 if(p===shots)assert.equal(record.rows.length,6);
 if(p===timeline)assert.match(record.rows[2][2],/8.*6/);
});
test('validate keyed input and reject invalid or unsafe outputs',()=>{
 for(const [p,input] of [[travel,'A | 1\nA | 2'],[shots,'01 | 1'],[timeline,'2026-02-29 | 1'],[chapters,'00:60 | a'],[chapters,'02:00 | a\n01:00 | b']]){
  assert.throws(()=>parseInput(p,input));
 }
 assert.throws(()=>validate(inquiries,'1 | a','{"1":{"类别":"系统通知","跟进":"归档","草稿":"你好收到"}}'));
 assert.throws(()=>validate(inquiries,'1 | a','{"1":{"类别":"询价","跟进":"核对","草稿":""}}'));
 const out=validate(travel,'站点｜纪念品','{"站点":{"票名":"<script>","记忆":"&"}}');
 assert.match(artifact(travel,out).text,/&lt;script&gt;/);
 assert.match(artifact(inquiries,[['=2','询价','@x','+1234']]).text,/"'=2","询价","'@x","'\+1234"/);
});
test('video jump links preserve parts and strip tracking',()=>{
 assert.equal(jump('https://www.bilibili.com/video/BV1234567890/?p=2&from=abc','02:45'),'https://www.bilibili.com/video/BV1234567890/?p=2&t=165');
 assert.throws(()=>jump('https://example.com','01:00'));
});
