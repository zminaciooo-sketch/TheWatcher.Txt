// Test the actual default-off runtime in main, with all six base monster types and preserved warnings.
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../..'),types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const p=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream'});fs.createReadStream(p).pipe(r)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});const page=await browser.newPage({viewport:{width:960,height:480},deviceScaleFactor:1}),errors=[];page.on('pageerror',e=>errors.push(e.message));
try{
 await page.goto('http://127.0.0.1:'+server.address().port+'/www/');await page.waitForTimeout(500);
 const act=async(a,x)=>{await page.evaluate(([a,x])=>{const el=[...document.querySelectorAll('[data-a="'+a+'"]')].find(e=>x===undefined||e.dataset.x===String(x));if(!el)throw Error('missing '+a);el.click()},[a,x]);await page.waitForTimeout(120)};
 await act('sheet','new');await act('born');await page.fill('input[data-s=name]','Monster QA').catch(()=>{});await act('begin');await page.waitForTimeout(200);
 const start=await page.evaluate(()=>{
  META.set.tips=0;META.set.combat2d=1;MV.run=false;UI.sheets=[];const m=me(),p=S.p;
  for(const k of ['result','scene','boon','cpick','battle'])p[k]=null;p.evolve=false;S.camp.enc=null;SV.bot=false;
  p.run={kind:'gate',rank:0,red:false,room:1,rooms:3,loot:[],gold:0,name:'Enemy artwork proof',base:power(m)*.65,cur:{t:'surv',mon:['Thing','beast']},done:false};
  p.eq.w={k:'eq',slot:'w',r:0,n:'Plain Spear',pw:4,v:30};svOpen(p.run);cancelAnimationFrame(SV.raf);SV.E=[];SV.P.mhp*=40;SV.P.hp=SV.P.mhp;
  const P=SV.P,keys=['grunt','fast','brute','spit','dash','elite'];
  for(let i=0;i<keys.length;i++){const a=i/6*2*Math.PI,e=svSpawn(keys[i],P.x+Math.cos(a)*200,P.y+Math.sin(a)*180);if(keys[i]==='spit'||keys[i]==='dash')e.cd=0}
  svDraw();svHud();
  window.enemySnap=()=>JSON.stringify({t:SV.t,P:SV.P,E:SV.E.map(e=>({k:e.k,x:e.x,y:e.y,hp:e.hp,mhp:e.mhp,cd:e.cd,hitT:e.hitT,st:e.st,dt:e.dt})),TG:SV.TG,B:SV.B,FX:SV.FX});
  return{types:SV.E.map(e=>e.k),radii:SV.E.map(e=>e.r)}
 });
 await page.waitForTimeout(600);await page.evaluate(()=>{for(let i=0;i<10;i++)svDraw()});await page.waitForTimeout(150);
 const result=await page.evaluate(()=>{
  const before=enemySnap();for(let i=0;i<120;i++)svDraw();const unchanged=before===enemySnap();
  svStep(.033);svDraw();svHud();const dash=SV.E.find(e=>e.k==='dash'),shot=SV.B.find(b=>b.r===6),tg=SV.TG.find(t=>t.k==='line');
  const w=enemySnap();svDraw();const unchangedWarning=w===enemySnap();
  return{unchanged,types:Object.fromEntries(['grunt','fast','brute','spit','dash','elite'].map(k=>[k,COMBAT2D.gateStats[k]])),dashState:dash?.st,dashDt:dash?.dt,dashWarning:tg&&{width:tg.w,duration:tg.T},spitShot:shot&&{radius:shot.r,speed:Math.round(Math.hypot(shot.vx,shot.vy))},unchangedWarning,eliteBar:SV.E.some(e=>e.k==='elite'&&e.mhp>0)}
 });
 assert(result.unchanged&&result.unchangedWarning&&Object.values(result.types).every(n=>n>0));assert.equal(result.dashState,2);assert.equal(result.dashWarning.width,16);assert.equal(result.dashWarning.duration,.7);assert.equal(result.spitShot.radius,6);assert.equal(result.spitShot.speed,165);assert(result.eliteBar);
 await page.screenshot({path:path.join(__dirname,'gate-enemies/runtime-all-base-enemies.jpg'),quality:92});
 const stress=await page.evaluate(async()=>{
  const keys=['grunt','fast','brute','spit','dash','elite'],P=SV.P;
  for(let i=SV.E.length;i<230;i++){const a=i*.73,d=100+(i%11)*18;svSpawn(keys[i%6],P.x+Math.cos(a)*d,P.y+Math.sin(a)*d)}
  const before=enemySnap(),samples=[],intervals=[];let prior=0;
  for(let i=0;i<60;i++)await new Promise(resolve=>requestAnimationFrame(now=>{if(prior)intervals.push(now-prior);prior=now;const t=performance.now();svDraw();samples.push(performance.now()-t);resolve()}));
  samples.sort((a,b)=>a-b);intervals.sort((a,b)=>a-b);
  return{actors:SV.E.length,simulationUnchanged:before===enemySnap(),drawSubmissionP95:samples[57],rafP95:intervals[56]}
 });
 assert(stress.actors===230&&stress.simulationUnchanged);assert.equal(errors.length,0,errors.join('; '));
 console.log(JSON.stringify({start,result,stress,errors,limitations:'Headless desktop draw-only; not Android FPS. Named bosses retain fallback.'},null,2));
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
