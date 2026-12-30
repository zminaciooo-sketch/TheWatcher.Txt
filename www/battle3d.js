'use strict';
/* ---------- the 3D battlefield (three.js). battle.js falls back to a flat field if this throws ----------
   Soldiers are jointed low-poly figures built here from boxes: legs, torso with a tabard, arms, head, a helmet by
   rank, shield and weapon. Every part is one InstancedMesh, so a whole army is about thirty draw calls.
   There are no shadow maps: each figure stands on a soft blob, which is far cheaper on a phone. */
const B3K=20,B3PAL={plain:['#7d8a4a','#5f7038','#b7c4cf','#cfd6d8'],forest:['#4f6a38','#3a5229','#8fa3a0','#b4c2bd'],hill:['#8a8558','#6d6a48','#b9b6a8','#d6d0c0'],ruin:['#6a6458','#4f4a44','#8d86a0','#b3a9bd'],siege:['#7a6e4e','#5d5540','#a9a59a','#cfc8b6'],arena:['#b59a6a','#94794c','#c9b9a0','#e6dcc6']};
let B3Q=1.5; /* pixel-ratio budget. Drops by itself when frames run long, and stays down for later battles */
const B3SLEEVE=['#9a8a6a','#9a8a6a','#7a5636','#8d939b','#8d939b','#c4cad2'],B3LEG=['#5a4a38','#5a4a38','#4e4034','#6e7379','#6e7379','#aab0b8'],B3SKIN=['#ecc3a3','#dba77e','#c98f63','#f6d2b8','#a8703f'],B3HAIR=['#3a2a1c','#6b4a2a','#1e1a18','#a8824a','#8a8a86'],B3COAT=['#5a3d28','#3a2a20','#8a6a4a','#c9c2b8','#2a2422'];
/* merge parts into one geometry with a grey or rgb multiplier per part (it multiplies the instance colour) */
function gMerge(T,parts){const pos=[],nor=[],col=[];for(const pt of parts){const[g0,c0]=Array.isArray(pt)?pt:[pt,1],c=Array.isArray(c0)?c0:[c0,c0,c0],g=g0.index?g0.toNonIndexed():g0,P=g.attributes.position.array,N=g.attributes.normal.array;
  for(let i=0;i<P.length;i++){pos.push(P[i]);nor.push(N[i])}for(let i=0;i<P.length/3;i++)col.push(c[0],c[1],c[2])}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));g.setAttribute('color',new T.Float32BufferAttribute(col,3));return g}
