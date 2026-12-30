// Test-only renderer injected into the current game. No changes to www/ or its simulation.
// Usage from repository root: node tools/combat-visual-pilot/prove.js
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../..'),types={'.html':'text/html','.js':'text/javascript','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const p=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!p.startsWith(root+path.sep)||!fs.existsSync(p)||fs.statSync(p).isDirectory()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(p)]||'application/octet-stream'});fs.createReadStream(p).pipe(r)});
(async()=>{
 await new Promise(r=>server.listen(0,'127.0.0.1',r));
 const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:960,height:480},deviceScaleFactor:1});
 const errors=[];page.on('pageerror',e=>errors.push(e.message));
 try{
  await page.goto('http://127.0.0.1:'+server.address().port+'/www/');await page.waitForTimeout(600);
  const act=async(a,x)=>{await page.evaluate(([a,x])=>{const el=[...document.querySelectorAll('[data-a="'+a+'"]')].find(e=>x===undefined||e.dataset.x===String(x));if(!el)throw Error('missing '+a);el.click()},[a,x]);await page.waitForTimeout(120)};
  await act('sheet','new');await act('born');await page.fill('input[data-s=name]','Visual pilot').catch(()=>{});await act('begin');await page.waitForTimeout(250);
  const result=await page.evaluate(async()=>{
    if(!S?.p)throw Error('no real game');
    MV.run=false;UI.sheets=[];META.set.tips=0;if($('tip'))$('tip').hidden=true;
    const img=async src=>{const a=new Image();a.src=src;await a.decode();return a};
    const root='/tools/combat-visual-pilot/',at={};
    for(const kit of ['','blue-'])for(const kind of ['idle','walk','attack'])at[kit+kind]=await img(root+'knight-'+kit+kind+'-atlas.png');
    const ground=await img('/www/art/battle/plain.jpg');
    const drawActor=(c,u,t,size=30)=>{
      const kit=u.team?'blue-':'',action=u.swing>0?'attack':u.mv?'walk':'idle',count=action==='idle'?8:12;
      const frame=action==='attack'?Math.min(count-1,Math.floor((1-Math.min(1,u.swing/.32))*count)):Math.floor((t*(action==='walk'?12:6)+u.idx*1.71)%count);
      // Sprite source is 160x160. Anchor (80,116) approximates planted feet. Single SE view mirrored for West.
      const flip=Math.cos(u.a||0)<0?-1:1;
      c.save();c.translate(u.x,u.y);c.scale(flip,1);
      c.fillStyle='#1b1a14a0';c.beginPath();c.ellipse(0,0,size*.19,size*.07,0,0,Math.PI*2);c.fill();
      c.globalAlpha=u.st===2?.35:1; c.drawImage(at[kit+action],frame%4*160,Math.floor(frame/4)*160,160,160,-size/2,-size*116/160,size,size);c.restore();
      if(u.swing>0&&u.st===0){c.strokeStyle=u.team?'#b9dfffad':'#f9d775a0';c.lineWidth=.9;c.beginPath();c.arc(u.x,u.y-4,9,(u.a||0)-.7,(u.a||0)+.7);c.stroke()}
    };
    window.pilotDrawActor=drawActor;window.pilotGround=ground;
    BT.no3d=true;btOpen({title:'2D art pilot',A:{name:'Crimson',troops:[['c1',38]],heroes:[],color:'#c04545'},B:{name:'Blue',troops:[['c1',38]],heroes:[],color:'#539ad1'},terrain:'plain',done(){},plan:true});
    cancelAnimationFrame(BT.raf);
    const n=BT.U.length;const snapshot=()=>JSON.stringify({t:BT.t,U:BT.U.map(u=>[u.x,u.y,u.hp,u.st,u.cd,u.swing]),mor:BT.mor});
    // Simulation is still the original battle engine. Move formations naturally toward each other.
    btBegin(true);for(const team of [0,1])for(const g of Object.values(BT.G[team]))g.order='charge';btCtl();btHud();
    let meet=0;
    for(let i=0;i<1200&&!BT.over;i++){btStep(1/30);if(BT.U.some(u=>u.swing>0)){meet=i;break}}
    const drawField=()=>{
      const c=BT.ctx,W=BT.vw,H=BT.vh,zoom=H/175,sx=W/2-FW/2*zoom,sy=H/2-FH/2*zoom;
      const p=(x,y)=>[sx+x*zoom,sy+y*zoom,zoom];
      c.clearRect(0,0,W,H);c.save();c.translate(sx,sy);c.scale(zoom,zoom);c.drawImage(ground,0,0,FW,FH);
      const a=BT.U.filter(u=>u.st!==3).slice().sort((x,y)=>x.y-y.y);
      for(const u of a)drawActor(c,u,BT.t,27);
      c.restore();btOverlay(p);
    };
    window.pilotDrawField=drawField;bt2Draw=drawField;btHud();
    const before=snapshot();let frames=0,ms=[];for(let i=0;i<180;i++){const t=performance.now();drawField();ms.push(performance.now()-t);frames++}const after=snapshot();
    ms.sort((a,b)=>a-b);return{actors:n,met:meet,simulationUnchanged:before===after,drawSubmissionMedian:ms[90],drawSubmissionP95:ms[171],battleTime:BT.t};
  });
  assert.equal(result.actors,76);assert(result.met>0);assert(result.simulationUnchanged);
  await page.screenshot({path:path.join(__dirname,'actual-battle-pilot.jpg'),quality:92});
  // Screenshot a second moment after the same engine continues, not a pre-composed mockup.
  await page.evaluate(()=>{for(let i=0;i<45&&!BT.over;i++)btStep(1/30);pilotDrawField();btHud()});
  await page.screenshot({path:path.join(__dirname,'actual-battle-pilot-2.jpg'),quality:92});
  // Capture motion from the actual simulation (optional, outside shipped game).
  if(process.env.RECORD==='1'){
    const dir=path.join(__dirname,'recording-temp');fs.mkdirSync(dir,{recursive:true});
    for(let i=0;i<60;i++){
      await page.evaluate(()=>{for(let j=0;j<2&&!BT.over;j++)btStep(1/30);pilotDrawField();btHud()});
      await page.screenshot({path:path.join(dir,String(i).padStart(3,'0')+'.jpg'),quality:83});
    }
  }
  // Separate gate-size draw submission stress; 230 visual sprites over real terrain, not 230 real monsters.
  // This isolates the rough rendering cost; desktop headless timings are not phone FPS.
  const gateStress=await page.evaluate(()=>{
    const cv=document.createElement('canvas');cv.width=960;cv.height=480;const c=cv.getContext('2d'),U=Array.from({length:230},(_,i)=>({x:20+(i%23)*40,y:20+Math.floor(i/23)*44,team:i%2,idx:i,a:i%2?0:Math.PI,mv:true,swing:0,st:0}));const ms=[];
    for(let i=0;i<120;i++){const t=performance.now();c.drawImage(pilotGround,0,0,960,480);for(const u of U)pilotDrawActor(c,u,i/30,52);ms.push(performance.now()-t)}
    ms.sort((a,b)=>a-b);return{syntheticActors:U.length,median:ms[60],p95:ms[114]};
  });
  assert.equal(errors.length,0,errors.join('; '));
  console.log(JSON.stringify({result,gateStress,errors},null,2));
 }finally{await browser.close();server.close()}
})().catch(e=>{console.error(e);process.exit(1)});
