'use strict';
// Actual renderer, same seeded world before/after, no gameplay mutation.
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../../../www'),types={'.js':'text/javascript','.html':'text/html','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const f=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});const page=await browser.newPage({viewport:{width:800,height:360}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
try{await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>ART.list&&A.quick);
await page.evaluate(()=>A.quick());await page.waitForFunction(()=>S&&S.camp&&document.querySelector('#mapcv'));
const keys=await page.evaluate(()=>Object.keys(BIOME).filter(k=>ART.list.includes('map/ground-'+k+'.jpg')));assert(keys.length);
await page.evaluate(keys=>{for(const k of keys)artImg('map/ground-'+k);},keys);await page.waitForFunction(keys=>keys.every(k=>ART.st['map/ground-'+k]===2),keys);
await page.waitForTimeout(300);
await page.evaluate(()=>{MV.run=false;MV.wait=false;MV.follow=false;META.set.tips=0;if($('tip'))$('tip').hidden=true;UI.sheets=[];for(const k of ['result','scene','boon','cpick','battle'])S.p[k]=null;S.camp.enc=null;draw();mvSize();MV.cam.x=MW/2;MV.cam.y=MH/2;MV.cam.z=1.05;window.mapBefore=JSON.stringify(S);});
const missing=await page.evaluate(keys=>{window.mapLoaded={};for(const k of keys){const key='map/ground-'+k;mapLoaded[key]=ART.img[key];ART.st[key]=3;delete ART.img[key]}mvBase();mvDraw();window.base0=MV.base.getContext('2d').getImageData(0,0,MV.base.width,MV.base.height);return {seed:S.seed,canvas:[MV.base.width,MV.base.height]};},keys);
await page.screenshot({path:path.join(__dirname,'native-before.jpg'),type:'jpeg',quality:90});
const result=await page.evaluate(keys=>{for(const k of keys){const key='map/ground-'+k;ART.img[key]=mapLoaded[key];ART.st[key]=2;}mvBase();mvDraw();const ctx=MV.base.getContext('2d'),out=ctx.getImageData(0,0,MV.base.width,MV.base.height),stats={},W=MV.base.width,H=MV.base.height,d=mapData();
 for(let y=0;y<H;y++)for(let x=0;x<W;x++){let xx=Math.min(MW-1,Math.floor(x/MV.K)),yy=Math.min(MH-1,Math.floor(y/MV.K)),g=d.reg[yy*MW+xx],k=g<0?'sea':S.regions[g].kind; // exclude mask interpolation at region edges
 if(xx<2||yy<2||xx>=MW-2||yy>=MH-2||[d.reg[yy*MW+xx-1],d.reg[yy*MW+xx+1],d.reg[(yy-1)*MW+xx],d.reg[(yy+1)*MW+xx]].some(v=>v!==g))continue;
 const r=stats[k]||(stats[k]={n:0,changed:0,mae:0});let o=(y*W+x)*4,v=(Math.abs(out.data[o]-base0.data[o])+Math.abs(out.data[o+1]-base0.data[o+1])+Math.abs(out.data[o+2]-base0.data[o+2]))/3;r.n++;r.mae+=v;if(v>1)r.changed++;}
 for(const r of Object.values(stats))r.mae=Math.round(r.mae/r.n*100)/100;
 return{stats,keys,seed:S.seed,sameState:JSON.stringify(S)===mapBefore,dimensions:keys.map(k=>[k,ART.img['map/ground-'+k].naturalWidth,ART.img['map/ground-'+k].naturalHeight])};},keys);
await page.screenshot({path:path.join(__dirname,'native-after.jpg'),type:'jpeg',quality:90});
await page.evaluate(()=>{const site0=campSites().find(s=>s.kind==='town');MV.cam.x=site0.x;MV.cam.y=site0.y;MV.cam.z=4.5;mvDraw()});
await page.screenshot({path:path.join(__dirname,'native-zoom.jpg'),type:'jpeg',quality:90});
assert(result.sameState);for(const k of keys){assert(result.stats[k]?.changed>100,JSON.stringify(result));}for(const [k,r] of Object.entries(result.stats))if(!keys.includes(k))assert(r.changed<r.n*.002&&r.mae<.1,JSON.stringify([k,r]));assert.deepEqual(errors,[]);fs.writeFileSync(path.join(__dirname,'map-proof.json'),JSON.stringify({missing,result,errors},null,2)+'\n');console.log(JSON.stringify({missing,result,errors},null,2));
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
