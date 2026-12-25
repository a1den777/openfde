import {seconds} from './engine.mjs';
const html=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const md=s=>html(s).replace(/[\\[\]()*_#\`~!|]/g,'\\$&');
const csv=s=>'"'+(/^[=+\-@＝＋－＠]/u.test(s)?"'":'')+s.replaceAll('"','""')+'"';
export function jump(video,key){
 if(!video.trim())return '';
 const m=video.trim().match(/^https:\/\/(?:www\.)?bilibili\.com\/video\/(BV[a-zA-Z0-9]{10})\/?(?:\?[^#\s]*)?(?:#\S*)?$/);
 if(!m)throw Error('请填入完整的 https://www.bilibili.com/video/BV… 地址，或留空。');
 const part=new URL(video.trim()).searchParams.get('p');
 return 'https://www.bilibili.com/video/'+m[1]+'/?'+(/^[1-9]\d*$/.test(part)?'p='+part+'&':'')+'t='+seconds(key);
}
export function artifact(project,rows,video=''){
 const file=(ext,type,text)=>({name:project.id+'.'+ext,type:type+';charset=utf-8',text});
 if(project.id==='travel'){
  const tickets=rows.map(([place,title,desc],i)=>'<article><b>NO. '+String(i+1).padStart(2,'0')+'</b><section><small>'+html(place)+'</small><h2>'+html(title)+'</h2>'+html(desc)+'</section></article>').join('');
  return file('html','text/html','<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>旅行纪念票</title><style>body{font:16px/1.7 system-ui;color:#164d4d;margin:5% auto;max-width:550px;print-color-adjust:exact}article{display:flex;background:#edf9f3;border:1px solid;border-radius:14px;margin:14px;break-inside:avoid;overflow-wrap:anywhere}article:nth-child(even){background:#fff4eb;color:#8a3c25}b{writing-mode:vertical-rl;border-right:2px dashed;padding:24px;letter-spacing:3px}section{padding:20px}h2{margin:4px 0}</style><body>'+tickets+'</body></html>');
 }
 if(project.id==='inquiries')return file('csv','text/csv','\uFEFF'+[project.fields,...rows].map(row=>row.map(csv).join(',')).join('\r\n'));
 if(project.id==='timeline')return file('txt','text/plain','infographic sequence-timeline-simple\ndesign\n  items\n    - simple\n      width 380\ndata\n  sequences\n'+rows.map(([day,title,desc])=>'    - label '+day+' · '+title+'\n      desc '+desc).join('\n'));
 return file('md','text/markdown','# '+project.title+'\n\n'+rows.map(([key,title,body])=>{
  const link=project.id==='chapters'?jump(video,key):'';
  return '## '+(link?'['+key+']('+link+')':md(key))+' · '+md(title)+'\n\n'+md(body);
 }).join('\n\n')+'\n');
}
