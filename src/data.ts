export const url=(path='')=>import.meta.env.BASE_URL.replace(/\/$/,'')+'/'+path;
export const communityLink=import.meta.env.PUBLIC_COMMUNITY_URL || '';
export const repo=import.meta.env.PROJECT_REPO ? 'https://github.com/'+import.meta.env.PROJECT_REPO : '';
export const cases=[
 {id:'anker',shortTitle:'安克创新的多语言 AI 客服',company:'安克创新',industry:'跨境电商',title:'安克创新如何用 AI 处理多语言客服邮件？',tags:['智能客服','Agent','知识库'],description:'从一封售后邮件出发，拆解知识检索、系统操作和人工接管的边界。',source:'https://www.feishu.cn/content/wechat_post_5510',via:'安克创新 CEO 阳萌的公开分享 · 飞书'},
 {id:'guangzhou',shortTitle:'广州酒家的分钟级团购报价',company:'广州酒家',industry:'食品零售',title:'广州酒家如何把团购报价缩短到一分钟？',tags:['自动报价','工作流','飞书'],description:'在客户的一句询价和最终报价之间，哪些判断交给模型，哪些交给规则？',source:'https://www.feishu.cn/customers/guangzhourestaurant_ai_case',via:'广州酒家客户案例 · 飞书'},
 {id:'riyue',shortTitle:'日月重工的车间库存管理',company:'日月重工',industry:'工业制造',title:'日月重工如何让车间库存跨部门可见？',tags:['库存管理','业务建模','多维表格'],description:'从石墨冷铁的重复采购看，为什么要先统一出入库记录和物料状态。',source:'https://base.feishu.cn/academy/user-cases/riyuezhonggong',via:'日月重工客户实践 · 飞书多维表格'}
];
export const research='从制造业到云厂商，国内外都在招什么样的 FDE？';
export const nav=[['','首页'],['community/','社区'],['cases/','案例库'],['workflows/','AI 工作流'],['research/','研究'],['resources/','资源导航'],['about/','关于']];
export const resources=[
 {group:'岗位与行业',links:[
 ['人人都是 FDE','国内岗位与实习机会，从这里跳转到招聘原文。','https://www.woshifde.com/jobs'],
 ['FDE Times','中文行业资讯、全球招聘趋势与求职指南。','https://fdetimes.net/zh/'],
 ['FDE Jobs Board','按地区和技术方向浏览海外岗位。','https://fdejobsboard.com/'],
 ['FDE Atlas','按公司检索从业者访谈、工程实践与职业经验。','https://fde.beauty/cases/']]},
 {group:'案例与开源方案',links:[
 ['飞书客户实践','从国内零售、制造等行业的实际业务流程中寻找选题。','https://base.feishu.cn/academy/user-cases'],
 ['OpenAI Customer Service Demo','用航空客服示例理解请求分发和多个智能体之间的交接。','https://github.com/openai/openai-cs-agents-demo'],
 ['Dify','可视化工作流与 AI 应用开发，适合验证流程原型。','https://github.com/langgenius/dify'],
 ['RAGFlow','探索文档解析、索引和知识检索的开源实现。','https://github.com/infiniflow/ragflow'],
 ['Chatwoot','查看多渠道客服系统怎样组织会话和分配工单。','https://github.com/chatwoot/chatwoot']]}
];
