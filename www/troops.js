'use strict';
/* ---------- troops, cultures, and everything a warband has to count ---------- */
const DAYS=28,WEEK=7,TP=[0,40,90,170,300,520,900],FIELD=100,SQ=10;
const TTYPE={inf:'Infantry',spr:'Spearmen',arc:'Archers',cav:'Cavalry',mag:'Battle mages',mon:'Beasts'},
 GRPOF={inf:'inf',spr:'inf',mon:'inf',arc:'rng',mag:'rng',cav:'cav'},
 GRPN={inf:'Infantry',rng:'Ranged',cav:'Cavalry',hero:'Companions'},
 CULT={crown:['Halvern','c1'],ashen:['Ashen','a1'],red:['Red Banner','r1'],dawn:['Dawn','d1'],hollow:['Hollow','h1'],free:['Free folk','f1']},
 TR={};
[ // culture, id, name, type, tier, upgrades
 ['crown','c1','Halvern Levy','spr',1,'c2 c2b'],['crown','c2','Footman','inf',2,'c3 c3c'],['crown','c3','Man-at-Arms','inf',3,'c4'],['crown','c4','Crown Sergeant','inf',4,'c5'],['crown','c5','Crown Guard','inf',5,''],
 ['crown','c2b','Bowman','arc',2,'c3b'],['crown','c3b','Longbowman','arc',3,'c4b'],['crown','c4b','Royal Marksman','arc',4,''],
 ['crown','c3c','Squire','cav',3,'c4c'],['crown','c4c','Knight','cav',4,'c5c'],['crown','c5c','Knight of the Crown','cav',5,''],
 ['ashen','a1','Ashen Novice','spr',1,'a2 a2b'],['ashen','a2','Spellblade','inf',2,'a3'],['ashen','a3','Wardblade','inf',3,'a4'],['ashen','a4','Ashen Warden','inf',4,''],
 ['ashen','a2b','Acolyte','mag',2,'a3b'],['ashen','a3b','Adept','mag',3,'a4b'],['ashen','a4b','Magister','mag',4,'a5b'],['ashen','a5b','Archmagister','mag',5,''],
 ['red','r1','Red Recruit','inf',1,'r2 r2b'],['red','r2','Sellsword','inf',2,'r3 r3c'],['red','r3','Red Veteran','inf',3,'r4'],['red','r4','Red Guard','inf',4,'r5'],['red','r5','Banner Champion','inf',5,''],
 ['red','r2b','Crossbowman','arc',2,'r3b'],['red','r3b','Arbalist','arc',3,'r4b'],['red','r4b','Siege Arbalist','arc',4,''],
 ['red','r3c','Lancer','cav',3,'r4c'],['red','r4c','Red Lancer','cav',4,''],
 ['dawn','d1','Pilgrim','spr',1,'d2 d2b'],['dawn','d2','Lay Brother','spr',2,'d3 d3c'],['dawn','d3','Halberdier','spr',3,'d4'],['dawn','d4','Dawn Sentinel','spr',4,''],
 ['dawn','d2b','Chorister','mag',2,'d3b'],['dawn','d3b','Cantor','mag',3,''],
 ['dawn','d3c','Templar','cav',3,'d4c'],['dawn','d4c','Dawn Templar','cav',4,'d5c'],['dawn','d5c','Paladin','cav',5,''],
 ['hollow','h1','Cutpurse','inf',1,'h2 h2b'],['hollow','h2','Knife','inf',2,'h3'],['hollow','h3','Shadowblade','inf',3,'h4'],['hollow','h4','Nightblade','inf',4,''],
 ['hollow','h2b','Slinger','arc',2,'h3b'],['hollow','h3b','Hollow Marksman','arc',3,'h4b'],['hollow','h4b','Deadeye','arc',4,''],
 ['free','f1','Peasant','spr',1,'f2 f2b'],['free','f2','Militia','spr',2,'f3 f3c'],['free','f3','Pikeman','spr',3,'f4'],['free','f4','Free Sergeant','inf',4,''],
 ['free','f2b','Hunter','arc',2,'f3b'],['free','f3b','Ranger','arc',3,''],['free','f3c','Outrider','cav',3,''],
 ['merc','x2','Hired Crossbow','arc',2,''],['merc','x3','Sworn Sword','inf',3,''],['merc','x3c','Hedge Knight','cav',3,''],
 ['bandit','b1','Looter','inf',1,''],['bandit','b2','Forest Bandit','arc',2,''],['bandit','b2m','Mountain Reaver','inf',2,''],['bandit','b3','Sea Raider','inf',3,''],['bandit','b3c','Brigand Rider','cav',3,''],['bandit','b4','Bandit Chief','inf',4,''],
 ['gate','m1','Gate-spawn','mon',1,''],['gate','m2','Ash Hound','mon',2,''],['gate','m3','Bone Stalker','mon',3,''],['gate','m4','Lantern Wraith','mag',4,''],['gate','m5','Marrow Brute','mon',5,''],
 ['shade','sh','Shade','inf',3,'']
].forEach(([c,id,n,t,r,up])=>TR[id]={id,c,n,t,r,up:up?up.split(' '):[]});
const cultOf=f=>{const k=(f&&f.kind||'').toLowerCase();return f&&f.cult||(k.includes('kingdom')?'crown':k.includes('mage')?'ashen':k.includes('mercenary')?'red':/church|faith/.test(k)?'dawn':/thie|cult/.test(k)?'hollow':'free')},
 trWage=id=>{const t=TR[id];return Math.round(t.r*1.6+(t.t==='cav'||t.t==='mag'?2:0))},trCost=id=>TR[id].c==='merc'?TR[id].r*22:8+TR[id].r*4,upCost=id=>[0,0,20,45,90,160][TR[id].r],
 /* spearmen are rated below swordsmen of the same rank because on the field they are: less health, a weaker blow, little armour */
 trStr=id=>TP[TR[id].r]*({cav:1.35,mag:1.15,arc:.95,spr:.75}[TR[id].t]||1);
