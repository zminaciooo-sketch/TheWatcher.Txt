'use strict';
// Browser proof for actual sceneArt and twnPaint markup using game CSS in both layouts.
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../../../www'),types={'.js':'text/javascript','.html':'text/html','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const f=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});const page=await browser.newPage({viewport:{width:800,height:360}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
try{await page.goto('http://127.0.0.1:'+server.address().port+'/');const keys=fs.readdirSync(path.join(root,'art/scene')).filter(x=>x.endsWith('.jpg')).map(x=>x.slice(0,-4));
await page.waitForFunction(()=>typeof sceneArt==='function'&&typeof twnPaint==='function');
await page.evaluate(keys=>keys.forEach(k=>sceneArt(k)),keys);
await page.waitForFunction(keys=>keys.every(k=>ART.st['scene/'+k]===2),keys,{timeout:20000});
const cases=[];
for(const [width,height] of [[800,360],[360,740]]){await page.setViewportSize({width,height});
 const results=await page.evaluate(({keys,width,height})=>{const box=document.createElement('div');box.id='cropProof';box.style='position:fixed;inset:0;z-index:10000;background:var(--bg);pointer-events:none';document.body.appendChild(box);const style=document.createElement('style');style.textContent='#cropProof *{animation:none!important;transition:none!important}';document.head.appendChild(style);const result=[];
 for(const key of keys){const a=sceneArt(key),r=['fixture',sceneArt('town')+'<p>retained</p>'];twnPaint(r,key);const replacement=r[1]===a+'<p>retained</p>';
 for(const kind of ['sheet','modal']){box.innerHTML=kind==='sheet'?'<div class="sheet"><div class="body">'+a+'</div></div>':'<div class="modal"><div class="card">'+a+'</div></div>';const el=box.querySelector('.scene'),cs=getComputedStyle(el),b=el.getBoundingClientRect();result.push({key,kind,width,height,banner:[b.width,b.height],position:cs.backgroundPosition,declared:SCENE_FOCUS[key],loaded:cs.backgroundImage.includes('/scene/'+key+'.jpg'),replacement});}}
 const key='town-smith',old=ART.st['scene/'+key],oldImg=ART.img['scene/'+key];ART.st['scene/'+key]=3;delete ART.img['scene/'+key];const fallback=['fixture',sceneArt('town')+'<p>retained</p>'],before=fallback[1];twnPaint(fallback,key);const missing=fallback[1]===before&&sceneArt(key).includes('<svg');ART.st['scene/'+key]=old;ART.img['scene/'+key]=oldImg;box.remove();style.remove();return{result,missing};},{keys,width,height});
 assert(results.missing);for(const r of results.result){assert(r.loaded&&r.replacement&&Number.isFinite(r.declared),JSON.stringify(r));assert.equal(r.banner[1],height<431?(r.kind==='sheet'?84:52):118);assert.equal(r.position,'50% '+(height<431?r.declared:50)+'%');}cases.push(...results.result);
}
assert.deepEqual(errors,[]);fs.writeFileSync(path.join(__dirname,'proof.json'),JSON.stringify({cases,errors,assertions:['All scene keys loaded','Shared native override retains original body','Missing image preserves original banner','Portrait unchanged','Actual landscape position per key; original heights retained']},null,2)+'\n');console.log('PASS',keys.length,'scene keys',cases.length,'layout cases; native replacement + fallback; no browser errors');
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
