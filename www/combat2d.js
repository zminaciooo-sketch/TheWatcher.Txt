/* Experimental, opt-in 2D combat art. Renderer only: btStep/svStep, collision, saves and outcomes remain authoritative. */
(()=>{
'use strict';
const base={open:btOpen,close:btClose,draw:bt2Draw,point:btPoint,cam:btCam,offer:btOffer};
const P={active:false,session:false,prev:null,stats:{},cam:null,patterns:new WeakMap(),gateStats:{hero:0,grunt:0,fast:0,brute:0,spit:0,dash:0,elite:0,floor:0,vfx:0}};
P.enabled=()=>!!META.set.combat2d;
const C=96,COLS=4,baseOffset={idle:0,walk:12,attack:28},gruntOffset={idle:0,walk:8,attack:20};
const clip={idle:12,walk:16,attack:16};
// ART is intentionally shared with menus/portraits. Bound only decoded combat atlases that
// have not been used recently. Never evict active-frame or pending assets, and keep GPU frame
// cost proportional to visible art; local assets can be decoded again if the player returns.
const artTouch=new Map(),artCap=56*1024*1024;let artSweep=-Infinity,artEvicted=0,artIdleSweeps=0,artIdleTimer=0;
const artBytes=im=>((im?.naturalWidth||im?.width||0)*(im?.naturalHeight||im?.height||0)*4);
P.assetCacheInfo=()=>{const keys=Object.keys(ART.img).filter(k=>k.startsWith('combat/'));return{loaded:keys.length,estimatedBytes:keys.reduce((n,k)=>n+artBytes(ART.img[k]),0),cap:artCap,evicted:artEvicted,idleSweeps:artIdleSweeps}};
function pruneArt(now,idle=false){
 if(!idle&&now-artSweep<900)return;artSweep=now;const keys=Object.keys(ART.img).filter(k=>k.startsWith('combat/'));
 for(const k of keys)if(!artTouch.has(k))artTouch.set(k,now);
 let n=keys.reduce((v,k)=>v+artBytes(ART.img[k]),0);
 if(n<=artCap)return;
 for(const k of keys.sort((a,b)=>(artTouch.get(a)||0)-(artTouch.get(b)||0))){
  if(n<=artCap)break;if((!idle&&now-(artTouch.get(k)||now)<5000)||ART.st[k]!==2)continue;
  n-=artBytes(ART.img[k]);delete ART.img[k];delete ART.st[k];artTouch.delete(k);artEvicted++;
 }
}
const get=k=>{const full='combat/'+k,im=artImg(full),now=performance.now();if(im)artTouch.set(full,now);pruneArt(now);return im};
// get() no longer runs after returning to menus, so settle any soft-cap overshoot once the combat view has been idle.
function scheduleArtIdleSweep(){clearTimeout(artIdleTimer);if(!P.assetCacheInfo().loaded)return;artIdleTimer=setTimeout(()=>{if(BT.on||SV.on)return;artIdleSweeps++;pruneArt(performance.now(),true)},5300)}
const direction=a=>Math.sin(a)<0?'rear':'front';
const packKey=(family,a,kit)=>[family,direction(a),kit].join('-');
const frameIndex=(action,t,swing,idx,n)=>action==='attack'?Math.min(n-1,Math.floor((1-Math.min(1,swing/.32))*n)):Math.floor((t*(action==='walk'?14:8)+(idx||0)*1.71)%n);
const drawFrame=(c,img,n,x,y,size,flip,cell=C,body=null)=>{c.save();try{c.translate(x,y);if(body)c.scale((flip?-1:1)*body.x,body.y);else if(flip)c.scale(-1,1);c.drawImage(img,n%COLS*cell,Math.floor(n/COLS)*cell,cell,cell,-size/2,-size*116/160,size,size)}finally{c.restore()}};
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
 let c=P.cam;if(BT.phase==='plan'){c.x=FW/2;c.y=FH/2;c.zoom=1;
  // director, D-49 (owner: "Show only the near side"): on a wide screen the whole 440x640 field was a narrow upright strip. While placing, frame the player's own zone and a little beyond it; P.planWhole (the "Whole field" button) shows it all.
  if(!P.planWhole&&BT.vw>BT.vh*1.15&&typeof btZone==='function'){const[z0,z1]=btZone(),top=Math.max(0,z0-70),base=Math.min(BT.vw/FW,BT.vh/FH);c.zoom=clamp(Math.min(BT.vw/FW,BT.vh/(FH-top))/base,1,3.1);c.y=(top+FH)/2}
  return fitBounds()}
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
// Select the visual body kit from the same real armour slot/fit precedence as portraits.
// This read-only lookup deliberately does not call eqOf(), which may initialise NPC equipment.
const identityOutfitKit=actor=>{
 if(!actor?.look||actor.cal)return null;const eq=actor.id===S.me?S.p?.eq:(S.p?.party||[]).includes(actor.id)?actor.eq:null;
 const arm=itemBase(eq?.a),fit=ARMFIT[arm]||actor.look.fit;
 return fit==='armor'?'heavy':fit==='robe'||fit==='gown'?'robe':'light'
};
P.identityOutfitKit=identityOutfitKit;
// The 16 native weapon names share 15 distinct authored clip families (Saber and
// Longsword share sword). Reuse original art for matching kits; only missing named
// red variants are baked. Missing/unavailable variants keep the original correct weapon.
const NATIVE_BODY={
 'ranged-bow':'light','ranged-crossbow':'light','ranged-staff':'light','ranged-wand':'light','ranged-knives':'light',
 'melee-dagger':'light','melee-axe':'heavy','melee-hammer':'heavy','melee-fan':'light','melee-whip':'light',
 'line-rapier':'light','line-halberd':'heavy','line-glaive':'heavy'
};
let outfitManifest=null,outfitAvailable=null;
const outfitHas=family=>{if(!ART.list)return true;if(outfitManifest!==ART.list){outfitManifest=ART.list;outfitAvailable=new Set(ART.list)}return outfitAvailable.has('combat/'+family+'-front-red.png')&&outfitAvailable.has('combat/'+family+'-rear-red.png')};
const identityOutfitFamily=(base,kit)=>{
 if(!kit)return base;let chosen=base;
 if(base==='directional'||base==='levy-sword')chosen=kit==='heavy'?'directional':kit==='robe'?'robe-sword':'levy-sword';
 else if(base==='spear'||base==='levy-spear')chosen=kit==='heavy'?'spear':kit==='robe'?'robe-spear':'levy-spear';
 else if(base==='ranged-staff'&&kit==='robe')chosen='robe-staff';
 else if(NATIVE_BODY[base]&&NATIVE_BODY[base]!==kit)chosen=kit+'-'+base;
 return outfitHas(chosen)?chosen:base
};
P.identityOutfitFamily=identityOutfitFamily;
const atlasKey=u=>{
 if(u.type==='cav')return packKey('mounted-'+(['r3c','r4c'].includes(u.tid)?'lance':'sword'),u.a||0,u.team?'blue':'red');
 if(u.type==='arc'&&u.tid==='h2b')return packKey('ranged-sling',u.a||0,u.team?'blue':'red');
 if(u.type==='arc')return packKey('ranged-'+(['r2b','r3b','r4b','x2'].includes(u.tid)?'crossbow':'bow'),u.a||0,u.team?'blue':'red');
 if(u.type==='mag'&&u.tid!=='m4')return packKey('ranged-staff',u.a||0,u.team?'blue':'red');
 if(u.type==='inf'&&['h1','h2'].includes(u.tid))return packKey('melee-dagger',u.a||0,u.team?'blue':'red');
 if(u.type==='spr'&&u.tid==='d3')return packKey('line-halberd',u.a||0,u.team?'blue':'red');
 if(!['inf','spr'].includes(u.type))return null;
 const low=!u.hero&&u.tier<=2,w=u.type==='spr'?'spear':'sword',family=low?'levy-'+w:w==='sword'?'directional':'spear';
 return packKey(family,u.a||0,u.team?'blue':'red')
};
// Named fighters use the same weapon animation and semantic skin/hair/cloth masks.
// Original generic troop art stays untouched, and missing art falls back to the existing kit.
const identityCache=new Map(),identityMax=20,identityHex=h=>/^#[0-9a-f]{6}$/i.test(h||''),identityRGB=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
P.identityStats={hits:0,builds:0,evictions:0};let identityLastBuild=-Infinity;
// Exact portrait back-hair silhouettes. Existing front/rear head mask anchors each frame.
// v1 long and ponytail retain their approved placement; other styles use sex-specific v2 art.
const HAIR_SHAPES={
 long:{crop:[94,197,320,291],w:1.52,rw:1.42,h:1.40,at:.79,over:true,v1:true},
 ponytail:{crop:[239,182,174,317],w:.92,rw:.92,h:1.48,at:.79,side:true,v1:true},
 bob:{crop:[76,132,350,215],w:1.42,rw:1.39,h:.78,at:.33,over:true},
 wavy:{crop:[48,166,400,283],w:1.62,rw:1.48,h:1.46,at:.64,over:true},
 twin:{crop:[76,172,350,310],w:1.62,rw:1.55,h:1.50,at:.60,over:true},
 braid:{crop:[242,182,187,309],w:.94,rw:.84,h:1.55,at:.69,side:true,over:true},
 bun:{crop:[266,12,165,155],w:.70,rw:.73,h:.71,at:-.39,crown:true},
 mane:{crop:[15,175,475,315],w:1.94,rw:1.72,h:1.50,at:.65,over:true},
 cascade:{crop:[28,159,453,348],w:1.68,rw:1.50,h:1.74,at:.61,over:true}
};
const identityShape=L=>HAIR_SHAPES[L.hb]?L.hb:null;
const identityShapeKey=(shape,actor)=>!shape?null:HAIR_SHAPES[shape].v1?'part/hb/'+shape:'part/v2/'+(actor.sex==='f'?'f':'m')+'/hb/'+shape;
const identityHairShape=(tile,mask,shape,im,hair,rear)=>{
 if(!shape||!im)return tile;const cfg=HAIR_SHAPES[shape];
 const source=partTone(im,hair,'hair'),dest=document.createElement('canvas');dest.width=tile.width;dest.height=tile.height;
 const g=dest.getContext('2d'),over=rear&&!cfg.crown||cfg.over;if(over)g.drawImage(tile,0,0);
 const W=tile.width;
 for(let f=0;f<44;f++){const bx=f%4*96,by=Math.floor(f/4)*96;let minX=96,maxX=-1,minY=96,maxY=-1;
  for(let y=0;y<96;y++)for(let x=0;x<96;x++){const i=((by+y)*W+bx+x)*4;if(mask[i+1]>100){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y)}}
  if(maxX<minX||maxY<minY)continue;const w=maxX-minX+1,h=maxY-minY+1,cx=bx+(minX+maxX)/2,cy=by+minY+h*cfg.at;
  const sway=!cfg.crown&&f>=12&&f<28?Math.sin((f-12)/16*Math.PI*2)*w*.06:0,dw=w*(rear?cfg.rw:cfg.w),dh=w*cfg.h;
  const dx=cx+(cfg.crown?(rear?-dw*.15:w*.08):cfg.side?(rear?-dw*.48:w*.06):-dw/2)+sway;
  g.save();g.beginPath();g.rect(bx+1,by+1,94,94);g.clip();g.drawImage(source,...cfg.crop,dx,cy,dw,dh);g.restore();
 }
 if(!over)g.drawImage(tile,0,0);return dest
};
// Reuse the canonical portrait fringe and accessories at the per-frame semantic head anchor.
// A rear view never shows frontal face accessories; only the outer crest and head ornaments.
const FRONT_HAIR=new Set(['short','messy','sidepart','curtain','fringe','swept','spiky','slick','hime','buzz','bald']);
const HEAD_ORNAMENT=new Set(['circlet','crown','horns','demonhorns','halo','hood','hat','headband','hairpin']);
const FACE_ORNAMENT=new Set(['glasses','monocle','eyepatch','blindfold','mask','earring']);
const REAR_HEAD=new Set(['crown','horns','demonhorns','halo','hood','hat','headband','hairpin']);
const identityHeadKey=(t,id,actor)=>'part/v2/'+(actor.sex==='f'?'f':'m')+'/'+t+'/'+id;
const identityHeadParts=(L,actor,rear)=>{
 const front=FRONT_HAIR.has(L.hf)?L.hf:null;
 const keys={front:front&&front!=='bald'&&identityHeadKey('hf',front,actor),acc:!rear&&FACE_ORNAMENT.has(L.acc)&&identityHeadKey('acc',L.acc,actor),head:HEAD_ORNAMENT.has(L.head)&&(!rear||REAR_HEAD.has(L.head))&&identityHeadKey('head',L.head,actor)};
 for(const field of ['face','eyes','brow','mark','beard','ears'])if((!rear||field==='ears')&&LOOK[field].includes(L[field])&&!['none','human'].includes(L[field]))keys[field]=identityHeadKey(field,L[field],actor);
 const result={front,keys};for(const k of Object.keys(keys))result[k+'Img']=keys[k]&&artImg(keys[k]);return result
};
const identityHeadFrames=(mask,W)=>{
 const frames=[];for(let f=0;f<44;f++){const bx=f%4*96,by=Math.floor(f/4)*96;let minX=96,maxX=-1,minY=96,maxY=-1;
  for(let y=0;y<96;y++)for(let x=0;x<96;x++){const i=((by+y)*W+bx+x)*4;if(mask[i+1]>100){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y)}}
  if(maxX<minX||maxY<minY)continue;const w=maxX-minX+1,h=maxY-minY+1;frames.push({bx,by,minX,maxX,minY,maxY,w,h,cx:bx+(minX+maxX)/2,cy:by+minY})
 }return frames
};
const identityScalp=(tile,mask,parts,skin,rear,frames)=>{
 if(!parts.front||parts.front!=='bald'&&!parts.frontImg)return tile;
 const g=tile.getContext('2d',{willReadFrequently:true}),W=tile.width,bald=parts.front==='bald';
 // Turn just the old hair region into a shaded scalp; untouched eye/face, cloth, and weapons.
 // On the rear the generic nape is a convincing base for a crest, and is only cleared for bald.
 if(!rear||bald){const D=g.getImageData(0,0,W,tile.height),p=D.data,c=identityRGB(skin);
  for(const a of frames)for(let y=a.minY;y<=a.maxY;y++)for(let x=a.minX;x<=a.maxX;x++){
   const i=((a.by+y)*W+a.bx+x)*4,weight=mask[i+1]/255;if(!weight||!p[i+3])continue;
   const nx=(x-(a.minX+a.maxX)/2)/(a.w/2),ny=(y-a.minY)/(a.h-1||1),shade=.75+.31*(1-Math.abs(nx+.2))+.13*(1-ny);
   for(let j=0;j<3;j++)p[i+j]=p[i+j]*(1-weight)+Math.max(0,Math.min(255,c[j]*shade))*weight
  }g.putImageData(D,0,0)
 }
 return tile
};
const identityFringe=(tile,parts,hair,rear,frames)=>{
 if(!parts.frontImg)return tile;const g=tile.getContext('2d'),im=partTone(parts.frontImg,hair,'hair');
 for(const a of frames){const sc=a.w/255,top=a.cy-55*sc;g.save();g.beginPath();g.rect(a.bx+1,a.by+1,94,94);g.clip();if(rear){g.beginPath();g.rect(a.bx,a.cy-a.w*.35,96,a.h*.55+a.w*.35);g.clip()}
  g.drawImage(im,a.cx-257*sc,top,512*sc,512*sc);g.restore()
 }return tile
};
// The frontal portrait is projected into the existing oblique head zone, not pasted as a bust.
// A small proportional jaw adjustment reinforces the five actual existing face plates at 96px.
const FACE_PROJECTION={oval:[1,1],sharp:[.91,1.04],round:[1.11,.88],square:[1.10,.96],long:[.91,1.10]};
const identityInk=(im,bounds,gain,shade=1)=>{const c=partCv('identityInk'),g=c.g;g.drawImage(im,0,0,512,512);const {x,y,w,h}=bounds,D=g.getImageData(x,y,w,h),p=D.data;for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;p[i+3]=Math.min(255,p[i+3]*gain);for(let j=0;j<3;j++)p[i+j]*=shade}g.putImageData(D,x,y);return c};
const identityFaceLayers=(tile,parts,L,hair,rear,frames)=>{
 const g=tile.getContext('2d');
 const draw=(im,fn)=>{if(!im)return;for(const a of frames){const sx=a.w/255,sy=a.h/240,eye=a.cy+a.h*.83;g.save();g.beginPath();g.rect(a.bx+1,a.by+1,94,94);g.clip();fn(im,a,sx,sy,eye);g.restore()}};
 // Both elf and beast ears are silhouette identity in both views; rear uses only their alpha silhouette.
 if(parts.earsImg)draw(partTone(parts.earsImg,L.ears==='beast'?hair:L.skin,L.ears==='beast'?'hair':'skin'),(im,a,sx,sy,eye)=>{
  const sc=a.w/232,top=a.cy-55*sc;g.drawImage(im,a.cx-257*sc,top,512*sc,512*sc)
 });
 if(rear)return tile;
 if(parts.faceImg)draw(partTone(parts.faceImg,L.skin,'skin'),(im,a,sx,sy,eye)=>{
  const [wx,hy]=FACE_PROJECTION[L.face]||[1,1],x=sx*wx,y=sy*hy;
  // The source face file contains a neck and shoulders; crop at the portrait jaw/ear limits only.
  g.beginPath();g.rect(a.cx-a.w*.52,a.cy+a.h*.50,a.w*1.04,a.h*.53+3);g.clip();g.globalAlpha=.72;
  g.drawImage(im,152,195,210,150,a.cx+(152-257)*x,eye+(195-224)*y,210*x,150*y);
 });
 const detail=(im,kind,scaleX=1,scaleY=1)=>draw(im,(src,a,sx,sy,eye)=>{
  const x=sx*scaleX,y=sy*scaleY;
  // Each image has alpha outside its single feature; the shared transparent plate keeps anatomy anchored.
  g.drawImage(src,a.cx-257*x,eye-224*y,512*x,512*y)
 });
 if(parts.markImg){const I=partInfo(parts.markImg),gain={scar:2.6,cheekscar:2.6,freckles:2.8,mole:2.2,rune:2.0,tattoo:1.55,warpaint:1.25,blush:1.1}[L.mark]||1,ink=identityInk(parts.markImg,I,gain,['scar','cheekscar','freckles'].includes(L.mark)?.73:1);
  const local=['scar','cheekscar','mole','tattoo','rune'].includes(L.mark),stretch=L.mark==='mole'?2.8:local?1.55:1.05;
  draw(ink,(src,a,sx,sy,eye)=>{const w=I.w*sx,h=I.h*sy,dx=a.cx+(I.x+I.w/2-257)*sx,dy=eye+(I.y+I.h/2-224)*sy,hy=local?stretch:1.24;g.drawImage(src,I.x,I.y,I.w,I.h,dx-w*stretch/2,dy-h*hy/2,w*stretch,h*hy)})
 }
 if(parts.eyesImg)detail(parts.eyesImg,'eyes',1.02,1.35);
 if(parts.browImg)detail(partTone(parts.browImg,dark(hair,.24),'hair'),'brow',1.03,1.25);
 if(parts.beardImg){const beard=partTone(parts.beardImg,dark(hair,.13),'hair'),im=L.beard==='stubble'?identityInk(beard,partInfo(parts.beardImg),2.1,.9):beard;detail(im,'beard',1.05,1.04)}
 return tile
};
const identityHeadOrnaments=(tile,parts,rear,frames)=>{
 if(!parts.accImg&&!parts.headImg)return tile;const g=tile.getContext('2d');
 for(const a of frames){const sc=a.w/255,top=a.cy-55*sc;g.save();g.beginPath();g.rect(a.bx+1,a.by+1,94,94);g.clip();
  // Eyes/lower face follow the actual canonical portrait alignment. The renderer is tiny;
  // keep spectacles and patches front-only instead of drawing false eyes on the rear.
  if(parts.accImg){
   if(parts.keys.acc.endsWith('/earring')){const I=partInfo(parts.accImg),w=I.w*sc,h=I.h*sc;g.drawImage(parts.accImg,I.x,I.y,I.w,I.h,a.cx+(I.x-257)*sc-w*.3,top+I.y*sc+a.h*.11-h*.12,w*1.6,h*1.24)}
   else g.drawImage(parts.accImg,a.cx-257*sc,top+a.h*.11,512*sc,512*sc)
  }
  if(parts.headImg){
   if(rear&&parts.keys.head.endsWith('/hood')){
    // The front hood has an open face; its rear is a continuous cloth panel.
    // Draw the portrait crown, and use its cloth palette for the closed back, not a second face opening.
    g.save();g.beginPath();g.rect(a.bx,a.cy-a.w*.6,96,a.h*.85+a.w*.6);g.clip();g.drawImage(parts.headImg,a.cx-257*sc,top,512*sc,512*sc);g.restore();
    const grad=g.createLinearGradient(a.cx-a.w*.45,a.cy,a.cx+a.w*.45,a.cy+a.h);grad.addColorStop(0,'#a17a63');grad.addColorStop(.4,'#79503e');grad.addColorStop(1,'#48292b');g.fillStyle=grad;g.beginPath();g.moveTo(a.cx,a.cy-a.w*.07);g.quadraticCurveTo(a.cx-a.w*.46,a.cy+a.h*.17,a.cx-a.w*.40,a.cy+a.h*.85);g.quadraticCurveTo(a.cx,a.cy+a.h*1.03,a.cx+a.w*.40,a.cy+a.h*.85);g.quadraticCurveTo(a.cx+a.w*.46,a.cy+a.h*.17,a.cx,a.cy-a.w*.07);g.fill();
   }else g.drawImage(parts.headImg,a.cx-257*sc,top,512*sc,512*sc)
  }g.restore()
 }return tile
};
// Restrained stature/width proof from the existing body editor's actual fields. Scaling is
// renderer-only around the established ground anchor. It does not change hitboxes or simulation.
const identityBody=actor=>{
 if(!actor?.look||actor.cal)return null;const L=actor.look,B=L.b||{},i=Math.max(0,LOOK.build.indexOf(L.build)),f=actor.sex==='f',m=actor.sex==='m';
 const v=(k,d)=>typeof B[k]==='number'&&Number.isFinite(B[k])?clamp(B[k],0,100):d;
 const h=v('h',28+i*14),sho=v('sho',(f?28:m?52:40)+i*6),mus=v('mus',12+i*18);
 return{x:clamp(1+(sho-50)*.0022+(mus-50)*.0009,.90,1.12),y:clamp(1+(h-50)*.0014,.93,1.07)}
};
P.identityBody=identityBody;
// Exact actual equipped weapon art, composited once per identity atlas on the native pose anchors.
// A shared weaponless body is reused by every compatible standard/relic item in that family.
const WEAPON_LAYER_DATA={"items":{"saber":["sword",45,211,235,12],"longsword":["sword",42,214,238,11],"oathkeeper":["sword",47,213,239,11],"windreaver":["sword",47,214,242,11],"worldsedge":["sword",40,211,239,12],"skysplitter":["sword",43,217,243,11],"spear":["spear",110,148,234,11],"gatefang":["spear",109,145,245,11],"prayerspear":["spear",110,145,245,11],"glaive":["glaive",101,166,235,11],"stairbrand":["glaive",102,160,243,10],"bow":["bow",109,129,236,10,19,245],"heartstring":["bow",105,134,235,12,17,245]},"positions":{"sword":{"front":[[40.2,49.5,52.2054,64.8662],[40.2,49.695,52.2054,65.0612],[40.2,49.8377,52.2054,65.204],[40.2,49.89,52.2054,65.2562],[40.2,49.8377,52.2054,65.204],[40.2,49.695,52.2054,65.0612],[40.2,49.5,52.2054,64.8662],[40.2,49.305,52.2054,64.6712],[40.2,49.1623,52.2054,64.5285],[40.2,49.11,52.2054,64.4762],[40.2,49.1623,52.2054,64.5285],[40.2,49.305,52.2054,64.6712],[40.2,50.1,52.2054,65.4662],[41.2332,49.9243,53.2386,65.2905],[42.1092,49.5,54.1146,64.8662],[42.6945,49.0757,54.6999,64.4419],[42.9,48.9,54.9054,64.2662],[42.6945,49.0757,54.6999,64.4419],[42.1092,49.5,54.1146,64.8662],[41.2332,49.9243,53.2386,65.2905],[40.2,50.1,52.2054,65.4662],[39.1668,49.9243,51.1722,65.2905],[38.2908,49.5,50.2962,64.8662],[37.7055,49.0757,49.7109,64.4419],[37.5,48.9,49.5054,64.2662],[37.7055,49.0757,49.7109,64.4419],[38.2908,49.5,50.2962,64.8662],[39.1668,49.9243,51.1722,65.2905],[40.2816,50.3766,53.8275,64.4037],[35.7146,50.0773,45.509,66.9391],[27.2905,46.6319,28.1844,66.1114],[22.4803,41.8486,16.6059,60.4428],[21.1539,39.708,13.0013,57.422],[20.3213,36.2642,8.9012,52.0703],[28.6951,46.2513,29.9422,65.7114],[53.4853,43.6933,72.9007,45.5069],[58.5334,34.5135,75.8654,25.5776],[58.4809,32.7653,74.8487,22.166],[58.0771,32.5968,74.2941,21.7682],[57.1966,36.5786,75.341,29.4351],[54.0549,42.5144,73.5505,42.0984],[48.4148,47.4249,66.6322,54.3804],[42.7618,49.7707,57.9812,61.9617],[40.2816,50.3766,53.8275,64.4037]],"rear":[[57.0,47.4,71.4913,60.448],[57.0,47.595,71.4913,60.643],[57.0,47.7377,71.4913,60.7858],[57.0,47.79,71.4913,60.838],[57.0,47.7377,71.4913,60.7858],[57.0,47.595,71.4913,60.643],[57.0,47.4,71.4913,60.448],[57.0,47.205,71.4913,60.253],[57.0,47.0623,71.4913,60.1103],[57.0,47.01,71.4913,60.058],[57.0,47.0623,71.4913,60.1103],[57.0,47.205,71.4913,60.253],[57.0,48.0,71.4913,61.048],[55.9668,47.8243,70.4581,60.8723],[55.0908,47.4,69.5821,60.448],[54.5055,46.9757,68.9968,60.0238],[54.3,46.8,68.7913,59.848],[54.5055,46.9757,68.9968,60.0238],[55.0908,47.4,69.5821,60.448],[55.9668,47.8243,70.4581,60.8723],[57.0,48.0,71.4913,61.048],[58.0332,47.8243,72.5246,60.8723],[58.9092,47.4,73.4005,60.448],[59.4945,46.9757,73.9858,60.0238],[59.7,46.8,74.1913,59.848],[59.4945,46.9757,73.9858,60.0238],[58.9092,47.4,73.4005,60.448],[58.0332,47.8243,72.5246,60.8723],[54.5465,49.6164,64.8799,66.1534],[57.4784,48.8429,70.4434,63.4086],[62.7863,46.0527,79.824,55.5378],[65.8821,42.8667,84.7154,47.9218],[68.3129,38.9547,87.8105,39.2586],[70.8686,30.9139,88.5913,22.7802],[71.935,28.7885,88.6562,18.7561],[72.2808,24.8843,86.5099,11.5508],[72.2593,23.7941,85.6336,9.6033],[72.9548,32.3696,91.296,25.7476],[71.7864,35.8986,91.0497,32.8697],[70.3372,39.083,89.8318,39.5397],[66.8567,43.6498,85.3645,49.791],[61.6089,47.3296,77.1974,59.0449],[56.6754,49.1062,68.7163,64.4447],[54.5465,49.6164,64.8799,66.1534]]},"spear":{"front":[[45.0,43.5,64.8477,26.0922],[45.0,43.71,64.8477,26.3022],[45.0,43.8637,64.8477,26.456],[45.0,43.92,64.8477,26.5122],[45.0,43.8637,64.8477,26.456],[45.0,43.71,64.8477,26.3022],[45.0,43.5,64.8477,26.0922],[45.0,43.29,64.8477,25.8822],[45.0,43.1363,64.8477,25.7285],[45.0,43.08,64.8477,25.6722],[45.0,43.1363,64.8477,25.7285],[45.0,43.29,64.8477,25.8822],[45.0,43.5,64.8477,26.0922],[45.0,43.6607,64.8477,26.253],[45.0,43.797,64.8477,26.3892],[45.0,43.888,64.8477,26.4803],[45.0,43.92,64.8477,26.5122],[45.0,43.888,64.8477,26.4803],[45.0,43.797,64.8477,26.3892],[45.0,43.6607,64.8477,26.253],[45.0,43.5,64.8477,26.0922],[45.0,43.3393,64.8477,25.9315],[45.0,43.203,64.8477,25.7953],[45.0,43.112,64.8477,25.7042],[45.0,43.08,64.8477,25.6722],[45.0,43.112,64.8477,25.7042],[45.0,43.203,64.8477,25.7953],[45.0,43.3393,64.8477,25.9315],[45.0,43.5,66.0166,27.5231],[44.5637,43.9651,66.4503,29.2023],[43.5329,44.5668,67.009,32.4906],[42.4961,44.877,67.0882,35.2757],[42.3655,44.8464,67.2636,36.069],[45.9211,43.6327,71.528,37.2101],[50.8055,42.9538,76.9625,39.3805],[52.4625,42.8386,78.7306,40.203],[52.4625,42.6639,78.7306,40.0283],[52.0999,42.5408,78.368,39.9052],[49.625,42.6553,75.8834,39.9245],[46.9987,42.7213,72.9784,38.0289],[46.3591,42.6555,71.448,34.4394],[45.8267,42.7666,69.3478,30.7784],[45.2521,43.1575,67.0747,28.3003],[45.0,43.5,66.0166,27.5231]],"rear":[[48.6,43.5,63.3054,21.5749],[48.6,43.71,63.3054,21.7849],[48.6,43.8637,63.3054,21.9386],[48.6,43.92,63.3054,21.9949],[48.6,43.8637,63.3054,21.9386],[48.6,43.71,63.3054,21.7849],[48.6,43.5,63.3054,21.5749],[48.6,43.29,63.3054,21.3649],[48.6,43.1363,63.3054,21.2111],[48.6,43.08,63.3054,21.1549],[48.6,43.1363,63.3054,21.2111],[48.6,43.29,63.3054,21.3649],[48.6,43.5,63.3054,21.5749],[48.6,43.6607,63.3054,21.7356],[48.6,43.797,63.3054,21.8719],[48.6,43.888,63.3054,21.9629],[48.6,43.92,63.3054,21.9949],[48.6,43.888,63.3054,21.9629],[48.6,43.797,63.3054,21.8719],[48.6,43.6607,63.3054,21.7356],[48.6,43.5,63.3054,21.5749],[48.6,43.3393,63.3054,21.4141],[48.6,43.203,63.3054,21.2779],[48.6,43.112,63.3054,21.1868],[48.6,43.08,63.3054,21.1549],[48.6,43.112,63.3054,21.1868],[48.6,43.203,63.3054,21.2779],[48.6,43.3393,63.3054,21.4141],[48.6,43.5,61.2753,20.3419],[48.3216,44.1174,62.2863,21.7132],[47.5682,45.0994,64.0797,24.5002],[46.7123,45.8131,65.2521,27.0185],[46.5732,45.84,65.7283,27.6729],[49.3469,43.2772,70.1093,26.9713],[53.5775,40.6555,76.0042,26.7269],[55.1086,39.8607,78.0191,26.7431],[55.1086,39.6861,78.0191,26.5684],[54.7923,39.7076,77.7028,26.59],[52.6269,40.8112,75.4897,27.6107],[50.2778,41.9377,72.0862,27.0597],[49.6595,42.14,69.2177,24.4077],[49.183,42.4661,65.7716,21.9289],[48.7602,43.0696,62.6279,20.6053],[48.6,43.5,61.2753,20.3419]]},"glaive":{"front":[[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,67.6946,26.4885],[46.9047,43.2561,68.095,28.0187],[45.7761,43.7979,68.6168,31.1682],[44.7681,44.0197,68.7851,33.8024],[45.3066,43.7094,69.6504,34.2973],[48.9751,42.4543,74.0891,35.3482],[53.1786,41.9332,78.9208,37.6265],[54.5392,41.9666,80.419,38.5832],[54.5392,41.9666,80.419,38.5832],[53.6561,42.0821,79.5359,38.6986],[51.0116,42.4145,76.879,38.9373],[48.9772,42.566,74.5109,37.1586],[48.6641,42.4436,73.2132,33.5805],[48.1234,42.5035,71.0113,29.9594],[47.613,42.7455,68.7372,27.4165],[47.4,42.9,67.6946,26.4885]],"rear":[[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,64.4286,23.1203],[47.4,42.9,61.5019,20.9376],[47.0419,43.3939,62.3633,22.2641],[46.141,44.2632,63.8493,25.0897],[45.2539,44.7907,64.8377,27.5372],[45.6675,44.3268,65.8147,27.7347],[48.7549,41.9815,70.3587,27.336],[52.5811,40.1645,75.6618,27.9788],[53.8832,39.7682,77.3849,28.4156],[53.8832,39.7682,77.3849,28.4156],[53.0813,40.1556,76.5829,28.803],[50.6756,41.3031,74.1359,29.8654],[48.792,42.0868,71.3286,28.9219],[48.4564,42.0691,68.9712,25.9337],[47.9619,42.2961,65.742,23.189],[47.5535,42.6863,62.7834,21.4906],[47.4,42.9,61.5019,20.9376]]},"bow":{"front":[[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.4,41.4,54.528,25.956],[56.761,41.3268,54.889,25.8828],[57.5318,41.1706,55.6598,25.7266],[58.2441,41.0262,56.3721,25.5822],[58.4844,40.9775,56.6124,25.5335],[58.9917,40.8746,57.1197,25.4306],[59.7918,40.7124,57.9198,25.2684],[60.4163,40.5859,58.5443,25.1419],[60.5163,40.5656,58.6443,25.1216],[60.5163,40.5656,58.6443,25.1216],[60.3453,40.6003,58.4733,25.1563],[59.6362,40.744,57.7642,25.3],[58.6205,40.9499,56.7485,25.5059],[57.5647,41.1639,55.6927,25.7199],[56.7356,41.332,54.8636,25.888],[56.4,41.4,54.528,25.956]],"rear":[[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.4,41.4,51.096,25.956],[56.7267,41.2299,51.4227,25.7859],[57.4243,40.8667,52.1203,25.4227],[58.069,40.5311,52.765,25.0871],[58.2864,40.4179,52.9824,24.9739],[58.7456,40.1789,53.4416,24.7349],[59.4697,39.8019,54.1657,24.3579],[60.0349,39.5076,54.7309,24.0636],[60.1254,39.4605,54.8214,24.0165],[60.1254,39.4605,54.8214,24.0165],[59.9706,39.5411,54.6666,24.0971],[59.3289,39.8752,54.0249,24.4312],[58.4096,40.3538,53.1056,24.9098],[57.4541,40.8512,52.1501,25.4072],[56.7038,41.2419,51.3998,25.7979],[56.4,41.4,51.096,25.956]]}}};
const WEAPON_LAYER_FAMILY={directional:'sword','levy-sword':'sword','robe-sword':'sword',spear:'spear','levy-spear':'spear','robe-spear':'spear','line-glaive':'glaive','light-line-glaive':'glaive','robe-line-glaive':'glaive','ranged-bow':'bow','heavy-ranged-bow':'bow','robe-ranged-bow':'bow'};
const WEAPON_NATIVE_FAMILY={Saber:'sword',Longsword:'sword',Spear:'spear',Glaive:'glaive','War Bow':'bow'};
const identityWeaponSpec=(actor,source)=>{
 if(!actor||!source)return null;const m=source.match(/^(.*)-(front|rear)-red$/),family=m&&WEAPON_LAYER_FAMILY[m[1]];if(!family)return null;
 const eq=actor.id===S.me?S.p?.eq:(S.p?.party||[]).includes(actor.id)?actor.eq:null,weap=eq?.w,id=itemKey(weap),layout=WEAPON_LAYER_DATA.items[id];
 if(!layout||layout[0]!==family||WEAPON_NATIVE_FAMILY[itemBase(weap)]!==family)return null;
 return{id,family,view:m[2],body:'no-weapon-'+source,mask:'identity-no-weapon-'+source.replace(/-red$/,''),foreground:family==='sword'?null:'weapon-foreground-'+source.replace(/-red$/,''),layout,poses:WEAPON_LAYER_DATA.positions[family][m[2]]}
};
P.identityWeaponId=(actor,source)=>identityWeaponSpec(actor,source)?.id||null;
const identityWeaponPlan=spec=>{
 if(!spec)return null;P.identityStats.weaponPlanQueries=(P.identityStats.weaponPlanQueries||0)+1;P.identityStats.weaponLayerQueries=(P.identityStats.weaponLayerQueries||0)+2+(spec.foreground?1:0);
 const image=artImg('item/'+spec.id),body=get(spec.body),mask=get(spec.mask),foreground=spec.foreground&&get(spec.foreground);
 if(!image||!body||!mask||body.width!==mask.width||body.height!==mask.height||spec.foreground&&!foreground)return null;
 return{...spec,anchors:spec.layout.slice(1,5),bowBottom:spec.family==='bow'?spec.layout.slice(5,7):null,image,bodyImage:body,maskImage:mask,foregroundImage:foreground}
};
// Native bowstring is articulated separately; remove the exact stock/relic icon's static
// chord corridor (same isolation rule as the original ranged rig) before placing the bow.
const identityBowSource=plan=>{
 if(!plan.bowBottom)return plan.image;const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(plan.image,0,0,256,256);const d=g.getImageData(0,0,256,256),p=d.data,[,,tx,ty]=plan.anchors,[bx,by]=plan.bowBottom,dx=tx-bx,dy=ty-by,den=dx*dx+dy*dy,len=Math.sqrt(den);
 for(let y=0;y<256;y++)for(let x=0;x<256;x++){const X=x-bx,Y=y-by,t=(X*dx+Y*dy)/den,dist=Math.abs(X*dy-Y*dx)/len;if(t>.08&&t<.92&&dist<3.6)p[(y*256+x)*4+3]=0}
 g.putImageData(d,0,0);return c
};
const identityComposeWeapon=(tile,plan)=>{
 if(!plan)return tile;const overlay=document.createElement('canvas');overlay.width=tile.width;overlay.height=tile.height;const g=overlay.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
 const weaponSource=identityBowSource(plan),[gx,gy,tx,ty]=plan.anchors,sx=tx-gx,sy=ty-gy,den=sx*sx+sy*sy;
 for(let f=0;f<44;f++){const bx=f%4*96,by=Math.floor(f/4)*96,[x,y,px,py]=plan.poses[f],dx=px-x,dy=py-y,a=(dx*sx+dy*sy)/den,b=(dy*sx-dx*sy)/den;
  g.save();g.beginPath();g.rect(bx+1,by+1,94,94);g.clip();g.translate(bx+x,by+y);g.transform(a,b,-b,a,0,0);g.translate(-gx,-gy);g.drawImage(weaponSource,0,0);g.restore();
 }
 // Native two-handed poses draw their forearms/gloves after the polearm. Erase precisely
 // those foreground pixels from the separate weapon layer, then composite over the body.
 if(plan.foregroundImage){g.globalCompositeOperation='destination-out';g.drawImage(plan.foregroundImage,0,0);g.globalCompositeOperation='source-over'}
 tile.getContext('2d').drawImage(overlay,0,0);return tile
};
const identityAtlas=(k,actor,baseImage,teamColor)=>{
 if(!k||!actor?.look||actor.cal)return baseImage;
 const nativeSource=k.replace(/-blue$/,'-red'),weaponSpec=identityWeaponSpec(actor,nativeSource);
 const L=actor.look;if(!identityHex(L.skin)||!identityHex(L.hair))return baseImage;
 const cloth=identityHex(L.fitc)?L.fitc:identityHex(S.facs[actor.fac]?.color)?S.facs[actor.fac].color:identityHex(teamColor)?teamColor:'#8a3345';
 const hair=actor.age>58&&!L.ageless?mix(L.hair,'#d9d9de',clamp((actor.age-58)/24,0,.85)):L.hair;
 const rear=nativeSource.includes('-rear-'),parts=identityHeadParts(L,actor,rear),shape=parts.front==='bald'?null:identityShape(L),shapeKey=identityShapeKey(shape,actor),shapeImg=shapeKey&&artImg(shapeKey),lookKey=[L.skin,hair,cloth,shapeImg?shapeKey:'base',parts.front==='bald'?'bald':parts.frontImg?parts.keys.front:'base',parts.accImg?parts.keys.acc:'none',parts.headImg?parts.keys.head:'none',...['face','eyes','brow','mark','beard','ears'].map(f=>parts[f+'Img']?parts.keys[f]:'none')].join(':');
 const exactKey=weaponSpec?weaponSpec.body+':'+lookKey+':'+weaponSpec.id:null;
 // A composited exact weapon atlas does not need its decoded source layers again; avoid touching/pinning them on every draw.
 if(exactKey&&identityCache.has(exactKey)){const hit=identityCache.get(exactKey);identityCache.delete(exactKey);identityCache.set(exactKey,hit);P.identityStats.hits++;P.identityStats.weaponCacheHits=(P.identityStats.weaponCacheHits||0)+1;return hit}
 const weaponPlan=identityWeaponPlan(weaponSpec),source=weaponPlan?weaponPlan.body:nativeSource,maskKey=weaponPlan?weaponPlan.mask:'identity-'+source.replace(/-red$/,''),key=weaponPlan?exactKey:source+':'+lookKey+':base-weapon';
 if(identityCache.has(key)){const hit=identityCache.get(key);identityCache.delete(key);identityCache.set(key,hit);P.identityStats.hits++;return hit}
 const img=weaponPlan?weaponPlan.bodyImage:get(source),mask=weaponPlan?weaponPlan.maskImage:get(maskKey);if(!img||!mask||img.width!==mask.width||img.height!==mask.height)return baseImage;
 // A bounded LRU plus a creation rate limit prevents large battles from rebuilding many atlases per frame.
 const now=performance.now();if(now-identityLastBuild<36)return baseImage;identityLastBuild=now;
 try{const tile=document.createElement('canvas'),mc=document.createElement('canvas');tile.width=mc.width=img.width;tile.height=mc.height=img.height;
  const ctx=tile.getContext('2d',{willReadFrequently:true}),mctx=mc.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);mctx.drawImage(mask,0,0);
  const pixels=ctx.getImageData(0,0,tile.width,tile.height),p=pixels.data,m=mctx.getImageData(0,0,tile.width,tile.height).data;
  const targets=[identityRGB(L.skin),identityRGB(hair),identityRGB(cloth)],refs=[151,70,69];
  for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;const lum=p[i]*.2126+p[i+1]*.7152+p[i+2]*.0722,weights=[m[i]/255,m[i+1]/255,m[i+2]/255];
   const sum=weights[0]+weights[1]+weights[2];if(sum<=0)continue;const div=Math.max(1,sum);
   for(let j=0;j<3;j++){let v=p[i+j]*(1-Math.min(1,sum));for(let a=0;a<3;a++)v+=Math.min(255,targets[a][j]*Math.max(0,lum/refs[a]))*weights[a]/div;p[i+j]=v}
  }
  ctx.putImageData(pixels,0,0);const headFrames=identityHeadFrames(m,tile.width),scalpTile=identityScalp(tile,m,parts,L.skin,rear,headFrames),faceTile=identityFaceLayers(scalpTile,parts,L,hair,rear,headFrames),fringeTile=identityFringe(faceTile,parts,hair,rear,headFrames),backTile=identityHairShape(fringeTile,m,shape,shapeImg,hair,rear),finalTile=identityComposeWeapon(identityHeadOrnaments(backTile,parts,rear,headFrames),weaponPlan);if(weaponPlan)P.identityStats.weaponBuilds=(P.identityStats.weaponBuilds||0)+1;if(['face','eyes','brow','mark','beard','ears'].some(f=>parts[f+'Img']))P.identityStats.faceBuilds=(P.identityStats.faceBuilds||0)+1;if(parts.front==='bald'||parts.frontImg)P.identityStats.frontBuilds=(P.identityStats.frontBuilds||0)+1;if(parts.accImg||parts.headImg)P.identityStats.ornamentBuilds=(P.identityStats.ornamentBuilds||0)+1;identityCache.set(key,finalTile);P.identityStats.builds++;if(shapeImg)P.identityStats.shapeBuilds=(P.identityStats.shapeBuilds||0)+1;
  if(identityCache.size>identityMax){const old=identityCache.keys().next().value;identityCache.delete(old);P.identityStats.evictions++}return finalTile
 }catch{return baseImage}
};
// Read-only inspection used by the real-engine art proof, not required by gameplay.
P.identityCacheInfo=()=>({size:identityCache.size,...P.identityStats});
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
// Generic troop cloth follows actual side/banner colours, never the named hero identity route.
// A side may recruit mixed culture IDs, so the battle spec is authoritative (as for squad badges).
const troopTintCache=new Map(),troopTintMax=24;let troopTintBattle=null,troopTintLast=-Infinity,troopTintColorKey='',troopTintColors=[null,null];
P.troopTintStats={builds:0,hits:0,deferred:0,capped:0};
const troopTintHex=h=>/^#[0-9a-f]{6}$/i.test(h||''),troopTintRGB=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16));
function clearTroopTint(){troopTintCache.clear();troopTintBattle=null;troopTintLast=-Infinity;troopTintColorKey='';troopTintColors=[null,null];P.troopTintStats={builds:0,hits:0,deferred:0,capped:0}}
function troopTintColor(team){const key=BT.spec.A.color+':'+BT.spec.B.color;if(key!==troopTintColorKey){troopTintColorKey=key;const a=troopTintHex(BT.spec.A.color)?BT.spec.A.color:'#3fb8ae',b=troopTintHex(BT.spec.B.color)?BT.spec.B.color:'#d9503e',A=troopTintRGB(a),B=troopTintRGB(b);troopTintColors=Math.hypot(A[0]-B[0],A[1]-B[1],A[2]-B[2])<40?[null,null]:[a.toLowerCase(),b.toLowerCase()]}return troopTintColors[team?1:0]}
const troopMaskKey=k=>{const reuse=k.endsWith('-red')&&!k.startsWith('mounted-')&&!k.startsWith('ranged-sling-');return{key:reuse?'identity-'+k.slice(0,-4):'cloth-'+k,channel:reuse?2:0}};
function troopClothAtlas(k,img,color){
 if(!k||!img||!color)return img;
 if(troopTintBattle!==BT.spec){clearTroopTint();troopTintBattle=BT.spec}
 const cacheKey=k+':'+color,ready=troopTintCache.get(cacheKey);if(ready){P.troopTintStats.hits++;return ready}
 // Do not thrash/evict live atlases during a battle; an unusually diverse late-facing kit retains its native red/blue fallback.
 if(troopTintCache.size>=troopTintMax){P.troopTintStats.capped++;return img}
 const mkey=troopMaskKey(k),mask=get(mkey.key);if(!mask||mask.width!==img.width||mask.height!==img.height)return img;
 const now=performance.now();if(now-troopTintLast<32){P.troopTintStats.deferred++;return img}troopTintLast=now;
 try{const tile=document.createElement('canvas'),mc=document.createElement('canvas');tile.width=mc.width=img.width;tile.height=mc.height=img.height;
  const ctx=tile.getContext('2d',{willReadFrequently:true}),mctx=mc.getContext('2d',{willReadFrequently:true});ctx.drawImage(img,0,0);mctx.drawImage(mask,0,0);
  const data=ctx.getImageData(0,0,tile.width,tile.height),p=data.data,m=mctx.getImageData(0,0,tile.width,tile.height).data,t=troopTintRGB(color),l=t[0]*.2126+t[1]*.7152+t[2]*.0722;
  const ref=Math.max(1,l),baseLum=clamp(l,65,155),ratio=baseLum/69;
  for(let i=0;i<p.length;i+=4){if(!p[i+3])continue;const w=m[i+mkey.channel]/255;if(w<.09)continue;const lum=p[i]*.2126+p[i+1]*.7152+p[i+2]*.0722,lit=Math.min(235,lum*ratio)/ref;
   p[i]=p[i]*(1-w)+Math.min(255,t[0]*lit)*w;p[i+1]=p[i+1]*(1-w)+Math.min(255,t[1]*lit)*w;p[i+2]=p[i+2]*(1-w)+Math.min(255,t[2]*lit)*w;
  }
  ctx.putImageData(data,0,0);troopTintCache.set(cacheKey,tile);P.troopTintStats.builds++;return tile
 }catch{return img}
}
P.troopTintInfo=()=>({size:troopTintCache.size,max:troopTintMax,...P.troopTintStats});
// Read-only test inspection of the exact cache routed by the real renderer.
P.troopTintLookup=(k,color)=>troopTintCache.get(k+':'+String(color).toLowerCase())||null;
P.troopMaskKey=troopMaskKey;
// Exact registered field creature IDs. Reuse shared gate art for compatible skeletal silhouettes.
const fieldBeast={m1:['grunt',28,10,1],m2:['field-hound',31,16,1],m3:['fast',28,13,1.15],m4:['field-wraith',31,9,1],m5:['brute',39,8,1.18],sh:['field-shade',31,10,1]};
// Public read-only visual routing audit for every registered troop type; used by soldier() below.
P.fieldAsset=u=>{const creature=fieldBeast[u.tid],k=creature?creature[0]+'-'+direction(u.a||0):atlasKey(u);if(!u.hero||!u.id||!k)return k;const kit=identityOutfitKit(S.chars[u.id]),m=k.match(/^(.*)-(front|rear)-(red|blue)$/);return kit&&m?packKey(identityOutfitFamily(m[1],kit),u.a||0,'red'):k};
const soldier=(c,u)=>{
 if(u.st===3)return;
 // director (cycle 247): a named boss on the field (the Tower's floor wardens, monArt bosses) was a dark glyph, because only troops and people have field sheets. It borrows its own gate-boss sheet where one exists: 160 px cells, 8 idle, 12 walk, 12 attack.
 if(u.boss&&u.type==='mon'){const st=BOSS_STYLE[String(u.name||'').replace(/^Floor \d+: /,'').replace(/Warden of the Stair|Archive Warden|Gate Tyrant/,'Gate Warden')/* DT16-02: the Tower names its guardians 'Floor 1: Laughing Tide' */],bi=st&&get('boss-'+st[0]+'-'+direction(u.a||0));if(bi){const n=u.swing>0?20+Math.min(11,Math.floor((1-Math.min(1,u.swing/.32))*12)):u.mv?8+Math.floor(BT.t*8%12):Math.floor(BT.t*3%8),size=62;P.stats.illustrated++;P.stats.boss=(P.stats.boss||0)+1;shadow(c,u,size*.7);c.save();try{c.globalAlpha=u.st===2?.35:1;drawFrame(c,bi,n,u.x,u.y,size,Math.cos(u.a)<0,160);if(u.flash>0&&META.set.flash!==0){c.globalCompositeOperation='lighter';c.globalAlpha*=.45;drawFrame(c,bi,n,u.x,u.y,size,Math.cos(u.a)<0,160)}}finally{c.restore()}return}}
 const monster=fieldBeast[u.tid],action=u.swing>0?'attack':u.mv?'walk':'idle',k=P.fieldAsset(u),raw=k&&get(k),im=u.hero&&u.id?identityAtlas(k,S.chars[u.id],raw,u.team?BT.spec.B.color:BT.spec.A.color):!u.hero&&!monster&&u.tid?troopClothAtlas(k,raw,troopTintColor(u.team)):raw;
 if(!im){P.stats.fallback++;fallback(c,u);return}
 P.stats.illustrated++;const count=monster?(action==='idle'?8:12):clip[action],frame=(monster?gruntOffset[action]:baseOffset[action])+frameIndex(action,BT.t*(monster?monster[2]/14:u.type==='cav'&&u.cg>.5?1.4:1),u.swing,u.idx,count),size=monster?monster[1]:u.type==='cav'?39:u.hero?34:25,flip=Math.cos(u.a)<0;
 shadow(c,u,size);if(monster){c.save();c.strokeStyle=u.team?(BT.spec.B.color||'#d9503e'):(BT.spec.A.color||'#3fb8ae');c.globalAlpha=.55;c.lineWidth=.85;c.beginPath();c.ellipse(u.x,u.y,size*.16,size*.05,0,0,Math.PI*2);c.stroke();c.restore()}c.save();try{c.globalAlpha=u.st===2?.35:1;// director, D-53 / D-T15: Dot's trace put every stall over 100 ms in the browser's Paint during melee. A canvas filter is rasterised per draw, and in a melee dozens of struck soldiers each set one every frame. The hit flash is now a second, additive draw of the same frame (no filter); only the few tinted monsters keep a filter.
  const body=u.hero&&u.id?identityBody(S.chars[u.id]):null,hit=u.flash>0&&META.set.flash!==0;if(monster&&monster[3]!==1&&!hit)c.filter='saturate(.45) brightness('+monster[3]+')';drawFrame(c,im,frame,u.x,u.y,size,flip,C,body);if(hit){P.stats.flash=(P.stats.flash||0)+1;c.globalCompositeOperation='lighter';c.globalAlpha*=.45;drawFrame(c,im,frame,u.x,u.y,size,flip,C,body)}}finally{c.restore()}
 if(u.swing>0&&u.st===0&&['inf','spr','cav'].includes(u.type)){const q=1-Math.min(1,u.swing/.32);if(q>.25&&q<.75){c.save();c.globalAlpha=.6*Math.sin(q*Math.PI);c.strokeStyle=u.team?'#b9dfff':'#ffe6a1';c.lineWidth=1.2;c.beginPath();
 if(u.type==='spr'||u.type==='cav'&&['r3c','r4c'].includes(u.tid)){c.moveTo(u.x,u.y-4);c.lineTo(u.x+Math.cos(u.a)*13,u.y-4+Math.sin(u.a)*13)}else c.arc(u.x,u.y-4,9,u.a-.7,u.a+.7);c.stroke();c.restore()}}
};
const drawBadges=()=>{
 if(BT.phase!=='run'||BT.duel)return;
 const c=BT.octx;const placed=[];
 for(const team of [0,1])for(const g of Object.values(BT.G[team])){
  if(g.k==='hero')continue;const live=g.units.filter(u=>u.st===0&&!u.gone);if(!live.length)continue;
  const pts=live.map(u=>P.project(u.x,u.y));let x=pts.reduce((a,p)=>a+p[0],0)/pts.length,y=Math.min(...pts.map(p=>p[1]))-18;
  if(x<-15||x>BT.vw+15||y<-20||y>BT.vh+20)continue;
  x=clamp(x,12,BT.vw-28);y=clamp(y,14,BT.vh-15);for(let n=0;n<6&&placed.some(p=>Math.abs(p[0]-x)<30&&Math.abs(p[1]-y)<20);n++)y=y>BT.vh-35?y-24:y+20;placed.push([x,y])
  const color=team?(BT.spec.B.color||'#d9503e'):(BT.spec.A.color||'#3fb8ae');c.save();/* director, at Dot's request (HANDOFF, cycle 30 response): an idle squad nobody is looking at carries a small colour mark; the full badge is for the selected squad, a reserve, and a squad just tapped */
  {const full=(!team&&(BT.sel===g.id||BT.sel==='k:'+g.k||g.res))||(BT.tapG&&BT.tapG[0]===team&&BT.tapG[1]===g.id&&BT.tapG[2]>BT.t);if(!full){c.globalAlpha=.85;c.fillStyle=color;c.fillRect(x-3,y-3,6,8);c.strokeStyle='#17120e';c.lineWidth=1;c.strokeRect(x-3,y-3,6,8);c.restore();continue}}
  c.fillStyle='#17120edc';c.strokeStyle=!team&&(BT.sel===g.id||BT.sel==='k:'+g.k)?'#f2c94c':color;c.lineWidth=1.3;c.fillRect(x-9,y-7,29,14);c.strokeRect(x-9,y-7,29,14);c.font='bold 10px sans-serif';c.fillStyle=color;c.fillRect(x-6,y-4,5,8);c.fillStyle='#f3e5c4';c.textAlign='left';c.fillText(String(live.length),x+2,y+3);c.restore()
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
 P.fieldFxGround(c,x0,y0,x1,y1);
 for(const u of BT.U.filter(u=>u.st!==3).slice().sort((a,b)=>a.y-b.y)){
  if(u.x<x0||u.x>x1||u.y<y0||u.y>y1){P.stats.culled++;continue}
  soldier(c,u)
 }
 for(const p of BT.pr){const k=p.t/p.T,x=p.x+(p.tx-p.x)*k,y=p.y+(p.ty-p.y)*k;P.fieldShot(c,p,x,y);c.fillStyle=p.mag?'#c59bff':'#f5e6b8';c.beginPath();c.arc(x,y,p.mag?2.5:1.3,0,7);c.fill()}
 P.fieldFxForeground(c,x0,y0,x1,y1);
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
 if(!P.session)return;clearTroopTint();scheduleArtIdleSweep();const p=P.prev;P.active=P.session=false;P.cam=null;BT.no3d=p.no3d;BT.cam=p.cam;btPoint=p.point
}
btClose=function(){if(!P.session)return base.close();restore();return base.close()};
// An accepted single-combat offer leaves the field directly (without btClose).
btOffer=function(){try{return base.offer()}finally{if(P.session&&!BT.on)restore()}};
bt2Draw=function(){
 if(!P.active)return base.draw();
 try{return P.draw()}catch(e){console.warn('Illustrated combat fallback',e);P.active=false;btPoint=P.prev.point;BT.cam=P.prev.cam;BT.ctx?.setTransform(BT.dpr,0,0,BT.dpr,0,0);return base.draw()}
};
btCam=(dx,dy,z)=>P.active?P.camMove(dx,dy,z):base.cam(dx,dy,z);

const nativeSvClose=svClose;svClose=function(){try{return nativeSvClose()}finally{scheduleArtIdleSweep()}};

// Gate hooks paint only if the matching image has loaded. All vanilla collision, effects and warning geometry remain.
P.gateFloorKey=()=>{const type=SV.run?.cur?.mon?.[1];return !SV.deep&&!SV.duel&&['beast','wraith','wyrm','demon'].includes(type)?'gate-floor-'+type:'gate-floor'};
P.gateFloor=g=>{
 if(!P.enabled())return false;
 const desired=P.gateFloorKey();let im=get(desired),key=desired;
 if(!im){im=get('gate-floor');key='gate-floor'}if(!im)return false;
 try{let entry=P.patterns.get(g);if(!entry||entry.key!==key){const pat=g.createPattern(im,'repeat');if(!pat)return false;pat.setTransform(new DOMMatrix().scale(1.3));entry={key,pat};P.patterns.set(g,entry)}
 g.save();try{g.fillStyle=entry.pat;g.fillRect(0,0,SV_W,SV_H);if(SV.deep){g.fillStyle='#241a2c40';g.fillRect(0,0,SV_W,SV_H)}}finally{g.restore()}P.gateStats.floor++;return true
 }catch{return false}
};
P.gateHero=(g,hero,t)=>{
 if(!P.enabled())return false;
 const name=SV.w?.name,ranged={'War Bow':'bow',Crossbow:'crossbow',Staff:'staff',Wand:'wand','Throwing Knives':'knives'}[name],melee={'Twin Daggers':'dagger','War Hammer':'hammer',Greataxe:'axe','Iron Fan':'fan','Chain Whip':'whip'}[name],line={Rapier:'rapier',Halberd:'halberd',Glaive:'glaive'}[name];if(!ranged&&!melee&&!line&&!['Saber','Longsword','Spear'].includes(name))return false;
 const w=name==='Spear'?'spear':'sword',kit=identityOutfitKit(me()),baseFamily=ranged?'ranged-'+ranged:melee?'melee-'+melee:line?'line-'+line:w==='sword'?'directional':'spear',family=identityOutfitFamily(baseFamily,kit);
 // Actual player equipment family; ranged action follows the native freshly emitted projectile, never creates one.
 let fx=null,shot=null;
 if(ranged){for(let i=SV.SH.length-1;i>=0;i--){const sh=SV.SH[i];if(sh.life>1.10&&sh.life<=1.4&&sh.col===(SV.w.kind==='shot'?'#e8dcc0':'#b79cff')&&Math.hypot(sh.x-hero.x,sh.y-hero.y)<190){shot=sh;break}}}
 else{for(let i=SV.FX.length-1;i>=0;i--){const f=SV.FX[i];if(f.k==='arc'||f.k==='line'){fx=f;break}}}
 const moving=!!(SV.keys.r||SV.keys.l||SV.keys.u||SV.keys.d||SV.joy?.dx||SV.joy?.dy||SV.grace>0),a=shot?Math.atan2(shot.vy,shot.vx):fx?.a??Math.atan2(hero.fy,hero.fx),swing=shot?Math.max(.0001,Math.min(.32,(shot.life-1.10)/.30*.32)):fx?Math.max(.0001,Math.min(.32,fx.t*2)):0,action=swing?'attack':moving?'walk':'idle';
 const key=packKey(family,a,'red'),im=identityAtlas(key,me(),get(key));if(!im)return false;
 try{const n=baseOffset[action]+frameIndex(action,t,swing,0,clip[action]),size=88;
 shadow(g,hero,size);g.save();try{if(hero.inv>0&&META.set.flash!==0)g.filter='brightness(1.4)';drawFrame(g,im,n,hero.x,hero.y,size,Math.cos(a)<0,C,identityBody(me()))}finally{g.restore()}
 if(hero.inv>0){g.save();try{g.strokeStyle='#fff9';g.lineWidth=1.5;g.beginPath();g.ellipse(hero.x,hero.y,hero.r,hero.r*.42,0,0,Math.PI*2);g.stroke()}finally{g.restore()}}
 P.gateStats.hero++;return true
 }catch{return false}
};
// Native party actors shoot as before; only the identity and native movement/action are rendered.
const palMotion=new WeakMap();P.palStats={idle:0,walk:0,attack:0};
P.gatePal=(g,pal,lead,t)=>{
 if(!P.enabled()||!pal.id||!S.chars[pal.id]?.look)return false;
 let prev=palMotion.get(pal);if(!prev)prev={x:pal.x,y:pal.y,t,a:Math.atan2(lead.y-pal.y,lead.x-pal.x),moving:false};
 if(t!==prev.t){const dx=pal.x-prev.x,dy=pal.y-prev.y,moving=Math.hypot(dx,dy)>.08;prev={x:pal.x,y:pal.y,t,a:moving?Math.atan2(dy,dx):prev.a,moving}}
 palMotion.set(pal,prev);
 const elapsed=t-(pal.visualAttackAt??-100),attack=elapsed>=0&&elapsed<.32,action=attack?'attack':prev.moving?'walk':'idle',a=attack?pal.visualAttackAngle:prev.a;
 // Companion native role remains ranged: bow for shot, staff for blast, wand for ward.
 const baseFamily=pal.kind==='blast'?'ranged-staff':pal.kind==='ward'?'ranged-wand':'ranged-bow',family=identityOutfitFamily(baseFamily,identityOutfitKit(S.chars[pal.id])),k=packKey(family,a,'red'),im=identityAtlas(k,S.chars[pal.id],get(k));if(!im)return false;
 try{const n=baseOffset[action]+frameIndex(action,t,attack?.32-elapsed:0,0,clip[action]),size=72;shadow(g,pal,size);drawFrame(g,im,n,pal.x,pal.y,size,Math.cos(a)<0,C,identityBody(S.chars[pal.id]));P.palStats[action]++;return true}catch{return false}
};
// Shared 96px packed gate-enemy atlases; visual size is separate from unchanged collision radius.
const ENEMY_STYLE={grunt:[72,10],fast:[54,17],brute:[108,7],spit:[72,10],dash:[84,14],elite:[132,9]};
const BOSS_STYLE={'Gate Warden':['portcullis',198],'Bonewood Stag':['antler',210],'Glass Serpent':['shatter',205],'Rust Paladin':['oathiron',198],'Ash Hound':['toground',205],'Drowned Choir':['lastverse',200],'Lantern Eater':['lightsout',200],'Mirror Fiend':['secondself',198],'Carrion Saint':['flies',200],'Night Gardener':['planting',200],'Marrow Colossus':['footfall',220],'Salt Wyrm':['brine',205],'Laughing Tide':['undertow',205],'Thousand-Eyed Toad':['everyeye',218],'The Heart of the Gate':['breathin',228]};
P.gateBossKey=(name,sig)=>{const style=BOSS_STYLE[String(name||'').replace(/^Gate Lord: /,'')];return style&&style[0]===sig?style[0]:null};
P.gateEnemyKey=k=>ENEMY_STYLE[k]?k:null;
// Native cycles 34–35: lords and duellists circle, retreat, slip and open after an attack.
// Only observe actual positions and native deadlines. Repeated draws at the same simulation
// time are deterministic; no movement fields, hit windows, warnings or random state are changed.
const bossMotion=new WeakMap(),duelPace={quick:17,heavy:8,gift:11,plain:12};
const bossVisualPose=(e,hero,t,duel=false)=>{
 const aim=Math.atan2(hero.y-e.y,hero.x-e.x),old=bossMotion.get(e),dx=old?e.x-old.x:0,dy=old?e.y-old.y:0,dist=Math.hypot(dx,dy),fresh=!old||t!==old.t||dist>.001;
 const moving=fresh?dist>.08:old.moving,travel=fresh&&moving?Math.atan2(dy,dx):old?.travel??aim;
 const slipping=e.dgI>0,attack=Number.isFinite(e.oa)&&e.oa>t,open=!attack&&typeof dlIsOpen==='function'&&dlIsOpen(e);
 // A native attack deadline may change only on another attack. Capture the aim and observed
 // start, then play the authored frames over that real window, rather than a fixed 1.2s loop.
 let attackStart=old?.attackStart??t,attackAim=old?.attackAim??aim;
 if(attack&&(!old||old.oa!==e.oa||!old.attack)){
  attackStart=t;let line=null;for(let i=SV.TG.length-1;i>=0;i--){const q=SV.TG[i];if(q.k==='line'&&q.mover===e&&q.t>0){line=q;break}}
  attackAim=line?Math.atan2(line.y2-line.y,line.x2-line.x):aim;
 }
 const newSlip=slipping&&(!old||!old.slipping||(e.dgI>old.slipRemaining+.02));
 const slipAngle=newSlip?(moving?travel:aim):old?.slipAngle??travel;
 // The faint echo is only drawn when we actually observed the native side jump. It is
 // cosmetic, lasts precisely the native slip interval and never creates a target or warning.
 const echo=newSlip?(old&&dist>12&&dist<120?{x:old.x,y:old.y}:null):slipping?old?.echo:null;
 const pose=slipping?'slip':attack?'attack':open?'open':moving?'walk':'idle';
 const a=slipping?slipAngle:attack?(e.mv&&moving?travel:attackAim):moving?travel:aim;
 const phase=attack?clamp((t-attackStart)/Math.max(.001,e.oa-attackStart),0,.999):0;
 const pace=duel?(duelPace[e.sty]||duelPace.plain):8;
 const idleN=duel?12:8,walkN=duel?16:12,attackN=duel?16:12,walk0=idleN,attack0=idleN+walkN;
 let n=pose==='attack'?attack0+Math.floor(phase*attackN):pose==='slip'?walk0+Math.min(walkN-1,Math.floor(clamp(1-e.dgI/.28,0,.999)*walkN)):
  moving?walk0+Math.floor((t*pace*(open?.65:1))%walkN):Math.floor((t*(open?2:duel?5:3))%idleN);
 const out={pose,a,n,moving,travel,echo,slipRemaining:e.dgI||0,slipping,attack,attackStart,attackAim,oa:e.oa,t,x:e.x,y:e.y};
 bossMotion.set(e,out);return out
};
P.bossVisualInfo=e=>{const m=bossMotion.get(e);return m?{pose:m.pose,angle:m.a,dir:direction(m.a),frame:m.n,moving:m.moving,echo:!!m.echo}:null};
const drawBossPose=(g,im,e,size,m,cell,body)=>{
 const sx=m.pose==='slip'?1.035:m.pose==='open'?1.02:1,sy=m.pose==='slip'?.94:m.pose==='open'?.96:1;
 const scale=body||sx!==1||sy!==1?{x:(body?.x||1)*sx,y:(body?.y||1)*sy}:null;
 if(m.pose==='slip'&&m.echo){g.save();try{g.globalAlpha*=.25*clamp(m.slipRemaining/.28,0,1);drawFrame(g,im,m.n,m.echo.x,m.echo.y,size,Math.cos(m.a)<0,cell,scale)}finally{g.restore()}}
 drawFrame(g,im,m.n,e.x,e.y,size,Math.cos(m.a)<0,cell,scale)
};
P.gateBoss=(g,e,hero,t)=>{
 if(!P.enabled()||e.duel||SV.duel)return false;
 const deep=SV.deep&&e.n==='The Heart of the Gate'&&e.sig==='breathin',ordinary=!SV.deep&&String(e.n).startsWith('Gate Lord: ');if(!deep&&!ordinary)return false;
 const style=BOSS_STYLE[deep?'The Heart of the Gate':String(e.n).slice('Gate Lord: '.length)];
 if(!style||e.sig!==style[0])return false;
 const [key,size]=style,m=bossVisualPose(e,hero,t),im=get('boss-'+key+'-'+direction(m.a));if(!im)return false;
 try{
  shadow(g,e,size);g.save();try{if(e.fl>0&&META.set.flash!==0)g.filter='brightness(1.7)';else if(e.slow>0)g.filter='hue-rotate(35deg)';drawBossPose(g,im,e,size,m,160,null)}finally{g.restore()}
  g.strokeStyle='#f3d98a';g.lineWidth=2.5;g.beginPath();g.arc(e.x,e.y,e.r+5,0,7);g.stroke();g.fillStyle='#000a';g.fillRect(e.x-e.r,e.y-e.r-10,e.r*2,5);g.fillStyle='#e0564b';g.fillRect(e.x-e.r,e.y-e.r-10,e.r*2*clamp(e.hp/e.mhp,0,1),5);
  P.gateStats['boss-'+key]=(P.gateStats['boss-'+key]||0)+1;return true
 }catch{return false}
};
// Named human duels share the actual gate arena. Use the actual opponent's character identity;
// no inferred new gameplay equipment or changes to duel/skill timings.
P.gateDuel=(g,e,hero,t)=>{
 if(!P.enabled()||!SV.duel||!e.duel)return false;
 // director (cycle 248, DT16-02): a Tower guardian met alone in the ring is a named boss, not a person: it wears its gate-boss sheet.
 {const u0=SV.duel.spec?.B?.heroes?.[0],st=u0&&u0.boss&&BOSS_STYLE[String(u0.name||'').replace(/^Floor \d+: /,'').replace(/Warden of the Stair|Archive Warden|Gate Tyrant/,'Gate Warden')];if(st){const key=st[0],size=150,m=bossVisualPose(e,hero,t),bi=get('boss-'+key+'-'+direction(m.a));if(bi){shadow(g,e,size);g.save();try{if(e.fl>0&&META.set.flash!==0)g.filter='brightness(1.7)';drawBossPose(g,bi,e,size,m,160,null)}finally{g.restore()}
  g.fillStyle='#000a';g.fillRect(e.x-e.r,e.y-e.r-10,e.r*2,5);g.fillStyle='#e0564b';g.fillRect(e.x-e.r,e.y-e.r-10,e.r*2*clamp(e.hp/e.mhp,0,1),5);P.gateStats['boss-'+key]=(P.gateStats['boss-'+key]||0)+1;return true}}}
 const u=SV.duel.spec?.B?.heroes?.[0],aid=u?.id||u?.face/* director, cycle 237 (DT11-01): yard and pit bouts carry no id, only the face shown */,actor=aid&&S.chars[aid];if(!actor?.look)return false;
 const m=bossVisualPose(e,hero,t,true),name=itemBase(actor.eq?.w);
 const baseFamily=({'Saber':'directional','Longsword':'directional','Spear':'spear','Twin Daggers':'melee-dagger','War Hammer':'melee-hammer','Greataxe':'melee-axe','Iron Fan':'melee-fan','Chain Whip':'melee-whip','Rapier':'line-rapier','Halberd':'line-halberd','Glaive':'line-glaive','War Bow':'ranged-bow','Crossbow':'ranged-crossbow','Staff':'ranged-staff','Wand':'ranged-wand','Throwing Knives':'ranged-knives'})[name]||(u.type==='arc'?'ranged-bow':u.type==='mag'?'ranged-staff':'directional');
 const family=identityOutfitFamily(baseFamily,identityOutfitKit(actor)),key=packKey(family,m.a,'red'),im=identityAtlas(key,actor,get(key));if(!im)return false;
 try{const size=90;
  shadow(g,e,size);g.save();try{if(e.fl>0&&META.set.flash!==0)g.filter='brightness(1.7)';drawBossPose(g,im,e,size,m,C,identityBody(actor))}finally{g.restore()}
  g.strokeStyle='#f3d98a';g.lineWidth=2.5;g.beginPath();g.arc(e.x,e.y,e.r+5,0,7);g.stroke();g.fillStyle='#000a';g.fillRect(e.x-e.r,e.y-e.r-10,e.r*2,5);g.fillStyle='#e0564b';g.fillRect(e.x-e.r,e.y-e.r-10,e.r*2*clamp(e.hp/e.mhp,0,1),5);
  P.gateStats.duellist=(P.gateStats.duellist||0)+1;return true
 }catch{return false}
};
P.gateEnemy=(g,e,hero,t)=>{
 if(!P.enabled())return false;
 if(e.k==='boss')return e.duel?P.gateDuel(g,e,hero,t):P.gateBoss(g,e,hero,t);
 if(!ENEMY_STYLE[e.k])return false;
 const a=e.k==='dash'&&(e.st===1||e.st===2)&&(e.vx||e.vy)?Math.atan2(e.vy,e.vx):Math.atan2(hero.y-e.y,hero.x-e.x),im=get(e.k+'-'+direction(a));if(!im)return false;
 try{
  const [size,rate]=ENEMY_STYLE[e.k],attacking=e.hitT>.5;
  let n=attacking?gruntOffset.attack+Math.floor(Math.min(.999,Math.max(0,1-(e.hitT-.5)/.3))*12):gruntOffset.walk+Math.floor((t*rate+(e.x+e.y)*.019)%12);
  if(e.k==='spit'&&e.cd>2.25&&e.cd<=2.6)n=20+Math.floor(clamp((2.6-e.cd)/.35,0,.999)*12);
  if(e.k==='dash'&&e.st===2)n=32+Math.floor(clamp((.7-e.dt)/.7,0,.999)*8);
  else if(e.k==='dash'&&e.st===1)n=20+Math.floor(clamp((.5-e.dt)/.5,0,.999)*12);
  // director (cycle 249, as D-53 on the field): the ordinary gate enemy's hit flash and chill tint were canvas filters, one per enemy per frame; 230 enemies with a third flashing ran at 8 frames a second. The flash is a second additive draw; a chilled enemy stands on a pale blue patch.
  shadow(g,e,size);g.save();try{const fl=e.fl>0&&META.set.flash!==0;if(!fl&&e.slow>0){g.fillStyle='rgba(120,190,255,.38)';g.beginPath();g.ellipse(e.x,e.y+size*.12,size*.3,size*.13,0,0,7);g.fill()}drawFrame(g,im,n,e.x,e.y,size,Math.cos(a)<0);if(fl){g.globalCompositeOperation='lighter';g.globalAlpha*=.55;drawFrame(g,im,n,e.x,e.y,size,Math.cos(a)<0)}}finally{g.restore()}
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
// One existing VFX atlas; no event-specific bitmap builds. Fixed per-pass limits keep dense encounters readable.
P.vfxStats={field:{ring:0,beam:0,cast:0,shot:0,keys:{},skills:{},signatures:{}},gate:{ring:0,beam:0,arc:0,line:0,pop:0,bolt:0,shot:0,notice:0,keys:{},skills:{}}};
let fieldShotN=0,gateShotN=0,gateSigNotice=null;
const elementVfx={fire:'fire',light:'lightning',wind:'wind',div:'divine',ice:'ice',steel:'slash',poison:'poison',chaos:'chaos'};
const colorVfx={'#ff8a3c':'fire','#9fd0ff':'ice','#ffe27a':'lightning','#9be36a':'poison','#fff0b0':'divine','#c08bff':'chaos','#9fe3d0':'wind','#86ece4':'ward','#8fd0ff':'ice','#c9ced6':'slash','#7fd08a':'ward','#7fd6a0':'ward','#cfe8ff':'ward','#e8dcc0':'ward','#ffb86b':'fire','#b8bcc8':'dust','#b79cff':'sparks','#c59bff':'sparks','#ff8a5c':'sparks','#ffd27a':'sparks','#ff5f8a':'chaos','#f3e7c4':'thrust','#ffb84a':'wind','#fff':'dust'};
const signatureVfx={wall:'sparks',cross:'thrust',quake:'dust',quake2:'dust',rain:'sparks',mines:'dust',volley:'thrust',cage:'sparks',spiral:'wind',charge3:'slash',blink:'wind',blink2:'wind',pull:'wind',drain:'ward',heart:'ward'};
function eventAccent(f,gate=false){
 // Actual source IDs written by skCast/svSkill/signature creation, not guessed from a generic attack colour.
 if(f.vfxSkill&&SK[f.vfxSkill]){const k=SK[f.vfxSkill],el=typeof skElem==='function'?skElem(f.vfxSkill):'';if(['heal','guard','ward'].includes(k.t))return 'ward';if(elementVfx[el])return elementVfx[el]}
 if(f.vfxSig&&typeof SIG!=='undefined'&&SIG[f.vfxSig])return signatureVfx[SIG[f.vfxSig][2]]||'sparks';
 const colour=String(f.c||'').toLowerCase();if(gate&&colour==='#f2c94c')return 'divine';return colorVfx[colour]||null
}
function accent(g,key,x,y,size,angle=0,mirror=false,opacity=1,scope='gate'){
 const im=get('vfx'),i=artKey[key];if(!im||i===undefined||!Number.isFinite(x+y+size)||size<=0)return false;g.save();try{g.translate(x,y);g.rotate(angle);if(mirror)g.scale(-1,1);g.globalAlpha*=opacity;g.drawImage(im,i%4*128,Math.floor(i/4)*128,128,128,-size/2,-size/2,size,size);if(scope==='gate')P.gateStats.vfx++;return true}finally{g.restore()}
}
const countFx=(scope,type,key,f)=>{const s=P.vfxStats[scope];s[type]++;s.keys[key]=(s.keys[key]||0)+1;if(f.vfxSkill&&SK[f.vfxSkill])s.skills[f.vfxSkill]=(s.skills[f.vfxSkill]||0)+1;if(scope==='field'&&f.vfxSig&&typeof SIG!=='undefined'&&SIG[f.vfxSig])s.signatures[f.vfxSig]=(s.signatures[f.vfxSig]||0)+1};
P.fieldFxGround=(g,x0,y0,x1,y1)=>{
 fieldShotN=0;if(!P.active||BT.phase==='plan')return;let n=0;
 // Decorative ground impacts render under actors; native btOverlay still draws unchanged radii, beams, names and numbers above them.
 for(const f of BT.fx){if(n>=24)break;if(!['r','b','t'].includes(f.k))continue;if(f.k==='t'&&!f.vfxSkill&&!f.vfxSig)continue;if(f.x<x0-80||f.x>x1+80||f.y<y0-80||f.y>y1+80)continue;
  const key=eventAccent(f);if(!key)continue;const a=clamp(f.t*2.7,0,1);let ok=false,type;
  if(f.k==='r'){if(f.R<=80)continue;type='ring';ok=accent(g,key,f.x,f.y,clamp(f.R*.9,22,76),0,false,a*.45,'field')}
  else if(f.k==='b'){type='beam';ok=accent(g,key,(f.x+f.tx)/2,(f.y+f.ty)/2,clamp(Math.hypot(f.tx-f.x,f.ty-f.y)*.25,12,24),Math.atan2(f.ty-f.y,f.tx-f.x),false,a*.40,'field')}
  else{type='cast';ok=accent(g,key,f.x,f.y,26,0,false,Math.min(.33,a*.35),'field')}
  if(ok){countFx('field',type,key,f);n++}
 }
};
P.fieldFxForeground=(g,x0,y0,x1,y1)=>{if(!P.active||BT.phase==='plan')return;let n=0;
 // Small actual impacts rise above the struck sprites for legibility; all native labels/radii remain on the overlay above this.
 for(const f of BT.fx){if(n>=12)break;if(f.k!=='r'||f.R>80||f.x<x0-60||f.x>x1+60||f.y<y0-60||f.y>y1+60)continue;const key=eventAccent(f);if(!key)continue;
  const a=clamp(f.t*2.7,0,1);if(accent(g,key,f.x,f.y-5,clamp(f.R*1.25,20,64),0,false,a*.74,'field')){countFx('field','ring',key,f);n++}
 }
};
function projectileTrail(g,x,y,dx,dy,len,col,opacity,width){const d=Math.hypot(dx,dy);if(!d)return;g.save();try{g.globalAlpha*=opacity;g.strokeStyle=col;g.lineWidth=width;g.lineCap='round';g.beginPath();g.moveTo(x-dx/d*len,y-dy/d*len);g.lineTo(x,y);g.stroke()}finally{g.restore()}}
P.fieldShot=(g,p,x,y)=>{if(!P.active||fieldShotN>=36)return;fieldShotN++;projectileTrail(g,x,y,p.tx-p.x,p.ty-p.y,p.mag?11:7,p.mag?'#c59bff':'#f5e6b8',.5,p.mag?2.3:1.2);P.vfxStats.field.shot++};
P.gateFx=(g,f)=>{
 if(!P.enabled())return false;const a=clamp(f.t*4,0,1);let ok=false,key=null,type=f.k;
 // All active danger telegraphs remain native on top of this ground-decoration pass. Red enemy hit ring remains native only.
 try{if(f.k==='arc'){const heavy=f.vfxWeapon==='War Hammer';key=heavy?'dust':'slash';ok=accent(g,key,f.x+Math.cos(f.a)*f.R*.56,f.y+Math.sin(f.a)*f.R*.56,heavy?f.R*.85:f.R*1.12,f.a,true,a*.7)}
 else if(f.k==='line'){key='thrust';ok=accent(g,key,f.x+Math.cos(f.a)*f.R*.5,f.y+Math.sin(f.a)*f.R*.5,f.R*1.07,f.a,false,a*.8)}
 else if(f.k==='pop'){key='sparks';ok=accent(g,key,f.x,f.y,Math.min(50,f.r*3),0,false,a*.6)}
 else if(f.k==='bolt'){key='lightning';ok=accent(g,key,f.x,f.y-43,100,Math.PI*.2,false,a*.6)}
 else if(f.k==='ring'&&f.c!=='#ff5f4d'){key=eventAccent(f,true);if(key)ok=accent(g,key,f.x,f.y,Math.min(f.R*1.3,145),0,false,a*.52)}
 else if(f.k==='beam'){key=eventAccent(f,true);if(key)ok=accent(g,key,(f.x+f.tx)/2,(f.y+f.ty)/2,clamp(Math.hypot(f.tx-f.x,f.ty-f.y)*.18,22,44),Math.atan2(f.ty-f.y,f.tx-f.x),false,a*.38)}
 if(ok)countFx('gate',type,key,f);return ok}catch{return false}
};
P.gateFxGround=(g,on)=>{gateShotN=0;if(!P.enabled())return;let n=0;for(const f of SV.FX){if(n>=32)break;if(!on(f,300)&&!(f.k==='beam'&&on({x:f.tx,y:f.ty},100)))continue;if(P.gateFx(g,f))n++}};
P.gateShot=(g,s,on)=>{if(!P.enabled()||gateShotN>=48||!on(s,40))return;gateShotN++;projectileTrail(g,s.x,s.y,s.vx,s.vy,clamp(s.r*3,8,22),s.col,.42,Math.max(1,s.r*.55));P.vfxStats.gate.shot++};
// Actual signature name/description is still the native message; a small exact approved motif appears beside it only when available.
P.noticeGateSig=id=>{if(P.enabled()&&typeof SIG!=='undefined'&&SIG[id])gateSigNotice={id,run:SV.run}};
P.gateSignatureHud=m=>{if(!m)return;const n=gateSigNotice,want=P.enabled()&&n&&n.run===SV.run&&SV.msgT>0&&String(SV.msg).includes(SIG[n.id][0]);if(!want){m.classList.remove('has-sig-art');m.style.removeProperty('--sig-art');return}const im=artImg('skill/sig-'+n.id);if(!im){m.classList.remove('has-sig-art');m.style.removeProperty('--sig-art');return}const key='url("'+im.src+'")';if(m.style.getPropertyValue('--sig-art')!==key){m.style.setProperty('--sig-art',key);P.vfxStats.gate.notice++}m.classList.add('has-sig-art')};
window.COMBAT2D=P;
})();
