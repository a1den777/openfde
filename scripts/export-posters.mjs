// Reuse the original OpenFDE illustrations from a local Astro build.
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import {chromium} from 'playwright-core';
import {topics} from '../src/community/topics.mjs';
const html=await readFile('dist/index.html','utf8');
const drawings=html.match(/<svg class="(?:stack|cover)"[^]*?<\/svg>/g);
const logo=await readFile('public/logo.svg','utf8');
const css=`*{box-sizing:border-box}body{margin:0;font-family:"Microsoft YaHei","PingFang SC",sans-serif;color:#101828}main{height:100vh;padding:64px 76px;display:flex;flex-direction:column;background:linear-gradient(145deg,color-mix(in srgb,var(--c) 8%,white),white 53%)}header,footer,span{display:flex;align-items:center;justify-content:space-between}span{font:bold 45px Arial;letter-spacing:-2px;gap:13px}span svg{width:52px}header{color:var(--c);font-size:30px;font-weight:bold}header span{color:#101828}h1{font-size:94px;letter-spacing:-4px;line-height:1.26;margin:52px 0 40px}em{color:var(--c);font-style:normal}section{height:420px;border-radius:20px;overflow:hidden;display:grid;place-items:center;background:#e5eeff;flex:none}section svg{width:100%}section .stack{height:420px}p{font-size:39px;line-height:1.56;margin:36px 0 24px;text-align:justify}b{color:var(--c);font-size:36px;line-height:1.52}footer{margin-top:auto;padding-top:23px;border-top:2px solid #dfe5f1;font-size:23px;color:#52627a}i{font:24px monospace;color:var(--c)}`;
await mkdir('public/share',{recursive:true});
const browser=await chromium.launch({channel:process.env.BROWSER||'chrome'});
try{
 const page=await browser.newPage({viewport:{width:1080,height:1440}});
 for (const [i,t] of topics.entries()){
  const drawing=t.id==='careers'?drawings[0]:drawings.find(d=>d.includes('id="'+t.id+'bg"'));
  if(!drawing)throw Error('请先构建首页插图 '+t.id);
  const context=t.id==='riyue'?'跨车间调拨时，少签收的 1 块物料该算在哪？':t.id==='guangzhou'?'模拟价表｜每盒 128 元，50 盒起九五折，100 盒起九折。':'';
  await page.setContent(`<!doctype html><meta charset=utf-8><style>${css}</style><main style="--c:${t.color}"><header><span>${logo}OpenFDE</span>${t.tag}　/　0${i+1}</header>
   <h1>${t.headline[0]}<br><em>${t.headline[1]}</em></h1><section>${drawing}</section>
   <p>${context}${t.insight}</p><b>${t.question}</b>
   <footer>参考 · ${t.by}<i>#OpenFDE</i></footer></main>`);
  const space=await page.evaluate(()=>document.querySelector('footer').getBoundingClientRect().top-document.querySelector('b').getBoundingClientRect().bottom);
  if(space<23)await page.addStyleTag({content:'p{font-size:35px;margin:28px 0 20px}b{font-size:33px}'});
  if(await page.evaluate(()=>document.querySelector('footer').getBoundingClientRect().bottom>1410))throw Error('检查排版 '+t.id);
  await page.screenshot({path:'public/share/'+t.id+'.png'});
 }
 await page.setViewportSize({width:1200,height:630});
 await page.setContent(`<!doctype html><style>${css}main{justify-content:center;background:linear-gradient(110deg,white,#e4eeff)}span{justify-content:flex-start;font-size:85px;gap:20px}span svg{width:92px}aside{color:#2252ea;font:bold 22px monospace;letter-spacing:3px;margin-top:30px}h1{font-size:47px;letter-spacing:0;margin:35px 0 0}main>.stack{position:absolute;right:-37px;top:70px;width:640px}</style><main><span>${logo}OpenFDE</span><h1>企业 AI 落地实践社区</h1><aside>案例拆解　/　岗位研究　/　社区话题</aside>${drawings[0]}</main>`);
 await page.screenshot({path:'public/share/openfde.png'});
 await writeFile('public/share/captions.txt',topics.map(t=>[t.title,t.body,t.insight,t.question,'选自 OpenFDE《'+t.source+'》','参考 · '+t.by,['#OpenFDE','#FDE',...t.tags.map(v=>'#'+v)].join(' ')].join('\n\n')).join('\n\n————————————\n\n'));
}finally{await browser.close()}
