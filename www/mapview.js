'use strict';
/* ---------- the campaign map on screen ---------- */
const MV={cv:null,ctx:null,base:null,own:null,sig:'',seed:0,cam:{x:MW/2,y:MH/2,z:4},run:false,wait:false,speed:1,last:0,follow:true,dirty:true,hudT:0,K:3,saveD:0};
const BIOME={wood:[78,118,64],peak:[150,142,122],ruin:[140,132,100],town:[158,170,92],port:[146,172,110],keep:[146,164,88]};
function mvBase(){const K=MV.K,W=MW*K,H=MH*K,D=mapData(),n=noise2(S.seed),R=S.regions,low=document.createElement('canvas');low.width=MW;low.height=MH;const lc=low.getContext('2d'),li=lc.createImageData(MW,MH),ld=li.data;
 for(let i=0;i<MW*MH;i++){let g=D.reg[i];if(g<0){/* nearest land colour bleeds under the coast */const x=i%MW,y=i/MW|0;let f=-1;for(let r=1;r<7&&f<0;r++)for(const[a,b]of[[r,0],[-r,0],[0,r],[0,-r],[r,r],[-r,-r],[r,-r],[-r,r]]){const q=regAt(x+a,y+b);if(q>=0){f=q;break}}g=f}
  const c=g<0?[70,96,104]:BIOME[R[g].kind]||BIOME.town,s=.82+D.sh[i]/255*.36;ld[i*4]=c[0]*s;ld[i*4+1]=c[1]*s;ld[i*4+2]=c[2]*s;ld[i*4+3]=255}
 lc.putImageData(li,0,0);const cv=document.createElement('canvas');cv.width=W;cv.height=H;const c=cv.getContext('2d');c.imageSmoothingEnabled=true;c.imageSmoothingQuality='high';c.drawImage(low,0,0,W,H);
 const im=c.getImageData(0,0,W,H),d=im.data;
 for(let py=0;py<H;py++)for(let px=0;px<W;px++){const x=px/K,y=py/K,dx=(x-MW/2)/(MW/2),dy=(y-MH/2)/(MH/2),e=dx*dx+dy*dy+(n(x/30,y/30)-.5)*.75+(n(x/9+9,y/9)-.5)*.16,o=(py*W+px)*4;
  if(e>.8){const k=clamp((e-.8)/.5,0,1),w=n(x/5+300,y/2.2)*10;d[o]=74-k*38+w;d[o+1]=112-k*44+w;d[o+2]=122-k*34+w}
  else{const h=n(x/14+70,y/14),h2=n((x+1.2)/14+70,(y+1.2)/14),sh=clamp((h-h2)*900,-34,34),gr=(n(x*1.7+500,y*1.7)-.5)*14,sand=e>.772?(e-.772)/.028:0;
   d[o]=d[o]*(1-sand)+214*sand+sh+gr;d[o+1]=d[o+1]*(1-sand)+196*sand+sh+gr;d[o+2]=d[o+2]*(1-sand)+150*sand+sh*.8+gr}}
 c.putImageData(im,0,0);
 /* D-32: painted sea. Laid over open water only, thinning toward the shore so the code's shallows still show. */
 try{const tx=typeof artImg==='function'?artImg('map/ground-sea',()=>{MV.base=null;MV.dirty=true}):null;if(tx){const t=document.createElement('canvas');t.width=W;t.height=H;const tc=t.getContext('2d'),mi=tc.createImageData(W,H),md=mi.data;for(let py=0;py<H;py++)for(let px=0;px<W;px++){const x=px/K,y=py/K,dx=(x-MW/2)/(MW/2),dy=(y-MH/2)/(MH/2),e=dx*dx+dy*dy+(n(x/30,y/30)-.5)*.75+(n(x/9+9,y/9)-.5)*.16;if(e>.8)md[(py*W+px)*4+3]=clamp((e-.8)/.12,0,1)*255}tc.putImageData(mi,0,0);tc.globalCompositeOperation='source-in';const ts=Math.max(96,Math.round(96*K/4)),tile=document.createElement('canvas');tile.width=tile.height=ts;tile.getContext('2d').drawImage(tx,0,0,ts,ts);tc.fillStyle=tc.createPattern(tile,'repeat');tc.fillRect(0,0,W,H);c.globalAlpha=.7;c.drawImage(t,0,0);c.globalAlpha=1}}catch(e){}
 /* D-32: painted ground. When art/map/ground-<kind>.jpg exists it is laid, tiled, over that kind of country, leaving the code's shading showing through a little; with no file the colours above are the map. A picture that arrives later rebuilds the ground. */
 try{for(const kind in BIOME){const tx=typeof artImg==='function'?artImg('map/ground-'+kind,()=>{MV.base=null;MV.dirty=true}):null;if(!tx)continue;
   const mk=document.createElement('canvas');mk.width=MW;mk.height=MH;const mc=mk.getContext('2d'),mi=mc.createImageData(MW,MH);let any=0;for(let i=0;i<MW*MH;i++){const g=D.reg[i];if(g>=0&&(BIOME[R[g].kind]?R[g].kind:'town')===kind){mi.data[i*4+3]=255;any=1}}if(!any)continue;mc.putImageData(mi,0,0);
   const t=document.createElement('canvas');t.width=W;t.height=H;const tc=t.getContext('2d');tc.imageSmoothingEnabled=true;tc.drawImage(mk,0,0,W,H);tc.globalCompositeOperation='source-in';const ts=Math.max(64,Math.round(64*K/4)),tile=document.createElement('canvas');tile.width=tile.height=ts;tile.getContext('2d').drawImage(tx,0,0,ts,ts);tc.fillStyle=tc.createPattern(tile,'repeat');tc.fillRect(0,0,W,H);
   c.globalAlpha=.78;c.drawImage(t,0,0);c.globalAlpha=1}}catch(e){}
 /* roads between neighbouring seats */
 c.lineCap='round';c.lineJoin='round';const done=new Set();
 R.forEach((g,i)=>{for(const j of g.adj){const key=Math.min(i,j)+'-'+Math.max(i,j);if(done.has(key))continue;done.add(key);const a=mainOf(i),b=mainOf(j),P=[[a.x,a.y],...siteRoute(a,b)];for(const[w,col,dash]of[[3.2,'rgba(60,44,26,.35)',[]],[1.6,'rgba(214,190,140,.8)',[7,6]]]){c.strokeStyle=col;c.lineWidth=w;c.setLineDash(dash);c.beginPath();P.forEach((p,k)=>k?c.lineTo(p[0]*K,p[1]*K):c.moveTo(p[0]*K,p[1]*K));c.stroke()}}});c.setLineDash([]);
 /* trees, mountains, fields */
 const r=mulberry(S.seed^0x9e37),G=[];for(let y=4;y<H;y+=7)for(let x=4;x<W;x+=7){const jx=x+(r()-.5)*7,jy=y+(r()-.5)*6,g=regAt(jx/K,jy/K);if(g<0||!isLand(jx/K+1.2,jy/K)||!isLand(jx/K-1.2,jy/K))continue;const k=R[g].kind,v=r();
  if(campSites().some(s=>Math.hypot(s.x*K-jx,s.y*K-jy)<13))continue;
  if(k==='wood'?v<.78:k==='peak'?v<.1:k==='ruin'?v<.07:v<.09)G.push([jx,jy,'t',r()]);else if(k==='peak'?v<.34:k==='ruin'?v<.1:false)G.push([jx,jy,'m',r()]);else if((k==='town'||k==='port'||k==='keep')&&v>.955)G.push([jx,jy,'f',r()])}
 /* D-32: painted stamps. Each atlas is 4 by 4 cells of 128, ground anchor at (64,116); the variant comes from the same q that sized the drawn shape. No file: the shapes below. */
 const AT={t:['map/trees',5.2],m:['map/peaks',3.6],f:['map/fields',20]},atl={};for(const k in AT)atl[k]=typeof artImg==='function'?artImg(AT[k][0],()=>{MV.base=null;MV.dirty=true}):null;
 for(const[x,y,t,q]of G){if(atl[t]){const s=t==='t'?3.4+q*2.2:t==='m'?6+q*6:1,z=t==='f'?AT.f[1]*K/4:s*AT[t][1],v=Math.min(15,q*16|0);c.drawImage(atl[t],(v%4)*128,(v>>2)*128,128,128,x-z/2,y-z*116/128,z,z);continue}
  if(t==='t'){const s=3.4+q*2.2;c.fillStyle='rgba(20,34,20,.35)';c.beginPath();c.ellipse(x+1.5,y+1.2,s*.9,s*.45,0,0,7);c.fill();c.fillStyle=`rgb(${38+q*22},${70+q*30},${40+q*14})`;c.beginPath();c.moveTo(x,y-s*1.9);c.lineTo(x+s,y);c.lineTo(x-s,y);c.closePath();c.fill();c.fillStyle='rgba(255,255,220,.12)';c.beginPath();c.moveTo(x,y-s*1.9);c.lineTo(x-s,y);c.lineTo(x-s*.2,y);c.closePath();c.fill()}
  else if(t==='m'){const s=6+q*6;c.fillStyle='rgba(30,26,22,.3)';c.beginPath();c.ellipse(x+2,y+1,s*1.1,s*.35,0,0,7);c.fill();c.fillStyle='#8d8474';c.beginPath();c.moveTo(x,y-s*1.5);c.lineTo(x+s,y);c.lineTo(x-s,y);c.closePath();c.fill();c.fillStyle='#5f574c';c.beginPath();c.moveTo(x,y-s*1.5);c.lineTo(x+s,y);c.lineTo(x+s*.15,y);c.closePath();c.fill();c.fillStyle='#f1ece2';c.beginPath();c.moveTo(x,y-s*1.5);c.lineTo(x+s*.32,y-s*1.02);c.lineTo(x,y-s*.9);c.lineTo(x-s*.3,y-s*1.04);c.closePath();c.fill()}
  else{c.save();c.translate(x,y);c.rotate(q*3);c.fillStyle=q<.5?'rgba(196,176,92,.55)':'rgba(150,160,84,.5)';c.fillRect(-6,-4,12,8);c.strokeStyle='rgba(70,60,30,.35)';c.lineWidth=.6;for(let i=-3;i<=3;i+=2){c.beginPath();c.moveTo(-6,i);c.lineTo(6,i);c.stroke()}c.restore()}}
 /* parchment wash */
 c.fillStyle='rgba(226,200,150,.10)';c.fillRect(0,0,W,H);const vg=c.createRadialGradient(W/2,H/2,H*.35,W/2,H/2,W*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(20,14,8,.32)');c.fillStyle=vg;c.fillRect(0,0,W,H);
 MV.base=cv;MV.seed=S.seed;MV.sig=''}
function mvOwn(){const sig=S.regions.map(r=>(r.o||'')+(F(r.o)?.color||'')).join('|')+UI.sel;if(sig===MV.sig)return;MV.sig=sig;const D=mapData(),R=S.regions,cv=MV.own||(MV.own=document.createElement('canvas'));cv.width=MW;cv.height=MH;const c=cv.getContext('2d'),im=c.createImageData(MW,MH),d=im.data,col=R.map(r=>r.o&&F(r.o)?hex2(F(r.o).color):null);
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const i=y*MW+x,g=D.reg[i];if(g<0)continue;const o=i*4,r1=x<MW-1?D.reg[i+1]:g,r2=y<MH-1?D.reg[i+MW]:g,edge=(r1>=0&&r1!==g)||(r2>=0&&r2!==g),other=edge&&R[r1!==g&&r1>=0?r1:r2].o!==R[g].o,c0=col[g];
  if(other){d[o]=24;d[o+1]=16;d[o+2]=10;d[o+3]=170}else if(c0){d[o]=c0[0];d[o+1]=c0[1];d[o+2]=c0[2];d[o+3]=edge?40:74}else if(edge){d[o]=24;d[o+1]=16;d[o+2]=10;d[o+3]=40}if(g===UI.sel&&!S.me)d[o+3]=Math.min(255,d[o+3]+50)}
 c.putImageData(im,0,0)}
