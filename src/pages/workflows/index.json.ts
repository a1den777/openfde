import {sourceType,status} from '../../solutions.mjs';
import {workflows} from '../../workflows.mjs';
import {url} from '../../data';
export function GET({site}){
 const entries=workflows.map(w=>{
  const path='workflows/'+w.id+'/';
  return {id:w.id,title:w.title,category:w.category,format:sourceType(w),status,tool:w.tool,author:w.author,skills:w.skills||[],
    input:w.chain[0],output:w.chain[2],sources:w.links.map(([label,href])=>({label,href})),
    page:new URL(url(path),site).href,task:new URL(url(path+'task.md'),site).href};
 });
 return Response.json({project:'OpenFDE',version:1,workflows:entries});
}
