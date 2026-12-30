'use strict';
/* Inside a gate: a survival arena.
   You move; your weapon, your battle skills and your companions strike by themselves. Things come at you in three acts
   (each builds, peaks and lets go), then the lord of the gate arrives. How long that takes follows the gate's rank (svLen):
   about five and a half minutes for the weakest, nine in the middle, fifteen for the strongest. What you carry is made safe
   at the end of each act (run.bank), and a fall keeps that much. Its attacks are drawn on the floor before they land
   and can all be walked out of. Kills drop shards; enough shards is a level, and each level offers three gifts that last
   only until you leave. Every gate hides chests (marked at the edge of the screen) and secrets (not marked).
   How hard it is comes from the gate's power against your own, so the character you built still decides the fight.
   svStep(dt) is the whole simulation and touches no DOM, so tools can run a gate at any speed. */
const SV={on:false,phase:'',raf:0,last:0,el:null,keys:{},joy:null,bot:false,rate:1},
 SV_BOSS=900,SV_DEEP=180,SV_W=2600,SV_H=2600,SV_CAP=230,
 SVK={grunt:{sp:56,hp:1,dm:1,r:11,xp:1,col:'#9a6a5a'},fast:{sp:112,hp:.45,dm:.7,r:8,xp:1,col:'#c9a24a'},brute:{sp:40,hp:5.5,dm:2,r:19,xp:5,col:'#7a4a6a'},spit:{sp:52,hp:1.3,dm:.8,r:11,xp:2,col:'#5a8a6a'},
  dash:{sp:64,hp:2.6,dm:1.6,r:13,xp:3,col:'#c0563e'},elite:{sp:50,hp:42,dm:2.4,r:26,xp:30,col:'#b04ad0'},boss:{sp:62,hp:1,dm:3,r:44,xp:0,col:'#e0443a'}},
 /* gifts of a level. They end when you leave the gate */
 SVU={might:['Might','Your blows and skills hit 20% harder',5],haste:['Quick hands','You strike 12% more often',5],reach:['Long reach','Everything you do reaches 15% further',5],swift:['Fleet','You move 10% faster',4],
  vigor:['Vigour','Health +20%, and you are healed that much',5],mend:['Second breath','You mend every second, once four seconds have passed without being hit',4],magnet:['Gathering','Shards come to you from further away',3],guard:['Thick hide','Blows hurt 8% less',5],
  keen:['Keen eye','Critical hits +10%, and they hit harder',5],multi:['Twin stroke','Your weapon strikes once more each time',3],orbit:['Circling blades','A blade circles you and cuts what it touches. One more each level',4],
  storm:['Calling storm','Lightning falls on something near you. One more bolt each level',4],nova:['Winter ring','A ring of cold bursts from you, hurting and slowing',4],arcane:['Open channels','Your battle skills come 15% sooner',4]},
 /* a run holds six kinds of gift. Two held gifts at rank three open a pairing, which changes a rule instead of a number
    (director's branch, Vision item 9). [first gift, second gift, name, what it does] */
 SV_PACE=[1,.85,.7],
 /* a lord that is not dead after SV_RAGE seconds starts to break: it takes more from every blow and strikes faster, so the fight ends */
 SV_RAGE=70,svRage=()=>SV.boss&&SV.bossT?Math.max(0,SV.t-SV.bossT-SV_RAGE):0,SV_SLOTS=7,SV_PAIR=3,SV_RR=2,
 SVE={tempest:['storm','keen','Tempest','Every bolt leaps on to a second enemy'],wheel:['orbit','reach','Great wheel','Your blades turn twice as fast and cut twice as deep'],
  winter:['nova','mend','Deep winter','The ring comes twice as often, and each one mends you'],reaper:['might','multi','Reaping','Blows hit twice as hard against anything under a third of its health'],
  bulwark:['guard','vigor','Bulwark','When you are hurt, the blow bursts back at everything near you']},
 SVWPN={Saber:['arc',.95,100,1],Longsword:['arc',1.1,112,1.2],'Twin Daggers':['arc',.5,74,.55],'Iron Fan':['arc',.7,96,.7],Spear:['line',1,170,1.05],Glaive:['line',1.15,150,1.25],'War Bow':['shot',.8,0,.9],Staff:['bolt',1.15,0,.85],
 'War Hammer':['arc',1.4,96,1.7],Halberd:['line',1.25,165,1.35],Rapier:['line',.6,122,.6],Crossbow:['shot',1.25,0,1.5],'Throwing Knives':['shot',.45,0,.5],Wand:['bolt',.8,0,.6],Greataxe:['arc',1.3,118,1.55],'Chain Whip':['arc',.85,150,.75]};
/* how long a gate lasts follows its rank; the same arc is played faster in a short one. Three acts: each builds, peaks and lets go,
   and at the end of each what you carry is made safe */
const svLen=rank=>rank<2?330:rank<4?540:SV_BOSS,SV_ACTS=3,svM=()=>SV.t*SV.k/60,svActN=()=>Math.min(SV_ACTS-1,Math.floor(SV.t/(SV.len/SV_ACTS)));
const svRank=r=>r==='S'?2:'AB'.includes(r)?1:0,svUp=k=>SV.up[k]||0,svEvo=k=>!!(SV.evo&&SV.evo[k]),svHeld=()=>Object.keys(SV.up).filter(k=>SV.up[k]>0&&!k.startsWith('pal')),svPairOf=k=>Object.keys(SVE).find(id=>!svEvo(id)&&(SVE[id][0]===k||SVE[id][1]===k)),svMight=()=>1+.2*svUp('might'),svReach=()=>1+.15*svUp('reach');
function svOpen(run,back){const p=S.p,m=me(),U=heroUnit(m,0),T=p.tier-1,wb=p.eq.w?itemBase(p.eq.w):(['arcanist','saint'].includes(p.cls)?'Staff':'Longsword'),W=SVWPN[wb]||SVWPN.Longsword,q=clamp(run.base/Math.max(1,power(m)),.35,3.5);
 const len=run.len||(run.len=svLen(run.rank)),snap=back&&run.snap&&run.snap.v===SV_SNAPV?run.snap:null;if(!snap){run.bank={n:run.loot.length,gold:run.gold};run.snap=null}
 Object.assign(SV,{on:true,phase:'run',run,t:0,q,dif:[.8,1,1.25][S.diff]||1,tr:0,hurtT:0,stop:0,vig:-1,hudK:'',hudT:0,grace:0,gv:null,popT:0,gemT:0,gemN:0,bossAt:len,len,k:(len>=SV_BOSS?15:len>=540?12:8)*60/len,act:0,peak:-1,mult:1,maxE:0,bossT:0,deep:false,E:[],B:[],SH:[],G:[],FX:[],TG:[],lv:1,xp:0,need:6,up:{},evo:{},rr:SV_RR,picks:null,kills:0,acc:0,evT:0,eliteN:0,boss:null,won:false,dead:false,queue:0,bonus:'',view:SV.view||520,msg:'',msgT:0,near:null,
  P:{x:SV_W/2,y:SV_H/2,r:12,mhp:U.mhp,hp:Math.max(U.mhp*.35,U.mhp*(m.hp/m.mhp)),atk:U.atk,crit:U.crit||.04,def:Math.min(.6,U.def||0),sp:165*clamp((U.spd||50)/50,.8,1.4),fx:1,fy:0,inv:0,sh:0,slowT:0},
  w:{kind:W[0],iv:W[1]*clamp((U.iv||1),.6,1.4),R:W[2],dm:W[3],t:.4,name:wb},orbA:0,stormT:1.5,novaT:3,
  sk:(typeof skLoad==='function'?skLoad():[]).filter(id=>SK[id]&&skCat(id)).map(id=>{const k=SK[id],x=p.sk.find(z=>z.id===id);return{id,n:k.n,dmg:skCat(id)==='dmg',rk:svRank(k.r),pw:(k.p||20)*(1+(x?x.lv:0)*.15)*(U.skp||1),cd:Math.max(3,k.cd*4*(U.cdr||1)*1.4),t:3+Math.random()*3,col:typeof skElem==='function'&&skElem(id)?ELEM[skElem(id)][1]:'#e8dcc0'}}),
  pals:p.party.map(C).filter(c=>c&&c.alive).map((c,i)=>({n:c.name.split(' ')[0],kind:['mage','scholar','arcanist'].includes(c.cls)?'blast':['priest','monk','saint'].includes(c.cls)?'ward':'shot',atk:Math.min(heroUnit(c,0).atk*.8,U.atk*SV_PALCAP),x:SV_W/2-24*(i+1),y:SV_H/2+20,t:.5+i*.3})),gold:Math.round(2*GM[T]*(1+run.rank*.3))});
 /* chests far from the door, secrets anywhere */
 const far=(d0)=>{for(let i=0;i<60;i++){const x=140+Math.random()*(SV_W-280),y=140+Math.random()*(SV_H-280);if(Math.hypot(x-SV_W/2,y-SV_H/2)>d0&&!SV.chests.some(c=>Math.hypot(c.x-x,c.y-y)<500)&&!SV.secrets.some(c=>Math.hypot(c.x-x,c.y-y)<400))return{x,y}}return{x:300+Math.random()*(SV_W-600),y:300}};
 SV.chests=[];SV.secrets=[];for(let i=0,n=2+Math.min(2,Math.floor(run.rank/3));i<n;i++)SV.chests.push(Object.assign(far(650),{c:0,open:false}));
 SV.secrets.push(Object.assign(far(500),{k:'rune',c:0,done:false}),Object.assign(far(800),{k:'altar',c:0,done:false,woke:false}));
 if(snap)svLoad(snap);else svRing('grunt',6,250);svPalGifts();svDom();SV.el.hidden=false;SV.W=0;svHud(true);svSay(snap?'You are back where you left it.':`${run.name}. Three acts, then its lord.`);SV.last=performance.now();cancelAnimationFrame(SV.raf);if(!SV.bot)SV.raf=requestAnimationFrame(svFrame)}