function mvSize(){const w=$('mapwrap'),cv=$('mapcv');if(!w||!cv)return;const dpr=Math.min(2,window.devicePixelRatio||1),W=Math.max(100,w.clientWidth),H=Math.max(100,w.clientHeight);if(MV.W===W&&MV.H===H&&MV.cv===cv)return;MV.W=W;MV.H=H;MV.dpr=dpr;MV.cv=cv;cv.width=W*dpr;cv.height=H*dpr;MV.ctx=cv.getContext('2d');MV.dirty=true;MV.zmin=Math.min(W/MW,H/MH)*.95;MV.zmax=11;if(!MV.inited){MV.inited=1;MV.cam.z=clamp(W/96,MV.zmin,MV.zmax);mvCentre()}}
function mvCentre(){const pp=S&&S.camp&&S.camp.pp;if(S&&S.me&&pp){const s=pp.in?site(pp.in):pp;MV.cam.x=s.x;MV.cam.y=s.y}MV.follow=true;MV.dirty=true}
const mvS=(x,y)=>[(x-MV.cam.x)*MV.cam.z+MV.W/2,(y-MV.cam.y)*MV.cam.z+MV.H/2],mvM=(px,py)=>[(px-MV.W/2)/MV.cam.z+MV.cam.x,(py-MV.H/2)/MV.cam.z+MV.cam.y];
/* ---------- drawing ---------- */
function mvIcon(c,kind,x,y,s,col,o={}){const im=artImg('icon/'+kind);c.save();c.translate(x,y);
 if(im){const w=s*2.6;c.drawImage(im,-w/2,-w*.62,w,w)}
 else{c.lineJoin='round';c.strokeStyle='#1c130b';c.lineWidth=Math.max(1,s*.09);const R=(a,b,w,h,f)=>{c.fillStyle=f;c.fillRect(a*s,b*s,w*s,h*s);c.strokeRect(a*s,b*s,w*s,h*s)},roof=(a,b,w,h,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(a*s,b*s);c.lineTo((a+w/2)*s,(b-h)*s);c.lineTo((a+w)*s,b*s);c.closePath();c.fill();c.stroke()};
  c.fillStyle='rgba(20,14,8,.35)';c.beginPath();c.ellipse(0,s*.35,s*1.05,s*.32,0,0,7);c.fill();
  if(kind==='town'){R(-1,-.25,2,.55,'#b9ab90');for(const[a,f]of[[-.85,'#a5503a'],[-.2,'#8a4530'],[.4,'#a5503a']]){R(a,-.62,.5,.4,'#e2d4b4');roof(a-.06,-.62,.62,.34,f)}R(-.16,-1.02,.32,.5,'#cdbf9f');roof(-.24,-1.02,.48,.36,'#6a3a2a')}
  else if(kind==='castle'){R(-.62,-.7,1.24,1,'#a79d8b');for(const a of[-.9,.56]){R(a,-.98,.34,1.28,'#b9b0a0');for(const k of[0,.22])R(a+k,-1.1,.12,.12,'#b9b0a0')}for(const k of[-.5,-.2,.1,.38])R(k,-.82,.14,.12,'#a79d8b');c.fillStyle='#2a1c10';c.beginPath();c.arc(0,.3*s,.2*s,Math.PI,0);c.lineTo(.2*s,.3*s);c.lineTo(-.2*s,.3*s);c.fill()}
  else if(kind==='village'){for(const[a,b]of[[-.8,-.05],[.05,-.2],[-.3,.12]]){R(a,b-.3,.55,.34,'#d9c79e');roof(a-.08,b-.3,.71,.34,'#9a7a3e')}}
  else if(kind==='tower'){c.fillStyle='#2a2430';c.beginPath();c.moveTo(-.34*s,.3*s);c.lineTo(-.2*s,-1.7*s);c.lineTo(0,-2.1*s);c.lineTo(.2*s,-1.7*s);c.lineTo(.34*s,.3*s);c.closePath();c.fill();c.stroke();c.fillStyle='#86ece4';for(const b of[-1.5,-1,-.5,0])c.fillRect(-.05*s,b*s,.1*s,.16*s)}
  else if(kind==='gate'){const g=c.createRadialGradient(0,-.5*s,0,0,-.5*s,s);g.addColorStop(0,'#fff');g.addColorStop(.3,col);g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.beginPath();c.ellipse(0,-.5*s,.55*s,.95*s,0,0,7);c.fill();c.strokeStyle=col;c.lineWidth=s*.1;c.beginPath();c.ellipse(0,-.5*s,.4*s,.8*s,0,0,7);c.stroke()}}
 if(o.flag){c.strokeStyle='#1c130b';c.lineWidth=Math.max(1,s*.08);c.beginPath();c.moveTo(.75*s,-.3*s);c.lineTo(.75*s,-1.55*s);c.stroke();c.fillStyle=o.flag;c.beginPath();c.moveTo(.75*s,-1.55*s);c.lineTo(1.4*s,-1.36*s);c.lineTo(.75*s,-1.15*s);c.closePath();c.fill();c.stroke()}
 c.restore()}
