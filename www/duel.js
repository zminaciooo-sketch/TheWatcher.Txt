/* Single combat, fought in the gate's arena. One foe, a ring nobody leaves, no waves and no gifts.
   Where you stand decides how hard your blows land: each weapon has a band of distance (drawn round the foe) where they land in full.
   The foe tries to keep you out of it, slips blows while it has the wind to (the pips over its head), and is open for a moment after its own attack.
   Gate lords use the same slip and the same opening, with one pip. */
const DL_R=360,DL_OPEN=1.3,DL_HP=60,DL_FAR=2.5;
/* how someone fights, from what they are: the quick slip more and strike in short pairs, the strong barely slip and hit wide and slow,
   the gifted keep their distance and put the danger where you stand. [name, pips, seconds to get one back, speed, seconds between attacks, line] */
const DL_STY={quick:['quick',4,2.6,.68,2.1,'Light on their feet. Hard to pin, easy to hurt once you do.'],heavy:['strong',2,4.2,.5,2.9,'Slow and wide. Stay out of the swing and step in after it.'],gift:['gifted',3,3.2,.56,2.5,'Keeps away and strikes where you are standing. Do not stand still.'],plain:['steady',3,3.2,.6,2.5,'']};
const dlStyle=c=>{if(!c||!c.stats)return'plain';const{str,agi,mag}=c.stats,t=Math.max(str,agi,mag);return t<1.12*((str+agi+mag)/3)?'plain':t===agi?'quick':t===str?'heavy':'gift'};
const dlBand=()=>{const w=SV.w,R=w.R*svReach();return w.kind==='arc'?[R*.45,R*.95]:w.kind==='line'?[R*.5,R*.98]:[150,250]};
const dlZone=e=>{const d=Math.hypot(SV.P.x-e.x,SV.P.y-e.y),[lo,hi]=dlBand();return d<lo?-1:d>hi?1:0};
const dlIsOpen=e=>SV.t>=(e.oa??1e9)&&SV.t<e.oa+DL_OPEN;
/* called for every blow that would land on a lord or a duellist: 0 means it was slipped, otherwise what to multiply the blow by */
function dlHit(e,o){const duel=!!SV.duel,z=duel?dlZone(e):0;let k=duel?(z===0?1.25:z<0?.6:.45):1;
 if(dlIsOpen(e))return k*(duel?1.5:1.25);
 if(e.dgM===undefined){e.dgM=duel?DL_STY[e.sty||'plain'][1]:1;e.dg=e.dgM;e.dgI=0}
 if(e.dgI>0)return 0;const cost=duel&&z===0?2:1;
 if(e.dg>=cost&&!(o&&o.sure)){e.dg-=cost;e.dgI=.28;const P=SV.P,dx=e.x-P.x,dy=e.y-P.y,d=Math.hypot(dx,dy)||1,s=Math.random()<.5?1:-1,st=duel?64:46;e.x=clamp(e.x-dy/d*s*st+dx/d*10,30,SV_W-30);e.y=clamp(e.y+dx/d*s*st+dy/d*10,30,SV_H-30);
  svFx({k:'num',x:e.x,y:e.y-e.r-6,t:.6,v:'slips',c:'#9fd8ff'});svSampleTick('dodge',880,.02,.04);return 0}
 return k}
/* how a duellist moves: it wants to stand just outside your band, and circles */
function dlMove(e,dx,dy,d,sp,dt){const[lo,hi]=dlBand(),melee=SV.w.kind==='arc'||SV.w.kind==='line',want=melee?hi+(e.sty==='gift'?34:8):e.sty==='gift'?Math.max(60,lo-10):Math.max(40,lo-24);if(!e.sd||Math.random()<dt*.35)e.sd=Math.random()<.5?1:-1;
 const r=d>want+12?1:d<want-12?-1:0,tx=-dy/d*e.sd,ty=dx/d*e.sd,k=r?0.45:1;e.x+=(dx/d*r+tx*k)*sp*dt;e.y+=(dy/d*r+ty*k)*sp*dt}
