// Real, opt-in runtime validation (no source rewrites). CHROMIUM=/path/to/chromium node tools/combat-visual-pilot/prove-runtime-combat.js
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../..','www'),types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const p=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream'});fs.createReadStream(p).pipe(r)});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:960,height:480},deviceScaleFactor:1});
 const errors=[],combatRequests=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());page.on('request',q=>{if(q.url().includes('/art/combat/'))combatRequests.push(q.url())});
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForTimeout(500);
  const act=async(a,x)=>{await page.evaluate(([a,x])=>{const el=[...document.querySelectorAll('[data-a="'+a+'"]')].find(e=>x===undefined||e.dataset.x===String(x));if(!el)throw Error('missing '+a+' '+x);el.click()},[a,x]);await page.waitForTimeout(130)};
  await act('sheet','new');await act('born');await page.fill('input[data-s=name]','Visual pilot').catch(()=>{});await act('begin');await page.waitForTimeout(250);
  const defaults=await page.evaluate(()=>{
    MV.run=false;UI.sheets=[];META.set.tips=0;if($('tip'))$('tip').hidden=true;
    const battle={title:'Default fallback',A:{name:'Crimson',troops:[['c1',8]],heroes:[]},B:{name:'Blue',troops:[['c2',8]],heroes:[]},terrain:'plain',done(){},plan:true};
    BT.no3d=true;btOpen(battle);cancelAnimationFrame(BT.raf);bt2Draw();
    const out={setting:META.set.combat2d,active:COMBAT2D.active,flat:!!BT.ctx};btClose();return out
  });
  assert.equal(defaults.setting,0);assert(!defaults.active&&defaults.flat);assert.equal(combatRequests.length,0);
  // Real menu toggle; check persisted META rather than editing test-only setting.
  await page.evaluate(()=>A.sheet('menu'));
  const button=await page.locator('[data-a="toggle"][data-x="combat2d"]').count();assert.equal(button,1);
  assert((await page.locator('[data-a="toggle"][data-x="combat2d"]').textContent()).includes('off'));
  await act('toggle','combat2d');
  assert(await page.evaluate(()=>META.set.combat2d===1&&JSON.parse(localStorage.getItem(MKEY)).set.combat2d===1));
  await page.evaluate(()=>{UI.sheets=[];draw()});
  const battleOpen=await page.evaluate(()=>{
    const other=alive().find(x=>x.id!==me().id&&x.age>=18);const troops=[['c1',20],['c2',20],['c5',30],['c2b',20],['c3c',10]];
    BT.no3d=false;
    btOpen({title:'Illustrated runtime test',A:{name:'Crimson',troops,heroes:[heroUnit(me(),0)],color:'#c04545'},B:{name:'Blue',troops,heroes:other?[heroUnit(other,1)]:[],color:'#539ad1'},terrain:'plain',done(){},plan:true});
    cancelAnimationFrame(BT.raf);bt2Draw();window.fieldSnap=()=>JSON.stringify({t:BT.t,U:BT.U.map(u=>[u.x,u.y,u.hp,u.st,u.cd,u.swing,u.sq]),mor:BT.mor});
    return{active:COMBAT2D.active,three:!!BT.three,actors:BT.U.length,squads:BT.G.map(G=>Object.values(G).filter(g=>g.k!=='hero'&&g.units.length===10).length)}
  });
  assert(battleOpen.active&&!battleOpen.three&&battleOpen.actors===202);
  await page.waitForTimeout(500);await page.evaluate(()=>bt2Draw());await page.waitForTimeout(250);
  const battle=await page.evaluate(()=>{
    const before=fieldSnap();for(let i=0;i<20;i++)bt2Draw();const unchanged=before===fieldSnap();
    let err=0;for(let i=0;i<30;i++){const x=i*FW/30,y=(29-i)*FH/30,[sx,sy]=COMBAT2D.project(x,y),[rx,ry]=btPoint(sx,sy);err=Math.max(err,Math.abs(x-rx),Math.abs(y-ry))}
    const u=BT.G[0].inf.units[0],[sx,sy]=COMBAT2D.project(u.x,u.y),r=$('btwrap').getBoundingClientRect();
    return{unchanged,error:err,stats:{...COMBAT2D.stats},tap:{x:r.left+sx,y:r.top+sy,squad:u.sq}}
  });
  assert(battle.unchanged&&battle.error<1e-8&&battle.stats.illustrated===202&&battle.stats.fallback===0);
  await page.screenshot({path:path.join(__dirname,'runtime-deployment.jpg'),quality:92});
  await page.mouse.click(battle.tap.x,battle.tap.y);assert.equal(await page.evaluate(()=>BT.sel),battle.tap.squad);
  await page.locator('[data-bt="res"]').click();assert(await page.evaluate(()=>BT.G[0][BT.sel].res));
  await page.locator('[data-bt="begin"]').click();assert(await page.evaluate(()=>BT.phase==='run'));
  await page.locator('[data-bt="commit"]').click();assert(await page.evaluate(()=>!BT.G[0].inf.res&&BT.G[0].inf.order==='charge'));
  const cam0=await page.evaluate(()=>({...COMBAT2D.cam}));
  const r=await page.locator('#btwrap').boundingBox();await page.mouse.move(r.x+r.width/2,r.y+r.height/2);for(let i=0;i<7;i++)await page.mouse.wheel(0,-120);
  await page.mouse.down();await page.mouse.move(r.x+r.width/2,r.y+r.height/2-70,{steps:10});await page.mouse.up();
  const cam1=await page.evaluate(()=>{bt2Draw();const [x,y]=COMBAT2D.project(FW*.4,FH*.6),[rx,ry]=btPoint(x,y);return{...COMBAT2D.cam,error:Math.max(Math.abs(rx-FW*.4),Math.abs(ry-FH*.6)),recam:!$('btrecam').hidden}});
  assert(cam1.free&&cam1.zoom>cam0.zoom&&cam1.error<1e-8&&cam1.recam);
  await page.locator('#btrecam').click();assert(await page.evaluate(()=>!COMBAT2D.cam.free));
  await page.setViewportSize({width:880,height:420});await page.waitForTimeout(100);
  const resize=await page.evaluate(()=>{bt2Draw();const [x,y]=COMBAT2D.project(200,300),[rx,ry]=btPoint(x,y);return{error:Math.max(Math.abs(rx-200),Math.abs(ry-300)),w:BT.vw,h:BT.vh}});
  assert(resize.error<1e-8);
  const combat=await page.evaluate(async()=>{
    for(const G of BT.G)for(const g of Object.values(G)){g.order='charge';g.res=false}
    for(let i=0;i<180&&!BT.over;i++)btStep(1/30);
    bt2Draw();await new Promise(r=>setTimeout(r,200));bt2Draw();
    const before=fieldSnap();const samples=[];for(let i=0;i<60;i++)await new Promise(resolve=>requestAnimationFrame(()=>{const t=performance.now();bt2Draw();samples.push(performance.now()-t);resolve()}));samples.sort((a,b)=>a-b);
    return{unchanged:before===fieldSnap(),stats:{...COMBAT2D.stats},median:samples[30],p95:samples[57]}
  });
  assert(combat.unchanged&&combat.stats.illustrated>0&&combat.stats.fallback===0);
  await page.screenshot({path:path.join(__dirname,'runtime-battle.jpg'),quality:92});
  const siege=await page.evaluate(()=>{
    btClose();const restored=!COMBAT2D.active&&BT.no3d===false;
    btOpen({title:'Siege fallback',A:{name:'Crimson',troops:[['c2',12]],heroes:[]},B:{name:'Blue',troops:[['c2b',12]],heroes:[]},terrain:'ruin',siege:{lvl:1,def:1},done(){},plan:true});
    cancelAnimationFrame(BT.raf);bt2Draw();const gate=JSON.stringify(BT.wall.gate);for(let i=0;i<5;i++)bt2Draw();return{active:COMBAT2D.active,restored,wall:!!BT.wall,gateUnchanged:gate===JSON.stringify(BT.wall.gate),stats:{...COMBAT2D.stats}}
  });
  assert(siege.active&&siege.restored&&siege.wall&&siege.gateUnchanged);
  await page.screenshot({path:path.join(__dirname,'runtime-siege.jpg'),quality:92});
  const duelTransfer=await page.evaluate(()=>{
    btClose();let result=null;const m=me();SV.bot=true;const hero=heroUnit(m,0),foe=bossUnit('Captain',power(m)*.5,1);
    btOpen({title:'Illustrated transfer',A:{name:'Crimson',troops:[['c1',10]],heroes:[hero],color:'#c04545'},B:{name:'Blue',troops:[['c2',10]],heroes:[foe],color:'#539ad1',temper:'aggressive'},terrain:'plain',done(r){result=r},plan:true});
    cancelAnimationFrame(BT.raf);const before=COMBAT2D.active;btOffer();const transfer=!BT.on&&SV.on&&!!SV.duel&&COMBAT2D.session===false&&!COMBAT2D.active&&BT.no3d===false;
    if(SV.duel){SV.won=true;dlFinish('win')}SV.bot=false;return{before,transfer,settled:!!result&&result.single===1&&result.A.dead===0};
  });
  assert(duelTransfer.before&&duelTransfer.transfer&&duelTransfer.settled);
  const gateOpen=await page.evaluate(()=>{
    if(BT.on)btClose();MV.run=false;const p=S.p,m=me();for(const k of ['result','scene','boon','cpick','battle'])p[k]=null;p.evolve=false;S.camp.enc=null;SV.bot=false;
    p.run={kind:'gate',rank:0,red:false,room:1,rooms:3,loot:[],gold:0,name:'Illustrated gate',base:power(m)*.65,cur:{t:'surv',mon:['Thing','beast']},done:false};
    p.eq.w={k:'eq',slot:'w',r:0,n:'Plain Spear',pw:4,v:30};p.eq.a={k:'eq',slot:'a',r:0,n:'Plain Gambeson',pw:3,v:20};svOpen(p.run);cancelAnimationFrame(SV.raf);
    svRing('grunt',24,120);SV.keys={r:1,u:1};for(let i=0;i<30;i++)svStep(1/30);svDraw();svHud();
    return {realRun:SV.on&&SV.run.kind==='gate',enemies:SV.E.length,weapon:SV.w.name}
  });
  assert(gateOpen.realRun&&gateOpen.enemies>0&&gateOpen.weapon==='Spear');
  await page.waitForTimeout(500);await page.evaluate(()=>svDraw());await page.waitForTimeout(200);
  const gate=await page.evaluate(()=>{
    const snap=()=>JSON.stringify({t:SV.t,P:SV.P,E:SV.E.map(e=>[e.x,e.y,e.hp,e.k]),TG:SV.TG,FX:SV.FX});const before=snap();for(let i=0;i<20;i++)svDraw();
    return{unchanged:before===snap(),stats:{...COMBAT2D.gateStats}}
  });
  assert(gate.unchanged&&gate.stats.hero>0&&gate.stats.grunt>0&&gate.stats.floor>0);
  await page.screenshot({path:path.join(__dirname,'runtime-gate.jpg'),quality:92});
  const attack=await page.evaluate(()=>{
    const P=SV.P;SV.keys={};svSpawn('grunt',P.x+40,P.y-40,{hp:svHp('grunt')*8,mhp:svHp('grunt')*8});let line;
    for(let i=0;i<50;i++){svStep(1/30);line=SV.FX.find(f=>f.k==='line');if(line)break}
    svDraw();svHud();return{realLine:!!line,radius:line?.R}
  });
  assert(attack.realLine&&attack.radius===170);await page.waitForTimeout(250);await page.evaluate(()=>svDraw());
  assert((await page.evaluate(()=>COMBAT2D.gateStats.vfx))>0);
  await page.screenshot({path:path.join(__dirname,'runtime-gate-attack.jpg'),quality:92});
  const warning=await page.evaluate(()=>{
    svBoss();svBossAct(SV.boss);const before=JSON.stringify(SV.TG);svDraw();svHud();return {count:SV.TG.length,radius:SV.TG[0]?.r,unchanged:before===JSON.stringify(SV.TG)}
  });
  assert(warning.count===3&&warning.radius===92&&warning.unchanged);
  await page.screenshot({path:path.join(__dirname,'runtime-gate-warning.jpg'),quality:92});
  const off=await page.evaluate(()=>{const prev={...COMBAT2D.gateStats};META.set.combat2d=0;svDraw();return{unchanged:JSON.stringify(prev)===JSON.stringify(COMBAT2D.gateStats),setting:META.set.combat2d}});
  assert(off.unchanged&&off.setting===0);assert.equal(errors.length,0,errors.join('; '));
  console.log(JSON.stringify({defaults,battleOpen,battle,cam0,cam1,resize,combat,siege,duelTransfer,gateOpen,gate,attack,warning,off,combatRequests:new Set(combatRequests).size,errors},null,2));
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});
