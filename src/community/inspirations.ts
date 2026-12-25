import {issueDraft,url} from '../data';
import {projects} from '../projects';
import {workflows} from '../workflows.mjs';
import {coverFor} from '../workflow-covers.mjs';
import {handoff} from '../handoff.mjs';
import {sourceType} from '../solutions.mjs';
import {showcase,makeBrief} from './showcase.mjs';

const themes:Record<string,string[]>={
 '生活':['stars','pearls','bbq','TravelMilkyFrog','SBTI','market','CuTi','shushu','wiki'],
 '创意设计':['6AF4DstEm8VTOebm','MeetVerity','stars','MemeMash','storyboard','article-cards','wechat-draft','lineage-forest','rhythm-vocaloid'],
 '学习':['english','lineage-forest','exponential-fist','market','video-notes','wiki','rss','storyboard'],
 '自媒体':['serial','storyboard','wechat-draft','xhs-series','article-cards','rss','video-notes','project-neko','GameHub','toytoy'],
 '办公':['inbox','meeting-tasks','wiki','rss','video-notes'],
 '好玩':projects.filter(p=>!['lineage-forest','english','toytoy','project-neko','shushu'].includes(p.id)).map(p=>p.id)
};
export const scenes=[...new Set([...Object.keys(themes),...showcase.flatMap(item=>item.tags)])];
const tags=(id:string)=>Object.keys(themes).filter(s=>themes[s].includes(id));

const works=projects.map(p=>({
 id:p.id,title:p.title,author:p.author,format:'互动作品',kind:p.category,source:p.platform,
 image:p.image,imageSource:p.imageSource,original:p.links[0][1],label:p.links[0][0].replace('Toy 原作','体验原作'),
 link:url('projects/'+p.id+'/'),description:p.prototype+'。',tags:tags(p.id),task:p.task,
 note:'改编点子',resource:p.kit.href,tool:p.kit.name,reuse:'参考改编'
}));
const flows=workflows.map(w=>{
 const cover=coverFor(w);
 return {
  id:w.id,title:w.title,author:w.author,format:'AI 工作流',kind:w.category,source:sourceType(w),
  image:cover?.src,imageSource:cover?.source,original:w.links[0][1],label:'查看原文',
  link:url('workflows/'+w.id+'/'),description:w.about,tags:tags(w.id),task:handoff(w),
  note:'可以拿来做',resource:w.links[0][1],tool:w.tool,reuse:'跟做工作流'
 };
});
const featured=['pearls','article-cards','stars','MemeMash','video-notes','SBTI','market','storyboard','6AF4DstEm8VTOebm','rss','rhythm-vocaloid','wechat-draft','lineage-forest','serial','TravelMilkyFrog','meeting-tasks','english','wiki','project-neko','xhs-series','inbox'];
const additions=showcase.map(item=>({
 ...item,kind:item.format,label:item.format==='AI 用法'?'原帖':'原始出处',
 link:url('ideas/'+item.id+'/'),note:'',task:makeBrief(item)
}));
featured.unshift('lofi','magnets','animate','seasons','qr','word-sheet','opera','idphoto',
 'street','trellis','machine','lunch','room','bird','tiny-room','piano','flavour','restore','info',
 'photos','slides','quickdraw','erase','comic','parts','translate','box','draw','tutor','onepage',
 'video','paper-diagram','book','virtual','enlarge','pdfcraft');
const all=[...additions,...works,...flows];
const order=(id:string)=>featured.includes(id)?featured.indexOf(id):featured.length;
export const inspirations=all.sort((a,b)=>order(a.id)-order(b.id));
export type Inspiration=typeof inspirations[number];

export const submitWork=issueDraft('[灵感社区] 分享作品','作品名称与作者\n\n可访问的原作或演示链接\n\n我用 AI 做了什么，哪些步骤值得借鉴\n\n引用来源与授权范围\n\n可供复用的指令、代码或工作流（可选）');
export const challenge=issueDraft('[灵感挑战] 给朋友做一份互动礼物','作品名称与作者\n\n可公开的体验链接\n\n我用 AI 做了什么，如何互动\n\n灵感出处与素材授权\n\n如何改成自己的版本\n\n请用虚构信息替换朋友的真实姓名、照片与私密留言。');
