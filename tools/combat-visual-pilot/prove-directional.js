// Test-only renderer injection on director's main. Real simulation; no www/ files changed.
// CHROMIUM=/path/to/chromium node tools/combat-visual-pilot/prove-directional.js
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../..'),types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const gateMarker="C(P.x,P.y,P.r,P.inv>0?'#fff':'#f3d98a');g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(P.x,P.y,P.r,0,7);g.stroke();C(P.x+P.fx*8,P.y+P.fy*8,3,'#231505');";
const server=http.createServer((q,r)=>{
 const p=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
 if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){r.writeHead(404);return r.end()}
 r.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream'});
 // Only the hero glyph in the test server's response is replaced, at its existing draw position.
 if(p===path.join(root,'www/surv.js')){
   let code=fs.readFileSync(p,'utf8');
   if(code.split(gateMarker).length!==2)throw Error('gate render seam changed; re-audit exact hero marker');
   return r.end(code.replace(gateMarker,'if(window.pilotHeroDraw){window.pilotHeroDraw(g,P,SV.t)}else{'+gateMarker+'}'));
 }
 fs.createReadStream(p).pipe(r)
});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:960,height:480},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/www/');await page.waitForTimeout(500);
  const act=async(a,x)=>{await page.evaluate(([a,x])=>{const el=[...document.querySelectorAll('[data-a="'+a+'"]')].find(e=>x===undefined||e.dataset.x===String(x));if(!el)throw Error('missing '+a);el.click()},[a,x]);await page.waitForTimeout(120)};
  await act('sheet','new');await act('born');await page.fill('input[data-s=name]','Visual pilot').catch(()=>{});await act('begin');await page.waitForTimeout(250);
  const result=await page.evaluate(async()=>{
    if(!S?.p)throw Error('no real game');
    MV.run=false;UI.sheets=[];META.set.tips=0;if($('tip'))$('tip').hidden=true;
    const load=async src=>{const im=new Image();im.src=src;await im.decode();return im};
    const root='/tools/combat-visual-pilot/',at={};
    const clips={idle:12,walk:16,attack:16};
    await Promise.all(['front','rear'].flatMap(dir=>['red','blue'].flatMap(kit=>Object.entries(clips).map(async([action,n])=>{
      const key=[dir,kit,action].join('-');const im=await load(root+'directional-'+key+'.png');
      if(im.width!==640||im.height!==160*Math.ceil(n/4))throw Error('wrong atlas extent '+key);
      at[key]=im;
    }))));
    const ground=await load('/www/art/battle/plain.jpg');
    window.pilotDrawCounts={front:0,rear:0,walk:0,idle:0,attack:0};
    const drawActor=(c,u,t,size=30)=>{
      const action=u.swing>0?'attack':u.mv?'walk':'idle',count=clips[action],frame=action==='attack'?Math.min(count-1,Math.floor((1-Math.min(1,u.swing/.32))*count)):Math.floor((t*(action==='walk'?14:8)+(u.idx||0)*1.71)%count);
      // The ground-plane direction is authoritative. North uses actual new rear art, never a rotated front image.
      const a=u.a||0;const face=Math.sin(a)<0?'rear':'front',flip=Math.cos(a)<0?-1:1;
      pilotDrawCounts[face]++;pilotDrawCounts[action]++;
      c.save();c.translate(u.x,u.y);c.scale(flip,1);
      c.fillStyle='#1b1a14a0';c.beginPath();c.ellipse(0,0,size*.19,size*.07,0,0,Math.PI*2);c.fill();
      c.globalAlpha=u.st===2?.35:1; c.drawImage(at[face+'-'+(u.team?'blue':'red')+'-'+action],frame%4*160,Math.floor(frame/4)*160,160,160,-size/2,-size*116/160,size,size);c.restore();
      if(u.swing>0&&u.st===0&&!u.noVfx){
        const q=1-Math.min(1,u.swing/.32);
        if(q>.25&&q<.75){c.save();c.globalAlpha=.6*Math.sin(q*Math.PI);c.strokeStyle=u.team?'#b9dfff':'#ffe6a1';c.lineWidth=1.2;c.beginPath();c.arc(u.x,u.y-4,9,a-.7,a+.7);c.stroke();c.restore()}
      }
    };
    window.pilotDrawActor=drawActor;window.pilotGround=ground;
    const opponent=alive().find(x=>x.id!==me().id&&x.age>=18);
    BT.no3d=true;btOpen({title:'2D directional pilot',A:{name:'Crimson',troops:[['c1',100]],heroes:[heroUnit(me(),0)],color:'#c04545'},B:{name:'Blue',troops:[['c1',100]],heroes:opponent?[heroUnit(opponent,1)]:[],color:'#539ad1'},terrain:'plain',done(){},plan:true});
    cancelAnimationFrame(BT.raf);
    const n=BT.U.length;const snapshot=()=>JSON.stringify({t:BT.t,U:BT.U.map(u=>[u.x,u.y,u.hp,u.st,u.cd,u.swing,u.sq,u.a]),mor:BT.mor,pr:BT.pr.map(p=>[p.x,p.y,p.t])});
    const squads=BT.G.map(G=>Object.values(G).filter(g=>g.k==='inf'&&g.units.length===10).length);
    btBegin(true);for(const team of [0,1])for(const g of Object.values(BT.G[team])){g.order='charge';g.res=false}btCtl();btHud();
    let meet=0;
    for(let i=0;i<1200&&!BT.over;i++){btStep(1/30);if(BT.U.some(u=>u.swing>0)){meet=i;break}}
    const drawField=()=>{
      const c=BT.ctx,W=BT.vw,H=BT.vh,zoom=Math.min(W/455,H/220),sx=W/2-FW/2*zoom,sy=H/2-FH/2*zoom;
      const p=(x,y)=>[sx+x*zoom,sy+y*zoom,zoom];
      c.clearRect(0,0,W,H);c.save();c.translate(sx,sy);c.scale(zoom,zoom);c.drawImage(ground,0,0,FW,FH);
      const a=BT.U.filter(u=>u.st!==3).slice().sort((x,y)=>x.y-y.y);
      for(const u of a)drawActor(c,u,BT.t,u.hero?32:25);
      c.restore();btOverlay(p);
    };
    window.pilotDrawField=drawField;bt2Draw=drawField;btHud();
    const before=snapshot();let ms=[];for(let i=0;i<180;i++){const t=performance.now();drawField();ms.push(performance.now()-t)}const after=snapshot();
    ms.sort((a,b)=>a-b);return{actors:n,squads,met:meet,simulationUnchanged:before===after,drawSubmissionMedian:ms[90],drawSubmissionP95:ms[171],battleTime:BT.t,draws:{...pilotDrawCounts}};
  });
  assert.equal(result.actors,202);assert.deepEqual(result.squads,[10,10]);assert(result.met>0);assert(result.simulationUnchanged);assert(result.draws.front&&result.draws.rear);
  await page.screenshot({path:path.join(__dirname,'actual-battle-directional.jpg'),quality:92});
  await page.evaluate(()=>{for(let i=0;i<60&&!BT.over;i++)btStep(1/30);pilotDrawField();btHud()});
  await page.screenshot({path:path.join(__dirname,'actual-battle-directional-2.jpg'),quality:92});
  // Real gate proof: run the current survival loop and change only test server's hero marker.
  const gate=await page.evaluate(()=>{
    cancelAnimationFrame(BT.raf);BT.on=false;$('battle').hidden=true;MV.run=false;
    const p=S.p,m=me();for(const k of ['result','scene','boon','cpick','battle'])p[k]=null;p.evolve=false;S.camp.enc=null;SV.bot=false;
    p.run={kind:'gate',rank:0,red:false,room:1,rooms:3,loot:[],gold:0,name:'Directional visual proof',base:power(m)*.65,cur:{t:'surv',mon:['Thing','beast']},done:false};
    p.eq.w=null;p.cls='';svOpen(p.run);cancelAnimationFrame(SV.raf);
    let visualDraws={front:0,rear:0,attack:0,walk:0};
    window.pilotHeroDraw=(g,P,t)=>{
      const fx=(SV.FX||[]).findLast(f=>f.k==='arc'||f.k==='line');
      const moving=!!(SV.keys.r||SV.keys.l||SV.keys.u||SV.keys.d||SV.joy?.dx||SV.joy?.dy);
      const a=fx?.a??Math.atan2(P.fy,P.fx);const swing=fx?Math.max(.0001,Math.min(.32,fx.t*2)):0;
      visualDraws[Math.sin(a)<0?'rear':'front']++;if(swing)visualDraws.attack++;else if(moving)visualDraws.walk++;
      pilotDrawActor(g,{x:P.x,y:P.y,a,mv:moving,swing,team:0,idx:0,st:0,noVfx:true},t,88);
      // Original invincibility/status glow omitted only in this test marker; the existing ward and attack effects remain.
    };
    window.pilotGateStep=(steps,dir)=>{
      SV.keys=dir;
      for(let i=0;i<steps&&SV.phase==='run';i++)svStep(1/30);
      svDraw();svHud();
    };
    window.pilotGateStep(12,{r:1,u:1});
    window.pilotGateStep(22,{r:1,u:1});
    const capture=()=>JSON.stringify({t:SV.t,phase:SV.phase,P:SV.P,E:SV.E.map(e=>[e.x,e.y,e.hp,e.k]),TG:SV.TG,FX:SV.FX,w:SV.w,kills:SV.kills});
    const before=capture();let ms=[];
    for(let i=0;i<120;i++){const t=performance.now();svDraw();ms.push(performance.now()-t)}
    ms.sort((a,b)=>a-b);
    return{realRun:SV.run.kind==='gate'&&SV.on,simulationUnchanged:before===capture(),enemies:SV.E.length,draws:visualDraws,view:SV.view,time:SV.t,submissionMedian:ms[60],submissionP95:ms[114]};
  });
  assert(gate.realRun&&gate.enemies>0&&gate.simulationUnchanged&&gate.draws.rear>0);
  await page.screenshot({path:path.join(__dirname,'actual-gate-hero-rear.jpg'),quality:93});
  await page.evaluate(()=>{pilotGateStep(8,{r:1,d:1});});
  await page.screenshot({path:path.join(__dirname,'actual-gate-hero-front.jpg'),quality:93});
  const attackProof=await page.evaluate(()=>{
    // Arrange a nearby real enemy using the game's own spawn function. The next swing and FX are produced by svStep.
    const P=SV.P;
    svSpawn('grunt',P.x+40,P.y-40,{hp:svHp('grunt')*8,mhp:svHp('grunt')*8});
    let arc;
    for(let i=0;i<50;i++){pilotGateStep(1,{});arc=SV.FX.find(f=>f.k==='arc');if(arc)break}
    if(!arc)throw Error('real arc attack not observed');
    svDraw();svHud();
    return{realArc:arc.k==='arc',radius:arc.R,angle:arc.a,weapon:SV.w.name,near:SV.E.length};
  });
  assert(attackProof.realArc&&attackProof.radius>0);
  await page.screenshot({path:path.join(__dirname,'actual-gate-hero-attack.jpg'),quality:93});
  if(process.env.RECORD==='1'){
   const dir=path.join(__dirname,'direction-recording-temp');fs.mkdirSync(dir,{recursive:true});
   for(let i=0;i<48;i++){await page.evaluate(i=>pilotGateStep(2,i<24?{r:1,u:1}:{r:1,d:1}),i);await page.screenshot({path:path.join(dir,String(i).padStart(3,'0')+'.jpg'),quality:83});}
  }
  assert.equal(errors.length,0,errors.join('; '));
  console.log(JSON.stringify({result,gate,attackProof,errors,limitations:['Canvas submission only; no physical Android test','Both diagonal view pairs use horizontal mirroring for the opposite side','Gate hero art only; original monster/gift/telegraph glyphs unchanged','Fixed practice camera, not shipped renderer']},null,2));
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});
