import {mkdir,writeFile} from 'node:fs/promises';
import {projects} from '../src/reproduce/projects.mjs';
import {run} from '../src/reproduce/ollama.mjs';

const dir=new URL('../src/reproduce/results/',import.meta.url);
await mkdir(dir,{recursive:true});
for(const project of projects.filter(item=>!process.argv[2]||item.id===process.argv[2])){
 try{
  const record=await run(project,project.sample,{port:process.env.OLLAMA_PORT||11434});
  console.log(project.id,record.seconds,record.rows);
  await writeFile(new URL(project.id+'.json',dir),JSON.stringify(record,null,2)+'\n');
 }catch(e){console.error(project.id,e.message);process.exitCode=1}
}
