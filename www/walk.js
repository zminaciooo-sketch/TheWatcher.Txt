'use strict';
/* Walking around a town, village or castle.
   Entering a place puts you on its streets. Walk with a drag (a thumbstick appears where you press), the arrow keys or
   WASD, or tap where you want to go. Every building opens the same business its menu entry does, and the people who
   are in the place stand in it and can be walked up to. The menu is still there: the round button, or "Menu".
   Graphics are plain shapes on purpose; the layout of each place is fixed by its id, so it is the same every visit. */
const WK={on:false,site:null,L:null,pl:{x:0,y:0},to:null,goal:null,joy:null,keys:{},N:[],crowd:[],near:null,raf:0,last:0,t:0,cam:{x:0,y:0,z:1},W:0,H:0,el:null};
const WKR=13,WKSPD=200,
 WKB={tavern:['Tavern','#8a5a3a','tavern'],market:['Market','#b08a3c','market'],board:['Job board','#c9b37a','guild'],halls:['Guild halls','#6d7fa8','halls'],arena:['Arena','#9a6a55','arena'],temple:['Temple','#b9b3a2','temple'],
  hall:["Lord's hall",'#7d6aa0','hall'],keep:['The keep','#7d6aa0','hall'],alley:['Back alleys','#3a3340','alley'],inn:['Inn','#7a6a4a',''],yard:['Training yard','#9a8a66','arena'],barracks:['Barracks','#6f6a5c',''],
  green:['Village green','#6f9a52',''],granary:['Granary','#a58a52',''],fields:['Fields','#b9a94e','!harvest'],gate:['Road out','#5c4a33','!leave']},
 WKVERB={tavern:'Go into the tavern',market:'Browse the market',board:'Read the job board',halls:'Visit the guild halls',arena:'Go to the arena',temple:'Enter the temple',hall:"Enter the lord's hall",keep:'Enter the keep',alley:'Slip into the alleys',inn:'Ask at the inn',
  yard:'Go to the training yard',barracks:'Go to the barracks',green:'See to business on the green',granary:'Ask at the granary',fields:'Work the fields',gate:'Leave'};
function wkHash(s){let h=2166136261;for(const c of String(s)){h^=c.charCodeAt(0);h=Math.imul(h,16777619)}return h>>>0}
/* the plan of a place: solid buildings with a door, open grounds you stand in, and houses that are only in the way */
function wkLayout(s){const r=mulberry(wkHash(s.id)||1),R=(a,b)=>a+r()*(b-a),B=[],roads=[],k=s.kind;let W,H,spawn;
 const put=(id,x,y,w,h,side,open)=>{const b={id,n:WKB[id][0],col:WKB[id][1],x:x-w/2,y:y-h/2,w,h,open:!!open};b.door=open?{x,y}:side==='b'?{x,y:y+h/2+16}:side==='t'?{x,y:y-h/2-16}:side==='l'?{x:x-w/2-16,y}:{x:x+w/2+16,y};B.push(b);return b};
 if(k==='town'){W=1700;H=1060;roads.push([0,485,W,70],[815,150,70,H-150]);
  put('hall',850,150,300,150,'b');put('tavern',470,360,210,130,'b');put('market',1230,380,250,140,'',1);put('board',985,440,40,22,'b');put('alley',1570,300,170,120,'',1);
  put('arena',250,730,260,190,'t');put('halls',560,700,230,140,'t');put('inn',1150,700,200,130,'t');put('temple',1480,720,190,180,'t');put('gate',850,H-26,150,40,'',1);spawn={x:850,y:H-110}}
 else if(k==='castle'){W=1300;H=900;roads.push([615,200,70,H-200],[250,520,800,60]);put('keep',650,190,340,190,'b');put('yard',300,640,290,180,'',1);put('barracks',1000,660,240,150,'t');put('gate',650,H-26,150,40,'',1);spawn={x:650,y:H-110}}
 else{W=1200;H=800;roads.push([565,300,70,H-300],[200,400,800,56]);put('green',600,400,210,150,'',1);put('granary',300,250,150,110,'b');put('fields',950,180,330,200,'',1);put('gate',600,H-26,150,40,'',1);spawn={x:600,y:H-110}}
 /* ordinary houses, wherever there is room off the roads */
 const hit=(a,b,m)=>a.x<b.x+b.w+m&&a.x+a.w+m>b.x&&a.y<b.y+b.h+m&&a.y+a.h+m>b.y,rd=roads.map(([x,y,w,h])=>({x,y,w,h}));
 for(let i=0,n=0;i<220&&n<(k==='town'?16:k==='castle'?5:9);i++){const h={id:'',n:'',col:['#6b5a48','#74624c','#5f5346'][Math.floor(r()*3)],w:R(80,130),h:R(70,110),open:false};h.x=R(50,W-50-h.w);h.y=R(60,H-150-h.h);
  if(B.some(b=>hit(h,b,34))||rd.some(q=>hit(h,q,10)))continue;B.push(h);n++}
 return{W,H,B,roads,spawn,wall:k!=='village',ground:k==='village'?'#51683a':k==='castle'?'#5b564d':'#5d5444',road:k==='village'?'#8a7550':'#8a7f6c'}}