function b3Geo(T){
 const box=(w,h,d,x=0,y=0,z=0,rx=0,rz=0)=>{const b=new T.BoxGeometry(w,h,d);if(rx)b.rotateX(rx);if(rz)b.rotateZ(rz);b.translate(x,y,z);return b},
  cyl=(rt,rb,h,n,x=0,y=0,z=0,sz=1)=>{const c=new T.CylinderGeometry(rt,rb,h,n);c.scale(1,1,sz);c.translate(x,y,z);return c},
  cone=(r,h,n,x=0,y=0,z=0,rx=0,rz=0)=>{const c=new T.ConeGeometry(r,h,n);if(rx)c.rotateX(rx);if(rz)c.rotateZ(rz);c.translate(x,y,z);return c},
  dome=(r,ws,hs,th,x=0,y=0,z=0)=>{const s=new T.SphereGeometry(r,ws,hs,0,6.2832,0,th);s.translate(x,y,z);return s},M=p=>gMerge(T,p);
 const kite=new T.Shape();kite.moveTo(-.17,.2);kite.lineTo(.17,.2);kite.lineTo(.17,0);kite.lineTo(0,-.27);kite.lineTo(-.17,0);kite.closePath();const kiteG=new T.ExtrudeGeometry(kite,{depth:.04,bevelEnabled:false});
 const bow=new T.TorusGeometry(.27,.017,4,9,Math.PI);bow.rotateZ(-Math.PI/2);bow.rotateY(-Math.PI/2);
 const HY=.86; /* head height */
 return{
  /* a person. Pivots: leg at the hip, arm at the shoulder */
  leg:M([[box(.13,.2,.15,0,-.1,0),1],[box(.14,.13,.19,0,-.255,.02),.5]]),
  torso:M([[cyl(.2,.17,.34,6,0,.5,0,.74),1],[cyl(.19,.235,.13,6,0,.305,0,.78),.84],[cyl(.19,.19,.05,6,0,.37,0,.8),.32],[box(.1,.2,.02,0,.53,.142),1.55]]),
  arm:M([[box(.1,.2,.11,0,-.08,0),1],[box(.095,.12,.105,0,-.24,0),.72]]),
  pauld:M([[box(.17,.09,.18,-.25,.665,0),1],[box(.17,.09,.18,.25,.665,0),1]]),
  head:M([[new T.SphereGeometry(.16,7,5).translate(0,HY,0),1],[box(.036,.05,.02,-.06,HY+.012,.148),.14],[box(.036,.05,.02,.06,HY+.012,.148),.14]]),
  hair:M([[dome(.176,7,3,1.5,0,HY+.005,-.008),1],[box(.26,.14,.1,0,HY-.05,-.12),1]]),
  /* parts only named characters wear, so that they look like themselves */
  hairL:M([[dome(.178,7,3,1.5,0,HY+.005,-.008),1],[box(.29,.38,.1,0,HY-.17,-.125),.92],[box(.05,.2,.12,-.15,HY-.1,-.03),.88],[box(.05,.2,.12,.15,HY-.1,-.03),.88]]),
  tail:M([[dome(.176,7,3,1.5,0,HY+.005,-.008),1],[box(.08,.08,.08,0,HY+.03,-.19),.8],[box(.075,.36,.075,0,HY-.17,-.24,.22),.92]]),
  bun:M([[dome(.176,7,3,1.5,0,HY+.005,-.008),1],[new T.SphereGeometry(.085,6,5).translate(0,HY+.17,-.07),.88]]),
  beard:M([[box(.2,.1,.07,0,HY-.115,.105),1],[box(.12,.07,.06,0,HY-.185,.11),.9]]),
  crown:M([[cyl(.13,.14,.045,8,0,HY+.145,0),1],...[0,1,2,3,4,5].map(i=>[cone(.02,.06,4,Math.cos(i*1.047)*.125,HY+.195,Math.sin(i*1.047)*.125),1.15])]),
  horns:M([[cone(.045,.26,5,-.15,HY+.2,0,0,.5),1],[cone(.045,.26,5,.15,HY+.2,0,0,-.5),1]]),
  halo:M([[new T.TorusGeometry(.15,.018,4,12).rotateX(Math.PI/2).translate(0,HY+.3,0),1]]),
  dagger:M([[box(.04,.25,.014,0,.21,0),1],[box(.1,.026,.034,0,.08,0),.6],[box(.032,.08,.032,0,.03,0),.3]]),
  hood:M([[dome(.186,7,3,1.42,0,HY+.012,-.015),1],[cone(.11,.2,5,0,HY+.03,-.2,-1.9),.9],[cyl(.2,.24,.1,6,0,HY-.2,0,.8),.85]]),
  helm1:M([[dome(.18,8,3,1.45,0,HY+.01,0),1],[cyl(.25,.25,.028,8,0,HY+.03,0),.82]]),
  helm2:M([[dome(.182,8,3,1.6,0,HY+.01,0),1],[box(.035,.15,.03,0,HY-.02,.168),.8],[cyl(.19,.22,.14,7,0,HY-.13,-.02,.9),.62],[cone(.04,.09,5,0,HY+.22,0),.9]]),
  helm3:M([[cyl(.172,.184,.25,7,0,HY,0),1],[cyl(.09,.172,.06,7,0,HY+.155,0),.9],[box(.2,.028,.03,0,HY+.03,.16),.12],[box(.03,.16,.03,0,HY-.03,.168),.7]]),
  plume:M([[box(.045,.16,.24,0,HY+.27,-.03),1],[box(.045,.1,.1,0,HY+.2,-.17),.85]]),
  hat:M([[cyl(.27,.27,.025,8,0,HY+.09,0),.8],[cone(.17,.34,6,0,HY+.27,-.02,-.18),1]]),
  robe:M([[cyl(.15,.25,.38,6,0,.19,0,.85),1],[cyl(.25,.26,.03,6,0,.015,0,.85),1.5]]),
  cape:M([[box(.38,.52,.03,0,.4,-.17,.16),1],[box(.4,.06,.2,0,.67,-.07),.8]]),
  quiver:M([[box(.085,.28,.085,.07,.55,-.17,0,.35),1],[box(.07,.06,.07,-.005,.71,-.17,0,.35),2.2]]),
  shieldR:M([[cyl(.215,.215,.04,8).rotateX(Math.PI/2),1],[box(.42,.075,.046),1.55],[new T.SphereGeometry(.06,6,4).translate(0,0,.03),.5]]),
  shieldK:M([[kiteG.translate(0,0,-.02),1],[box(.07,.4,.046,0,-.01,.002),1.55],[box(.34,.06,.046,0,.12,.002),1.55]]),
  sword:M([[box(.048,.46,.016,0,.33,0),1],[box(.16,.032,.04,0,.085,0),.62],[box(.036,.1,.036,0,.03,0),.3]]),
  spear:M([[box(.03,1.45,.03,0,.38,0),1],[cone(.045,.17,4,0,1.18,0),[1.9,2,2.2]]]),
  bow:M([[bow,1],[box(.007,.54,.007),2]]),
  staff:M([[box(.036,1.22,.036,0,.3,0),1],[box(.1,.03,.1,0,.9,0),1.2]]),
  orb:M([[new T.SphereGeometry(.075,6,5),1]]),
  /* a horse: the body, four separate legs, and a cloth in the rider's colours */
  horse:M([[box(.34,.36,.92,0,.72,0),1],[box(.33,.36,.2,0,.76,.46),.96],[box(.2,.44,.22,0,1.02,.54,.6),1],[box(.17,.2,.36,0,1.22,.78,.4),.95],[box(.19,.1,.14,0,1.15,.96,.4),.7],
   [box(.04,.1,.04,-.06,1.39,.66),.8],[box(.04,.1,.04,.06,1.39,.66),.8],[box(.05,.42,.1,0,1.12,.44,.6),.36],[box(.07,.42,.07,0,.66,-.52,-.35),.36]]),
  hleg:M([[box(.1,.32,.1,0,-.16,0),1],[box(.08,.2,.08,0,-.41,0),.86],[box(.1,.06,.11,0,-.53,.01),.28]]),
  cloth:M([[box(.385,.3,.6,0,.74,-.03),1],[box(.37,.28,.05,0,.7,.58),1],[box(.39,.06,.61,0,.6,-.03),1.5],[box(.3,.07,.3,0,.92,-.02),.4]]),
  /* a beast of the gates */
  beast:M([[box(.42,.38,.72,0,.5,0),1],[box(.48,.32,.36,0,.7,.2),1.12],[box(.3,.27,.3,0,.58,.54),1.05],[box(.27,.08,.26,0,.42,.56),.6],
   [cone(.045,.24,4,-.13,.82,.5,.5,.5),4],[cone(.045,.24,4,.13,.82,.5,.5,-.5),4],[cone(.06,.16,4,0,.92,.2),.55],[cone(.06,.16,4,0,.78,-.08),.55],[cone(.05,.13,4,0,.72,-.28),.55],[box(.08,.08,.34,0,.48,-.5,.5),.8],
   [box(.13,.36,.13,-.15,.18,.26),.85],[box(.13,.36,.13,.15,.18,.26),.85],[box(.13,.36,.13,-.15,.18,-.26),.85],[box(.13,.36,.13,.15,.18,-.26),.85]]),
  eyes:M([[box(.05,.03,.02,-.08,.63,.695),1],[box(.05,.03,.02,.08,.63,.695),1]])}}