/* the gate as it stands, kept on the run so that a call, a closed app or a dead battery costs nothing.
   Taken at every level, every act, every pause, when the app is hidden, and every fifteen seconds in between */
const SV_SNAPV=1,SV_SNAPK=['t','q','dif','bossAt','len','k','act','peak','mult','maxE','bossT','deep','B','G','lv','xp','need','up','picks','kills','acc','evT','eliteN','queue','bonus','evo','rr','P','w','orbA','stormT','novaT','sk','pals','gold','chests','secrets'];
function svSnap(store){const r=SV.run;if(!SV.on||!r||SV.dead||SV.won||SV.phase==='end'||!S||!S.p||S.p.run!==r)return;const o={};for(const k of SV_SNAPK)o[k]=SV[k];
 r.snap=JSON.parse(JSON.stringify({v:SV_SNAPV,o,phase:SV.phase,boss:SV.boss?SV.E.indexOf(SV.boss):-1,E:SV.E.map(e=>e.altar?Object.assign({},e,{altar:SV.secrets.indexOf(e.altar)}):e),
  TG:SV.TG.map(g=>g.mover?Object.assign({},g,{mover:1}):g),SH:SV.SH.map(x=>x.last?Object.assign({},x,{last:null}):x)}));SV.snapT=SV.t;if(store&&!SV.bot)try{saveGame()}catch(_){}}
function svLoad(n){Object.assign(SV,n.o);SV.E=n.E;for(const e of SV.E)if(typeof e.altar==='number')e.altar=SV.secrets[e.altar]||null;SV.boss=n.boss>=0?SV.E[n.boss]||null:null;SV.TG=n.TG;for(const g of SV.TG)if(g.mover)g.mover=SV.boss;SV.SH=n.SH;SV.FX=[];
 SV.phase=n.phase==='pick'&&SV.picks?'pick':n.phase==='ask'?'ask':'pause';SV.snapT=SV.t}
function svClose(){SV.on=false;SV.phase='';cancelAnimationFrame(SV.raf);if(SV.el)SV.el.hidden=true}
const svSay=t=>{SV.msg=t;SV.msgT=3.5};
/* feel. One budget for all of it: nothing in the hand for kills or shards; a light tap for a choice, a firmer one when you are hurt, a heavy one for a level
   and the lord. The screen shakes only when you are hurt or the lord lands, by trauma squared, and not at all if the phone asks for less motion */
const svCalm=()=>!META.set.shake||(typeof matchMedia==='function'&&matchMedia('(prefers-reduced-motion: reduce)').matches);
function svJolt(a){if(SV.bot)return;SV.tr=Math.min(1,(SV.tr||0)+a)}
function svSnd(n){if(!SV.bot)sfx(n)}
function svTick(f,v,d){if(SV.bot||!META.set.sfx)return;try{tone(f,d||.05,'triangle',v||.025)}catch(_){}}
function svBuzz(ms){if(!SV.bot)buzz(ms)}
function svFx(o){if(SV.FX.length<120)SV.FX.push(o)}
/* ---------- the simulation ---------- */
function svHp(k){const P=SV.P,m=svM(),g=1+m*.3+m*m*.02;return P.atk*1.15*SV.q*SVK[k].hp*g*(SV.deep?1.5:1)}
function svSpawn(k,x,y,o){const K=SVK[k],hp=(o&&o.hp)||svHp(k);const e=Object.assign({k,x,y,r:K.r,hp,mhp:hp,sp:K.sp*(.9+Math.random()*.2),dm:K.dm,hitT:0,oT:0,slow:0,cd:1+Math.random()*2,st:0},o||{});SV.E.push(e);return e}
function svRing(k,n,d){const P=SV.P;for(let i=0;i<n&&SV.E.length<SV_CAP+40;i++){const a=i/n*6.283;svSpawn(k,clamp(P.x+Math.cos(a)*d,30,SV_W-30),clamp(P.y+Math.sin(a)*d,30,SV_H-30))}}
function svKind(){const m=svM(),r=Math.random();if(m>8&&r<.08)return'dash';if(m>5&&r<.2)return'spit';if(m>3&&r<.32)return'brute';if(m>1&&r<.6)return'fast';return'grunt'}
function svHurt(d,src){const P=SV.P;if(P.inv>0||SV.phase!=='run')return;d*=SV.dif*(1-P.def)*(1-.08*svUp('guard'))*(P.sh>0?.4:1);P.hp-=d;P.inv=.5;P.calm=SV_CALM;if(svEvo('bulwark'))svBoom(P.x,P.y,140*svReach(),P.atk*2.5,'#e8dcc0',{nocrit:1});svFx({k:'hit',x:P.x,y:P.y,t:.25});svJolt(.4);SV.hurtT=.45;SV.stop=.06;svSnd('hurt');svBuzz(25);if(P.hp<=0){P.hp=0;SV.dead=true;SV.phase='end';svSnd('death');svHud(true)}}
function svHit(e,d,o){if(e.hp<=0)return;if(e.k==='boss'&&typeof dlHit==='function'){const k=dlHit(e,o);if(!k)return;d*=k}const P=SV.P,crit=!(o&&o.nocrit)&&Math.random()<P.crit+.1*svUp('keen');d*=svMight()*(crit?1.8+.1*svUp('keen'):1)*(svEvo('reaper')&&e.mhp&&e.hp<e.mhp/3?2:1)*(e.k==='boss'?1+svRage()/30:1);e.hp-=d;e.fl=.09;if(e.k!=='boss'&&e.k!=='elite'){const dx=e.x-P.x,dy=e.y-P.y,dd=Math.hypot(dx,dy)||1,kb=Math.min(14,90/e.r);e.x+=dx/dd*kb;e.y+=dy/dd*kb}if(crit||e.k==='boss'||e.k==='elite')svFx({k:'num',x:e.x,y:e.y-e.r,t:.6,v:Math.round(d),c:crit?'#ffe27a':'#fff'});
 if(e.hp<=0)svKill(e)}
function svKill(e){SV.kills++;const K=SVK[e.k];if(e.k==='boss'){SV.boss=null;svJolt(.8);svSnd('big');svBuzz(50);return svBossDown(e)}
 if(SV.FX.length<150)SV.FX.push({k:'pop',x:e.x,y:e.y,r:e.r,c:K.col,t:.28});if(SV.t-(SV.popT||0)>.09){SV.popT=SV.t;svTick(150+Math.random()*60,.018,.04)}
 SV.G.push({k:'xp',x:e.x,y:e.y,v:K.xp});const r=Math.random();if(r<.012)SV.G.push({k:'heart',x:e.x+8,y:e.y});else if(r<.025)SV.G.push({k:'coin',x:e.x-8,y:e.y});
 if(e.k==='elite'){SV.G.push({k:'heart',x:e.x+14,y:e.y+6});if(e.altar){const it=runLoot();SV.run.loot.push(it);svSay(`The thing the altar called is dead. It carried ${it.n}.`);e.altar.done=true;svHud(true)}}}
