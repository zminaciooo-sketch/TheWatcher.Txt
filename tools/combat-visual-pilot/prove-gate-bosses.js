// Test the actual default-off runtime in main, with all six base monster types and preserved warnings.
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../..'),types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const p=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream'});fs.createReadStream(p).pipe(r)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});const page=await browser.newPage({viewport:{width:960,height:480},deviceScaleFactor:1}),errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto('http://127.0.0.1:'+server.address().port+'/www/');await page.waitForTimeout(500);
 const act=async(a,x)=>{await page.evaluate(([a,x])=>{const el=[...document.querySelectorAll('[data-a="'+a+'"]')].find(e=>x===undefined||e.dataset.x===String(x));if(!el)throw Error('missing '+a);el.click()},[a,x]);await page.waitForTimeout(120)};
 await act('sheet','new');await act('born');await page.fill('input[data-s=name]','Monster QA').catch(()=>{});await act('begin');await page.waitForTimeout(200);
 const results=[];
 for(const [name,id] of [['Gate Warden','portcullis'],['Bonewood Stag','antler'],['Glass Serpent','shatter'],['Rust Paladin','oathiron'],['Ash Hound','toground'],['Drowned Choir','lastverse'],['Lantern Eater','lightsout'],['Mirror Fiend','secondself'],['Carrion Saint','flies'],['Night Gardener','planting'],['Marrow Colossus','footfall'],['Salt Wyrm','brine'],['Laughing Tide','undertow'],['Thousand-Eyed Toad','everyeye'],['The Heart of the Gate','breathin']]){
  const started=await page.evaluate(name=>{
   META.set.tips=0;META.set.combat2d=1;MV.run=false;UI.sheets=[];const m=me(),p=S.p;
   for(const k of ['result','scene','boon','cpick','battle'])p[k]=null;p.evolve=false;S.camp.enc=null;SV.bot=false;SV.duel=null;if(SV.on)svClose();
   p.run={kind:'gate',rank:0,red:false,room:1,rooms:3,loot:[],gold:0,name:'Boss artwork proof',base:power(m)*.65,cur:{t:'surv',mon:MON.find(m=>m[0]===name)||MON[0]},done:false};
   p.eq.w={k:'eq',slot:'w',r:0,n:'Plain Spear',pw:4,v:30};svOpen(p.run);cancelAnimationFrame(SV.raf);SV.E=[];if(name==='The Heart of the Gate')SV.deep=true;svBoss();
   const b=SV.boss,P=SV.P;b.x=P.x+155;b.y=P.y-90;b.acts=4;svBossAct(b);svDraw();svHud();
   window.bossSnap=()=>JSON.stringify({t:SV.t,P:SV.P,E:SV.E.map(e=>[e.k,e.x,e.y,e.r,e.hp,e.step,e.sig,e.oa,e.sigN]),TG:SV.TG,B:SV.B,q:SV.sq?.map(o=>[o.t,o.done]),FX:SV.FX});
   return{realName:b.n,signature:b.sig,radius:b.r,signatureUsed:b.sigN,telegraphs:SV.TG.length,scheduled:SV.sq.length,projectiles:SV.B.length};
  },name);
  await page.waitForTimeout(600);await page.evaluate(()=>svDraw());
  const proof=await page.evaluate(id=>{const floor=COMBAT2D.gateFloorKey(),floorLoaded=ART.st['combat/'+floor]===2;const before=bossSnap();for(let i=0;i<120;i++)svDraw();const unchanged=before===bossSnap();
   const c=SV.el.querySelector('canvas').getContext('2d'),b=SV.boss,old=b.sig,original=COMBAT2D.gateStats['boss-'+id]||0;b.sig='c_any';const mismatched=COMBAT2D.gateBoss(c,b,SV.P,SV.t)===false;b.sig=old;
   const wasDeep=SV.deep;SV.deep=!wasDeep;const deepFallback=COMBAT2D.gateBoss(c,b,SV.P,SV.t)===false;SV.deep=wasDeep;b.duel=true;const duelFallback=COMBAT2D.gateBoss(c,b,SV.P,SV.t)===false;delete b.duel;
   return{unchanged,draws:original,mismatched,deepFallback,duelFallback,floor,floorLoaded};
  },id);
  assert.equal(started.realName,id==='breathin'?name:'Gate Lord: '+name);assert.equal(started.signature,id);assert.equal(started.radius,44);assert(started.signatureUsed>0&&(started.telegraphs>0||started.scheduled>0||started.projectiles>0));
  assert(proof.unchanged&&proof.draws>0&&proof.mismatched&&proof.deepFallback&&proof.duelFallback&&proof.floorLoaded);
  await page.evaluate(()=>svDraw());await page.screenshot({path:path.join(__dirname,['portcullis','antler','shatter'].includes(id)?'gate-bosses':['oathiron','toground','lastverse','lightsout'].includes(id)?'gate-bosses-b':['flies','planting','secondself','footfall'].includes(id)?'gate-bosses-c':id==='breathin'?'gate-heart':'gate-bosses-d','runtime-'+id+'.jpg'),quality:92});results.push({name,id,started,proof});
 }
 assert.equal(errors.length,0,errors.join('; '));console.log(JSON.stringify({results,errors,limitations:'Headless desktop; only exact supported named gate lord models; unrelated bosses and duels retain current glyphs.'},null,2));
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