function dlAct(b){const P=SV.P,dm=P.mhp*.15*clamp(SV.q,.6,1.8),qs=clamp(Math.sqrt(SV.q),.85,1.3),k=b.step++%3,a=Math.atan2(P.y-b.y,P.x-b.x),sty=b.sty||'plain',T=(k,x,y,o)=>SV.TG.push(Object.assign({k,x,y},o)),ln=(q,L,w,t,d)=>T('line',b.x,b.y,{x2:b.x+Math.cos(q)*L,y2:b.y+Math.sin(q)*L,w,t:t/qs,T:t/qs,d,mover:b});
 if(sty==='quick'){if(k===0){ln(a,230,24,.5,dm);b.oa=SV.t+.5/qs}else if(k===1){ln(a-.3,210,22,.5,dm*.9);ln(a+.3,210,22,.7,dm*.9);b.oa=SV.t+.75/qs}else{for(let i=-1;i<=1;i++){const q=a+i*.16;SV.B.push({x:b.x,y:b.y,vx:Math.cos(q)*240,vy:Math.sin(q)*240,r:6,d:dm*.45,life:2.6})}b.oa=SV.t+.3}b.cd=(b.hp<b.mhp*.4?1.6:2.1);return}
 if(sty==='heavy'){if(k===0){T('circ',b.x,b.y,{r:150,t:1/qs,T:1/qs,d:dm*1.4});b.oa=SV.t+1/qs}else if(k===1){ln(a,270,48,.95,dm*1.5);b.oa=SV.t+.95/qs}else{T('circ',P.x,P.y,{r:92,t:1.05/qs,T:1.05/qs,d:dm*1.3});b.oa=SV.t+1.05/qs}b.cd=(b.hp<b.mhp*.4?2.3:2.9);return}
 if(sty==='gift'){if(k===0){T('circ',P.x,P.y,{r:78,t:.85/qs,T:.85/qs,d:dm*.8});b.oa=SV.t+.85/qs}else if(k===1){for(let i=-3;i<=3;i++){const q=a+i*.2;SV.B.push({x:b.x,y:b.y,vx:Math.cos(q)*170,vy:Math.sin(q)*170,r:7,d:dm*.35,life:3.4})}b.oa=SV.t+.35}else{for(let i=0;i<3;i++){const q=a+2.094*i+1;T('circ',P.x+Math.cos(q)*70,P.y+Math.sin(q)*70,{r:62,t:(.8+i*.18)/qs,T:(.8+i*.18)/qs,d:dm*.6})}b.oa=SV.t+1.16/qs}b.cd=(b.hp<b.mhp*.4?1.9:2.5);return}
 if(k===0){const L=300;SV.TG.push({k:'line',x:b.x,y:b.y,x2:b.x+Math.cos(a)*L,y2:b.y+Math.sin(a)*L,w:34,t:.8/qs,T:.8/qs,d:dm*1.2,mover:b});b.oa=SV.t+.8/qs}
 else if(k===1){SV.TG.push({k:'circ',x:b.x,y:b.y,r:124,t:.75/qs,T:.75/qs,d:dm});b.oa=SV.t+.75/qs}
 else{for(let i=-2;i<=2;i++){const q=a+i*.22;SV.B.push({x:b.x,y:b.y,vx:Math.cos(q)*190,vy:Math.sin(q)*190,r:7,d:dm*.5,life:3.2})}b.oa=SV.t+.35}
 b.cd=b.hp<b.mhp*.4?1.9:2.5}
