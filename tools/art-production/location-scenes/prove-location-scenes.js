// Actual town/tavern UI, existing routing and fallback. CHROMIUM=/tmp/chromium node tools/art-production/location-scenes/prove-location-scenes.js
'use strict';
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../../../www'),types={'.js':'text/javascript','.html':'text/html','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const f=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});const page=await browser.newPage({viewport:{width:360,height:740}}),errors=[],requests=new Set();page.on('pageerror',e=>errors.push(e.message));page.on('request',q=>{if(/art\/scene\/(town|tavern)-/.test(q.url()))requests.add(q.url().split('/art/')[1])});
try{await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForTimeout(500);
const act=async(a,x)=>{await page.evaluate(([a,x])=>[...document.querySelectorAll('[data-a="'+a+'"]')].find(e=>x===undefined||e.dataset.x===String(x)).click(),[a,x]);await page.waitForTimeout(120)};
await act('sheet','new');await act('born');await act('begin');await page.waitForTimeout(500);
const fixture=await page.evaluate(()=>{MV.run=false;UI.sheets=[];for(const k of ['result','scene','boon','cpick','battle'])S.p[k]=null;const t=campSites().find(s=>s.kind==='town'&&!facHostile(siteFac(s)?.id));if(!t)throw Error('no accessible town');S.camp.pp.in=t.id;const d=townOf(t);window.__locFixture={id:t.id,d};return{town:t.n,trades:Object.keys(TWN_TRADE),moods:Object.keys(TWN_MOOD)}});
const results=[],groups=[['town',fixture.trades],['tavern',fixture.moods]].filter(([kind])=>!process.env.LOCATION_SCOPE||process.env.LOCATION_SCOPE===kind);
for(const [kind,ids] of groups)for(const id of ids){
 const key='scene/'+kind+'-'+id;
 const initial=await page.evaluate(({kind,id,key})=>{const f=window.__locFixture;townOf.c[f.id]={...f.d,[kind==='town'?'trade':'mood']:id};delete ART.st[key];delete ART.img[key];UI.sheets=[{k:'site',id:f.id,t:kind==='town'?'':'tavern'}];draw();return{initial:document.querySelector('.sheet .scene')?.style.backgroundImage||'',status:ART.st[key]||0}},{kind,id,key});
 await page.waitForFunction(k=>ART.st[k]===2,key,{timeout:10000});
 // Loader redraws the open sheet automatically. If that did not happen, record and fail rather than masking it by manually re-opening.
 await page.waitForFunction(k=>(document.querySelector('.sheet .scene')?.style.backgroundImage||'').includes(k+'.jpg'),key,{timeout:4000});
 const loaded=await page.evaluate(k=>{const el=document.querySelector('.sheet .scene'),im=ART.img[k],r=el.getBoundingClientRect();return{url:el.style.backgroundImage,dims:[im.naturalWidth,im.naturalHeight],view:[r.width,r.height],scroll:document.querySelector('.sheet .body').scrollWidth,client:document.querySelector('.sheet .body').clientWidth}},key);
 assert.deepStrictEqual(loaded.dims,[1200,450]);assert(loaded.scroll<=loaded.client+1);assert(loaded.url.includes(key+'.jpg'));
 const stable=await page.evaluate(k=>{const a=JSON.stringify(S),b=document.querySelector('.sheet .scene').style.backgroundImage;draw();draw();return{sameState:a===JSON.stringify(S),sameArt:document.querySelector('.sheet .scene').style.backgroundImage===b}},key);assert(stable.sameState&&stable.sameArt);
 const missing=await page.evaluate(({kind,key})=>{const image=ART.img[key];ART.st[key]=3;delete ART.img[key];draw();const fallback=document.querySelector('.sheet .scene')?.style.backgroundImage||'';ART.st[key]=2;ART.img[key]=image;draw();return{fallback,restored:document.querySelector('.sheet .scene')?.style.backgroundImage||''}},{kind,key});assert(!missing.fallback.includes(key+'.jpg'));assert(missing.restored.includes(key+'.jpg'));
 await page.screenshot({path:path.join(__dirname,kind+'-'+id+'-actual.jpg'),type:'jpeg',quality:75});
 results.push({kind,id,initial,loaded,stable,missing})
}
assert.strictEqual(results.length,groups.reduce((n,[,ids])=>n+ids.length,0));assert.deepStrictEqual(errors,[]);const out={fixture,results,requests:[...requests],errors};fs.writeFileSync(path.join(__dirname,'test-result.json'),JSON.stringify(out,null,2));console.log(JSON.stringify(out,null,2));
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