function svXp(v){SV.xp+=v;while(SV.xp>=SV.need){SV.xp-=SV.need;SV.lv++;SV.need=Math.round(6+SV.lv*4.2+SV.lv**1.6*.6);svOffer()}}
/* each companion beside you brings one gift of their own into the offers. It is theirs, so it takes no slot. */
const SV_PALCAP=.7,SV_CALM=4;
const SV_PALG={shot:n=>[`${n}'s aim`,`${n} looses a third more often, and each arrow passes through one more enemy`,3],blast:n=>[`${n}'s fire`,`${n}'s bolts burst where they land, wider each rank, and come a third more often`,3],ward:n=>[`${n}'s care`,`Every few seconds ${n} mends you a little and throws a short ward over you`,3]};
function svPalGifts(){for(const k in SVU)if(k.startsWith('pal'))delete SVU[k];(SV.pals||[]).forEach((c,i)=>{SVU['pal'+i]=(SV_PALG[c.kind]||SV_PALG.shot)(c.n);c.w=c.w||0})}
function svOffer(again){const full=svHeld().length>=SV_SLOTS,L=Object.keys(SVU).filter(k=>svUp(k)<SVU[k][2]&&(!full||svUp(k)>0||k.startsWith('pal'))),ev=Object.keys(SVE).filter(id=>!svEvo(id)&&svUp(SVE[id][0])>=SV_PAIR&&svUp(SVE[id][1])>=SV_PAIR);if(!L.length&&!ev.length){SV.P.hp=Math.min(SV.P.mhp,SV.P.hp+SV.P.mhp*.15);return}const pk=ev.slice(0,1);if(again&&SV.picks){const rest=L.filter(k=>!SV.picks.includes(k));if(rest.length>=3-pk.length)L.splice(0,L.length,...rest)}while(pk.length<3&&L.length)pk.push(L.splice(Math.floor(Math.random()*L.length),1)[0]);
 if(again){SV.picks=pk;return svHud(true)}
 if(SV.bot)return svTake(SVE[pk[0]]?pk[0]:((window.SV_BOTPREF||['might','haste','vigor','multi','orbit','storm','guard','mend']).find(k=>pk.includes(k))||pk[0]));SV.queue=(SV.queue||0)+(SV.picks?1:0);if(!SV.picks){SV.picks=pk;SV.phase='pick';svSnd('up');svBuzz(45);svSnap(true);svHud(true)}}
function svTake(k){if(SVE[k]){if(svEvo(k))return;(SV.evo||(SV.evo={}))[k]=1;svSay(SVE[k][2]+'. '+SVE[k][3]+'.');svFx({k:'ring',x:SV.P.x,y:SV.P.y,R:120,t:.6,c:'#f2c94c'})}else{if(!SVU[k]||svUp(k)>=SVU[k][2])return;SV.up[k]=svUp(k)+1}const P=SV.P;if(k==='vigor'){const a=P.mhp*.2;P.mhp+=a;P.hp+=a}if(k==='swift')P.sp*=1.1;
 SV.picks=null;svBuzz(10);if(SV.phase==='pick'){SV.phase='run';SV.last=performance.now()}if(SV.queue>0){SV.queue--;svOffer()}svHud(true)}
/* the weapon in your hand */
function svSwing(){const P=SV.P,w=SV.w,R=w.R*svReach(),n=1+svUp('multi'),t=SV.near,base=t?Math.atan2(t.y-P.y,t.x-P.x):Math.atan2(P.fy,P.fx),dm=P.atk*w.dm;
 for(let i=0;i<n;i++){const a=base+(w.kind==='arc'?[0,3.1416,1.57,-1.57][i]:[0,.3,-.3,.6][i]);
  if(w.kind==='arc'){for(const e of SV.E){const dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy);if(d<R+e.r){let da=Math.abs(Math.atan2(dy,dx)-a);if(da>3.1416)da=6.283-da;if(da<1.05||d<e.r+P.r)svHit(e,dm)}}svFx({k:'arc',x:P.x,y:P.y,a,R,t:.16})}
  else if(w.kind==='line'){const cx=Math.cos(a),cy=Math.sin(a);for(const e of SV.E){const dx=e.x-P.x,dy=e.y-P.y,al=dx*cx+dy*cy;if(al>-10&&al<R+e.r&&Math.abs(dx*cy-dy*cx)<20+e.r)svHit(e,dm)}svFx({k:'line',x:P.x,y:P.y,a,R,t:.16})}
  else SV.SH.push({x:P.x,y:P.y,vx:Math.cos(a)*(w.kind==='shot'?560:380),vy:Math.sin(a)*(w.kind==='shot'?560:380),dm,life:1.4,pierce:w.kind==='shot'?1:0,boom:w.kind==='bolt'?58*svReach():0,r:w.kind==='bolt'?7:4,col:w.kind==='bolt'?'#b79cff':'#e8dcc0'})}}
function svBoom(x,y,R,dm,col,o){for(const e of SV.E)if(Math.hypot(e.x-x,e.y-y)<R+e.r){svHit(e,dm,o);if(o&&o.slow)e.slow=o.slow}svFx({k:'ring',x,y,R,t:.35,c:col})}
function svSkill(s){const P=SV.P;if(s.dmg){const t=SV.near;if(!t||Math.hypot(t.x-P.x,t.y-P.y)>420)return false;svBoom(t.x,t.y,[75,115,175][s.rk]*svReach(),P.atk*s.pw/9,s.col);svFx({k:'beam',x:P.x,y:P.y,tx:t.x,ty:t.y,t:.2,c:s.col})}
 else{if(P.hp>P.mhp*.75&&SV.E.length<25)return false;P.hp=Math.min(P.mhp,P.hp+P.mhp*[.1,.16,.28][s.rk]);P.sh=Math.max(P.sh,[1.5,2.5,4][s.rk]);svFx({k:'ring',x:P.x,y:P.y,R:60,t:.5,c:s.col})}svSay(s.n);return true}
/* the lord of the gate: everything it does is shown on the floor first */
function svBoss(){const P=SV.P,a=Math.random()*6.283,mon=SV.run.cur&&SV.run.cur.mon||pick(MON),hp=P.atk*(SV.deep?850:620)*SV.q*(SV.run.red?1.25:1)*(SV.deep?1:SV.len>=900?1:SV.len>=540?.65:.4);SV.bossT=SV.t;SV.E=SV.E.filter(e=>e.k==='elite');
 SV.boss=svSpawn('boss',clamp(P.x+Math.cos(a)*420,80,SV_W-80),clamp(P.y+Math.sin(a)*420,80,SV_H-80),{hp,mhp:hp,n:SV.deep?'The Heart of the Gate':'Gate Lord: '+mon[0],cd:2.5,step:0});svSay(`${SV.boss.n} has come.`);svSnd('horn');svJolt(.5);svHud(true)}
function svBossAct(b){if(b.duel)return dlAct(b);b.oa=SV.t+1.05;const P=SV.P,dm=P.mhp*(SV.deep?.3:.24),k=b.step++%4;
 if(k===0){for(let i=0;i<3;i++)SV.TG.push({k:'circ',x:P.x+(i?(Math.random()-.5)*260:0),y:P.y+(i?(Math.random()-.5)*260:0),r:92,t:1.05+i*.25,T:1.05+i*.25,d:dm})}
 else if(k===1){const n=18,off=Math.random()*6.283,gap=Math.floor(Math.random()*n);for(let i=0;i<n;i++){if(i===gap||i===(gap+1)%n||i===(gap+9)%n)continue;const a=off+i/n*6.283;SV.B.push({x:b.x,y:b.y,vx:Math.cos(a)*135,vy:Math.sin(a)*135,r:9,d:dm*.55,life:6})}}
 else if(k===2){const a=Math.atan2(P.y-b.y,P.x-b.x),L=560;SV.TG.push({k:'line',x:b.x,y:b.y,x2:clamp(b.x+Math.cos(a)*L,60,SV_W-60),y2:clamp(b.y+Math.sin(a)*L,60,SV_H-60),w:46,t:.95,T:.95,d:dm*1.2,mover:b})}
 else svRing('fast',8,260)}
function svBossDown(b){if(SV.duel)return dlDown(b);const r=SV.run,T=S.p.tier-1,gd=Math.round(60*GM[T]*(1+r.rank*.2));r.gold+=gd;SV.E=[];SV.B=[];SV.TG=[];for(let i=0;i<12;i++)SV.G.push({k:'coin',x:b.x+(Math.random()-.5)*120,y:b.y+(Math.random()-.5)*120});
 if(!SV.deep&&typeof DEEP_RANK==='number'&&r.rank>=DEEP_RANK){SV.phase='ask';return svHud(true)}svWin()}
