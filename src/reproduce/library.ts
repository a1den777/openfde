import {projects} from './projects.mjs';
import {validate,requestFor} from './engine.mjs';
import {showcase} from '../community/showcase.mjs';
import {workflows} from '../workflows.mjs';
import {coverFor} from '../workflow-covers.mjs';
const notes:Record<string,string>={
 travel:'三站都保留了原来的地点。第二张把「翻到一本手绘地图」改写成了「藏于书页之间」，后半句是模型的想象。',
 shots:'镜号和车票出现顺序正确。第一格多出一只行李箱，第二格的景别写近景，描述却写了特写。交给画师前要统一。',
 chapters:'四个时间点和编号 00127 都保留了。第二章的标题超过了要求的十个字，可以改成「订单号设为文本」。',
 inquiries:'前两次分别出现跟进项和草稿留空。增加示例和长度要求后，四封信均有结果，系统通知也未拟稿。两条询价用了相同话术，帆布袋应追问克重，胸牌应先问数量。',
 timeline:'四个日期顺序正确，试用的 8 人和独立完成的 6 人没有混淆。「功能增强」太笼统，可以改成「增加场景筛选」。'
};
const results=import.meta.glob('./results/*.json',{eager:true,import:'default'});
export const library=projects.map(p=>{
 const record=results['./results/'+p.id+'.json'] as {input:string;answer:string;rows:string[][];prompt:string;model:string;engine:string;ranAt:string;seconds:number;loadSeconds:number;inputTokens:number;outputTokens:number};
 if(record.input!==p.sample||record.prompt!==requestFor(p,p.sample).prompt||JSON.stringify(validate(p,p.sample,record.answer))!==JSON.stringify(record.rows))throw Error('请重新实测 '+p.id);
 const idea=showcase.find(w=>w.id===p.origin);
 const image=idea?.image||coverFor(workflows.find(w=>w.id===p.origin))?.src;
 return {p,record,image,originPath:(idea?'ideas/':'workflows/')+p.origin+'/',note:notes[p.id]};
});
