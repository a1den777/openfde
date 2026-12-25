import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
import {mkdtemp,readFile,rm,writeFile} from 'node:fs/promises';
import {tmpdir} from 'node:os';
import {join,basename} from 'node:path';
import {unzipSync} from 'fflate';
import {projects} from '../src/reproduce/projects.mjs';
import {artifact} from '../src/reproduce/export.mjs';

for(const project of projects){
 const zip=unzipSync(await readFile('dist/reproduce/'+project.id+'/kit.zip'));
 const cwd=await mkdtemp(join(tmpdir(),'openfde-kit-'));
 try{
  for(const [name,bytes] of Object.entries(zip)){
   assert.equal(basename(name),name);
   await writeFile(join(cwd,name),bytes);
  }
  const report=JSON.parse(await readFile(join(cwd,'report.json'),'utf8'));
  const output=artifact(project,report.rows);
  for(const mode of ['--example','--json']){
   if(mode==='--json')await writeFile(join(cwd,'answer.json'),report.answer);
   execFileSync(process.execPath,['run.mjs',mode],{cwd,env:{...process.env,VIDEO_URL:''}});
   assert.equal(await readFile(join(cwd,'output',output.name),'utf8'),output.text);
   assert.equal(await readFile(join(cwd,output.name),'utf8'),output.text);
  }
  console.log(project.id,'offline replay + custom JSON passed');
 }finally{await rm(cwd,{recursive:true,force:true})}
}