function svWin(){const r=SV.run,all=SV.chests.every(c=>c.open)&&SV.secrets.every(s=>s.done);if(all){const it=mkItem(clamp(Math.floor(r.rank*.62)+1,0,3));r.loot.push(it);SV.bonus=it.n}else SV.bonus='';SV.won=true;SV.phase='end';svHud(true)}
function svStep(dt){if(!SV.on||SV.phase!=='run')return;const P=SV.P,K=SV.keys;SV.t+=dt;P.inv-=dt;P.sh-=dt;if(SV.msgT>0)SV.msgT-=dt;if(SV.tr>0)SV.tr=Math.max(0,SV.tr-dt*1.9);if(SV.hurtT>0)SV.hurtT-=dt;
 /* you */
 let vx=(K.r?1:0)-(K.l?1:0),vy=(K.d?1:0)-(K.u?1:0);if(SV.joy){vx=SV.joy.dx;vy=SV.joy.dy}else if(SV.grace>0&&SV.gv){SV.grace-=dt;vx=SV.gv[0];vy=SV.gv[1]}else if(vx||vy){const d=Math.hypot(vx,vy);vx/=d;vy/=d}if(SV.bot)[vx,vy]=svBotMove();
 if(vx||vy){P.x=clamp(P.x+vx*P.sp*dt,P.r,SV_W-P.r);P.y=clamp(P.y+vy*P.sp*dt,P.r,SV_H-P.r);const d=Math.hypot(vx,vy);P.fx=vx/d;P.fy=vy/d}
 P.calm=Math.max(0,(P.calm||0)-dt);if(svUp('mend')&&!P.calm)P.hp=Math.min(P.mhp,P.hp+P.mhp*.005*svUp('mend')*dt);
 /* what comes */
 if(!SV.boss){const m=svM();let mult=1;
  if(!SV.deep){const AL=SV.len/SV_ACTS,a=svActN(),rem=(a+1)*AL-SV.t,last=a===SV_ACTS-1,lull=last?8:10,pk=clamp(AL*.22,20,50);
   if(a>SV.act){SV.act=a;const r=SV.run;r.bank={n:r.loot.length,gold:r.gold};P.hp=Math.min(P.mhp,P.hp+P.mhp*.1);svSay(`Act ${a+1} of ${SV_ACTS}. What you carry is safe now.`);svSnap();svHud(true)}
   if(rem<=lull)mult=last?0:.12;else if(rem<=lull+pk){mult=2.2;if(SV.peak<a){SV.peak=a;svRing('grunt',12+Math.floor(m*2),SV.view+40);
     if(!last){SV.eliteN++;const an=Math.random()*6.283;svSpawn('elite',clamp(P.x+Math.cos(an)*(SV.view+80),40,SV_W-40),clamp(P.y+Math.sin(an)*(SV.view+80),40,SV_H-40));svSay('Something larger has noticed you.')}else svSay('They come from every side.')}}}
  SV.mult=mult;SV.acc+=(1.5+m*.42+(SV.deep?3:0))*mult*dt;while(SV.acc>=1){SV.acc--;if(SV.E.length<SV_CAP){const a=Math.random()*6.283,d=SV.view+60+Math.random()*120;svSpawn(svKind(),clamp(P.x+Math.cos(a)*d,20,SV_W-20),clamp(P.y+Math.sin(a)*d,20,SV_H-20))}}
  if(SV.E.length>SV.maxE)SV.maxE=SV.E.length;
  if(SV.t>=SV.bossAt)svBoss()}
 /* them */
 let near=null,nd=1e9;const cell=40,grid=new Map();
 for(const e of SV.E){const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;e.hitT-=dt;e.oT-=dt;e.cd-=dt;if(e.fl>0)e.fl-=dt;if(e.slow>0)e.slow-=dt;const sp=e.sp*(e.slow>0?.5:1);if(d<nd){nd=d;near=e}
  if(e.k==='spit'){if(d>250)e.x+=dx/d*sp*dt,e.y+=dy/d*sp*dt;else if(d<170)e.x-=dx/d*sp*dt,e.y-=dy/d*sp*dt;if(e.cd<=0&&d<420){e.cd=2.6;SV.B.push({x:e.x,y:e.y,vx:dx/d*165,vy:dy/d*165,r:6,d:P.mhp*.05*SV.q,life:4})}}
  else if(e.k==='dash'){if(e.st===1){e.x=clamp(e.x+e.vx*dt,10,SV_W-10);e.y=clamp(e.y+e.vy*dt,10,SV_H-10);e.dt-=dt;if(e.dt<=0)e.st=0}else if(e.st===2){e.dt-=dt;if(e.dt<=0){e.st=1;e.dt=.5}}else{e.x+=dx/d*sp*dt;e.y+=dy/d*sp*dt;if(e.cd<=0&&d<280&&d>90){e.cd=4;e.st=2;e.dt=.7;e.vx=dx/d*430;e.vy=dy/d*430;SV.TG.push({k:'line',x:e.x,y:e.y,x2:e.x+dx/d*230,y2:e.y+dy/d*230,w:16,t:.7,T:.7,d:0})}}}
  else if(e.k==='boss'){if(e.duel)dlMove(e,dx,dy,d,sp,dt);else if(!e.mv){e.x+=dx/d*sp*dt;e.y+=dy/d*sp*dt}if(e.cd<=0){e.cd=(e.hp<e.mhp*.4?2.3:3.1)/(1+svRage()/140);svBossAct(e)}if(!e.rage&&svRage()>0){e.rage=1;svSay('It is breaking, and it knows. It comes at you with everything it has left.');svSnd('horn');svJolt(.4)}}
  else{e.x+=dx/d*sp*dt;e.y+=dy/d*sp*dt}
  if(d<e.r+P.r-3&&e.hitT<=0){e.hitT=.8;svHurt(P.mhp*.03*e.dm*SV.q*(1+svM()*.04))}
  const key=(e.x/cell|0)*4096+(e.y/cell|0);let L=grid.get(key);if(!L)grid.set(key,L=[]);for(const o of L){const ox=e.x-o.x,oy=e.y-o.y,od=Math.hypot(ox,oy)||.01,want=e.r+o.r;if(od<want){const k=(want-od)/od*.5;e.x+=ox*k;e.y+=oy*k;o.x-=ox*k;o.y-=oy*k}}L.push(e)}
 SV.near=near;if(SV.dead)return;
 /* your weapon, gifts, skills and companions */
 const hs=1-.12*svUp('haste');SV.w.t-=dt;if(SV.w.t<=0&&(near&&nd<(SV.w.kind==='arc'||SV.w.kind==='line'?SV.w.R*svReach()*1.5:520))){SV.w.t=SV.w.iv*hs;svSwing()}
 if(svUp('orbit')){SV.orbA+=dt*(svEvo('wheel')?6.4:3.2);const n=svUp('orbit'),R=82*svReach();for(let i=0;i<n;i++){const a=SV.orbA+i/n*6.283,bx=P.x+Math.cos(a)*R,by=P.y+Math.sin(a)*R;for(const e of SV.E)if(e.oT<=0&&Math.hypot(e.x-bx,e.y-by)<e.r+15){e.oT=svEvo('wheel')?.3:.45;svHit(e,P.atk*(svEvo('wheel')?1.1:.55))}}}
 if(svUp('storm')){SV.stormT-=dt;if(SV.stormT<=0){SV.stormT=2.1;const C2=SV.E.filter(e=>Math.hypot(e.x-P.x,e.y-P.y)<430);for(let i=0;i<svUp('storm')&&C2.length;i++){const e=C2[Math.floor(Math.random()*C2.length)];svFx({k:'bolt',x:e.x,y:e.y,t:.22});svBoom(e.x,e.y,46,P.atk*1.5,'#ffe27a');if(svEvo('tempest')){let f=null,fd=190;for(const o of SV.E){const d=Math.hypot(o.x-e.x,o.y-e.y);if(o!==e&&o.hp>0&&d<fd){fd=d;f=o}}if(f){svFx({k:'bolt',x:f.x,y:f.y,t:.22});svBoom(f.x,f.y,46,P.atk*1.5,'#ffe27a')}}}}}
 if(svUp('nova')){SV.novaT-=dt;if(SV.novaT<=0){SV.novaT=(5.6-svUp('nova')*.6)*(svEvo('winter')?.5:1);svBoom(P.x,P.y,150*svReach(),P.atk*(.6+.25*svUp('nova')),'#8fd0ff',{slow:2.2});if(svEvo('winter'))P.hp=Math.min(P.mhp,P.hp+P.mhp*.03)}}
 for(const s of SV.sk){s.t-=dt;if(s.t<=0)s.t=svSkill(s)?s.cd*(1-.15*svUp('arcane')):.5}
 let lead=P;for(const c of SV.pals){const dx=lead.x-c.x,dy=lead.y-c.y,d=Math.hypot(dx,dy);if(d>40){c.x+=dx/d*Math.min(d-40,P.sp*1.15*dt);c.y+=dy/d*Math.min(d-40,P.sp*1.15*dt)}lead=c;c.t-=dt;const g=svUp('pal'+SV.pals.indexOf(c));if(c.t<=0&&near&&Math.hypot(near.x-c.x,near.y-c.y)<460){c.t=1.3/(c.kind==='ward'?1:1+g/3);const a=Math.atan2(near.y-c.y,near.x-c.x);SV.SH.push({x:c.x,y:c.y,vx:Math.cos(a)*460,vy:Math.sin(a)*460,dm:c.atk,life:1.3,pierce:c.kind==='shot'||!c.kind?g:0,boom:c.kind==='blast'&&g?34+14*g:0,r:c.kind==='blast'&&g?6:4,col:c.kind==='blast'&&g?'#ffb86b':'#86ece4'})}
  if(c.kind==='ward'&&g){c.w=(c.w||0)-dt;if(c.w<=0){c.w=7-g;P.hp=Math.min(P.mhp,P.hp+P.mhp*.02*g);P.sh=Math.max(P.sh,.6+.3*g);svFx({k:'ring',x:P.x,y:P.y,R:44,t:.5,c:'#86ece4'})}}}
 /* things in the air */
 for(const s of SV.SH){s.x+=s.vx*dt;s.y+=s.vy*dt;s.life-=dt;for(const e of SV.E){if(e.hp>0&&e!==s.last&&Math.hypot(e.x-s.x,e.y-s.y)<e.r+s.r){if(s.boom){svBoom(s.x,s.y,s.boom,s.dm,s.col);s.life=0}else{svHit(e,s.dm);s.last=e;if(s.pierce-->0)continue;s.life=0}break}}}
 SV.SH=SV.SH.filter(s=>s.life>0);
 for(const b of SV.B){b.x+=b.vx*dt;b.y+=b.vy*dt;b.life-=dt;if(Math.hypot(b.x-P.x,b.y-P.y)<b.r+P.r-2){svHurt(b.d);b.life=0}}SV.B=SV.B.filter(b=>b.life>0);
 for(const g of SV.TG){g.t-=dt;if(g.t<=0){if(g.k==='circ'){if(Math.hypot(P.x-g.x,P.y-g.y)<g.r+P.r-4){const h0=P.hp;svHurt(g.d);if(g.drain&&g.drain.hp>0&&P.hp<h0)g.drain.hp=Math.min(g.drain.mhp,g.drain.hp+g.drain.mhp*.05)}svFx({k:'ring',x:g.x,y:g.y,R:g.r,t:.3,c:'#ff5f4d'})}else{const lx=g.x2-g.x,ly=g.y2-g.y,L=Math.hypot(lx,ly)||1,al=clamp(((P.x-g.x)*lx+(P.y-g.y)*ly)/L,0,L),px=g.x+lx/L*al,py=g.y+ly/L*al;if(g.d&&Math.hypot(P.x-px,P.y-py)<g.w+P.r-4)svHurt(g.d);if(g.mover&&g.mover.hp>0){g.mover.x=g.x2;g.mover.y=g.y2}}}}SV.TG=SV.TG.filter(g=>g.t>0);
 SV.E=SV.E.filter(e=>e.hp>0);
 /* what lies on the floor */
 const mag=(70+45*svUp('magnet'));for(const g of SV.G){const dx=P.x-g.x,dy=P.y-g.y,d=Math.hypot(dx,dy)||1;if(d<mag||g.pull){g.pull=Math.min(1,(g.pull||0)+dt*3.2);const v=Math.min(d,(160+760*g.pull*g.pull)*dt);g.x+=dx/d*v;g.y+=dy/d*v}
  if(d<P.r+8){g.got=1;if(g.k==='xp'){svXp(g.v);if(SV.t-(SV.gemT||0)>.07){SV.gemN=SV.t-(SV.gemT||0)<.5?Math.min(8,(SV.gemN||0)+1):0;SV.gemT=SV.t;svTick(660*1.06**SV.gemN,.022,.045)}}else if(g.k==='heart'){P.hp=Math.min(P.mhp,P.hp+P.mhp*.15);svTick(520,.04,.12)}else{SV.run.gold+=SV.gold;svSnd('coin')}}}
 SV.G=SV.G.filter(g=>!g.got);if(SV.G.length>420)SV.G.splice(0,SV.G.length-420);
 for(const c of SV.chests)if(!c.open){if(Math.hypot(P.x-c.x,P.y-c.y)<46){c.c+=dt;if(c.c>=1.6){c.open=true;const it=runLoot();SV.run.loot.push(it);SV.run.gold+=SV.gold*8;svSay(`In the chest: ${it.n}. Something heard the lid.`);svSnd('coin');svBuzz(15);svRing('fast',6+Math.floor(SV.t/90),230);svHud(true)}}else c.c=Math.max(0,c.c-dt*2)}
 for(const s of SV.secrets)if(!s.done&&!s.woke){const d=Math.hypot(P.x-s.x,P.y-s.y);s.seen=s.seen||d<240;if(d<50){s.c+=dt;if(s.c>=(s.k==='rune'?3.5:2)){if(s.k==='rune'){s.done=true;P.hp=Math.min(P.mhp,P.hp+P.mhp*.3);svSay('The rune breaks, and something in it passes into you.');svHud(true);SV.xp+=0;SV.lv++;svOffer()}
    else{s.woke=true;svSpawn('elite',clamp(s.x+90,40,SV_W-40),s.y,{altar:s});svRing('fast',6,200);svSay('The altar was not abandoned. Kill what answers it.')}}}else s.c=Math.max(0,s.c-dt*2)}
 SV.FX=SV.FX.filter(f=>(f.t-=dt)>0)}