function bt3Init(cv,W,H,dpr){const T=THREE,r=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});r.setPixelRatio(Math.min(dpr,B3Q));r.setSize(W,H,false);
 const kind=BT.wall?'siege':BT.duel?'arena':BT.terr.kind,pal=B3PAL[kind]||B3PAL.plain,sc=new T.Scene(),rs=mulberry(77);
 /* sky: a short gradient that ends in the fog colour, so the far ground melts into it */
 {const s=document.createElement('canvas');s.width=4;s.height=128;const g=s.getContext('2d'),gr=g.createLinearGradient(0,0,0,128);gr.addColorStop(0,'#8fb1cf');gr.addColorStop(.55,pal[3]);gr.addColorStop(1,pal[2]);g.fillStyle=gr;g.fillRect(0,0,4,128);sc.background=new T.CanvasTexture(s)}
 sc.fog=new T.Fog(pal[2],44,118);const cam=new T.PerspectiveCamera(40,W/H,.5,260);
 sc.add(new T.HemisphereLight('#fff3da','#6d6a52',.82));const sun=new T.DirectionalLight('#fff0d2',.5);sun.position.set(-14,30,16);sc.add(sun);
 /* ground */
 const gc=document.createElement('canvas');gc.width=512;gc.height=744;const g=gc.getContext('2d');g.fillStyle=pal[0];g.fillRect(0,0,512,744);
 for(let i=0;i<2600;i++){g.fillStyle=`rgba(${rs()<.5?'255,246,210':'24,30,10'},${rs()*.06})`;g.beginPath();g.arc(rs()*512,rs()*744,2+rs()*11,0,7);g.fill()}
 for(let i=0;i<60;i++){g.fillStyle=pal[1];g.globalAlpha=.25;g.beginPath();g.ellipse(rs()*512,rs()*744,20+rs()*50,10+rs()*26,rs()*3,0,7);g.fill()}g.globalAlpha=1;
 if(kind!=='arena'&&kind!=='siege'){g.lineCap='round';for(let i=0;i<1500;i++){const x=rs()*512,y=rs()*744,l=2+rs()*3.5;g.strokeStyle=`rgba(${rs()<.5?'30,44,16':'226,232,150'},${.1+rs()*.16})`;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+(rs()-.5)*2,y-l);g.stroke()}}
 if(BT.duel){g.strokeStyle='rgba(60,40,20,.6)';g.lineWidth=5;g.beginPath();g.arc(256,372,150,0,7);g.stroke()}
 /* painted ground, if the art pack has one. It may arrive after the field is built, so it repaints the texture when it loads */
 const gt=new T.CanvasTexture(gc),paintArt=im=>{g.globalAlpha=.92;g.drawImage(im,0,0,512,744);g.globalAlpha=1;gt.needsUpdate=true};
 const art=artImg('battle/'+kind,paintArt);if(art)paintArt(art);gt.anisotropy=4;const gw=FW/B3K,gh=FH/B3K,geo=new T.PlaneGeometry(gw,gh,44,64);geo.rotateX(-Math.PI/2);const P=geo.attributes.position;for(let i=0;i<P.count;i++)P.setY(i,btH(P.getX(i)*B3K+FW/2,P.getZ(i)*B3K+FH/2));geo.computeVertexNormals();
 sc.add(new T.Mesh(geo,new T.MeshLambertMaterial({map:gt})));
 const apron=new T.Mesh(new T.PlaneGeometry(260,260),new T.MeshLambertMaterial({color:new T.Color(pal[0]).multiplyScalar(.94)}));apron.rotation.x=-Math.PI/2;apron.position.y=-.03;sc.add(apron);
 const zone=new T.Mesh(new T.PlaneGeometry(gw,1),new T.MeshBasicMaterial({color:'#f2c94c',transparent:true,opacity:.24,depthWrite:false}));zone.rotation.x=-Math.PI/2;sc.add(zone);
 /* soft blob shadows: one texture, drawn flat under everything that stands */
 const bc=document.createElement('canvas');bc.width=bc.height=64;{const x=bc.getContext('2d'),gr=x.createRadialGradient(32,32,2,32,32,31);gr.addColorStop(0,'rgba(0,0,0,.9)');gr.addColorStop(.55,'rgba(0,0,0,.5)');gr.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=gr;x.fillRect(0,0,64,64)}
 const blobG=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),blobM=()=>new T.MeshBasicMaterial({map:new T.CanvasTexture(bc),transparent:true,opacity:.42,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3,fog:true});
 const o=new T.Object3D(),col=new T.Color(),W2=x=>(x-FW/2)/B3K;
 /* trees, rocks, grass */
 const TL=[];for(const t of BT.terr.trees){const n=Math.round(t.r*t.r/150);for(let i=0;i<n;i++){const a=rs()*6.28,d=Math.sqrt(rs())*t.r;TL.push([t.x+Math.cos(a)*d,t.y+Math.sin(a)*d,.5+rs()*.4])}}
 for(let i=0;i<46;i++){const side=rs()<.5?-1:1;TL.push([FW/2+side*(FW/2+14+rs()*150),rs()*FH*1.2-FH*.1,1+rs()*.9])}for(let i=0;i<30;i++)TL.push([rs()*FW*1.6-FW*.3,-20-rs()*240,1.1+rs()])
 const still=[];/* [x,z,y,size] of static blobs */
 if(TL.length&&kind!=='arena'){const lm=o2=>new T.MeshLambertMaterial(Object.assign({flatShading:true},o2)),treeG=gMerge(T,[[new T.ConeGeometry(.8,1.5,6).translate(0,1.55,0),1],[new T.ConeGeometry(.62,1.3,6).translate(0,2.3,0),1.12],[new T.ConeGeometry(.42,1.1,6).translate(0,3,0),1.26]]),
   cone=new T.InstancedMesh(treeG,lm({vertexColors:true}),TL.length),trunk=new T.InstancedMesh(new T.CylinderGeometry(.12,.17,.9,5).translate(0,.45,0),lm({color:'#4a3524'}),TL.length);
  TL.forEach(([x,y,s],i)=>{const h=btH(x,y);o.position.set(W2(x),h,(y-FH/2)/B3K);o.scale.setScalar(s);o.rotation.set(0,rs()*6,0);o.updateMatrix();cone.setMatrixAt(i,o.matrix);trunk.setMatrixAt(i,o.matrix);cone.setColorAt(i,kind==='ruin'?col.setHSL(.25+rs()*.05,.2,.24+rs()*.08):col.setHSL(.27+rs()*.06,.4,.24+rs()*.1));still.push([W2(x),(y-FH/2)/B3K,h,2.3*s])});sc.add(cone,trunk)}
 for(const k of BT.terr.rocks){const m=new T.Mesh(new T.DodecahedronGeometry(k.r/B3K*.9,0),new T.MeshLambertMaterial({color:'#8a847a',flatShading:true}));m.position.set(W2(k.x),k.r/B3K*.4,(k.y-FH/2)/B3K);m.rotation.set(rs()*3,rs()*3,0);sc.add(m);still.push([W2(k.x),(k.y-FH/2)/B3K,0,k.r/B3K*2.6])}
 if(kind!=='arena'){const n=kind==='siege'?80:220,tuft=new T.InstancedMesh(new T.ConeGeometry(.04,.17,3).translate(0,.085,0),new T.MeshLambertMaterial({flatShading:true}),n);
  for(let i=0;i<n;i++){const x=rs()*FW,y=rs()*FH,fl=rs()<.12;o.position.set(W2(x),btH(x,y),(y-FH/2)/B3K);o.scale.set(.7+rs()*.8,fl?.5:.6+rs()*1.1,.7+rs()*.8);o.rotation.set(0,rs()*6,0);o.updateMatrix();tuft.setMatrixAt(i,o.matrix);tuft.setColorAt(i,fl?col.set(['#e8d36a','#d8d8e8','#c7708a'][i%3]):col.set(pal[0]).offsetHSL(0,.04,-.07+rs()*.1))}sc.add(tuft)}
 /* walls */
 let gate=null,lad=[];if(BT.wall){const Wl=BT.wall,z=(Wl.y-FH/2)/B3K,stone=new T.MeshLambertMaterial({color:'#a89d88',flatShading:true}),dark=new T.MeshLambertMaterial({color:'#8d826f',flatShading:true}),hgt=1.5+Wl.lvl*.45,gx=W2(Wl.gate.x),gwid=Wl.gate.w/B3K;
  for(const[x0,x1]of[[-gw/2-4,gx-gwid/2],[gx+gwid/2,gw/2+4]]){const m=new T.Mesh(new T.BoxGeometry(x1-x0,hgt,.55),stone);m.position.set((x0+x1)/2,hgt/2,z);sc.add(m);const ft=new T.Mesh(new T.BoxGeometry(x1-x0,.3,.75),dark);ft.position.set((x0+x1)/2,.15,z);sc.add(ft);
   const n=Math.floor((x1-x0)/.8),cr=new T.InstancedMesh(new T.BoxGeometry(.4,.35,.6),stone,Math.max(1,n));for(let i=0;i<n;i++){o.position.set(x0+.3+i*.8,hgt+.17,z);o.scale.setScalar(1);o.rotation.set(0,0,0);o.updateMatrix();cr.setMatrixAt(i,o.matrix)}sc.add(cr);still.push([(x0+x1)/2,z+.5,0,0,x1-x0])}
  for(const s of[-1,1]){const tw=new T.Mesh(new T.BoxGeometry(1,hgt+1.3,1.1),stone);tw.position.set(gx+s*(gwid/2+.5),(hgt+1.3)/2,z);sc.add(tw);const cap2=new T.Mesh(new T.ConeGeometry(.85,.9,4),new T.MeshLambertMaterial({color:'#7a4a3a',flatShading:true}));cap2.position.set(gx+s*(gwid/2+.5),hgt+1.75,z);cap2.rotation.y=Math.PI/4;sc.add(cap2)}
  gate=new T.Mesh(new T.BoxGeometry(gwid,hgt*.85,.3),new T.MeshLambertMaterial({color:'#5b4028'}));gate.position.set(gx,hgt*.42,z);sc.add(gate);
  for(const l of Wl.lad){const m=new T.Mesh(new T.BoxGeometry(l.w/B3K,.08,hgt*1.5),new T.MeshLambertMaterial({color:'#b08a52'}));m.position.set(W2(l.x),hgt*.55,z+(Wl.def?1:-1)*.7);m.rotation.x=(Wl.def?-1:1)*.95;m.visible=false;sc.add(m);lad.push(m)}}
 /* banners at each end */
 for(const[t,c]of[[0,BT.spec.A.color||'#3fb8ae'],[1,BT.spec.B.color||'#d9503e']])for(const sx of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.07,.07,4.6,6),new T.MeshLambertMaterial({color:'#3a2a1c'}));p.position.set(sx*(gw/2+.6),2.3,(t?-1:1)*(gh/2-1));sc.add(p);const f=new T.Mesh(new T.PlaneGeometry(1.5,1),new T.MeshLambertMaterial({color:c,side:T.DoubleSide}));f.position.set(sx*(gw/2+.6)-sx*.8,4,(t?-1:1)*(gh/2-1));sc.add(f);still.push([sx*(gw/2+.6),(t?-1:1)*(gh/2-1),0,.8])}
 if(still.length){const sb=new T.InstancedMesh(blobG,blobM(),still.length);still.forEach(([x,z,y,s,len],i)=>{o.position.set(x,y+.025,z);o.rotation.set(0,0,0);if(len)o.scale.set(len,1,1.6);else o.scale.setScalar(s);o.updateMatrix();sb.setMatrixAt(i,o.matrix)});sb.renderOrder=1;sc.add(sb)}
 /* instanced figures */
 const cap=BT.U.length+BT.rsv[0].length+BT.rsv[1].length+2,GEO=b3Geo(T),
  lam=new T.MeshLambertMaterial({vertexColors:true,flatShading:true}),metal=new T.MeshPhongMaterial({vertexColors:true,flatShading:true,shininess:70,specular:'#8a8a80'}),
  mk=(geo,m,per=1)=>{const im=new T.InstancedMesh(geo,m,cap*per);im.per=per;im.nn=0;im.frustumCulled=false;im.instanceMatrix.setUsage(T.DynamicDrawUsage);sc.add(im);return im};
 const M={};for(const k in GEO)M[k]=mk(GEO[k],k==='orb'||k==='eyes'?new T.MeshBasicMaterial({color:'#ffffff'}):/helm|sword|pauld|dagger|crown/.test(k)?metal:k==='halo'?new T.MeshBasicMaterial({color:'#ffffff'}):lam,k==='leg'||k==='arm'||k==='dagger'?2:k==='hleg'?4:1);
 const zero=new T.Matrix4().makeScale(0,0,0),white=new T.Color('#fff');for(const k in M){for(let i=0;i<cap*M[k].per;i++){M[k].setMatrixAt(i,zero);M[k].setColorAt(i,white)}M[k].count=0}
 const blob=new T.InstancedMesh(blobG,blobM(),cap);blob.frustumCulled=false;blob.renderOrder=1;for(let i=0;i<cap;i++)blob.setMatrixAt(i,zero);sc.add(blob);
 const arrows=new T.InstancedMesh(new T.BoxGeometry(.025,.025,.5),new T.MeshBasicMaterial({color:'#f3e7c4'}),90),bolts=new T.InstancedMesh(new T.SphereGeometry(.14,6,5),new T.MeshBasicMaterial({color:'#ffffff'}),40);arrows.frustumCulled=bolts.frustumCulled=false;sc.add(arrows,bolts);
 /* dust, sparks and other small bursts */
 const puff=new T.InstancedMesh(new T.IcosahedronGeometry(.1,0),new T.MeshLambertMaterial({flatShading:true,transparent:true,opacity:.85}),140);puff.frustumCulled=false;puff.count=0;puff.setColorAt(0,white);sc.add(puff);
 BT.three={r,sc,cam,T,M,cap,n:0,zone,gate,lad,arrows,bolts,blob,puff,pt:[],sun,ray:new T.Raycaster(),plane:new T.Plane(new T.Vector3(0,1,0),0),v:new T.Vector3(),o:new T.Object3D(),p:new T.Object3D(),m:new T.Matrix4(),ma:new T.Matrix4(),c:new T.Color(),zero,W,H,dpr,time:0,ft:16,fn:0,last:performance.now(),dust:kind==='arena'?'#cdb58a':'#b9a47c'};
 BT.cam={tx:FW/2,ty:BT.duel?FH/2:FH*.7,zoom:BT.duel?.42:.6,pitch:1.02,free:false};for(const u of BT.U)bt3Add(u);
 btPoint=(px,py)=>{const t=BT.three;if(!t)return[-99,-99];t.ray.setFromCamera({x:px/BT.vw*2-1,y:-(py/BT.vh*2-1)},t.cam);const p=t.ray.ray.intersectPlane(t.plane,new T.Vector3());return p?[p.x*B3K+FW/2,p.z*B3K+FH/2]:[-99,-99]}}
