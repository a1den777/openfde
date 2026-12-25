import {readFile,writeFile,mkdir} from 'node:fs/promises';
import {validate} from './engine.mjs';
import {run} from './ollama.mjs';
import {artifact} from './export.mjs';

const read=path=>readFile(path,'utf8');
const project=JSON.parse(await read('project.json'));
const [mode,custom]=process.argv.slice(2);
const input=await read(mode==='--example'?'sample.txt':mode==='--json'?custom||'sample.txt':mode||'sample.txt');
const answer=mode==='--example'?await read('result.json'):mode==='--json'?await read('answer.json'):
 (await run(project,input,{port:process.env.OLLAMA_PORT||11434})).answer;
const rows=validate(project,input,answer);
const file=artifact(project,rows,process.env.VIDEO_URL||'');
await mkdir('output',{recursive:true});
await writeFile('output/'+file.name,file.text);
await writeFile('output/result.json',answer);
console.log('已校验 '+rows.length+' 行，输出到 output/'+file.name);
