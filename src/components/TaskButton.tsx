import {useEffect,useRef,useState} from 'react'
import {Download} from 'lucide-react'
import {GlassActionButton} from './liquid-glass/glass-action-button'
import {GlassToaster,toast} from './liquid-glass/glass-toast'
import {withMaterial} from '../handoff.mjs'

export function TaskNotifications(){
  return <GlassToaster side="bottom" align="center" gather={false} maxVisible={1}
    title="复制记录" aria-label="操作提示" labels={{less:'收起',clear:'清空'}}/>
}

type Props={task:string;download?:string;filename:string}
export default function TaskButton({task,download,filename}:Props){
  const [manual,setManual]=useState('')
  const [hasInput,setHasInput]=useState(false)
  const [revision,setRevision]=useState(0)
  const box=useRef<HTMLTextAreaElement>(null)
  useEffect(()=>{
    if(!download)return
    const input=document.querySelector<HTMLTextAreaElement>('#materials')!
    function refresh(){
      setHasInput(Boolean(input.value.trim()))
      setRevision(n=>n+1)
      setManual('')
    }
    refresh()
    input.addEventListener('input',refresh)
    return ()=>input.removeEventListener('input',refresh)
  },[download])
  useEffect(()=>{if(manual)box.current?.select()},[manual])

  async function copy(){
    const value=download?document.querySelector<HTMLTextAreaElement>('#materials')?.value:undefined
    const output=withMaterial(task,value,value===document.querySelector('.example p')?.textContent)
    try{
      await navigator.clipboard.writeText(output)
    }catch(error){
      setManual(output)
      throw error
    }
    setManual('')
    toast.success('指令已复制',{description:'粘贴到你常用的 AI 助手即可使用。'})
  }
  return <div className={download?'handoff detail':'handoff'}>
    <GlassActionButton type="button" data-task="" title="复制包含步骤、要求和出处的完整指令"
      size={download?'lg':'sm'} className="task-button" material="tinted"
      onAction={copy} resetKey={revision} resetAfter={2100}
      pendingLabel="复制中" successLabel="已复制" errorLabel="手动复制">
      {hasInput?'连同素材交给 AI':'交给 AI'}
    </GlassActionButton>
    {download&&<a href={download} download={filename}><Download size={15}/>下载任务书</a>}
    {manual&&<textarea ref={box} readOnly value={manual} rows={6} aria-label="请手动复制完整任务"/>}
  </div>
}