function dlDown(b){SV.E=[];SV.B=[];SV.TG=[];SV.won=true;SV.phase='end';svHud(true);if(SV.bot)dlFinish('win')}
function dlFinish(how){const d=SV.duel;if(!d)return;const P=SV.P,win=how==='win',fled=how==='leave',T={lost:{},down:[],n:0,dead:0,fled:0},r={win,fled,t:SV.t,A:Object.assign({},T,{down:how==='dead'&&d.spec.A.heroes[0].id?[d.spec.A.heroes[0].id]:[]}),B:Object.assign({},T,{down:win&&d.spec.B.heroes[0].id?[d.spec.B.heroes[0].id]:[]}),me:Math.max(0,P.hp/P.mhp),meDown:how==='dead',kills:win?1:0,ult:false};
 SV.duel=null;svClose();sfx(win?'big':'bad');try{const L=typeof plLoad==='function'&&plLoad();if(L&&!SV.bot){(L.battles=L.battles||[]).push({d:new Date().toISOString().slice(0,10),end:fled?'fled':win?'won':'lost',t:Math.round(r.t),duel:1,siege:0,side:0,lost:0,of:0});plSave()}}catch{}
 try{d.spec.done&&d.spec.done(r)}catch(e){console.warn('duel result',e)}draw()}
/* a duel to the end needs a reason: your honour, someone's hand, or nothing left between you */
function dlReason(c){const m=me(),p=S.p;if(!c||!m||c.age<18)return null;const mine=rel(m,c).v,theirs=rel(c,m).v,first=c.name.split(' ')[0];
 const kin=(p.fam||[]).map(C).find(f=>f&&f.alive&&rel(f,c).v<=-50);if(theirs<=-35)return{k:'honour',label:'Duel for your honour',why:`${first} speaks of you with contempt, and people have heard it`,line:'for your honour'};
 if(kin)return{k:'honour',kin:kin.id,label:"Duel for your family's honour",why:`${first} has wronged ${kin.name.split(' ')[0]}`,line:`for what was done to ${kin.name.split(' ')[0]}`};
 const x=Object.keys(c.rel).map(C).find(x=>x&&x.alive&&x.id!==m.id&&c.rel[x.id].t==='lover'&&rel(m,x).v>=30&&(typeof romOK!=='function'||romOK(m,x)));if(x&&!((p.dlNo||{})[c.id]>year()))return{k:'hand',x:x.id,label:`Duel for ${x.name.split(' ')[0]}'s hand`,why:`You and ${first} both want ${x.name.split(' ')[0]}`,line:`over ${x.name.split(' ')[0]}`};
 if(mine<=-60)return{k:'hate',label:'Duel to the end',why:`There is nothing left between you and ${first} but this`,line:'because there was nothing else left between you'};return null}
