'use strict';
/* ---------- illustrated portraits, stacked from layers ----------
   If www/art/part/ holds a picture for each part of a character's look, the portrait is built from those
   pictures instead of being drawn in code. Missing pictures simply leave the drawn portrait in place, so the
   set can be filled in a little at a time. ART.md gives the canvas, the anchor points and the file names.

   A layer file is one of two kinds:
     part/<type>/<name>.png        drawn as it is, or, for skin and hair, light grey and coloured whole (partTones)
     part/<type>/<name>.tint.png   light grey, tinted by the game (irises, cloth, gems) and laid over the first
   Layers are 512 x 512 and stack in PART_ORDER, bottom first. */
const PART_ORDER=['hb','wpn','face','ears','fit','trk','mark','nose','lips','eyes','brow','beard','hf','acc','head'],
 PART_NEED=['face','eyes','hf','hb','fit'],          // without these there is no illustrated portrait
 PART_GEAR=['wpn','trk'],                          // what the player carries: a weapon behind the shoulder, a trinket at the throat. Never needed
 PART_SUB=[...PART_NEED,'brow','nose'],               // with "everyone" on, another picture of these types may stand in
 PART_NONE={hb:'none',hf:'bald',ears:'human',mark:'none',nose:'none',beard:'none',acc:'none',head:'none'},  // names that need no picture
 PART={W:300,H:350,cache:new Map(),info:new WeakMap(),cv:{}};
const partKey=(t,n,tint,pack='')=>`part/${pack}${t}/${n}${tint?'.tint':''}`,
 partHas=(t,n,tint,pack='')=>!!ART.list&&ART.list.includes(partKey(t,n,tint,pack)+'.png'),
 partList=(t,pack='')=>{const prefix=partKey(t,'',0,pack);return ART.list?ART.list.filter(f=>f.startsWith(prefix)&&!f.endsWith('.tint.png')).map(f=>f.slice(prefix.length,-4)).filter(n=>!n.includes('/')):[]};
/* which picture stands for this part of this look: the exact one, or, when "everyone" is on, any of that type (always the same one for the same person) */
function partPick(t,want,seed,pack=''){if(PART_NONE[t]===want)return'';if(partHas(t,want,0,pack))return want;if(META.set.ill!==2||!PART_SUB.includes(t))return null;
 const L=partList(t,pack);return L.length?L[seed%L.length]:null}
function partChoose(want,seed,pack){const use=[];for(const t of PART_ORDER){const alt=want[t+'Keys']&&want[t+'Keys'].find(k=>partHas(t,k,0,pack));   // a picture of the very piece worn comes first
  if(alt){use.push([t,alt]);continue}if(PART_GEAR.includes(t))continue;const n=partPick(t,want[t],seed,pack);if(n===null){if(PART_NEED.includes(t)||pack&&META.set.ill===1)return null;continue}if(n)use.push([t,n])}return use}

/* scratch canvases, 512 square, reused for every portrait */
function partCv(k){let c=PART.cv[k];if(!c){c=PART.cv[k]=document.createElement('canvas');c.width=c.height=512;c.g=c.getContext('2d',{willReadFrequently:true})}
 const g=c.g;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(0,0,512,512);return c}
/* flat tint: cloth, irises, lips */
function partTint(im,col){const c=partCv('tint'),g=c.g;g.drawImage(im,0,0,512,512);g.globalCompositeOperation='multiply';g.fillStyle=col;g.fillRect(0,0,512,512);g.globalCompositeOperation='destination-in';g.drawImage(im,0,0,512,512);return c}

/* ---------- colour ----------
   Skin and hair are painted in grey. Multiplying by a colour can only darken it, which flattens dark skin and loses the
   strands of black hair, so the grey is read as light instead: shadow colour, own colour, highlight colour. */