function wkPeople(s){const p=S.p,m=me(),L=WK.L,r=mulberry(wkHash(s.id+'p')||1),N=[],hallB=L.B.find(b=>b.id==='hall'||b.id==='keep'),spots=L.roads.flatMap(([x,y,w,h])=>[[x+w*.2,y+h/2],[x+w*.5,y+h/2],[x+w*.8,y+h/2]]),
  here=alive().filter(c=>c!==m&&!c.cal&&nearMe(c)&&!p.party.includes(c.id)).sort((a,z)=>power(z)-power(a)).slice(0,12),lords=parties().filter(q=>q.k==='lord'&&q.in===s.id).map(q=>C(q.lead)).filter(Boolean);
 const add=(c,hx,hy,lord)=>{if(N.some(n=>n.id===c.id))return;const v=rel(m,c),f=F(c.fac);N.push({id:c.id,n:c.name.split(' ')[0],hx,hy,x:hx,y:hy,tx:hx,ty:hy,w:r()*3,col:f?f.color:'#b9b0a8',ring:['kin','spouse','lover'].includes(v.t)||v.v>25?'#e2b64f':v.v<-20?'#e0564b':lord?'#c9a0ff':'',lord})};
 for(const c of lords)add(c,hallB?hallB.door.x+(r()-.5)*120:L.W/2,hallB?hallB.door.y+20+r()*30:200,1);
 for(const c of here){const q=spots[Math.floor(r()*spots.length)]||[L.W/2,L.H/2];add(c,clamp(q[0]+(r()-.5)*160,40,L.W-40),clamp(q[1]+(r()-.5)*50,40,L.H-60))}
 WK.N=N;WK.crowd=Array.from({length:s.kind==='town'?10:5},()=>{const q=spots[Math.floor(r()*spots.length)];return{x:q[0],y:q[1],tx:q[0],ty:q[1],w:r()*4}});
 WK.pals=p.party.map(C).filter(c=>c&&c.alive).map((c,i)=>({id:c.id,n:c.name.split(' ')[0],x:WK.pl.x-20*(i+1),y:WK.pl.y+14}))}
