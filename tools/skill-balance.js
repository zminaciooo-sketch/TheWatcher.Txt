/* Measures what every battle skill is worth, with the game's own battle engine: node tools/skill-balance.js [runs per case, default 10]
   For each stage of the game (early, middle, late) an even field battle and an even duel are found by scaling the enemy until the
   hero wins about half the time with no skills. Each skill is then carried alone and cast whenever it is ready and useful.
   "Swing" is the change in the result: 0 is an even fight, +100 a flawless win, -100 a wipe-out. Writes reports/Skill balance.md. */
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const W=path.join(__dirname,'../www'),N=+process.argv[2]||10,T={'.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.woff2':'font/woff2'};
const srv=http.createServer((q,r)=>{const f=path.join(W,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(W+path.sep)){r.writeHead(403);return r.end()}fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)})});
const CASES=[['early','field',1,170],['middle','field',3,1300],['late','field',5,8000],['early','duel',1,170],['middle','duel',3,1300],['late','duel',5,8000]];
/* runs inside the page */
function lab([tier,power0,kind,N]){
 let sd=1;const R=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},r0=Math.random;
 const m=me(),p=S.p;p.tier=tier;S.diff=1;p.cls=null;p.eq={w:null,a:null,t:null};p.shades=0;p.party=[];p.mor=50;p.tree={got:[],pick:{},add:{},syn:[],seen:0};
 const v=Math.max(5,(power0-25)/3.75);for(const k in m.stats)m.stats[k]=v;m.hp=m.mhp;
 const mine={1:[['c1',10],['c2',7],['c2b',5]],3:[['c3',12],['c3b',8],['c3c',6],['c4',6]],5:[['c4',12],['c4b',10],['c4c',8],['c5',6],['c5c',4]]}[tier],
  foe={1:[['b1',12],['b2',8],['b3',3]],3:[['r3',12],['r3b',8],['r3c',6],['r4',6]],5:[['d4',14],['d3b',10],['d4c',8],['d5c',6]]}[tier];
 let comp=[];const pal=(sid,cls)=>{const c=mk({name:'Pal '+sid,age:30,cls});for(const k in c.stats)c.stats[k]=v*.6;c.sid=sid;c.skill=[SK[sid].n,SK[sid].r];return c};
 const fight=(mul,sk,seed,setup)=>{sd=seed*7919+13;Math.random=R;try{
   p.sk=sk.map(id=>({id,lv:2,u:0}));p.load=sk.slice();if(setup)setup();const meU=heroUnit(m,0),pals=comp.map(c=>heroUnit(c,0));
   const spec=kind==='duel'?{title:'t',plan:false,A:{name:'a',heroes:[meU,...pals],troops:[]},B:{name:'b',heroes:[bossUnit('Boss',power0*mul,1)],troops:[],fearless:true,wild:true}}
    :{title:'t',A:{name:'a',heroes:[meU,...pals],troops:mine,mul:leadMul()*eraMul()},B:{name:'b',heroes:[bossUnit('Captain',power0*.5,1)],troops:foe,mul:foeMul()*mul}};
   BT.no3d=true;btOpen(spec);cancelAnimationFrame(BT.raf);BT.mute=1;BT.auto=true;if(BT.phase!=='run')btBegin(true);
   const u=BT.U.find(x=>x.me),str=t=>BT.U.filter(x=>x.team===t&&x.st===0).reduce((s,x)=>s+x.str*x.hp/x.mhp,0)+BT.rsv[t].reduce((s,x)=>s+x.str,0),i0=[str(0),str(1)];let casts=0;
   while(!BT.over&&BT.t<400){btStep(.05);if(u.st<2&&BT.t>1.5)for(const id of p.load){if(BT.skcd[id]>0)continue;const k=SK[id],E=BT.U.filter(e=>e.team===1&&e.st<2),A2=BT.U.filter(a=>a.team===0&&a.st<2),
      near=E.some(e=>Math.hypot(e.x-u.x,e.y-u.y)<(u.range>40?u.range:70)),hurt=A2.reduce((s,a)=>s+a.hp/a.mhp,0)/A2.length,fled=A2.filter(a=>a.st===1).length,busy=BT.t-BT.lastHit<1;
     const go=skCat(id)==='dmg'?near:['heal','phoenix'].includes(k.t)?(u.hp<u.mhp*.6||hurt<.7):['rally','wheel'].includes(k.t)?(fled>=3||hurt<.6):['quick','surge'].includes(k.t)?Object.values(BT.skcd).filter(c=>c>3).length>=1||p.load.length===1&&busy&&near:busy&&near;
     if(go){btSkill(id);casts++}}}
   const win=BT.over?BT.over.win:false,sc=100*(str(0)/i0[0]-str(1)/i0[1]),t=BT.t;BT.on=false;BT.spec=null;BT.U=[];$('battle').hidden=true;return{win,sc,t,casts}}finally{Math.random=r0}};
 const avg=(mul,sk,setup,N)=>{let w=0,s=0,t=0,c=0;for(let i=1;i<=N;i++){const r=fight(mul,sk,i,setup);w+=r.win;s+=r.sc;t+=r.t;c+=r.casts}return{win:w/N,sc:s/N,t:t/N,casts:c/N}};
 let lo=.2,hi=4;for(let i=0;i<9;i++){const mid=Math.sqrt(lo*hi);avg(mid,[],null,N*2).sc>0?lo=mid:hi=mid}const mul=Math.sqrt(lo*hi),base=avg(mul,[],null,N*2);
 /* how much stronger an enemy this build can meet evenly: climb a ladder of enemy strengths until the result turns */
 const G=[.8,1,1.12,1.25,1.4,1.6,1.85,2.2,2.7,3.4,4.4,5.8,7.6],worth=(sk,setup)=>{let prev=null,casts=0;for(const g of G){const r=avg(mul*g,sk,setup,N);casts=casts||r.casts;if(r.sc<=0){if(!prev)return{w:g,casts};const t=prev.sc/(prev.sc-r.sc);return{w:Math.exp(Math.log(prev.g)+(Math.log(g)-Math.log(prev.g))*t),casts}}prev={g,sc:r.sc}}return{w:G[G.length-1],casts,top:1}};
 const b0=worth([]).w,out={mul,base,b0,skills:{},kits:{}};
 for(const id in SK)if(skCat(id)&&SK[id].n){const r=worth([id]);out.skills[id]={w:r.w/b0,casts:r.casts,top:r.top}}
 const ult=()=>{const t=p.tree;t.got=[];t.pick={};t.syn=[];for(const el in ELEM)for(const s of TSLOT){const id=el+'.'+s;t.got.push(id);if(TNODE[id].kind==='sk')t.pick[id]=TNODE[id].opts[0]}},syn=()=>{ult();p.tree.syn=[['fire','light'],['wind','div'],['ice','steel'],['poison','chaos']]},
  clean=()=>{p.tree={got:[],pick:{},add:{},syn:[],seen:0}},piece=(r,slot,b)=>{const it=mkItem(r,slot);it.b=b;it.n='x '+b;return it},gear=r=>()=>{clean();p.eq={w:piece(r,'w','Longsword'),a:piece(r,'a','Plate'),t:piece(r,'t','Amulet')}},relics=(...ids)=>()=>{clean();for(const id of ids){const it=mkRelic(id);p.eq[it.slot]=it}},K=(n,sk,setup)=>{const r=worth(sk,setup);out.kits[n]={w:r.w/b0,top:r.top};p.tree={got:[],pick:{},add:{},syn:[],seen:0};p.eq={w:null,a:null,t:null}};
 K('Two lesser skills (Ember Bolt, Cauterize)',['ember','cauter']);K('Quickening with Chain Lightning',['spark','chain']);K('Two synergies (four ultimates held), no skills cast',[],()=>{ult();p.tree.got=p.tree.got.filter(id=>/^(fire|light|wind|div)\./.test(id));p.tree.syn=[['fire','light'],['wind','div']]});K('Two greater and two ultimate skills',['chain','judg','ward','phoenix']);K('Whole tree taken, no skills cast',[],ult);K('Whole tree, four synergies, mastery',[],syn);K('Mastery with a full kit',['judg','zero','phoenix','surge'],syn);
 comp=[pal('lucky','sword'),pal('farm','mage'),pal('haggle','priest')];K('Three companions with no battle skill',[]);comp=[pal('chain','sword'),pal('ward','mage'),pal('mend','priest')];K('Three companions with Chain Lightning, Sanctuary, Mending Hands',[]);
 comp=[pal('sun','sword'),pal('zero','mage'),pal('phoenix','priest')];K('Three companions with ultimates',[]);comp=[];
 K('Gear: three Common pieces',[],gear(0));K('Gear: three Rare pieces',[],gear(2));K('Gear: three Epic pieces',[],gear(3));K('Relics: three Legendary (Oathkeeper, Warden\'s Plate, Lantern Heart)',[],relics('oathkeeper','wardenplate','lanternheart'));K('Relics: three Mythic (Skysplitter, Plate of the Deep Road, Heart of the Calamity)',[],relics('skysplitter','deeproad','calamityheart'));K('Relics for the company (Seal of the Last King alone)',[],relics('kingsseal'));return out}