const pRgb=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),pLum=c=>(c[0]*.299+c[1]*.587+c[2]*.114)/255,pHex=c=>'#'+c.map(v=>Math.round(clamp(v,0,255)).toString(16).padStart(2,'0')).join('');
function partTones(kind,col){const c=pRgb(col),l=pLum(c),to=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t),by=(a,m)=>a.map((v,i)=>v*m[i]);
 if(kind==='skin'){const k=clamp((l-.2)/.5,0,1);                    // 0 for the darkest skin, 1 for the palest
  return[by(c,to([.30,.25,.30],[.50,.38,.38],k)),c,to(c,[255,236,214],.24-.04*k)]}
 if(l>.7)return[by(c,[.30,.30,.36]),by(c,[.80,.80,.83]),to(c,[255,255,255],.45)];                 // white, silver, pale gold: the colour is the lit part
 if(l<.22)return[by(c,[.38,.38,.42]),by(c,[1.05,1.05,1.05]),to(c,[132,134,152],.42)];  // black: a cool sheen shows the strands
 const hi=Math.max(...c),warm=by(c,[1,1,1].map(()=>Math.min(255/hi,1.34)));return[by(c,[.27,.24,.28]),c,to(warm,[255,226,190],.2)]}
/* where the paint sits in the layer and how light it is; measured once per picture */
function partInfo(im){let o=PART.info.get(im);if(o)return o;const g=partCv('tint').g;g.drawImage(im,0,0,512,512);const d=g.getImageData(0,0,512,512).data,h=new Uint32Array(256);let n=0,x0=512,x1=-1,y0=512,y1=-1;
 for(let y=0,i=0;y<512;y++)for(let x=0;x<512;x++,i+=4)if(d[i+3]){if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;y1=y;if(d[i+3]>200){h[(d[i]*77+d[i+1]*150+d[i+2]*29)>>8]++;n++}}
 const at=q=>{let k=0;for(let v=0;v<256;v++)if((k+=h[v])>=n*q)return v;return 255};
 o={x:Math.max(0,x0),y:Math.max(0,y0),w:Math.max(1,x1-x0+1),h:Math.max(1,y1-y0+1),lo:at(.03),mid:at(.6),hi:at(.98)};PART.info.set(im,o);return o}
function partTone(im,col,kind){const I=partInfo(im),[a,b,c]=partTones(kind,col),c2=partCv('tint'),g=c2.g,lut=new Uint8ClampedArray(768),
  lo=I.lo,mid=Math.max(I.mid,lo+8),hi=Math.max(I.hi,mid+(kind==='skin'?40:8));                      // skin plates have little light range; do not stretch paper grain into blotches
 for(let v=0;v<256;v++){const t=v<mid?clamp((v-lo*.7)/(mid-lo*.7),0,1):clamp((v-mid)/(hi-mid),0,1),p=v<mid?a:b,q=v<mid?b:c;for(let i=0;i<3;i++)lut[v*3+i]=p[i]+(q[i]-p[i])*t}
 g.drawImage(im,0,0,512,512);const D=g.getImageData(I.x,I.y,I.w,I.h),d=D.data;
 for(let i=0;i<d.length;i+=4)if(d[i+3]){const v=((d[i]*77+d[i+1]*150+d[i+2]*29)>>8)*3;d[i]=lut[v];d[i+1]=lut[v+1];d[i+2]=lut[v+2]}
 g.putImageData(D,I.x,I.y);return c2}
/* brows: a darker hair colour, darker still when it would melt into the skin (the brow paint is about half light) */
function partBrow(hc,skin){const b=dark(hc,pLum(pRgb(hc))>.6?.42:.3);return Math.abs(pLum(pRgb(b))*.55-pLum(pRgb(skin)))<.11?mix(b,'#120c0c',.72):b}
/* irises: keep the hue, take the neon off, unless the eyes are meant to glow */
function partIris(col,glow){if(glow||!okHex(col))return col;const c=pRgb(col),l=pLum(c),g=l*255,m=Math.min(1,.5/Math.max(l,.01));return pHex(c.map(v=>(v+(g-v)*.3)*m))}

