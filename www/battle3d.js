'use strict';
/* ---------- the 3D battlefield (three.js). battle.js falls back to a flat field if this throws ---------- */
const B3K=20,B3PAL={plain:['#7d8a4a','#5f7038','#b7c4cf','#cfd6d8'],forest:['#4f6a38','#3a5229','#8fa3a0','#b4c2bd'],hill:['#8a8558','#6d6a48','#b9b6a8','#d6d0c0'],ruin:['#6a6458','#4f4a44','#8d86a0','#b3a9bd'],siege:['#7a6e4e','#5d5540','#a9a59a','#cfc8b6'],arena:['#b59a6a','#94794c','#c9b9a0','#e6dcc6']};
function gMerge(T,parts){const pos=[],nor=[];for(const g0 of parts){const g=g0.index?g0.toNonIndexed():g0;pos.push(...g.attributes.position.array);nor.push(...g.attributes.normal.array)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(pos,3));g.setAttribute('normal',new T.Float32BufferAttribute(nor,3));return g}
function bt3Init(cv,W,H,dpr){const T=THREE,r=new T.WebGLRenderer({canvas:cv,antialias:true,powerPreference:'high-performance'});r.setPixelRatio(dpr);r.setSize(W,H,false);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;
 const kind=BT.wall?'siege':BT.duel?'arena':BT.terr.kind,pal=B3PAL[kind]||B3PAL.plain,sc=new T.Scene();sc.background=new T.Color(pal[3]);sc.fog=new T.Fog(pal[2],46,120);const cam=new T.PerspectiveCamera(40,W/H,.5,260);
 sc.add(new T.HemisphereLight('#fff4e0','#5a5040',.78));const sun=new T.DirectionalLight('#fff0d8',.62);sun.position.set(-14,30,16);sun.castShadow=true;sun.shadow.mapSize.set(1024,1024);Object.assign(sun.shadow.camera,{left:-20,right:20,top:24,bottom:-24,near:1,far:90});sun.shadow.bias=-.0015;sc.add(sun);
 /* ground */
 const gc=document.createElement('canvas');gc.width=512;gc.height=744;const g=gc.getContext('2d'),rs=mulberry(77);g.fillStyle=pal[0];g.fillRect(0,0,512,744);
 for(let i=0;i<2600;i++){g.fillStyle=`rgba(${rs()<.5?'255,246,210':'24,30,10'},${rs()*.06})`;g.beginPath();g.arc(rs()*512,rs()*744,2+rs()*11,0,7);g.fill()}
 for(let i=0;i<60;i++){g.fillStyle=pal[1];g.globalAlpha=.25;g.beginPath();g.ellipse(rs()*512,rs()*744,20+rs()*50,10+rs()*26,rs()*3,0,7);g.fill()}g.globalAlpha=1;
 if(BT.duel){g.strokeStyle='rgba(60,40,20,.6)';g.lineWidth=5;g.beginPath();g.arc(256,372,150,0,7);g.stroke()}
 const gt=new T.CanvasTexture(gc),paintArt=im=>{g.globalAlpha=.92;g.drawImage(im,0,0,512,744);g.globalAlpha=1;gt.needsUpdate=true};
 const art=artImg('battle/'+kind,paintArt);if(art)paintArt(art);gt.anisotropy=4;const gw=FW/B3K,gh=FH/B3K,geo=new T.PlaneGeometry(gw,gh,44,64);geo.rotateX(-Math.PI/2);const P=geo.attributes.position;for(let i=0;i<P.count;i++)P.setY(i,btH(P.getX(i)*B3K+FW/2,P.getZ(i)*B3K+FH/2));geo.computeVertexNormals();
 const ground=new T.Mesh(geo,new T.MeshStandardMaterial({map:gt,roughness:1}));ground.receiveShadow=true;sc.add(ground);
 const apron=new T.Mesh(new T.PlaneGeometry(260,260),new T.MeshStandardMaterial({color:pal[1],roughness:1}));apron.rotation.x=-Math.PI/2;apron.position.y=-.03;sc.add(apron);
 const zone=new T.Mesh(new T.PlaneGeometry(gw,1),new T.MeshBasicMaterial({color:'#f2c94c',transparent:true,opacity:.13,depthWrite:false}));zone.rotation.x=-Math.PI/2;sc.add(zone);
 /* trees and rocks */
 const TL=[];for(const t of BT.terr.trees){const n=Math.round(t.r*t.r/150);for(let i=0;i<n;i++){const a=rs()*6.28,d=Math.sqrt(rs())*t.r;TL.push([t.x+Math.cos(a)*d,t.y+Math.sin(a)*d,.5+rs()*.4])}}
 for(let i=0;i<46;i++){const side=rs()<.5?-1:1;TL.push([FW/2+side*(FW/2+14+rs()*150),rs()*FH*1.2-FH*.1,1+rs()*.9])}for(let i=0;i<30;i++)TL.push([rs()*FW*1.6-FW*.3,-20-rs()*240,1.1+rs()])
 if(TL.length&&kind!=='arena'){const cone=new T.InstancedMesh(new T.ConeGeometry(.75,2.3,7),new T.MeshStandardMaterial({color:kind==='ruin'?'#4c5a44':'#3f6b34',roughness:1,flatShading:true}),TL.length),trunk=new T.InstancedMesh(new T.CylinderGeometry(.12,.16,.9,5),new T.MeshStandardMaterial({color:'#4a3524',roughness:1}),TL.length),o=new T.Object3D(),col=new T.Color();
  TL.forEach(([x,y,s],i)=>{const wx=(x-FW/2)/B3K,wz=(y-FH/2)/B3K,h=btH(x,y);o.position.set(wx,h+.9*s+1.05*s,wz);o.scale.setScalar(s);o.rotation.y=rs()*6;o.updateMatrix();cone.setMatrixAt(i,o.matrix);cone.setColorAt(i,col.setHSL(.27+rs()*.06,.38,.22+rs()*.1));o.position.y=h+.45*s;o.updateMatrix();trunk.setMatrixAt(i,o.matrix)});cone.castShadow=true;sc.add(cone,trunk)}
 for(const k of BT.terr.rocks){const m=new T.Mesh(new T.DodecahedronGeometry(k.r/B3K*.9,0),new T.MeshStandardMaterial({color:'#7c766c',roughness:1,flatShading:true}));m.position.set((k.x-FW/2)/B3K,k.r/B3K*.5,(k.y-FH/2)/B3K);m.castShadow=true;sc.add(m)}
 /* walls */
 let gate=null,lad=[];if(BT.wall){const Wl=BT.wall,z=(Wl.y-FH/2)/B3K,stone=new T.MeshStandardMaterial({color:'#9a8f7c',roughness:.95,flatShading:true}),hgt=1.5+Wl.lvl*.45,gx=(Wl.gate.x-FW/2)/B3K,gwid=Wl.gate.w/B3K;
  for(const[x0,x1]of[[-gw/2-4,gx-gwid/2],[gx+gwid/2,gw/2+4]]){const m=new T.Mesh(new T.BoxGeometry(x1-x0,hgt,.55),stone);m.position.set((x0+x1)/2,hgt/2,z);m.castShadow=m.receiveShadow=true;sc.add(m);for(let x=x0+.3;x<x1;x+=.8){const c=new T.Mesh(new T.BoxGeometry(.4,.35,.6),stone);c.position.set(x,hgt+.17,z);sc.add(c)}}
  for(const s of[-1,1]){const tw=new T.Mesh(new T.BoxGeometry(1,hgt+1.3,1.1),stone);tw.position.set(gx+s*(gwid/2+.5),(hgt+1.3)/2,z);tw.castShadow=true;sc.add(tw)}
  gate=new T.Mesh(new T.BoxGeometry(gwid,hgt*.85,.3),new T.MeshStandardMaterial({color:'#5b4028',roughness:.9}));gate.position.set(gx,hgt*.42,z);gate.castShadow=true;sc.add(gate);
  for(const l of Wl.lad){const m=new T.Mesh(new T.BoxGeometry(l.w/B3K,.08,hgt*1.5),new T.MeshStandardMaterial({color:'#b08a52'}));m.position.set((l.x-FW/2)/B3K,hgt*.55,z+(Wl.def?1:-1)*.7);m.rotation.x=(Wl.def?-1:1)*.95;m.visible=false;sc.add(m);lad.push(m)}}
 /* banners at each end */
 for(const[t,c]of[[0,BT.spec.A.color||'#3fb8ae'],[1,BT.spec.B.color||'#d9503e']])for(const sx of[-1,1]){const p=new T.Mesh(new T.CylinderGeometry(.07,.07,4.6,6),new T.MeshStandardMaterial({color:'#3a2a1c'}));p.position.set(sx*(gw/2+.6),2.3,(t?-1:1)*(gh/2-1));sc.add(p);const f=new T.Mesh(new T.PlaneGeometry(1.5,1),new T.MeshStandardMaterial({color:c,side:T.DoubleSide,roughness:.8}));f.position.set(sx*(gw/2+.6)-sx*.8,4,(t?-1:1)*(gh/2-1));sc.add(f)}
 /* instanced figures */
 const cap=BT.U.length+BT.rsv[0].length+BT.rsv[1].length+2,box=(w,h,d,x,y,z,rx)=>{const b=new T.BoxGeometry(w,h,d);if(rx)b.rotateX(rx);b.translate(x,y,z);return b},
 mat=(o)=>new T.MeshStandardMaterial(Object.assign({roughness:.7},o)),mk=(geo,m,shadow)=>{const im=new T.InstancedMesh(geo,m,cap);im.castShadow=!!shadow;im.frustumCulled=false;im.instanceMatrix.setUsage(T.DynamicDrawUsage);sc.add(im);return im};
 const horseG=gMerge(T,[box(.3,.34,.92,0,.62,0),box(.17,.42,.2,0,.9,.46,.5),box(.15,.17,.34,0,1.08,.66),box(.08,.5,.08,-.1,.25,.34),box(.08,.5,.08,.1,.25,.34),box(.08,.5,.08,-.1,.25,-.34),box(.08,.5,.08,.1,.25,-.34),box(.05,.3,.05,0,.72,-.5,-.6)]),
  beastG=gMerge(T,[box(.36,.34,.72,0,.42,0),box(.28,.26,.3,0,.56,.46),box(.1,.14,.1,-.09,.74,.5),box(.1,.14,.1,.09,.74,.5),box(.09,.3,.09,-.13,.15,.26),box(.09,.3,.09,.13,.15,.26),box(.09,.3,.09,-.13,.15,-.26),box(.09,.3,.09,.13,.15,-.26)]);
 const M={body:mk(new T.CapsuleGeometry(.2,.4,3,8),mat({roughness:.8}),1),head:mk(new T.SphereGeometry(.13,8,6),mat({roughness:.9})),helm:mk(new T.SphereGeometry(.15,8,5,0,6.3,0,1.75),mat({roughness:.35,metalness:.7})),
  shield:mk(new T.CylinderGeometry(.2,.2,.05,10).rotateX(Math.PI/2),mat({roughness:.6})),sword:mk(new T.BoxGeometry(.04,.5,.04).translate(0,.25,0),mat({color:'#dfe3e8',roughness:.3,metalness:.8})),
  pole:mk(new T.BoxGeometry(.03,1.3,.03).translate(0,.4,0),mat({color:'#8a6a44'})),bow:mk(new T.TorusGeometry(.2,.018,4,8,Math.PI).rotateZ(-Math.PI/2),mat({color:'#6b4a2a'})),
  orb:mk(new T.SphereGeometry(.07,6,5),new T.MeshBasicMaterial({color:'#ffffff'})),horse:mk(horseG,mat({roughness:.9,flatShading:true}),1),beast:mk(beastG,mat({roughness:.8,flatShading:true}),1)};
 const zero=new T.Matrix4().makeScale(0,0,0);for(const k in M){for(let i=0;i<cap;i++)M[k].setMatrixAt(i,zero);M[k].setColorAt(0,new T.Color('#fff'))}
 const arrows=new T.InstancedMesh(new T.BoxGeometry(.025,.025,.5),new T.MeshBasicMaterial({color:'#f3e7c4'}),90),bolts=new T.InstancedMesh(new T.SphereGeometry(.14,6,5),new T.MeshBasicMaterial({color:'#ffffff'}),40);arrows.frustumCulled=bolts.frustumCulled=false;sc.add(arrows,bolts);
 BT.three={r,sc,cam,T,M,cap,n:0,zone,gate,lad,arrows,bolts,sun,ray:new T.Raycaster(),plane:new T.Plane(new T.Vector3(0,1,0),0),v:new T.Vector3(),o:new T.Object3D(),p:new T.Object3D(),m:new T.Matrix4(),c:new T.Color(),zero,W,H,sprites:[]};
 BT.cam={tx:FW/2,ty:BT.duel?FH/2:FH*.7,zoom:BT.duel?.42:.6,pitch:1.02,free:false};for(const u of BT.U)bt3Add(u);
 btPoint=(px,py)=>{const t=BT.three;if(!t)return[-99,-99];t.ray.setFromCamera({x:px/BT.vw*2-1,y:-(py/BT.vh*2-1)},t.cam);const p=t.ray.ray.intersectPlane(t.plane,new T.Vector3());return p?[p.x*B3K+FW/2,p.z*B3K+FH/2]:[-99,-99]}}
