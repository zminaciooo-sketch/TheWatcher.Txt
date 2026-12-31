'use strict';
let GID=0;
/* Layered portraits. Every part is a choice in LOOK plus free colours. */
const LOOK={face:['oval','sharp','round','square','long'],hf:['short','messy','sidepart','curtain','fringe','swept','spiky','slick','hime','buzz','bald'],
 hb:['none','bob','long','wavy','ponytail','twin','braid','bun','mane','cascade'],eyes:['sharp','round','droopy','narrow','wide'],brow:['arched','straight','thick','thin','slashed'],
 nose:['line','button','hook','none'],beard:['none','stubble','mustache','goatee','full'],ears:['human','elf','beast'],
 mark:['none','scar','cheekscar','freckles','mole','tattoo','warpaint','rune','blush'],acc:['none','glasses','monocle','eyepatch','blindfold','mask','earring'],
 head:['none','circlet','crown','horns','demonhorns','halo','hood','hat','headband','hairpin'],fit:['tunic','robe','armor','coat','cloak','rags','gown'],build:['slight','lean','athletic','broad','towering']},
LOOKN={face:'Face',hf:'Fringe',hb:'Hair length',eyes:'Eye shape',brow:'Brows',nose:'Nose',beard:'Facial hair',ears:'Ears',mark:'Marks',acc:'Accessory',head:'Headwear',fit:'Outfit',build:'Build'},
HAIRC=['#1b1620','#34303c','#4a3426','#6b3f28','#9a5b2e','#c98a3c','#e8bd56','#f2e3b3','#d9dbe6','#f7f3ec','#b8352b','#e0523f','#e08aa6','#b06ad4','#3f6fb5','#5cc2d6','#467a55','#8fd6a0'],
SKINC=['#fbe3d2','#f6d2b8','#ecc3a3','#dba77e','#c98f63','#a8703f','#7d4f33','#5a3826','#b9b4b8','#9fc2a2','#a9b8e0','#d99a9a'],
EYEC=['#e39a2d','#e0382f','#4b9be0','#8c98a3','#4fae6a','#9a64d6','#3a2a30','#f2c94c','#3fd4c4','#ff7ab8'],
FITC=['#8a3345','#d9a441','#6f9fe0','#e0523f','#eadfc4','#9a7fc0','#2f3a4a','#3d6b4c','#1f1a22','#f7f3ec'],
HAIR1={black:'#1b1620',silver:'#d9dbe6',gold:'#e8bd56',red:'#b8352b',brown:'#6b3f28',blue:'#3f6fb5',white:'#f7f3ec',green:'#467a55',pink:'#e08aa6'},
EYE1={amber:'#e39a2d',red:'#e0382f',blue:'#4b9be0',grey:'#8c98a3',green:'#4fae6a',violet:'#9a64d6',black:'#3a2a30'},
SKIN1={pale:'#fbe3d2',fair:'#ecc3a3',tan:'#c98f63',brown:'#a8703f',dark:'#5a3826',ashen:'#b9b4b8'},
HF={short:'M35 60C30 20 90 20 85 60C84 47 77 40 68 40L62 47L56 40C46 40 37 47 35 60Z',messy:'M33 62C26 16 94 16 87 62L81 46L76 56L70 43L64 54L58 42L52 54L46 44L40 56Z',
 sidepart:'M35 62C30 18 90 20 85 62C85 50 82 44 76 40C62 50 48 44 42 34C37 44 36 52 35 62Z',curtain:'M34 68C28 16 92 16 86 68C86 52 76 40 60 33C44 40 34 52 34 68Z',
 fringe:'M35 62C30 18 90 18 85 62L84 49Q60 55 36 49Z',swept:'M35 60C30 18 90 18 85 60C85 52 82 46 78 42C64 55 46 53 38 40C36 46 35 53 35 60Z',
 spiky:'M35 58L29 40L38 44L35 22L46 34L52 13L60 30L69 13L74 33L86 22L82 44L91 40L85 58C82 46 72 40 60 40C48 40 38 46 35 58Z',slick:'M36 54C32 22 88 22 84 54C80 40 70 34 60 34C50 34 40 40 36 54Z',
 hime:'M35 62C30 18 90 18 85 62L84 49Q60 55 36 49ZM34 50H43V88Q38 91 34 88ZM77 50H86V88Q82 91 77 88Z',buzz:'M36.5 56C34 26 86 26 83.5 56C80 38 40 38 36.5 56Z',bald:''},
HCAP='M33 50C28 14 92 14 87 50L86 62H34Z',
HB={none:'',bob:'M31 52C24 12 96 12 89 52L91 84Q80 93 75 80H45Q40 93 29 84Z',long:'M31 52C24 12 96 12 89 52L96 136H24Z',
 wavy:'M31 52C24 12 96 12 89 52Q98 70 91 86Q100 104 93 120Q98 130 96 140H24Q22 130 27 120Q20 104 29 86Q22 70 31 52Z',
 ponytail:HCAP+'M78 26Q111 30 104 78Q101 100 91 114Q96 82 85 54Z',twin:HCAP+'M36 40Q11 46 14 98Q16 117 26 126Q23 92 38 62ZM84 40Q109 46 106 98Q104 117 94 126Q97 92 82 62Z',
 braid:HCAP,bun:HCAP,mane:'M30 64L18 53L29 47L19 31L35 35L32 17L47 26L60 8L73 26L88 17L85 35L101 31L91 47L102 53L90 64Z',cascade:'M30 50C20 8 100 8 90 50L108 140H12Z'},