function bt3Size(W,H,dpr){const t=BT.three;t.dpr=dpr;t.r.setPixelRatio(Math.min(dpr,B3Q));t.r.setSize(W,H,false);t.cam.aspect=W/H;t.cam.updateProjectionMatrix()}
/* what a unit wears and carries, decided once */
/* a named character is dressed from who they are: their hair, skin, build and outfit, and for the player what is equipped */
const B3ARM={Plate:['#c4cad2','#aab0b8',1],'Scale Coat':['#8d939b','#6e7379',1],Chainmail:['#8d939b','#6e7379',0],Leathers:['#7a5636','#4e4034',0],'Shadow Wrap':['#2e2a36','#24212b',0]};
function b3Hero(u,c){const L=c.look,k={},eq=eqOf(c)||{},wn=eq.w?eq.w.b||eq.w.n:'',an=eq.a?eq.a.b||eq.a.n:'',ty=u.type,H=u.h3={};
 let hc=okHex(L.hair)?L.hair:'#4a3626';if(c.age>58&&!L.ageless)hc=mix(hc,'#d9d9de',clamp((c.age-58)/24,0,.85));H.hair=hc;H.skin=okHex(L.skin)?L.skin:'#dba77e';
 H.fit=okHex(L.fitc)?L.fitc:(S.facs[c.fac]?.color||null);H.wr=eq.w?eq.w.r:-1;
 /* what is in the hand: a ranged fighter keeps bow or staff, anyone else shows the blade they carry */
 const w=ty==='arc'?'bow':ty==='mag'?'staff':/Spear|Glaive/.test(wn)?'spear':/Dagger|Fan/.test(wn)?'dagger':/Staff/.test(wn)?'staff':'sword';k[w]=1;if(w==='bow'||/Bow/.test(wn))k.quiver=1;if(w==='sword'&&u.role==='tank')k.shieldK=1;
 /* armour: the piece worn, or else the outfit they were born into */
 const ak=Object.keys(B3ARM).find(n=>an.includes(n)),A=ak?B3ARM[ak]:L.fit==='armor'?B3ARM.Plate:null;
 if(A){H.arm=A[0];H.leg=A[1];if(A[2])k.pauld=1}else{H.arm=H.fit?dark(H.fit,.25):'#9a8a6a';H.leg=L.fit==='rags'?'#6f665c':'#4e4034'}
 if(an.includes('Battle Robe')||(!ak&&(L.fit==='robe'||L.fit==='gown'))||ty==='mag')k.robe=1;if(ak==='Shadow Wrap'||L.fit==='cloak'||L.fit==='coat'||u.me)k.cape=1;
 /* head */
 if(L.head==='hood')k.hood=1;else{const hb=L.hb,bald=L.hf==='bald';if(['long','wavy','mane','cascade'].includes(hb))k.hairL=1;else if(['ponytail','braid','twin'].includes(hb))k.tail=1;else if(hb==='bun')k.bun=1;else if(!bald)k.hair=1;
  if(L.head==='hat')k.hat=1;else if(L.head==='crown'||L.head==='circlet')k.crown=1;else if(/horns/.test(L.head||''))k.horns=1;else if(L.head==='halo')k.halo=1}
 if(L.beard==='full'||L.beard==='goatee')k.beard=1;
 const b=L.b||{};H.w=clamp(1+((b.sho||40)-40)/160+((b.mus||30)-30)/500+((b.fat||20)-20)/400,.88,1.2);H.h=clamp(1+((b.h??40)-40)/400,.9,1.12);H.demon=L.head==='demonhorns';return k}
