'use strict';
/* ---------- field battles: deploy, give orders, then watch and command ---------- */
const BT={on:false},FW=440,FH=640;
const ROLE={tank:[1.5,.85,11,44,1],striker:[1,1.15,11,62,.75],archer:[.8,1,170,38,1.05],caster:[.7,.85,150,34,1.5],healer:[.8,.6,140,36,1.3]},ROLEN={tank:'Vanguard',striker:'Striker',archer:'Archer',caster:'Caster',healer:'Healer'};
const roleOf=c=>['mage','scholar'].includes(c.cls)?'caster':c.cls==='priest'?'healer':['hunter','bard','merchant'].includes(c.cls)?'archer':['rogue','monk'].includes(c.cls)?'striker':'tank';
const ORD={hold:'Hold',advance:'Advance',charge:'Charge',flankL:'Flank left',flankR:'Flank right',skirmish:'Skirmish',fallback:'Fall back'},FORM={line:'Line',wall:'Shield wall',loose:'Loose',wedge:'Wedge'};
/* the owner, 30 Dec 2026: heroes "should be slightly scaled down, so the battles have weight to them". On the field, power above 120 counts for seven tenths;
   a new leader is untouched, a lord of 600 has about three quarters of the health and blow he had. Gates and duels do not use this: it is applied by heroField() below, not in heroUnit */
/* D-28, the owner, 30 Dec 2026: "the hero scale down stays but the nerfs diminish with stats, meaning the more powerful the hero, the less their nerfed (this way late game if the player wants and built their character this way, they can be a 1 man army."
   So the share that counts above 120 rises from seven tenths at power 250 (the second rank) to all of it at 5500 (the last): about .84 of full at 250, .83 at 700, .91 at 2000, 1 at 5500 */
const heroRate=P=>.7+.3*clamp(Math.log(Math.max(1,P)/250)/Math.log(5500/250),0,1),heroP=P=>P>120?120+(P-120)*heroRate(P):P;
/* D-28, second half (cycle 114). Two older rules kept every hero mortal in a crowd whatever their power: a hero's blow could take at most 55% of a soldier's health, and a soldier's blow always took a share of the hero's. Measured: a lone hero of 5,700 power fell to 28 raiders in 15 s. Both rules now fade on the same curve as the nerf: full below the second rank, gone at the last. */
/* the far side gets half the lift: the owner asked for the player's one-man army, and a lone enemy lord of the last rank was measured killing forty of the player's soldiers */
const heroEase=u=>u&&u.pw>0&&!u.boss?clamp((heroRate(u.pw)-.7)/.3,0,1)*(u.team===1&&!u.one?.5:1):0;
/* heroUnit gives full strength, because gates and duels build on it too; heroField() applies the field scale-down once, when a unit joins a battle or is rated for one */
function heroField(u){if(u&&u.hero&&!u.boss&&u.pw>0&&!u.fs){const k=heroP(u.pw)/u.pw;u.mhp=Math.max(1,Math.round(u.mhp*k));if(u.hp!=null)u.hp=Math.min(u.mhp,u.hp*k);u.atk*=k;u.str=heroP(u.pw)*1.2;u.fs=1}return u}
function heroUnit(c,team){const P=power(c),isMe=c.id===S.me,role=isMe?(['arcanist','saint'].includes(S.p.cls)?'caster':S.p.cls==='shadow'?'striker':S.p.cls?'tank':'striker'):roleOf(c),R=ROLE[role];
 return{id:c.id,name:c.name.split(' ')[0],team,role,hero:1,grp:'hero',type:role==='archer'?'arc':role==='caster'||role==='healer'?'mag':'inf',tier:9,mhp:Math.round((70+P*1.1)*R[0]),atk:Math.max(2,P*.1*R[1]),def:role==='tank'?.3:.12,range:R[2],spd:R[3],iv:R[4],svg:face(c),skill:c.sss?c.sss.name:c.skill[0],r:8,me:isMe,str:P*3,pw:P}}
function bossUnit(name,pw,team,art){return{name,team,role:'tank',hero:1,boss:1,grp:'hero',type:'mon',tier:9,mhp:Math.round(140+pw*2.4),atk:Math.max(2,pw*.14),def:.15,range:20,spd:32,iv:1.2,svg:monArt(art||'beast',name),r:17,skill:'Wrath',str:pw*8}}
function soldier(tid,team,mul){const t=TR[tid],P=TP[t.r]*(mul||1),ty=t.t,B={inf:[1.15,1,.22,33,9,1.4],spr:[1.05,.95,.16,32,13,1.5],arc:[.7,.8,0,34,165,2.3],cav:[1.5,1.25,.15,78,11,1.5],mag:[.6,1.15,0,30,140,3.4],mon:[1.3,1.15,.1,46,10,1.3]}[ty];
 return{tid,team,type:ty,grp:GRPOF[ty],tier:t.r,name:t.n,mhp:Math.round((44+P*.7)*B[0]),atk:(2+P*.035)*B[1],def:B[2],spd:B[3]*(t.c==='hollow'?1.15:1),range:B[4],iv:B[5],r:ty==='cav'?5.6:ty==='mon'?5:4.4,str:P*({cav:1.35,mag:1.15,arc:.95}[ty]||1),fear:t.c==='gate'||tid==='sh'?0:[0,38,32,26,20,14][t.r]+(t.c==='bandit'?6:0)}}
/* ---------- terrain ---------- */
function btTerrain(kind,rs){const r=mulberry(rs),T={kind,trees:[],hill:null,rocks:[]},mid=()=>[60+r()*(FW-120),200+r()*(FH-400)];
 const patch=(n,sz)=>{for(let i=0;i<n;i++){const[x,y]=mid();T.trees.push({x:r()<.5?x*.5:FW-x*.5,y,r:sz*(.7+r()*.6)})}};
 if(kind==='forest')patch(4,58);else if(kind==='hill'){T.hill={x:FW*(.3+r()*.4),y:FH*(.42+r()*.16),rx:150,ry:120,h:2.6};patch(1,36)}else if(kind==='ruin'){patch(2,34);for(let i=0;i<7;i++){const[x,y]=mid();T.rocks.push({x,y,r:6+r()*8})}}else if(kind==='plain'){if(r()<.6)patch(1,44);if(r()<.4)T.hill={x:FW*(.2+r()*.6),y:FH/2,rx:130,ry:100,h:1.6}}
 return T}
const btH=(x,y)=>{const h=BT.terr.hill;if(!h)return 0;const k=1-((x-h.x)/h.rx)**2-((y-h.y)/h.ry)**2;return k>0?h.h*k**1.4:0},btWood=(x,y)=>BT.terr.trees.some(t=>(t.x-x)**2+(t.y-y)**2<t.r*t.r);
/* ---------- opening a battle ---------- */
const btRgb=c=>/^#[0-9a-f]{6}$/i.test(c||'')?[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)):null;
/* cycle 79: two sides in near colours (your teal against the Ashen Circle's blue) could not be told apart in the press. For the battle only, the other side is pushed toward red. */
function btApart(spec){const a=btRgb(spec.A&&spec.A.color||'#3fb8ae'),b=btRgb(spec.B&&spec.B.color);if(!a||!b||Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2])>=120)return;const w=[217,80,62];spec.B.color='#'+b.map((v,i)=>Math.round(v*.3+w[i]*.7).toString(16).padStart(2,'0')).join('')}
function btOpen(spec){btApart(spec);if(UI.auto)stopAuto();MV.run=false;let el=$('battle');if(!el){el=document.createElement('div');el.id='battle';document.body.appendChild(el)}
 const duel=!spec.A.troops?.length&&!spec.B.troops?.length&&spec.A.heroes.length+spec.B.heroes.length<=2;
 Object.assign(BT,{on:true,mop:0,met:0,picked:0,rode:0,contact:0,lastHit:0,nag:0,holdT:0,spec,U:[],G:[{},{}],rsv:[[],[]],fx:[],pr:[],t:0,phase:spec.plan===false||duel||spec.watch?'run':'plan',speed:1,pause:false,sel:'all',over:null,res:null,wall:null,lost:[0,0],init:[0,0],mor:[70,70],temper:'',offered:0,aiT:0,ai:[null,null],auto:!!spec.watch,duel,msg:'',msgT:0,ult:spec.ult||'',skcd:{},terr:btTerrain(spec.terrain||'plain',ri(1,1e9)),tap:null,last:performance.now(),shake:0,stance:1,lastHit:0,nag:0,routed:null,rallied:0,err:0,hudT:0,slowT:0,stop:0,mute:0,sn:{}});
 if(spec.siege&&spec.siege.lvl>0){const def=spec.siege.def,y=def?232:FH-232;BT.wall={y,def,lvl:spec.siege.lvl,gate:{x:FW/2,w:46,hp:1,mhp:1,open:false},lad:[{x:FW*.2,w:13,up:false},{x:FW*.8,w:13,up:false}],ladT:spec.siege.ladT??9+spec.siege.lvl*4};BT.terr.trees=[];BT.terr.hill=null}
 for(const team of[0,1]){const sd=team?spec.B:spec.A,mul=sd.mul||1,L=[];for(const[id,n]of sd.troops||[])for(let i=0;i<n;i++)L.push(id);const sh=shuffle(L);
  for(const u of sd.heroes||[]){u.team=team;btAdd(u)}
  sh.forEach((id,i)=>{const u=soldier(id,team,id==='sh'?(sd.shadeMul||1):mul);if(i<FIELD)btAdd(u);else{BT.rsv[team].push(u);BT.init[team]+=u.str}})}
 /* every kind of troop is split into squads of SQ, best troops first. The first squad of a kind keeps the kind's own key (inf, rng, cav) */
 for(const team of[0,1]){const mk=(id,k,units,i,of)=>{for(const u of units)u.sq=id;BT.G[team][id]={id,k,team,order:'hold',form:k==='cav'?'wedge':k==='rng'?'loose':'line',ax:0,ay:0,fx:0,fy:team?1:-1,units,wp:null,fire:true,i,of,res:false}};
  /* a small company is split finer, so that twenty soldiers still give you squads to place and one to hold back */
  const all=BT.U.filter(u=>u.team===team&&!u.hero&&!u.boss).length,sq=all<8?SQ:all<16?4:all<30?5:all<60?8:SQ;
  for(const k of['inf','rng','cav']){const L=BT.U.filter(u=>u.team===team&&u.grp===k).sort((a,b)=>b.tier-a.tier||(a.tid<b.tid?-1:1)),n=Math.max(1,Math.round(L.length/sq)),per=Math.ceil(L.length/n);/* even squads: nine soldiers are three threes, not four, four and one */for(let i=0;i<n;i++)mk(i?k+(i+1):k,k,L.slice(i*per,(i+1)*per),i,n)}
  mk('hero','hero',BT.U.filter(u=>u.team===team&&u.grp==='hero'),0,1)}
 BT.temper=btTemper();/* with everyone on the field at once a big battle would be over in a minute; blows are scaled so it lasts long enough to be commanded */
 BT.pace=BT.duel||BT.wall?1:clamp(110/Math.max(1,BT.U.length),.55,1)*BT_LONG;
 if(BT.wall){const g=BT.wall.gate,att=BT.U.filter(u=>u.team!==BT.wall.def&&u.range<40);g.mhp=g.hp=Math.max(60,att.reduce((s,u)=>s+u.atk,0)/Math.max(1,att.length)*(60+BT.wall.lvl*45))}
 btDeploy(0);btDeploy(1);{const P=PRESET[BT.wall&&BT.wall.def===0?'wall':'line'][2];for(const g of Object.values(BT.G[0])){const q=P[g.k];if(!q)continue;g.order=g.k==='cav'&&BT.wall?'hold':q[0];if(q[1])g.form=q[1];if(BT.wall&&BT.wall.def!==0&&(g.k==='inf'||g.k==='hero'))g.order='charge';grpSlots(g)}}BT.ai[1]=btPickAi(1);btApplyAi(1,true);for(const u of BT.U)btSnap(u);
 el.innerHTML=`<div class="bthead"><div class="btside a"><b>${esc(spec.A.name||'You')}</b><div class="bar"><i id="btb0"></i></div><small id="btn0"></small></div><div class="bttitle"><strong>${esc(spec.title)}</strong><small id="btsub"></small></div><div class="btside b"><b>${esc(spec.B.name||'Enemy')}</b><div class="bar r"><i id="btb1"></i></div><small id="btn1"></small></div></div>
 <div class="btwrap" id="btwrap"><canvas id="btcv" aria-label="Battlefield"></canvas><canvas id="btov"></canvas><div id="btmsg" role="status"></div><button id="btrecam" data-bt="recam" hidden aria-label="Let the view follow the fight again">◎ Follow</button><div id="btend" hidden></div></div><div class="btctl" id="btctl"></div>`;el.hidden=false;
 btCanvas();btInput();btCtl();btHud();if(BT.phase==='run')btBegin(true);cancelAnimationFrame(BT.raf);BT.raf=requestAnimationFrame(btFrame)}
