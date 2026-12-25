import {workflows} from '../../../workflows.mjs';
import {handoff} from '../../../handoff.mjs';
export function getStaticPaths(){
 return workflows.map(item=>({params:{id:item.id},props:{item}}));
}
export function GET({props}){
 return new Response(handoff(props.item),{headers:{'Content-Type':'text/markdown; charset=utf-8'}});
}
