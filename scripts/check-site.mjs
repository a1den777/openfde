// Run after npm run build, with a local Chrome or Edge installation.
import assert from 'node:assert/strict';
import {createServer} from 'node:http';
import {readFile} from 'node:fs/promises';
import {chromium} from 'playwright-core';

const prefix=(process.env.SITE_BASE||'/').replace(/\/$/,'')+'/';
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',woff2:'font/woff2',svg:'image/svg+xml',md:'text/markdown; charset=utf-8'};
const server=createServer(async (req,res)=>{
 try {
   const path=new URL(req.url,'http://localhost').pathname;
   assert.ok(path.startsWith(prefix));
   const name=path.slice(prefix.length)+(path.endsWith('/')?'index.html':'');
   const bytes=await readFile('dist/'+name);
   res.setHeader('Content-Type',types[name.split('.').at(-1)]||'application/octet-stream');
   res.end(bytes);
 } catch {res.writeHead(404).end()}
});
await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
const origin='http://127.0.0.1:'+server.address().port;
const root=origin+prefix;
let browser;
try {
 browser=await chromium.launch({channel:process.env.BROWSER||'chrome'});
 const page=await browser.newPage();
 page.setDefaultTimeout(5000);
 const errors=[];
 page.on('pageerror',e=>errors.push(e.message));
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
 const pages=new Set([root]);
 for(const url of pages) {
   await page.goto(url);
   assert.equal(await page.locator('h1').count(),1,url);
   for(const href of await page.locator('a').evaluateAll(links=>links.map(a=>a.href))){
    if(!href.startsWith(origin))continue;
    assert.ok(href.startsWith(root),href);
    if(/\.(md|png|txt)$/.test(href)){assert.ok((await page.request.get(href)).ok());continue;}
    pages.add(href.split('#')[0]);
   }
   for(const width of [1360,820,390,320]){
    await page.setViewportSize({width,height:900});
    await page.evaluate(()=>document.fonts.ready);
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),url+' overflow at '+width);
   }
 }
 assert.ok(pages.size>=16);
 await page.goto(root);
 await page.click('#burger');
 await page.click('nav a[href$="cases/"]');
 await page.click('button:text-is("食品零售")');
 assert.equal(await page.locator('.card:visible').count(),1);
 await page.click('.card:visible');
 await page.waitForURL(root+'cases/guangzhou/');
 await page.click('.prose a[href*="community/"]');
 await page.waitForURL(root+'community/#guangzhou');
 await page.click('button:text-is("求职成长")');
 assert.equal(await page.locator('.wall article:visible').count(),1);
 await page.context().grantPermissions(['clipboard-read','clipboard-write']);
 await page.click('#careers [data-copy]');
 assert.match(await page.evaluate(()=>navigator.clipboard.readText()),/面试 FDE/);
 const download=page.waitForEvent('download');
 await page.click('#careers a[download]');
 assert.equal((await download).suggestedFilename(),'OpenFDE-careers.png');
 await page.click('button:text-is("全部")');
 assert.ok(await page.locator('.wall article:visible').count()>=4);
 await page.keyboard.press('Control+k');
 await page.fill('dialog input','安克');
 await page.keyboard.press('Enter');
 await page.waitForURL(root+'cases/anker/');
 await page.goto(root+'workflows/#tools');
 await page.waitForSelector('[data-view="tools"]');
 await page.click('[data-mode="people"]');
 await page.waitForSelector('[data-view="people"]');
 await page.fill('.library input','Karpathy');
 assert.ok(await page.locator('.only-person:visible').count()>0);
 await page.fill('.library input','');
 await page.click('[data-mode="flows"]');
 await page.click('[data-group="内容再创作"]');
 assert.equal(await page.locator('#collection article:visible').count(),2);
 await page.click('.entry-link[href$="article-cards/"]');
 await page.click('#prompt .fill');
 await page.click('#prompt .btn');
 assert.match(await page.evaluate(()=>navigator.clipboard.readText()),/段 1　有的工业岗位/);
 await page.click('#prompt .clear');
 assert.equal(await page.inputValue('#materials'),'');
 const pack=await page.request.get(root+'workflows/openfde.md');
 assert.equal((await pack.text()).match(/^## 可复用提示词/gm)?.length,6);
 assert.deepEqual(errors,[]);
 console.log(pages.size+' pages checked at 4 widths. Navigation, filters, sharing, search, workflows and downloads passed.');
} finally {await browser?.close();server.close()}
