import {ventures} from './ventures.mjs';
import {projects} from './reproduce/projects.mjs';
import {url,research} from './data';
import {resources,resourceKeywords} from './resources.mjs';
import {workflows} from './workflows.mjs';
import {searchText} from './solutions.mjs';
import {topics} from './community/topics.mjs';
import {collections} from './community/collections';
import {showcase} from './community/showcase.mjs';
import {platforms,materials} from './interactive';

import {opportunities} from './opportunities';
import {popular} from './popular.mjs';

export const results=[
 ['创业','AI 创业案例研究与实践',url('interactive/'),'OPC 创业 一人公司 创业方向 独立开发者 个人 AI 创业 互动创作 开源模板 分发渠道 平台入口 选题灵感 赚钱 变现'],
 ['复现','实践工具 · AI 工作流实测',url('reproduce/'),'复现库 实测 离线 复现包'],
 ...projects.map(p=>['复现',p.title,url('reproduce/'+p.id+'/'),[p.topic,p.short,p.author,p.source,p.summary,p.format,'复现包 实测'].join(' ')]),
 ...workflows.map(w=>['方案',w.title,url('workflows/'+w.id+'/'),searchText(w)]),
 ['研究',research,url('research/'),'招聘 求职 业务建模 岗位 制造业 云厂商 FDE 职业'],
 ['方案','AI 工作流',url('workflows/'),'工作流 OPC 个人提效 存量内容 工具 作者 一人公司'],
 ['灵感','作品广场',url('community/'),'灵感社区 改编 二创 复用 挑战 收藏 发现 分享 投稿 推荐'],
 ['灵感','我的收藏',url('community/?saved=1'),'导出 分享 合集 灵感清单'],
 ...showcase.map(item=>['灵感',item.title,url('ideas/'+item.id+'/'),[item.format,item.author,item.tool,item.reuse,...item.tags,item.description].join(' ')]),
 ...collections.map(c=>['灵感',c.name,url('community/?list='+c.ids.join(',')),'主题合集 灵感推荐']),
 ['机会','机会广场',url('opportunities/'),'公开需求 外包 创作激励 合作'],
 ...opportunities.map(o=>['机会',o.title,url('opportunities/#'+o.id),[o.category,o.source,o.type,o.body].join(' ')]),
 ...topics.map(t=>['讨论',t.title,url('research/#'+t.id),[t.tag,...t.tags,t.body].join(' ')]),
 ['创作','热门项目',url('interactive/#popular'),'热门作品库 原作者 变现 热度 奖金 获奖记录'],
 ...platforms.map(p=>['创作',p.name,url('interactive/#'+p.id),[p.search,p.tags,p.example[0],'互动创作 资源库',...p.links.map(([title])=>title)].join(' ')]),
 ...popular.map(p=>['创作',p.title,url('projects/'+p.id+'/'),[p.author,p.platform,p.proof,p.award,'OPC 互动应用'].join(' ')]),
 ...ventures.map(v=>['创业',v.title,url('ventures/'+v.id+'/'),[v.topic,v.author,v.name,v.keywords,v.evidence,v.teaser,'创业案例 变现 收费 成本 获客'].join(' ')]),
 ...materials.map(m=>['创作',m.name+'的三种互动玩法',url('interactive/#'+m.id),'创作灵感 '+Object.values(m.ideas).flat().join(' ')]),
 ['资源','资源导航',url('resources/'),'网站索引 网站导航 常用网站'],
 ...resources.flatMap(g=>g.sites.map(site=>['资源',site.name,site.link,resourceKeywords(g,site)])),
 ['讨论','关于 OpenFDE 与参与共建',url('about/'),'贡献 投稿']
];
