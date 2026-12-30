'use strict';
// CHROMIUM=/tmp/chromium node tools/art-production/settlement-scenes/prove.js
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../../../www'),types={'.js':'text/javascript','.html':'text/html','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const f=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});const page=await browser.newPage({viewport:{width:360,height:740}}),errors=[],requests=new Set();page.on('pageerror',e=>errors.push(e.message));page.on('request',q=>{if(/art\/scene\/(village|castle)-/.test(q.url()))requests.add(q.url().split('/art/')[1])});
try{await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForTimeout(500);
const act=async(a,x)=>{await page.evaluate(([a,x])=>[...document.querySelectorAll('[data-a="'+a+'"]')].find(e=>x===undefined||e.dataset.x===String(x)).click(),[a,x]);await page.waitForTimeout(120)};
await act('sheet','new');await act('born');await act('begin');await page.waitForTimeout(500);
const fixture=await page.evaluate(()=>{MV.run=false;UI.sheets=[];for(const k of ['result','scene','boon','cpick','battle'])S.p[k]=null;const L=campSites(),groups={village:Object.keys(VIL_KIND),castle:Object.keys(CAS_KIND)},cases=[];
 for(const[kind,ids]of Object.entries(groups))for(const id of ids){const s=L.find(s=>s.kind===kind&&(kind==='village'?vilKind(s):casKind(s))===id&&(kind==='village'||!facHostile(siteFac(s)?.id)));if(s)cases.push({kind,id,site:s.id,name:s.n,fixture:false});else{const s=L.find(s=>s.kind===kind&&(kind==='village'||!facHostile(siteFac(s)?.id)));if(!s)throw Error('missing base '+kind);cases.push({kind,id,site:s.id,name:s.n,fixture:true})}}
 return{cases,groups}});
await page.mouse.click(100,100);await page.evaluate(async()=>{META.set.sfx=1;await WWSound.warm()});const proof=[];
for(const f of fixture.cases){const{kind,id}=f,key='scene/'+kind+'-'+id;
 const initial=await page.evaluate(({kind,id,site:siteId,fixture,key})=>{const s=site(siteId);window.testRestore=null;
 // Real sites chosen by native keys whenever available. For any missing distribution case,
 // temporarily set a matching village name or world seed in the isolated browser fixture; native selectors and game tables remain unchanged.
 if(fixture){if(kind==='village'){const prior=s.n,names={orchard:'Apple Grove',sheep:'Wool Down',bees:'Honey Beck',river:'River Ford',charcoal:'Cinder Wood',shrine:'Saint Cross',horses:'Colt Meadow',hops:'Hop Hollow'};s.n=names[id];window.testRestore=()=>s.n=prior}else{const prior=S.seed,oldCache=CAMP.seed;for(let i=0;i<100&&casKind(s)!==id;i++)S.seed++;CAMP.seed=S.seed;window.testRestore=()=>{S.seed=prior;CAMP.seed=oldCache}}}
 const st=sst(s.id);st.raid=0;S.camp.pp.in=s.id;delete ART.st[key];delete ART.img[key];UI.sheets=[{k:'site',id:s.id,t:''}];draw();
 return{key:kind==='village'?vilKind(s):casKind(s),initial:document.querySelector('.sheet .scene')?.style.backgroundImage||'',status:ART.st[key]||0}},{...f,key});
 assert.equal(initial.key,id);
 await page.waitForFunction(k=>ART.st[k]===2,key,{timeout:10000});
 await page.waitForFunction(k=>(document.querySelector('.sheet .scene')?.style.backgroundImage||'').includes(k+'.jpg'),key,{timeout:5000});
 const loaded=await page.evaluate(k=>{const el=document.querySelector('.sheet .scene'),im=ART.img[k],r=el.getBoundingClientRect();return{url:el.style.backgroundImage,dims:[im.naturalWidth,im.naturalHeight],view:[r.width,r.height],scroll:document.querySelector('.sheet .body').scrollWidth,client:document.querySelector('.sheet .body').clientWidth,card:document.querySelector('.sheet .body').textContent.includes('Only in')}},key);assert.deepEqual(loaded.dims,[1200,450]);assert(loaded.scroll<=loaded.client+1&&loaded.card);
 const stable=await page.evaluate(k=>{const before=JSON.stringify(S),u=document.querySelector('.sheet .scene').style.backgroundImage;draw();draw();return{state:before===JSON.stringify(S),art:u===document.querySelector('.sheet .scene').style.backgroundImage}},key);assert(stable.state&&stable.art);
 const fallback=await page.evaluate(({key,kind,site:siteId})=>{const im=ART.img[key];ART.st[key]=3;delete ART.img[key];draw();const missing=document.querySelector('.sheet .scene')?.style.backgroundImage||'';ART.st[key]=2;ART.img[key]=im;draw();const restored=document.querySelector('.sheet .scene')?.style.backgroundImage||'';return{missing,restored}}, {...f,key});assert(!fallback.missing.includes(key+'.jpg')&&fallback.restored.includes(key+'.jpg'));
 await page.screenshot({path:path.join(__dirname,kind+'-'+id+'-actual.jpg'),type:'jpeg',quality:75});
 const slot='town.'+kind+'.'+id;
 await page.waitForTimeout(1250);
 const service=await page.evaluate(async({kind,id,site:siteId,slot})=>{const s=site(siteId),p=S.p,m=me(),st=sst(s.id),before=WWSound.inspect().slots[slot]||0;
   m.gold=100000;m.hp=m.mhp*.5;m.stats.str=1000;m.stats.cha=1000;S.camp.pp.in=s.id;st.raid=0;st.siege=null;
   if(!p.tr.length)p.tr.push({id:'c1',n:10,w:4,up:0});else p.tr[0].w=4;
   if(kind==='castle'&&siteFac(s))p.fh[siteFac(s).id]=0;
   if(kind==='village')delete st.vilD;else delete st.casD;const why=kind==='village'?vilWhy(s):casWhy(s),route=WWSound.resolve(slot)?.ids;let attempts=0;
   while(attempts++<12&&(WWSound.inspect().slots[slot]||0)===before){if(kind==='village'){delete st.vilD;A.vil()}else{delete st.casD;A.cas()}if((WWSound.inspect().slots[slot]||0)===before)await new Promise(r=>setTimeout(r,350))}
   const result={slot,why,route,played:(WWSound.inspect().slots[slot]||0)>before,attempts};
   const n=WWSound.inspect().played;if(kind==='village')A.vil();else A.cas();result.cooldownQuiet=WWSound.inspect().played===n;return result
 },{...f,slot});assert(!service.why&&service.route?.includes(slot+'.ogg')&&service.played&&service.cooldownQuiet,JSON.stringify(service));
 await page.evaluate(()=>{window.testRestore?.();window.testRestore=null});proof.push({...f,initial,loaded,stable,fallback,service});
}
const restricted=await page.evaluate(()=>{const v=campSites().find(s=>s.kind==='village'),c=campSites().find(s=>s.kind==='castle'&&siteFac(s)&&siteFac(s).id!==me().fac);const vs=sst(v.id);vs.raid=4;const a=SH.site({k:'site',id:v.id,t:''})[1];const f=siteFac(c);S.p.fh[f.id]=-100;const b=SH.site({k:'site',id:c.id,t:''})[1];return{raided:!a.includes('scene/village-')&&a.includes('It has been raided'),hostile:!b.includes('scene/castle-')&&b.includes('are shut against you')}});
assert(restricted.raided&&restricted.hostile);
assert.equal(proof.length,14);assert.deepEqual(errors,[]);const out={fixture,proof,restricted,requests:[...requests],errors};fs.writeFileSync(path.join(__dirname,'proof.json'),JSON.stringify(out,null,2)+'\n');console.log(JSON.stringify({cases:proof.map(x=>[x.kind,x.id,x.fixture,x.service]),restricted,requests:requests.size,errors},null,2));
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