function mvToken(c,p,x,y,s,col,me){const k=p?p.k:'me',im=artImg('icon/party_'+(me?'me':k));c.save();c.translate(x,y);c.fillStyle='rgba(20,14,8,.4)';c.beginPath();c.ellipse(0,s*.2,s*.7,s*.24,0,0,7);c.fill();
 if(im){c.drawImage(im,-s*1.1,-s*1.7,s*2.2,s*2.2);c.restore();return}c.lineJoin='round';c.strokeStyle=me?'#fff8e0':'#1c130b';c.lineWidth=Math.max(1.2,s*.1);
 if(k==='caravan'){c.fillStyle='#c9b48a';c.fillRect(-.7*s,-.75*s,1.4*s,.6*s);c.strokeRect(-.7*s,-.75*s,1.4*s,.6*s);c.fillStyle=col;c.beginPath();c.arc(0,-.75*s,.7*s,Math.PI,0);c.fill();c.stroke();c.fillStyle='#3a2a1a';for(const a of[-.42,.42]){c.beginPath();c.arc(a*s,-.08*s,.22*s,0,7);c.fill()}}
 else if(k==='cal'){const t=performance.now()/400;c.fillStyle='#1a0508';c.strokeStyle='#ff3b3b';c.lineWidth=s*.14;c.beginPath();for(let i=0;i<14;i++){const a=i*Math.PI/7+t*.2,r=(i%2?.75:1.5+Math.sin(t+i)*.15)*s;c.lineTo(Math.cos(a)*r,-.6*s+Math.sin(a)*r)}c.closePath();c.fill();c.stroke();c.fillStyle='#ff3b3b';c.beginPath();c.arc(0,-.6*s,.25*s,0,7);c.fill()}
 else{/* a rider under a banner */c.fillStyle=k==='mon'?'#3a2848':'#3b2c1e';c.beginPath();c.ellipse(0,-.28*s,.62*s,.3*s,0,0,7);c.fill();c.stroke();c.beginPath();c.arc(.56*s,-.56*s,.2*s,0,7);c.fill();c.stroke();
  if(k!=='mon'){c.fillStyle=col;c.beginPath();c.arc(-.05*s,-.78*s,.26*s,0,7);c.fill();c.stroke();c.beginPath();c.moveTo(-.3*s,-.5*s);c.lineTo(-.3*s,-1.9*s);c.stroke();c.fillStyle=col;c.beginPath();c.moveTo(-.3*s,-1.9*s);c.lineTo(.55*s,-1.68*s);c.lineTo(-.3*s,-1.38*s);c.closePath();c.fill();c.stroke()}
  else{c.fillStyle='#c59bff';c.beginPath();c.arc(.62*s,-.6*s,.07*s,0,7);c.fill()}}
 c.restore()}
