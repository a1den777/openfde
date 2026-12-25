// Classify the source material, not the generated Markdown task (available for every entry).
export function sourceType(w){
 if(w.skills?.length)return 'Skill';
 if(w.links[0][1].startsWith('https://github.com/'))return 'GitHub 项目';
 if(w.links[0][1].startsWith('https://n8n.io/'))return '工作流模板';
 return '实践文章';
}

export function searchText(w){
 return [w.category,w.role,w.tool,w.author,w.account,w.title,sourceType(w),...(w.skills||[]),...w.chain,
   w.about,w.reference,w.id==='wechat-draft'?'公众号配图':'',...w.links.map(([label])=>label)].join(' ').toLowerCase();
}

export const featuredIds=['wechat-draft','meeting-tasks','rss'];
export const status='已收录 · 待复现';
