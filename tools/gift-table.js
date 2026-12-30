// Which level-up gifts carry a gate? For each gift, the stand-in plays gates taking that gift whenever it is offered
// (and otherwise picking at random), and the table shows how those runs went against runs that pick at random throughout.
//   node tools/gift-table.js 1.5 8 0 [mend,keen]    (gate power as a share of the player's; runs per gift; gate rank; optionally only these gifts)
// Columns: gift, wins, average lowest health %, average seconds the lord lasted (wins only), average kills.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const R=path.join(__dirname,'..'),Q=+process.argv[2]||1.5,N=+process.argv[3]||8,RK=+process.argv[4]||0;
const s=http.createServer((q,r)=>{const f=path.join(R,'www',decodeURI(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html':'application/octet-stream'});r.end(e?'':d)})}).listen(0,async()=>{
const b=await chromium.launch(),p0=await b.newPage();await p0.goto('http://localhost:'+s.address().port+'/');await p0.waitForTimeout(400);const only=(process.argv[5]||'').split(',').filter(Boolean),gifts=['(random)',...await p0.evaluate(()=>Object.keys(SVU))].filter(k=>!only.length||only.includes(k));await p0.close();
const rows=[];for(let g=0;g<gifts.length;g+=5)rows.push(...await Promise.all(gifts.slice(g,g+5).map(async k=>{const p=await b.newPage();p.on('pageerror',e=>console.log('ERR',e.message));p.on('dialog',d=>d.accept());await p.goto('http://localhost:'+s.address().port+'/');await p.waitForTimeout(400);
 const act=async(a,x)=>{await p.evaluate(([a,x])=>[...document.querySelectorAll(`[data-a="${a}"]`)].find(e=>x===undefined||e.dataset.x===String(x))?.click(),[a,x]);await p.waitForTimeout(150)};await act('sheet','new');await act('born');await act('begin');await p.waitForTimeout(400);
 const r=await p.evaluate(([k,q,rk,n])=>{MV.run=false;const P=S.p,m=me(),out={k,win:0,low:0,lord:0,kills:0,lv:0,got:0};window.SV_BOTPREF=k==='(random)'?[]:[k];
  for(let j=0;j<n;j++){for(const x of['result','scene','boon','cpick','battle'])P[x]=null;P.evolve=false;S.camp.enc=null;m.hp=m.mhp;SV.bot=true;if(SV.on)svClose();
   P.run={kind:'gate',rank:rk,red:false,room:1,rooms:3,loot:[],gold:0,name:'test gate',base:power(m)*q,cur:{t:'surv',mon:['Thing','beast']},done:false};svOpen(P.run);let lowest=1;
   for(let i=0;i<30*1300&&SV.phase!=='end'&&SV.phase!=='ask';i++){svStep(1/30);lowest=Math.min(lowest,SV.P.hp/SV.P.mhp)}
   const won=!SV.dead;out.win+=won?1:0;out.low+=Math.max(0,lowest)*100/n;if(won&&SV.bossT)out.lord+=SV.t-SV.bossT;out.kills+=SV.kills/n;out.lv+=SV.lv/n;out.got+=(SV.up[k]||0)/n;svClose();P.run=null}
  out.lord=out.win?Math.round(out.lord/out.win):0;return out},[k,Q,RK,N]);await p.close();return r})));
console.log(`gate power ${Q} of the player's, rank ${RK}, ${N} runs each`);console.log('gift        wins  lowest%  lord s  kills  level  taken');
for(const r of rows)console.log(r.k.padEnd(11),String(r.win+'/'+N).padEnd(5),String(Math.round(r.low)).padEnd(8),String(r.lord).padEnd(7),String(Math.round(r.kills)).padEnd(6),String(Math.round(r.lv)).padEnd(6),r.got.toFixed(1));
await b.close();s.close()})