function bt3Size(W,H,dpr){const t=BT.three;t.r.setPixelRatio(dpr);t.r.setSize(W,H,false);t.cam.aspect=W/H;t.cam.updateProjectionMatrix()}
function bt3Add(u){const t=BT.three,T=t.T;if(t.n>=t.cap)return;u.i3=t.n++;const tc=new T.Color(u.team?(BT.spec.B.color||'#d9503e'):(BT.spec.A.color||'#3fb8ae')),c=t.c,i=u.i3,M=t.M,ty=u.type,tier=Math.min(5,u.tier||1);
 u.c3=tc.clone().lerp(new T.Color(ty==='mag'?'#d9c8ff':'#ffffff'),ty==='mag'?.25:tier*.04).getHex();u.s3=u.boss?3.3:u.hero?1.5:ty==='mon'?.9+tier*.14:1.12;
 M.body.setColorAt(i,c.setHex(u.c3));M.head.setColorAt(i,c.set(['#ecc3a3','#dba77e','#c98f63','#f6d2b8','#a8703f'][u.idx%5]));M.helm.setColorAt(i,c.set(tier>=5||u.hero?'#e8c860':tier>=3?'#c9ced6':'#8a8d92'));M.shield.setColorAt(i,c.setHex(u.c3).multiplyScalar(.8));
 M.horse.setColorAt(i,c.set(['#5a3d28','#3a2a20','#8a6a4a','#c9c2b8','#2a2422'][u.idx%5]));M.beast.setColorAt(i,c.set(u.boss?'#2a1420':u.tid==='m2'?'#5a2a1a':u.tid==='m5'?'#6a6a5a':'#3a2848'));M.orb.setColorAt(i,c.set(u.team?'#ff8a5c':'#c59bff'));M.sword.setColorAt(i,c.set('#dfe3e8'));M.pole.setColorAt(i,c.set('#8a6a44'));M.bow.setColorAt(i,c.set('#6b4a2a'));
 for(const k in M)if(M[k].instanceColor)M[k].instanceColor.needsUpdate=true;
 if(u.hero&&u.img){const tex=new T.Texture(u.img);const up=()=>{tex.needsUpdate=true};if(u.img.complete&&u.img.naturalWidth)up();else u.img.addEventListener('load',up);const sp=new T.Sprite(new T.SpriteMaterial({map:tex,depthWrite:false}));const s=u.boss?3:1.25;sp.scale.set(s,s*1.17,1);t.sc.add(sp);u.sp=sp;
  const ring=new T.Mesh(new T.RingGeometry(u.r/B3K*1.1,u.r/B3K*1.45,24),new T.MeshBasicMaterial({color:u.me?'#f2c94c':tc,side:T.DoubleSide,transparent:true,opacity:.9}));ring.rotation.x=-Math.PI/2;t.sc.add(ring);u.ring=ring}}
