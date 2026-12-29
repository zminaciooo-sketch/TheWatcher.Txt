'use strict';
/* ---------- illustrated portraits, stacked from layers ----------
   If www/art/part/ holds a picture for each part of a character's look, the portrait is built from those
   pictures instead of being drawn in code. Missing pictures simply leave the drawn portrait in place, so the
   set can be filled in a little at a time. ART.md gives the canvas, the anchor points and the file names.

   A layer file is one of two kinds:
     part/<type>/<name>.png        drawn as it is, or tinted whole if the type is in PART_TINT
     part/<type>/<name>.tint.png   light grey, tinted by the game (irises, cloth, gems) and laid over the first
   Layers are 512 x 512 and stack in PART_ORDER, bottom first. */
const PART_ORDER=['hb','face','ears','fit','mark','nose','lips','eyes','brow','beard','hf','acc','head'],
 PART_NEED=['face','eyes','hf','hb','fit'],          // without these there is no illustrated portrait
 PART_NONE={hb:'none',hf:'bald',ears:'human',mark:'none',nose:'none',beard:'none',acc:'none',head:'none'},  // names that need no picture
 PART={W:300,H:350,cache:new Map(),tmp:null};
const partKey=(t,n,tint,pack='')=>`part/${pack}${t}/${n}${tint?'.tint':''}`,
 partHas=(t,n,tint,pack='')=>!!ART.list&&ART.list.includes(partKey(t,n,tint,pack)+'.png'),
 partList=(t,pack='')=>{const prefix=partKey(t,'',0,pack);return ART.list?ART.list.filter(f=>f.startsWith(prefix)&&!f.endsWith('.tint.png')).map(f=>f.slice(prefix.length,-4)).filter(n=>!n.includes('/')):[]};
/* which picture stands for this part of this look: the exact one, or, when "everyone" is on, any of that type (always the same one for the same person) */
function partPick(t,want,seed,pack=''){if(PART_NONE[t]===want)return'';if(partHas(t,want,0,pack))return want;if(META.set.ill!==2||!PART_NEED.includes(t))return null;
 const L=partList(t,pack);return L.length?L[seed%L.length]:null}
function partChoose(want,seed,pack){const use=[];for(const t of PART_ORDER){const n=partPick(t,want[t],seed,pack);if(n===null){if(PART_NEED.includes(t)||pack&&META.set.ill===1)return null;continue}if(n)use.push([t,n])}return use}

function partTint(im,col){const c=PART.tmp||(PART.tmp=document.createElement('canvas'));c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');
 g.drawImage(im,0,0);g.globalCompositeOperation='multiply';g.fillStyle=col;g.fillRect(0,0,c.width,c.height);g.globalCompositeOperation='destination-in';g.drawImage(im,0,0);g.globalCompositeOperation='source-over';return c}
function partFace(c){if(!META.set.ill||!ART.list||!c||!c.look||c.cal)return null;const L=c.look;let seed=0;for(const ch of String(c.id||c.name||''))seed=(seed*31+ch.charCodeAt(0))>>>0;
 const fc=(S&&S.facs[c.fac]?.color)||'#8a3345',oc=okHex(L.fitc)?L.fitc:fc;let hc=L.hair;if(c.age>58&&!L.ageless)hc=mix(hc,'#d9d9de',clamp((c.age-58)/24,0,.85));
 const want={hb:L.hb,face:L.face,ears:L.ears,fit:L.fit,mark:L.mark,nose:L.nose,lips:'neutral',eyes:L.eyes,brow:L.brow,beard:L.beard,hf:L.hf,acc:L.acc,head:L.head},
  whole={hb:hc,hf:hc,beard:dark(hc,.12),brow:dark(hc,.3),face:L.skin,ears:L.skin},part={eyes:L.eyeL||L.eye,eyesR:L.eyeR||L.eyeL||L.eye,fit:oc,head:oc,acc:oc,lips:okHex(L.lips)?L.lips:mix(L.skin,'#b0455a',.45)};
 // v2 sets use separate anatomical plates. Never mix v1 and v2; if a v2 set cannot represent the look, try the old whole set.
 let pack=(c.sex==='m'||c.sex==='f')?`v2/${c.sex}/`:'',use=pack?partChoose(want,seed,pack):null;
 if(!use){pack='';use=partChoose(want,seed,pack)}if(!use)return null;
 const sig=pack+use.map(u=>u.join(':')).join('|')+[hc,L.skin,part.eyes,part.eyesR,oc,part.lips,fc,c.alive===false?'x':''].join(),hit=PART.cache.get(sig);if(hit)return hit;
 /* every picture must be in memory before the stack can be made; until then the drawn portrait shows, and the screen redraws when they arrive */
 const ims=[];let wait=0;for(const[t,n]of use){const a=artImg(partKey(t,n,0,pack)),b=partHas(t,n,1,pack)?artImg(partKey(t,n,1,pack)):0;if(!a||b===null)wait=1;ims.push([t,a,b])}if(wait)return null;
 const cv=document.createElement('canvas');cv.width=PART.W;cv.height=PART.H;const g=cv.getContext('2d'),bg=g.createRadialGradient(PART.W*.7,PART.H*.25,10,PART.W*.5,PART.H*.5,PART.H*.8);
 bg.addColorStop(0,dark(fc,.28));bg.addColorStop(1,dark(fc,.74));g.fillStyle=bg;g.fillRect(0,0,PART.W,PART.H);
 const put=im=>g.drawImage(im,(PART.W-PART.H)/2,0,PART.H,PART.H);   // the square layer fills the height; its sides are cropped
 for(const[t,a,b]of ims){put(whole[t]?partTint(a,whole[t]):a);if(b){if(t==='eyes'&&part.eyes!==part.eyesR){
  for(const [x,col] of [[0,part.eyes],[PART.W/2,part.eyesR]]){g.save();g.beginPath();g.rect(x,0,PART.W/2,PART.H);g.clip();put(partTint(b,col||oc));g.restore()}
 }else put(partTint(b,part[t]||oc))}}
 let url;try{url=cv.toDataURL('image/webp',.88)}catch{return null}
 const out=`<svg viewBox="0 0 120 140" role="img" aria-label="Portrait of ${esc(c.name)}"${c.alive===false?' style="filter:grayscale(1) brightness(.8)"':''}><image href="${url}" width="120" height="140"/></svg>`;
 if(PART.cache.size>240)PART.cache.delete(PART.cache.keys().next().value);PART.cache.set(sig,out);return out}
{const f0=face;face=function(c){let s=null;try{s=partFace(c)}catch(e){console.warn(e)}return s||f0(c)}}