/* a stack list is [{id,n,w,up}] : n soldiers of which w are wounded and up are ready for promotion */
const stN=L=>L.reduce((s,x)=>s+x.n,0),stFit=L=>L.reduce((s,x)=>s+x.n-(x.w||0),0),stStr=L=>L.reduce((s,x)=>s+(x.n-(x.w||0))*trStr(x.id),0);
function stAdd(L,id,n){if(n<=0||!TR[id])return;const h=L.find(x=>x.id===id);if(h)h.n+=n;else L.push({id,n,w:0,up:0});L.sort((a,b)=>TR[b.id].r-TR[a.id].r||a.id.localeCompare(b.id))}
function stTake(L,id,n,wounded){const h=L.find(x=>x.id===id);if(!h)return 0;n=Math.min(n,h.n);if(wounded)h.w=Math.min(h.n,(h.w||0)+n);else{h.n-=n;h.w=Math.min(h.w||0,h.n);h.up=Math.min(h.up||0,h.n)}if(h.n<=0)L.splice(L.indexOf(h),1);return n}
function stLose(L,frac){for(const x of[...L]){const k=Math.round(x.n*frac+(rnd()-.5));if(k>0)stTake(L,x.id,k)}}
/* build a believable host of about n soldiers for a culture, better troops the higher q (0..1) */
function mkHost(c,n,q){const L=[],base=CULT[c]?CULT[c][1]:c,walk=id=>{let t=TR[id];while(t.up.length&&rnd()<q*(t.r<3?1.15:.8))t=TR[pick(t.up)];return t.id};for(let i=0;i<n;i++)stAdd(L,walk(base),1);return L}
function mkBand(kind,n,q){const L=[],P={forest:['b1','b1','b2','b2','b3c'],peak:['b1','b2m','b2m','b3c'],sea:['b1','b3','b3','b2'],looter:['b1'],gate:['m1','m1','m2','m3','m4','m5']}[kind]||['b1'];
 for(let i=0;i<n;i++){const k=kind==='gate'?P[clamp(Math.floor(rnd()*rnd()*6+q*3),0,5)]:rnd()<q*.18?'b4':pick(P.slice(0,2+Math.round(q*(P.length-2))));stAdd(L,k,1)}return L}
/* ---------- the player's company ---------- */
/* days until the next payday, and whether the purse covers it (cycle 82: the wage was shown, its day and a warning were not) */
const payIn=()=>WEEK-(Math.floor(S.camp.d)%WEEK),payAdvice=()=>{const p=S.p,m=me(),gap=weekWage()-Math.floor(m.gold),job=Math.round((30+p.tier*25)*GM[p.tier-1]),o=[];if(job>=gap)o.push(`A simple job pays about ${job}`);const pw=p.pris&&p.pris.length&&typeof prisWorth==='function'?prisWorth():0;if(pw>=gap)o.push(`${o.length?'y':'Y'}our prisoners' ransom is ${pw}`);if(!o.length){let k=0,cut=0;for(const x of p.tr.slice().sort((a,b)=>trWage(b.id)-trWage(a.id)))for(let i=0;i<x.n&&cut<gap;i++){cut+=trWage(x.id);k++}return`No single job or ransom covers the ${gap} you lack. ${k>=troopN()?'Only a won fight would':`Dismissing ${k} of the costliest would, or a won fight`}.`}return o.join(', and ')+`. ${o.length>1?'Either':'That'} covers the ${gap} you lack.`},payShort=()=>!!(S.p&&S.p.tr&&S.p.tr.length&&me()&&me().gold<weekWage());
function coInit(){const p=S.p;if(!p)return;p.tr=p.tr||[];p.pris=p.pris||[];p.food=p.food??8;p.mor=p.mor??60;p.fh=p.fh||{};p.won=p.won||0}
const troopN=()=>S.p?stN(S.p.tr)+S.p.party.length:0,
 partyCap=()=>{const p=S.p,m=me();return 12+p.tier*12+rankI(power(m))*3+Math.min(40,Math.floor(m.fame/12))+(hasCls('warlord')?10*clsK():0)+(p.boons.party?10:0)+(isLeader(m)?10:0)+(typeof treeCap==='function'?treeCap():0)},
 weekWage=()=>{const p=S.p;return Math.round(p.tr.reduce((s,x)=>s+x.n*trWage(x.id),0)*(hasCls('sovereign')?.75:1)*(1-Math.min(.4,wayK('wage'))))},
 foodUse=()=>.25+troopN()/12,foodDays=()=>S.p.food/foodUse(),
 leadMul=()=>1+.12*(S.p.tier-1)+(hasCls('warlord')?.2*clsK():0),
 myStr=()=>{const p=S.p,m=me();return stStr(p.tr)*leadMul()+power(m)*3*m.hp/m.mhp+p.party.map(C).filter(c=>c?.alive).reduce((s,c)=>s+power(c)*2.4,0)+Math.min(p.shades,2000)},
 moraleAim=()=>{const p=S.p,m=me(),n=troopN();return clamp(55+Math.min(15,m.stats.cha/(4*DM[p.tier-1]))+(p.won||0)*4-n/6+(p.food>0?6:-30)+(hasCls('warlord')?8:0),5,99)};
