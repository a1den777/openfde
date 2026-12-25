import {useEffect, useMemo, useRef, useState} from 'react'
import {Blocks, BookOpen, Boxes, Compass, Github, Menu, Search, Users, X} from 'lucide-react'
import {GlassButtonGroup, GlassButtonGroupItem} from './liquid-glass/glass-button-group'
import {GlassMenu, GlassMenuContent, GlassMenuItem, GlassMenuTrigger} from './liquid-glass/glass-menu'
import {GlassSearch} from './liquid-glass/glass-search'

type Props = {
  logo: string
  join: string
  links: {href:string; label:string; active:boolean}[]
  results: string[][]
}

function searchLayers(results:string[][]) {
  const groups = [
    {label:'实践工具', icon:<Boxes/>, values:['复现']},
    {label:'作品广场', icon:<BookOpen/>, values:['灵感']},
    {label:'AI 工作流', icon:<Boxes/>, values:['方案']},
    {label:'AI 创业', icon:<Blocks/>, values:['创业','创作']},
    {label:'机会广场', icon:<Compass/>, values:['机会']},
    {label:'讨论与研究', icon:<Users/>, values:['讨论','研究']},
    {label:'资源', icon:<Compass/>, values:['资源']}
  ]
  return groups.map(group=>{
    const items=results.filter(([type])=>group.values.includes(type))
      .map(([type,label,value,terms])=>({label,value,keywords:[type+' '+terms]}))
    return {
      value:group.label, label:group.label, icon:group.icon, items,
      async search(query:string){
        const words=query.trim().toLowerCase().split(/\s+/)
        if(words.length<2)return []
        return items.filter(item=>words.every(word=>(item.label+' '+item.keywords[0]).toLowerCase().includes(word)))
      }
    }
  })
}

export default function SiteHeader({logo,join,links,results}:Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [searching,setSearching]=useState(false)
  const [mac,setMac]=useState(false)
  const [menu,setMenu]=useState(false)
  const layers=useMemo(()=>searchLayers(results),[results])

  function openSearch(){
    setMenu(false)
    setSearching(true)
    dialog.current?.showModal()
    dialog.current?.querySelector('input')?.select()
  }
  useEffect(()=>{
    setMac(navigator.platform.includes('Mac'))
    function shortcut(e:KeyboardEvent){
      if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
        e.preventDefault()
        openSearch()
      }
    }
    document.addEventListener('keydown',shortcut)
    return ()=>document.removeEventListener('keydown',shortcut)
  },[])
  useEffect(()=>{
    if(searching) dialog.current?.querySelector('input')?.focus()
  },[searching])

  return <>
    <div className="wrap bar">
      <a className="brand" href={links[0].href}><img src={logo} width="34" height="34" alt=""/>OpenFDE</a>
      <nav aria-label="主导航">
        <GlassButtonGroup aria-label="站点栏目" material="clear" tint={0.76} className="nav-glass" size="lg">
          {links.map(link=><GlassButtonGroupItem key={link.href} asChild>
            <a href={link.href} aria-current={link.active?'page':undefined}>{link.label}</a>
          </GlassButtonGroupItem>)}
        </GlassButtonGroup>
      </nav>
      <div className="tools">
        <button className="search" aria-label="搜索站内内容" onClick={openSearch}><Search size={18}/><kbd>{mac?'⌘ K':'Ctrl K'}</kbd></button>
        <a className="join" href={join}><Github size={17} fill="currentColor"/>参与共建</a>
        <div className="mobile-nav">
          <GlassMenu open={menu} onOpenChange={setMenu} tempo="quick">
            <GlassMenuTrigger id="burger" aria-label="切换导航"><Menu/></GlassMenuTrigger>
            <GlassMenuContent align="end" className="site-menu">
              {links.map(link=><GlassMenuItem key={link.href} onSelect={()=>location.assign(link.href)}>
                <span aria-current={link.active?'page':undefined}>{link.label}</span>
              </GlassMenuItem>)}
            </GlassMenuContent>
          </GlassMenu>
        </div>
      </div>
    </div>
    <dialog ref={dialog} aria-label="搜索" className="site-search"
      onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close()}}
      onClose={()=>setSearching(false)}>
      {searching&&<>
        <GlassSearch label="搜索关键词" placeholder="搜索灵感、项目、工作流和机会" layers={layers}
          className="site-field" tempo="quick" tint={0.95} arrive layersAfter={650}
          empty="没有匹配的内容，试试「小说」或「图文」。"
          onAction={item=>location.assign(item.value)}/>
        <button className="close-search" aria-label="关闭搜索" onClick={()=>dialog.current?.close()}><X size={18}/></button>
      </>}
    </dialog>
  </>
}
