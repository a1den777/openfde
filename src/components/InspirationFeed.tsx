import {useEffect,useRef,useState} from 'react';
import {ArrowRight,ArrowUpRight,Bookmark,Check,Copy,Dices,Download,Link2,Search,Sparkles,WandSparkles,X} from 'lucide-react';
import type {Inspiration} from '../community/inspirations';
import {collections} from '../community/collections';
import './inspiration.css';

type Props={items:Inspiration[];base:string;scenes:string[];compact?:boolean;submission:string};
const storage='openfde.saved.v1';
const batch=12;

function readSaved(){
 const ids=JSON.parse(localStorage.getItem(storage)||'[]');
 return Array.isArray(ids)?ids.filter((id):id is string=>typeof id==='string'):[];
}
function absolute(path:string){return new URL(path,location.href).href}

export default function InspirationFeed({items,base,scenes,submission,compact=false}:Props){
 const [saved,setSaved]=useState<string[]>([]);
 const [view,setView]=useState<'all'|'saved'|'list'>('all');
 const [shared,setShared]=useState<string[]>([]);
 const [query,setQuery]=useState('');
 const [format,setFormat]=useState('');
 const [reuse,setReuse]=useState('');
 const [scene,setScene]=useState('');
 const [limit,setLimit]=useState(batch);
 const [current,setCurrent]=useState<Inspiration>();
 const [idea,setIdea]=useState('');
 const [notice,setNotice]=useState('');
 const [manual,setManual]=useState('');
 const [failed,setFailed]=useState<string[]>([]);
 const [copied,setCopied]=useState('');
 const [volatile,setVolatile]=useState(false);
 const modal=useRef<HTMLDialogElement>(null);
 const timer=useRef<number>(0);
 const lastRandom=useRef('');
 const savedOnly=view==='saved';
 const sharedOnly=view==='list';
 const known=(ids:string[])=>items.filter(item=>ids.includes(item.id));
 const collection=savedOnly?known(saved):sharedOnly?known(shared):items;
 const curated=sharedOnly?collections.find(c=>c.ids.length===shared.length&&c.ids.every(id=>shared.includes(id))):undefined;
 const words=query.trim().toLowerCase().split(/\s+/);
 const matches=collection.filter(item=>{
  const text=[item.title,item.author,item.kind,item.source,item.format,item.reuse,item.tool,item.description,...item.tags].join(' ').toLowerCase();
  return (!reuse||item.reuse===reuse)&&(!format||item.format===format)&&(!scene||item.tags.includes(scene))&&words.every(word=>text.includes(word));
 });

 useEffect(()=>{
  function sync(){
   try{setSaved(readSaved())}catch{setVolatile(true)}
  }
  sync();
  if(!compact){
   const params=new URLSearchParams(location.search);
   if(params.has('list')){
    setShared((params.get('list')||'').split(','));
    setView('list');
   }else if(params.has('saved'))setView('saved');
   setQuery(params.get('q')||'');
   const item=items.find(i=>i.id===params.get('remix'));
   if(item)open(item);
  }
  window.addEventListener('storage',sync);
  window.addEventListener('pageshow',sync);
  return ()=>{window.removeEventListener('storage',sync);window.removeEventListener('pageshow',sync);window.clearTimeout(timer.current)};
 },[]);
 function flash(message:string,id=''){
  window.clearTimeout(timer.current);
  setNotice(message);setCopied(id);
  timer.current=window.setTimeout(()=>{setNotice('');setCopied('')},2400);
 }
 function toggle(item:Inspiration){
  const removing=saved.includes(item.id);
  const ids=removing?saved.filter(id=>id!==item.id):[...saved,item.id];
  setSaved(ids);
  try{localStorage.setItem(storage,JSON.stringify(ids))}catch{setVolatile(true)}
  flash(removing?'已移出收藏':'已加入我的收藏');
 }
 function reset(){
  setScene('');setFormat('');setReuse('');setQuery('');setLimit(batch);
 }
 function switchView(next:'saved'|'all'){
  reset();setView(next);
  history.replaceState(null,'',base+(next==='saved'?'?saved=1':''));
 }
 function open(item:Inspiration){
  setCurrent(item);setIdea('');setManual('');setNotice('');setCopied('');
  modal.current?.showModal();
  if(modal.current)modal.current.scrollTop=0;
 }
 function random(){
  const pool=matches.length>1?matches.filter(item=>item.id!==lastRandom.current):matches;
  const item=pool[Math.floor(Math.random()*pool.length)];
  if(item){lastRandom.current=item.id;open(item)}
 }
 async function copy(value:string,message:string,id=''){
  setManual('');
  try{await navigator.clipboard.writeText(value);flash(message,id)}
  catch{setManual(value)}
 }
 function exportList(){
  const markdown=['# '+(curated?.name||'OpenFDE 灵感合集'),...matches.map(i=>'## ['+i.title+']('+absolute(i.link)+')\n\n作者 · '+i.author+' · [原始出处]('+i.original+')\n\n'+i.reuse+' · '+i.description+'\n\n'+i.task)].join('\n\n');
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([markdown],{type:'text/markdown;charset=utf-8'}));
  a.download='OpenFDE-灵感合集.md';a.click();
  window.setTimeout(()=>URL.revokeObjectURL(a.href),1000);
 }
 const task=current?current.task+(idea.trim()?
  '\n\n## 我的改编目标\n'+idea.trim()+'\n请用这个目标替换上面的示例主题，保留可复用的方法、验收和出处。先说明你会改动哪些环节，再按我的场景产出第一版。只用原创或已授权的素材。':''):'';
 const feedback=<>
  <div className="if-notice" role="status" hidden={!notice}>{notice}</div>
  {manual&&<div className="if-manual"><label>请手动复制<textarea autoFocus readOnly value={manual} onFocus={e=>e.target.select()}/></label><button onClick={()=>setManual('')}>关闭</button></div>}
 </>;
 return <div className="inspiration">
  {compact?<div className="if-title"><h2><Sparkles size={23}/>作品广场</h2>
   <a href={base}>全部灵感 <ArrowRight size={16}/></a></div>:<>
   <div className="if-controls">
    <div className="if-tabs" role="group" aria-label="内容形式">
     {['','AI 作品','AI 用法','互动作品','AI 工作流'].map(key=><button key={key} aria-pressed={format===key} onClick={()=>{setFormat(key);setReuse('');setLimit(batch)}}>{key||'全部'}</button>)}
    </div>
    <label className="if-search"><Search size={17}/><input type="search" aria-label="搜索社区" placeholder="搜作品、作者或工具" value={query} onChange={e=>{setQuery(e.target.value);setLimit(batch)}}/></label>
    <button className="if-fav" aria-pressed={savedOnly} onClick={()=>switchView(savedOnly?'all':'saved')}><Bookmark size={16}/>我的收藏 {known(saved).length}</button>
   </div>
   <div className="if-filters">
    <div className="if-scenes" role="group" aria-label="使用场景">
     {['',...scenes].map(key=><button key={key} aria-pressed={scene===key} onClick={()=>{setScene(key);setLimit(batch)}}>{key||'全部场景'}</button>)}
    </div>
    <select aria-label="复用方式" value={reuse} onChange={e=>{setReuse(e.target.value);setLimit(batch)}}>
     <option value="">全部复用方式</option>
     {[...new Set(collection.filter(i=>!format||i.format===format).map(i=>i.reuse))].map(value=><option key={value}>{value}</option>)}
    </select>
    <button className="if-dice" disabled={!matches.length} onClick={random}><Dices size={18}/>给我点灵感</button>
   </div>
   {view!=='all'&&<div className="if-list">
    <strong>{savedOnly?'我的收藏':curated?.name||'分享的灵感合集'} · {matches.length}</strong>
    {matches.length>0&&<>
     <button onClick={()=>copy(absolute(base+'?list='+matches.map(i=>i.id).join(',')),'已复制合集链接')}><Link2 size={16}/>分享当前合集</button>
     <button onClick={exportList}><Download size={16}/>导出 Markdown</button>
    </>}
    <button onClick={()=>switchView('all')}>全部灵感 →</button>
    {savedOnly&&<small>收藏保存在当前浏览器。分享链接只包含当前筛选出的作品编号。</small>}
   </div>}
   {!matches.length&&<div className="if-empty"><h3>{!collection.length?(savedOnly?'还没有收藏':'合集里没有可用的作品'):'没找到匹配的灵感'}</h3>
    <p>{!collection.length?'点击作品上的书签，就可以留到下次再看。':'试试其他关键词，或清除筛选。'}</p>
    <button className="btn" onClick={()=>collection.length?reset():switchView('all')}>{collection.length?'清除筛选':'去逛逛'}</button></div>}
  </>}
  {volatile&&<p role="status">浏览器存储不可用，收藏仅在本页有效，请及时导出。</p>}
  <div className="if-grid">
   {matches.map((i,index)=>{
    const marked=saved.includes(i.id);
    return <article key={i.id} data-id={i.id} hidden={index>=limit}>
     {i.image&&!failed.includes(i.id)&&<a className="if-image" href={i.link}>
      <img src={i.image} alt={i.title+' · 来源配图'} data-glass-skip="" referrerPolicy="no-referrer" loading={index<4?'eager':'lazy'} onError={()=>setFailed(old=>old.concat(i.id))} ref={img=>{if(img?.complete&&!img.naturalWidth)img.hidden=true}}/>
     </a>}
     <button className="if-save" aria-label={(marked?'取消收藏':'收藏')+i.title} aria-pressed={marked} onClick={()=>toggle(i)}>
      <Bookmark size={17} fill={marked?'currentColor':'none'}/>
     </button>
     <div className="if-body">
      <small>{i.reuse==='在线体验'?<a className="if-try" href={i.resource} target="_blank" rel="noopener">在线体验 ↗</a>:i.reuse} · {i.format==='AI 作品'?i.tool:i.source}</small>
      <h3><a href={i.link}>{i.title}</a></h3>
      <a className="if-author" title={i.author+' · '+i.label} href={i.original} target="_blank" rel="noopener"><span>@{i.author}</span> <ArrowUpRight size={13}/></a>
      <p>{i.note&&i.note+' · '}{i.description}</p>
     </div>
     <div className="if-actions">
      <button onClick={()=>open(i)}><WandSparkles size={15}/>改成我的</button>
      <button onClick={()=>copy(i.task,'指令已复制，粘贴给 AI 即可使用',i.id)}>{copied===i.id?<><Check size={15}/>已复制</>:<><Copy size={15}/>拿走指令</>}</button>
     </div>
    </article>
   })}
  </div>
  {!compact&&matches.length>limit&&<button className="if-more" onClick={()=>setLimit(limit+batch)}>查看更多 · {limit} / {matches.length}</button>}
  {view==='all'&&<nav className="if-collections" aria-label="主题合集">
   <strong>主题合集</strong>
   {collections.map(c=><a key={c.name} href={base+'?list='+c.ids.join(',')}>{c.name} <ArrowRight size={14}/></a>)}
  </nav>}
  {!current&&feedback}
  <dialog ref={modal} className="if-remix" aria-label="改成我的" onClose={()=>{setCurrent(undefined);setNotice('');setManual('')}} onClick={e=>{if(e.target===e.currentTarget)modal.current?.close()}}>
   {current&&<div className="if-dialog">
    <div className="if-line"><small>{current.reuse} · {current.kind}</small><button aria-label="关闭" onClick={()=>modal.current?.close()}><X size={20}/></button></div>
    <h2>{current.title}</h2>
    <p>原作者 @{current.author}　<a href={current.original} target="_blank" rel="noopener">{current.label} ↗</a></p>
    <p>{current.description}</p>
    <label>想把它改成什么？
     <textarea value={idea} onChange={e=>{setIdea(e.target.value);setCopied('');setManual('')}} placeholder={current.format==='互动作品'?'例如，做成朋友生日当天可以打开的互动贺卡':'例如，把我的旅行日记改成三篇周末出游攻略'}/>
    </label>
    <details><summary>预览完整指令</summary><pre>{task}</pre></details>
    <div className="if-line">
     <button className="btn" onClick={()=>copy(task,'已复制，粘贴给 AI 即可使用','remix')}><Copy size={16}/>{copied==='remix'?'已复制':idea.trim()?'复制改编指令':'拿走指令'}</button>
     <button onClick={()=>toggle(current)}><Bookmark size={16}/>{saved.includes(current.id)?'已收藏':'收藏'}</button>
     <a href={current.link}>详细步骤 →</a>
    </div>
    <div className="if-foot"><a href={current.resource} target="_blank" rel="noopener">{current.format==='AI 用法'?'示例存档':current.tool} ↗</a>
     {current.imageSource&&<a href={current.imageSource} target="_blank" rel="noopener">图源 ↗</a>}
     <a href={submission} target="_blank" rel="noopener">分享我的版本 ↗</a>
    </div>
    {feedback}
   </div>}
  </dialog>
 </div>
}
