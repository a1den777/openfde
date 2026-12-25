import {useEffect,useRef,useState,type ReactNode} from 'react'
import {BookOpen,Box,BriefcaseBusiness,Download,FileJson,Images,LayoutGrid,Library,Scissors,Search,Users,Workflow} from 'lucide-react'
import {GlassLens} from './liquid-glass/glass-lens'

const icons: Record<string,typeof BookOpen> = {'':LayoutGrid,'小说创作':BookOpen,'图文发布':Images,'内容再创作':Scissors,'业务自动化':BriefcaseBusiness,'知识整理':Library}
const views = [
  {value:'flows',label:'方案',icon:Workflow},
  {value:'tools',label:'工具',icon:Box},
  {value:'people',label:'创作者',icon:Users}
]

type Option = {value:string; label:string; icon:typeof BookOpen; count?:number}

function LensSelector({options,value,select,category=false}:{
  options:Option[]; value:string; select:(next:string)=>void; category?:boolean
}) {
  const [grid,setGrid]=useState(false)
  const selected=options.findIndex(o=>o.value===value)
  useEffect(()=>{
    if(!category)return
    const narrow=matchMedia('(max-width:680px)')
    const resize=()=>setGrid(narrow.matches)
    resize()
    narrow.addEventListener('change',resize)
    return ()=>narrow.removeEventListener('change',resize)
  },[category])
  return <div className={category?'categories':'modes'} data-glass-host=""
    role="radiogroup" aria-label={category?'使用场景':'浏览方式'}>
    {grid?<span aria-hidden className="grid-selection" style={{
      translate:`calc(${selected%3} * (100% + 7px)) calc(${Math.floor(selected/3)} * (100% + 7px))`
    }}/>:<GlassLens value={value}/>}
    {options.map(({value:key,label,icon:Icon,count},index)=>{
      const active=value===key
      return <button key={key} type="button" role="radio" aria-checked={active} tabIndex={active?0:-1}
        data-group={category?key:undefined} data-mode={category?undefined:key}
        onClick={()=>select(key)}
        onKeyDown={e=>{
          const offset:Record<string,number>={ArrowLeft:-1,ArrowRight:1,ArrowUp:grid?-3:-1,ArrowDown:grid?3:1}
          if(!(e.key in offset))return
          e.preventDefault()
          const next=(index+offset[e.key]+options.length)%options.length
          e.currentTarget.parentElement!.querySelectorAll('button')[next].focus()
          select(options[next].value)
        }}>
        {active&&<span aria-hidden data-glass-highlight=""/>}
        <Icon size={17}/><span>{label}</span>{count!==undefined&&<small>{count}</small>}
      </button>
    })}
  </div>
}

type Props = {formats:string[]; groups:{name:string;count:number}[]; pack:string; index:string; children:ReactNode}

export default function WorkflowLibrary({formats,groups,pack,index,children}:Props){
  const [view,setView]=useState('flows')
  const [group,setGroup]=useState('')
  const [query,setQuery]=useState('')
  const [format,setFormat]=useState('')
  const [counts,setCounts]=useState(groups)
  const root=useRef<HTMLDivElement>(null)
  const options=[{name:'',count:counts.reduce((sum,g)=>sum+g.count,0)},...counts]
    .map(({name,count})=>({value:name,label:name||'全部',icon:icons[name]||Workflow,count}))
  useEffect(()=>{
    function sync(){
      const tab=location.hash.slice(1)
      setView(views.some(v=>v.value===tab)?tab:'flows')
      const params=new URLSearchParams(location.search)
      const requested=params.get('category')
      setQuery(params.get('q')||'')
      setFormat(formats.find(f=>params.get('format')===f)||'')
      setGroup(groups.find(g=>g.name===requested)?.name||'')
    }
    sync()
    window.addEventListener('hashchange',sync)
    window.addEventListener('popstate',sync)
    return ()=>{
      window.removeEventListener('hashchange',sync)
      window.removeEventListener('popstate',sync)
    }
  },[groups,formats])
  useEffect(()=>{
    // Astro keeps the full cards in static HTML, including source links and download actions.
    const terms=query.trim().toLowerCase().split(/\s+/)
    const sections=root.current!.querySelectorAll<HTMLElement>('[data-category]')
    setCounts(Array.from(sections,section=>{
      const name=section.dataset.category!
      let count=0
      section.querySelectorAll<HTMLElement>('article').forEach(card=>{
        card.hidden=!!(format&&card.dataset.format!==format)||!terms.every(t=>card.dataset.entry!.includes(t))
        if(!card.hidden)count++
      })
      section.hidden=!!(group&&group!==name)||!count
      return {name,count}
    }))
  },[group,query,format])
  function filter(name:string,kind:string,text:string){
    const url=new URL(location.href)
    for(const [key,value] of Object.entries({category:name,format:kind,q:text})){
      if(value)url.searchParams.set(key,value)
      else url.searchParams.delete(key)
    }
    history.replaceState(null,'',url)
    setGroup(name)
    setFormat(kind)
    setQuery(text)
    if(root.current!.getBoundingClientRect().top<0)root.current!.scrollIntoView()
  }
  const total=options.find(o=>o.value===group)?.count??0
  const reset=()=>filter('','','')
  return <>
    <div className="toolbar">
      <div>
        <h1>AI 工作流</h1>
        <p className="catalog-intro">预览输入和产出，点「交给 AI」复制任务书。</p>
      </div>
      <div className="controls">
        <LensSelector options={views} value={view} select={key=>{location.hash=key}}/>
        <label><Search size={17}/><input type="search" aria-label="查找方案" placeholder="搜工具、作者或素材" value={query} onChange={e=>filter(group,format,e.target.value)}/></label>
      </div>
    </div>
    <div className="catalog">
      <aside>
        <div className="caption">使用场景</div>
        <LensSelector category options={options} value={group} select={key=>filter(key,format,query)}/>
        <div className="pack">
          <a href={pack} download="OpenFDE-AI工作流.md"><Download size={16}/>下载方案合集</a>
          <a href={index}><FileJson size={16}/>AI 方案索引</a>
        </div>
      </aside>
      <div id="collection" ref={root} data-view={view}>
        <div className="results-info">
          <span aria-live="polite">共 {total} 个方案{(group||format||query)&&<button onClick={reset}>清除筛选</button>}</span>
          <label className="format-label"><span>原始资料</span>
           <select aria-label="资料类型" value={format} onChange={e=>filter(group,e.target.value,query)}>
            <option value="">全部类型</option>
            {formats.map(f=><option key={f}>{f}</option>)}
           </select>
          </label>
        </div>
        {children}
        {!total&&<div id="nothing">没有匹配的方案。<button onClick={reset}>重置筛选</button></div>}
      </div>
    </div>
  </>
}