/* a stand-in player for tools: keeps away from what hurts, gathers what is near, goes looking for chests */
function svBotMove(){const P=SV.P,melee=SV.w.kind==='arc'||SV.w.kind==='line',keep=melee?SV.w.R*svReach()*.75:230;let x=0,y=0,crowd=0;
 for(const e of SV.E){const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1,R=(e.k==='boss'?keep+60:e.k==='elite'?keep+30:Math.min(keep,95))+e.r;if(d<R){const k=(R-d)/R/d*(e.k==='boss'?4:1.4);x+=dx*k;y+=dy*k}if(d<140)crowd++}
 if(crowd>14||P.hp<P.mhp*.3){let ax=0,ay=0;for(const e of SV.E){const dx=P.x-e.x,dy=P.y-e.y,d=Math.hypot(dx,dy)||1;if(d<260){ax+=dx/d;ay+=dy/d}}const d=Math.hypot(ax,ay)||1;x+=ax/d*1.2;y+=ay/d*1.2}
 for(const b of SV.B){const dx=P.x-b.x,dy=P.y-b.y,d=Math.hypot(dx,dy)||1;if(d<80){const px=-b.vy,py=b.vx,pd=Math.hypot(px,py)||1,side=(dx*px+dy*py)>0?1:-1;x+=px/pd*side*2.5;y+=py/pd*side*2.5}}
 let hot=0;for(const g of SV.TG){if(g.k==='circ'){const dx=P.x-g.x,dy=P.y-g.y,d=Math.hypot(dx,dy)||1;if(d<g.r+34){x+=dx/d*8;y+=dy/d*8;hot=1}}else if(g.d){const lx=g.x2-g.x,ly=g.y2-g.y,L=Math.hypot(lx,ly)||1,al=clamp(((P.x-g.x)*lx+(P.y-g.y)*ly)/L,0,L),px=g.x+lx/L*al,py=g.y+ly/L*al,d=Math.hypot(P.x-px,P.y-py)||1;if(d<g.w+40){x+=(P.x-px)/d*8;y+=(P.y-py)/d*8;hot=1}}}
 if(!hot){const t=SV.boss?null:SV.chests.find(c=>!c.open)||SV.secrets.find(s=>!s.done&&!s.woke);let g=null,gd=200;for(const o of SV.G){const d=Math.hypot(o.x-P.x,o.y-P.y);if(d<gd){gd=d;g=o}}
  const to=g||(SV.t>20?t:null)||SV.near;if(to){const dx=to.x-P.x,dy=to.y-P.y,d=Math.hypot(dx,dy)||1,w=to===SV.near?(d>keep?.8:0):.9;x+=dx/d*w;y+=dy/d*w}}
 if(P.x<100)x+=2;if(P.x>SV_W-100)x-=2;if(P.y<100)y+=2;if(P.y>SV_H-100)y-=2;const d=Math.hypot(x,y);return d>.05?[x/d,y/d]:[0,0]}
/* ---------- leaving ---------- */
function svEnd(how){const r=SV.run,m=me(),P=SV.P;if(!r||S.p.run!==r){svClose();return draw()}m.hp=clamp(Math.round(m.mhp*Math.max(.1,P.hp/P.mhp)),1,m.mhp);svClose();
 if(how==='dead'){const bk=r.bank||{n:0,gold:0},kept=r.loot.slice(0,bk.n);r.loot=[];for(const it of kept)addItem(it);m.gold+=bk.gold;m.hp=Math.max(1,Math.round(m.mhp*.1));S.p.run=null;note(`You are carried out of the ${r.name}.`,'bad');
  res('Carried out',kept.length||bk.gold?'You wake outside, on the grass, holding what you had made safe before the last act and nothing after it.':'You wake outside, on the grass, with nothing you found in there and no memory of who carried you.',`Health low${kept.length||bk.gold?` · Kept: ${bk.gold} gold${kept.length?' · '+kept.map(i=>i.n).join(' · '):''}`:' · Everything from this gate is lost'}`);prog()}
 else{r.done=how==='win';finishRun(how==='win')}draw()}
