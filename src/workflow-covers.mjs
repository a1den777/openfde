// 只引用来源页公开的原图或分享图。没有适用图片时保留文字卡片。
export const workflowCovers = {
 'serial': {
  label:'武行 · GitHub 项目分享图',
  src:'https://opengraph.githubassets.com/b1966dc4f74ff0bc3d4832f58052f0d0b126a852699f645ca3cf9df4ccd2606c/AIGCwuhang/wuhang-novel-skill',
 },
 'storyboard': {
  label:'Shun1989 · GitHub 项目分享图',
  src:'https://opengraph.githubassets.com/ac372b2c342739cd5d307983856cb4f34b7eda6a226c261cddeaae5822f01587/Shun1989/ai-manga-drama-guide',
 },
 'wechat-draft': {
  label:'宝玉 · 觉醒 AI 知识库转载配图',
  src:'https://www.jxxy.net/ai/media/articles/dotey-2011907793520116215/media_b9_p1.jpg',
  sourceHost:'www.jxxy.net',
 },
 'xhs-series': {
  label:'lvecho · GitHub 项目分享图',
  src:'https://opengraph.githubassets.com/c2f765ee2e58c6a0fdfa13cfef7dd879f99b007caedd4beeec72ae0fa324ddb6/lvecho/workbuddy-xhs-skills',
 },
 'article-cards': {
  label:'宝玉 · 小红书图文样例',
  src:'https://raw.githubusercontent.com/JimLiu/baoyu-skills/main/screenshots/xhs-images-styles/fresh.webp',
 },
 'video-notes': {
  label:'BiliNote · 项目截图',
  src:'https://raw.githubusercontent.com/JefferyHcool/BiliNote/master/doc/image.png',
 },
 'meeting-tasks': {
  label:'飞书 · 原文配图',
  src:'https://p1-hera.feishucdn.com/tos-cn-i-jbbdkfciu3/c108204094ee47babab233542b773e2c.png~tplv-jbbdkfciu3-png:0:0.png',
 },
 'inbox': {
  label:'n8n · 官网分享图',
  src:'https://n8n.io/n8n-og-image.png',
 },
 'rss': {
  label:'AI Daily Digest · 项目概览',
  src:'https://raw.githubusercontent.com/vigorX777/ai-daily-digest/main/assets/overview.png',
 },
};

export function coverFor(item){
 const cover=workflowCovers[item.id];
 if(!cover)return;
 const source=cover.sourceHost?item.links.find(([,link])=>new URL(link).hostname===cover.sourceHost):item.links[0];
 if(source)return {...cover,source:source[1]};
}