ESH={sharp:[-2,1,-6.5,1,-1,3.6],round:[0,0,-8.2,0,0,6],droopy:[2,0,-6,-1,0,4.6],narrow:[-1,0,-4.2,0,0,2.6],wide:[-1,0,-8.8,0,0,6.2]},
FSH={oval:[23,17,6,98],sharp:[23,14,3.5,100],round:[24,20,9,95],square:[24,21,11,97],long:[21.5,15,6,103]};
function randomLook(sex,cls){const f=sex==='f',m=sex==='m',r=pick,e=r(EYEC);
 return{face:r(f?['oval','sharp','round','oval','long']:m?['oval','sharp','square','long','square']:LOOK.face),skin:r(SKINC.slice(0,8)),hair:r(HAIRC),hair2:'',
 hb:r(f?['bob','long','wavy','ponytail','twin','braid','bun','long','cascade']:m?['none','none','none','none','ponytail','mane','long']:['none','bob','long','ponytail','mane']),
 hf:r(f?['curtain','fringe','swept','sidepart','hime','messy']:m?['short','messy','sidepart','swept','spiky','slick','buzz','curtain']:LOOK.hf.slice(0,8)),
 eyes:r(LOOK.eyes),eyeL:e,eyeR:rnd()<.04?r(EYEC):e,glow:false,brow:r(LOOK.brow.slice(0,4)),nose:r(['line','line','button','hook']),lips:f&&rnd()<.5?r(['#c2475b','#a83246','#d9737f']):'',
 beard:m&&rnd()<.3?r(LOOK.beard.slice(1)):'none',ears:rnd()<.06?'elf':'human',mark:rnd()<.22?r(['scar','cheekscar','freckles','mole','tattoo','blush']):'none',
 acc:rnd()<.12?r(['glasses','eyepatch','earring','earring']):'none',head:rnd()<.1?r(['circlet','headband','hairpin','hat']):'none',
 fit:cls==='noble'&&f&&rnd()<.6?'gown':CLS[cls]?.fit||'tunic',fitc:'',build:(e2=>e2)(r(f?['slight','lean','lean','athletic']:['lean','athletic','broad','athletic','towering','slight'])),aura:'',ageless:false,fs:ri(1,1e9),b:null}}
function normLook(l,sex,cls){const b=randomLook(sex,cls);if(!l||typeof l!=='object')return b;
 if(l.style!==undefined||l.hf===undefined){ // first-version and pack format
  if(HAIR1[l.hair]||okHex(l.hair))b.hair=HAIR1[l.hair]||l.hair;if(EYE1[l.eyes]||okHex(l.eyes))b.eyeL=b.eyeR=EYE1[l.eyes]||l.eyes;if(SKIN1[l.skin]||okHex(l.skin))b.skin=SKIN1[l.skin]||l.skin;
  const st={short:['short','none'],long:['curtain','long'],tied:['swept','ponytail'],wild:['spiky','mane'],shaved:['buzz','none']}[l.style];if(st){b.hf=st[0];b.hb=st[1]}
  if(l.mark==='scar'||l.mark==='tattoo')b.mark=l.mark;if(l.mark==='eyepatch')b.acc='eyepatch';if(l.mark==='horns'||l.mark==='crown')b.head=l.mark;if(LOOK.build.includes(l.build))b.build=l.build;b.b=randBody(sex,b.build);return b}
 if(l.fs>0&&isFinite(l.fs))b.fs=Math.floor(+l.fs);for(const k in LOOK)if(LOOK[k].includes(l[k]))b[k]=l[k];for(const k of['skin','hair','eyeL','eyeR'])if(okHex(l[k]))b[k]=l[k];
 for(const k of['hair2','lips','fitc','aura'])b[k]=okHex(l[k])||(k==='aura'&&l[k]==='none')?l[k]:'';b.glow=!!l.glow;b.ageless=!!l.ageless;b.b=normBody(l.b,sex,b.build);return b}