function b3Kit(u){const ty=u.type,t=Math.min(5,u.tier||1),h=u.hero,k={};if(ty==='mon')return k;
 if(h&&!u.boss&&u.id&&typeof C==='function'){const c=C(u.id);if(c&&c.look)try{return b3Hero(u,c)}catch(e){console.warn(e);u.h3=null}}
 if(ty==='mag'){k.hat=k.robe=k.staff=1}else if(ty==='arc'){k.hood=k.bow=k.quiver=1}
 else if(ty==='cav'&&!h){k[t>=4?'helm3':'helm2']=1;k.shieldK=k.lance=1;if(t>=4)k.plume=1;if(t>=3)k.pauld=1;if(t>=5)k.cape=1}
 else if(ty==='spr'){if(t<2)k.hair=1;else k[t>=4?'helm2':'helm1']=1;if(t>=2)k.shieldR=1;k.spear=1;if(t>=4)k.pauld=1}
 else{k[t>=4?'helm3':t===3?'helm2':'helm1']=1;k[t>=3?'shieldK':'shieldR']=1;k.sword=1;if(t>=3)k.pauld=1;if(t>=5)k.plume=1}
 if(h){k.cape=1;if(k.helm1||k.helm2||k.helm3){delete k.helm1;delete k.helm2;k.helm3=k.plume=k.pauld=1}}return k}
