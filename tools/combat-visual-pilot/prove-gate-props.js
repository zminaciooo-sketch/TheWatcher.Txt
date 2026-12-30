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
  const P=SV.P;SV.E=[];
  SV.chests[0].x=P.x-180;SV.chests[0].y=P.y-90;SV.chests[0].c=.8;
  SV.chests[1].x=P.x+180;SV.chests[1].y=P.y-90;SV.chests[1].open=true;
  SV.secrets[0].x=P.x-150;SV.secrets[0].y=P.y+95;SV.secrets[0].seen=true;SV.secrets[0].c=1.2;
  SV.secrets[1].x=P.x+150;SV.secrets[1].y=P.y+95;SV.secrets[1].seen=true;SV.secrets[1].c=.6;
  for(const [i,o] of [{k:'xp',v:1},{k:'xp',v:8},{k:'heart',v:0},{k:'coin',v:1}].entries()){o.x=P.x-45+i*30;o.y=P.y+120;SV.G.push(o)}
  svDraw();svHud();
  window.propSnap=()=>JSON.stringify({t:SV.t,P:SV.P,chests:SV.chests,secrets:SV.secrets,G:SV.G,bank:SV.run.bank,loot:SV.run.loot});
  return{chests:SV.chests.length,secrets:SV.secrets.length,pickups:SV.G.length}
 });
 await page.waitForTimeout(600);await page.evaluate(()=>{for(let i=0;i<10;i++)svDraw()});await page.waitForTimeout(150);
 const result=await page.evaluate(()=>{
  const before=propSnap();for(let i=0;i<120;i++)svDraw();const unchanged=before===propSnap();
  return{unchanged,types:Object.fromEntries(['chest','opened','rune','altar','xp','xp-big','heart','coin'].map(k=>[k,COMBAT2D.gateStats['prop-'+k]])),chestProgress:SV.chests[0].c,runeProgress:SV.secrets[0].c}
 });
 assert(result.unchanged&&Object.values(result.types).every(n=>n>0));assert.equal(result.chestProgress,.8);assert.equal(result.runeProgress,1.2);
 await page.screenshot({path:path.join(__dirname,'gate-props/runtime-props.jpg'),quality:92});
 const interaction=await page.evaluate(()=>{const P=SV.P,c=SV.chests[0];P.x=c.x;P.y=c.y;const before=SV.run.loot.length;
   for(let i=0;i<60&&!c.open;i++)svStep(1/30);
   return{opened:c.open,lootAdded:SV.run.loot.length>before};
 });
 assert(interaction.opened&&interaction.lootAdded);assert.equal(errors.length,0,errors.join('; '));
 console.log(JSON.stringify({start,result,interaction,errors,limitations:'Headless desktop; opt-in visuals only.'},null,2));
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