const lookText=c=>{const L=c.look;return[hueName(L.hair)+' hair',hueName(L.eyeL)+(L.eyeR!==L.eyeL?' and '+hueName(L.eyeR):'')+' eyes',L.ears!=='human'?L.ears+' ears':'',L.mark!=='none'?L.mark:'',L.head!=='none'?L.head:''].filter(Boolean).join(', ')};
function face(c){if(c.cal)return monArt('demon',c.name,'#ff5f6d');
 const L=c.look,em=c.emo||{},sk=L.skin,sd=dark(sk,.2),fc=(S&&S.facs[c.fac]?.color)||'#8a3345',oc=okHex(L.fitc)?L.fitc:fc,od=dark(oc,.32),ol=lite(oc,.45),ln='#1a0d12';
 let hc=L.hair;if(c.age>58&&!L.ageless)hc=mix(hc,'#d9d9de',clamp((c.age-58)/24,0,.85));const hd=dark(hc,.3),hbk=dark(hc,.16);
 const rk=c.stats?rankI(power(c)):0,au=okHex(L.aura)?L.aura:L.aura==='none'?null:rk>=5?['#f2c94c','#c59bff','#ff5f6d','#ffffff'][rk-5]:null;
 const bb=bod(c),sw=c.age<18?34:Math.round(32+bb.sho*.15+bb.mus*.06),fem=c.sex==='f',[w,j,cw,cy]=FSH[L.face]||FSH.oval;
 const M=s=>s+`<g transform="translate(120 0) scale(-1 1)">${s}</g>`,P=(d,f,x='')=>d?`<path d="${d}" fill="${f}" ${x}/>`:'',St=(d,col,wd=1.6,x='')=>`<path d="${d}" stroke="${col}" stroke-width="${wd}" fill="none" stroke-linecap="round" ${x}/>`;
 const joy=em.joy||0,ang=em.anger||0,gr=em.grief||0,fear=em.fear||0,pr=em.pride||0;
 const gi='g'+(++GID),SKG=`url(#${gi}s)`,HG=`url(#${gi}h)`,OG=`url(#${gi}o)`,oln=c=>`stroke="${dark(c,.5)}" stroke-width=".7" stroke-linejoin="round"`;let s=`<defs><radialGradient id="${gi}b" cx=".7" cy=".25" r=".95"><stop stop-color="${dark(fc,.28)}"/><stop offset="1" stop-color="${dark(fc,.74)}"/></radialGradient><radialGradient id="${gi}s" cx=".4" cy=".35" r=".75"><stop stop-color="${lite(sk,.24)}"/><stop offset=".6" stop-color="${sk}"/><stop offset="1" stop-color="${dark(sk,.2)}"/></radialGradient><linearGradient id="${gi}h" x2="0" y2="1"><stop stop-color="${lite(hc,.3)}"/><stop offset=".45" stop-color="${hc}"/><stop offset="1" stop-color="${dark(hc,.38)}"/></linearGradient><linearGradient id="${gi}o" x2="0" y2="1"><stop stop-color="${lite(oc,.2)}"/><stop offset="1" stop-color="${dark(oc,.32)}"/></linearGradient></defs><rect width="120" height="140" fill="url(#${gi}b)"/>`;
 if(au)s+=`<circle cx="60" cy="72" r="70" fill="${au}" opacity=".1"/><circle cx="60" cy="68" r="55" fill="${au}" opacity=".13"/><circle cx="60" cy="64" r="42" fill="${au}" opacity=".17"/>`;
 if(L.head==='halo')s+=`<ellipse cx="60" cy="13" rx="25" ry="7" fill="none" stroke="#ffe9a3" stroke-width="3.5"/>`;
 if(L.head==='hood')s+=P('M21 78C14 2 106 2 99 78L103 126H17Z',od);
 s+=P(HB[L.hb],HG,oln(hc));if(L.hb==='braid')s+=[[88,66],[90,78],[91,90],[90,102],[88,113]].map(([x,y],i)=>`<ellipse cx="${x}" cy="${y}" rx="6.5" ry="7.5" fill="${i%2?hbk:hc}"/>`).join('');
 if(L.hb==='bun')s+=`<circle cx="60" cy="17" r="12.5" fill="${hbk}"/><path d="M50 14Q60 6 70 14" stroke="${hc}" stroke-width="2" fill="none"/>`;
 // body and outfit
 const B=`M${60-sw} 140Q${60-sw} 113 47 106H73Q${60+sw} 113 ${60+sw} 140Z`,neck=`<path d="M51 86H69V110Q60 117 51 110Z" fill="${sk}"/><path d="M51 96Q60 107 69 96V102Q60 111 51 102Z" fill="${sd}" opacity=".6"/>`;
 if(L.fit==='robe')s+=P(B,OG)+neck+P('M52 106L60 118L68 106Z',sk)+P('M47 103L66 140H55L42 109Z',ol)+P('M73 103L53 133L57 140H63L78 109Z',lite(oc,.62));
 else if(L.fit==='armor')s+=P(B,'#4f5661')+P('M52 116H68V140H52Z',oc)+neck+P('M45 103H75L79 118H41Z','#aab3bd')+M(`<ellipse cx="${69-sw}" cy="126" rx="15" ry="11" fill="#8a939e"/>`+St(`M${57-sw} 124Q${69-sw} 113 ${81-sw} 122`,'#d5dbe2',1.4));
 else if(L.fit==='coat')s+=P(B,od)+neck+M(P('M50 104L43 112L57 140H60V119Z',oc)+P('M49 98L44 111L55 108Z',ol)+`<path d="M${63-sw} 122h12v4h-12z" fill="#e8bd56"/>`)+`<circle cx="60" cy="127" r="1.8" fill="#e8bd56"/><circle cx="60" cy="135" r="1.8" fill="#e8bd56"/>`;
 else if(L.fit==='cloak')s+=P(`M${53-sw} 140Q${55-sw} 106 49 101H71Q${65+sw} 106 ${67+sw} 140Z`,od)+neck+P('M52 104L60 140L68 104Z',dark(oc,.58))+`<circle cx="60" cy="108" r="3.6" fill="#e8bd56"/>`;
 else if(L.fit==='rags'){const rc=mix(oc,'#6f665c',.65);s+=P(B,rc)+neck+P('M48 105L54 117L58 110L63 121L72 105Z',sk)+P(`M${70-sw} 126l9 3l-2 8l-8-3z`,dark(rc,.25))}
 else if(L.fit==='gown')s+=P(B,sk)+neck+P(`M${61-sw} 140L${67-sw} 121Q60 136 ${53+sw} 121L${59+sw} 140Z`,oc)+St('M51 107Q60 118 69 107','#e8bd56',1.2)+`<circle cx="60" cy="113.5" r="2.2" fill="${L.eyeL}"/>`;
 else s+=P(B,OG)+neck+P('M50 105L60 123L70 105Z',sk)+St('M50 105L60 123L70 105',od,2);
 // ears, head
 s+=L.ears==='elf'?M(P(`M${62-w} 57L${43-w} 45L${61-w} 74Z`,sk)+P(`M${60-w} 61L${50-w} 52L${60-w} 70Z`,sd)):M(`<ellipse cx="${60-w}" cy="67" rx="3.6" ry="6.2" fill="${sk}"/>`);
 s+=P(`M${60-w} 58C${60-w} 30 ${60+w} 30 ${60+w} 58L${58.5+w} 72Q${60+j} ${cy-8} ${60+cw} ${cy-1.5}Q60 ${cy+2} ${60-cw} ${cy-1.5}Q${60-j} ${cy-8} ${61.5-w} 72Z`,SKG,oln(sk));
 s+=P(`M${58.5+w} 72Q${60+j} ${cy-8} ${60+cw} ${cy-1.5}Q${56+j} ${cy-11} ${54+w} 72Z`,sd,'opacity=".5"');
 // eyes and brows
 const[el,tx,ty,er,bx,by]=ESH[L.eyes]||ESH.sharp,ir=L.eyes==='wide'?4.2:L.eyes==='narrow'?3:3.6;
 const eye=(x,mr,col)=>{const g=`<g transform="translate(${x} 64.5) scale(${mr?-1.2:1.2} 1.2)">`,R=fear>65?ir*.7:ir;
  const bo=-10+(ang>55?-1.5:gr>55||fear>60?1.5:0),bi=-10+(ang>55?3.2:gr>55||fear>60?-2.6:0),bm=L.brow==='arched'?-14.5:L.brow==='straight'?-10.5:-12.5,bw={thick:3.3,thin:1.3}[L.brow]||2.1;
  const br=St(`M-8 ${bo}Q-1 ${bm} 8 ${bi}`,hd,bw)+(L.brow==='slashed'&&mr?`<path d="M-5 -16l2.4 8" stroke="${sk}" stroke-width="1.7"/>`:'');
  if(!c.alive)return g+St('M-6 0L6 0',ln,1.8)+br+'</g>';
  if(joy>80)return g+St('M-7 1.5Q0 -6 7 1.5',ln,2)+br+'</g>';
  return g+`<path d="M-7 ${el}Q${tx} ${ty} 7 ${er}Q${bx} ${by} -7 ${el}Z" fill="#fff"/><circle cy="-.6" r="${R}" fill="${dark(col,.42)}"/><ellipse cy=".9" rx="${R*.8}" ry="${R*.62}" fill="${col}"/><ellipse cy="1.7" rx="${R*.46}" ry="${R*.3}" fill="${lite(col,.5)}"/><circle cy="-.6" r="${R*.34}" fill="#17090d"/><circle cx="-1.5" cy="-2.1" r="1.25" fill="#fff"/><circle cx="1.5" cy="1.1" r=".55" fill="#fff" opacity=".85"/>`+
   `<path d="M-8 ${el}L-7 ${el}Q${tx} ${ty} 7 ${er}L8 ${er}V-9H-8Z" fill="${sk}"/><path d="M-8 ${el}L-7 ${el}Q${bx} ${by} 7 ${er}L8 ${er}V7H-8Z" fill="${sk}"/>`+
   St(`M-7.6 ${el}Q${tx} ${ty} 7.4 ${er}`,ln,1.9)+(fem?St(`M-7.4 ${el}l-2.6 -2.2`,ln,1.3):'')+(L.glow?`<circle cy="-.6" r="${ir+2.4}" fill="${col}" opacity=".38"/>`:'')+br+'</g>'};
 s+=eye(49,0,L.eyeL)+eye(71,1,L.eyeR);
 if(gr>75&&c.alive)s+=P('M45 70q-2 4.5 0 6q2 -1.5 0 -6','#9fd8ff');
 if(c.age>55&&!L.ageless)s+=M(St('M41 73q3 2 5 5',sd,1)+St('M52 82q-2 3-1 6',sd,1));
 // marks
 const mk=L.mark;
 if(mk==='scar')s+=St('M68 51L75 79','#a03a35',1.7)+St('M67 58l6 -1M69 68l6 -1','#a03a35',1);
 if(mk==='cheekscar')s+=St('M41 76l9 5M44 82l5 -7','#a03a35',1.5);
 if(mk==='freckles')s+=M([[44,74],[47,77],[50,74],[46,71],[52,77]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r=".9" fill="${dark(sk,.35)}"/>`).join(''));
 if(mk==='mole')s+=`<circle cx="67.5" cy="90" r="1.1" fill="#3a2226"/>`;
 if(mk==='tattoo')s+=M(P('M44 71l3 8l3 -8Z',L.eyeL,'opacity=".85"'));
 if(mk==='warpaint')s+=P(`M${61-w} 71Q60 77 ${59+w} 71V76Q60 82 ${61-w} 76Z`,'#b3202a','opacity=".8"');
 if(mk==='rune')s+=`<path d="M60 39l4.5 5.5l-4.5 5.5l-4.5 -5.5Z" fill="none" stroke="${au||L.eyeL}" stroke-width="1.5"/><circle cx="60" cy="44.5" r="1.2" fill="${au||L.eyeL}"/>`;
 if(mk==='blush'||(em.love||0)>70)s+=M(`<ellipse cx="45.5" cy="76" rx="4.5" ry="2.2" fill="#ff6f86" opacity=".38"/>`);
 // nose, beard, mouth
 s+=L.nose==='button'?St('M57 78Q60 81 63 78',sd,1.3):L.nose==='hook'?St('M61 68Q65 76 58 79.5L62 80.5',sd,1.3):L.nose==='none'?'':St('M61 70L58 78.5L61.5 79.5',sd,1.3);
 if(L.beard==='stubble')s+=P(`M${63-w} 76Q${60-j} ${cy-7} ${60-cw} ${cy-2}Q60 ${cy+1.5} ${60+cw} ${cy-2}Q${60+j} ${cy-7} ${57+w} 76Q72 84 60 82Q48 84 ${63-w} 76Z`,hd,'opacity=".3"');
 if(L.beard==='full')s+=P(`M${61-w} 68Q${59-j} ${cy-4} ${60-cw} ${cy+3}Q60 ${cy+9} ${60+cw} ${cy+3}Q${61+j} ${cy-4} ${59+w} 68Q76 84 68 83Q60 79 52 83Q44 84 ${61-w} 68Z`,hc);
 if(L.beard==='mustache'||L.beard==='full')s+=P('M51 84Q60 78 69 84Q60 86 51 84Z',hd);
 if(L.beard==='goatee')s+=P(`M55 90Q60 ${cy+6} 65 90Q60 93 55 90Z`,hc)+P('M52 84Q60 79 68 84Q60 85.5 52 84Z',hd);
 if(okHex(L.lips))s+=P('M54.5 87Q60 91.5 65.5 87Q60 85 54.5 87Z',L.lips,'opacity=".85"');
 s+=!c.alive?St('M55 87.5H65','#7a2a2a',1.7):joy>75?P('M53 85Q60 94.5 67 85Z','#6e1a22')+P('M54.6 85.6H65.4L64.4 87.4H55.6Z','#fff'):joy>50?St('M53 85.5Q60 91.5 67 85.5','#7a2a2a',1.7):ang>60?St('M54 88.5L60 86L66 88.5','#7a2a2a',1.8):
  gr>55||fear>60?St('M54 89Q60 84.5 66 89','#7a2a2a',1.7):pr>55?St('M54 87.2Q62 88.8 67 84','#7a2a2a',1.7):St('M55 87Q60 88.6 65 87','#7a2a2a',1.7);
 // accessories under the fringe
 const ac=L.acc;
 if(ac==='mask')s+=P(`M${61-w} 74Q60 69 ${59+w} 74L${60+j} ${cy-9}Q60 ${cy+5} ${60-j} ${cy-9}Z`,'#1f1a22')+St(`M${61-w} 74Q60 69 ${59+w} 74`,'#3b3440',1.2);
 if(ac==='blindfold')s+=P(`M${60-w} 56.5Q60 53.5 ${60+w} 56.5V71Q60 69 ${60-w} 71Z`,'#efe7da')+St(`M${60-w} 63.5Q60 61 ${60+w} 63.5`,'#cbbfae',1);
 if(ac==='eyepatch')s+=St(`M${61-w} 50L${59+w} 60`,'#120509',1.8)+`<ellipse cx="71" cy="64.5" rx="10.5" ry="9" fill="#120509"/>`;
 if(ac==='glasses')s+=`<circle cx="49" cy="64" r="9.8" fill="#fff" fill-opacity=".14" stroke="#241a20" stroke-width="1.5"/><circle cx="71" cy="64" r="9.8" fill="#fff" fill-opacity=".14" stroke="#241a20" stroke-width="1.5"/>`+St('M58.8 63h2.4','#241a20',1.5);
 if(ac==='monocle')s+=`<circle cx="71" cy="64" r="10.2" fill="#fff" fill-opacity=".16" stroke="#e8bd56" stroke-width="1.6"/>`+St('M79 68Q86 86 78 104','#e8bd56',.9);
 if(ac==='earring')s+=St(`M${59.5-w} 72v5`,'#e8bd56',1)+`<circle cx="${59.5-w}" cy="79" r="2.3" fill="#e8bd56"/>`;
 // front hair, headwear
 s+=P(HF[L.hf],HG,(L.hf==='buzz'?'opacity=".6" ':'')+oln(hc));if(L.hf!=='bald'&&L.hf!=='buzz')s+=St('M45 33Q60 25 75 33',lite(hc,.45),3,'opacity=".4"')+St('M41 44Q43 38 47 35',lite(hc,.45),1.6,'opacity=".35"');if(okHex(L.hair2)&&L.hf!=='bald'&&L.hf!=='buzz')s+=St('M54 27Q50 36 47 46',L.hair2,3.4)+St('M70 26Q74 34 77 42',L.hair2,2.2);
 if(L.ears==='beast')s+=M(P('M40 38L30 9L55 27Z',hc)+P('M41 33L35 16L50 27Z','#e8a3ad'));
 const hw=L.head;
 if(hw==='hood')s+=P('M27 74C18 4 102 4 93 74C91 38 74 22 60 22C46 22 29 38 27 74Z',oc)+St('M27 74C29 38 46 22 60 22C74 22 91 38 93 74',od,2);
 if(hw==='circlet')s+=St(`M${61-w} 45Q60 51 ${59+w} 45`,'#e8bd56',2.2)+P('M60 44l3.4 4.5l-3.4 4.5l-3.4 -4.5Z','#6fd3ff');
 if(hw==='crown')s+=P('M39 32L36 11L49 22L60 6L71 22L84 11L81 32Q60 27 39 32Z','#e8bd56')+`<circle cx="60" cy="22" r="2.6" fill="#e0382f"/><circle cx="46" cy="26" r="1.8" fill="#6fd3ff"/><circle cx="74" cy="26" r="1.8" fill="#6fd3ff"/>`;
 if(hw==='horns')s+=M(P('M43 35Q22 31 25 7Q33 22 50 26Z','#d8cbb4')+St('M30 20Q34 26 41 29','#a8997f',1.2));
 if(hw==='demonhorns')s+=M(P('M45 31L37 2L54 26Z','#3a2230')+St('M41 16l6 2M43 23l7 2','#6b4458',1.2));
 if(hw==='hat')s+=P('M6 42Q60 -8 114 42Q60 28 6 42Z','#c9a86a')+P('M6 42Q60 28 114 42Q60 37 6 42Z','#8a6c3a');
 if(hw==='headband')s+=P(`M${60-w} 43Q60 48 ${60+w} 43V48.5Q60 53.5 ${60-w} 48.5Z`,'#b3202a')+P(`M${59+w} 45l15 7l-3 3.5l-12 -5Z`,'#b3202a');
 if(hw==='hairpin')s+=St('M77 24L97 9','#e8bd56',2)+`<circle cx="97" cy="9" r="3.4" fill="#ff7ab8"/><circle cx="92" cy="15" r="1.6" fill="#6fd3ff"/>`;
 return`<svg viewBox="0 0 120 140" role="img" aria-label="Portrait of ${esc(c.name)}"${c.alive===false?' style="filter:grayscale(1) brightness(.8)"':''}>${s}</svg>`}
const MART={beast:['M18 140L26 82L12 38L41 62Q60 46 79 62L108 38L94 82L102 140Z',[46,86,74,86]],wraith:['M28 140Q22 58 60 24Q98 58 92 140L81 123L71 140L60 123L49 140L39 123Z',[49,72,71,72]],
 wyrm:['M8 140Q22 92 42 82Q26 52 54 32L62 12L70 32Q102 46 92 84Q86 106 112 140Z',[52,60,76,62]],golem:['M20 140V72L34 38H86L100 72V140Z',[46,68,74,68]],
 demon:['M22 140Q18 82 40 62L22 12L53 46Q60 42 67 46L98 12L80 62Q102 82 98 140Z',[48,78,72,78]],god:['M60 6L72 40L108 30L84 60L114 84L78 84L84 122L60 96L36 122L42 84L6 84L36 60L12 30L48 40Z',[60,66,60,66]]};
function monArt(kind,name,col){const[d,e]=MART[kind]||MART.beast,c=col||{beast:'#ffb84a',wraith:'#86ece4',wyrm:'#7fd08a',golem:'#6fb3ff',demon:'#ff5f6d',god:'#ffe9a3'}[kind]||'#ff5f6d',god=kind==='god';
 return`<svg viewBox="0 0 120 140" role="img" aria-label="${esc(name||kind)}"><rect width="120" height="140" fill="${god?'#2a2140':'#1a0a10'}"/><circle cx="60" cy="70" r="62" fill="${c}" opacity=".12"/><circle cx="60" cy="70" r="40" fill="${c}" opacity=".14"/>
 <path d="${d}" fill="${god?c:'#0c0408'}" ${god?'opacity=".9"':''}/>${god?`<path d="M34 66Q60 40 86 66Q60 92 34 66Z" fill="#fbeee2"/><circle cx="60" cy="66" r="12" fill="#1f6f70"/><ellipse cx="60" cy="66" rx="3" ry="9" fill="#0c0408"/>`:
 `<path d="M${e[0]-7} ${e[1]-3}L${e[0]+6} ${e[1]}L${e[0]-5} ${e[1]+3}ZM${e[2]+7} ${e[3]-3}L${e[2]-6} ${e[3]}L${e[2]+5} ${e[3]+3}Z" fill="${c}"/><path d="M44 ${e[1]+22}L50 ${e[1]+27}L56 ${e[1]+22}L60 ${e[1]+27}L64 ${e[1]+22}L70 ${e[1]+27}L76 ${e[1]+22}" stroke="${c}" stroke-width="1.6" fill="none" opacity=".7"/>`}</svg>`}

/* ---------- body ---------- */
const BODY={post:['upright','relaxed','proud','hunched'],bhair:['none','light','heavy'],bmark:['none','scars','tattoos','burns','runes'],extra:['none','tail','wings','both'],voice:['soft','clear','deep','rough','melodic']},
BODYN={post:'Posture',bhair:'Body hair',bmark:'Body marks',extra:'Tail and wings',voice:'Voice'},
BSL=[['h','Height'],['mus','Muscle'],['fat','Body fat'],['sho','Shoulders'],['che','Chest and bust'],['wai','Waist'],['hip','Hips'],['leg','Leg length']];
function randBody(sex,build){const f=sex==='f',m=sex==='m',bi=Math.max(0,LOOK.build.indexOf(build)),r=ri;
 return{h:clamp(30+bi*10+r(-12,12)+(m?8:0),0,100),mus:clamp(15+bi*15+r(-10,10),0,100),fat:r(10,45),sho:clamp((f?28:m?52:40)+bi*6+r(-6,10),0,100),che:f?r(30,75):r(10,35),wai:f?r(20,50):r(35,60),hip:f?r(50,80):m?r(25,50):r(35,65),leg:r(35,70),
 post:pick(BODY.post.slice(0,3)),bhair:m?pick(BODY.bhair):'none',bmark:'none',extra:'none',voice:pick(BODY.voice)}}
function normBody(b,sex,build){const d=randBody(sex,build);if(!b||typeof b!=='object')return d;for(const[k]of BSL)if(isFinite(+b[k])&&b[k]!==null&&b[k]!=='')d[k]=clamp(Math.round(+b[k]),0,100);for(const k in BODY)if(BODY[k].includes(b[k]))d[k]=b[k];return d}
function bod(c){const L=c.look;if(!L.b)L.b=randBody(c.sex,L.build);return L.b}
function bodyText(c){const b=bod(c),adult=c.age>=18,t=[b.h<20?'very short':b.h<40?'short':b.h<62?'of middling height':b.h<82?'tall':'very tall'];
 if(b.mus>72)t.push('heavily muscled');else if(b.mus>48)t.push('toned');if(b.fat>68)t.push('heavyset');else if(b.fat<18&&b.mus<40)t.push('slender');
 if(adult){if(b.sho>72)t.push('broad-shouldered');else if(b.sho<25)t.push('narrow-shouldered');if(b.che>70)t.push(c.sex==='m'?'barrel-chested':'full-chested');if(b.wai<24)t.push('narrow-waisted');if(b.hip>72)t.push('wide-hipped');if(b.leg>74)t.push('long-legged')}
 if(b.post!=='upright')t.push(b.post==='proud'?'proud in bearing':b.post);if(b.bmark!=='none')t.push('marked with '+b.bmark);if(b.extra!=='none')t.push('with '+(b.extra==='both'?'wings and a tail':b.extra==='wings'?'wings':'a tail'));
 return t.join(', ')+'. A '+b.voice+' voice.'}
function figure(c){const L=c.look,b=bod(c),kid=c.age<18,sk=L.skin,sd=dark(sk,.2),fc=(S&&S.facs[c.fac]?.color)||'#8a3345',oc=okHex(L.fitc)?L.fitc:fc,od=dark(oc,.38),hc=L.hair,KD={che:12,hip:35,wai:42,sho:34,mus:14,fat:Math.min(b.fat,40)},v=k=>kid&&k in KD?KD[k]:b[k];
 const k=kid?clamp(.4+c.age*.03,.4,.94):.8+b.h*.0027,s=15+v('sho')*.14+v('mus')*.03,w=8+v('wai')*.07+v('fat')*.07,hp=11+v('hip')*.09+v('fat')*.05,ch=Math.min(s-1,10+v('che')*.08+v('mus')*.04+v('fat')*.03),ar=3.4+v('mus')*.04+v('fat')*.02,lg=6+v('mus')*.04+v('fat')*.04,fy=220+b.leg*.3,
 lean=b.post==='hunched'?5:b.post==='proud'?-2:0,P=(d,f,x='')=>`<path d="${d}" fill="${f}" ${x}/>`,M=t=>t+`<g transform="translate(120 0) scale(-1 1)">${t}</g>`;
 let t='';
 if(b.extra==='wings'||b.extra==='both')t+=M(P(`M56 66Q22 20 6 78Q20 70 28 92Q36 84 44 104Q52 92 56 100Z`,dark(hc,.2))+P('M56 70Q30 40 14 76',`none`,`stroke="${lite(hc,.3)}" stroke-width="1.2"`));
 if(b.extra==='tail'||b.extra==='both')t+=`<path d="M64 126Q104 140 100 184Q98 198 88 196" stroke="${hc}" stroke-width="6" fill="none" stroke-linecap="round"/>`;
 if(['long','wavy','cascade','twin','braid'].includes(L.hb))t+=P(`M46 26Q44 60 ${50-s*.3} 84H${70+s*.3}Q76 60 74 26Z`,dark(hc,.16));if(L.hb==='ponytail')t+=P('M70 20Q88 30 80 70Q78 46 70 34Z',dark(hc,.16));
 t+=M(P(`M${60-hp} 126H59L58 ${fy}H${57-lg}Z`,od)+P(`M${56-lg} ${fy-4}H59V${fy+7}H${53-lg}Z`,'#1a1016'));
 t+=M(`<path d="M${61-s} ${58+lean*.4}Q${55-s} 92 ${57-s} 124" stroke="${sk}" stroke-width="${ar*2}" fill="none" stroke-linecap="round"/><path d="M${61-s} ${58+lean*.4}Q${57-s} 72 ${57-s} 82" stroke="${oc}" stroke-width="${ar*2+1.5}" fill="none" stroke-linecap="round"/>`);
 if(b.bmark==='tattoos')t+=M(`<path d="M${57-s-ar} 96h${ar*2}M${57-s-ar} 102h${ar*2}" stroke="${L.eyeL}" stroke-width="2"/>`);if(b.bmark==='scars')t+=`<path d="M${52-s} 92l${ar*2} 8M${64+s} 104l-${ar*2} 6" stroke="#a03a35" stroke-width="1.6"/>`;if(b.bmark==='burns')t+=`<ellipse cx="${57-s}" cy="104" rx="${ar}" ry="10" fill="#b0564a" opacity=".7"/>`;
 if(b.bhair!=='none'&&!kid)t+=M(`<path d="M${57-s-ar*.5} 98v18" stroke="${dark(hc,.2)}" stroke-width="${b.bhair==='heavy'?ar:ar*.5}" opacity=".35" stroke-linecap="round"/>`);
 t+=P(`M${60-s} ${53+lean*.4}Q60 ${46+lean*.4} ${60+s} ${53+lean*.4}L${60+ch} 76Q${60+w} 96 ${60+w} 104Q${60+hp} 116 ${60+hp} 130H${60-hp}Q${60-hp} 116 ${60-w} 104Q${60-w} 96 ${60-ch} 76Z`,oc);
 if(!kid&&b.che>38)t+=`<path d="M${63-ch} 75Q${60-ch/2} ${79+b.che*.07} 60 76Q${60+ch/2} ${79+b.che*.07} ${57+ch} 75" stroke="${od}" stroke-width="1.3" fill="none" opacity=".7"/>`;
 if(!kid&&b.mus>70)t+=`<path d="M60 80V102M${60-w+3} 90H${60+w-3}" stroke="${od}" stroke-width="1" opacity=".45"/>`;
 t+=P(`M${60-w} 102H${60+w}V108H${60-w}Z`,od)+`<circle cx="60" cy="105" r="2.2" fill="#e8bd56"/>`+P('M52 50L60 62L68 50Z',sk);
 if(b.bmark==='runes')t+=[[60,72],[54,84],[66,84],[60,94]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="1.8" fill="${L.eyeL}"/>`).join('');
 t+=`<g transform="translate(${lean} ${lean*.6})"><path d="M56 38H64V52H56Z" fill="${sd}"/><ellipse cx="60" cy="28" rx="12.500" ry="14" fill="${sk}"/>${L.hf==='bald'?'':P('M47 30Q45 11 60 11Q75 11 73 30Q68 20 60 20Q52 20 47 30Z',hc)}${L.head==='horns'||L.head==='demonhorns'?M(P('M50 16L44 2L55 13Z','#d8cbb4')):''}${L.head==='crown'?P('M49 14L48 5L54 10L60 3L66 10L72 5L71 14Z','#e8bd56'):''}${L.ears==='beast'?M(P('M49 15L45 3L56 11Z',hc)):''}</g>`;
 return`<svg viewBox="${b.extra==='none'?'22 0 76 262':'0 0 120 262'}" role="img" aria-label="Figure of ${esc(c.name)}"${c.alive===false?' style="filter:grayscale(1) brightness(.8)"':''}><g transform="translate(60 258) scale(${k.toFixed(3)}) translate(-60 -258)">${t.replace('12.500','12.5')}</g></svg>`}