const dlIs=spec=>spec&&!spec.watch&&spec.A&&spec.B&&spec.A.heroes.length===1&&spec.B.heroes.length===1&&!(spec.A.troops||[]).length&&!(spec.B.troops||[]).length&&!BT.no3dDuel;
function dlOpen(spec){const m=me(),a=spec.A.heroes[0],b=spec.B.heroes[0],q=clamp(Math.sqrt((b.mhp*b.atk)/Math.max(1,a.mhp*a.atk))*((spec.B.mul||1)/(spec.A.mul||1)),.4,3);if(UI.auto)stopAuto();MV.run=false;
 const run={kind:'duel',rank:0,red:false,room:1,rooms:1,loot:[],gold:0,name:spec.title||b.name,base:power(m)*q,len:1e9,cur:{t:'surv',mon:[b.name,'person']},done:false};
 SV.duel={spec,far:0,told:0};svOpen(run);const P=SV.P;SV.E.length=0;SV.G.length=0;SV.chests=[];SV.secrets=[];SV.pals=[];svPalGifts();SV.bossAt=1e9;SV.q=q;P.hp=P.mhp*clamp(a.hp/a.mhp||1,.2,1);
 const hp=P.atk*DL_HP*q;SV.bossT=0;SV.boss=svSpawn('boss',P.x+170,P.y,{hp,mhp:hp,n:b.name,cd:1.6,step:0,r:16,sp:P.sp*.6});SV.boss.duel=1;if(!spec.plain){const sty=dlStyle(b.id&&C(b.id));SV.boss.sty=sty;SV.boss.sp=P.sp*DL_STY[sty][3]}
 svSay(`${b.name}. ${DL_STY[SV.boss.sty||'plain'][5]||'Stand where the ring is bright and your blows land in full.'}`);svHud(true)}
{const b0=btOpen;btOpen=function(spec){if(dlIs(spec)){if(SV.on&&SV.duel)return;return dlOpen(spec)}return b0(spec)};
 const e0=svEnd;svEnd=function(how){if(SV.duel)return dlFinish(how);return e0(how)};
 const s0=svStep;svStep=function(dt){s0(dt);const b=SV.boss;if(b&&b.dgM!==undefined){b.dgI-=dt;b.dg=Math.min(b.dgM,b.dg+dt/(SV.duel?DL_STY[b.sty||'plain'][2]:6))}const d=SV.duel;if(!d||!SV.on)return;const P=SV.P,cx=SV_W/2,cy=SV_H/2;
  for(const o of[P,b])if(o){const dx=o.x-cx,dy=o.y-cy,dd=Math.hypot(dx,dy),R=DL_R-o.r;if(dd>R){o.x=cx+dx/dd*R;o.y=cy+dy/dd*R}}
  if(b&&SV.phase==='run'){/* the second thing a newcomer must know, once the first line has been read: holding the band alone lost twelve fights of twelve (cycle 103) */if(!d.tip2&&SV.t>6){d.tip2=1;const fl=S.p.flags||(S.p.flags={});fl.dlTip=(fl.dlTip|0)+1;/* a life's first three duels only */if(fl.dlTip<=3)svSay('Red on the ground is their blow coming. Step off it, then strike while they recover.')}if(dlZone(b)>0){d.far+=dt;if(d.far>DL_FAR){b.hp=Math.min(b.mhp,b.hp+b.mhp*.02*dt);if(!d.told){d.told=1;svSay('Kept at a distance, they get their breath back.')}}}else{d.far=0;d.told=0}}};
 const m0=svBotMove;svBotMove=function(){if(!SV.duel||!SV.boss)return m0();const P=SV.P,b=SV.boss,[lo,hi]=dlBand(),mid=(lo+hi)/2,dx=P.x-b.x,dy=P.y-b.y,d=Math.hypot(dx,dy)||1;let x=dx/d*(mid-d)/40,y=dy/d*(mid-d)/40;
  for(const g of SV.TG){if(g.k==='circ'){const ex=P.x-g.x,ey=P.y-g.y,e=Math.hypot(ex,ey)||1;if(e<g.r+30){x+=ex/e*6;y+=ey/e*6}}else if(g.d){const lx=g.x2-g.x,ly=g.y2-g.y,L=Math.hypot(lx,ly)||1,al=clamp(((P.x-g.x)*lx+(P.y-g.y)*ly)/L,0,L),px=g.x+lx/L*al,py=g.y+ly/L*al,e=Math.hypot(P.x-px,P.y-py)||1;if(e<g.w+36){x+=(P.x-px)/e*6;y+=(P.y-py)/e*6}}}
  for(const q of SV.B){const ex=P.x-q.x,ey=P.y-q.y,e=Math.hypot(ex,ey)||1;if(e<70){const px=-q.vy,py=q.vx,pd=Math.hypot(px,py)||1,s=(ex*px+ey*py)>0?1:-1;x+=px/pd*s*3;y+=py/pd*s*3}}
  const n=Math.hypot(x,y);return n>1?[x/n,y/n]:[x,y]};
 const h0=svHud;svHud=function(full){h0(full);const d=SV.duel;if(!d||!SV.el||SV.bot)return;const b=SV.boss,o=SV.el.querySelector('#svobj'),z=b?dlZone(b):0;{const t=SV.el.querySelector('#svt');if(t)t.textContent=''}if(o)o.textContent='Single combat'+(b?' · '+(z===0?'In reach':z<0?'Too close':'Too far'):'');
  /* D-40 (owner, 31 Dec 2026): the way out and the two strengths are on the ring itself, not behind Pause */
  {const top=SV.el.querySelector('#svtop'),pw=S.p&&S.p.battle&&S.p.battle.pw;if(o&&pw&&me())o.textContent+=' · You '+Math.round(power(me()))+' · '+d.spec.B.heroes[0].name.split(' ')[0]+' '+Math.round(pw);if(top&&d.spec.flee&&!top.querySelector('#dlyield')){const pz=top.querySelector('button[data-x=pause]');if(pz)pz.insertAdjacentHTML('beforebegin','<button data-a="surv" data-x="leave" id="dlyield">Yield</button>')}}
  if(full||SV.phase!=='run'){const pn=SV.el.querySelector('#svpanel');let h='';const nm=esc(d.spec.B.heroes[0].name);
   if(SV.phase==='pause')h=`<h2>Paused</h2><p>Single combat with ${nm}.</p><div class="opts"><button data-a="surv" data-x="resume"><strong>Go on</strong></button>${d.spec.flee?`<button data-a="surv" data-x="leave"><strong>Yield</strong><small>You walk away from it</small></button>`:''}</div>`;
   else if(SV.phase==='end')h=SV.dead?`<h2 style="color:var(--hot)">You fall</h2><p>${nm} is still standing.</p><div class="opts"><button data-a="surv" data-x="end"><strong>It is over</strong></button></div>`:`<h2>${nm} is down</h2><p>You are the one still standing.</p><div class="opts"><button data-a="surv" data-x="end"><strong>Lower your weapon</strong></button></div>`;
   /* cycle 256, DT19-05: the gate's own card was redrawn under this one at every later update, so a won spar read 'The gate is yours' */if(h&&(pn.dataset.dl!==SV.phase||!pn.querySelector('.in[data-dl]'))){pn.hidden=false;pn.innerHTML=`<div class="in" data-dl="1">${h}</div>`;pn.dataset.dl=SV.phase}else if(!h)pn.dataset.dl=''}};
 const a0=svAct;svAct=function(x){if(SV.duel&&x==='leave'&&!SV.duel.spec.flee)return;if(SV.duel&&x==='leave'&&SV.phase==='run')SV.phase='pause';return a0(x)};
 /* the ring, the band, and the pips */
 const d0=svDraw;svDraw=function(){d0();const b=SV.boss;if(!b||!SV.el||(!SV.duel&&b.dgM===undefined))return;const g=SV.el.querySelector('canvas').getContext('2d'),P=SV.P,z=SV.z*SV.dpr,cx=P.x-SV.W/SV.z/2,cy=P.y-SV.H/SV.z/2;g.save();g.setTransform(z,0,0,z,-cx*z,-cy*z);
  if(SV.duel){g.strokeStyle='#a8895c';g.lineWidth=6;g.beginPath();g.arc(SV_W/2,SV_H/2,DL_R,0,7);g.stroke();const[lo,hi]=dlBand(),zn=dlZone(b);g.globalAlpha=zn===0?.34:.14;g.strokeStyle=zn===0?'#f2c94c':'#f1e6cc';g.lineWidth=hi-lo;g.beginPath();g.arc(b.x,b.y,(lo+hi)/2,0,7);g.stroke();g.globalAlpha=1}
  if(dlIsOpen(b)){g.strokeStyle='#ffe27a';g.lineWidth=3;g.beginPath();g.arc(b.x,b.y,b.r+7,0,7);g.stroke()}
  if(b.dgM!==undefined)for(let i=0;i<b.dgM;i++){g.fillStyle=i<Math.floor(b.dg)?'#9fd8ff':'#0008';g.beginPath();g.arc(b.x+(i-(b.dgM-1)/2)*11,b.y-b.r-16,4,0,7);g.fill()}
  g.restore()}}