/* nothing that is not a real number may enter a battle (see cycle 48): a unit with a broken figure is mended to something sane and the fault is written to the console */
function btSane(u){const d={mhp:60,atk:3,str:1,def:0,iv:1.4,spd:40,range:11};for(const k in d)if(!Number.isFinite(u[k])){console.warn('battle: '+(u.name||u.tid||'unit')+' had '+k+'='+u[k]);u[k]=d[k]}if(u.mhp<=0)u.mhp=d.mhp;if(!(u.hp>=0)||!Number.isFinite(u.hp))u.hp=u.mhp;u.def=Math.min(.9,Math.max(0,u.def));return u}
function btAdd(u){heroField(u);btSane(u);Object.assign(u,{hp:u.hp,x:0,y:0,a:u.team?Math.PI/2:-Math.PI/2,cd:Math.random()*.8,tk:Math.random()*.3,mana:0,sh:0,stun:0,flash:0,swing:0,cg:0,mv:0,st:0,tgt:null,walk:Math.random()*6,sl:null,idx:BT.U.length});BT.U.push(u);BT.init[u.team]+=u.str;
 if(u.svg&&!u.img){u.img=new Image();u.img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(u.svg.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="120" height="140" '))}return u}
function btCanvas(){const w=$('btwrap'),cv=$('btcv'),ov=$('btov'),dpr=Math.min(2,window.devicePixelRatio||1),W=Math.max(200,w.clientWidth),H=Math.max(200,w.clientHeight);BT.vw=W;BT.vh=H;BT.dpr=dpr;ov.width=W*dpr;ov.height=H*dpr;BT.octx=ov.getContext('2d');BT.octx.setTransform(dpr,0,0,dpr,0,0);
 if(BT.three)bt3Size(W,H,dpr);else{let ok=false;if(window.THREE&&!BT.no3d){try{bt3Init(cv,W,H,dpr);ok=true}catch(e){console.warn('3D field unavailable',e);BT.three=null;BT.no3d=true;const n=cv.cloneNode();cv.replaceWith(n)}}if(!ok){const c=$('btcv');c.width=W*dpr;c.height=H*dpr;BT.ctx=c.getContext('2d');BT.ctx.setTransform(dpr,0,0,dpr,0,0)}}}
/* ---------- formations ---------- */
function formSlots(n,form,sp){const out=[];if(form==='wedge'){let row=0,k=0;while(k<n){const cnt=row+1;for(let i=0;i<cnt&&k<n;i++,k++)out.push([(i-(cnt-1)/2)*sp*1.15,row*sp]);row++}return out}
 const s=form==='wall'?sp*.84:form==='loose'?sp*1.9:sp*1.15,per=form==='wall'?Math.max(4,Math.ceil(n/3)):form==='loose'?Math.max(5,Math.ceil(n/2)):Math.max(6,Math.min(20,Math.ceil(n/2)));
 for(let k=0;k<n;k++){const row=Math.floor(k/per),cnt=Math.min(per,n-row*per);out.push([((k%per)-(cnt-1)/2)*s,row*s*(form==='loose'?.85:1)])}return out}
function grpSlots(g){const L=g.units.filter(u=>u.st===0).sort((a,b)=>b.tier-a.tier||a.idx-b.idx),sp=g.k==='cav'?13.5:g.k==='hero'?22:10.5,S2=formSlots(L.length,g.k==='hero'?'line':g.form,sp),px=-g.fy,py=g.fx;
 L.forEach((u,i)=>{const[sx,sy]=S2[i];u.sl=[clamp(g.ax+px*sx-g.fx*sy,8,FW-8),clamp(g.ay+py*sx-g.fy*sy,8,FH-8)]});g.n=L.length;g.spd=L.length?Math.min(...L.map(u=>u.spd)):30;g.rg=L.length?Math.min(...L.map(u=>u.range)):0}
function btDeploy(team){const G=BT.G[team],W=BT.wall,my=y=>team?FH-y:y,inside=W&&W.def===team,out=W&&W.def!==team;
 const P=inside?{inf:[FW/2,W.y+(team?-1:1)*42],rng:[FW/2,W.y+(team?-1:1)*15],cav:[FW*.5,W.y+(team?-1:1)*110],hero:[FW/2,W.y+(team?-1:1)*72]}
  :{inf:[FW/2,my(FH-(out?150:205))],hero:[FW/2,my(FH-(out?112:160))],rng:[FW/2,my(FH-(out?92:120))],cav:[team?FW*.2:FW*.8,my(FH-(out?70:185))]};
 if(BT.duel){P.hero=[FW/2,my(FH/2+70)]}
 const back=team?-1:1;for(const id in G){const g=G[id],k=g.k,i=g.i||0,of=g.of||1;let x=P[k][0],y=P[k][1];
  if(k==='inf'||k==='rng'){const cols=k==='inf'?5:4,sp=k==='inf'?80:104,n=Math.min(of,cols),row=Math.floor(i/cols),inRow=Math.min(cols,of-row*cols);x+=(team?-1:1)*((i%cols)-(inRow-1)/2)*sp;/* the far side is this side turned round, not reflected: otherwise one side's horse meets spears and the other's does not */y+=back*row*30*(k==='rng'?-1:1)*(inside?0:1)}
  else if(k==='cav'){if(i%2)x=FW-x;y+=back*Math.floor(i/2)*30}
  if(g.res)y=btResY(team);g.ax=clamp(x,30,FW-30);g.ay=clamp(y,14,FH-14);g.fx=0;g.fy=team?1:-1;if(inside&&k==='inf')g.form='wall';grpSlots(g)}}
function btSnap(u){if(u.sl){u.x=u.sl[0];u.y=u.sl[1]}}
const btZone=()=>{const W=BT.wall;return W&&W.def===0?[W.y+8,FH-20]:[FH-(W?190:270),FH-20]};
/* ---------- the two commanders ---------- */
/* how the other side's captain thinks. Shown to the player before the fight, so the plan is an answer to something */
const TEMPER={aggressive:['bold','They will come at you early and hard. A line that holds will break them.'],cautious:['careful','They will wait for you, and they keep men back. Waiting with them gains nothing. Go forward in line, and keep your horse for the moment the lines meet.'],kite:['slippery','Their bows will come into range and shoot while the rest give ground. Do not chase them. Hold your foot in a wall and send your own bows forward to answer theirs.'],reckless:['wild','No plan at all. Everything runs at you at once.']};
function btTemper(){const sp=BT.spec,B=sp.B;if(B.temper&&TEMPER[B.temper])return B.temper;if(BT.wall||BT.duel)return'';if(B.wild)return'reckless';const h=(B.heroes||[]).find(u=>u.id&&C(u.id)),c=h&&C(h.id);
 if(c&&typeof tend==='function'&&c.cid){const b=tend(c,'bold');if(b>=7)return'aggressive';if(b<=3)return'cautious'}const L=BT.U.filter(u=>u.team===1&&!u.hero),r=L.filter(u=>u.grp==='rng').length/Math.max(1,L.length);
 if(r>=.4)return'kite';const k=c?(c.id.charCodeAt(c.id.length-1)+c.age)%3:Math.floor(rnd()*3);return['aggressive','cautious','kite'][r<.12&&k===2?0:k]}
function btPickAi(team){const W=BT.wall,sp=BT.spec,mine=BT.U.filter(u=>u.team===team),foe=BT.U.filter(u=>u.team!==team),rs=L=>L.filter(u=>u.grp==='rng').length,side=rnd()<.5?'flankL':'flankR';
 if(W)return{mode:W.def===team?'siegeDef':'siegeAtk',side};if(BT.duel)return{mode:'rush',side};const sd=team?sp.B:sp.A;if(sd.wild)return{mode:'rush',side};
 if(team===1){const t=BT.temper;if(t==='aggressive')return{mode:'attack',side,delay:.4+rnd(),press:1};if(t==='cautious')return{mode:'defend',side,patience:42+rnd()*16,keep:1};if(t==='kite')return{mode:'kite',side,patience:40+rnd()*15,keep:1,gave:0}}
 /* your own captains, when you let them lead, answer the kind of captain they face */
 if(team===0){const t=BT.temper;if(t==='aggressive'||t==='reckless')return{mode:'defend',side,patience:60};if(t==='kite')return{mode:'defend',side,patience:90,bows:1};if(t==='cautious')return{mode:'attack',side,delay:.5,wait:1}}
 const str=L=>L.reduce((s,u)=>s+u.str,0);if(rs(mine)>rs(foe)*1.3+2||str(mine)<str(foe)*.7)return{mode:'defend',side,patience:26+rnd()*14};return{mode:'attack',side,delay:1+rnd()*2}}
function btApplyAi(team,first){const G=BT.G[team],A=BT.ai[team],W=BT.wall;if(!A)return;const E=BT.U.filter(u=>u.team!==team&&u.st===0);if(!E.length)return;
 const sq=k=>Object.values(G).filter(g=>g.k===k&&!g.res),N=k=>sq(k).reduce((n,g)=>n+g.n,0),O=k=>{const g=sq(k).find(g=>g.n)||sq(k)[0];return g?g.order:''},DN=k=>sq(k).some(g=>g.done),
  near=k=>{let b=1e9;for(const g of sq(k))if(g.n)for(const e of E){const d=Math.hypot(e.x-g.ax,e.y-g.ay);if(d<b)b=d}return b},set=(k,o,f)=>{for(const g of sq(k)){if(!g.n&&!first)continue;if(g.order!==o){g.order=o;g.wp=null}if(f)g.form=f}};
 /* a careful or slippery captain keeps the last squad of foot back, and sends it in when the line is failing or the waiting is over */
 if(A.keep&&team===1){const I=Object.values(G).filter(g=>g.k==='inf');if(first){if(I.length>=3){const g=I[I.length-1];g.res=true;g.order='hold';g.ay=btResY(team);grpSlots(g);A.inf0=I.reduce((n,g)=>n+g.n,0)-g.n}else A.keep=0}
  else if(I.some(g=>g.res)&&(N('inf')<A.inf0*.5||BT.t>(A.patience||40)+10)){const L=I.filter(g=>g.res);for(const g of L){g.res=false;g.order='charge';g.wp=null}btFresh(team,L);A.keep=0;btSay('Their reserve comes forward.')}}
 if(A.mode==='rush'){for(const k of['inf','rng','cav','hero'])set(k,k==='rng'?'skirmish':'charge')}
 else if(A.mode==='attack'){if(first){set('inf','hold','line');set('rng','hold','loose');set('cav','hold','wedge');set('hero','hold');return}
  if(BT.t>A.delay){if(O('inf')==='hold')set('inf','advance');if(O('rng')==='hold'&&!DN('rng'))set('rng','advance');if(O('hero')==='hold')set('hero',N('inf')?'advance':'charge')}
  if(A.wait){if(BT.contact&&BT.t>BT.contact+1.5&&O('cav')==='hold')set('cav','charge')}else if(BT.t>A.delay+2&&O('cav')==='hold')set('cav',A.press?'charge':A.side);if(A.press&&near('inf')<130){set('inf','charge');set('hero','charge')}if(O('inf')==='charge'&&O('hero')!=='charge')set('hero','charge');if(!N('inf')&&O('rng')!=='skirmish'&&near('rng')<70)set('rng','skirmish')}
 else if(A.mode==='defend'){if(first){set('inf','hold','wall');set('rng','hold','loose');set('cav','hold','wedge');set('hero','hold');return}
  if(A.bows&&BT.t>1&&O('rng')==='hold'&&!DN('rng'))set('rng','advance');const d=N('inf')?near('inf'):near('hero');if(d<46){set('inf','charge');set('hero','charge')}if(d<150&&O('cav')==='hold')set('cav','charge');if(near('rng')<50)set('rng','skirmish');if(BT.t>A.patience&&d>170){A.mode='attack';A.delay=BT.t}}
 else if(A.mode==='kite'){if(first){set('inf','hold','line');set('rng','hold','loose');set('cav','hold','wedge');set('hero','hold');return}
  /* bows walk into range and stay there, step back from anything that comes for them, and the foot gives ground once so the chase is long. Horse goes round for the other side's bows. A line that only stands is shot to pieces */
  const d=N('inf')?near('inf'):near('hero'),db=near('rng');if(N('rng')){if(db<64){if(O('rng')!=='skirmish')set('rng','skirmish')}else if(O('rng')==='skirmish'&&db>110){for(const g of sq('rng'))g.done=false;set('rng','advance')}else if(O('rng')==='hold'&&!DN('rng')&&BT.t>1)set('rng','advance');
   if(DN('rng')&&db<1e8&&db>172){for(const g of sq('rng'))g.done=false;set('rng','advance')}}
  if(d<95&&A.gave<1&&N('rng')&&O('inf')==='hold'){A.gave++;set('inf','fallback');set('hero','fallback')}else if(d<40){set('inf','charge');set('hero','charge')}
  if(BT.t>5&&O('cav')==='hold')set('cav',A.side);const st=tm=>BT.U.filter(u=>u.team===tm&&u.st===0).reduce((n,u)=>n+u.str*u.hp/u.mhp,0);
  if(!N('rng')||BT.t>170||st(team)>st(1-team)*1.35){A.mode='attack';A.delay=BT.t;A.press=1}}
 else if(A.mode==='siegeDef'){if(first){set('inf','hold','wall');set('rng','hold','line');set('cav','hold');set('hero','hold');return}const open=W.gate.open||W.lad[0].up;if(open&&near('inf')<50){set('inf','charge');set('hero','charge');set('cav','charge')}}
 else if(A.mode==='siegeAtk'){if(first){set('inf','hold','line');set('rng','hold','loose');set('cav','hold');set('hero','hold');return}if(BT.t>1.5){set('inf','charge');if(!DN('rng'))set('rng','advance')}if(W.gate.open||BT.t>30){set('cav','charge');set('hero','charge')}}}
const PRESET={wall:['Shield wall','Infantry lock shields and hold. Archers shoot from behind them. Horse waits on the wing.',{inf:['hold','wall'],rng:['hold','loose'],cav:['hold','wedge'],hero:['hold']}],
 line:['Advance in line','The foot goes forward together and the archers move into range. The horse waits, and goes in when the lines have met.',{inf:['advance','line'],rng:['advance','loose'],cav:['hold','wedge'],hero:['advance']}],
 charge:['All-out charge','Everyone runs at the nearest enemy. Fast, loud and costly.',{inf:['charge','line'],rng:['skirmish','loose'],cav:['charge','wedge'],hero:['charge']}]};
/* ---------- controls ---------- */
const sqName=g=>g.k==='hero'?GRPN.hero:({inf:'Foot',rng:'Bows',cav:'Horse'})[g.k]+(g.of>1?' '+(g.i+1):'');
/* BT.sel is 'all', a squad id, or 'k:inf' and the like for every squad of one kind */
const selKind=()=>typeof BT.sel==='string'&&BT.sel.startsWith('k:')?BT.sel.slice(2):'';
function btSel(){const K=selKind();return BT.sel==='all'||K?Object.values(BT.G[0]).filter(g=>g.n&&!g.res&&(!K||g.k===K)):[BT.G[0][BT.sel]].filter(g=>g&&g.n)}
/* the reserve: squads kept back at the start, which take no order given to everyone until they are committed */
/* a reserve stands a short walk behind its side's foot, not at the far edge: close enough to arrive while it still matters */
function btResY(team){const L=Object.values(BT.G[team]).filter(g=>g.k==='inf'&&!g.res&&g.n),y=L.length?L.reduce((s,g)=>s+g.ay,0)/L.length:(team?120:FH-120);return clamp(y+(team?-95:95),30,FH-30)}
function btReserve(g,on){if(!g||g.k==='hero')return;g.res=on;g.order='hold';g.wp=null;if(on&&BT.phase==='plan'){g.ay=btResY(0);grpSlots(g);for(const u of g.units)btSnap(u)}}
/* fresh men arriving is worth more than their number: for a while they hit harder, their side's runaways turn back, and heart passes from the other side to theirs in proportion to how many came, fading over a quarter of a minute */
/* D-26: field battles run a little longer now that the player gives orders; one number, lower is longer */const BT_LONG=.82;
const RES_T=20,RES_E=1.6,/* small battles run faster (see BT.pace), so the others tire sooner */btWorn=()=>BT.contact?Math.min(1,(BT.t-BT.contact)/(RES_T*.55/(BT.pace||.55))):0,btRipe=()=>{const w=btWorn();return w<.15?'the lines have not met':w<.6?'they are not tired yet':w<1?'nearly time':'now, while there is a line'};
function btFresh(team,L){const n=L.reduce((k,g)=>k+g.units.filter(u=>u.st===0).length,0);if(!n)return 0;/* how much fresh men are worth depends on how long the others have been at it: nothing at the first clash, the most after about twenty seconds of fighting */
 const worn=btWorn(),edge=1+RES_E*worn;for(const g of L)for(const u of g.units){u.fresh=BT.t+22;u.edge=edge}const all=BT.U.filter(u=>u.team===team&&!u.hero&&u.st<2).length||1;
 const h=Math.min(26,90*n/all)*worn;BT.heart=BT.heart||[0,0];BT.heart[team]+=h;BT.heart[1-team]-=h;for(const u of BT.U)if(u.team===team&&u.st===1)u.st=0;return n}
function btCommit(){const L=Object.values(BT.G[0]).filter(g=>g.res);for(const g of L){g.res=false;if(g.n){g.order='charge';g.wp=null;g.done=false}}const n=btFresh(0,L);if(n){btSay(`Your reserve goes in: ${n} fresh.`);sfx('horn');buzz(15)}btCtl()}
/* single combat in place of the battle: offered once, before it begins. Whether their captain takes it depends on who they are and how it looks */
function btCanOffer(){const sp=BT.spec;return BT.phase==='plan'&&!BT.wall&&!BT.duel&&!sp.watch&&!BT.offered&&typeof dlOpen==='function'&&BT.U.some(u=>u.me&&u.st===0)&&BT.U.some(u=>u.team===1&&u.hero&&u.st===0)}
function btOffer(){if(!btCanOffer())return;BT.offered=1;const sp=BT.spec,me=BT.U.find(u=>u.me),foe=BT.U.filter(u=>u.team===1&&u.hero).sort((a,b)=>b.str-a.str)[0],t=BT.temper,k=foe.str/Math.max(1,me.str),st=tm=>BT.U.filter(u=>u.team===tm&&u.st===0).reduce((n,u)=>n+u.str,0),army=st(1)/Math.max(1,st(0));
 const yes=t==='reckless'?false:t==='aggressive'?k>=.6:t==='cautious'?(k>=1&&army<.9):t==='kite'?k>=1.3:k>=.9;
 if(!yes){btSay(t==='reckless'?'There is nobody over there to make the offer to.':`${foe.name} hears the offer and does not come out. It will be settled the long way.`);sfx('bad');return btCtl()}
 const n=tm=>BT.U.filter(u=>u.team===tm&&!u.hero).length+BT.rsv[tm].length,nA=n(0),nB=n(1);cancelAnimationFrame(BT.raf);if(BT.three)bt3Close();BT.on=false;$('battle').hidden=true;BT.spec=null;BT.U=[];
 note(`${foe.name} accepts single combat. Two armies stand and watch.`,'up');
 dlOpen({title:sp.title,sub:'Single combat before the armies',flee:false,A:{name:sp.A.name,color:sp.A.color,mul:sp.A.mul,heroes:[me],troops:[]},B:{name:sp.B.name,color:sp.B.color,mul:sp.B.mul,heroes:[foe],troops:[]},
  done(r){const T=(num,down)=>({lost:{},down,n:num,dead:0,fled:0});sp.done&&sp.done({win:r.win,fled:false,t:r.t,A:T(nA,r.win?[]:(me.id?[me.id]:[])),B:T(nB,r.win&&foe.id?[foe.id]:[]),me:r.me,meDown:!r.win,kills:r.win?1:0,ult:false,single:1})}})}
function btSlow(on){BT.slowT=on&&BT.phase==='run'&&!BT.auto&&!BT.spec.watch&&META.set.slow?6:0}
function btOrder(o){for(const g of btSel()){if(o==='skirmish'&&g.k!=='rng')continue;if(o.startsWith('flank')&&g.k!=='cav')continue;if(g.res){if(BT.phase==='plan')continue;g.res=false}g.order=o;g.wp=null;g.done=false}btSlow(0);sfx('tap');buzz(8);btCtl()}
function btCtl(){const c=$('btctl');if(!c||!BT.on)return;const G=BT.G[0],P=BT.phase,one=BT.sel!=='all'&&G[BT.sel],selK=one?one.k:selKind()||'all',cur=k=>{const L=btSel();return L.length&&L.every(g=>g.order===k)},me=BT.U.find(u=>u.me),bb=(t,a,x,cl='',d='')=>`<button class="${cl}" data-bt="${a}" data-x="${x??''}" ${d}>${t}</button>`;
 if(P==='over'){c.innerHTML=`<div class="row">${bb('Continue','close','','go')}</div>`;return}
 if(BT.spec.watch){c.innerHTML=`<div class="row tight">${bb(BT.pause?'Resume':'Pause','pause','',BT.pause?'on':'')}${bb('Speed ×'+BT.speed,'speed')}${bb('Skip to the end','skip')}</div>`;return}
 /* a kind with several squads is one chip; choosing it orders them all and opens a second row with each squad */
 const live=g=>g.units.filter(u=>u.st===0).length,chip=g=>bb(`${sqName(g)} <b>${live(g)}</b><small>${g.res?'In reserve':ORD[g.order]}</small>`,'sel',g.id,BT.sel===g.id?'on':''),KN={inf:'Foot',rng:'Bows',cav:'Horse'},openK=one?one.k:selKind();
 const chips=BT.duel?'':`<div class="scroll">${bb('All','sel','all',BT.sel==='all'?'on':'')}${['inf','rng','cav','hero'].map(k=>{const L=Object.values(G).filter(g=>g.k===k&&g.units.some(u=>u.st<2));if(!L.length)return'';if(L.length===1)return chip(L[0]);const o=[...new Set(L.filter(g=>!g.res).map(g=>ORD[g.order]))],r=L.filter(g=>g.res).length;
   return bb(`${KN[k]} <b>${L.reduce((n,g)=>n+live(g),0)}</b><small>${L.length} squads${r?`, ${r} held`:o.length===1?' · '+o[0]:''}</small>`,'sel','k:'+k,BT.sel==='k:'+k?'on':openK===k?'half':'')}).join('')}</div>${openK&&Object.values(G).filter(g=>g.k===openK).length>1?`<div class="scroll sub">${Object.values(G).filter(g=>g.k===openK&&g.units.some(u=>u.st<2)).map(chip).join('')}</div>`:''}`;
 const orders=BT.duel?'':`<div class="scroll">${Object.keys(ORD).filter(k=>(k!=='skirmish'||selK==='rng')&&(!k.startsWith('flank')||selK==='cav')&&(P!=='plan'||k!=='fallback')).map(k=>bb(ORD[k],'ord',k,cur(k)?'on':'',BT.auto?'disabled':'')).join('')}</div>`;
 const forms=one&&selK!=='hero'?`<div class="scroll"><span class="lbl">Formation</span>${Object.keys(FORM).filter(k=>k!=='wedge'||selK==='cav').map(k=>bb(FORM[k],'form',k,one.form===k?'on':'')).join('')}</div>`:'';
 if(P==='plan'){c.innerHTML=`${BT.spec&&BT.spec.sub?`<p class="bthint"><b>${esc(BT.spec.sub)}.</b></p>`:''}<p class="bthint">${BT.sel==='all'?'Choose a plan, or pick a group and tap the field to place it.':!one?`All your ${KN[selK].toLowerCase()}: an order here goes to every squad of them. Pick one squad below to place it or hold it back.`:`${sqName(one)}: tap inside your lines to move them. ${one.res&&BT.U.filter(u=>u.team===0&&!u.hero).length<16?'They are <b>in reserve</b>, but your company is small: with fewer than sixteen, everyone you hold back is missed in the line more than they help later. ':''}${one.res?'They are <b>in reserve</b>: they wait a short walk behind the line. Fresh men are worth most once the others have fought for fifteen or twenty seconds. Much later than that and there is no line left to save.':`Their opening order is <b>${ORD[one.order]}</b>.`}`}</p>${BT.temper?`<p class="bthint temper">Their captain is <b>${TEMPER[BT.temper][0]}</b>. ${TEMPER[BT.temper][1]}</p>`:''}<div class="scroll"><span class="lbl">Plans</span>${Object.entries(PRESET).map(([k,[n]])=>bb(n,'preset',k)).join('')}${bb(BT.auto?'Captains lead: on':'Let the captains lead','auto','',BT.auto?'on':'')}</div>${chips}${forms}${orders}${one&&selK!=='hero'?`<div class="scroll">${bb(one.res?'Back to the line':'Hold in reserve','res','',one.res?'on':'')}</div>`:''}
  <p class="bthint">Swords beat spears, spears beat horse, horse beats bows and swords. Tap an enemy to see what beats it.</p>${BT.spec.flee||btCanOffer()?`<div class="row tight">${BT.spec.flee?bb('Withdraw','flee','','bad'):''}${btCanOffer()?bb('Offer single combat','offer'):''}</div>`:''}<div class="row">${bb('Begin the battle','begin','','go')}</div>`;return}
 const sk=me&&me.st<2?skBattle().map(k=>{const cd=BT.skcd[k.id]||0;return bb(`${SK[k.id].n}<small id="sk-${k.id}">${cd>0?Math.ceil(cd)+'s':'Ready'}</small>`,'skill',k.id,'sk',cd>0?'disabled':'')}).join('')+(BT.ult?bb(`${esc(BT.ult)}<small>Once</small>`,'ult','','sk go'):''):'';
 const rlN=BT.U.filter(u=>u.team===0&&u.st===1).length,rly=me&&me.st<2&&!BT.duel?`<div class="row tight">${bb(`Rally<small>${BT.rallied?'Used':rlN?rlN+' running will turn back':'Once. Steadies the line: +'+btRallyPts()+' morale'}</small>`,'rally','','',BT.rallied?'disabled':'')}</div>`:'';
 const stn=me&&me.st<2?`<div class="scroll"><span class="lbl">You fight</span>${[['Recklessly','Deal and take more'],['Steadily',''],['Guardedly','Deal and take less']].map(([n],i)=>bb(n,'stance',i,BT.stance===i?'on':'')).join('')}</div>`:'';
 const rsN=Object.values(G).filter(g=>g.res).reduce((n,g)=>n+g.n,0);
 c.innerHTML=`${rsN?`<div class="scroll">${bb(`Commit the reserve <b>${rsN}</b><small>${btRipe()}</small>`,'commit','','go')}</div>`:''}${chips}${orders}${forms}${stn}${rly}${sk?`<div class="scroll">${sk}</div>`:''}<div class="row tight">${bb(BT.pause?'Resume':'Pause','pause','',BT.pause?'on':'')}${bb('Speed ×'+BT.speed,'speed')}${bb('Skip to the end','skip')}${BT.spec.flee?bb('Retreat','flee','','bad'):''}</div>`}
function btHud(){for(const t of[0,1]){const L=BT.U.filter(u=>u.team===t&&u.st<2&&!u.gone),n=L.length+BT.rsv[t].length,e=$('btn'+t),b=$('btb'+t);const mo=BT.mor[t],w=BT.duel?'':mo>62?'steady':mo>40?'wavering':'breaking';if(e)e.textContent=`${n} standing${w?' · '+w:''}`;if(b){b.style.width=clamp(mo,0,100)+'%';b.parentElement.classList.toggle('waver',!BT.duel&&mo<=40)}}
 const s=$('btsub');if(s)s.textContent=BT.phase==='plan'?'Deployment':BT.phase==='over'?(BT.over.win?'Victory':'Defeat'):BT.pause?'Paused':BT.slowT>0?'Time slowed: give your order':BT.spec.sub||'';
 for(const k in BT.skcd){const e=$('sk-'+k);if(e){const cd=BT.skcd[k];e.textContent=cd>0?Math.ceil(cd)+'s':'Ready';e.parentElement.disabled=cd>0}}
 const m=$('btmsg');if(m){m.textContent=BT.msgT>0?BT.msg:'';m.hidden=!(BT.msgT>0)}}
function btSay(t){BT.msg=t;BT.msgT=3}
function btBegin(quiet){BT.phase='run';if(BT.auto){BT.ai[0]=btPickAi(0);btApplyAi(0,true)}BT.sel='all';if(!quiet){sfx('horn');buzz(20)}btCtl()}
function btInput(){const w=$('btwrap'),rc=$('btrecam');if(rc)rc.onpointerdown=rc.onpointerup=rc.onpointermove=e=>e.stopPropagation();let P=new Map,moved=0,pinch=0,start=null;
 w.onpointerdown=e=>{P.set(e.pointerId,[e.clientX,e.clientY]);moved=0;start=[e.clientX,e.clientY];if(P.size===2){const[a,b]=[...P.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}try{w.setPointerCapture(e.pointerId)}catch{}};
 w.onpointermove=e=>{if(!P.has(e.pointerId))return;const p=P.get(e.pointerId),dx=e.clientX-p[0],dy=e.clientY-p[1];P.set(e.pointerId,[e.clientX,e.clientY]);
  if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)btCam(0,0,pinch/d);pinch=d;moved=99}else{moved+=Math.abs(dx)+Math.abs(dy);if(moved>10)btCam(dx,dy,1)}};
 w.onpointerup=w.onpointercancel=e=>{const had=P.has(e.pointerId);P.delete(e.pointerId);if(P.size<2)pinch=0;if(had&&moved<=10&&e.type==='pointerup'&&BT.phase!=='over')btTap(e)};
 w.onwheel=e=>{e.preventDefault();btCam(0,0,e.deltaY>0?1.1:.9)}}
function btCam(dx,dy,z){const c=BT.cam;if(!c)return;if(dx||dy||(BT.side&&z!==1))c.free=true;c.zoom=clamp(c.zoom*z,BT.side?.3:.45,1.6);if(BT.side&&BT.three){const k=c.zoom*FH/BT.vw*1.1;c.ty=clamp(c.ty+dx*k,0,FH);c.tx=clamp(c.tx-dy*k*1.3,0,FW);return}const k=c.zoom*FW/BT.vw*1.1;c.tx=clamp(c.tx-dx*k,0,FW);c.ty=clamp(c.ty-dy*k*1.3,0,FH)}
const BT_FOE={inf:['foot','They hold ground; go around them or shoot them.'],rng:['bows','Weak up close; horse breaks them.'],cav:['horse','Fast and hard on the charge; meet them with foot that holds.']};
function btTap(e){const r=$('btwrap').getBoundingClientRect(),[x,y]=btPoint(e.clientX-r.left,e.clientY-r.top);if(x<-20||y<-20||x>FW+20||y>FH+20)return;
 let best=null,bd=22;for(const u of BT.U)if(u.team===0&&u.st===0){const d=Math.hypot(u.x-x,u.y-y);if(d<bd){bd=d;best=u}}
 if(best&&(BT.sel==='all'||BT.sel!==best.sq)&&!BT.duel){BT.sel=best.sq;btSlow(1);sfx('tap');return btCtl()}
 /* a tap on one of theirs says what that group is; any order to your own group still goes through */
 {let foe=null,fd=26;for(const u of BT.U)if(u.team===1&&u.st===0&&!u.hero){const d=Math.hypot(u.x-x,u.y-y);if(d<fd){fd=d;foe=u}}
  if(foe&&!BT.duel){const n=BT.U.filter(u=>u.team===1&&u.grp===foe.grp&&u.st===0).length;BT.msg=`Their ${BT_FOE[foe.grp][0]}: ${n} standing. ${BT_BEATS[foe.type]&&!foe.hero?BT_BEATS[foe.type]+' Rank counts for more than kind.':BT_FOE[foe.grp][1]}`;BT.msgT=3.5;BT.tapG=[1,foe.sq,BT.t+3.5]}}
 if(BT.sel==='all'||BT.auto||BT.duel||BT.spec.watch)return;const g=BT.G[0][BT.sel];if(!g||!g.n)return;
 if(g.res&&BT.phase!=='plan')return;if(BT.phase==='plan'){const[z0,z1]=btZone();g.ax=clamp(x,24,FW-24);g.ay=clamp(y,z0,z1);grpSlots(g);for(const u of g.units)btSnap(u)}
 else{g.ax=clamp(x,16,FW-16);g.ay=clamp(y,16,FH-16);g.order='hold';g.wp=null;const E=BT.U.filter(u=>u.team===1&&u.st===0);if(E.length){const ex=E.reduce((s,u)=>s+u.x,0)/E.length,ey=E.reduce((s,u)=>s+u.y,0)/E.length,d=Math.hypot(ex-g.ax,ey-g.ay)||1;g.fx=(ex-g.ax)/d;g.fy=(ey-g.ay)/d}grpSlots(g);BT.fx.push({k:'r',x:g.ax,y:g.ay,t:.5,c:'#f2c94c',R:26});btSlow(0)}sfx('tap');btCtl()}
document.addEventListener('click',e=>{const x=e.target.closest('[data-bt]');if(!x||x.disabled||!BT.on)return;const a=x.dataset.bt,v=x.dataset.x;
 if(a==='sel'){BT.sel=v;btSlow(v!=='all');sfx('tap');btCtl()}else if(a==='ord')btOrder(v)
 else if(a==='form'){const g=BT.G[0][BT.sel];if(g){g.form=v;grpSlots(g);if(BT.phase==='plan')for(const u of g.units)btSnap(u)}sfx('tap');btCtl()}
 else if(a==='preset'){const P=PRESET[v][2];for(const g of Object.values(BT.G[0])){const q=P[g.k];if(!q||g.res)continue;g.order=q[0];if(q[1])g.form=q[1];g.wp=null;grpSlots(g);if(BT.phase==='plan')for(const u of g.units)btSnap(u)}BT.auto=false;btSay(PRESET[v][1]);sfx('tap');btCtl()}
 else if(a==='auto'){BT.auto=!BT.auto;if(BT.phase==='run'){BT.ai[0]=BT.auto?btPickAi(0):null;if(BT.auto)btApplyAi(0,true)}btCtl()}
 else if(a==='begin')btBegin()
 else if(a==='res'){const g=BT.G[0][BT.sel];btReserve(g,!(g&&g.res));sfx('tap');btCtl()}else if(a==='commit')btCommit();else if(a==='rally'){btRally(0);btCtl()}else if(a==='offer')btOffer()
 else if(a==='recam'){if(BT.cam)BT.cam.free=false;const e=$('btrecam');if(e)e.hidden=true}
 else if(a==='pause'){BT.pause=!BT.pause;btCtl()}else if(a==='speed'){BT.speed=BT.speed===1?2:BT.speed===2?4:1;btCtl()}
 else if(a==='skip'){let n=0;BT.pause=false;BT.mute=1;while(!BT.over&&n++<9000)btStep(1/20);BT.mute=0;BT.stop=0}
 else if(a==='flee'){if(BT.phase==='plan'||confirm('Sound the retreat? You will lose men covering it.'))btEnd(false,true)}
 else if(a==='stance'){BT.stance=+v;sfx('tap');btCtl()}else if(a==='skill')btSkill(v);else if(a==='ult')btUlt();else if(a==='close')btClose()});
window.addEventListener('resize',()=>{if(BT.on)btCanvas();if(typeof MV!=='undefined'&&MV.cv)mvSize()});
/* ---------- simulation ---------- */
/* sounds in a battle are rate-limited per kind, and silent while skipping ahead */
function btSnd(n,gap=.1,fallback=n,opt){if(BT.mute)return;const now=performance.now(),m=BT.sn||(BT.sn={});if(now-(m[n]||0)<gap*1000)return;m[n]=now;sfx(n,fallback,opt)}
/* a decisive moment: freeze the fight for a blink, shake the view, tap the hand */
function btJolt(stop,shake,ms){if(BT.mute)return;BT.stop=Math.max(BT.stop||0,stop);BT.shake=Math.max(BT.shake,shake);if(ms)buzz(ms)}
function btGoal(u,gx,gy){const W=BT.wall;if(!W||u.gone)return[gx,gy,0];const s=Math.sign(u.y-W.y)||1;if(s===(Math.sign(gy-W.y)||1))return[gx,gy,0];
 const P=[];if(W.gate.open)P.push(W.gate);if(u.type!=='cav'&&!u.boss)for(const l of W.lad)if(l.up)P.push(l);
 if(!P.length)return[W.gate.x+((u.idx%7)-3)*5,W.y+s*(7+u.r),u.team!==W.def?1:2];
 let b=P[0],bd=1e9;for(const p of P){const d=Math.abs(u.x-p.x)+Math.abs(gx-p.x)*.6+(p===W.gate?0:25);if(d<bd){bd=d;b=p}}
 return Math.abs(u.x-b.x)<b.w/2-2?[b.x,W.y-s*16,0]:[b.x+((u.idx%3)-1)*(b.w/5),W.y+s*(8+u.r),0]}
function btMove(u,tx,ty,spd,dt){const dx=tx-u.x,dy=ty-u.y,d=Math.hypot(dx,dy);if(d<.6){u.mv=0;return true}const wood=btWood(u.x,u.y),v=spd*(wood?(u.type==='cav'?.6:.86):1)*(u.sh>0&&u.form==='wall'?.9:1),st=Math.min(d,v*dt);
 let nx=u.x+dx/d*st,ny=u.y+dy/d*st;const W=BT.wall;
 if(W&&!u.gone){const s0=Math.sign(u.y-W.y)||1,band=4+u.r*.4,inP=(W.gate.open&&Math.abs(nx-W.gate.x)<W.gate.w/2)||(u.type!=='cav'&&!u.boss&&W.lad.some(l=>l.up&&Math.abs(nx-l.x)<l.w/2));if(!inP&&(ny-W.y)*s0<band)ny=W.y+s0*band}
 u.x=nx;u.y=ny;u.a=Math.atan2(dy,dx);u.mv=1;u.walk+=dt*(u.type==='cav'?13:10);return false}
function btPick(u,g){const o=g.order,rng=u.range>40,er=btRange(u),R=o==='charge'?1e9:rng?er+12:o==='hold'?34:58,W=BT.wall;let best=null,bs=1e9;
 for(const e of BT.U){if(e.team===u.team||e.st>=2)continue;const d=Math.hypot(e.x-u.x,e.y-u.y);if(d>R)continue;
  if(!rng&&o==='hold'&&u.sl&&Math.hypot(e.x-u.sl[0],e.y-u.sl[1])>62)continue;
  if(W&&!rng&&(Math.sign(e.y-W.y)||1)!==(Math.sign(u.y-W.y)||1)&&btGoal(u,e.x,e.y)[2])continue;
  let s=d*(e.st===1?(u.type==='cav'?.9:1.6):1);s/=btEdge(u,e);if(u.type==='arc'&&e.type==='inf')s*=1.15;if(u.hero&&e.hero)s*=.8;if(s<bs){bs=s;best=e}}return best}
const btRange=u=>u.range>40?u.range*(btH(u.x,u.y)>.6?1.18:1)*(BT.wall&&BT.wall.def===u.team&&Math.abs(u.y-BT.wall.y)<40?1.2:1):u.range;
function btHit(u,t,d,o={}){BT.lastHit=BT.t;d*=BT.pace||1;if(t.fresh>BT.t)d/=t.edge||1;if(u&&u.me)d*=[1.3,1,.7][BT.stance];if(t.me)d*=[1.3,1,.6][BT.stance];if(t.mark>BT.t)d*=1.35;if(u&&u.amp>BT.t)d*=1.25;if(u&&u.crit&&!o.dot&&!o.proc&&Math.random()<u.crit){d*=1.8;o=Object.assign({},o,{big:1,col:'#ffe27a'})}d*=1-(t.def||0);if(t.sh>0)d*=.4;if(u&&u.hero&&!t.hero)d=Math.min(d,t.mhp*(o.big?1.05:u.boss?.8:.55+1.5*heroEase(u)));else if(u&&!u.hero&&t.hero&&!t.boss){const f=clamp(.004*u.tier*Math.sqrt(u.str*6/Math.max(1,t.str/3)),.001,.03)*(1-heroEase(t));d=Math.max(d,t.mhp*f)}t.hp-=d;t.flash=.14;if(t.hero||(u&&u.hero)||o.big)BT.fx.push({k:'n',x:t.x+(Math.random()-.5)*8,y:t.y,t:.8,s:Math.round(d),c:o.col||(t.team?'#fff':'#ff9d8f')});
 if(u&&u.proc&&u.proc.length&&!o.dot&&!o.proc)btProc(u,t,d);if(t.me&&d>t.mhp*.08){BT.shake=.2;const v=window.WWSound?.voiceSlot(t.id,'hurt');if(v)btSnd(v,.7,null,{priority:1,alias:window.WWSound?.voice(t.id,'hurt')})}if(t.hp<=0&&t.st<2)btDown(t,u)}
function btDown(t,by){t.hp=0;t.st=2;t.dt=0;t.mv=0;btSnd('fall',.16);if(t.hero)btJolt(.12,.3,t.me?0:25);BT.lost[t.team]+=t.str;if(by)by.kills=(by.kills||0)+1;if(t.hero){btSay(t.me?'You have fallen. Your company fights on.':`${t.name} has fallen!`);sfx(t.team?'up':'hurt');if(t.me){buzz(120);BT.ult='';btCtl()}}}
/* What beats what (the owner, 30 Dec 2026: "sword beats spear, spear beats horse. But way more in depth, elite spearmen don't lose to low tier swordsmen").
   BT_EDGE[attacker][target] multiplies a soldier's blow. Rank counts: an edge shrinks by two fifths for each tier the target stands above the attacker
   and is gone at three, and a handicap shrinks the same way as the attacker outranks the target. Leaders and companions are outside it.
   Swords beat spears. Spears beat horse and beasts. Horse beats bows, mages and (a little) swords. Bows beat spears. Mages beat swords. Beasts beat bows and mages. */
const BT_EDGE={inf:{spr:1.25,cav:.9},spr:{cav:2.3,mon:1.3,inf:.9},cav:{arc:1.5,mag:1.5,inf:1.1,spr:.7},arc:{spr:1.3,mon:1.15},mag:{inf:1.3,cav:.9},mon:{arc:1.4,mag:1.4,spr:.85}},
 BT_BEATS={inf:'Swords beat spears; horse and mages beat them.',spr:'Spears beat horse and beasts; swords and bows beat them.',cav:'Horse beats bows, mages and swords; spears beat it.',arc:'Bows beat spears; horse and beasts beat them.',mag:'Mages beat swords; horse and beasts beat them.',mon:'Beasts beat bows and mages; spears beat them.'};
function btEdge(u,t){if(!u||!t||u.hero||t.hero)return 1;const e=(BT_EDGE[u.type]||{})[t.type];if(!e)return 1;const up=(t.tier||1)-(u.tier||1);return e>1?1+(e-1)*clamp(1-.4*up,0,1.25):1-(1-e)*clamp(1+.4*up,0,1.25)}
function btStrike(u,t){const rng=u.range>40;let d=u.atk*(.85+Math.random()*.3)*(rng?.5:1)*(u.fresh>BT.t?u.edge||1:1);if(!rng&&!BT.contact)BT.contact=BT.t;const dx=u.x-t.x,dy=u.y-t.y,dd=Math.hypot(dx,dy)||1,front=Math.cos(t.a)*dx/dd+Math.sin(t.a)*dy/dd;
 d*=btEdge(u,t);
 if(u.type==='cav'&&u.cg>.5){if(t.type==='spr'&&front>.3&&t.st===0&&!t.stun){btHit(t,u,t.atk*2);d*=.7}else{d*=1+1.7*u.cg;if(!t.boss){t.stun=Math.max(t.stun,.55);t.x-=dx/dd*5;t.y-=dy/dd*5}BT.fx.push({k:'r',x:t.x,y:t.y,t:.3,c:'#fff',R:12});btSnd('thud',.12);btJolt(.045,.16,u.team?0:10)}u.cg=0}
 const tg=BT.G[t.team][t.sq];if(front<-.25&&!t.boss)d*=tg.form==='wall'&&!t.hero?1.9:1.35;if(tg.form==='wall'&&front>.3&&t.st===0&&!t.hero)d*=.78;
 u.cd=btIv(u);u.swing=.28;btHit(u,t,d);btSnd(window.WWSound?.fieldSlot(u)||'wpn.inf',.11,u.type==='mon'?'maul':'clash',{alias:window.WWSound?.field(u)});if(u.hero&&!u.boss){const v=window.WWSound?.voiceSlot(u.id,'effort');if(v)btSnd(v,1.4,null,{gain:.65,alias:window.WWSound?.voice(u.id,'effort')})}if(u.hero){u.mana+=22;if(u.mana>=100){u.mana=0;btCast(u,t)}}}
function btShoot(u,t){const d=Math.hypot(t.x-u.x,t.y-u.y),mag=u.type==='mag';u.cd=btIv(u)*(.9+Math.random()*.2);u.swing=.3;btSnd(window.WWSound?.fieldSlot(u,true)||(mag?'wpn.staff.shot':'wpn.bow.shot'),.14,mag?'zap':'bow',{alias:window.WWSound?.field(u,true)});u.a=Math.atan2(t.y-u.y,t.x-u.x);
 BT.pr.push({x:u.x,y:u.y,tx:t.x,ty:t.y,t:0,T:Math.max(.12,d/(mag?210:290)),d:u.atk*(.85+Math.random()*.3),u,tg:t,mag,rg:btRange(u),d0:d});if(u.hero){u.mana+=22;if(u.mana>=100){u.mana=0;btCast(u,t)}}}
function btLand(p){const u=p.u,W=BT.wall;if(p.mag){for(const e of BT.U)if(e.team!==u.team&&e.st<2){const d=Math.hypot(e.x-p.tx,e.y-p.ty);if(d<24)btHit(u,e,p.d*(1-.5*d/24)*btEdge(u,e))}BT.fx.push({k:'r',x:p.tx,y:p.ty,t:.4,c:u.team?'#ff8a5c':'#c59bff',R:24});return}
 const t=p.tg;if(t.st>=2||Math.hypot(t.x-p.tx,t.y-p.ty)>16)return;const tg=BT.G[t.team][t.sq];let ch=.9-.35*p.d0/p.rg-(btWood(t.x,t.y)?.22:0)-(tg.form==='loose'&&!t.hero?.16:0),d=p.d;
 const cover=W&&W.def===t.team&&Math.abs(t.y-W.y)<48&&(Math.sign(u.y-W.y)||1)!==(Math.sign(t.y-W.y)||1);if(cover){ch-=.15;d*=.45}if(Math.random()>clamp(ch,.22,.95))return;
 const dx=u.x-t.x,dy=u.y-t.y,dd=Math.hypot(dx,dy)||1,front=Math.cos(t.a)*dx/dd+Math.sin(t.a)*dy/dd;if((t.type==='inf'||t.role==='tank')&&front>.2)d*=tg.form==='wall'&&!t.hero?.3:.55;if(btH(u.x,u.y)>btH(t.x,t.y)+.5)d*=1.2;d*=btEdge(u,t);btHit(u,t,d);btSnd('hit',.14,null,{gain:.45})}
function btCast(u,t){const E=BT.U.filter(e=>e.st<2&&e.team!==u.team),F2=BT.U.filter(e=>e.st<2&&e.team===u.team);BT.fx.push({k:'t',x:u.x,y:u.y,t:1.2,s:u.skill});
 if(u.boss){for(const e of E)if(Math.hypot(e.x-u.x,e.y-u.y)<70)btHit(u,e,u.atk*1.5,{col:'#ff5f6d'});BT.fx.push({k:'r',x:u.x,y:u.y,t:.5,c:'#ff5f6d',R:70})}
 else if(u.role==='tank'){u.sh=4;for(const a of F2)if(!a.hero&&Math.hypot(a.x-u.x,a.y-u.y)<50)a.sh=Math.max(a.sh,2.5)}else if(u.role==='striker')btHit(u,t,u.atk*3.2,{col:'#f2c94c'});else if(u.role==='archer')for(const e of shuffle(E).slice(0,4))btHit(u,e,u.atk*1.3);
 else if(u.role==='caster'){for(const e of E)if(Math.hypot(e.x-t.x,e.y-t.y)<52)btHit(u,e,u.atk*1.3,{col:'#c59bff'});BT.fx.push({k:'r',x:t.x,y:t.y,t:.5,c:'#c59bff',R:52})}
 else{const L=F2.filter(a=>a.hero).sort((a,z)=>a.hp/a.mhp-z.hp/z.mhp),a=L[0]||u;a.hp=Math.min(a.mhp,a.hp+a.mhp*.3);for(const s of F2)if(!s.hero&&Math.hypot(s.x-a.x,s.y-a.y)<60)s.hp=Math.min(s.mhp,s.hp+s.mhp*.4);BT.fx.push({k:'r',x:a.x,y:a.y,t:.5,c:'#7fd08a',R:60})}}
function btSkill(id){const me=BT.U.find(u=>u.me),x=S.p.sk.find(k=>k.id===id),k=x&&SK[id];if(!me||me.st>=2||!k||BT.skcd[id]>0||BT.phase!=='run')return;const K=hasCls('arcanist')?1+.3*clsK():1,pw=k.p*(1+x.lv*.15)*K,E=BT.U.filter(e=>e.team===1&&e.st<2);
 let t=me.tgt&&me.tgt.st<2?me.tgt:E.sort((a,z)=>Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(z.x-me.x,z.y-me.y))[0];BT.skcd[id]=k.cd*4;x.u++;if(x.lv<5&&x.u>=[4,10,20,35,55][x.lv]){x.lv++;btSay(`${k.n} is now level ${x.lv+1}`)}
 BT.fx.push({k:'t',x:me.x,y:me.y,t:1.3,s:k.n});sfx('ult');const blast=(R,m,col,stun)=>{if(!t)return 0;let tot=0;for(const e of E){const d=Math.hypot(e.x-t.x,e.y-t.y);if(d<R){const dm=me.atk*m*(e===t?1:.6);tot+=dm;btHit(me,e,dm,{col,big:1});if(stun)e.stun=Math.max(e.stun,stun)}}BT.fx.push({k:'r',x:t.x,y:t.y,t:.5,c:col,R});if(Math.hypot(t.x-me.x,t.y-me.y)>30)BT.fx.push({k:'b',x:me.x,y:me.y,tx:t.x,ty:t.y,t:.25,c:col});return tot};
 if(k.t==='atk')blast(34,pw/7,'#ffd27a');else if(k.t==='stun')blast(60,pw/12,'#9fd0ff',2.6);else if(k.t==='drain'){const d=blast(30,pw/8,'#ff5f8a');me.hp=Math.min(me.mhp,me.hp+d*.5)}
 else if(k.t==='heal'){for(const a of BT.U)if(a.team===0&&a.st<2&&Math.hypot(a.x-me.x,a.y-me.y)<90)a.hp=Math.min(a.mhp,a.hp+a.mhp*(a.hero?pw/100:.6));BT.fx.push({k:'r',x:me.x,y:me.y,t:.6,c:'#7fd08a',R:90})}
 else if(k.t==='guard'){for(const a of BT.U)if(a.team===0&&a.st<2&&Math.hypot(a.x-me.x,a.y-me.y)<70)a.sh=Math.max(a.sh,a===me?6:4);if(pw>0)blast(30,pw/14,'#cfe8ff');BT.fx.push({k:'r',x:me.x,y:me.y,t:.6,c:'#cfe8ff',R:70})}btCtl()}
function btUlt(){const U=BT.U,me=U.find(u=>u.me);if(!me||me.st>=2||!BT.ult||BT.phase!=='run')return;BT.ult='';for(const e of U)if(e.st<2)e.team?btHit(me,e,Math.min(e.mhp*.22+me.atk*2,e.hero?1e9:me.atk*6+e.mhp*.22),{col:'#86ece4',big:1}):(e.hp=Math.min(e.mhp,e.hp+e.mhp*.15));
 BT.fx.push({k:'r',x:FW/2,y:FH/2,t:.6,c:'#86ece4',R:300},{k:'t',x:me.x,y:me.y,t:1.4,s:me.skill});BT.mor[1]-=12;BT.shock=[0,14];BT.shake=.4;sfx('ult');buzz(80);btCtl()}
function grpStep(g,dt){if(!g.n)return;const E=BT.U.filter(u=>u.team!==g.team&&u.st===0);if(!E.length)return;let ne=null,nd=1e9;for(const e of E){const d=Math.hypot(e.x-g.ax,e.y-g.ay);if(d<nd){nd=d;ne=e}}
 const go=(x,y,v)=>{const dx=x-g.ax,dy=y-g.ay,d=Math.hypot(dx,dy);if(d<1)return true;const s=Math.min(d,v*dt);g.ax+=dx/d*s;g.ay+=dy/d*s;g.fx=dx/d;g.fy=dy/d;return d<=s+.5},W=BT.wall,o=g.order;
 if(o==='advance'){/* an advancing line breaks into its charge at 110 paces (it was 30, and a line that walked up to a charging enemy lost twelve mirror battles in twelve) */const stop=g.k==='rng'?Math.max(60,g.rg*.82):110;let tx=ne.x,ty=ne.y;if(W&&(Math.sign(g.ay-W.y)||1)!==(Math.sign(ne.y-W.y)||1)){const open=W.gate.open||W.lad[0].up;if(g.k==='rng'||!open){ty=W.y+(Math.sign(g.ay-W.y)||1)*(g.k==='rng'?70:26);tx=g.k==='rng'?g.ax:W.gate.x}}
  /* your own squad does not outrun your foot: until the lines have met it keeps a few paces further from the enemy than your leading foot squad.
     (Measured in cycle 61: on "advance" the leader arrived alone and fell at nine seconds in every battle, at any power.) */
  let wait=false;if(g.k==='hero'&&g.team===0&&!BT.contact&&!W){const F=Object.values(BT.G[0]).filter(x=>x.k==='inf'&&x.n&&!x.res);if(F.length){const lead=F.reduce((m,x)=>Math.min(m,Math.hypot(ne.x-x.ax,ne.y-x.ay)),1e9);wait=nd<lead+18}}
  if(wait){g.fx=(ne.x-g.ax)/nd;g.fy=(ne.y-g.ay)/nd}else if(nd>stop){if(go(tx,ty,g.spd*.9)&&g.k!=='rng')g.order='charge'}else if(g.k==='rng'){g.order='hold';g.done=true;g.fx=(ne.x-g.ax)/nd;g.fy=(ne.y-g.ay)/nd}else g.order='charge'}
 else if(o==='flankL'||o==='flankR'){if(!g.wp){const sx=o==='flankL'?(g.team?FW-34:34):(g.team?34:FW-34),ey=E.reduce((s,u)=>s+u.y,0)/E.length,ex=E.reduce((s,u)=>s+u.x,0)/E.length;g.wp=[[sx,(g.ay+ey)/2],[sx,ey+(g.team?-1:1)*-30],[ex,ey+(g.team?-1:1)*-50]]}
  if(nd<46||go(g.wp[0][0],g.wp[0][1],g.spd*.95)){g.wp.shift();if(nd<46||!g.wp.length){g.order='charge';g.wp=null}}}
 else if(o==='fallback'){const y=g.team?44:FH-44;if(go(g.ax,y,g.spd)){g.order='hold';g.fy=g.team?1:-1;g.fx=0}g.fx=0;g.fy=g.team?1:-1}
 else if(o==='charge'){const L=g.units.filter(u=>u.st===0);g.ax=L.reduce((s,u)=>s+u.x,0)/L.length;g.ay=L.reduce((s,u)=>s+u.y,0)/L.length}
 else if(o==='hold'&&nd<260&&!g.wp){const tx=(ne.x-g.ax)/nd,ty=(ne.y-g.ay)/nd;g.fx+=(tx-g.fx)*Math.min(1,dt*.6);g.fy+=(ty-g.fy)*Math.min(1,dt*.6);const l=Math.hypot(g.fx,g.fy)||1;g.fx/=l;g.fy/=l}
 g.st=(g.st||0)-dt;if(g.st<=0||o==='advance'||o==='fallback'||o.startsWith('flank')){if(g.st<=0)g.st=.5;grpSlots(g)}}
function unitStep(u,dt){u.cd-=dt;if(u.sh>0)u.sh-=dt;if(u.flash>0)u.flash-=dt;if(u.swing>0)u.swing-=dt;if(u.stun>0){u.stun-=dt;u.mv=0;return}const g=BT.G[u.team][u.sq];
 if(u.st===1){const ey=u.team?-30:FH+30;btMove(u,u.x+(u.x<FW/2?-.2:.2),ey,u.spd*1.12,dt);if(u.team?u.y<5:u.y>FH-5){u.st=3;u.gone=1}return}
 u.tk-=dt;if(u.tk<=0){u.tk=.25+Math.random()*.15;u.tgt=g.order==='fallback'?null:btPick(u,g)}let t=u.tgt;if(t&&t.st>=2)t=u.tgt=null;const o=g.order,rng=u.range>40;
 const slot=()=>{if(!u.sl)return;const[gx,gy]=btGoal(u,u.sl[0],u.sl[1]);const arrived=btMove(u,gx,gy,Math.min(u.spd,o==='hold'||o==='charge'?u.spd:g.spd*1.25),dt);if(arrived){u.a=Math.atan2(g.fy,g.fx)}};
 if(!t){const W=BT.wall;if(W&&!rng&&W.def!==u.team&&!W.gate.open&&o==='charge'){const[gx,gy,blocked]=btGoal(u,W.gate.x,W.y-(Math.sign(u.y-W.y)||1)*30);if(blocked===1){if(Math.hypot(gx-u.x,gy-u.y)<8+u.r){u.mv=0;u.a=Math.atan2(W.y-u.y,0);if(u.cd<=0){u.cd=u.iv;u.swing=.28;W.gate.hp-=u.atk*(u.boss?3:1);W.gate.flash=.15;if(W.gate.hp<=0&&!W.gate.open){W.gate.open=true;btSay('The gate is broken!');BT.shake=.4;sfx('ult');btJolt(.12,.4,40)}}}else btMove(u,gx,gy,u.spd,dt);return}}
  if(o==='charge'&&u.grp!=='rng'){const any=BT.U.find(e=>e.team!==u.team&&e.st<2);if(any){const[gx,gy]=btGoal(u,any.x,any.y);btMove(u,gx,gy,u.spd,dt);return}}slot();if(u.type==='cav')u.cg=Math.max(0,u.cg-dt);return}
 const d=Math.hypot(t.x-u.x,t.y-u.y);
 if(rng){const er=btRange(u);if(d<u.r+t.r+9){u.mv=0;u.a=Math.atan2(t.y-u.y,t.x-u.x);if(u.cd<=0)btStrike(u,t);return}
  if(o==='skirmish'){let m=null,md=58;for(const e of BT.U)if(e.team!==u.team&&e.st===0&&e.range<40){const q=Math.hypot(e.x-u.x,e.y-u.y);if(q<md){md=q;m=e}}if(m){btMove(u,clamp(u.x+(u.x-m.x),10,FW-10),clamp(u.y+(u.y-m.y)+(u.team?-14:14),10,FH-10),u.spd,dt);if(u.cd<=0&&d<=er&&Math.random()<.4)btShoot(u,t);return}}
  if(d<=er){u.mv=0;u.a=Math.atan2(t.y-u.y,t.x-u.x);if(u.cd<=0&&g.fire!==false)btShoot(u,t)}else if(o==='charge'||o==='skirmish'){const[gx,gy]=btGoal(u,t.x,t.y);btMove(u,gx,gy,u.spd,dt)}else slot();return}
 const reach=u.range+u.r+t.r;if(d>reach){const[gx,gy]=btGoal(u,t.x,t.y);btMove(u,gx,gy,u.spd,dt);if(u.type==='cav')u.cg=Math.min(1,u.cg+dt*(btWood(u.x,u.y)?.3:.9))}else{u.mv=0;u.a=Math.atan2(t.y-u.y,t.x-u.x);if(u.cd<=0)btStrike(u,t);else if(u.type==='cav')u.cg=Math.max(0,u.cg-dt*2)}}
/* the hero's one rally of the battle: those running turn back, and the side takes heart, more with Charisma. Once. */
function btRallyPts(){const m=me();return Math.round(clamp(8+(m?m.stats.cha:0)/20,8,20))}
function btRally(team){if(BT.rallied||BT.over||BT.phase!=='run')return 0;const h=BT.U.find(u=>u.team===team&&u.me);if(!h||h.st>=2)return 0;BT.rallied=1;let n=0;for(const u of BT.U)if(u.team===team&&u.st===1){u.st=0;n++}BT.heart=BT.heart||[0,0];BT.heart[team]+=btRallyPts();btSay(n?`You rally them: ${n} turn back.`:'You steady the line.');btSnd('battle.rally',.15,'up',{priority:2});return n}
function btMorale(){const str=[0,0];for(const u of BT.U)if(u.st===0)str[u.team]+=u.str*(.4+.6*u.hp/u.mhp);for(const t of[0,1])for(const u of BT.rsv[t])str[t]+=u.str;const sp=BT.spec;
 for(const t of[0,1]){const sd=t?sp.B:sp.A,ratio=str[t]/Math.max(1,str[0]+str[1]),lost=BT.lost[t]/Math.max(1,BT.init[t]),cmd=BT.U.find(u=>u.team===t&&u.hero&&(u.me||u.cmd));let m=100*(.55*ratio+.45*(1-lost))+(cmd?(cmd.st<2?8:-12):0)+(sd.morale||0)-(BT.shock?BT.shock[t]:0)+(BT.heart?BT.heart[t]:0);BT.mor[t]=m=clamp(m,0,100);
  if(BT.duel||sd.fearless)continue;for(const u of BT.U){if(u.team!==t||u.hero||!u.fear)continue;if(u.st===0&&m<u.fear&&Math.random()<.45){u.st=1;u.tgt=null;if(!BT.routed?.[t]){(BT.routed=BT.routed||[])[t]=1;btSay(t?'The enemy is breaking!':'Your men are breaking!');sfx(t?'up':'bad');btJolt(.1,.25,30)}}else if(u.st===1&&m>u.fear+14)u.st=0}}
 if(BT.shock)BT.shock=BT.shock.map(v=>Math.max(0,v-2));if(BT.heart)BT.heart=BT.heart.map(v=>Math.abs(v)<.6?0:v-Math.sign(v)*.6)}
function btReinforce(){for(const t of[0,1]){const R=BT.rsv[t];if(!R.length)continue;const n=BT.U.filter(u=>u.team===t&&!u.hero&&u.st<2).length;if(n>FIELD-10)continue;const k=Math.min(10,R.length);for(let i=0;i<k;i++){const u=R.shift();BT.init[t]-=u.str;btAdd(u);u.x=40+Math.random()*(FW-80);u.y=t?8+Math.random()*10:FH-8-Math.random()*10;{const T=Object.values(BT.G[t]).filter(g=>g.k===u.grp&&!g.res).sort((a,b)=>a.units.filter(x=>x.st===0).length-b.units.filter(x=>x.st===0).length)[0]||BT.G[t][u.grp];u.sq=T.id;T.units.push(u)}if(BT.three)bt3Add(u)}for(const g of Object.values(BT.G[t]))grpSlots(g);btSay(t?'Enemy reinforcements arrive.':'Your reserves join the line.')}}
/* when the other side has no soldiers left standing, only leaders, your squads that are still holding go for them without being told:
   a line that stands and is shot by a lone lord is nobody's plan. Held-back reserves and a wall assault are left alone */
function btMopUp(){if(BT.wall||BT.duel||BT.phase!=='run'||BT.auto)return;
 /* a holding line fights as one: the first time their soldiers reach any of your holding foot, every holding foot squad and your leader meet them
    (the enemy's careful captains have always done this). Before, the squad that was struck fought alone while its neighbours stood and watched,
    and a shield wall lost fights the same company won by simply advancing. Once per battle; after it the orders are yours again. Reserves stay back */
 if(!BT.met){const H=Object.values(BT.G[0]).filter(g=>!g.res&&g.order==='hold'&&(g.k==='inf'||g.k==='hero')&&g.units.some(u=>u.st===0)),I=H.filter(g=>g.k==='inf');
  if(I.length&&BT.U.some(e=>e.team===1&&e.st===0&&!(e.range>40)&&I.some(g=>g.units.some(u=>u.st===0&&Math.hypot(e.x-u.x,e.y-u.y)<40)))){BT.met=1;for(const g of H){g.order='charge';g.wp=null}btSay('They are on your line. Your foot meets them.');btCtl()}}
 /* horse told to wait does not wait for ever: when the lines have met, horse still holding (not in reserve) goes in, as the enemy's does.
    Measured in cycle 63: a wall whose horse sat out the battle won 1 mirror match in 12 against a bold captain */
 if(!BT.rode&&BT.contact&&BT.t>BT.contact+1.5){const Cv=Object.values(BT.G[0]).filter(g=>!g.res&&g.k==='cav'&&g.order==='hold'&&g.units.some(u=>u.st===0));BT.rode=1;if(Cv.length){for(const g of Cv){g.order='charge';g.wp=null}btSay('The lines have met. Your horse goes in.');btCtl()}}
 /* and a line that holds while their bows pick at it from out of reach is told so, once: the choice stays yours */
 if(!BT.picked&&!BT.met&&!BT.contact&&BT.t>14&&BT.U.some(u=>u.team===0&&!u.hero&&u.st===2)&&Object.values(BT.G[0]).some(g=>g.k==='inf'&&g.order==='hold'&&!g.res)){BT.picked=1;btSay('They will not come to you, and their bows are picking at your line. Advance, or send horse at their archers.');sfx('bad')}
 if(BT.mop||BT.t<8||BT.rsv[1].length)return;const E=BT.U.filter(u=>u.team===1&&u.st===0);if(!E.length||E.some(u=>!u.hero))return;
 BT.mop=1;let n=0;for(const g of Object.values(BT.G[0]))if(!g.res&&(g.order==='hold'||g.order==='fallback')&&g.units.some(u=>u.st===0)){g.order='charge';g.wp=null;n++}if(n){btSay('Their line is gone. Your soldiers go for '+E[0].name+'.');btCtl()}}
function btStep(dt){if(BT.over)return;BT.t+=dt;const U=BT.U,W=BT.wall;if(W&&!W.lad[0].up&&BT.t>W.ladT){for(const l of W.lad)l.up=true;btSay('Ladders are against the wall!')}
 BT.aiT-=dt;if(BT.aiT<=0){BT.aiT=.5;btApplyAi(1);if(BT.auto)btApplyAi(0);btMopUp();btMorale();btReinforce()}
 for(const k in BT.skcd)if(BT.skcd[k]>0)BT.skcd[k]-=dt;btDots(dt);if(typeof synField==='function')synField(dt);
 for(const T of BT.G)for(const k in T)grpStep(T[k],dt);for(const u of U)if(u.st<2)unitStep(u,dt);
 for(const p of BT.pr){p.t+=dt;if(p.t>=p.T){p.done=1;btLand(p)}}BT.pr=BT.pr.filter(p=>!p.done);
 for(let i=0;i<U.length;i++){const p=U[i];if(p.st>=2)continue;for(let j=i+1;j<U.length;j++){const q=U[j];if(q.st>=2)continue;const dx=q.x-p.x;if(dx>26||dx<-26)continue;const dy=q.y-p.y,m=(p.r+q.r)*1.02;if(dy>m||dy<-m)continue;const d=Math.hypot(dx,dy)||.01;if(d<m){const k=(m-d)/d*.5,wp=p.boss?.1:q.boss?.9:.5;p.x-=dx*k*2*wp;p.y-=dy*k*2*wp;q.x+=dx*k*2*(1-wp);q.y+=dy*k*2*(1-wp)}}
  p.x=clamp(p.x,5,FW-5);if(p.st===0)p.y=clamp(p.y,5,FH-5);if(W&&!p.gone){const band=3.5,dy=p.y-W.y;if(Math.abs(dy)<band){const inP=(W.gate.open&&Math.abs(p.x-W.gate.x)<W.gate.w/2)||W.lad.some(l=>l.up&&Math.abs(p.x-l.x)<l.w/2);if(!inP)p.y=W.y+(dy>=0?band:-band)}}}
 const a=U.some(u=>u.team===0&&u.st===0)||BT.rsv[0].length,z=U.some(u=>u.team===1&&u.st===0)||BT.rsv[1].length;
 if(BT.t-(BT.lastHit||0)>22&&BT.t-(BT.nag||0)>20&&!BT.spec.watch){BT.nag=BT.t;btSay(BT.wall&&BT.wall.def===0?'They are waiting for their ladders.':'The lines stand and stare. Order an advance, or a charge.')}
 if(!a||!z||BT.t>420){const s=t=>U.filter(u=>u.team===t&&u.st===0).reduce((x,u)=>x+u.str*u.hp/u.mhp,0);btEnd(!!(!z||(a&&z&&s(0)>=s(1)&&!(BT.wall&&BT.wall.def===1))))}}
function btEnd(win,fled){if(BT.over)return;const tally=t=>{const lost={},L=BT.U.filter(u=>u.team===t);for(const u of L)if(!u.hero&&u.st===2)lost[u.tid]=(lost[u.tid]||0)+1;return{lost,down:L.filter(u=>u.id&&u.st===2).map(u=>u.id),n:L.filter(u=>!u.hero).length+BT.rsv[t].length,dead:L.filter(u=>!u.hero&&u.st===2).length,fled:L.filter(u=>!u.hero&&(u.st===1||u.st===3)).length}},me=BT.U.find(u=>u.me);
 BT.over={win};BT.phase='over';BT.res={win,fled:!!fled,t:BT.t,A:tally(0),B:tally(1),me:me?Math.max(0,me.hp/me.mhp):0,meDown:!me||me.st===2,kills:me?me.kills||0:0,ult:!!BT.spec.ult&&!BT.ult};sfx(win?'big':'bad');
 const e=$('btend'),r=BT.res;if(e){e.hidden=false;e.innerHTML=`<h2 class="${win?'':'bad'}">${fled?'Retreat':win?'Victory':'Defeat'}</h2><p>${BT.duel?'':`${r.A.dead?`Yours down: ${r.A.dead} of ${r.A.n}; some may only be wounded.`:(r.A.n?`None of your ${r.A.n} went down.`:'You stood alone.')} Theirs: ${r.B.dead} of ${r.B.n}${r.B.fled?`, ${r.B.fled} fled`:''}.`}</p>`}btCtl();btHud();if(fled)btClose()}
function btClose(){cancelAnimationFrame(BT.raf);if(BT.three)bt3Close();BT.on=false;$('battle').hidden=true;const r=BT.res,d=BT.spec.done;BT.spec=null;BT.U=[];d&&d(r);draw()}
function btFrame(now){if(!BT.on)return;const dt=Math.min(.05,(now-BT.last)/1000);BT.last=now;if(BT.phase==='run'&&(BT.ripeT=(BT.ripeT||0)-dt)<=0){BT.ripeT=1;const e=document.querySelector('#btctl [data-bt=commit] small');if(e){const w=btRipe();if(e.textContent!==w)e.textContent=w}}if(BT.stop>0)BT.stop-=dt;else if(BT.phase==='run'&&!BT.pause){const slow=BT.slowT>0;if(slow){BT.slowT-=dt;if(BT.slowT<=0)btCtl()}for(let i=0;i<(slow?1:BT.speed)&&!BT.over;i++)btStep(slow?dt*.25:dt)}
 for(const u of BT.U)if(u.st===2)u.dt+=dt;if(BT.msgT>0)BT.msgT-=dt;if(BT.shake>0)BT.shake-=dt;BT.fx=BT.fx.filter(f=>(f.t-=dt)>0);BT.hudT=(BT.hudT||0)-dt;if(BT.hudT<=0){BT.hudT=.3;btHud()}
 try{BT.three?bt3Draw(dt):bt2Draw()}catch(e){if(!BT.err){BT.err=1;console.error(e)}}BT.raf=requestAnimationFrame(btFrame)}
/* ---------- flat field (when 3D is unavailable) ---------- */
let btPoint=(px,py)=>{const s=Math.min(BT.vw/FW,BT.vh/FH),ox=(BT.vw-FW*s)/2,oy=(BT.vh-FH*s)/2;return[(px-ox)/s,(py-oy)/s]};
const btProj2=(x,y)=>{const s=Math.min(BT.vw/FW,BT.vh/FH);return[(BT.vw-FW*s)/2+x*s,(BT.vh-FH*s)/2+y*s,s]};
function bt2Draw(){const c=BT.ctx,[ox,oy,s]=btProj2(0,0),A=BT.spec.A.color||'#3fb8ae',B=BT.spec.B.color||'#d9503e',T=BT.terr,W=BT.wall;c.clearRect(0,0,BT.vw,BT.vh);c.save();c.translate(ox,oy);c.scale(s,s);
 c.fillStyle=T.kind==='forest'?'#39502f':T.kind==='hill'?'#5a5a44':T.kind==='ruin'?'#4c4a45':'#4d5e36';c.fillRect(0,0,FW,FH);if(T.hill){const g=c.createRadialGradient(T.hill.x,T.hill.y,5,T.hill.x,T.hill.y,T.hill.rx);g.addColorStop(0,'rgba(255,240,200,.25)');g.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=g;c.fillRect(0,0,FW,FH)}
 for(const t of T.trees){c.fillStyle='rgba(20,48,24,.75)';c.beginPath();c.arc(t.x,t.y,t.r,0,7);c.fill()}for(const k of T.rocks){c.fillStyle='#777';c.beginPath();c.arc(k.x,k.y,k.r,0,7);c.fill()}
 if(BT.phase==='plan'){const[z0,z1]=btZone();c.fillStyle='rgba(242,201,76,.12)';c.fillRect(0,z0-10,FW,z1-z0+30)}
 if(W){c.fillStyle='#8a7d68';c.fillRect(0,W.y-4,FW,8);c.fillStyle=W.gate.open?'#3a2a1a':'#6b4a2a';c.fillRect(W.gate.x-W.gate.w/2,W.y-5,W.gate.w,10);for(const l of W.lad)if(l.up){c.fillStyle='#c9a36a';c.fillRect(l.x-l.w/2,W.y-9,l.w,18)}}
 for(const u of BT.U){if(u.st===3)continue;const col=u.team?B:A;c.globalAlpha=u.st===2?Math.max(.15,.6-u.dt*.1):1;c.fillStyle=u.flash>0?'#fff':col;c.strokeStyle=u.st===1?'#fff':'#14100a';c.lineWidth=1;c.beginPath();
  if(u.hero&&u.img&&u.img.complete&&u.img.naturalWidth){c.save();c.arc(u.x,u.y,u.r,0,7);c.clip();c.drawImage(u.img,u.x-u.r,u.y-u.r,u.r*2,u.r*2.3);c.restore();c.beginPath();c.arc(u.x,u.y,u.r,0,7);c.lineWidth=1.6;c.strokeStyle=col;c.stroke()}
  else{if(u.type==='cav'){c.moveTo(u.x+Math.cos(u.a)*u.r*1.3,u.y+Math.sin(u.a)*u.r*1.3);c.lineTo(u.x+Math.cos(u.a+2.4)*u.r,u.y+Math.sin(u.a+2.4)*u.r);c.lineTo(u.x+Math.cos(u.a-2.4)*u.r,u.y+Math.sin(u.a-2.4)*u.r);c.closePath()}else if(u.type==='arc'||u.type==='mag')c.arc(u.x,u.y,u.r*.85,0,7);else c.rect(u.x-u.r*.8,u.y-u.r*.8,u.r*1.6,u.r*1.6);c.fill();c.stroke()}
  if(u.hero&&u.st<2){c.fillStyle='#14100a';c.fillRect(u.x-u.r,u.y-u.r-5,u.r*2,2.5);c.fillStyle=col;c.fillRect(u.x-u.r,u.y-u.r-5,u.r*2*u.hp/u.mhp,2.5)}}c.globalAlpha=1;
 for(const p of BT.pr){const k=p.t/p.T;c.fillStyle=p.mag?'#c59bff':'#f5e6b8';c.beginPath();c.arc(p.x+(p.tx-p.x)*k,p.y+(p.ty-p.y)*k,p.mag?2.5:1.3,0,7);c.fill()}c.restore();btOverlay(btProj2,0)}
/* labels, numbers and markers shared by both fields. proj(x,y,h) gives screen x,y */
function btOverlay(proj){const c=BT.octx,W=BT.vw,H=BT.vh;c.clearRect(0,0,W,H);c.textAlign='center';
 {const rc=$('btrecam'),want=!!(BT.three&&BT.cam&&BT.cam.free&&BT.phase==='run');if(rc&&rc.hidden===want)rc.hidden=!want}
 /* seen from far off, each group carries a badge: a square for foot, a triangle for bows, a diamond for horse, with how many still stand */
 const placed=[];if(BT.side&&BT.three&&BT.phase==='run'&&!BT.duel)for(const team of[0,1])for(const g of Object.values(BT.G[team])){if(g.k==='hero')continue;const L=g.units.filter(u=>u.st===0&&!u.gone);if(!L.length)continue;let sx=0,sy=0,top=1e9;for(const u of L){const[a,b]=proj(u.x,u.y,2.4);sx+=a;sy+=b;if(b<top)top=b}
   const x=clamp(sx/L.length,16,W-34);let y=clamp(top-12,34,H-14);for(let i=0;i<6&&placed.some(q=>Math.abs(q[0]-x)<36&&Math.abs(q[1]-y)<20);i++)y=y-20<34?y+40:y-20;placed.push([x,y]);const col=(team?BT.spec.B.color:BT.spec.A.color)||(team?'#d9503e':'#3fb8ae'),r=8;c.beginPath();if(g.k==='rng'){c.moveTo(x,y-r);c.lineTo(x+r,y+r*.8);c.lineTo(x-r,y+r*.8)}else if(g.k==='cav'){c.moveTo(x,y-r);c.lineTo(x+r,y);c.lineTo(x,y+r);c.lineTo(x-r,y)}else c.rect(x-r*.85,y-r*.85,r*1.7,r*1.7);c.closePath();
   c.fillStyle=col;c.fill();c.lineWidth=BT.sel===g.id&&!team?2.5:1.5;c.strokeStyle=BT.sel===g.id&&!team?'#f2c94c':'#14100a';c.stroke();c.font='700 11px '+'Alegreya,Georgia,serif';c.lineWidth=3;c.strokeStyle='rgba(20,14,8,.9)';c.strokeText(L.length,x+r+9,y+4);c.fillStyle='#f1e6cc';c.fillText(L.length,x+r+9,y+4)}
 if(BT.phase!=='over')for(const g of Object.values(BT.G[0])){if(!g.n)continue;const sel=BT.sel===g.id,[x,y]=proj(g.ax,g.ay,0);if(sel||BT.phase==='plan'){const L=g.units.filter(u=>u.st===0);let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(const u of L){const[a,b]=proj(u.x,u.y,0);x0=Math.min(x0,a);x1=Math.max(x1,a);y0=Math.min(y0,b);y1=Math.max(y1,b)}
   c.strokeStyle=sel?'#f2c94c':'rgba(241,230,204,.45)';c.lineWidth=sel?2:1;c.setLineDash(sel?[]:[5,4]);c.strokeRect(x0-9,y0-12,x1-x0+18,y1-y0+22);c.setLineDash([]);c.font='700 11px Alegreya,Georgia,serif';c.lineWidth=3;c.strokeStyle='rgba(20,14,8,.9)';const t=`${sqName(g)} · ${g.res?'Reserve':ORD[g.order]}`;c.strokeText(t,(x0+x1)/2,y0-16);c.fillStyle=sel?'#f2c94c':'#f1e6cc';c.fillText(t,(x0+x1)/2,y0-16)}}
 for(const u of BT.U)if(u.hero&&u.st<2){const[x,y]=proj(u.x,u.y,u.boss?5:3.1);c.font='600 11px Alegreya,Georgia,serif';c.lineWidth=3;c.strokeStyle='rgba(20,14,8,.9)';c.strokeText(u.name,x,y-8);c.fillStyle=u.me?'#f2c94c':u.team?'#ffb3a7':'#f1e6cc';c.fillText(u.name,x,y-8);const w=u.boss?54:30;c.fillStyle='#14100a';c.fillRect(x-w/2-1,y-5,w+2,5);c.fillStyle=u.team?'#e0523f':'#6fc46a';c.fillRect(x-w/2,y-4,w*u.hp/u.mhp,3);if(u.mana>0){c.fillStyle='#f2c94c';c.fillRect(x-w/2,y,w*u.mana/100,1.6)}}
 for(const f of BT.fx){if(f.k==='n'){const[x,y]=proj(f.x,f.y,2.2+(.8-f.t)*1.8);c.globalAlpha=Math.min(1,f.t*2.5);c.font='800 13px Alegreya,Georgia,serif';c.lineWidth=3;c.strokeStyle='#14100a';c.strokeText(f.s,x,y);c.fillStyle=f.c;c.fillText(f.s,x,y)}
  else if(f.k==='t'){const[x,y]=proj(f.x,f.y,4.2);c.globalAlpha=Math.min(1,f.t*2);c.font='700 14px Alegreya,Georgia,serif';c.lineWidth=3.5;c.strokeStyle='#14100a';const X=clamp(x,70,W-70);c.strokeText(f.s,X,y);c.fillStyle='#f2c94c';c.fillText(f.s,X,y)}
  else if(f.k==='b'){const[x,y]=proj(f.x,f.y,1.4),[x2,y2]=proj(f.tx,f.ty,1);c.globalAlpha=Math.min(1,f.t*5);c.strokeStyle=f.c;c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.lineTo(x2,y2);c.stroke()}
  else if(f.k==='r'){const k=1-f.t/.6,[x,y]=proj(f.x,f.y,.05),[x2]=proj(f.x+f.R*(.3+.7*k),f.y,.05),[,y3]=proj(f.x,f.y+f.R*(.3+.7*k),.05);c.globalAlpha=Math.min(1,f.t*2.4);c.strokeStyle=f.c;c.lineWidth=2.5;c.beginPath();c.ellipse(x,y,Math.abs(x2-x),Math.max(2,Math.abs(y3-y)),0,0,7);c.stroke()}}c.globalAlpha=1}