function bt3Draw(dt){const t=BT.three,{cam,M,o,p,m,T}=t,C=BT.cam,W=BT.vw,H=BT.vh;
 /* camera */
 if(BT.phase==='run'&&!C.free&&!BT.duel){const L=BT.U.filter(u=>u.st===0);if(L.length){const ys=L.map(u=>u.y),cy=(Math.min(...ys)+Math.max(...ys))/2;C.ty+=(clamp(cy+30,150,FH-120)-C.ty)*Math.min(1,dt*.8);const xs=L.map(u=>u.x);C.tx+=(clamp((Math.min(...xs)+Math.max(...xs))/2,FW*.3,FW*.7)-C.tx)*Math.min(1,dt*.6)}}
 const pitch=BT.phase==='plan'?1.05:.8;C.pitch+=(pitch-C.pitch)*Math.min(1,dt*2);const need=(FW/B3K*1.02)/(2*Math.tan(.349)*cam.aspect),d=Math.min(need,62)*C.zoom,tx=(C.tx-FW/2)/B3K,tz=(C.ty-FH/2)/B3K,sh=BT.shake>0?(Math.random()-.5)*.25:0;
 cam.position.set(tx+sh,Math.sin(C.pitch)*d,tz+Math.cos(C.pitch)*d+sh);cam.lookAt(tx,0,tz);t.sun.target.position.set(tx,0,tz-4);t.sun.position.set(tx-14,30,tz+12);t.sun.target.updateMatrixWorld();
 const[z0,z1]=btZone();t.zone.visible=BT.phase==='plan';t.zone.position.set(0,.03,((z0+z1)/2-FH/2)/B3K);t.zone.scale.set(1,(z1-z0+20)/B3K,1);
 if(t.gate){const g=BT.wall.gate;t.gate.visible=!g.open;if(g.flash>0){g.flash-=dt;t.gate.material.emissive.setRGB(.5,.4,.3)}else t.gate.material.emissive.setRGB(0,0,0);t.lad.forEach((l,i)=>l.visible=BT.wall.lad[i].up)}
 /* figures */
 const put=(mesh,i,x,y,z,rx,ry,rz,s)=>{p.position.set(x,y,z);p.rotation.set(rx||0,ry||0,rz||0);p.scale.setScalar(s||1);p.updateMatrix();m.multiplyMatrices(o.matrix,p.matrix);mesh.setMatrixAt(i,m)};
 for(const u of BT.U){const i=u.i3;if(i===undefined)continue;const wx=(u.x-FW/2)/B3K,wz=(u.y-FH/2)/B3K,h=btH(u.x,u.y),ty=u.type,cav=ty==='cav'&&!u.hero,mon=ty==='mon';
  if(u.st===3||(u.st===2&&u.dt>26)){if(!u.hid){u.hid=1;for(const k in M)M[k].setMatrixAt(i,t.zero);if(u.sp)u.sp.visible=false;if(u.ring)u.ring.visible=false}continue}
  const dead=u.st===2,k=dead?Math.min(1,u.dt/.4):0,bob=u.mv&&!dead?Math.abs(Math.sin(u.walk))*(cav?.09:.05):0,s=u.s3*(dead&&u.dt>20?Math.max(.01,1-(u.dt-20)/6):1);
  o.position.set(wx,h+bob-k*.06,wz);o.rotation.order='YXZ';o.rotation.set(-k*1.45+(u.mv&&!dead?(cav?.1:.16):0),Math.PI/2-u.a,dead?.3*((u.idx%2)*2-1):0);o.scale.setScalar(s);o.updateMatrix();
  const sw=u.swing>0?Math.sin((1-u.swing/.3)*Math.PI):0,ry=cav?.5:0,fl=u.flash>0&&!dead,col=fl?0xffffff:dead?0x4a4038:u.st===1?0xd9d2c0:u.c3;if(u.lc!==col){u.lc=col;M.body.setColorAt(i,t.c.setHex(col));M.body.instanceColor.needsUpdate=true;if(mon){M.beast.setColorAt(i,t.c.setHex(fl?0xffffff:u.boss?0x2a1420:u.tid==='m2'?0x5a2a1a:u.tid==='m5'?0x6a6a5a:0x3a2848));M.beast.instanceColor.needsUpdate=true}}
  if(mon){put(M.beast,i,0,Math.abs(Math.sin(u.walk*.5))*(u.mv?.05:0),0,sw*-.25);}
  else{if(cav)put(M.horse,i,0,0,0,u.mv?Math.sin(u.walk)*.06:0);
   put(M.body,i,0,ry+.45,0,0,0,0,ty==='mag'?1.08:1);put(M.head,i,0,ry+.93,.02);if(ty==='inf'||ty==='cav'||u.hero||(u.tier>=2&&ty==='spr')||(u.tier>=3&&ty==='arc'))put(M.helm,i,0,ry+.95,.02);
   if(ty==='inf'||ty==='cav'||(ty==='spr'&&u.tier>=3))put(M.shield,i,-.2,ry+.55,.16,0,-.3);
   if(ty==='inf')put(M.sword,i,.24,ry+.6,.05,sw*1.9-.2,0,-.1);else if(ty==='spr')put(M.pole,i,.24,ry+.3,.1+sw*.3,.35+sw*.9);else if(ty==='cav')put(M.pole,i,.26,ry+.45,.2+sw*.3,1.15+sw*.3);
   else if(ty==='arc')put(M.bow,i,-.05,ry+.62,.26+sw*.05,0,0,0,1+sw*.15);else if(ty==='mag'){put(M.pole,i,.24,ry+.25,.08,sw*.5);put(M.orb,i,.24,ry+1.36-sw*.1,.08+sw*.24,0,0,0,1+sw*1.2)}}
  if(u.sp){u.sp.visible=!dead;u.sp.position.set(wx,h+(u.boss?4.6:2.55)+bob,wz);u.ring.visible=!dead;u.ring.position.set(wx,h+.04,wz)}}
 for(const k in M)M[k].instanceMatrix.needsUpdate=true;
 /* missiles */
 let ai=0,bi=0;for(const q of BT.pr){const f=q.t/q.T,x=q.x+(q.tx-q.x)*f,y=q.y+(q.ty-q.y)*f,hh=1+Math.sin(f*Math.PI)*Math.min(3,q.d0/60);o.position.set((x-FW/2)/B3K,hh,(y-FH/2)/B3K);o.rotation.order='YXZ';o.rotation.set(-Math.cos(f*Math.PI)*.5,Math.PI/2-Math.atan2(q.ty-q.y,q.tx-q.x),0);o.scale.setScalar(1);o.updateMatrix();if(q.mag){if(bi<40)t.bolts.setMatrixAt(bi++,o.matrix)}else if(ai<90)t.arrows.setMatrixAt(ai++,o.matrix)}
 t.arrows.count=ai;t.bolts.count=bi;t.arrows.instanceMatrix.needsUpdate=t.bolts.instanceMatrix.needsUpdate=true;
 t.r.render(t.sc,cam);btOverlay((x,y,hh)=>{const v=t.v.set((x-FW/2)/B3K,(hh||0)+btH(x,y),(y-FH/2)/B3K).project(cam);return[(v.x+1)/2*W,(1-v.y)/2*H]})}
function bt3Close(){const t=BT.three;if(t){try{t.sc.traverse(o=>{o.geometry?.dispose();if(o.material){o.material.map?.dispose();o.material.dispose()}});t.r.dispose()}catch{}BT.three=null}btPoint=(px,py)=>{const s=Math.min(BT.vw/FW,BT.vh/FH),ox=(BT.vw-FW*s)/2,oy=(BT.vh-FH*s)/2;return[(px-ox)/s,(py-oy)/s]}}