function recruit(id,n,free){const p=S.p,m=me(),room=partyCap()-troopN();n=Math.min(n,room);if(n<=0){UI.toast('Your company is full. Fame and rank raise the limit');return 0}
 if(!free){const c=Math.round(trCost(id)*(p.sk.some(x=>x.id==='haggle')?.8:1));n=Math.min(n,Math.floor(m.gold/c));if(n<=0){UI.toast(`Each ${TR[id].n} wants ${c} gold`);return 0}m.gold-=n*c}stAdd(p.tr,id,n);sfx('coin');if(typeof firstBandNear==='function')firstBandNear();return n}
function promote(id,to,n){const p=S.p,m=me(),h=p.tr.find(x=>x.id===id);if(!h||!TR[id].up.includes(to))return;n=Math.min(n,h.up||0,Math.floor(m.gold/upCost(to)));if(n<=0)return UI.toast(`Promotion costs ${upCost(to)} gold a head`);
 m.gold-=n*upCost(to);h.up-=n;const fit=Math.min(n,h.n-(h.w||0));stTake(p.tr,id,n);stAdd(p.tr,to,n);if(fit<n)p.tr.find(x=>x.id===to).w+=n-fit;sfx('up')}
function dismiss(id,n){stTake(S.p.tr,id,n)}
/* daily upkeep of the company: food, wounds, morale, desertion. Returns lines worth telling the player */
function coDay(){const p=S.p,m=me(),out=[];if(!p)return out;coInit();const n=troopN();
 p.food=Math.max(0,p.food-foodUse());if(p.food<=0&&n>1&&!p.hungry){p.hungry=1;out.push('The food has run out. The company will not march on promises for long.')}if(p.food>0)p.hungry=0;
 for(const x of p.tr)if(x.w>0)x.w=Math.max(0,x.w-Math.max(1,Math.round(x.w*.18)));
 p.mor+=clamp(moraleAim()-p.mor,-5,3);p.won=Math.max(0,(p.won||0)-.08);
 if(p.mor<22&&p.tr.length&&rnd()<(typeof sergOn==='function'&&sergOn()?.25:.5)){const x=pick(p.tr),k=Math.max(1,Math.round(x.n*.12));stTake(p.tr,x.id,k);out.push(`${k} ${TR[x.id].n}${k>1?'s':''} slip away in the night.`)}
 if(S.camp.d%WEEK===0&&p.tr.length){const w=weekWage();if(m.gold>=w){p.payGrace=0;m.gold-=w;out.push(`You pay the company ${w} gold in wages.`)}else if(p.payGrace==='truth'){m.gold=0;p.payGrace=0;out.push('The wages are short, as you told them they would be. Nobody leaves. They are counting what they are owed.')}else if(p.payGrace==='vets'){m.gold=0;p.payGrace=0;p.mor=Math.max(0,p.mor-8);{const n0=stN(p.tr);stLose(p.tr,.05);out.push(`The veterans are paid and the levies are not. ${n0-stN(p.tr)||'None'} leave${n0-stN(p.tr)===1?'s':''} in the night. (Morale -8.)`)}}else{const short=w-m.gold;m.gold=0;p.mor=Math.max(0,p.mor-18);{const n0=stN(p.tr);stLose(p.tr,clamp(short/w*.3,.05,.3));const g=n0-stN(p.tr);out.push(`You cannot make the wages: ${w} gold owed, ${short} short. ${g?g+' of your '+n0+' soldiers leave'+(g===1?'s':''):'Nobody leaves yet'}, and the rest are counting what they are owed. (Morale -18.)`)}}}
 /* prisoners may slip their ropes */
 for(const x of[...p.pris])if(rnd()<.04)stTake(p.pris,x.id,1);
 return out}
/* promotions after a fight: share is how hard it was (0..1) */
function coXp(share){const p=S.p;let k=0;for(const x of p.tr)if(TR[x.id].up.length){const g=Math.min(x.n-(x.up||0),Math.round((x.n-(x.w||0))*share*(.6+rnd()*.8)));if(g>0){x.up=(x.up||0)+g;k+=g}}return k}