/* labels step down out of each other's way, so a party standing on a town does not hide its name */
function mvLabel(c,t,x,y,col,sz){sz=Math.round((sz||12)*(TSCALE[META.set.ts]??1));c.font=`600 ${sz}px Alegreya,Georgia,serif`;c.textAlign='center';
 if(sz<17){const w=c.measureText(t).width/2+3,h=sz*.55,L=MV.lab||(MV.lab=[]);for(let n=0;n<3&&L.some(r=>Math.abs(r[0]-x)<r[2]+w&&Math.abs(r[1]-y)<r[3]+h);n++)y+=sz+1;/* DT5-04: far out, a name that still lies over another after three tries is left out; it was unreadable and hid the icon beneath */if(MV.cam.z<1.6&&sz<14&&L.some(r=>Math.abs(r[0]-x)<r[2]+w&&Math.abs(r[1]-y)<r[3]+h))return;L.push([x,y,w,h])}
 c.lineWidth=3;c.strokeStyle='rgba(20,14,8,.88)';c.strokeText(t,x,y);c.fillStyle=col||'#f1e6cc';c.fillText(t,x,y)}
function mvDraw(){const c=MV.ctx;if(!c||!S||!S.camp)return;MV.lab=[];MV.labOut=[];if(!MV.base||MV.seed!==S.seed)mvBase();mvOwn();const cp=S.camp,pp=cp.pp,z=MV.cam.z,W=MV.W,H=MV.H,m=me();
 MV.cam.x=clamp(MV.cam.x,0,MW);MV.cam.y=clamp(MV.cam.y,0,MH);c.setTransform(MV.dpr,0,0,MV.dpr,0,0);c.fillStyle='#22343a';c.fillRect(0,0,W,H);
 const[ox,oy]=mvS(0,0);c.imageSmoothingEnabled=true;c.drawImage(MV.base,ox,oy,MW*z,MH*z);c.drawImage(MV.own,ox,oy,MW*z,MH*z);
 const is=clamp(z*2.7,10,19),vis=(x,y)=>x>-40&&y>-40&&x<W+40&&y<H+40;
 /* the way ahead */
 if(m&&pp.path&&pp.path.length){c.strokeStyle='rgba(255,236,170,.85)';c.lineWidth=2;c.setLineDash([6,6]);c.beginPath();let[a,b]=mvS(pp.x,pp.y);c.moveTo(a,b);for(const p of pp.path){[a,b]=mvS(p[0],p[1]);c.lineTo(a,b)}c.stroke();c.setLineDash([]);c.fillStyle='#ffecaa';c.beginPath();c.arc(a,b,3.5,0,7);c.fill()}
 /* places */
 const LB=[];/* names are written after the icons, the place you are in or riding to first, then castles, towns, market towns, the rest: far out, the name left out for want of room is the least of them */
 for(const s of campSites()){const[x,y]=mvS(s.x,s.y);if(!vis(x,y))continue;const f=siteFac(s),st=cp.st[s.id]||{},big=s.kind!=='village'||!!s.mkt;mvIcon(c,s.mkt?'town':s.kind,x,y,s.mkt?is*.82:big?is:is*.72,'',{flag:s.kind==='tower'?null:f?f.color:'#8d8474'});
  if(st.siege){const t=performance.now()/200;c.fillStyle=`rgba(255,${120+Math.sin(t)*40|0},40,.9)`;c.beginPath();c.moveTo(x-is*.9,y-is*.2);c.quadraticCurveTo(x-is*1.25,y-is*1.1,x-is*.8,y-is*1.5+Math.sin(t)*2);c.quadraticCurveTo(x-is*.55,y-is*.8,x-is*.5,y-is*.2);c.fill()}
  if(st.raid>0){c.fillStyle='rgba(40,34,30,.6)';c.beginPath();c.arc(x,y-is*1.2,is*.4,0,7);c.arc(x+is*.3,y-is*1.7,is*.3,0,7);c.fill()}
  if(cp.tour&&cp.tour.site===s.id){c.fillStyle='#f2c94c';c.strokeStyle='#1c130b';c.lineWidth=1;c.beginPath();for(let i=0;i<10;i++){const a=i*Math.PI/5-Math.PI/2,r=i%2?is*.22:is*.5;c.lineTo(x-is*1.1+Math.cos(a)*r,y-is*1.3+Math.sin(a)*r)}c.closePath();c.fill();c.stroke()}
  if(big||z>3.2||pp.dest?.id===s.id)LB.push([pp.in===s.id||pp.dest?.id===s.id?0:s.kind==='castle'?1:s.kind==='town'?2:s.mkt?3:4,s.n,x,y+is*.6+11,pp.in===s.id?'#f2c94c':s.kind==='village'?'#e0d2b0':'#fff4d6',big?12.5:11])}
 LB.sort((a,b)=>a[0]-b[0]);MV.labN=0;for(const l of LB){const n0=(MV.lab||[]).length;mvLabel(c,l[1],l[2],l[3],l[4],l[5]);if((MV.lab||[]).length===n0)(MV.labOut=MV.labOut||[]).push(l[0])}
 if(m)for(const g of S.p.gates){if(g.x===undefined)continue;const[x,y]=mvS(g.x,g.y);if(!vis(x,y))continue;const col=g.red?'#ff5f57':RANKC[g.rank];mvIcon(c,'gate',x,y,is*.9,col);if(z>2.6)mvLabel(c,`${g.red?'Red gate':'Gate'} ${RANKS[g.rank][0]}`,x,y+is*.6+9,col,10.5)}
 /* parties */
 const L=parties().filter(p=>!p.in&&canSee(p)).sort((a,b)=>a.y-b.y);
 for(const p of L){const[x,y]=mvS(p.x,p.y);if(!vis(x,y))continue;const n=pN(p),f=F(p.fac),hos=m&&hostile(p),col=p.k==='bandit'?'#6b5a4c':p.k==='mon'?'#7b4bb0':f?f.color:'#8d8474',s=clamp(z*(p.k==='cal'?3.6:2+Math.min(1,n/60)*.9),8,p.k==='cal'?34:17);
  if(hos&&p.k!=='cal'){c.strokeStyle='rgba(255,70,50,.9)';c.lineWidth=1.6;c.beginPath();c.ellipse(x,y+s*.2,s*.95,s*.36,0,0,7);c.stroke()}mvToken(c,p,x,y,s,col);
  if(p.sg){c.fillStyle='#ffb14a';c.font='700 11px Alegreya,Georgia,serif';c.fillText('⚔',x+s,y-s)}
  if(z>2.4||pp.dest?.id===p.id||p.chase==='me')mvLabel(c,`${pName(p)} (${n})`,x,y+s*.6+10,hos?'#ffb3a7':p.k==='caravan'?'#e8dcb6':'#f1e6cc',10.5)}
 if(m&&!pp.in){const[x,y]=mvS(pp.x,pp.y),s=clamp(z*2.5,10,19),t=performance.now()/500;c.strokeStyle=`rgba(242,201,76,${.5+Math.sin(t)*.25})`;c.lineWidth=2;c.beginPath();c.ellipse(x,y+s*.2,s*1.15,s*.45,0,0,7);c.stroke();mvToken(c,null,x,y,s,F(m.fac)?.color||'#d9b45a',true)}
 else if(m&&pp.in){const s=site(pp.in),[x,y]=mvS(s.x,s.y),t=performance.now()/500;c.strokeStyle=`rgba(242,201,76,${.6+Math.sin(t)*.3})`;c.lineWidth=2.5;c.beginPath();c.ellipse(x,y+is*.2,is*1.5,is*.6,0,0,7);c.stroke()}
 if(!m){/* the Watcher sees people it follows */alive().filter(c2=>c2.fav).slice(0,14).forEach((c2,i)=>{const s=mainOf(c2.loc),[x,y]=mvS(s.x+(i%4-1.5)*2.2,s.y-5-((i/4)|0)*2);c.fillStyle='#fff4d6';c.strokeStyle='#1c130b';c.lineWidth=1.5;c.beginPath();c.arc(x,y,4,0,7);c.fill();c.stroke()})}
 /* realm names, when you stand far enough back */
 if(z<4.2){c.save();c.globalAlpha=clamp((4.2-z)/1.2,0,.85);for(const f of liveFacs()){const R=S.regions.filter(r=>r.o===f.id);if(!R.length)continue;const[x,y]=mvS(R.reduce((s,r)=>s+r.cx,0)/R.length,R.reduce((s,r)=>s+r.cy,0)/R.length-9),t=f.name.replace(/^The /,'').toUpperCase().split('').join('\u200a');c.font=`700 ${clamp(z*5.2,12,20)}px Alegreya,Georgia,serif`;c.textAlign='center';c.lineWidth=4;c.strokeStyle='rgba(20,14,8,.8)';c.strokeText(t,x,y);c.fillStyle=f.color;c.fillText(t,x,y);if(f.war&&F(f.war)){c.font='600 11px Alegreya,Georgia,serif';c.strokeText('at war with '+F(f.war).name,x,y+14);c.fillStyle='#ffb3a7';c.fillText('at war with '+F(f.war).name,x,y+14)}}c.restore()}
 /* night */
 const fr=cp.t%1,night=Math.max(0,-Math.sin(fr*6.283))**1.5*.26;if(night>.01){c.fillStyle=`rgba(8,12,36,${night})`;c.fillRect(0,0,W,H)}
 if(m&&S.me){const[x,y]=mvS(pp.x,pp.y),r=sightR()*z,g=c.createRadialGradient(x,y,r*.8,x,y,r*1.6);g.addColorStop(0,'rgba(20,14,8,0)');g.addColorStop(1,'rgba(20,14,8,.22)');c.fillStyle=g;c.fillRect(0,0,W,H)}
 MV.dirty=false}