function bt3Add(u){const t=BT.three,T=t.T;if(t.n>=t.cap)return;u.i3=t.n++;const tc=new T.Color(u.team?(BT.spec.B.color||'#d9503e'):(BT.spec.A.color||'#3fb8ae')),c=t.c,i=u.i3,M=t.M,ty=u.type,tier=Math.min(5,u.tier||1),K=u.k3=b3Kit(u),P3=u.p3={},set=(k,v,j=0)=>{if(P3[k]!==undefined)M[k].setColorAt(P3[k]+j,typeof v==='number'?c.setHex(v):c.set(v))};
 /* each figure takes a slot only in the parts it uses, so nothing is drawn for what it does not carry */
 for(const k of ty==='mon'?['beast','eyes']:['torso','head','arm',...(K.robe?[]:['leg']),...(ty==='cav'&&!u.hero?['horse','hleg','cloth']:[]),...Object.keys(K).map(n=>n==='lance'?'spear':n),...(K.staff?['orb']:[])]){const im=M[k];if(P3[k]===undefined){P3[k]=im.nn;im.nn+=im.per;im.count=im.nn}}
 u.c3=tc.clone().lerp(new T.Color(ty==='mag'?'#d9c8ff':'#ffffff'),ty==='mag'?.2:tier*.03).getHex();u.s3=u.boss?3.3:u.hero?1.5:ty==='mon'?.95+tier*.14:1.22;u.a3=u.a;
 const dk=tc.clone().multiplyScalar(.72).getHex(),sl=u.hero?'#c4cad2':B3SLEEVE[tier],steel=tier>=5||u.hero?'#e8c860':tier>=3?'#c9ced6':'#9a9da2';
 set('torso',u.c3);set('robe',dk);set('cape',dk);set('plume',u.hero?'#f4efe0':u.c3);set('hood',dk);set('hat',dk);set('cloth',u.c3);set('shieldR',u.c3);set('shieldK',u.c3);
 for(let j=0;j<2;j++){set('arm',ty==='mag'||ty==='arc'?dk:sl,j);set('leg',u.hero?'#6e7379':B3LEG[tier],j)}
 set('head',B3SKIN[u.idx%5]);set('hair',B3HAIR[(u.idx*7)%5]);{const helm=u.hero?steel:new T.Color(steel).lerp(tc,.5).getHex();/* cycle 74: seen from above a soldier is mostly helmet, and plain steel made both sides the same grey */for(const k of['helm1','helm2','helm3'])set(k,helm);set('pauld',steel)}set('sword','#e2e6ea');set('spear','#8a6a44');set('staff','#6b4a2a');set('bow','#7a5632');set('quiver','#6b4a30');
 set('orb',u.team?'#ff8a5c':'#c59bff');const coat=B3COAT[u.idx%5];set('horse',coat);for(let j=0;j<4;j++)set('hleg',coat,j);
 u.b3=u.boss?0x6a3048:u.tid==='m2'?0x8a4a30:u.tid==='m5'?0x8a8a74:0x5a4470;set('beast',u.b3);set('eyes',u.boss?'#ff5a3c':'#ffd24a');
 if(u.h3){const H=u.h3,wc=H.wr>=2&&typeof RARC!=='undefined'?mix('#e2e6ea',RARC[H.wr],.55):'#e2e6ea';if(H.fit)u.c3=new T.Color(H.fit).getHex();set('torso',u.c3);set('robe',H.fit?dark(H.fit,.22):dk);set('head',H.skin);
  for(const k of['hair','hairL','tail','bun','beard'])set(k,H.hair);set('hood',H.fit?dark(H.fit,.4):dk);set('hat',H.fit?dark(H.fit,.4):dk);set('crown','#e8c860');set('horns',H.demon?'#5a2630':'#e6dcc6');set('halo','#fff0b0');
  for(let j=0;j<2;j++){set('arm',H.arm,j);set('leg',H.leg,j);set('dagger',wc,j)}set('sword',wc);set('pauld',H.arm);if(H.wr>=2)set('orb',RARC[H.wr]);if(H.wr>=3){set('spear',mix('#8a6a44',RARC[H.wr],.4));set('bow',mix('#7a5632',RARC[H.wr],.4));set('staff',mix('#6b4a2a',RARC[H.wr],.4))}}
 for(const k in M)if(M[k].instanceColor)M[k].instanceColor.needsUpdate=true;
 if(u.hero&&u.img){const tex=new T.Texture(u.img);const up=()=>{tex.needsUpdate=true};if(u.img.complete&&u.img.naturalWidth)up();else u.img.addEventListener('load',up);const sp=new T.Sprite(new T.SpriteMaterial({map:tex,depthWrite:false}));const s=u.boss?3:1.25;sp.scale.set(s,s*1.17,1);t.sc.add(sp);u.sp=sp;
  const ring=new T.Mesh(new T.RingGeometry(u.r/B3K*1.1,u.r/B3K*1.45,24),new T.MeshBasicMaterial({color:u.me?'#f2c94c':tc,side:T.DoubleSide,transparent:true,opacity:.9}));ring.rotation.x=-Math.PI/2;t.sc.add(ring);u.ring=ring}}
