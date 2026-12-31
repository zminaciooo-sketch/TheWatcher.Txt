'use strict';
// Cycle 129: verify director's actual painted sea and stamp rendering, same seed fallback.
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../../../../www'),types={'.js':'text/javascript','.html':'text/html','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const f=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});const page=await browser.newPage({viewport:{width:800,height:360}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
try{await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>ART.list&&A.quick);
await page.evaluate(()=>{A.quick();if(S.p.scene?.gen==='intro')A.choose(1);if(S.p.scene?.gen==='intro')A.choose(1);});await page.waitForFunction(()=>S&&S.camp&&document.querySelector('#mapcv'));
const keys=await page.evaluate(()=>[...Object.keys(BIOME).map(k=>'map/ground-'+k),'map/ground-sea','map/trees','map/peaks','map/fields']);await page.evaluate(keys=>{for(const k of keys)artImg(k)},keys);await page.waitForFunction(keys=>keys.every(k=>ART.st[k]===2),keys,{timeout:20000});
await page.waitForTimeout(300);
await page.evaluate(()=>{MV.run=false;MV.wait=false;MV.follow=false;META.set.tips=0;if($('tip'))$('tip').hidden=true;UI.sheets=[];for(const k of ['result','scene','boon','cpick','battle'])S.p[k]=null;S.camp.enc=null;draw();mvSize();MV.cam.x=MW/2;MV.cam.y=MH/2;MV.cam.z=1.05;});
const proof=await page.evaluate(keys=>{
 const src=CanvasRenderingContext2D.prototype.drawImage,loaded=Object.fromEntries(keys.map(k=>[k,ART.img[k]])),imgs=new Map(Object.entries(loaded).map(([k,v])=>[v,k]));let traces={};
 CanvasRenderingContext2D.prototype.drawImage=function(im,...args){const k=imgs.get(im);if(k)(traces[k]||(traces[k]=[])).push(args);return src.call(this,im,...args)};
 const state=JSON.stringify(S),route0=JSON.stringify(campSites().map(s=>[s.id,s.x,s.y])),digs=()=>{const c=MV.base.getContext('2d');return c.getImageData(0,0,MV.base.width,MV.base.height).data},render=()=>{traces={};const t=performance.now();mvBase();const ms=performance.now()-t;return{ms,traces,pix:digs()}};
 const delta=(a,b)=>{let n=0,s=0;for(let i=0;i<a.length;i+=4){const d=(Math.abs(a[i]-b[i])+Math.abs(a[i+1]-b[i+1])+Math.abs(a[i+2]-b[i+2]))/3;if(d>1)n++;s+=d;}return{changed:n,mae:Math.round(s/(a.length/4)*1000)/1000};};
 try{
  const a=render(),full=a.pix,measure={};for(const k of keys){const arr=a.traces[k]||[],variant=k.startsWith('map/ground')?[]:[...new Set(arr.map(x=>Math.floor(x[0]/128)+4*Math.floor(x[1]/128)))].sort((a,b)=>a-b);measure[k]={draws:arr.length,variants:variant,sample:arr[0]};}
  const missing={};for(const k of ['map/ground-sea','map/trees','map/peaks','map/fields']){ART.st[k]=3;delete ART.img[k];const b=render();missing[k]={...delta(full,b.pix),calls:(b.traces[k]||[]).length,otherKeys:Object.keys(b.traces).length};ART.st[k]=2;ART.img[k]=loaded[k];}
  for(const k of keys){ART.st[k]=3;delete ART.img[k];}const b=render();const allMissing={...delta(full,b.pix),calls:Object.keys(b.traces).length};
  for(const k of keys){ART.st[k]=2;ART.img[k]=loaded[k];}const restored=render();const roundTrip=delta(full,restored.pix),sameState=JSON.stringify(S)===state,stableSites=JSON.stringify(campSites().map(s=>[s.id,s.x,s.y]))===route0;const sites=campSites(),home=site(S.camp.pp.in)||sites[0],target=sites.find(s=>s.id!==home.id&&s.kind==='town'),route=siteRoute(home,target);
  return{seed:S.seed,measure,missing,allMissing,roundTrip,sameState,stableSites,routeLength:route.length,fullMs:Math.round(a.ms),fallbackMs:Math.round(b.ms),restoredMs:Math.round(restored.ms)};
 }finally{CanvasRenderingContext2D.prototype.drawImage=src;for(const k of keys){ART.st[k]=2;ART.img[k]=loaded[k];}mvDraw()}
},keys);
assert(proof.sameState&&proof.stableSites&&proof.routeLength>0&&proof.roundTrip.changed===0);
for(const k of keys)assert(proof.measure[k].draws>0,JSON.stringify(proof.measure));
for(const k of ['map/trees','map/peaks','map/fields']){assert(proof.measure[k].variants.length>=10);assert(proof.measure[k].sample[2]===128&&proof.measure[k].sample[3]===128);}
for(const k of Object.keys(proof.missing))assert(proof.missing[k].changed>100&&proof.missing[k].calls===0);
assert(proof.allMissing.calls===0&&proof.allMissing.changed>10000);
await page.screenshot({path:path.join(__dirname,'overview.jpg'),type:'jpeg',quality:90});
for(const [kind,z] of [['wood',4.5],['peak',4.5],['port',4.5]]){await page.evaluate(({kind,z})=>{const g=S.regions.find(r=>r.kind===kind);if(g){MV.cam.x=g.cx;MV.cam.y=g.cy;MV.cam.z=z;mvDraw()}},{kind,z});await page.screenshot({path:path.join(__dirname,kind+'.jpg'),type:'jpeg',quality:90});}
const routeProof=await page.evaluate(()=>{const home=site(S.camp.pp.in),s=campSites().find(x=>x.kind==='town'&&x.id!==home?.id);MV.cam.x=s.x;MV.cam.y=s.y;MV.cam.z=4.5;mvDraw();const [x,y]=mvS(s.x,s.y),[xx,yy]=mvM(x,y);const before=!!MV.run;META.set.confirm=1;mvTap(x,y);const pp=S.camp.pp;return{roundTrip:Math.hypot(s.x-xx,s.y-yy)<1e-8,dest:pp.dest?.id,target:s.id,path:pp.path?.length,runBefore:before,runAfter:MV.run};});
assert(routeProof.roundTrip&&routeProof.dest===routeProof.target&&routeProof.path>0&&!routeProof.runAfter);
assert.deepEqual(errors,[]);fs.writeFileSync(path.join(__dirname,'proof.json'),JSON.stringify({proof,routeProof,errors},null,2)+'\n');console.log(JSON.stringify({proof,routeProof,errors},null,2));
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
