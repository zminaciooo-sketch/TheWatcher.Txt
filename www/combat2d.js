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
const artTouch=new Map(),artCap=56*1024*1024;let artSweep=-Infinity,artEvicted=0;
const artBytes=im=>((im?.naturalWidth||im?.width||0)*(im?.naturalHeight||im?.height||0)*4);
P.assetCacheInfo=()=>{const keys=Object.keys(ART.img).filter(k=>k.startsWith('combat/'));return{loaded:keys.length,estimatedBytes:keys.reduce((n,k)=>n+artBytes(ART.img[k]),0),cap:artCap,evicted:artEvicted}};
function pruneArt(now){
 if(now-artSweep<900)return;artSweep=now;const keys=Object.keys(ART.img).filter(k=>k.startsWith('combat/'));
 for(const k of keys)if(!artTouch.has(k))artTouch.set(k,now);
 let n=keys.reduce((v,k)=>v+artBytes(ART.img[k]),0);
 if(n<=artCap)return;
 for(const k of keys.sort((a,b)=>(artTouch.get(a)||0)-(artTouch.get(b)||0))){
  if(n<=artCap)break;if(now-(artTouch.get(k)||now)<5000||ART.st[k]!==2)continue;
  n-=artBytes(ART.img[k]);delete ART.img[k];delete ART.st[k];artTouch.delete(k);artEvicted++;
 }
}
const get=k=>{const full='combat/'+k,im=artImg(full),now=performance.now();if(im)artTouch.set(full,now);pruneArt(now);return im};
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
 const result={front,keys};for(const k of Object.keys(keys))result[k+'Img']=keys[k]&&artImg(keys[k]);return result
};
const identityHeadFrames=(mask,W)=>{
 const frames=[];for(let f=0;f<44;f++){const bx=f%4*96,by=Math.floor(f/4)*96;let minX=96,maxX=-1,minY=96,maxY=-1;
  for(let y=0;y<96;y++)for(let x=0;x<96;x++){const i=((by+y)*W+bx+x)*4;if(mask[i+1]>100){minX=Math.min(minX,x);maxX=Math.max(maxX,x);minY=Math.min(minY,y);maxY=Math.max(maxY,y)}}
  if(maxX<minX||maxY<minY)continue;const w=maxX-minX+1,h=maxY-minY+1;frames.push({bx,by,minX,maxX,minY,maxY,w,h,cx:bx+(minX+maxX)/2,cy:by+minY})
 }return frames
};
const identityFringe=(tile,mask,parts,hair,skin,rear,frames)=>{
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
 if(bald)return tile;
 const im=partTone(parts.frontImg,hair,'hair');
 for(const a of frames){const sc=a.w/255,top=a.cy-55*sc;g.save();g.beginPath();g.rect(a.bx+1,a.by+1,94,94);g.clip();if(rear){g.beginPath();g.rect(a.bx,a.cy-a.w*.35,96,a.h*.55+a.w*.35);g.clip()}
  g.drawImage(im,a.cx-257*sc,top,512*sc,512*sc);g.restore()
 }return tile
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
const identityAtlas=(k,actor,baseImage,teamColor)=>{
 if(!k||!actor?.look||actor.cal)return baseImage;
 const source=k.replace(/-blue$/,'-red'),maskKey='identity-'+source.replace(/-red$/,'');
 const L=actor.look;if(!identityHex(L.skin)||!identityHex(L.hair))return baseImage;
 const cloth=identityHex(L.fitc)?L.fitc:identityHex(S.facs[actor.fac]?.color)?S.facs[actor.fac].color:identityHex(teamColor)?teamColor:'#8a3345';
 const hair=actor.age>58&&!L.ageless?mix(L.hair,'#d9d9de',clamp((actor.age-58)/24,0,.85)):L.hair;
 const rear=source.includes('-rear-'),parts=identityHeadParts(L,actor,rear),shape=parts.front==='bald'?null:identityShape(L),shapeKey=identityShapeKey(shape,actor),shapeImg=shapeKey&&artImg(shapeKey),key=[source,L.skin,hair,cloth,shapeImg?shapeKey:'base',parts.front==='bald'?'bald':parts.frontImg?parts.keys.front:'base',parts.accImg?parts.keys.acc:'none',parts.headImg?parts.keys.head:'none'].join(':');
 if(identityCache.has(key)){const hit=identityCache.get(key);identityCache.delete(key);identityCache.set(key,hit);P.identityStats.hits++;return hit}
 const img=get(source),mask=get(maskKey);if(!img||!mask||img.width!==mask.width||img.height!==mask.height)return baseImage;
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
  ctx.putImageData(pixels,0,0);const headFrames=identityHeadFrames(m,tile.width),fringeTile=identityFringe(tile,m,parts,hair,L.skin,rear,headFrames),backTile=identityHairShape(fringeTile,m,shape,shapeImg,hair,rear),finalTile=identityHeadOrnaments(backTile,parts,rear,headFrames);if(parts.front==='bald'||parts.frontImg)P.identityStats.frontBuilds=(P.identityStats.frontBuilds||0)+1;if(parts.accImg||parts.headImg)P.identityStats.ornamentBuilds=(P.identityStats.ornamentBuilds||0)+1;identityCache.set(key,finalTile);P.identityStats.builds++;if(shapeImg)P.identityStats.shapeBuilds=(P.identityStats.shapeBuilds||0)+1;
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
 const monster=fieldBeast[u.tid],action=u.swing>0?'attack':u.mv?'walk':'idle',k=P.fieldAsset(u),raw=k&&get(k),im=u.hero&&u.id?identityAtlas(k,S.chars[u.id],raw,u.team?BT.spec.B.color:BT.spec.A.color):!u.hero&&!monster&&u.tid?troopClothAtlas(k,raw,troopTintColor(u.team)):raw;
 if(!im){P.stats.fallback++;fallback(c,u);return}
 P.stats.illustrated++;const count=monster?(action==='idle'?8:12):clip[action],frame=(monster?gruntOffset[action]:baseOffset[action])+frameIndex(action,BT.t*(monster?monster[2]/14:u.type==='cav'&&u.cg>.5?1.4:1),u.swing,u.idx,count),size=monster?monster[1]:u.type==='cav'?39:u.hero?34:25,flip=Math.cos(u.a)<0;
 shadow(c,u,size);if(monster){c.save();c.strokeStyle=u.team?(BT.spec.B.color||'#d9503e'):(BT.spec.A.color||'#3fb8ae');c.globalAlpha=.55;c.lineWidth=.85;c.beginPath();c.ellipse(u.x,u.y,size*.16,size*.05,0,0,Math.PI*2);c.stroke();c.restore()}c.save();try{c.globalAlpha=u.st===2?.35:1;if(u.flash>0&&META.set.flash!==0)c.filter='brightness(1.5)';else if(monster&&monster[3]!==1)c.filter='saturate(.45) brightness('+monster[3]+')';drawFrame(c,im,frame,u.x,u.y,size,flip,C,u.hero&&u.id?identityBody(S.chars[u.id]):null)}finally{c.restore()}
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
 if(!P.session)return;clearTroopTint();const p=P.prev;P.active=P.session=false;P.cam=null;BT.no3d=p.no3d;BT.cam=p.cam;btPoint=p.point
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
P.gateBoss=(g,e,hero,t)=>{
 if(!P.enabled()||e.duel||SV.duel)return false;
 const deep=SV.deep&&e.n==='The Heart of the Gate'&&e.sig==='breathin',ordinary=!SV.deep&&String(e.n).startsWith('Gate Lord: ');if(!deep&&!ordinary)return false;
 const style=BOSS_STYLE[deep?'The Heart of the Gate':String(e.n).slice('Gate Lord: '.length)];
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
// Named human duels share the actual gate arena. Use the actual opponent's character identity;
// no inferred new gameplay equipment or changes to duel/skill timings.
P.gateDuel=(g,e,hero,t)=>{
 if(!P.enabled()||!SV.duel||!e.duel)return false;
 const u=SV.duel.spec?.B?.heroes?.[0],actor=u?.id&&S.chars[u.id];if(!actor?.look)return false;
 const a=Math.atan2(hero.y-e.y,hero.x-e.x),name=itemBase(actor.eq?.w);
 const baseFamily=({'Saber':'directional','Longsword':'directional','Spear':'spear','Twin Daggers':'melee-dagger','War Hammer':'melee-hammer','Greataxe':'melee-axe','Iron Fan':'melee-fan','Chain Whip':'melee-whip','Rapier':'line-rapier','Halberd':'line-halberd','Glaive':'line-glaive','War Bow':'ranged-bow','Crossbow':'ranged-crossbow','Staff':'ranged-staff','Wand':'ranged-wand','Throwing Knives':'ranged-knives'})[name]||(u.type==='arc'?'ranged-bow':u.type==='mag'?'ranged-staff':'directional');
 const family=identityOutfitFamily(baseFamily,identityOutfitKit(actor)),key=packKey(family,a,'red'),im=identityAtlas(key,actor,get(key));if(!im)return false;
 try{const attack=e.oa>t,n=attack?28+Math.floor(clamp(1-(e.oa-t)/1.2,0,.999)*16):12+Math.floor((t*12)%16),size=90;
  shadow(g,e,size);g.save();try{if(e.fl>0&&META.set.flash!==0)g.filter='brightness(1.7)';drawFrame(g,im,n,e.x,e.y,size,Math.cos(a)<0,C,identityBody(actor))}finally{g.restore()}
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