/* ---------- the clock ---------- */
function mvBlocked(){if(!S||UI.view!=='game'||!S.camp||BT.on||UI.sheets.length||S.over||S.scene||UI.wres)return true;const cp=S.camp;if(cp.enc)return true;return!!(S.p&&busy())}
function mvHud(){const e=$('mvhud'),cp=S.camp,m=me();if(!e)return;if(S.p&&S.p.peace&&m&&typeof peaceCard==='function'&&peaceCard()){setTimeout(draw,0);return}const dn=(cp.d%DAYS)+1,hr=Math.floor(6+(cp.t%1)*24)%24,tm=hr<5?'night':hr<11?'morning':hr<17?'day':hr<21?'evening':'night',pp=cp.pp;
 let dst='';if(m&&pp.path&&pp.dest){const q=pp.dest.k==='site'?site(pp.dest.id).n:pp.dest.k==='party'?pName(cp.parties[pp.dest.id]||{name:'them'}):pp.dest.k==='gate'?'the gate':'';let d=0,a=pp.x,b=pp.y;for(const p of pp.path){d+=Math.hypot(p[0]-a,p[1]-b);[a,b]=p}dst=`${q?'To '+q:'Travelling'} · ${(d/mySpd()).toFixed(1)} days`}
 else if(m&&S.p.jail>0)dst=`Held captive · ${S.p.jail} days`;else if(m&&(cp.owe>0))dst='Time passes…';else if(m&&MV.wait)dst='Camped. Time is passing';else if(m&&pp.in)dst='At '+site(pp.in).n;else if(m)dst='Halted';
 const P=S.p;e.innerHTML=`<span class="chip"><b>${SEASON[S.tick%4]} ${year()}</b> day ${dn}, ${tm}</span>${m?`<span class="chip ${troopN()>=partyCap()?'warn':''}">Company <b>${troopN()+1}</b>/${partyCap()+1}</span>${typeof payShort==='function'&&payShort()&&payIn()<=3?`<span class="chip warn">Wages <b>${weekWage()}</b> in ${payIn()}d</span>`:''}<span class="chip ${foodDays()<3?'warn':''}">Food <b>${foodDays()>99?'99+':foodDays().toFixed(0)}</b>d</span><span class="chip ${P.mor<30?'warn':''}">Morale <b>${Math.round(P.mor)}</b></span>`:`<span class="chip">${alive().length} souls</span><span class="chip ${S.threat>70?'warn':''}">Calamity <b>${Math.round(S.threat)}%</b></span>`}`;
 /* DT22-03 (Dot): the purse at the top was only written by a full redraw, so while camped or waiting it kept last week's figure after wages were paid */if(m){const hg=$('hdgold'),hf=$('hdfame'),g=String(num(m.gold)),f=String(num(m.fame));if(hg&&hg.textContent!==g)hg.textContent=g;if(hf&&hf.textContent!==f)hf.textContent=f}
 const s=$('mvstat');if(s)s.textContent=dst;const t=$('mvtick');if(t){const l=m?S.p.life.at(-1):S.log.at(-1);t.textContent=l?l.t:''}
 const pb=$('mvplay');if(pb){pb.textContent=MV.run&&(pp.path||MV.wait||!m)?'❚❚':'▶';pb.classList.toggle('on',MV.run&&!!(pp.path||MV.wait||!m))}const sb=$('mvspd');if(sb)sb.textContent='×'+MV.speed;const wb=$('mvwait');if(wb){wb.classList.toggle('on',MV.wait);wb.textContent=MV.wait?'Break camp':'Wait'}}