function svAct(x){if(!SV.on)return;const[a,v]=x.split(':');
 if(a==='pick'&&SV.phase==='pick')return svTake(v);if(a==='reroll'&&SV.phase==='pick'&&(SV.rr??SV_RR)>0){SV.rr=(SV.rr??SV_RR)-1;svBuzz(10);return svOffer(true)}if(a==='pause'&&SV.phase==='run'){SV.phase='pause';svSnap(true);return svHud(true)}if(a==='resume'&&SV.phase==='pause'){SV.phase='run';SV.last=performance.now();return svHud(true)}
 if(a==='leave'&&SV.phase==='pause')return svEnd('leave');if(a==='end'&&SV.phase==='end')return svEnd(SV.dead?'dead':'win');
 if(SV.phase==='ask'){if(a==='seal')return svWin();if(a==='down'){const r=SV.run;r.deep=1;r.base*=1.4;r.name='the depths of the '+r.name;SV.deep=true;SV.q=clamp(r.base/Math.max(1,power(me())),.35,3.5);SV.bossAt=SV.t+SV_DEEP;SV.phase='run';SV.P.hp=Math.min(SV.P.mhp,SV.P.hp+SV.P.mhp*.4);note('You go down past the place where the gate should have ended.','up');svSay('The stair goes down. Three minutes to the Heart.');return svHud(true)}}}
