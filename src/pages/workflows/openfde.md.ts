import {guide,workflows} from '../../workflows.mjs';
export function GET(){
 return new Response(workflows.map(guide).join('\n\n---\n\n'),{headers:{'Content-Type':'text/markdown; charset=utf-8'}});
}