function mvFrame(now){requestAnimationFrame(mvFrame);const dt=Math.min(.1,(now-MV.last)/1000);MV.last=now;if(!S||UI.view!=='game'||!S.camp||BT.on||!$('mapcv'))return;if(MV.cv!==$('mapcv')||!MV.W)mvSize();const cp=S.camp,pp=cp.pp,m=me();let moved=false,stop=false;
 if(!mvBlocked()){
  if(cp.owe>0){const d=Math.min(cp.owe,dt*5);cp.owe-=d;if(cp.owe<.01)cp.owe=0;stop=campStep(d);moved=true}
  else if(MV.run&&(m?(pp.path||MV.wait):true)){stop=campStep(dt/2.4*MV.speed*(m?1:2));moved=true}
  if(moved){if(m&&MV.follow&&!pp.in){MV.cam.x+=(pp.x-MV.cam.x)*Math.min(1,dt*4);MV.cam.y+=(pp.y-MV.cam.y)*Math.min(1,dt*4)}
   if(m&&!pp.path&&!MV.wait&&!cp.owe)MV.run=false;
   if(cp.arr){const a=cp.arr;cp.arr=0;MV.wait=false;if(a===1)(typeof siteOpen==='function'?siteOpen:id=>open({k:'site',id}))(pp.in);else if(a===2)openGateHere()}
   else if(stop||S.over||(S.p&&busy())||S.scene){MV.wait=false;draw()}
   if(cp.d-MV.saveD>=7||cp.d<MV.saveD){MV.saveD=cp.d;saveGame()}}}
 MV.hudT-=dt;if(MV.hudT<=0||moved&&MV.hudT<.2){MV.hudT=.25;mvHud()}
 MV.idle=(MV.idle||0)+dt;if(moved||MV.dirty||MV.idle>.14){MV.idle=0;mvDraw()}}
