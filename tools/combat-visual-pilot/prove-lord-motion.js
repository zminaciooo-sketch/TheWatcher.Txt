// Actual native movement, slips, attack windows and openings; no simulation code is modified.
// CHROMIUM=/tmp/chromium node tools/combat-visual-pilot/prove-lord-motion.js
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../..','www'),types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const f=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});const page=await browser.newPage({viewport:{width:960,height:520}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
try{await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForTimeout(500);
const act=async(a,x)=>{await page.evaluate(([a,x])=>[...document.querySelectorAll('[data-a="'+a+'"]')].find(e=>x===undefined||e.dataset.x===String(x)).click(),[a,x]);await page.waitForTimeout(110)};
await act('sheet','new');await act('born');await act('begin');await page.waitForTimeout(250);
await page.evaluate(()=>{META.set.tips=0;META.set.combat2d=1;MV.run=false;UI.sheets=[];for(const k of ['result','scene','boon','cpick','battle'])S.p[k]=null;const m=me(),p=S.p;p.evolve=false;S.camp.enc=null;SV.bot=false;SV.duel=null;if(SV.on)svClose();
p.run={kind:'gate',rank:0,red:false,room:1,rooms:3,loot:[],gold:0,name:'Movement proof',base:power(m)*.65,cur:{t:'surv',mon:MON.find(m=>m[0]==='Glass Serpent')||MON[0]},done:false};p.eq.w={k:'eq',slot:'w',r:0,n:'Plain Spear',pw:4,v:30};svOpen(p.run);cancelAnimationFrame(SV.raf);SV.E=[];svBoss();
window.setupMotion=()=>{const b=SV.boss,P=SV.P;SV.keys={};SV.joy=null;SV.grace=0;P.inv=100;SV.w.t=100;SV.sk=[];SV.pals=[];SV.SH=[];SV.B=[];SV.TG=[];SV.FX=[];b.x=P.x+100;b.y=P.y;b.cd=20;b.want=100;b.sd=1;delete b.oa;delete b.dgI;svDraw()};
window.poseSnap=()=>JSON.stringify({t:SV.t,P:SV.P,E:SV.E,SH:SV.SH,TG:SV.TG,B:SV.B,FX:SV.FX,w:SV.w});
window.stableDraw=()=>{const a=poseSnap(),b=JSON.stringify(COMBAT2D.bossVisualInfo(SV.boss));for(let i=0;i<30;i++)svDraw();return{native:a===poseSnap(),visual:b===JSON.stringify(COMBAT2D.bossVisualInfo(SV.boss))}};
window.nativeStep=(dt)=>{const r=Math.random;Math.random=()=>.99;try{svStep(dt)}finally{Math.random=r}svDraw()};
window.directionStep=(side)=>{const b=SV.boss; b.sd=side;const x=b.x,y=b.y;nativeStep(1/30);const dx=b.x-x,dy=b.y-y,angle=Math.atan2(dy,dx),m=COMBAT2D.bossVisualInfo(b);return{dx,dy,m,expected:Math.sin(angle)<0?'rear':'front',angle,unchanged:stableDraw()}};
setupMotion()});
await page.waitForTimeout(500);await page.evaluate(()=>svDraw());
const idle=await page.evaluate(()=>({m:COMBAT2D.bossVisualInfo(SV.boss),unchanged:stableDraw()}));assert(idle.m.pose==='idle'&&!idle.m.moving&&idle.m.frame<8&&idle.unchanged.native&&idle.unchanged.visual);
const gateMove=await page.evaluate(()=>[directionStep(1),directionStep(-1)]);for(const m of gateMove){assert(m.m.pose==='walk'&&m.m.moving&&Math.hypot(m.dx,m.dy)>.08);assert.equal(m.m.dir,m.expected);assert(Math.abs(m.m.angle-m.angle)<.00001);assert(m.unchanged.native&&m.unchanged.visual)}assert.notEqual(gateMove[0].m.dir,gateMove[1].m.dir);
await page.screenshot({path:path.join(__dirname,'actual-lord-strafe.jpg'),quality:90});
const gateSlip=await page.evaluate(()=>{const b=SV.boss,x=b.x,y=b.y,oldHp=b.hp;const k=dlHit(b,{});svDraw();const m=COMBAT2D.bossVisualInfo(b);return{k,m,jump:Math.hypot(b.x-x,b.y-y),hp:b.hp===oldHp,dg:b.dg,dgI:b.dgI,unchanged:stableDraw()}});
assert.equal(gateSlip.k,0);assert(gateSlip.hp&&gateSlip.jump>30&&gateSlip.m.pose==='slip'&&gateSlip.m.echo&&gateSlip.unchanged.native&&gateSlip.unchanged.visual);
await page.screenshot({path:path.join(__dirname,'actual-lord-slip.jpg'),quality:90});
const gateAttack=await page.evaluate(()=>{const b=SV.boss;for(let i=0;i<10;i++)nativeStep(.035);b.acts=4;svBossAct(b);svDraw();const a=COMBAT2D.bossVisualInfo(b),warning=SV.TG.map(t=>[t.k,t.x,t.y,t.r,t.w,t.t,t.T]),state=stableDraw();nativeStep(Math.min(.2,(b.oa-SV.t)*.4));return{a,b:COMBAT2D.bossVisualInfo(b),warning,state,sig:b.sig,sigN:b.sigN,openAt:b.oa}});
assert(gateAttack.a.pose==='attack'&&gateAttack.b.pose==='attack'&&gateAttack.b.frame>gateAttack.a.frame&&gateAttack.sigN>0&&gateAttack.warning.length===8&&gateAttack.warning.every(w=>w[0]==='circ'&&w[3]===66&&w[5]===1&&w[6]===1)&&gateAttack.state.native&&gateAttack.state.visual);
await page.screenshot({path:path.join(__dirname,'actual-lord-attack-motion.jpg'),quality:90});
const gateOpen=await page.evaluate(()=>{const b=SV.boss;while(SV.t<b.oa+.08)nativeStep(.033);const x=b.x,y=b.y;nativeStep(.033);return{nativeOpen:dlIsOpen(b),pose:COMBAT2D.bossVisualInfo(b),distance:Math.hypot(b.x-x,b.y-y),unchanged:stableDraw()}});
assert(gateOpen.nativeOpen&&gateOpen.pose.pose==='open'&&!gateOpen.pose.moving&&gateOpen.pose.frame<8&&gateOpen.distance===0&&gateOpen.unchanged.native&&gateOpen.unchanged.visual);
await page.screenshot({path:path.join(__dirname,'actual-lord-opening.jpg'),quality:90});
const fixtures=await page.evaluate(()=>{const m=me(),others=alive().filter(c=>c.id!==m.id&&c.age>=18&&!c.cal&&c.look);return Object.fromEntries(['quick','heavy','gift','plain'].map(k=>[k,others.find(c=>dlStyle(c)===k)?.id||null]))});
const duel=[];
for(const [style,id] of Object.entries(fixtures)){
 assert(id,'no actual named opponent for '+style);
 const setup=await page.evaluate(id=>{SV.duel=null;if(SV.on)svClose();const m=me(),p=S.p,other=S.chars[id];for(const k of ['result','scene','boon','cpick','battle'])p[k]=null;p.run=null;btOpen({title:'Duel motion proof',A:{name:m.name,heroes:[heroUnit(m,0)],troops:[]},B:{name:other.name,heroes:[heroUnit(other,1)],troops:[]},terrain:'arena',done(){},plan:false});cancelAnimationFrame(SV.raf);setupMotion();SV.boss.x=SV.P.x+180;svDraw();return{real:!!SV.duel,radius:SV.boss.r,style:SV.boss.sty,who:other.name}},id);
 assert(setup.real&&setup.radius===16&&setup.style===style);await page.waitForTimeout(400);await page.evaluate(()=>svDraw());
 const movement=await page.evaluate(()=>directionStep(1));assert(movement.m.pose==='walk'&&movement.m.dir===movement.expected&&movement.unchanged.native&&movement.unchanged.visual);
 const slip=await page.evaluate(()=>{const b=SV.boss,x=b.x,y=b.y,result=dlHit(b,{});svDraw();return{result,pose:COMBAT2D.bossVisualInfo(b),jump:Math.hypot(b.x-x,b.y-y),pips:b.dgM,unchanged:stableDraw()}});
 assert(slip.result===0&&slip.pose.pose==='slip'&&slip.pose.echo&&slip.jump>30&&slip.unchanged.native&&slip.unchanged.visual);
 const attack=await page.evaluate(()=>{const b=SV.boss;while(b.dgI>0)nativeStep(.033);dlAct(b);svDraw();const a=COMBAT2D.bossVisualInfo(b),warn=SV.TG.map(t=>[t.k,t.r,t.w,t.t,t.T]),before=stableDraw();nativeStep(Math.min(.12,(b.oa-SV.t)*.4));return{a,b:COMBAT2D.bossVisualInfo(b),warn,time:b.oa-SV.t,before}});
 assert(attack.a.pose==='attack'&&attack.b.pose==='attack'&&attack.b.frame>attack.a.frame&&attack.warn.length>0&&attack.before.native&&attack.before.visual);
 await page.screenshot({path:path.join(__dirname,'actual-duel-'+style+'-pose.jpg'),quality:88});
 const opening=await page.evaluate(()=>{const b=SV.boss;while(SV.t<b.oa+.08)nativeStep(.033);return{nativeOpen:dlIsOpen(b),pose:COMBAT2D.bossVisualInfo(b),unchanged:stableDraw()}});
 assert(opening.nativeOpen&&opening.pose.pose==='open'&&opening.pose.frame<28&&opening.unchanged.native&&opening.unchanged.visual);
 duel.push({setup,movement,slip,attack,opening})
}
const off=await page.evaluate(()=>{META.set.combat2d=0;const b=SV.boss,P=SV.P,g=SV.el.querySelector('canvas').getContext('2d');const before=poseSnap(),result=COMBAT2D.gateDuel(g,b,P,SV.t);svDraw();return{fallback:result===false,unchanged:before===poseSnap()}});
assert(off.fallback&&off.unchanged);assert.deepStrictEqual(errors,[]);
const report={idle,gateMove,gateSlip,gateAttack,gateOpen,duel,off,errors};fs.writeFileSync(path.join(__dirname,'lord-motion-test-result.json'),JSON.stringify(report,null,2)+'\n');console.log(JSON.stringify(report,null,2));
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
