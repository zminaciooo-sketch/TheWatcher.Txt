'use strict';
// Cold offline manifest and decode validation for all new tree, goods, map assets.
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../../../www'),types={'.js':'text/javascript','.html':'text/html','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.ogg':'audio/ogg','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const f=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});const context=await browser.newContext({viewport:{width:800,height:360}}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
try{await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.evaluate(()=>navigator.serviceWorker.register('sw.js'));await page.waitForFunction(()=>navigator.serviceWorker.controller&&ART.list,{},{timeout:120000});
const cache=await page.evaluate(async()=>{const keys=await caches.keys(),c=await caches.open(keys[0]),reqs=await c.keys(),names=new Set(reqs.map(x=>new URL(x.url).pathname));return{keys,art:ART.list.length,miss:ART.list.filter(f=>!names.has('/art/'+f)),new:ART.list.filter(f=>/^(tree\/|item\/good-|map\/)/.test(f))};});
assert.deepEqual(cache.miss,[]);assert.equal(cache.new.length,99);
await context.setOffline(true);await page.reload();await page.waitForFunction(()=>ART.list&&navigator.serviceWorker.controller);
const decoded=await page.evaluate(async files=>{const out=[];for(let i=0;i<files.length;i+=6){await Promise.all(files.slice(i,i+6).map(async f=>{const im=new Image();im.src='art/'+f;await im.decode();out.push([f,im.naturalWidth,im.naturalHeight]);}));}return out;},cache.new);
assert.equal(decoded.length,99);
for(const [f,w,h] of decoded){const d=f==='map/frame.png'?[1600,720]:f==='map/road.png'?[256,64]:f.startsWith('map/')?[512,512]:[256,256];assert.deepEqual([w,h],d);}
assert.deepEqual(errors,[]);fs.writeFileSync(path.join(__dirname,'offline-proof.json'),JSON.stringify({cache,decoded,errors},null,2)+'\n');console.log('PASS',cache.art,'art cached; 99 new art files decoded after offline reload');
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