/* ---------- each person's own features ----------
   One face plate would give everybody the same face. Each person has a number (look.fs) that sets the spacing of their eyes, the
   height of their brows, the length of their nose and so on. When a face, eye or brow shape has no picture yet and another
   stands in for it, the stand-in is also bent some way toward the shape that was asked for. Hairline, ears and collar never move. */
const PART_AT={v2:{cx:257,e:40,ey:224,by:208,no:277,mo:299,ch:345},v1:{cx:256,e:50,ey:232,by:204,no:288,mo:311,ch:345}},
 PART_FACE={oval:{},sharp:{jaw:-.07,chin:3},round:{jaw:.07,chin:-6,nose:-2},square:{jaw:.10,chin:-1},long:{jaw:-.03,chin:8,nose:4}},
 PART_EYE={sharp:{},round:{open:1.24,tilt:.02},droopy:{open:1.08,tilt:.10},narrow:{open:.84,tilt:-.02},wide:{open:1.34,ew:1.05}},
 PART_BROW={straight:{},arched:{bt:-.09,brow:-2},thick:{bh:1.4},thin:{bh:.66},slashed:{bh:1.1}};
const partSeed=c=>{if(c.look.fs)return c.look.fs>>>0;let s=0;for(const ch of String(c.name||c.id||''))s=(s*31+ch.charCodeAt(0))>>>0;return s};
function partTraits(seed,want,used){let a=(seed^0x9e3779b9)>>>0;const r=()=>{a=(a+0x6d2b79f5)>>>0;let t=Math.imul(a^a>>>15,a|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296},j=n=>(r()+r()-1)*n;   // most people are near the middle
 const f={gap:j(5),open:1+j(.16),ew:1+j(.08),tilt:j(.07),brow:-1.5+j(4.5),bt:j(.07),bh:1+j(.25),nose:j(8),nw:j(.16),mouth:j(4),mw:1+j(.16),jaw:j(.08),chin:j(8)};
 for(const[T,t]of[[PART_FACE,'face'],[PART_EYE,'eyes'],[PART_BROW,'brow']])if(used[t]&&want[t]!==used[t])for(const k in T[want[t]]||{})f[k]=/^(open|ew|bh)$/.test(k)?f[k]*T[want[t]][k]:f[k]+T[want[t]][k];
 f.brow=clamp(f.brow-Math.max(0,f.open-1)*8,-8,1.5);return f}
/* bend the skin plate, nose, mouth and beard: rows slide up and down, the jaw and nose change width */
function partWarp(cv,f,A){const X0=140,X1=372,Y0=150,Y1=412,w=X1-X0,h=Y1-Y0,g=cv.g,S0=g.getImageData(X0,Y0,w,h),s=S0.data,O=g.createImageData(w,h),o=O.data,
  sm=t=>{t=clamp(t,0,1);return t*t*(3-2*t)},ky=[Y0,A.ey+8,A.no,A.mo,A.ch,Y1-6],kd=[0,0,f.nose,f.nose*.45+f.mouth+f.chin*.25,f.chin,0];
 for(let y=0;y<h;y++){const Y=y+Y0;let i=0;while(i<4&&Y>ky[i+1])i++;const dy=kd[i]+(kd[i+1]-kd[i])*sm((Y-ky[i])/(ky[i+1]-ky[i])),
   low=sm((Y-A.no+6)/40),jw=f.jaw*sm((Y-A.ey-34)/56)*(1-sm((Y-A.ch-2)/55)),nz=f.nw*sm((Y-A.ey-4)/30)*(1-sm((Y-A.no-3)/10));
  for(let x=0;x<w;x++){const X=x+X0-A.cx,ax=Math.abs(X),k=low+(1-low)*(1-sm((ax-46)/34)),sx=clamp(X/(1+jw+nz*(1-sm((ax-14)/20)))+A.cx-X0,0,w-1.01),sy=clamp(y-dy*k,0,h-1.01),
    xi=sx|0,yi=sy|0,fx=sx-xi,fy=sy-yi,p=(yi*w+xi)*4,q=(y*w+x)*4,a=(1-fx)*(1-fy)*s[p+3],b=fx*(1-fy)*s[p+7],c=(1-fx)*fy*s[p+w*4+3],d=fx*fy*s[p+w*4+7],t=a+b+c+d;
   if(t>0){for(let e=0;e<3;e++)o[q+e]=(a*s[p+e]+b*s[p+4+e]+c*s[p+w*4+e]+d*s[p+w*4+4+e])/t;o[q+3]=t}}}
 g.putImageData(O,X0,Y0);return cv}

function partFace(c){if(!META.set.ill||!ART.list||!c||!c.look||c.cal)return null;const L=c.look,seed=partSeed(c);
 const fc=(S&&S.facs[c.fac]?.color)||'#8a3345',oc=okHex(L.fitc)?L.fitc:fc;let hc=L.hair;if(c.age>58&&!L.ageless)hc=mix(hc,'#d9d9de',clamp((c.age-58)/24,0,.85));
 const G=typeof gearLook==='function'?gearLook(c):null,want={wpnKeys:G&&G.wpn,trkKeys:G&&G.trk,fitKeys:G&&G.fitKeys,hb:L.hf==='bald'?'none':L.hb,face:L.face,ears:L.ears,fit:G&&G.fit||L.fit,mark:L.mark,nose:L.nose,lips:'neutral',eyes:L.eyes,brow:L.brow,beard:L.beard,hf:L.hf,acc:L.acc,head:L.head},
  whole={hb:[hc,'hair'],hf:[hc,'hair'],beard:[dark(hc,.12),'hair'],brow:[partBrow(hc,L.skin),'flat'],face:[L.skin,'skin'],ears:[L.skin,'skin']},
  part={eyes:partIris(L.eyeL||L.eye,L.glow),eyesR:partIris(L.eyeR||L.eyeL||L.eye,L.glow),fit:oc,head:oc,acc:oc,lips:okHex(L.lips)?L.lips:mix(L.skin,'#b0455a',.45)},
  lid=mix('#ffffff',L.skin,clamp((.75-pLum(pRgb(L.skin)))*.9,0,.45));   // whites and lids sit in the shade of darker skin
 // v2 sets use separate anatomical plates. Never mix v1 and v2; if a v2 set cannot represent the look, try the old whole set.
 /* DT3-03: people who are neither (sex 'n': Quill, Sable, Ash, Wren, Nim, Fen, Marlowe, Dirge, Rook) had only the older set, which is incomplete. They are now drawn from one of the two newer sets, fixed per person by their seed, trying the other if the first cannot show their look. This chooses drawing plates only; nothing about the person changes */
 let pack=(c.sex==='m'||c.sex==='f')?`v2/${c.sex}/`:'v2/n/'/* D-50: the third set */,use=partChoose(want,seed,pack);if(!use&&pack==='v2/n/'){pack=`v2/${(Math.abs(Math.floor(+seed||0))%2)?'f':'m'}/`;use=partChoose(want,seed,pack)}if(!use&&c.sex!=='m'&&c.sex!=='f'){pack=pack==='v2/f/'?'v2/m/':'v2/f/';use=partChoose(want,seed,pack)}
 if(!use){pack='';use=partChoose(want,seed,pack)}if(!use)return null;
 const sig=pack+use.map(u=>u.join(':')).join('|')+[hc,L.skin,part.eyes,part.eyesR,oc,part.lips,fc,seed,L.glow?'g':'',want.face,want.eyes,want.brow,c.alive===false?'x':''].join(),hit=PART.cache.get(sig);if(hit)return hit;
 /* every picture must be in memory before the stack can be made; until then the drawn portrait shows, and the screen redraws when they arrive */
 const ims=[];let wait=0;for(const[t,n]of use){const a=artImg(partKey(t,n,0,pack)),b=partHas(t,n,1,pack)?artImg(partKey(t,n,1,pack)):0;if(!a||b===null)wait=1;ims.push([t,a,b])}if(wait)return null;
 const cv=document.createElement('canvas');cv.width=PART.W;cv.height=PART.H;const g=cv.getContext('2d'),bg=g.createRadialGradient(PART.W*.7,PART.H*.25,10,PART.W*.5,PART.H*.5,PART.H*.8);
 bg.addColorStop(0,dark(fc,.28));bg.addColorStop(1,dark(fc,.74));g.fillStyle=bg;g.fillRect(0,0,PART.W,PART.H);
 const A=PART_AT[pack?'v2':'v1'],f=partTraits(seed,want,Object.fromEntries(use)),paint=(t,a)=>whole[t]?whole[t][1]==='flat'?partTint(a,whole[t][0]):partTone(a,...whole[t]):t==='eyes'?partTint(a,lid):a,
  put=(im,to=g)=>to===g?g.drawImage(im,(PART.W-PART.H)/2,0,PART.H,PART.H):to.drawImage(im,0,0,512,512);   // the square layer fills the height; its sides are cropped
 /* one side of the eyes or brows, moved about its own middle */
 const side=(im,m,y,rot,sx,sy,dx,dy)=>{const k=PART.H/512,x=A.cx+m*A.e;g.save();g.translate((PART.W-PART.H)/2,0);g.scale(k,k);g.translate(x+m*dx,y+dy);g.rotate(m*rot);g.scale(sx,sy);g.translate(-x,-y);g.beginPath();g.rect(m<0?0:A.cx,0,m<0?A.cx:512-A.cx,512);g.clip();g.drawImage(im,0,0,512,512);g.restore()};
 const by=Object.fromEntries(ims.map(i=>[i[0],i])),plate=ts=>{const L2=ts.filter(t=>by[t]);if(!L2.length)return;const c2=partCv('plate');
  for(const t of L2){const[,a,b]=by[t];if(t==='lips'){c2.g.setTransform(f.mw,0,0,1,A.cx*(1-f.mw),0)}put(paint(t,a),c2.g);if(b)put(partTint(b,part[t]||oc),c2.g);c2.g.setTransform(1,0,0,1,0,0)}put(partWarp(c2,f,A))};
 for(const[t,a,b]of ims){
  if(t==='face')plate(['face','ears']);else if(t==='ears'||t==='nose'||t==='lips'||t==='beard'||t==='mark')continue;
  else if(t==='eyes'){plate(['mark','nose','lips']);for(const m of[-1,1]){side(paint(t,a),m,A.ey,f.tilt,f.ew,f.open,f.gap,0);if(b)side(partTint(b,(m<0?part.eyes:part.eyesR)||oc),m,A.ey,f.tilt,f.ew,f.open,f.gap,0)}}
  else if(t==='brow')for(const m of[-1,1])side(paint(t,a),m,A.by,f.bt,1,f.bh,f.gap*.7,f.brow);
  else{if(t==='hf')plate(['beard']);put(paint(t,a));if(b)put(partTint(b,part[t]||oc))}}
 if(!by.hf)plate(['beard']);
 let url;try{url=cv.toDataURL('image/webp',.88)}catch{return null}
 const out=`<svg viewBox="0 0 120 140" role="img" aria-label="Portrait of ${esc(c.name)}"${c.alive===false?' style="filter:grayscale(1) brightness(.8)"':''}><image href="${url}" width="120" height="140"/></svg>`;
 if(PART.cache.size>240)PART.cache.delete(PART.cache.keys().next().value);PART.cache.set(sig,out);return out}
{const f0=face;face=function(c){let s=null;try{s=partFace(c)}catch(e){console.warn(e)}return s||f0(c)}}