function openGateHere(){const pp=S.camp.pp,d=pp.dest;pp.dest=null;const i=S.p.gates.findIndex(g=>d&&Math.hypot(g.x-d.gx,g.y-d.gy)<1);if(i>=0)open({k:'gate',i})}
/* ---------- touching the map ---------- */
function mvInput(){const w=$('mapwrap');if(!w||w._mv)return;w._mv=1;const P=new Map;let moved=0,pinch=0;
 w.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;P.set(e.pointerId,[e.clientX,e.clientY]);moved=0;if(P.size===2){const[a,b]=[...P.values()];pinch=Math.hypot(a[0]-b[0],a[1]-b[1])}try{w.setPointerCapture(e.pointerId)}catch{}});
 w.addEventListener('pointermove',e=>{const p=P.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];P.set(e.pointerId,[e.clientX,e.clientY]);
  if(P.size===2){const[a,b]=[...P.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(pinch)MV.cam.z=clamp(MV.cam.z*d/pinch,MV.zmin,MV.zmax);pinch=d;moved=99}else{moved+=Math.abs(dx)+Math.abs(dy);if(moved>8){MV.cam.x-=dx/MV.cam.z;MV.cam.y-=dy/MV.cam.z;MV.follow=false}}MV.dirty=true});
 const up=e=>{const had=P.delete(e.pointerId);if(P.size<2)pinch=0;if(had&&moved<=8&&e.type==='pointerup'){const r=w.getBoundingClientRect();mvTap(e.clientX-r.left,e.clientY-r.top)}};w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up);
 w.addEventListener('wheel',e=>{e.preventDefault();const r=w.getBoundingClientRect(),[mx,my]=mvM(e.clientX-r.left,e.clientY-r.top),z0=MV.cam.z;MV.cam.z=clamp(z0*(e.deltaY>0?.88:1.14),MV.zmin,MV.zmax);const k=1-z0/MV.cam.z;MV.cam.x+=(mx-MV.cam.x)*k;MV.cam.y+=(my-MV.cam.y)*k;MV.dirty=true},{passive:false})}
