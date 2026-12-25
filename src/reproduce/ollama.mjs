import {requestFor,validate} from './engine.mjs';
export async function run(project,input,{model='deepseek-r1:8b',port=11434}={}){
 if(!/^\d{1,5}$/.test(String(port)))throw Error('本地端口格式错误');
 const base='http://127.0.0.1:'+port;
 const {prompt,format}=requestFor(project,input);
 const version=await (await fetch(base+'/api/version')).json();
 const options={temperature:0,seed:42,num_ctx:3072,num_predict:1400};
 const response=await fetch(base+'/api/chat',{method:'POST',headers:{'Content-Type':'application/json'},
  body:JSON.stringify({model,messages:[{role:'user',content:prompt}],think:false,stream:false,format,options}),
  signal:AbortSignal.timeout(240000)});
 const result=await response.json();
 if(!response.ok)throw Error(result.error||response.statusText);
 const answer=result.message.content.trim();
 const rows=validate(project,input,answer);
 return {model:result.model,engine:version.version,options,ranAt:new Date().toISOString(),seconds:result.total_duration/1e9,loadSeconds:result.load_duration/1e9,inputTokens:result.prompt_eval_count,outputTokens:result.eval_count,input,prompt,answer,rows};
}