/* what a duel settles. The reason it was fought for is kept on the fight (set in soc('duel')) and paid out when it ends:
   honour: the contempt stops, or is repeated louder. A hand: the rival steps aside, or you are told not to ask again for a year,
   and the one it was over has their own opinion of being fought for. Hatred: it is spent, or it is not */
function dlSettle(b,how){const m=me(),p=S.p,w=C(b.id);if(!b||!b.why||!w||!m)return'';const first=w.name.split(' ')[0],R=(a,c)=>a.rel[c.id]||(a.rel[c.id]={v:0,t:''}),won=how!=='lost',dead=!w.alive;let t='';
 if(b.why==='honour'){const kin=b.kin&&C(b.kin);if(won){m.fame+=4;if(!dead)R(w,m).v=Math.max(R(w,m).v,-20);if(kin&&kin.alive)bond(kin,m,12);t=dead?`Nobody will repeat what ${first} said.`:`${first} takes it back in front of everyone who heard it.${kin&&kin.alive?` ${kin.name.split(' ')[0]} will not forget that you stood up.`:''}`}
  else{m.fame=Math.max(0,m.fame-4);t=`What ${first} said about you is repeated louder now, with the fight added to it.`}}
 else if(b.why==='hand'){const x=C(b.x);if(x&&x.alive){const xf=x.name.split(' ')[0],liked=rel(x,m).v>=20;
   if(won){if(w.alive){R(w,x).t='';R(x,w).t='';bond(w,x,-15)}bond(x,m,liked?15:-10);m.fame+=3;if(dead){const sn=n=>n.split(' ').slice(-1)[0];for(const f of alive().filter(f=>f!==x&&f!==m&&f!==w&&sn(f.name)===sn(w.name)))bond(f,m,-12)}
    t=`${dead?first+' is dead, and':first+' steps aside, and'} ${xf} ${liked?'looks at you differently now.':'tells you, coldly, that nobody asked to be fought over.'}${dead?` ${first}'s people will remember how it ended.`:''}`}
   else{bond(x,m,liked?-6:-12);p.dlNo=p.dlNo||{};p.dlNo[w.id]=year()+1;t=`${xf} goes home on ${first}'s arm. You will not be heard on this again for a year.`}}}
 else if(b.why==='hate'){if(won&&!dead){R(m,w).v=Math.max(R(m,w).v,-30);R(w,m).v=Math.max(R(w,m).v,-30);m.fame+=2;t=`It is spent. You and ${first} will never be friends, but there is nothing left to fight about.`}else if(won){t=`It ended the only way it could.`}else{t=`${first} is not finished with you, and now knows how it goes.`}}
 if(t){note(t,won?'up':'bad');if(p.result&&typeof p.result.text==='string')p.result.text+=' '+t}return t}
{const e0=endB;endB=function(a){const b=S.p&&S.p.battle,r=e0(a);if(b&&b.why)dlSettle(b,'won');return r};const l0=lose;lose=function(){const b=S.p&&S.p.battle,r=l0();if(b&&b.why&&S.p&&me()&&me().alive)dlSettle(b,'lost');return r}}
/* cycle 253, DT18-15: upright, the status line of a ring can wrap to three lines and ran into the hint below it. The hint now sits under the status line, wherever that ends */
{const h1=svHud;svHud=function(full){h1(full);if(!SV.el||SV.bot)return;const o=SV.el.querySelector('#svobj'),ms=SV.el.querySelector('#svmsg');if(!o||!ms)return;const k=o.textContent+'|'+innerWidth;if(k===SV.msgK)return;SV.msgK=k;const b=o.getBoundingClientRect().bottom;ms.style.top=b>52?Math.round(b+6)+'px':''}}