/* can this place be walked? Not when its gates are shut against you or you are besieging it */
function wkCan(s){if(!s||!['town','village','castle'].includes(s.kind)||!S.p||S.p.jail>0||S.camp.mysg)return false;const f=siteFac(s);return!(f&&facHostile(f.id)&&s.kind!=='village')}
/* every way into a place comes through here */
function siteOpen(id){const s=site(id);if(!s)return;if(WK.on&&WK.site===id)return open({k:'site',id});if(wkCan(s)&&META.set.walk!==0)return wkOpen(id);open({k:'site',id})}
function wkDom(){if(WK.el)return;const d=document.createElement('div');d.id='walk';d.hidden=true;
 d.innerHTML=`<canvas id="wkcv"></canvas><div id="wktop"><span id="wkname"></span><button data-a="wk" data-x="menu">Menu</button><button data-a="wk" data-x="leave">Leave</button></div><button id="wkact" data-a="wk" data-x="act" hidden></button><div id="wkhint"></div>`;
 document.body.appendChild(d);WK.el=d;const cv=d.querySelector('canvas');
 const st=document.createElement('style');st.textContent=`#walk{position:fixed;z-index:5;background:#15100a;overflow:hidden;touch-action:none}#walk[hidden]{display:none}#wkcv{position:absolute;inset:0;width:100%;height:100%}
#wktop{position:absolute;left:8px;right:8px;top:8px;display:flex;gap:6px;align-items:center;pointer-events:none}#wkname{flex:1;font:700 calc(15px*var(--ts)) var(--head,serif);color:var(--ink);text-shadow:0 1px 3px #000,0 0 8px #000;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}#wkname small{font:400 calc(12.5px*var(--ts)) var(--ui,sans-serif);color:var(--dim);margin-left:6px}
#wktop button{pointer-events:auto;min-height:40px;padding:4px 12px;font-size:calc(14px*var(--ts))}#wkact{position:absolute;right:12px;bottom:14px;min-height:54px;padding:8px 18px;max-width:60%;background:var(--sys);color:#231505;font-weight:700;border-color:#f3d98a}#wkact small{display:block;font-weight:400;color:#4a3a22}
#wkhint{position:absolute;left:10px;bottom:10px;font:calc(12.5px*var(--ts)) var(--ui,sans-serif);color:#fff9;text-shadow:0 1px 2px #000;pointer-events:none;max-width:38%}`;document.head.appendChild(st);
 let down=null;const pt=e=>{const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]};
 cv.addEventListener('pointerdown',e=>{const[x,y]=pt(e);down={x,y,t:performance.now(),id:e.pointerId,joy:false};try{cv.setPointerCapture(e.pointerId)}catch(_){}});
 cv.addEventListener('pointermove',e=>{if(!down||e.pointerId!==down.id)return;const[x,y]=pt(e),dx=x-down.x,dy=y-down.y,d=Math.hypot(dx,dy);if(!down.joy&&d>14){down.joy=true;WK.to=null;WK.goal=null}if(down.joy){const k=Math.min(1,d/55);WK.joy={ox:down.x,oy:down.y,dx:dx/(d||1)*k,dy:dy/(d||1)*k}}});
 const up=e=>{if(!down||e.pointerId!==down.id)return;const[x,y]=pt(e);if(!down.joy&&e.type==='pointerup')wkTap(x,y);down=null;WK.joy=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 const key=(e,v)=>{if(!WK.on||UI.sheets.length||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const k={ArrowUp:'u',w:'u',W:'u',ArrowDown:'d',s:'d',S:'d',ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r'}[e.key];if(k){WK.keys[k]=v;if(v){WK.to=null;WK.goal=null}e.preventDefault()}else if(v&&(e.key==='e'||e.key==='E'||e.key==='Enter')&&WK.near)wkUse(WK.near)};
 window.addEventListener('keydown',e=>key(e,1));window.addEventListener('keyup',e=>key(e,0));window.addEventListener('resize',()=>{WK.W=0})}
function wkOpen(id){const s=site(id);if(!s)return;wkDom();const same=WK.site===id&&WK.L;WK.site=id;if(!same){WK.L=wkLayout(s);WK.pl={x:WK.L.spawn.x,y:WK.L.spawn.y}}WK.to=null;WK.goal=null;WK.joy=null;WK.keys={};WK.near=null;wkPeople(s);
 const f=siteFac(s);WK.el.querySelector('#wkname').innerHTML=`${esc(s.n)}<small>${s.kind}${f?' of the '+esc(f.name):''}</small>`;WK.el.querySelector('#wkhint').textContent='Drag to walk, or tap where you want to go';
 WK.on=true;WK.el.hidden=false;WK.W=0;WK.last=performance.now();UI.sheets=[];cancelAnimationFrame(WK.raf);WK.raf=requestAnimationFrame(wkFrame);draw()}
function wkClose(){WK.on=false;cancelAnimationFrame(WK.raf);if(WK.el)WK.el.hidden=true;if(typeof MV!=='undefined')MV.dirty=true;if(S&&S.me&&UI.view==='game')draw()}
const wkPaused=()=>UI.sheets.length>0||busy()||(typeof BT!=='undefined'&&BT.on)||(typeof SV!=='undefined'&&SV.on);
function wkFrame(now){if(!WK.on)return;WK.raf=requestAnimationFrame(wkFrame);const dt=Math.min(.05,(now-WK.last)/1000);WK.last=now;
 if(!S||!S.me||!S.p||S.over||S.camp.pp.in!==WK.site||UI.view!=='game')return wkClose();wkFit();if(!wkPaused())wkStep(dt);wkDraw()}
/* the walk view sits over the map, so the side menu stays in reach */
function wkFit(){const w=$('mapwrap'),r=w?w.getBoundingClientRect():{left:0,top:0,width:innerWidth,height:innerHeight},st=WK.el.style;if(WK.W===r.width&&WK.H===r.height&&WK.rx===r.left&&WK.ry===r.top)return;
 st.left=r.left+'px';st.top=r.top+'px';st.width=r.width+'px';st.height=r.height+'px';WK.W=r.width;WK.H=r.height;WK.rx=r.left;WK.ry=r.top;const cv=WK.el.querySelector('canvas'),dpr=Math.min(2,devicePixelRatio||1);cv.width=Math.round(r.width*dpr);cv.height=Math.round(r.height*dpr);WK.dpr=dpr;WK.cam.z=clamp(r.height/600,.45,1.5)}
function wkSolid(x,y){const L=WK.L;if(x<WKR+(L.wall?22:4)||y<WKR+(L.wall?22:4)||x>L.W-WKR-(L.wall?22:4)||y>L.H-WKR-4)return true;for(const b of L.B)if(!b.open&&x>b.x-WKR&&x<b.x+b.w+WKR&&y>b.y-WKR&&y<b.y+b.h+WKR)return true;return false}
function wkMove(o,dx,dy){if(!wkSolid(o.x+dx,o.y))o.x+=dx;if(!wkSolid(o.x,o.y+dy))o.y+=dy}
function wkStep(dt){const P=WK.pl,K=WK.keys,L=WK.L;WK.t+=dt;let vx=(K.r?1:0)-(K.l?1:0),vy=(K.d?1:0)-(K.u?1:0);
 if(WK.joy){vx=WK.joy.dx;vy=WK.joy.dy}else if(vx||vy){const d=Math.hypot(vx,vy);vx/=d;vy/=d}
 else if(WK.to){const dx=WK.to.x-P.x,dy=WK.to.y-P.y,d=Math.hypot(dx,dy);if(d<8){WK.to=null;if(WK.goal){const g=WK.goal;WK.goal=null;wkUse(g)}}else{vx=dx/d;vy=dy/d}}
 if(vx||vy){const x0=P.x,y0=P.y;wkMove(P,vx*WKSPD*dt,vy*WKSPD*dt);if(WK.to){WK.stuck=Math.hypot(P.x-x0,P.y-y0)<WKSPD*dt*.2?(WK.stuck||0)+dt:0;if(WK.stuck>.6){WK.to=null;WK.stuck=0;const g=WK.goal;WK.goal=null;if(g&&wkDist(g)<70)wkUse(g)}}WK.el.querySelector('#wkhint').textContent=''}
 /* people keep to a small patch of their own; companions keep up with you */
 for(const n of[...WK.N,...WK.crowd]){n.w-=dt;if(n.w<=0){n.w=2+Math.random()*4;const hx=n.hx??n.x,hy=n.hy??n.y,R=n.hx!==undefined?50:140;n.tx=clamp(hx+(Math.random()-.5)*R*2,30,L.W-30);n.ty=clamp(hy+(Math.random()-.5)*R,30,L.H-60)}const dx=n.tx-n.x,dy=n.ty-n.y,d=Math.hypot(dx,dy);if(d>3&&!(n.id&&Math.hypot(n.x-P.x,n.y-P.y)<46))wkMove(n,dx/d*34*dt,dy/d*34*dt)}
 let lead=P;for(const c of WK.pals||[]){const dx=lead.x-c.x,dy=lead.y-c.y,d=Math.hypot(dx,dy);if(d>34){c.x+=dx/d*Math.min(d-34,WKSPD*1.1*dt);c.y+=dy/d*Math.min(d-34,WKSPD*1.1*dt)}lead=c}
 /* what is in reach */
 let best=null,bd=1e9;for(const b of L.B){if(!b.id)continue;const d=b.open?(P.x>b.x&&P.x<b.x+b.w&&P.y>b.y&&P.y<b.y+b.h?0:1e9):Math.hypot(b.door.x-P.x,b.door.y-P.y)-30;if(d<24&&d<bd){bd=d;best={b}}}
 for(const n of WK.N){const d=Math.hypot(n.x-P.x,n.y-P.y)-34;if(d<16&&d<=bd){bd=d;best={n}}}
 WK.near=best;const cx=WK.W/WK.cam.z,cy=WK.H/WK.cam.z;WK.cam.x=cx>=L.W?(L.W-cx)/2:clamp(P.x-cx/2,0,L.W-cx);WK.cam.y=cy>=L.H?(L.H-cy)/2:clamp(P.y-cy/2,0,L.H-cy)}
const wkDist=g=>{const P=WK.pl,q=g.n||g.b.door;return Math.hypot(q.x-P.x,q.y-P.y)};
function wkTap(sx,sy){if(wkPaused())return;const z=WK.cam.z,x=sx/z+WK.cam.x,y=sy/z+WK.cam.y,L=WK.L;
 const n=WK.N.find(n=>Math.hypot(n.x-x,n.y-y)<30);if(n){WK.goal={n};WK.to={x:n.x,y:n.y+30};return}
 const b=L.B.find(b=>b.id&&x>b.x-8&&x<b.x+b.w+8&&y>b.y-8&&y<b.y+b.h+8);if(b){WK.goal={b};WK.to={x:b.door.x,y:b.door.y};return}
 WK.goal=null;WK.to={x:clamp(x,20,L.W-20),y:clamp(y,20,L.H-20)}}
/* doing what a building or a person is for */
function wkUse(g){if(wkPaused())return;if(g.n){WK.to=null;return A.open(g.n.id)}const act=WKB[g.b.id][2];WK.to=null;
 if(act==='!leave')return wkClose();if(act==='!harvest')return lifeAct('harvest');open({k:'site',id:WK.site,t:act,wk:act?1:0})}
function wkLabel(g){if(g.n){const c=C(g.n.id);return`Talk to ${esc(g.n.n)}<small>${c?esc(CLS[c.cls]?.n||'')+(g.n.lord?' · lord':''):''}</small>`}return esc(WKVERB[g.b.id])}
function wkDraw(){const cv=WK.el.querySelector('canvas'),g=cv.getContext('2d'),L=WK.L,z=WK.cam.z*WK.dpr,P=WK.pl;g.setTransform(1,0,0,1,0,0);g.fillStyle='#1b1610';g.fillRect(0,0,cv.width,cv.height);g.setTransform(z,0,0,z,-WK.cam.x*z,-WK.cam.y*z);
 g.fillStyle=L.ground;g.fillRect(0,0,L.W,L.H);g.fillStyle=L.road;for(const[x,y,w,h]of L.roads)g.fillRect(x,y,w,h);
 if(L.wall){g.strokeStyle='#3c352c';g.lineWidth=22;g.strokeRect(11,11,L.W-22,L.H-22)}
 g.textAlign='center';g.textBaseline='middle';
 for(const b of L.B){const hot=WK.near&&WK.near.b===b;if(b.open){g.fillStyle=b.col+'66';g.fillRect(b.x,b.y,b.w,b.h);g.strokeStyle=hot?'#f3d98a':b.col;g.lineWidth=hot?4:2;g.setLineDash([10,7]);g.strokeRect(b.x,b.y,b.w,b.h);g.setLineDash([])}
  else{g.fillStyle='#0006';g.fillRect(b.x+6,b.y+8,b.w,b.h);g.fillStyle=b.col;g.fillRect(b.x,b.y,b.w,b.h);g.strokeStyle=hot?'#f3d98a':'#0008';g.lineWidth=hot?4:2;g.strokeRect(b.x,b.y,b.w,b.h);if(b.id){g.fillStyle='#f3d98a';g.beginPath();g.arc(b.door.x,b.door.y-(b.door.y>b.y+b.h?12:b.door.y<b.y?-12:0),7,0,7);g.fill()}}
  if(b.id){g.font='700 17px sans-serif';g.lineWidth=4;g.strokeStyle='#000b';g.strokeText(b.n,b.x+b.w/2,b.y+b.h/2);g.fillStyle='#fff';g.fillText(b.n,b.x+b.w/2,b.y+b.h/2)}}
 const dot=(x,y,r,col,ring)=>{g.fillStyle='#0005';g.beginPath();g.ellipse(x,y+r*.8,r,r*.45,0,0,7);g.fill();g.fillStyle=col;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.lineWidth=ring?3.5:1.5;g.strokeStyle=ring||'#000a';g.stroke()},
  name=(t,x,y,col)=>{g.font='600 13px sans-serif';g.lineWidth=3;g.strokeStyle='#000c';g.strokeText(t,x,y);g.fillStyle=col||'#fff';g.fillText(t,x,y)};
 for(const c of WK.crowd)dot(c.x,c.y,8,'#8a8377');
 for(const n of WK.N){dot(n.x,n.y,12,n.col,n.ring);name(n.n,n.x,n.y-22,WK.near&&WK.near.n===n?'#f3d98a':'#fff')}
 for(const c of WK.pals||[]){dot(c.x,c.y,11,'#86ece4');name(c.n,c.x,c.y-21,'#bff')}
 if(WK.to){g.strokeStyle='#f3d98a';g.lineWidth=2;g.beginPath();g.arc(WK.to.x,WK.to.y,9+Math.sin(WK.t*6)*2,0,7);g.stroke()}
 dot(P.x,P.y,WKR,'#f3d98a','#fff');name('You',P.x,P.y-24,'#f3d98a');
 if(WK.joy){g.setTransform(WK.dpr,0,0,WK.dpr,0,0);g.strokeStyle='#fff6';g.lineWidth=2;g.beginPath();g.arc(WK.joy.ox,WK.joy.oy,55,0,7);g.stroke();g.fillStyle='#fff5';g.beginPath();g.arc(WK.joy.ox+WK.joy.dx*55,WK.joy.oy+WK.joy.dy*55,22,0,7);g.fill()}
 const a=WK.el.querySelector('#wkact'),show=WK.near&&!wkPaused(),key=show?(WK.near.n?WK.near.n.id:WK.near.b.id):'';if(a.dataset.k!==key){a.dataset.k=key;a.hidden=!show;if(show)a.innerHTML=wkLabel(WK.near)}}
Object.assign(A,{wk(x){if(!WK.on)return;if(x==='menu')return open({k:'site',id:WK.site});if(x==='leave')return wkClose();if(x==='act'&&WK.near)return wkUse(WK.near)},
 walkset(){META.set.walk=META.set.walk===0?1:0;saveMeta();keepSheet()}});