srv.listen(0,'127.0.0.1',async()=>{const b=await chromium.launch();try{
 const res=await Promise.all(CASES.map(async([stage,kind,tier,pw])=>{const p=await b.newPage({viewport:{width:412,height:880}});p.on('pageerror',e=>{console.log('page error',e.message);process.exitCode=1});p.on('dialog',d=>d.accept());
  await p.goto(`http://127.0.0.1:${srv.address().port}/`);await p.waitForTimeout(500);const act=async(a,x)=>{await p.evaluate(([a,x])=>[...document.querySelectorAll(`[data-a="${a}"]`)].find(e=>x===undefined||e.dataset.x===String(x))?.click(),[a,x]);await p.waitForTimeout(150)};
  await act('sheet','new');await act('born');await p.fill('input[data-s=name]','Lab').catch(()=>{});await act('begin');await p.waitForTimeout(400);
  for(let i=0;i<8;i++){if(!await p.evaluate(()=>{const m=document.querySelector('.modal button:not([disabled])');m&&m.click();return!!m}))break;await p.waitForTimeout(120)}
  await p.evaluate(()=>{MV.run=false;UI.tip=null;if(typeof tip==='function')tip=()=>{}});
  const r=await p.evaluate(lab,[tier,pw,kind,N]);await p.close();return{stage,kind,...r}}));
 const info=await (async()=>{const p=await b.newPage();await p.goto(`http://127.0.0.1:${srv.address().port}/`);await p.waitForTimeout(300);const o=await p.evaluate(()=>Object.fromEntries(Object.keys(SK).filter(id=>skCat(id)).map(id=>[id,{n:SK[id].n,r:SK[id].r,cat:skCat(id),cd:SK[id].cd,p:SK[id].p,t:SK[id].t,el:Object.keys(ELEM).find(e=>ELEM[e][3].flat().includes(id))||''}])));await p.close();return o})();
 const f=x=>x.top?'over +'+Math.round((x.w-1)*100)+'%':(x.w>=1?'+':'')+Math.round((x.w-1)*100)+'%',hd=res.map(r=>r.stage+' '+r.kind).join(' | '),ln=res.map(()=>'---').join('|'),mean=(r,i)=>(r.d[i].w+r.d[i+1].w+r.d[i+2].w)/3;
 let md=`# Skill balance\n\nMade by \`node tools/skill-balance.js ${N}\` with the game's own battle engine. Each fight is first made even: the enemy is scaled until the hero, with no skills, wins about half the time. Then one skill is carried alone at level 3 and cast whenever it is ready and useful, and the enemy is made stronger until the fight is even again.\n\nThe number is how much stronger an enemy the skill lets you meet evenly. +20% means the skill is worth a fifth more enemy. ${N} battles per step, so differences of a few points are noise. Gear rows count both the power a piece adds and its effects.\n\n`;
 md+=`| Even fights | ${hd} |\n|---|${ln}|\n| enemy scale | ${res.map(r=>(r.mul*r.b0).toFixed(2)).join(' | ')} |\n| seconds, no skills | ${res.map(r=>r.base.t.toFixed(0)).join(' | ')} |\n\n`;
 const rows=Object.keys(info).map(id=>({id,...info[id],d:res.map(r=>r.skills[id]),c:res.map(r=>r.skills[id].casts)})),rk='DCBAS',tier=r=>r.r==='S'?2:'AB'.includes(r.r)?1:0,pc=w=>(w>=1?'+':'')+Math.round((w-1)*100)+'%';
 for(const[cat,title]of[['dmg','Strikes'],['sup','Supports']]){md+=`## ${title}\n\n| Skill | Element | Rank | Wait | ${hd} | Field mean | Duel mean |\n|---|---|---|---|${ln}|---|---|\n`;
  for(const r of rows.filter(r=>r.cat===cat).sort((a,z)=>rk.indexOf(a.r)-rk.indexOf(z.r)||a.el.localeCompare(z.el)))md+=`| ${r.n} | ${r.el||'not on the tree'} | ${r.r} | ${Math.round(r.cd*4)}s | ${r.d.map(f).join(' | ')} | ${pc(mean(r,0))} | ${pc(mean(r,3))} |\n`;md+='\n'}
 md+=`## By rank (tree skills)\n\n| Kind | Rank group | Skills | Field mean | Duel mean | Weakest | Strongest |\n|---|---|---|---|---|---|---|\n`;
 for(const cat of['dmg','sup'])for(const g of[0,1,2]){const L=rows.filter(r=>r.cat===cat&&tier(r)===g&&r.el),m=i=>L.reduce((s,r)=>s+mean(r,i),0)/L.length,best=r=>Math.max(mean(r,0),mean(r,3)),S2=L.slice().sort((a,z)=>best(a)-best(z));md+=`| ${cat==='dmg'?'Strike':'Support'} | ${['lesser','greater','ultimate'][g]} | ${L.length} | ${pc(m(0))} | ${pc(m(3))} | ${S2[0].n} ${pc(best(S2[0]))} | ${S2[S2.length-1].n} ${pc(best(S2[S2.length-1]))} |\n`}
 md+=`\n## Whole builds\n\n| Build | ${hd} |\n|---|${ln}|\n`;for(const k in res[0].kits)md+=`| ${k} | ${res.map(r=>f(r.kits[k])).join(' | ')} |\n`;
 fs.mkdirSync(path.join(__dirname,'../reports'),{recursive:true});fs.writeFileSync(path.join(__dirname,'../reports/Skill balance.md'),md);fs.writeFileSync(path.join(__dirname,'../reports/skill-balance.json'),JSON.stringify({N,res,info}));console.log(md)}finally{await b.close();srv.close()}});
