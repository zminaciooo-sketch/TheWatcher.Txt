/* Synergies with a life of their own (the owner, 30 Dec 2026: "they should be passives as I said but with an active effect to them ... their basic attacks
   have passive lightining imbued and a poison aoe around them and after a certain threshold of attacks or kills, they unleash the skill automatically").
   A synergy joins two elements. Holding it now does three things, in field battles and in gates:
   1. Imbue. Your blows carry both elements (in field battles this was already so: btProc in skills.js; gates get it here).
   2. Aura. Once a second both elements work on whoever stands near you.
   3. Unleash. Your hits and kills fill a measure; when it is full the synergy goes off by itself around you, and the measure starts again.
      With several synergies there is still one measure, and they go off in turn.
   Everything is derived from the two elements (the eight keys below are ELEM[e][9]), so all 28 pairings work without being written one by one.
   Numbers are in SYN_K. A burst cannot kill a fresh soldier outright: it goes through btHit's cap on what a hero may take from one. */
const SYN_K={need:12,kill:3,auraR:48,aura:.06,burstR:90,burst:2.5,gNeed:36,gKill:2,gAuraR:70,gAura:.12,gBurstR:170,gBurst:3,gImbue:.15},
 SYN_EL={burn:['#ff8a3c','burns'],arc:['#ffe27a','leaps between them'],twice:['#9fe3d0','throws them back'],leech:['#fff0b0','mends you and yours'],chill:['#9fd0ff','freezes'],cleave:['#c9ced6','cuts deep'],venom:['#9be36a','poisons'],curse:['#c08bff','curses']};
const synPairs=()=>S&&S.p&&S.p.tree&&Array.isArray(S.p.tree.syn)?S.p.tree.syn.filter(q=>ELEM[q[0]]&&ELEM[q[1]]):[],synProcOf=e=>ELEM[e][9],synName=q=>SYN_N[synKey(q[0],q[1])]||'Synergy';
/* the three parts in plain words, for the tree */
function synParts(a,b){const A=SYN_EL[synProcOf(a)],B=SYN_EL[synProcOf(b)];return`Around you, once a second, it ${A[1]} and ${B[1]}. Every ${SYN_K.need} blows (a kill counts as ${SYN_K.kill}) it goes off by itself: about ${SYN_K.burst} blows' worth to everyone near, and it ${A[1]} and ${B[1]} harder. In gates the measure is ${SYN_K.gNeed}.`}
/* ---------- field battles ---------- */
function synBt(){if(!BT.syn||BT.syn.spec!==BT.spec)BT.syn={spec:BT.spec,n:0,i:0,t:0,bursts:0};return BT.syn}
function synHero(){return BT.U.find(u=>u.me&&u.st<2&&u.proc&&u.proc.length)}
function synFieldEl(u,e,key,k,burst){const o={proc:1,col:SYN_EL[key][0]},a=u.atk;
 if(key==='burn'){e.dot=Math.max(e.dot||0,a*(burst?.3:.08)*k);e.dotT=4;e.dotC=o.col}
 else if(key==='venom'){e.dot=Math.max(e.dot||0,a*(burst?.22:.06)*k);e.dotT=burst?8:3;e.dotC=o.col}
 else if(key==='curse')e.mark=Math.max(e.mark||0,BT.t+(burst?4:1.2));
 else if(key==='chill'){if(burst||Math.random()<.12*k)e.stun=Math.max(e.stun||0,burst?1.2:.6)}
 else if(key==='twice'){const dx=e.x-u.x,dy=e.y-u.y,d=Math.hypot(dx,dy)||1,p=burst?14:3;if(!e.boss){e.x+=dx/d*p;e.y+=dy/d*p}}
 else if(key==='cleave')btHit(u,e,a*(burst?.6:.05)*k,o);
 else if(key==='arc'){if(burst)e.stun=Math.max(e.stun||0,.4);else if(Math.random()<.35)btHit(u,e,a*.2*k,o)}}
function synFieldHeal(u,R,f){for(const z of BT.U)if(z.team===u.team&&z.st===0&&Math.hypot(z.x-u.x,z.y-u.y)<R)z.hp=Math.min(z.mhp,z.hp+z.mhp*f)}
function synField(dt){if(!BT.on||BT.phase!=='run')return;const P=synPairs();if(!P.length)return;const u=synHero();if(!u)return;const s=synBt(),K=P.flat().map(synProcOf),k=1.2/K.length;s.t+=dt;
 if(s.t>=1){s.t=0;const near=BT.U.filter(e=>e.team!==u.team&&e.st<2&&Math.hypot(e.x-u.x,e.y-u.y)<SYN_K.auraR);
  if(near.length){for(const e of near){btHit(u,e,u.atk*SYN_K.aura,{proc:1});for(const key of K)synFieldEl(u,e,key,k,0)}BT.fx.push({k:'r',x:u.x,y:u.y,t:.5,c:SYN_EL[K[Math.floor(Math.random()*K.length)]][0],R:SYN_K.auraR})}
  if(K.includes('leech'))synFieldHeal(u,SYN_K.auraR,.012*k)}
 if(s.n>=SYN_K.need)synFieldBurst(u,P[s.i++%P.length]);synHud()}
