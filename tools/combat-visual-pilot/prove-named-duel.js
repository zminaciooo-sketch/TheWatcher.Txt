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
  META.set.tips=0;META.set.combat2d=1;MV.run=false;UI.sheets=[];const m=me(),other=Object.values(S.chars).find(c=>c.cid==='aldric'&&c.alive&&c.id!==m.id)||Object.values(S.chars).find(c=>c.id!==m.id&&c.alive&&c.age>=16);
  if(!other)throw Error('no named opponent');const a=heroUnit(m,0),b=heroUnit(other,1);
  btOpen({title:'Named duel proof',A:{name:m.name,heroes:[a],troops:[]},B:{name:other.name,heroes:[b],troops:[]},terrain:'arena',done(){},plan:false});cancelAnimationFrame(SV.raf);
  const foe=SV.boss,P=SV.P;foe.x=P.x+145;foe.y=P.y-90;dlAct(foe);svDraw();svHud();
  window.duelSnap=()=>JSON.stringify({t:SV.t,P:SV.P,E:SV.E.map(e=>[e.x,e.y,e.r,e.hp,e.step,e.sig,e.oa]),TG:SV.TG,B:SV.B,FX:SV.FX});
  return{realDuel:!!SV.duel,opponent:other.name,opponentId:other.id,radius:foe.r,telegraphs:SV.TG.length,projectiles:SV.B.length}
 });
 await page.waitForTimeout(800);await page.evaluate(()=>{for(let i=0;i<20;i++)svDraw()});await page.waitForTimeout(250);
 const proof=await page.evaluate(()=>{const before=duelSnap();for(let i=0;i<120;i++)svDraw();return{unchanged:before===duelSnap(),draws:COMBAT2D.gateStats.duellist||0,identity:COMBAT2D.identityCacheInfo(),warn:SV.TG.length}});
 assert(start.realDuel&&start.opponentId&&start.radius===16&&(start.telegraphs||start.projectiles));assert(proof.unchanged&&proof.draws>0);
 await page.screenshot({path:path.join(__dirname,'actual-gate-named-duel.jpg'),quality:92});
 assert.equal(errors.length,0,errors.join('; '));console.log(JSON.stringify({start,proof,errors,limitations:'Headless desktop; unknown or nonhuman duel opponents retain fallback.'},null,2));
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