/* the place whose written name lies under a screen point, if any (same rule for which names are shown as in the drawing) */
function mvLabelAt(px,py){const cp=S.camp,z=MV.cam.z,is=clamp(z*2.7,10,19);for(const s of campSites()){const big=s.kind!=='village'||!!s.mkt;if(!(big||z>3.2||cp.pp.dest?.id===s.id))continue;const[x,y]=mvS(s.x,s.y),ly=y+is*.6+11,w=String(s.n).length*(big?6.6:5.9)/2+4;if(Math.abs(px-x)<=w&&py>=ly-12&&py<=ly+5)return s}return null}
function mvTap(px,py){if(!S||!S.camp||mvBlocked())return;const cp=S.camp,m=me(),[x,y]=mvM(px,py),z=MV.cam.z,near=(o,r)=>Math.hypot(o.x-x,o.y-y)*z<r;
 const onName=mvLabelAt(px,py);let p=parties().filter(p=>!p.in&&canSee(p)&&near(p,20)).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0],s=campSites().filter(s=>near(s,22)).sort((a,b)=>Math.hypot(a.x-x,a.y-y)-Math.hypot(b.x-x,b.y-y))[0];/* DT2-07: a tap on a place's written name means that place, unless the finger is squarely on a company *//* DT5-04: nor when the finger is squarely on another place's icon, which a neighbour's name can lie across when far out */if(onName&&!(p&&near(p,9))&&!(s&&s!==onName&&near(s,Math.max(7,clamp(z*2.7,10,19)*.6)))){s=onName;p=null}
 if(!m){if(p&&p.lead)return A.open(p.lead);if(s){UI.sel=s.reg;return open({k:'region',i:s.reg})}const g=regAt(x,y);if(g>=0){UI.sel=g;open({k:'region',i:g})}return}
 if(S.p.jail>0)return UI.toast('You are a prisoner. Wait for your chance');
 const gi=S.p.gates.findIndex(g=>g.x!==undefined&&near(g,20)),was=cp.pp.in;MV.wait=false;MV.follow=true;
 if(p&&(!s||Math.hypot(p.x-x,p.y-y)<Math.hypot(s.x-x,s.y-y))){goParty(p.id);if(MV.run||!META.set.confirm)UI.toast((hostile(p)?'Riding to meet ':'Riding to ')+pName(p))}
 else if(s){if(cp.pp.in===s.id)return (typeof siteOpen==='function'?siteOpen:id=>open({k:'site',id}))(s.id);goSite(s.id)}
 else if(gi>=0)goGate(gi);else{if(!isLand(x,y)&&!nearLand(x,y))return;goPoint(x,y)}
 /* the first tap shows the route and its length; the second, or the play button, sets out */
 {const key=JSON.stringify(cp.pp.dest);if(MV.run||MV.pend===key||!META.set.confirm){MV.run=true;MV.pend=null}else{MV.pend=key;UI.toast('Route marked. Tap it again, or press ▶, to set out')}}
 sfx('tap');if(was!==cp.pp.in)draw();mvHud();MV.dirty=true}
Object.assign(A,{mvplay(){const m=me(),pp=S.camp.pp;if(m&&!pp.path&&!MV.wait){if(pp.in)return UI.toast('Tap the map to choose where to ride');MV.wait=true;MV.run=true}else MV.run=!MV.run;if(!MV.run)MV.wait=false;mvHud()},mvspd(){MV.speed=MV.speed===1?2:MV.speed===2?4:1;mvHud()},mvwait(){MV.wait=!MV.wait;MV.run=MV.wait;if(MV.wait){S.camp.pp.path=null;S.camp.pp.dest=null}mvHud()},mvcentre(){mvCentre()},
 mvzoom(d){MV.cam.z=clamp(MV.cam.z*(+d>0?1.35:.74),MV.zmin,MV.zmax);MV.dirty=true}});
document.addEventListener('keydown',e=>{if(!S||UI.view!=='game'||BT.on||e.target.closest('input,textarea,select'))return;if(e.key===' '){e.preventDefault();A.mvplay()}});
requestAnimationFrame(mvFrame);
