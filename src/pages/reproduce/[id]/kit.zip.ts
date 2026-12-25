import {zipSync,strToU8} from 'fflate';
import {library} from '../../../reproduce/library';
import {artifact} from '../../../reproduce/export.mjs';
import engine from '../../../reproduce/engine.mjs?raw';
import output from '../../../reproduce/export.mjs?raw';
import ollama from '../../../reproduce/ollama.mjs?raw';
import runner from '../../../reproduce/run.mjs?raw';

export function getStaticPaths(){
 return library.map(item=>({params:{id:item.p.id},props:item}));
}
export function GET({props:{p,record,note}}:{props:typeof library[number]}){
 const file=artifact(p,record.rows);
 const readme=[
  '# OpenFDE · '+p.number+' '+p.title,p.summary,p.scope,
  '## 原作与改编',p.author+' · '+p.source+' '+p.link,
  '本包使用 OpenFDE 自编输入，未收录原作素材。原作授权请查阅原链接。',
  '## 先看结果','直接打开 '+file.name+' 查看样例。用 Node.js 22 在解压目录执行 node run.mjs --example 即可从 result.json 离线重新生成，免安装依赖。output 目录的同名文件会被覆盖。',
  '## 换成自己的素材',p.hint+' 最多 10 行、共 2000 字。请先脱敏。',
  '1. 手动使用模型。按 sample.txt 的格式制作 input.txt，修改 prompt.md 里的输入内容和对应键名，把指令发给模型。将纯 JSON 结果保存为 answer.json，再运行 node run.mjs --json input.txt。',
  '2. 直接用本地模型。准备 Ollama 和 deepseek-r1:8b，启动本机服务后执行 node run.mjs input.txt。默认端口 11434，可用 OLLAMA_PORT 覆盖。不传文件则用 sample.txt。',
  p.id==='chapters'?'可将环境变量 VIDEO_URL 设为 B 站视频的完整 BV 链接。':'',
  p.id==='timeline'?'将 TXT 粘贴到 https://infographic.antv.vision/ 的编辑器渲染。':'',
  p.tip,p.check,
  '## 本次实测',record.ranAt+' · '+record.model+' · Ollama '+record.engine+' · '+record.seconds.toFixed(2)+' 秒。外部 API 费用为 0，不计硬件和用电。原始参数见 report.json。生成结果可能不同。',note
 ].filter(Boolean).join('\n\n');
 const files={'README.md':readme,'project.json':JSON.stringify(p,null,2),'sample.txt':p.sample,
  'prompt.md':record.prompt,'result.json':record.answer,'report.json':JSON.stringify(record,null,2),
  [file.name]:file.text,'engine.mjs':engine,'export.mjs':output,'ollama.mjs':ollama,'run.mjs':runner};
 const zip=zipSync(Object.fromEntries(Object.entries(files).map(([key,text])=>[key,strToU8(text)])));
 return new Response(new Uint8Array(zip),{headers:{'Content-Type':'application/zip'}});
}