/* ---------- screen ---------- */
function svDom(){if(SV.el)return;const d=document.createElement('div');d.id='surv';d.hidden=true;d.innerHTML=`<canvas id="svcv"></canvas><div id="svvig"></div><div id="svtop"></div><div id="svmsg"></div><div id="svpanel" hidden></div>`;document.body.appendChild(d);SV.el=d;
 const st=document.createElement('style');st.textContent=`#surv{position:fixed;inset:0;z-index:48;background:#0d0a08;overflow:hidden;touch-action:none;user-select:none}#surv[hidden]{display:none}#svcv{position:absolute;inset:0;width:100%;height:100%}
#svtop{position:absolute;left:calc(8px + env(safe-area-inset-left));right:calc(8px + env(safe-area-inset-right));top:calc(6px + env(safe-area-inset-top));display:flex;gap:8px;align-items:center;font:calc(13px*var(--ts)) var(--ui,sans-serif);color:#fff;text-shadow:0 1px 2px #000;pointer-events:none}
#svtop .t{font:700 calc(20px*var(--ts)) var(--head,serif);min-width:64px}#svtop .bars{flex:1;display:block;margin:0;color:#fff}#svtop .bar{height:9px;background:#0009;border:1px solid #0008;border-radius:5px;overflow:hidden;margin:2px 0}#svtop .bar i{display:block;height:100%}#svtop .hp i{background:#e0564b}#svtop .xp i{background:#63c7e8}#svtop .bs i{background:#b04ad0}
#svtop button{pointer-events:auto;min-height:48px;min-width:64px;padding:4px 14px}#svvig{position:absolute;inset:0;pointer-events:none;opacity:0;background:radial-gradient(ellipse at center,transparent 52%,#b3261ecc 100%)}
@keyframes svin{from{opacity:0;transform:translateY(14px) scale(.96)}to{opacity:1;transform:none}}#svpanel .opts button{animation:svin .2s ease-out backwards}#svpanel .opts button:nth-child(2){animation-delay:.05s}#svpanel .opts button:nth-child(3){animation-delay:.1s}#svpanel h2{animation:svin .18s ease-out}#svmsg{position:absolute;left:0;right:0;top:calc(58px + env(safe-area-inset-top));text-align:center;font:italic calc(15px*var(--ts)) var(--serif,serif);color:#f3d98a;text-shadow:0 1px 3px #000,0 0 10px #000;pointer-events:none}
#svpanel{position:absolute;inset:0;background:#0c0804d8;display:flex;align-items:center;justify-content:center;padding:12px}#svpanel[hidden]{display:none}#svpanel .in{max-width:760px;width:100%;max-height:100%;overflow-y:auto;text-align:center}#svpanel h2{color:var(--sys);margin:0 0 6px}#svpanel p{margin:4px 0 10px}
#svpanel .opts{display:flex;gap:8px;flex-wrap:wrap;justify-content:center}#svpanel .opts button{flex:1 1 200px;min-height:84px;padding:10px;text-align:left}#svpanel .opts button strong{display:block;color:var(--gold)}#svpanel .opts button small{display:block;color:var(--dim)}#svpanel .opts button small.with{color:var(--sys);margin-top:3px}#svpanel .opts button.pair{border-color:var(--gold);box-shadow:0 0 0 1px var(--gold) inset}`;document.head.appendChild(st);
 const cv=d.querySelector('canvas');let down=null;
 cv.addEventListener('pointerdown',e=>{down={x:e.clientX,y:e.clientY,id:e.pointerId};SV.joy={ox:e.clientX,oy:e.clientY,dx:0,dy:0};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener('pointermove',e=>{if(!down||e.pointerId!==down.id)return;const dx=e.clientX-down.x,dy=e.clientY-down.y,dd=Math.hypot(dx,dy),k=dd<8?0:Math.min(1,(dd-8)/24);SV.joy={ox:down.x,oy:down.y,dx:dx/(dd||1)*k,dy:dy/(dd||1)*k,kx:dx/(dd||1)*Math.min(1,dd/50),ky:dy/(dd||1)*Math.min(1,dd/50)}});
 const up=e=>{if(down&&e.pointerId===down.id){down=null;if(SV.joy&&(SV.joy.dx||SV.joy.dy)){SV.gv=[SV.joy.dx,SV.joy.dy];SV.grace=.1}SV.joy=null}};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 const key=(e,v)=>{if(!SV.on)return;const k={ArrowUp:'u',w:'u',W:'u',ArrowDown:'d',s:'d',S:'d',ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r'}[e.key];if(k){SV.keys[k]=v;e.preventDefault()}else if(v&&(e.key==='Escape'||e.key==='p'))svAct(SV.phase==='pause'?'resume':'pause');else if(v&&SV.phase==='pick'&&'123'.includes(e.key)&&SV.picks[+e.key-1])svTake(SV.picks[+e.key-1])};
 window.addEventListener('keydown',e=>key(e,1));window.addEventListener('keyup',e=>key(e,0));window.addEventListener('resize',()=>{SV.W=0});document.addEventListener('visibilitychange',()=>{if(document.hidden&&SV.on&&SV.phase!=='run')svSnap(true);if(document.hidden&&SV.on&&SV.phase==='run')svAct('pause')})}
const svClock=s=>{s=Math.max(0,Math.ceil(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
function svHud(full){if(!SV.el||SV.bot)return;const P=SV.P,top=SV.el.querySelector('#svtop'),b=SV.boss;
 if(full||!top.firstChild){top.innerHTML=`<span class="t" id="svt"></span><div class="bars"><div class="bar hp"><i id="svhp"></i></div><div class="bar ${b?'bs':'xp'}"><i id="svxp"></i></div><span id="svobj"></span></div><button data-a="surv" data-x="pause">Pause</button>`;
  const pn=SV.el.querySelector('#svpanel'),r=SV.run,ob=`Chests ${SV.chests.filter(c=>c.open).length}/${SV.chests.length} · Secrets ${SV.secrets.filter(s=>s.done).length}/${SV.secrets.length}`;let h='';
  if(SV.phase==='pick')h=`<h2>Level ${SV.lv}</h2><p>Choose a gift. It lasts until you leave the gate.</p><div class="opts">${SV.picks.map((k,i)=>{if(SVE[k])return`<button class="pair" data-a="surv" data-x="pick:${k}"><strong>${SVE[k][2]}</strong><small>${SVE[k][3]}</small><small class="with">${SVU[SVE[k][0]][0]} and ${SVU[SVE[k][1]][0]}, joined</small></button>`;const id=svPairOf(k),o=id&&(SVE[id][0]===k?SVE[id][1]:SVE[id][0]),near=id&&(svUp(o)>0||svUp(k)>0);return`<button data-a="surv" data-x="pick:${k}"><strong>${SVU[k][0]}${svUp(k)?' '+(svUp(k)+1):''}</strong><small>${SVU[k][1]}</small>${near?`<small class="with">With ${SVU[o][0]}: ${SVE[id][2]} (${Math.min(SV_PAIR,svUp(k)+1)}/${SV_PAIR} and ${Math.min(SV_PAIR,svUp(o))}/${SV_PAIR})</small>`:''}</button>`}).join('')}</div><p class="dim">${svHeld().length}/${SV_SLOTS} kinds of gift held${svHeld().length>=SV_SLOTS?'. From here they only deepen':''}. ${(SV.rr??SV_RR)>0?`<button data-a="surv" data-x="reroll">Offer others (${SV.rr??SV_RR} left)</button>`:''}</p>`;
  else if(SV.phase==='pause')h=`<h2>Paused</h2><p>${esc(r.name)}. ${SV.boss?'The lord is here':SV.deep?'The depths':`Act ${SV.act+1} of ${SV_ACTS}, ${svClock(SV.bossAt-SV.t)} to the lord`}. ${ob}. ${SV.kills} killed. Found so far: ${r.loot.length} thing${r.loot.length===1?'':'s'} and ${r.gold} gold.</p><div class="opts"><button data-a="surv" data-x="resume"><strong>Go on</strong></button><button data-a="surv" data-x="leave"><strong>Leave with what you have</strong><small>The gate stays uncleared</small></button></div>`;
  else if(SV.phase==='ask')h=`<h2>The lord is dead. Something under it is not</h2><p>Where it fell, the floor has opened on a stair going down. Whatever is at the bottom is what the gate grew around, and it is far stronger than what you just killed.</p><div class="opts"><button data-a="surv" data-x="down"><strong>Go down</strong><small>Three more minutes, harder, then the Heart of the Gate. A relic, if you live</small></button><button data-a="surv" data-x="seal"><strong>Seal the gate</strong><small>Take what you have</small></button></div>`;
  else if(SV.phase==='end')h=SV.dead?`<h2 style="color:var(--hot)">You fall</h2><p>Level ${SV.lv}, ${svClock(SV.t)} inside, ${SV.kills} killed. ${r.bank&&(r.bank.n||r.bank.gold)?`You keep what was safe: ${r.bank.n} thing${r.bank.n===1?'':'s'} and ${r.bank.gold} gold. The rest stays in there.`:'What you found stays in there.'}</p><div class="opts"><button data-a="surv" data-x="end"><strong>Wake outside</strong></button></div>`
   :`<h2>The gate is yours</h2><p>Level ${SV.lv}, ${SV.kills} killed. ${ob}.${SV.bonus?` You left nothing unfound: ${esc(SV.bonus)} as well.`:' Some of it stayed hidden.'}</p><div class="opts"><button data-a="surv" data-x="end"><strong>Walk out</strong><small>${r.loot.length} thing${r.loot.length===1?'':'s'} and ${r.gold} gold</small></button></div>`;
  pn.hidden=!h;pn.innerHTML=h?`<div class="in">${h}</div>`:'';SV.el.querySelector('#svobj').textContent=(SV.deep?'The depths':b?'The lord':`Act ${SV.act+1}/${SV_ACTS}`)+' · '+ob+' · Level '+SV.lv}
 const q=id=>SV.el.querySelector(id);if(!full){const key=SV.lv+'/'+SV.act+'/'+!!b;if(key!==SV.hudK)return svHud(true);if(SV.hurtT<=0&&SV.t-(SV.hudT||0)<.2&&SV.vig===0)return;}SV.hudK=SV.lv+'/'+SV.act+'/'+!!b;SV.hudT=SV.t;
 {const low=P.hp<P.mhp*.3?.35:0,v=Math.max(low,SV.hurtT>0?Math.min(1,SV.hurtT/.45)*(META.set.flash!==0?.8:.3):0);if(v!==SV.vig){SV.vig=v;q('#svvig').style.opacity=v.toFixed(2)}}
 q('#svt').textContent=b?'':svClock(SV.bossAt-SV.t);q('#svhp').style.width=clamp(P.hp/P.mhp*100,0,100)+'%';q('#svxp').style.width=(b?clamp(b.hp/b.mhp*100,0,100):clamp(SV.xp/SV.need*100,0,100))+'%';
 const m=SV.el.querySelector('#svmsg');m.textContent=SV.msgT>0?SV.msg:b?b.n:''}
function svFrame(now){if(!SV.on)return;SV.raf=requestAnimationFrame(svFrame);const dt=Math.min(.05,(now-SV.last)/1000)*SV.rate*(SV_PACE[META.set.pace|0]||1);SV.last=now;if(!S||!S.p||(!SV.duel&&S.p.run!==SV.run))return svClose();
 const had=!!SV.boss;let left=dt;if(SV.stop>0){SV.stop-=dt;left=0}while(left>1e-4){const d=Math.min(.033,left);svStep(d);left-=d}if(had!==!!SV.boss)svHud(true);if(SV.phase==='run'&&SV.t-(SV.snapT||0)>15)svSnap();svDraw();svHud()}
function svDraw(){const cv=SV.el.querySelector('canvas'),P=SV.P;if(!SV.W||SV.W!==innerWidth||SV.H!==innerHeight){SV.W=innerWidth;SV.H=innerHeight;SV.dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.round(SV.W*SV.dpr);cv.height=Math.round(SV.H*SV.dpr);SV.z=clamp(Math.min(SV.W/900,SV.H/520),.45,1.4);SV.view=Math.hypot(SV.W,SV.H)/2/SV.z}
 const g=cv.getContext('2d'),z=SV.z*SV.dpr,vw=SV.W/SV.z,vh=SV.H/SV.z;let cx=P.x-vw/2,cy=P.y-vh/2;if(SV.tr>0&&!svCalm()){const a=SV.tr*SV.tr*6/SV.z,n=performance.now()/1000;cx+=a*Math.sin(n*61)*Math.cos(n*23);cy+=a*Math.sin(n*47+1.3)*Math.cos(n*31)}g.setTransform(1,0,0,1,0,0);g.fillStyle='#0d0a08';g.fillRect(0,0,cv.width,cv.height);g.setTransform(z,0,0,z,-cx*z,-cy*z);
 g.fillStyle=SV.deep?'#241a2c':'#2a2620';g.fillRect(0,0,SV_W,SV_H);g.strokeStyle='#ffffff0d';g.lineWidth=1;g.beginPath();for(let x=Math.max(0,Math.floor(cx/80)*80);x<Math.min(SV_W,cx+vw);x+=80){g.moveTo(x,Math.max(0,cy));g.lineTo(x,Math.min(SV_H,cy+vh))}for(let y=Math.max(0,Math.floor(cy/80)*80);y<Math.min(SV_H,cy+vh);y+=80){g.moveTo(Math.max(0,cx),y);g.lineTo(Math.min(SV_W,cx+vw),y)}g.stroke();
 g.strokeStyle='#6b5a48';g.lineWidth=8;g.strokeRect(0,0,SV_W,SV_H);const C=(x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()},on=(o,m)=>o.x>cx-m&&o.x<cx+vw+m&&o.y>cy-m&&o.y<cy+vh+m;
 for(const t of SV.TG){const k=1-t.t/t.T;g.fillStyle=`rgba(255,70,50,${.16+k*.3})`;g.strokeStyle='#ff5f4d';g.lineWidth=2;if(t.k==='circ'){g.beginPath();g.arc(t.x,t.y,t.r,0,7);g.fill();g.stroke();g.beginPath();g.arc(t.x,t.y,t.r*k,0,7);g.stroke()}else{g.lineCap='round';g.lineWidth=t.w*2;g.strokeStyle=`rgba(255,70,50,${.16+k*.3})`;g.beginPath();g.moveTo(t.x,t.y);g.lineTo(t.x2,t.y2);g.stroke();g.lineCap='butt'}}
 for(const s of SV.secrets)if(s.seen&&!s.done&&on(s,60)){g.strokeStyle=s.k==='rune'?'#8fd0ff':'#d06ad8';g.lineWidth=3;g.setLineDash([6,6]);g.beginPath();g.arc(s.x,s.y,44,0,7);g.stroke();g.setLineDash([]);if(s.c>0){g.beginPath();g.arc(s.x,s.y,50,-1.57,-1.57+6.283*s.c/(s.k==='rune'?3.5:2));g.stroke()}g.fillStyle=g.strokeStyle;g.font='700 22px serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s.k==='rune'?'ᚱ':'✦',s.x,s.y)}
 for(const c of SV.chests)if(on(c,60)){g.fillStyle=c.open?'#5c4a33':'#d9a441';g.fillRect(c.x-16,c.y-12,32,24);g.strokeStyle='#231505';g.lineWidth=2;g.strokeRect(c.x-16,c.y-12,32,24);if(!c.open&&c.c>0){g.strokeStyle='#f3d98a';g.lineWidth=4;g.beginPath();g.arc(c.x,c.y,30,-1.57,-1.57+6.283*c.c/1.6);g.stroke()}}
 for(const o of SV.G)if(on(o,10)){if(o.k==='xp'){g.fillStyle=o.v>4?'#b79cff':'#63c7e8';g.fillRect(o.x-3,o.y-3,6,6)}else C(o.x,o.y,5,o.k==='heart'?'#e0564b':'#f3d98a')}
 const poly=(x,y,r,n,rot)=>{g.beginPath();for(let i=0;i<n;i++){const a=rot+i/n*6.283;i?g.lineTo(x+Math.cos(a)*r,y+Math.sin(a)*r):g.moveTo(x+Math.cos(a)*r,y+Math.sin(a)*r)}g.closePath();g.fill()},
  star=(x,y,r,n,rot)=>{g.beginPath();for(let i=0;i<n*2;i++){const a=rot+i/(n*2)*6.283,q=i%2?r*.55:r*1.15;i?g.lineTo(x+Math.cos(a)*q,y+Math.sin(a)*q):g.moveTo(x+Math.cos(a)*q,y+Math.sin(a)*q)}g.closePath();g.fill()};
 for(const e of SV.E)if(on(e,60)){const face=Math.atan2(P.y-e.y,P.x-e.x);g.fillStyle=e.fl>0&&META.set.flash!==0?'#fff':e.slow>0?'#8fb7d8':SVK[e.k].col;
  if(e.k==='fast')poly(e.x,e.y,e.r*1.35,3,face);else if(e.k==='brute'){g.fillRect(e.x-e.r,e.y-e.r,e.r*2,e.r*2);g.fillStyle='#0004';g.fillRect(e.x-e.r,e.y+e.r*.35,e.r*2,e.r*.65)}else if(e.k==='spit')poly(e.x,e.y,e.r*1.25,4,0);else if(e.k==='dash')star(e.x,e.y,e.r,5,face);
  else if(e.k==='elite')poly(e.x,e.y,e.r*1.08,6,.52);else if(e.k==='boss'){star(e.x,e.y,e.r*.95,8,SV.t*.6);g.fillStyle=e.fl>0&&META.set.flash!==0?'#fff':'#7a1410';g.beginPath();g.arc(e.x,e.y,e.r*.62,0,7);g.fill()}else{g.beginPath();g.arc(e.x,e.y,e.r,0,7);g.fill()}if(e.k==='dash'&&e.st===2){g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(e.x,e.y,e.r+3,0,7);g.stroke()}if(e.k==='elite'||e.k==='boss'){g.strokeStyle='#f3d98a';g.lineWidth=2.5;g.beginPath();g.arc(e.x,e.y,e.r+5,0,7);g.stroke();g.fillStyle='#000a';g.fillRect(e.x-e.r,e.y-e.r-10,e.r*2,5);g.fillStyle='#e0564b';g.fillRect(e.x-e.r,e.y-e.r-10,e.r*2*clamp(e.hp/e.mhp,0,1),5)}}
 for(const b of SV.B){C(b.x,b.y,b.r,'#ff5f4d');C(b.x,b.y,b.r*.45,'#ffd9c9')}for(const s of SV.SH)C(s.x,s.y,s.r,s.col);
 if(svUp('orbit')){const n=svUp('orbit'),R=82*svReach();for(let i=0;i<n;i++){const a=SV.orbA+i/n*6.283;C(P.x+Math.cos(a)*R,P.y+Math.sin(a)*R,9,'#e8dcc0')}}
 for(const c of SV.pals)C(c.x,c.y,10,'#86ece4');
 if(P.sh>0){g.strokeStyle='#8fd0ff';g.lineWidth=3;g.beginPath();g.arc(P.x,P.y,P.r+6,0,7);g.stroke()}C(P.x,P.y,P.r,P.inv>0?'#fff':'#f3d98a');g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(P.x,P.y,P.r,0,7);g.stroke();C(P.x+P.fx*8,P.y+P.fy*8,3,'#231505');
 for(const f of SV.FX){const a=clamp(f.t*4,0,1);g.globalAlpha=a;if(f.k==='pop'){const u=1-f.t/.28;g.globalAlpha=(1-u)*.9;g.strokeStyle=f.c;g.lineWidth=2;g.beginPath();g.arc(f.x,f.y,f.r*(.7+u*1.3),0,7);g.stroke();g.fillStyle='#f6ead0';for(let i=0;i<4;i++){const a=i*1.57+f.x,d=f.r*(.6+u*2.2);g.fillRect(f.x+Math.cos(a)*d-1.5,f.y+Math.sin(a)*d-1.5,3,3)}}
  else if(f.k==='arc'){g.globalAlpha=a*.6;g.strokeStyle='#f6ead0';g.lineWidth=7;g.beginPath();g.arc(f.x,f.y,f.R*.8,f.a-1,f.a+1);g.stroke()}else if(f.k==='line'){g.globalAlpha=a*.6;g.strokeStyle='#f6ead0';g.lineWidth=7;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.x+Math.cos(f.a)*f.R,f.y+Math.sin(f.a)*f.R);g.stroke()}
  else if(f.k==='ring'){g.strokeStyle=f.c;g.lineWidth=4;g.beginPath();g.arc(f.x,f.y,f.R,0,7);g.stroke();g.globalAlpha=a*.2;g.fillStyle=f.c;g.fill()}else if(f.k==='beam'){g.strokeStyle=f.c;g.lineWidth=4;g.beginPath();g.moveTo(f.x,f.y);g.lineTo(f.tx,f.ty);g.stroke()}
  else if(f.k==='bolt'){g.strokeStyle='#ffe27a';g.lineWidth=3;g.beginPath();g.moveTo(f.x+10,f.y-260);g.lineTo(f.x-8,f.y-120);g.lineTo(f.x+6,f.y-60);g.lineTo(f.x,f.y);g.stroke()}else if(f.k==='num'){g.fillStyle=f.c;g.font='700 15px sans-serif';g.textAlign='center';g.fillText(f.v,f.x,f.y-(.6-f.t)*30)}else if(f.k==='hit'){g.strokeStyle='#ff5f4d';g.lineWidth=5;g.beginPath();g.arc(f.x,f.y,P.r+10,0,7);g.stroke()}g.globalAlpha=1}
 /* arrows to what is off the screen */
 g.setTransform(SV.dpr,0,0,SV.dpr,0,0);const arrow=(o,col)=>{const sx=(o.x-cx)*SV.z,sy=(o.y-cy)*SV.z;if(sx>20&&sx<SV.W-20&&sy>20&&sy<SV.H-20)return;const a=Math.atan2(sy-SV.H/2,sx-SV.W/2),ex=clamp(sx,26,SV.W-26),ey=clamp(sy,70,SV.H-26);g.save();g.translate(ex,ey);g.rotate(a);g.fillStyle=col;g.beginPath();g.moveTo(12,0);g.lineTo(-8,-8);g.lineTo(-8,8);g.fill();g.restore()};
 for(const c of SV.chests)if(!c.open)arrow(c,'#d9a441');if(SV.boss)arrow(SV.boss,'#e0443a');for(const e of SV.E)if(e.k==='elite')arrow(e,'#b04ad0');
 if(SV.joy&&(SV.joy.dx||SV.joy.dy)){g.strokeStyle='#fff5';g.lineWidth=2;g.beginPath();g.arc(SV.joy.ox,SV.joy.oy,50,0,7);g.stroke();g.fillStyle='#fff4';g.beginPath();g.arc(SV.joy.ox+SV.joy.kx*50,SV.joy.oy+SV.joy.ky*50,20,0,7);g.fill()}}
/* ---------- into the game: a gate is entered this way; the Tower keeps its old floors ---------- */
{const e0=enterGate;enterGate=function(i){e0(i);const r=S.p&&S.p.run;if(r&&r.kind==='gate'&&!S.p.battle){r.cur={t:'surv',mon:r.cur&&r.cur.mon||pick(MON)};svOpen(r)}};
 const r0=roomAct;roomAct=function(a){const r=S.p.run;if(r&&r.cur&&r.cur.t==='surv'&&a==='again')return svOpen(r);if(r&&r.cur&&r.cur.t==='surv'&&a==='back')return svOpen(r,true);return r0(a)}}
Object.assign(A,{surv(x){svAct(x)}});
/* the gate seen from outside: how long, and how it stands against you */
const svWord=q=>q<.6?'far beneath you':q<.9?'within your strength':q<1.15?'an even fight':q<1.5?'hard':'deadly';
SH.gate=function(s){const p=S.p,g=p.gates[s.i];if(!g)return['Gate','<p>The tear has closed.</p>'];const pw=GATEPW[g.rank]*(g.red?1.3:1),q=pw/Math.max(1,power(me())),len=svLen(g.rank);
 return[`${g.red?'Red gate':'Gate'}, rank ${RANKS[g.rank][0]}`,`${sceneArt('gate')}<p>A wound in the air, taller than a mounted man, breathing cold. You and your companions go in; the company waits.</p>
 <p class="where"><strong>About ${Math.round(len/60)} minutes</strong> · three acts, then its lord · <strong>${cap(svWord(q))}</strong><br><small>What you find is made safe at the end of each act. Fall, and you keep that much.</small></p>
 <p class="dim">Things inside have about power ${num(pw)}. Yours is ${num(power(me()))}.${g.red?' Red gates do not let you leave early.':''}</p>${b('Step through<small>A day inside, by the reckoning of those who wait</small>','gate',s.i,'choice go')}${b('Not today','close','','choice')}`]};
