/* Experimental, opt-in 2D combat art. Renderer only: btStep/svStep, collision, saves and outcomes remain authoritative. */
(()=>{
'use strict';
const base={open:btOpen,close:btClose,draw:bt2Draw,point:btPoint,cam:btCam,offer:btOffer};
const P={active:false,session:false,prev:null,stats:{},cam:null,patterns:new WeakMap(),gateStats:{hero:0,grunt:0,fast:0,brute:0,spit:0,dash:0,elite:0,floor:0,vfx:0}};
P.enabled=()=>!!META.set.combat2d;
const C=96,COLS=4,baseOffset={idle:0,walk:12,attack:28},gruntOffset={idle:0,walk:8,attack:20};
const clip={idle:12,walk:16,attack:16};
const get=k=>artImg('combat/'+k);
const direction=a=>Math.sin(a)<0?'rear':'front';
const packKey=(family,a,kit)=>[family,direction(a),kit].join('-');
const frameIndex=(action,t,swing,idx,n)=>action==='attack'?Math.min(n-1,Math.floor((1-Math.min(1,swing/.32))*n)):Math.floor((t*(action==='walk'?14:8)+(idx||0)*1.71)%n);
const drawFrame=(c,img,n,x,y,size,flip,cell=C)=>{c.save();try{c.translate(x,y);if(flip)c.scale(-1,1);c.drawImage(img,n%COLS*cell,Math.floor(n/COLS)*cell,cell,cell,-size/2,-size*116/160,size,size)}finally{c.restore()}};
P.project=(x,y)=>{const s=P.scale(),c=P.cam;return [BT.vw/2+(x-c.x)*s,BT.vh/2+(y-c.y)*s,s]};
P.scale=()=>Math.min(BT.vw/FW,BT.vh/FH)*P.cam.zoom;
P.point=(px,py)=>{const s=P.scale(),c=P.cam;return [c.x+(px-BT.vw/2)/s,c.y+(py-BT.vh/2)/s]};
const fitBounds=()=>{
 const c=P.cam,s=P.scale(),hx=BT.vw/(2*s),hy=BT.vh/(2*s);
 c.x=hx>=FW/2?FW/2:clamp(c.x,hx,FW-hx);
 c.y=hy>=FH/2?FH/2:clamp(c.y,hy,FH-hy)
};
P.follow=()=>{
 if(!P.cam||P.cam.free)return;
 let c=P.cam;if(BT.phase==='plan'){c.x=FW/2;c.y=FH/2;c.zoom=1;return fitBounds()}
 // Auto camera follows real active soldier positions, never changes gameplay or collision.
 const U=BT.U.filter(u=>u.st===0);if(!U.length)return;
 let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity;
 for(const u of U){x0=Math.min(x0,u.x);x1=Math.max(x1,u.x);y0=Math.min(y0,u.y);y1=Math.max(y1,u.y)}
 const targetZoom=clamp(Math.min(BT.vw/Math.max(150,x1-x0+50),BT.vh/Math.max(160,y1-y0+65))/Math.min(BT.vw/FW,BT.vh/FH),1,3.1)
 c.zoom=targetZoom;c.x=(x0+x1)/2;c.y=(y0+y1)/2;fitBounds()
};
P.camMove=(dx,dy,z)=>{
 if(!P.active)return base.cam(dx,dy,z);
 let c=P.cam;if(dx||dy||z!==1)c.free=true;
 c.zoom=clamp(c.zoom/(z||1),1,4);const s=P.scale();c.x-=dx/s;c.y-=dy/s;fitBounds()
};
const atlasKey=u=>{
 if(u.type==='arc'&&u.tid!=='h2b')return packKey('ranged-'+(['r2b','r3b','r4b','x2'].includes(u.tid)?'crossbow':'bow'),u.a||0,u.team?'blue':'red');
 if(u.type==='mag'&&u.tid!=='m4')return packKey('ranged-staff',u.a||0,u.team?'blue':'red');
 if(u.type==='inf'&&['h1','h2'].includes(u.tid))return packKey('melee-dagger',u.a||0,u.team?'blue':'red');
 if(u.type==='spr'&&u.tid==='d3')return packKey('line-halberd',u.a||0,u.team?'blue':'red');
 if(!['inf','spr'].includes(u.type))return null;
 const low=!u.hero&&u.tier<=2,w=u.type==='spr'?'spear':'sword',family=low?'levy-'+w:w==='sword'?'directional':'spear';
 return packKey(family,u.a||0,u.team?'blue':'red')
};
const shadow=(c,u,size)=>{c.fillStyle='#1b1a14a0';c.beginPath();c.ellipse(u.x,u.y,size*.17,size*.057,0,0,Math.PI*2);c.fill()};
const fallback=(c,u)=>{
 const col=u.team?(BT.spec.B.color||'#d9503e'):(BT.spec.A.color||'#3fb8ae');c.save();c.globalAlpha=u.st===2?Math.max(.15,.6-(u.dt||0)*.1):1;
 c.fillStyle=u.flash>0?'#fff':col;c.strokeStyle=u.st===1?'#fff':'#14100a';c.lineWidth=1;c.beginPath();
 if(u.hero&&u.img?.complete&&u.img.naturalWidth){c.arc(u.x,u.y,u.r,0,7);c.clip();c.drawImage(u.img,u.x-u.r,u.y-u.r,u.r*2,u.r*2.3);c.restore();return}
 if(u.type==='cav'){c.moveTo(u.x+Math.cos(u.a)*u.r*1.3,u.y+Math.sin(u.a)*u.r*1.3);c.lineTo(u.x+Math.cos(u.a+2.4)*u.r,u.y+Math.sin(u.a+2.4)*u.r);c.lineTo(u.x+Math.cos(u.a-2.4)*u.r,u.y+Math.sin(u.a-2.4)*u.r);c.closePath()}
 else if(u.type==='arc'||u.type==='mag'){c.arc(u.x,u.y,u.r*.85,0,7)}
 else c.rect(u.x-u.r*.8,u.y-u.r*.8,u.r*1.6,u.r*1.6);
 c.fill();c.stroke();c.restore()
};
const soldier=(c,u)=>{
 if(u.st===3)return;
 const action=u.swing>0?'attack':u.mv?'walk':'idle',k=atlasKey(u),im=k&&get(k);
 if(!im){P.stats.fallback++;fallback(c,u);return}
 P.stats.illustrated++;const count=clip[action],frame=baseOffset[action]+frameIndex(action,BT.t,u.swing,u.idx,count),size=u.hero?34:25,flip=Math.cos(u.a)<0;
 shadow(c,u,size);c.save();try{c.globalAlpha=u.st===2?.35:1;if(u.flash>0&&META.set.flash!==0)c.filter='brightness(1.5)';drawFrame(c,im,frame,u.x,u.y,size,flip)}finally{c.restore()}
 if(u.swing>0&&u.st===0&&['inf','spr'].includes(u.type)){const q=1-Math.min(1,u.swing/.32);if(q>.25&&q<.75){c.save();c.globalAlpha=.6*Math.sin(q*Math.PI);c.strokeStyle=u.team?'#b9dfff':'#ffe6a1';c.lineWidth=1.2;c.beginPath();
 if(u.type==='spr'){c.moveTo(u.x,u.y-4);c.lineTo(u.x+Math.cos(u.a)*13,u.y-4+Math.sin(u.a)*13)}else c.arc(u.x,u.y-4,9,u.a-.7,u.a+.7);c.stroke();c.restore()}}
};
const drawBadges=()=>{
 if(BT.phase!=='run'||BT.duel)return;
 const c=BT.octx;const placed=[];
 for(const team of [0,1])for(const g of Object.values(BT.G[team])){
  if(g.k==='hero')continue;const live=g.units.filter(u=>u.st===0&&!u.gone);if(!live.length)continue;
  const pts=live.map(u=>P.project(u.x,u.y));let x=pts.reduce((a,p)=>a+p[0],0)/pts.length,y=Math.min(...pts.map(p=>p[1]))-18;
  if(x<-15||x>BT.vw+15||y<-20||y>BT.vh+20)continue;
  x=clamp(x,12,BT.vw-28);y=clamp(y,14,BT.vh-15);for(let n=0;n<6&&placed.some(p=>Math.abs(p[0]-x)<30&&Math.abs(p[1]-y)<20);n++)y=y>BT.vh-35?y-24:y+20;placed.push([x,y])
  const color=team?(BT.spec.B.color||'#d9503e'):(BT.spec.A.color||'#3fb8ae');c.save();c.fillStyle='#17120edc';c.strokeStyle=!team&&(BT.sel===g.id||BT.sel==='k:'+g.k)?'#f2c94c':color;c.lineWidth=1.3;c.fillRect(x-9,y-7,29,14);c.strokeRect(x-9,y-7,29,14);c.font='bold 10px sans-serif';c.fillStyle=color;c.fillRect(x-6,y-4,5,8);c.fillStyle='#f3e5c4';c.textAlign='left';c.fillText(String(live.length),x+2,y+3);c.restore()
 }
};
P.draw=()=>{
 if(!P.active||!BT.ctx)return base.draw();
 P.follow();const c=BT.ctx,[ox,oy,s]=P.project(0,0),T=BT.terr,W=BT.wall;
 P.stats={illustrated:0,fallback:0,culled:0};
 c.save();try{c.clearRect(0,0,BT.vw,BT.vh);c.fillStyle='#1c2119';c.fillRect(0,0,BT.vw,BT.vh);c.translate(ox,oy);c.scale(s,s);
 c.fillStyle=T.kind==='forest'?'#39502f':T.kind==='hill'?'#5a5a44':T.kind==='ruin'?'#4c4a45':'#4d5e36';c.fillRect(0,0,FW,FH);
 const ground=artImg('battle/'+(W?'siege':T.kind))||artImg('battle/plain');if(ground)c.drawImage(ground,0,0,FW,FH);
 if(T.hill){const g=c.createRadialGradient(T.hill.x,T.hill.y,5,T.hill.x,T.hill.y,T.hill.rx);g.addColorStop(0,'rgba(255,240,200,.25)');g.addColorStop(1,'rgba(255,240,200,0)');c.fillStyle=g;c.fillRect(0,0,FW,FH)}
 for(const t of T.trees){c.fillStyle='rgba(20,48,24,.75)';c.beginPath();c.arc(t.x,t.y,t.r,0,7);c.fill()}
 for(const k of T.rocks){c.fillStyle='#777';c.beginPath();c.arc(k.x,k.y,k.r,0,7);c.fill()}
 if(BT.phase==='plan'){const[z0,z1]=btZone();c.fillStyle='rgba(242,201,76,.12)';c.fillRect(0,z0-10,FW,z1-z0+30)}
 if(W){c.fillStyle='#8a7d68';c.fillRect(0,W.y-4,FW,8);c.fillStyle=W.gate.open?'#3a2a1a':'#6b4a2a';c.fillRect(W.gate.x-W.gate.w/2,W.y-5,W.gate.w,10);for(const l of W.lad)if(l.up){c.fillStyle='#c9a36a';c.fillRect(l.x-l.w/2,W.y-9,l.w,18)}}
 const [x0,y0]=P.point(-45,-65),[x1,y1]=P.point(BT.vw+45,BT.vh+65);
 for(const u of BT.U.filter(u=>u.st!==3).slice().sort((a,b)=>a.y-b.y)){
  if(u.x<x0||u.x>x1||u.y<y0||u.y>y1){P.stats.culled++;continue}
  soldier(c,u)
 }
 for(const p of BT.pr){const k=p.t/p.T;c.fillStyle=p.mag?'#c59bff':'#f5e6b8';c.beginPath();c.arc(p.x+(p.tx-p.x)*k,p.y+(p.ty-p.y)*k,p.mag?2.5:1.3,0,7);c.fill()}
 }finally{c.restore()}btOverlay(P.project,0);drawBadges();const rc=$('btrecam');if(rc)rc.hidden=!(P.cam.free&&BT.phase==='run')
};
// Save the live inverse callback (3D owns it when enabled); restore after every experimental session.
btOpen=function(spec){
 if(P.session&&!BT.on)restore();
 if(!P.enabled()||(!spec.A.troops?.length&&!spec.B.troops?.length))return base.open(spec);
 P.prev={no3d:BT.no3d,cam:BT.cam,point:btPoint};BT.no3d=true;P.session=true;
 P.active=true;P.cam={x:FW/2,y:FH/2,zoom:1,free:false};BT.cam=P.cam;
 try{const r=base.open(spec);if(!BT.on){restore();return r};btPoint=P.point;return r}
 catch(e){restore();throw e}
};
function restore(){
 if(!P.session)return;const p=P.prev;P.active=P.session=false;P.cam=null;BT.no3d=p.no3d;BT.cam=p.cam;btPoint=p.point
}
btClose=function(){if(!P.session)return base.close();restore();return base.close()};
// An accepted single-combat offer leaves the field directly (without btClose).
btOffer=function(){try{return base.offer()}finally{if(P.session&&!BT.on)restore()}};
bt2Draw=function(){
 if(!P.active)return base.draw();
 try{return P.draw()}catch(e){console.warn('Illustrated combat fallback',e);P.active=false;btPoint=P.prev.point;BT.cam=P.prev.cam;BT.ctx?.setTransform(BT.dpr,0,0,BT.dpr,0,0);return base.draw()}
};
btCam=(dx,dy,z)=>P.active?P.camMove(dx,dy,z):base.cam(dx,dy,z);

// Gate hooks paint only if the matching image has loaded. All vanilla collision, effects and warning geometry remain.
P.gateFloor=g=>{
 if(!P.enabled())return false;
 const im=get('gate-floor');if(!im)return false;
 try{let pat=P.patterns.get(g);if(!pat){pat=g.createPattern(im,'repeat');if(!pat)return false;pat.setTransform(new DOMMatrix().scale(1.3));P.patterns.set(g,pat)}
 g.save();try{g.fillStyle=pat;g.fillRect(0,0,SV_W,SV_H);if(SV.deep){g.fillStyle='#241a2c40';g.fillRect(0,0,SV_W,SV_H)}}finally{g.restore()}P.gateStats.floor++;return true
 }catch{return false}
};
P.gateHero=(g,hero,t)=>{
 if(!P.enabled())return false;
 const name=SV.w?.name,ranged={'War Bow':'bow',Crossbow:'crossbow',Staff:'staff',Wand:'wand','Throwing Knives':'knives'}[name],melee={'Twin Daggers':'dagger','War Hammer':'hammer',Greataxe:'axe','Iron Fan':'fan','Chain Whip':'whip'}[name],line={Rapier:'rapier',Halberd:'halberd',Glaive:'glaive'}[name];if(!ranged&&!melee&&!line&&!['Saber','Longsword','Spear'].includes(name))return false;
 const w=name==='Spear'?'spear':'sword',arm=itemBase(S.p.eq.a),low=!arm||['Gambeson','Leathers','Hide Armour','Pilgrim Coat','Duelling Coat','Shadow Wrap'].includes(arm),family=ranged?'ranged-'+ranged:melee?'melee-'+melee:line?'line-'+line:low?'levy-'+w:w==='sword'?'directional':'spear';
 // Actual player equipment family; ranged action follows the native freshly emitted projectile, never creates one.
 let fx=null,shot=null;
 if(ranged){for(let i=SV.SH.length-1;i>=0;i--){const sh=SV.SH[i];if(sh.life>1.10&&sh.life<=1.4&&sh.col===(SV.w.kind==='shot'?'#e8dcc0':'#b79cff')&&Math.hypot(sh.x-hero.x,sh.y-hero.y)<190){shot=sh;break}}}
 else{for(let i=SV.FX.length-1;i>=0;i--){const f=SV.FX[i];if(f.k==='arc'||f.k==='line'){fx=f;break}}}
 const moving=!!(SV.keys.r||SV.keys.l||SV.keys.u||SV.keys.d||SV.joy?.dx||SV.joy?.dy||SV.grace>0),a=shot?Math.atan2(shot.vy,shot.vx):fx?.a??Math.atan2(hero.fy,hero.fx),swing=shot?Math.max(.0001,Math.min(.32,(shot.life-1.10)/.30*.32)):fx?Math.max(.0001,Math.min(.32,fx.t*2)):0,action=swing?'attack':moving?'walk':'idle';
 const im=get(packKey(family,a,'red'));if(!im)return false;
 try{const n=baseOffset[action]+frameIndex(action,t,swing,0,clip[action]),size=88;
 shadow(g,hero,size);g.save();try{if(hero.inv>0&&META.set.flash!==0)g.filter='brightness(1.4)';drawFrame(g,im,n,hero.x,hero.y,size,Math.cos(a)<0)}finally{g.restore()}
 if(hero.inv>0){g.save();try{g.strokeStyle='#fff9';g.lineWidth=1.5;g.beginPath();g.ellipse(hero.x,hero.y,hero.r,hero.r*.42,0,0,Math.PI*2);g.stroke()}finally{g.restore()}}
 P.gateStats.hero++;return true
 }catch{return false}
};
// Shared 96px packed gate-enemy atlases; visual size is separate from unchanged collision radius.
const ENEMY_STYLE={grunt:[72,10],fast:[54,17],brute:[108,7],spit:[72,10],dash:[84,14],elite:[132,9]};
const BOSS_STYLE={'Gate Warden':['portcullis',198],'Bonewood Stag':['antler',210],'Glass Serpent':['shatter',205]};
P.gateBoss=(g,e,hero,t)=>{
 if(!P.enabled()||e.duel||SV.duel||SV.deep||!String(e.n).startsWith('Gate Lord: '))return false;
 const style=BOSS_STYLE[String(e.n).slice('Gate Lord: '.length)];
 if(!style||e.sig!==style[0])return false;
 const [key,size]=style,a=Math.atan2(hero.y-e.y,hero.x-e.x),im=get('boss-'+key+'-'+direction(a));if(!im)return false;
 try{
  // Visual-only motion cue based on the real boss opening deadline; never changes the warning clock.
  const attacking=e.oa>t,n=attacking?20+Math.floor(clamp(1-(e.oa-t)/1.2,0,.999)*12):8+Math.floor((t*8)%12);
  shadow(g,e,size);g.save();try{if(e.fl>0&&META.set.flash!==0)g.filter='brightness(1.7)';else if(e.slow>0)g.filter='hue-rotate(35deg)';drawFrame(g,im,n,e.x,e.y,size,Math.cos(a)<0,160)}finally{g.restore()}
  g.strokeStyle='#f3d98a';g.lineWidth=2.5;g.beginPath();g.arc(e.x,e.y,e.r+5,0,7);g.stroke();g.fillStyle='#000a';g.fillRect(e.x-e.r,e.y-e.r-10,e.r*2,5);g.fillStyle='#e0564b';g.fillRect(e.x-e.r,e.y-e.r-10,e.r*2*clamp(e.hp/e.mhp,0,1),5);
  P.gateStats['boss-'+key]=(P.gateStats['boss-'+key]||0)+1;return true
 }catch{return false}
};
P.gateEnemy=(g,e,hero,t)=>{
 if(!P.enabled())return false;
 if(e.k==='boss')return P.gateBoss(g,e,hero,t);
 if(!ENEMY_STYLE[e.k])return false;
 const a=e.k==='dash'&&(e.st===1||e.st===2)&&(e.vx||e.vy)?Math.atan2(e.vy,e.vx):Math.atan2(hero.y-e.y,hero.x-e.x),im=get(e.k+'-'+direction(a));if(!im)return false;
 try{
  const [size,rate]=ENEMY_STYLE[e.k],attacking=e.hitT>.5;
  let n=attacking?gruntOffset.attack+Math.floor(Math.min(.999,Math.max(0,1-(e.hitT-.5)/.3))*12):gruntOffset.walk+Math.floor((t*rate+(e.x+e.y)*.019)%12);
  if(e.k==='spit'&&e.cd>2.25&&e.cd<=2.6)n=20+Math.floor(clamp((2.6-e.cd)/.35,0,.999)*12);
  if(e.k==='dash'&&e.st===2)n=32+Math.floor(clamp((.7-e.dt)/.7,0,.999)*8);
  else if(e.k==='dash'&&e.st===1)n=20+Math.floor(clamp((.5-e.dt)/.5,0,.999)*12);
  shadow(g,e,size);g.save();try{if(e.fl>0&&META.set.flash!==0)g.filter='brightness(1.7)';else if(e.slow>0)g.filter='hue-rotate(35deg)';drawFrame(g,im,n,e.x,e.y,size,Math.cos(a)<0)}finally{g.restore()}
  // Keep the native status marker and elite outline/health exactly, even when replacing the body glyph.
  if(e.k==='dash'&&e.st===2){g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(e.x,e.y,e.r+3,0,7);g.stroke()}
  if(e.k==='elite'){g.strokeStyle='#f3d98a';g.lineWidth=2.5;g.beginPath();g.arc(e.x,e.y,e.r+5,0,7);g.stroke();g.fillStyle='#000a';g.fillRect(e.x-e.r,e.y-e.r-10,e.r*2,5);g.fillStyle='#e0564b';g.fillRect(e.x-e.r,e.y-e.r-10,e.r*2*clamp(e.hp/e.mhp,0,1),5)}
  P.gateStats[e.k]++;return true
 }catch{return false}
};
// Gate pickups and interactables: original progress and interaction radii remain untouched.
const PROPS={chest:0,opened:1,rune:2,altar:3,xp:4,'xp-big':5,heart:6,coin:7};
P.gateProp=(g,key,x,y,size,raised=false)=>{
 if(!P.enabled())return false;
 const im=get('gate-props'),n=PROPS[key];if(!im||n===undefined)return false;
 g.save();try{g.drawImage(im,n%4*128,Math.floor(n/4)*128,128,128,x-size/2,y-size*(raised?.69:.5),size,size);P.gateStats['prop-'+key]=(P.gateStats['prop-'+key]||0)+1;return true}catch{return false}finally{g.restore()}
};
const artKey={slash:0,thrust:1,sparks:2,dust:3,fire:4,ice:5,lightning:6,poison:7,divine:8,chaos:9,wind:10,ward:11};
function accent(g,key,x,y,size,angle=0,mirror=false,opacity=1){
 const im=get('vfx'),i=artKey[key];if(!im||i===undefined)return;g.save();try{g.translate(x,y);g.rotate(angle);if(mirror)g.scale(-1,1);g.globalAlpha*=opacity;g.drawImage(im,i%4*128,Math.floor(i/4)*128,128,128,-size/2,-size/2,size,size);P.gateStats.vfx++}finally{g.restore()}
}
P.gateFx=(g,f)=>{
 if(!P.enabled())return;
 // Native arc/line/ring geometry is drawn after the cosmetic accent. No warning is replaced.
 try{if(f.k==='arc')accent(g,'slash',f.x+Math.cos(f.a)*f.R*.56,f.y+Math.sin(f.a)*f.R*.56,f.R*1.12,f.a,true,.8);
 else if(f.k==='line')accent(g,'thrust',f.x+Math.cos(f.a)*f.R*.5,f.y+Math.sin(f.a)*f.R*.5,f.R*1.07,f.a,false,.9);
 else if(f.k==='pop')accent(g,'sparks',f.x,f.y,Math.min(50,f.r*3),0,false,.7);
 else if(f.k==='bolt')accent(g,'lightning',f.x,f.y-43,100,Math.PI*.2,false,.7);
 else if(f.k==='ring'&&f.c!=='#ff5f4d'){
 const colour=String(f.c||'').toLowerCase(),key={'#ff8a3c':'fire','#9fd0ff':'ice','#ffe27a':'lightning','#9be36a':'poison','#fff0b0':'divine','#c08bff':'chaos','#9fe3d0':'wind','#86ece4':'ward','#8fd0ff':'ice','#f2c94c':'divine'}[colour];
 if(key)accent(g,key,f.x,f.y,Math.min(f.R*1.5,160),0,false,.55)
 }}catch{}
};
window.COMBAT2D=P;
})();