function b3Puff(x,y,z,n,c,sp=1,up=1){const t=BT.three;if(!t)return;for(let i=0;i<n&&t.pt.length<140;i++){const a=Math.random()*6.28,v=(.3+Math.random()*.9)*sp;t.pt.push({x,y,z,vx:Math.cos(a)*v,vy:(.5+Math.random()*1.2)*up,vz:Math.sin(a)*v,t:0,T:.35+Math.random()*.4,s:.5+Math.random()*.9,c})}}
/* keyframe helper: value at q in 0..1 across evenly spaced keys */
const b3Key=(q,K)=>{const f=clamp(q,0,1)*(K.length-1),i=Math.min(K.length-2,Math.floor(f)),k=f-i,e=k*k*(3-2*k);return K[i]+(K[i+1]-K[i])*e};
function bt3Draw(dt){const t=BT.three,{cam,M,o,p,m,ma,T}=t,C=BT.cam,W=BT.vw,H=BT.vh;t.time+=dt;
 /* keep the frame rate: if frames run long for a while, lower the resolution a step */
 {const now=performance.now(),ms=now-t.last;t.last=now;if(ms<200){t.ft+=(ms-t.ft)*.05;if(++t.fn>120&&t.ft>25&&B3Q>1){B3Q=Math.max(1,B3Q-.25);t.fn=0;t.ft=16;t.r.setPixelRatio(Math.min(t.dpr,B3Q))}}}
 /* camera */
 if(BT.phase==='run'&&!C.free&&!BT.duel&&!BT.side){const L=BT.U.filter(u=>u.st===0);if(L.length){const ys=L.map(u=>u.y),cy=(Math.min(...ys)+Math.max(...ys))/2;C.ty+=(clamp(cy+30,150,FH-120)-C.ty)*Math.min(1,dt*.8);const xs=L.map(u=>u.x);C.tx+=(clamp((Math.min(...xs)+Math.max(...xs))/2,FW*.3,FW*.7)-C.tx)*Math.min(1,dt*.6)}}
 /* on a wide screen the field is seen from the side: your line on the left, theirs on the right, and the view
    pulls back just far enough to keep both in sight (director's branch, Vision item 7) */
 const side=BT.side=!BT.duel&&W>H*1.25;if(side&&!C.free){const L=BT.U.filter(u=>u.st<2&&!u.gone&&!u.hid);let y0=FH*.5,y1=FH*.5,x0=FW*.5,x1=FW*.5;
   if(BT.phase==='plan'){y0=40;y1=FH-40;x0=30;x1=FW-30}else if(L.length){y0=1e9;y1=-1e9;x0=1e9;x1=-1e9;for(const u of L){if(u.y<y0)y0=u.y;if(u.y>y1)y1=u.y;if(u.x<x0)x0=u.x;if(u.x>x1)x1=u.x}}
   const zy=(y1-y0+150)/(FH*1.02),zx=((x1-x0)/B3K+7)*Math.sin(C.pitch)*cam.aspect/(FH/B3K*1.02),z=clamp(Math.max(zy,zx),.4,1.05),k=Math.min(1,dt*(BT.phase==='plan'?3:.9));
   C.zoom+=(z-C.zoom)*k;C.ty+=((y0+y1)/2-C.ty)*k;C.tx+=(clamp((x0+x1)/2,FW*.35,FW*.65)-C.tx)*k}
 const pitch=BT.phase==='plan'?1.05:side?.92:.8;C.pitch+=(pitch-C.pitch)*Math.min(1,dt*2);const need=((side?FH:FW)/B3K*1.02)/(2*Math.tan(.349)*cam.aspect),d=Math.min(need,62)*C.zoom,tx=(C.tx-FW/2)/B3K,tz=(C.ty-FH/2)/B3K,sk=BT.shake>0&&META.set.shake?Math.min(.3,BT.shake):0,sh=sk?(Math.random()-.5)*sk*1.2:0,sv=sk?(Math.random()-.5)*sk*.8:0;
 if(side)cam.position.set(tx+Math.cos(C.pitch)*d,Math.sin(C.pitch)*d+sv,tz+sh);else cam.position.set(tx+sh,Math.sin(C.pitch)*d+sv,tz+Math.cos(C.pitch)*d);cam.lookAt(side?tx:tx+sh,0,side?tz+sh:tz);
 const[z0,z1]=btZone();t.zone.visible=BT.phase==='plan';t.zone.position.set(0,.03,((z0+z1)/2-FH/2)/B3K);t.zone.scale.set(1,(z1-z0+20)/B3K,1);
 if(t.gate){const g=BT.wall.gate;t.gate.visible=!g.open;if(g.flash>0){g.flash-=dt;t.gate.material.emissive.setRGB(.5,.4,.3)}else t.gate.material.emissive.setRGB(0,0,0);t.lad.forEach((l,i)=>l.visible=BT.wall.lad[i].up)}
 /* figures. put() places a part in the figure's frame; kid() places one in the frame of the last arm */
 const put=(mesh,i,x,y,z,rx,ry,rz,s)=>{p.position.set(x,y,z);p.rotation.set(rx||0,ry||0,rz||0);p.scale.setScalar(s||1);p.updateMatrix();m.multiplyMatrices(o.matrix,p.matrix);mesh.setMatrixAt(i,m)},
  kid=(mesh,i,x,y,z,rx,ry,rz,sx,sy)=>{p.position.set(x,y,z);p.rotation.set(rx||0,ry||0,rz||0);p.scale.set(sx||1,sy||1,sx||1);p.updateMatrix();m.multiplyMatrices(ma,p.matrix);mesh.setMatrixAt(i,m)},run=BT.phase==='run'&&!BT.pause;
 for(const u of BT.U){const i=u.i3;if(i===undefined||u.hid)continue;const wx=(u.x-FW/2)/B3K,wz=(u.y-FH/2)/B3K,h=btH(u.x,u.y),ty=u.type,cav=ty==='cav'&&!u.hero,mon=ty==='mon',K=u.k3,P=u.p3;
  for(const k in P){const im=M[k];for(let j=0;j<im.per;j++)im.setMatrixAt(P[k]+j,t.zero)}
  if(u.st===3||(u.st===2&&u.dt>40)){u.hid=1;t.blob.setMatrixAt(i,t.zero);if(u.sp)u.sp.visible=false;if(u.ring)u.ring.visible=false;continue}
  const dead=u.st===2,flee=u.st===1,k=dead?Math.min(1,u.dt/.45):0,kk=k*k,mv=u.mv&&!dead,ph=u.walk,sn=Math.sin(ph),s=u.s3,sink=dead&&u.dt>32?(u.dt-32)/8*.5:0;
  /* turn smoothly rather than snapping */
  {let da=u.a-u.a3;da=Math.atan2(Math.sin(da),Math.cos(da));u.a3+=da*Math.min(1,dt*12)}
  if(dead&&!u.d3){u.d3=1;b3Puff(wx,h+.2,wz,5,t.dust,.8,.7)}
  if(u.flash>0&&!u.f3&&!dead){u.f3=1;b3Puff(wx,h+.7*s,wz,mon?3:2,mon?'#c7b0e8':'#fff3c4',1.3,1.2)}else if(u.flash<=0)u.f3=0;
  if(run&&mv&&(cav||mon||u.boss)&&Math.random()<dt*(cav?7:4))b3Puff(wx,h+.05,wz,1,t.dust,.4,.5);
  const q=u.swing>0?1-u.swing/.3:1,sw=u.swing>0?Math.sin(q*Math.PI):0,hit=u.flash>0&&!dead?u.flash/.14:0,bob=mv?Math.abs(sn)*(cav?.07:.035):Math.sin(t.time*2+u.idx)*.008,lunge=sw*.09;
  o.position.set(wx+Math.cos(u.a3)*lunge,h+bob-kk*.05-sink,wz+Math.sin(u.a3)*lunge);o.rotation.order='YXZ';o.rotation.set(-kk*1.5+(mv?(cav?.06:flee?.3:.14):0)-hit*.18,Math.PI/2-u.a3,dead?.35*((u.idx%2)*2-1)*kk:0);if(u.h3)o.scale.set(s*u.h3.w,s*u.h3.h,s*u.h3.w);else o.scale.setScalar(s);o.updateMatrix();
  const col=u.flash>0&&!dead?0xffffff:dead?0x5a5048:flee?0xd9d2c0:u.c3;if(u.lc!==col){u.lc=col;if(!mon){M.torso.setColorAt(P.torso,t.c.setHex(col));M.torso.instanceColor.needsUpdate=true}else{M.beast.setColorAt(P.beast,t.c.setHex(u.flash>0&&!dead?0xffffff:dead?0x2a2428:u.b3));M.beast.instanceColor.needsUpdate=true}
   if(dead){for(const n of['shieldR','shieldK','cloth','plume','cape'])if(P[n]!==undefined){M[n].setColorAt(P[n],t.c.setHex(0x5a5048));M[n].instanceColor.needsUpdate=true}}}
  const bs=(mon?1.5:cav?1.9:.95)*s*(dead?1.25:1);p.position.set(wx,h+.03,wz);p.rotation.set(0,0,0);p.scale.set(bs,1,bs*(cav?1.3:1));p.updateMatrix();t.blob.setMatrixAt(i,sink>.3?t.zero:p.matrix);
  if(mon){put(M.beast,P.beast,0,mv?Math.abs(Math.sin(ph*.5))*.05:0,0,sw*-.3+(mv?Math.sin(ph*.5)*.05:0));if(!dead)put(M.eyes,P.eyes,0,mv?Math.abs(Math.sin(ph*.5))*.05:0,0,sw*-.3)}
  else{const ry=cav?.56:0,stride=mv?sn*(flee?1.05:.8):0;
   if(cav){const rock=mv?Math.sin(ph)*.05:0,hl=mv?Math.sin(ph)*.75:0;put(M.horse,P.horse,0,0,0,rock);put(M.cloth,P.cloth,0,0,0,rock);
    put(M.hleg,P.hleg,-.11,.57,.36,-hl);put(M.hleg,P.hleg+1,.11,.57,.36,hl*.8);put(M.hleg,P.hleg+2,-.11,.57,-.34,hl);put(M.hleg,P.hleg+3,.11,.57,-.34,-hl*.8)}
   /* legs */
   if(K.robe)put(M.robe,P.robe,0,ry,0,stride*.08);else if(cav){put(M.leg,P.leg,-.2,ry+.36,.04,-.5,0,-.42);put(M.leg,P.leg+1,.2,ry+.36,.04,-.5,0,.42)}
   else{put(M.leg,P.leg,-.09,.33,0,-stride);put(M.leg,P.leg+1,.09,.33,0,stride)}
   put(M.torso,P.torso,0,ry,0,sw*.12);put(M.head,P.head,0,ry,0,sw*.1);
   for(const n of['hair','hairL','tail','bun','beard','crown','horns','halo','hood','hat','helm1','helm2','helm3','plume'])if(K[n])put(M[n],P[n],0,ry,0,sw*.1);
   if(K.pauld)put(M.pauld,P.pauld,0,ry,0,sw*.12);if(K.cape)put(M.cape,P.cape,0,ry,0,mv?.25+sn*.06:.02);if(K.quiver)put(M.quiver,P.quiver,0,ry,0);
   const armed=!dead&&!flee,sy=ry+.64;
   /* left arm: shield, bow, or swinging free */
   let la=mv?stride*.7:0;if(flee)la=-2.7+sn*.5;else if(K.bow&&armed)la=-1.45;else if((K.shieldR||K.shieldK)&&armed)la=-.75;else if(K.dagger&&armed)la=-.9+sw*.5;
   put(M.arm,P.arm,-.25,sy,0,la,0,flee?-.3:-.08);
   if(armed){const sm=K.shieldK?M.shieldK:K.shieldR?M.shieldR:null;if(sm)put(sm,K.shieldK?P.shieldK:P.shieldR,cav?-.3:-.25,ry+.5,cav?.12:.19,0,cav?-.9:-.28,0);if(K.bow)put(M.bow,P.bow,-.2,ry+.6,.33+sw*.02,0,.12,0);if(K.dagger)put(M.dagger,P.dagger+1,-.26,ry+.42,.2,1.35-sw*.4,0,0)}
   /* right arm and what it holds */
   let ra=mv?-stride*.7:0,al=0,ext=0;
   if(flee)ra=-2.7-sn*.5;
   else if(K.sword||K.dagger){ra=b3Key(q,[-.45,-2.5,-1.05,-.45]);al=b3Key(q,[.55,-.5,1.5,.55])}
   else if(K.spear){const level=u.tgt||sw>0;ra=level?-.75-sw*.3:-.3;al=level?1.42:0;ext=sw*.34}
   else if(K.lance){const level=u.cg>.15||sw>0||(mv&&u.tgt);ra=level?-.5:-.25;al=level?1.5:.06;ext=sw*.3}
   else if(K.bow){ra=-1.25+sw*.5}else if(K.staff){ra=-.5-sw*1.1;al=.12+sw*.5}
   p.position.set(.25,sy,0);p.rotation.set(ra,0,flee?.3:.08);p.scale.setScalar(1);p.updateMatrix();ma.multiplyMatrices(o.matrix,p.matrix);M.arm.setMatrixAt(P.arm+1,ma);
   if(armed){const wr=al-ra;if(K.sword)kid(M.sword,P.sword,0,-.27,.03,wr);else if(K.dagger)kid(M.dagger,P.dagger,0,-.27,.03,wr);else if(K.spear)kid(M.spear,P.spear,0,-.27,.03,wr,0,0,1,1);else if(K.lance)kid(M.spear,P.spear,0,-.27,.03,wr,0,0,1.15,1.3);
    else if(K.staff){kid(M.staff,P.staff,0,-.27,.03,wr);p.position.set(0,-.27,.03);p.rotation.set(wr,0,0);p.scale.setScalar(1);p.updateMatrix();m.multiplyMatrices(ma,p.matrix);ma.copy(m);kid(M.orb,P.orb,0,1.0,0,0,0,0,1+sw*1.3,1+sw*1.3)}
    if(ext&&(K.spear||K.lance)){/* thrust: slide the shaft along itself */p.position.set(0,-.27,.03);p.rotation.set(wr,0,0);p.scale.set(K.lance?1.15:1,K.lance?1.3:1,K.lance?1.15:1);p.updateMatrix();m.multiplyMatrices(ma,p.matrix);p.position.set(0,ext,0);p.rotation.set(0,0,0);p.scale.setScalar(1);p.updateMatrix();m.multiply(p.matrix);M.spear.setMatrixAt(P.spear,m)}}}
  if(u.sp){u.sp.visible=!dead;u.sp.position.set(wx,h+(u.boss?4.6:2.6)+bob,wz);if(!u.boss){/* cycle 75: in a small fight the camera comes close and the portrait hid the fight; it shrinks with the distance and never grows */const k=Math.max(.5,Math.min(1,t.cam.position.distanceTo(u.sp.position)/20)),sz=1.25*k;u.sp.scale.set(sz,sz*1.17,1);u.sp.position.y=h+1.95+sz*.6+bob}u.ring.visible=!dead;u.ring.position.set(wx,h+.04,wz)}}
 for(const k in M)M[k].instanceMatrix.needsUpdate=true;t.blob.instanceMatrix.needsUpdate=true;
 /* missiles */
 let ai=0,bi=0;for(const q of BT.pr){const f=q.t/q.T,x=q.x+(q.tx-q.x)*f,y=q.y+(q.ty-q.y)*f,hh=1+Math.sin(f*Math.PI)*Math.min(3,q.d0/60);o.position.set((x-FW/2)/B3K,hh,(y-FH/2)/B3K);o.rotation.order='YXZ';o.rotation.set(-Math.cos(f*Math.PI)*.5,Math.PI/2-Math.atan2(q.ty-q.y,q.tx-q.x),0);o.scale.setScalar(1);o.updateMatrix();if(q.mag){if(bi<40)t.bolts.setMatrixAt(bi++,o.matrix)}else if(ai<90)t.arrows.setMatrixAt(ai++,o.matrix)}
 t.arrows.count=ai;t.bolts.count=bi;t.arrows.instanceMatrix.needsUpdate=t.bolts.instanceMatrix.needsUpdate=true;
 /* bursts */
 {let n=0;const st=run?dt*BT.speed:dt*.2;for(const q of t.pt){q.t+=st;if(q.t>=q.T)continue;q.x+=q.vx*st;q.y+=q.vy*st;q.z+=q.vz*st;q.vy-=2.2*st;const k=1-q.t/q.T;o.position.set(q.x,Math.max(.03,q.y),q.z);o.rotation.set(q.t*3,q.t*2,0);o.scale.setScalar(q.s*(.4+k*.8));o.updateMatrix();t.puff.setMatrixAt(n,o.matrix);t.puff.setColorAt(n,t.c.set(q.c));n++}
  t.pt=t.pt.filter(q=>q.t<q.T);t.puff.count=n;t.puff.instanceMatrix.needsUpdate=true;if(t.puff.instanceColor)t.puff.instanceColor.needsUpdate=true}
 t.r.render(t.sc,cam);btOverlay((x,y,hh)=>{const v=t.v.set((x-FW/2)/B3K,(hh||0)+btH(x,y),(y-FH/2)/B3K).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]})}
function bt3Close(){const t=BT.three;if(t){try{t.sc.traverse(o=>{o.geometry?.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}});t.sc.background?.dispose?.();t.r.dispose()}catch{}BT.three=null}btPoint=(px,py)=>{const s=Math.min(BT.vw/FW,BT.vh/FH),ox=(BT.vw-FW*s)/2,oy=(BT.vh-FH*s)/2;return[(px-ox)/s,(py-oy)/s]}}