function synFieldHit(u,t){if(!u.me)return;const s=synBt();s.n+=t.hp<=0?SYN_K.kill:1}
function synFieldBurst(u,q){const s=synBt(),K=q.map(synProcOf);s.n=0;s.bursts++;for(const e of BT.U){if(e.team===u.team||e.st>=2||Math.hypot(e.x-u.x,e.y-u.y)>SYN_K.burstR)continue;btHit(u,e,u.atk*SYN_K.burst,{proc:1,col:SYN_EL[K[0]][0]});for(const key of K)synFieldEl(u,e,key,1,1)}
 if(K.includes('leech')){u.hp=Math.min(u.mhp,u.hp+u.mhp*.1);synFieldHeal(u,SYN_K.burstR,.05)}
 BT.fx.push({k:'r',x:u.x,y:u.y,t:.7,c:SYN_EL[K[0]][0],R:SYN_K.burstR},{k:'r',x:u.x,y:u.y,t:.5,c:SYN_EL[K[1]][0],R:SYN_K.burstR*.62});BT.msg=`${synName(q)}!`;BT.msgT=2.2;try{btJolt(.05,.2,20);sfx('syn.'+synKey(q[0],q[1]),'ult')}catch{}}
function synHud(){const s=BT.syn,P=synPairs(),host=$('battle');if(!host||!s||!P.length)return;let e=$('btsyn');if(!e||e.parentElement!==host){e=document.createElement('div');e.id='btsyn';e.style.cssText='position:absolute;left:10px;top:104px;z-index:3;font:600 12px Alegreya,serif;color:#f1e6cc;text-shadow:0 1px 2px #000;pointer-events:none';host.appendChild(e)}
 const q=P[s.i%P.length],w=Math.round(clamp(s.n/SYN_K.need,0,1)*100),key=q.join()+w;if(e.dataset.k===key)return;e.dataset.k=key;e.innerHTML=`${esc(synName(q))}<div style="width:92px;height:5px;margin-top:2px;background:#0008;border-radius:3px;overflow:hidden"><i style="display:block;height:100%;width:${w}%;background:linear-gradient(90deg,${ELEM[q[0]][1]},${ELEM[q[1]][1]})"></i></div>`}
/* ---------- gates and duels ---------- */
function synSv(){if(SV.synRun!==SV.run||!SV.syn){SV.synRun=SV.run;SV.syn={n:0,i:0,t:0,h:0,bursts:0}}return SV.syn}
function synGateHit(e,d,o){if(o&&o.syn)return;const P=synPairs();if(!P.length||SV.phase!=='run')return;const s=synSv();if(e.hp<=0)s.n+=SYN_K.gKill;if(SV.t-s.h<.15)return;s.h=SV.t;s.n++;const K=P.flat().map(synProcOf),p=SV.P,so={syn:1,nocrit:1};
 if(e.hp>0)svHit(e,d*SYN_K.gImbue,so);if(K.includes('chill')&&e.hp>0)e.slow=Math.max(e.slow||0,.6);if(K.includes('leech'))p.hp=Math.min(p.mhp,p.hp+p.mhp*.004);
 if(K.includes('arc')){const z=SV.E.filter(x=>x!==e&&x.hp>0&&Math.hypot(x.x-e.x,x.y-e.y)<120)[0];if(z){svHit(z,d*.3,so);svFx({k:'ring',x:z.x,y:z.y,R:14,t:.2,c:SYN_EL.arc[0]})}}}
function synGateTick(dt){const P=synPairs();if(!P.length||SV.phase!=='run')return;const s=synSv(),p=SV.P,K=P.flat().map(synProcOf),so={syn:1,nocrit:1};s.t+=dt;
 if(s.t>=1){s.t=0;if(SV.E.some(e=>e.hp>0&&Math.hypot(e.x-p.x,e.y-p.y)<SYN_K.gAuraR+e.r))svBoom(p.x,p.y,SYN_K.gAuraR,p.atk*SYN_K.gAura,SYN_EL[K[Math.floor(Math.random()*K.length)]][0],K.includes('chill')?{syn:1,nocrit:1,slow:.5}:so)}
 if(s.n>=SYN_K.gNeed){const q=P[s.i++%P.length],Q=q.map(synProcOf);s.n=0;s.bursts++;svBoom(p.x,p.y,SYN_K.gBurstR,p.atk*SYN_K.gBurst,SYN_EL[Q[0]][0],Q.includes('chill')?{syn:1,nocrit:1,slow:1.5}:so);svFx({k:'ring',x:p.x,y:p.y,R:SYN_K.gBurstR*.6,t:.45,c:SYN_EL[Q[1]][0]});
  if(Q.includes('leech'))p.hp=Math.min(p.mhp,p.hp+p.mhp*.08);SV.msg=synName(q)+'!';SV.msgT=1.8;try{svSnd('syn.'+synKey(q[0],q[1]),'ult')}catch{}}
 if(SV.el&&!SV.bot){let e=SV.el.querySelector('#svsyn');if(!e){e=document.createElement('div');e.id='svsyn';e.style.cssText='position:absolute;left:calc(10px + env(safe-area-inset-left));top:calc(44px + env(safe-area-inset-top));z-index:3;font:600 12px Alegreya,serif;color:#f1e6cc;text-shadow:0 1px 2px #000;pointer-events:none';SV.el.appendChild(e)}
  const q=P[s.i%P.length],w=Math.round(clamp(s.n/SYN_K.gNeed,0,1)*100),key=q.join()+w;if(e.dataset.k!==key){e.dataset.k=key;e.innerHTML=`${esc(synName(q))}<div style="width:92px;height:5px;margin-top:2px;background:#0008;border-radius:3px;overflow:hidden"><i style="display:block;height:100%;width:${w}%;background:linear-gradient(90deg,${ELEM[q[0]][1]},${ELEM[q[1]][1]})"></i></div>`}}}
