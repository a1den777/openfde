import {useEffect,useRef,useState} from 'react';
import {Copy,Download,RotateCcw} from 'lucide-react';
import {requestFor,validate} from '../reproduce/engine.mjs';
import {artifact,jump} from '../reproduce/export.mjs';
import type {library} from '../reproduce/library';
import './replay.css';

type Project=typeof library[number]['p'];
function Timeline({rows}:{rows:string[][]}){
 const renderer=useRef<import('@antv/infographic').Infographic|null>(null);
 const [exportError,setExportError]=useState(false);
 async function png(){
  if(!renderer.current)return;
  try{
   const link=document.createElement('a');
   link.download='timeline.png';
   link.href=await renderer.current.toDataURL({type:'png',dpr:2});
   link.click();
  }catch{setExportError(true)}
 }
 const container=useRef<HTMLDivElement>(null);
 const [error,setError]=useState(false);
 useEffect(()=>{
  let closed=false,dispose=()=>{};
  setError(false);
  import('@antv/infographic').then(({Infographic})=>{
   if(!container.current||closed)return;
   const chart=new Infographic({container:container.current,width:'100%',height:rows.length*92+36});
   renderer.current=chart;
   dispose=()=>{renderer.current=null;chart.destroy()};
   chart.render({template:'sequence-timeline-simple',design:{items:[{type:'simple',width:380}]},data:{sequences:rows.map(([date,title,desc])=>({label:date+' · '+title,desc}))}});
  }).catch(()=>{if(!closed)setError(true)});
  return ()=>{closed=true;dispose()};
 },[rows]);
 return error?<p>图表未加载，仍可下载源码。</p>:<><div className="rp-graph"><div ref={container}/></div>
   <button className="rp-edit" onClick={png}>下载时间轴 PNG ↓</button>
   {exportError&&<p role="alert">图片导出失败，请下载图表源码。</p>}</>
}
function message(e:unknown){return e instanceof Error?e.message:'操作失败，请重试。'}
export default function Replay({p,answer}:{p:Project;answer:string}){
 const [input,setInput]=useState(p.sample);
 const [draft,setDraft]=useState('');
 const [rows,setRows]=useState<string[][]>(()=>validate(p,p.sample,answer));
 const [example,setExample]=useState(true);
 const [editing,setEditing]=useState(false);
 const [editError,setEditError]=useState('');
 const [video,setVideo]=useState('');
 const [notice,setNotice]=useState('');
 const [error,setError]=useState('');
 const [fallback,setFallback]=useState('');
 const details=useRef<HTMLDetailsElement>(null);
 const [copyRow,setCopyRow]=useState('');
 function clear(){setEditing(false);setEditError('');setNotice('');setError('');setFallback('');setCopyRow('')}
 function reset(){
  clear();setInput(p.sample);setRows(validate(p,p.sample,answer));setVideo('');setExample(true);setDraft('');
  if(details.current)details.current.open=false;
 }
 async function copy(text:string,key=''){
  try{
   await navigator.clipboard.writeText(text);
   if(key)setCopyRow(key);
   else setNotice('指令已复制。发给模型后，把完整 JSON 粘到下方。');
  }catch{setFallback(text)}
 }
 function prompt(){
  clear();
  try{
   const {prompt}=requestFor(p,input);
   if(details.current)details.current.open=true;
   void copy(prompt);
  }catch(e){setError(message(e))}
 }
 function apply(){
  clear();
  try{
   const result=validate(p,input,draft);
   setRows(result);setExample(false);setNotice('已按素材顺序整理 '+result.length+' 条结果。请核对内容。');
   if(details.current)details.current.open=false;
  }catch(e){setError(message(e))}
 }
 let videoError='';
 try{jump(video,'00:00')}catch(e){videoError=message(e)}
 function saveEdits(form:HTMLFormElement){
  const data=new FormData(form);
  const fields=p.fields.slice(1);
  const json=JSON.stringify(Object.fromEntries(rows.map(([key],i)=>[key,
   Object.fromEntries(fields.map((field:string,j:number)=>[field,data.get(i+'-'+j)]))
  ])),null,2);
  try{
   const result=validate(p,input,json);
   clear();setRows(result);setDraft(json);setExample(false);
  }catch(e){setEditError(message(e))}
 }
 function download(){
  const file=artifact(p,rows,video);
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([file.text],{type:file.type}));a.download=file.name;a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),2000);
 }
 return <div className="rp-work">
  <section className="rp-panel">
   <div className="rp-line"><h2>换成我的素材</h2><button onClick={reset}><RotateCcw size={14}/>恢复示例</button></div>
   <p>{p.hint}</p>
   <textarea aria-label="输入素材" rows={8} maxLength={2000} value={input} onChange={e=>{
    setInput(e.target.value);clear();setDraft('');setRows([]);setExample(false);
   }}/>
   <button className="btn" onClick={prompt}><Copy size={16}/>复制我的指令</button>
   <p>发给你常用的 AI。本站不会上传素材，请先脱敏。</p>
   {fallback&&<label>请手动复制以下内容<textarea rows={5} readOnly value={fallback} onFocus={e=>e.target.select()}/></label>}
   <details ref={details}>
    <summary>粘贴 AI 返回的 JSON</summary>
    <textarea aria-label="AI 返回的 JSON" rows={6} value={draft} placeholder="粘贴完整结果，保留最外层大括号" onChange={e=>{clear();setDraft(e.target.value);setRows([]);setExample(false)}}/>
    <button className="btn light" onClick={apply}>校验并预览</button>
   </details>
   {error&&<p role="alert">{error}</p>}
   {notice&&<p role="status">{notice}</p>}
  </section>
  <section className="rp-panel rp-preview">
   <div className="rp-line"><h2>{example?'实测样例':'我的结果'}</h2>
    {rows.length>0&&!editing&&<button onClick={download} disabled={!!videoError}><Download size={16}/>导出{p.format}</button>}
   </div>
   {editing?<form className="rp-form" onSubmit={e=>{e.preventDefault();saveEdits(e.currentTarget)}}>
    {rows.map(([key,...values],i)=><fieldset key={key}>
     <legend>{key}</legend>
     {values.map((value,j)=><label key={j}>{p.fields[j+1]}
      <textarea name={i+'-'+j} rows={value.length>25?3:1} required maxLength={500} defaultValue={value}/>
     </label>)}
    </fieldset>)}
    {editError&&<p role="alert">{editError}</p>}
    <button className="btn" type="submit">保存并预览</button>
    <button className="rp-edit" type="button" onClick={()=>setEditing(false)}>取消编辑</button>
   </form>:!rows.length?<div className="rp-empty">把指令交给 AI，再粘贴结果并点击「校验并预览」。<br/>想先看成品，可以恢复示例。</div>:<>
    {p.id==='chapters'&&<><input aria-label="B 站视频地址" placeholder="选填 B 站视频完整链接，添加时间跳转" type="url" value={video} onChange={e=>setVideo(e.target.value)}/>{videoError&&<p role="alert">{videoError}</p>}</>}
    {p.id==='timeline'&&<Timeline rows={rows}/>}
    <div className={'rp-results rp-'+p.id}>{rows.map(([key,title,body,reply],index)=>
     <div className="rp-entry" key={key}>
      {p.id==='travel'&&<b>NO. {String(index+1).padStart(2,'0')}</b>}
      <div>
       <div className="rp-label">
        {video&&!videoError?<a href={jump(video,key)} target="_blank" rel="noopener noreferrer">{key} ↗</a>:<span>{key}</span>}
        <strong>{title}</strong>
        {p.id==='shots'&&<button onClick={()=>{clear();void copy(title+'，'+body,key)}}>{copyRow===key?'已复制':'复制镜头'}</button>}
       </div>
       {reply?<><div>跟进 · {body}</div><div>草稿 · {reply}</div></>:body}
      </div>
     </div>
    )}</div>
    <button className="rp-edit" onClick={()=>{clear();setEditing(true)}}>手动修改结果 →</button>
   </>}
  </section>
 </div>
}
