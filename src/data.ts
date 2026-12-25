export const url=(path='')=>import.meta.env.BASE_URL.replace(/\/$/,'')+'/'+path;
export const communityLink=import.meta.env.PUBLIC_COMMUNITY_URL || '';
export const repo=import.meta.env.PROJECT_REPO ? 'https://github.com/'+import.meta.env.PROJECT_REPO : '';
export const research='从制造业到云厂商，国内外都在招什么样的 FDE？';
export const nav=[['','发现'],['interactive/','AI 创业'],['community/','作品广场'],['reproduce/','实践工具'],['research/','FDE 观察'],['resources/','资源导航']];
export const issues=(repo||'https://github.com/a1den777/openfde')+'/issues';
export const issueDraft=(title:string,body:string)=>issues+'/new?'+new URLSearchParams({title,body:body+'\n\n请仅填写可以公开的内容，提交前移除客户信息和密钥。'});
