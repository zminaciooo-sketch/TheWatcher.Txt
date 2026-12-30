// Test-only renderer injection on director's main. Real simulation; no www/ files changed.
// CHROMIUM=/path/to/chromium node tools/combat-visual-pilot/prove-levy-mapping.js
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../..'),types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const gateMarker="C(P.x,P.y,P.r,P.inv>0?'#fff':'#f3d98a');g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(P.x,P.y,P.r,0,7);g.stroke();C(P.x+P.fx*8,P.y+P.fy*8,3,'#231505');";
const server=http.createServer((q,r)=>{
 const p=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));
 if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){r.writeHead(404);return r.end()}
 r.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream'});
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
    const clips={idle:12,walk:16,attack:16};const families=['directional','spear','levy-sword','levy-spear'];
    await Promise.all(families.flatMap(family=>['front','rear'].flatMap(dir=>['red','blue'].flatMap(kit=>Object.entries(clips).map(async([action,n])=>{
      const key=[family,dir,kit,action].join('-');const im=await load(root+key+'.png');
      if(im.width!==640||im.height!==160*Math.ceil(n/4))throw Error('wrong atlas extent '+key);
      at[key]=im;
    })))));
    const ground=await load('/www/art/battle/plain.jpg');
    window.pilotDrawCounts={front:0,rear:0,walk:0,idle:0,attack:0,levySword:0,levySpear:0,knightSword:0,knightSpear:0};
    const drawActor=(c,u,t,size=30)=>{
      const action=u.swing>0?'attack':u.mv?'walk':'idle',count=clips[action],frame=action==='attack'?Math.min(count-1,Math.floor((1-Math.min(1,u.swing/.32))*count)):Math.floor((t*(action==='walk'?14:8)+(u.idx||0)*1.71)%count);
      // The ground-plane direction is authoritative. North uses actual new rear art, never a rotated front image.
      const a=u.a||0;const face=Math.sin(a)<0?'rear':'front',flip=Math.cos(a)<0?-1:1;
      const levy=!u.hero&&u.tier<=2,weapon=u.type==='spr'?'spear':'sword';const family=levy?'levy-'+weapon:weapon==='sword'?'directional':'spear';pilotDrawCounts[(levy?'levy':'knight')+(weapon==='sword'?'Sword':'Spear')]++;pilotDrawCounts[face]++;pilotDrawCounts[action]++;
      c.save();c.translate(u.x,u.y);c.scale(flip,1);
      c.fillStyle='#1b1a14a0';c.beginPath();c.ellipse(0,0,size*.19,size*.07,0,0,Math.PI*2);c.fill();
      c.globalAlpha=u.st===2?.35:1; c.drawImage(at[family+'-'+face+'-'+(u.team?'blue':'red')+'-'+action],frame%4*160,Math.floor(frame/4)*160,160,160,-size/2,-size*116/160,size,size);c.restore();
      if(u.swing>0&&u.st===0&&!u.noVfx){
        const q=1-Math.min(1,u.swing/.32);
        if(q>.25&&q<.75){c.save();c.globalAlpha=.6*Math.sin(q*Math.PI);c.strokeStyle=u.team?'#b9dfff':'#ffe6a1';c.lineWidth=1.2;c.beginPath();if(weapon==='spear'){c.moveTo(u.x,u.y-4);c.lineTo(u.x+Math.cos(a)*13,u.y-4+Math.sin(a)*13)}else c.arc(u.x,u.y-4,9,a-.7,a+.7);c.stroke();c.restore()}
      }
    };
    window.pilotDrawActor=drawActor;window.pilotGround=ground;
    const opponent=alive().find(x=>x.id!==me().id&&x.age>=18);
    BT.no3d=true;btOpen({title:'2D tier kit proof',A:{name:'Crimson',troops:[['c1',25],['c2',25],['c5',25],['d4',25]],heroes:[heroUnit(me(),0)],color:'#c04545'},B:{name:'Blue',troops:[['c1',25],['c2',25],['c5',25],['d4',25]],heroes:opponent?[heroUnit(opponent,1)]:[],color:'#539ad1'},terrain:'plain',done(){},plan:true});
    cancelAnimationFrame(BT.raf);
    const n=BT.U.length;const snapshot=()=>JSON.stringify({t:BT.t,U:BT.U.map(u=>[u.x,u.y,u.hp,u.st,u.cd,u.swing,u.sq,u.a]),mor:BT.mor,pr:BT.pr.map(p=>[p.x,p.y,p.t])});
    const kinds={levySword:0,levySpear:0,knightSword:0,knightSpear:0};for(const u of BT.U)if(!u.hero)kinds[(u.tier<=2?'levy':'knight')+(u.type==='spr'?'Spear':'Sword')]++;const squads=BT.G.map(G=>Object.values(G).filter(g=>g.k==='inf'&&g.units.length===10).length);
    btBegin(true);for(const team of [0,1])for(const g of Object.values(BT.G[team])){g.order='charge';g.res=false}btCtl();btHud();
    let meet=0;
    for(let i=0;i<1200&&!BT.over;i++){btStep(1/30);if(BT.U.some(u=>u.swing>0)){meet=i;break}}
    const drawField=(close=false)=>{
      const c=BT.ctx,W=BT.vw,H=BT.vh,zoom=close?Math.min(W/250,H/145):Math.min(W/455,H/220),sx=W/2-FW/2*zoom,sy=H/2-FH/2*zoom;
      const p=(x,y)=>[sx+x*zoom,sy+y*zoom,zoom];
      c.clearRect(0,0,W,H);c.save();c.translate(sx,sy);c.scale(zoom,zoom);c.drawImage(ground,0,0,FW,FH);
      const a=BT.U.filter(u=>u.st!==3).slice().sort((x,y)=>x.y-y.y);
      for(const u of a)drawActor(c,u,BT.t,u.hero?32:25);
      c.restore();btOverlay(p);
    };
    window.pilotDrawField=drawField;bt2Draw=drawField;btHud();
    const before=snapshot();let ms=[];for(let i=0;i<180;i++){const t=performance.now();drawField();ms.push(performance.now()-t)}const after=snapshot();
    ms.sort((a,b)=>a-b);return{actors:n,squads,kinds,met:meet,simulationUnchanged:before===after,drawSubmissionMedian:ms[90],drawSubmissionP95:ms[171],battleTime:BT.t,draws:{...pilotDrawCounts}};
  });
  assert.equal(result.actors,202);assert.deepEqual(result.squads,[10,10]);assert(result.met>0);assert(result.simulationUnchanged);assert(result.draws.front&&result.draws.rear&&result.draws.levySword&&result.draws.levySpear&&result.draws.knightSword&&result.draws.knightSpear);assert.deepEqual(result.kinds,{levySword:50,levySpear:50,knightSword:50,knightSpear:50});
  await page.screenshot({path:path.join(__dirname,'actual-battle-levy-kits.jpg'),quality:92});
  await page.evaluate(()=>{for(let i=0;i<60&&!BT.over;i++)btStep(1/30);pilotDrawField(true);btHud()});
  await page.screenshot({path:path.join(__dirname,'actual-battle-levy-kits-close.jpg'),quality:92});
  assert.equal(errors.length,0,errors.join('; '));
  console.log(JSON.stringify({result,errors,limitations:['Canvas submission only; no physical Android test','Generic tier mapping test: not a production culture/look mapping','Mirrored opposite views; fixed practice camera, not shipped renderer']},null,2));
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});
