/* SIGNATURE SKILLS: one named skill that belongs to one foe and to nobody else.
   Every gate lord, every guardian of a legend, every god and every leading person of the cast has their own; everyone else has the one of their calling.
   A signature is data: SIG[id] = [name, what the player sees and should do, pattern]. The pattern is one of SIGP below, drawn on the arena floor
   before it lands, so every one of them can be avoided. To add one: a row in SIG, and a row in SIG_MON, SIG_NAME, SIG_CAST or SIG_CLS that points at it.
   Its picture slot is skill/sig-<id>.png (see reports/Art slots.md). */
const SIG={
 /* gate lords */
 portcullis:['Portcullis','A wall of force crosses the floor. There is one gap in it.','wall'],antler:['Antler Rush','Three charges, one after another. Step aside from each.','charge3'],
 lastverse:['The Last Verse','The song turns outward in a spiral. Walk between the notes.','spiral'],lightsout:['Lights Out','The lanterns go out one by one, each over your head.','rain'],
 brine:['Brine Furrow','Two furrows cross where you stand, then two more.','cross'],toground:['Run to Ground','It is behind you. Move before it lands.','blink'],
 oathiron:['Oath of Iron','The ground round it is about to break. Get clear.','quake'],secondself:['Second Self','It is behind you, and then it is behind you again.','blink2'],
 flies:['Benediction of Flies','Do not be standing there when it settles: what it takes from you, it keeps.','drain'],everyeye:['Every Eye Opens','Three volleys, each aimed where you are.','volley'],
 shatter:['Shatter Coil','A ring closes round you. Stay in the middle, then leave.','cage'],planting:['Planting Season','What it plants comes up all at once. Remember where.','mines'],
 footfall:['Footfall','One step breaks the ground near it. The second breaks more.','quake2'],undertow:['Undertow','It drags you in. Fight the pull and get out from under it.','pull'],
 breathin:['The Gate Breathes In','Everything is pulled toward the Heart, and then the roof comes down.','heart'],
 /* guardians of the legends, and gods */
 oathbound:['Two Hundred Years','It has stood guard this long. Its charges do not stop at one.','charge3'],galelost:['The Race Run Again','The wind crosses the floor twice. Do not be in its lanes.','cross'],
 bowshadow:['An Answer With Teeth','Three flights of arrows, each where you stand.','volley'],archmage:['What She Was Casting','The spell she died in the middle of, finished at last.','spiral'],
 castellan:['The Gate Stays Shut','A wall with one gap. He has held it against better than you.','wall'],graveless:['By What Right','He calls you to him, and judges what arrives.','pull'],
 firstsmith:['The Bellows','The forge floor breaks, and breaks wider.','quake2'],oru:['Every Door At Once','Doors open under your feet, one after another.','rain'],
 selvane:['The Kind Lie','She is not where you see her.','blink2'],watcher:['It Looks Back','You are seen from every side at once.','heart'],
 /* the cast */
 aldric:["The King's Peace",'A line is drawn across the floor. One place is left to stand.','wall'],ysolde:["Vael's Daughter",'She comes three times. She has practised this since she could walk.','charge3'],
 garrick:['Twenty Years Unbeaten','He is behind you before you saw him move.','blink2'],veyra:['The Spire Falls','Ash rains where you stand.','rain'],kael:['Dokgo Lattice','Two lines of fire cross, then two more.','cross'],
 hyerin:['White Lotus Wheel','A wheel of light turns outward from her.','spiral'],rurik:['Drake Standard','He calls the charge three times, and leads each one.','charge3'],corvin:['Ashdown Feint','He steps out of your sight and into your back.','blink'],
 jaeho:['Ten Thousand Steps','The floor shakes where he lands, and again.','quake2'],matthias:['Fairweather Sermon','A ring of light closes round you.','cage'],liora:['Mercy Withheld','What her light takes from you mends her.','drain'],
 dorian:['Grave Oath','The ground round him breaks.','quake'],vesna:['The Drowned Bell','It tolls, and you are pulled toward the sound.','pull'],ravenna:["Rook's Gambit",'She has already left knives where you mean to stand.','mines'],
 cassian:['Voss Flourish','Three fans of knives, each thrown where you are.','volley'],lucan:['Plum Blossom Palm','He is behind you. Then he is behind you.','blink2'],bastien:['Kingsgrave Stillness','He does not move. The ground does.','quake2'],
 kestrel:['Salt Market Snare','Snares, laid where you were going.','mines'],
 /* everyone else, by calling */
 c_sword:['Cross Cut','Two cuts cross where you stand.','cross'],c_mage:['Falling Stars','Fire falls where you stand.','rain'],c_rogue:['Back Step','Gone, and then behind you.','blink'],c_priest:['Closing Prayer','A ring of light closes round you.','cage'],
 c_monk:['Earth Step','The ground breaks all round.','quake'],c_hunter:['Three Flights','Three flights of arrows.','volley'],c_noble:['Stand Aside','A line is drawn across the floor with one gap.','wall'],
 c_scholar:['Worked Example','A spiral of sparks, exactly as written.','spiral'],c_smith:['Hammerfall','The ground breaks all round.','quake'],c_farmer:['Bull Rush','Three rushes, one on the heels of another.','charge3'],c_any:['All In','Three rushes, one on the heels of another.','charge3']},
SIG_MON={'Gate Warden':'portcullis','Bonewood Stag':'antler','Drowned Choir':'lastverse','Lantern Eater':'lightsout','Salt Wyrm':'brine','Ash Hound':'toground','Rust Paladin':'oathiron','Mirror Fiend':'secondself','Carrion Saint':'flies',
 'Thousand-Eyed Toad':'everyeye','Glass Serpent':'shatter','Night Gardener':'planting','Marrow Colossus':'footfall','Laughing Tide':'undertow'},
SIG_NAME={'the oathbound':'oathbound','the gale that lost':'galelost',"the bow's shadow":'bowshadow','the ashen archmage':'archmage','the first castellan':'castellan','the king without a grave':'graveless','the first smith':'firstsmith',
 'oru, keeper of doors':'oru','selvane, the kind lie':'selvane','the one who watches':'watcher'},
SIG_CAST=['aldric','ysolde','garrick','veyra','kael','hyerin','rurik','corvin','jaeho','matthias','liora','dorian','vesna','ravenna','cassian','lucan','bastien','kestrel'],
SIG_CLS={sword:'c_sword',blade:'c_sword',warlord:'c_sword',mage:'c_mage',arcanist:'c_mage',rogue:'c_rogue',priest:'c_priest',saint:'c_priest',monk:'c_monk',hunter:'c_hunter',noble:'c_noble',scholar:'c_scholar',smith:'c_smith',farmer:'c_farmer'};
/* whose is it */
const sigOfChar=c=>!c?null:c.cid&&SIG_CAST.includes(c.cid)?c.cid:SIG_CLS[c.cls]||'c_any',sigOfName=n=>SIG_NAME[String(n||'').toLowerCase()]||null,sigOfMon=n=>SIG_MON[n]||null;
/* patterns. Each draws its warning first. q(t,f) runs f after t seconds of arena time */
const sgQ=(t,f)=>{(SV.sq||(SV.sq=[])).push({t:SV.t+t,f})},sgC=(x,y,r,t,d)=>SV.TG.push({k:'circ',x,y,r,t,T:t,d}),sgL=(x,y,a,L,w,t,d,mover)=>SV.TG.push({k:'line',x,y,x2:clamp(x+Math.cos(a)*L,40,SV_W-40),y2:clamp(y+Math.sin(a)*L,40,SV_H-40),w,t,T:t,d,mover}),
 sgB=(x,y,a,sp,d,life)=>SV.B.push({x,y,vx:Math.cos(a)*sp,vy:Math.sin(a)*sp,r:7,d,life:life||4}),sgA=b=>Math.atan2(SV.P.y-b.y,SV.P.x-b.x),sgLive=b=>b.hp>0&&SV.E.includes(b);
const SIGP={
 wall(b,d){const a=sgA(b),px=-Math.sin(a),py=Math.cos(a),gap=Math.floor(Math.random()*9)+2;for(let i=0;i<13;i++){if(i===gap||i===gap+1)continue;const o=(i-6)*38;SV.B.push({x:b.x+px*o,y:b.y+py*o,vx:Math.cos(a)*120,vy:Math.sin(a)*120,r:10,d:d*.7,life:5})}return .6},
 charge3(b,d){for(let i=0;i<3;i++)sgQ(i*.95,()=>{if(sgLive(b))sgL(b.x,b.y,sgA(b),330,36,.7,d*1.1,b)});return 3.3},
 spiral(b,d){for(let i=0;i<26;i++)sgQ(i*.07,()=>{if(sgLive(b))sgB(b.x,b.y,i*.52,150,d*.5,5)});return 2},
 rain(b,d){const P=SV.P;for(let i=0;i<6;i++)sgQ(i*.3,()=>sgC(SV.P.x+(Math.random()-.5)*60,SV.P.y+(Math.random()-.5)*60,74,.85,d));return 2.6},
 cross(b,d){const P=SV.P,x=P.x,y=P.y,X=(a0)=>{for(const a of[a0,a0+Math.PI/2])sgL(x-Math.cos(a)*330,y-Math.sin(a)*330,a,660,30,.9,d)};X(Math.PI/4);sgQ(.75,()=>X(0));return 1.8},
 blink(b,d,n){const go=()=>{if(!sgLive(b))return;const P=SV.P,a=Math.atan2(P.fy,P.fx)+Math.PI;b.x=clamp(P.x+Math.cos(a)*70,40,SV_W-40);b.y=clamp(P.y+Math.sin(a)*70,40,SV_H-40);svFx({k:'ring',x:b.x,y:b.y,R:40,t:.3,c:'#c59bff'});sgC(b.x,b.y,118,.7,d*1.1)};go();if(n>1)sgQ(1.1,go);return n>1?1.9:.8},
 blink2(b,d){return SIGP.blink(b,d,2)},
 quake(b,d){sgC(b.x,b.y,215,1.25,d*1.3);return 1.3},
 quake2(b,d){sgC(b.x,b.y,170,1,d*1.1);sgQ(.9,()=>{if(sgLive(b))sgC(b.x,b.y,285,1.1,d*1.3)});return 2.1},
 drain(b,d){const P=SV.P;SV.TG.push({k:'circ',x:P.x,y:P.y,r:120,t:1.1,T:1.1,d:d*.9,drain:b});sgQ(.5,()=>SV.TG.push({k:'circ',x:SV.P.x,y:SV.P.y,r:100,t:1,T:1,d:d*.9,drain:b}));return 1.7},
 volley(b,d){for(let k=0;k<3;k++)sgQ(k*.6,()=>{if(!sgLive(b))return;const a=sgA(b);for(let i=-2;i<=2;i++)sgB(b.x,b.y,a+i*.17,210,d*.5,3.5)});return 1.9},
 cage(b,d){const P=SV.P,x=P.x,y=P.y;for(let i=0;i<8;i++){const a=i/8*6.283;sgC(x+Math.cos(a)*150,y+Math.sin(a)*150,66,1,d)}sgQ(1.05,()=>sgC(x,y,96,.85,d*1.2));return 2},
 mines(b,d){const P=SV.P;for(let i=0;i<6;i++){const a=Math.random()*6.283,r=60+Math.random()*150;sgC(P.x+Math.cos(a)*r,P.y+Math.sin(a)*r,62,2.2,d)}return 1},
 pull(b,d){SV.pullT=1.1;SV.pullB=b;sgQ(.35,()=>{if(sgLive(b))sgC(b.x,b.y,150,.95,d*1.3)});return 1.4},
 heart(b,d){SIGP.pull(b,d);sgQ(1.4,()=>SIGP.rain(b,d));return 4}};
/* use it: the name goes on screen, the pattern on the floor, and the foe is open afterwards */
/* the picture for a signature: skill/sig-<id>.png when it has been drawn, a plain mark until then */
function sigIcon(id,sz){return typeof icoBox==='function'?icoBox(artUrl('skill/sig-'+id),'<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z" fill="none" stroke="#e6c36a" stroke-width="1.6" stroke-linejoin="round"/></svg>','#e6c36a',sz):''}
function sigUse(b){const s=SIG[b.sig];if(!s)return false;const dm=SV.P.mhp*(b.duel?.15*clamp(SV.q,.6,1.8):SV.deep?.3:.24),who=String(b.n||'').replace(/^Gate Lord: /,'');svSay(`${who}: ${s[0]}. ${s[1]}`);SV.msgT=4.2;window.COMBAT2D?.noticeGateSig?.(b.sig);svSnd(window.WWSound?.sigSlot(b.sig)||'horn','horn',{alias:window.WWSound?.signature(b.sig),priority:2});const open=SIGP[s[2]](b,dm);b.oa=SV.t+open;if(b.duel)b.cd=open+1.4;b.sigN=(b.sigN||0)+1;return true}
{const a0=svBossAct;svBossAct=function(b){if(b.sig){b.acts=(b.acts||0)+1;if(b.acts%(b.duel?4:5)===0&&sigUse(b))return}return a0(b)};
 const b0=svBoss;svBoss=function(){b0();const b=SV.boss;if(b)b.sig=SV.deep?'breathin':sigOfMon(SV.run.cur&&SV.run.cur.mon&&SV.run.cur.mon[0])||sigOfMon(String(b.n).replace(/^Gate Lord: /,''))||'c_any'};
 const d0=dlOpen;dlOpen=function(spec){d0(spec);const b=SV.boss,u=spec.B.heroes[0];if(b)b.sig=sigOfName(u.name)||sigOfName(spec.title)||sigOfChar(u.id&&C(u.id))||'c_any'};
 const s0=svStep;svStep=function(dt){s0(dt);if(!SV.on||SV.phase!=='run')return;const Q=SV.sq;if(Q&&Q.length){for(const q of Q)if(SV.t>=q.t){q.done=1;try{q.f()}catch(e){console.warn('sig',e)}}SV.sq=Q.filter(q=>!q.done)}
  if(SV.pullT>0){SV.pullT-=dt;const b=SV.pullB,P=SV.P;if(b&&sgLive(b)){const dx=b.x-P.x,dy=b.y-P.y,d=Math.hypot(dx,dy)||1;if(d>30){P.x+=dx/d*P.sp*.72*dt;P.y+=dy/d*P.sp*.72*dt}}}};
 const o0=svOpen;svOpen=function(run,back){SV.sq=[];SV.pullT=0;return o0(run,back)};
 /* in a field battle: a leader's every third cast is the signature, in a plainer form than the arena's. One effect per family of pattern */
 const SIGFAM={wall:'area',cross:'area',quake:'area',quake2:'area',rain:'area',mines:'area',volley:'area',cage:'area',spiral:'area',charge3:'rush',blink:'rush',blink2:'rush',pull:'pull',drain:'mend',heart:'mend'},sigFam=id=>SIG[id]?SIGFAM[SIG[id][2]]||'area':'';
if(typeof btCast==='function'){const SIGF=SIGFAM;
  const c0=btCast;btCast=function(u,t){if(u.me||BT.duel||!u.hero)return c0(u,t);if(u.sig===undefined)u.sig=(u.id&&C(u.id)?sigOfChar(C(u.id)):sigOfName(u.name))||'c_any';const g=SIG[u.sig];u.casts=(u.casts||0)+1;if(!g||u.casts%3!==2)return c0(u,t);
   const E=BT.U.filter(e=>e.st<2&&e.team!==u.team),F=BT.U.filter(e=>e.st<2&&e.team===u.team),fam=SIGF[g[2]]||'area',near=(L,x,y,R)=>L.filter(e=>Math.hypot(e.x-x,e.y-y)<R),col=u.team?'#ff8f6d':'#e6c36a';
   BT.fx.push({k:'t',vfxSig:u.sig,x:u.x,y:u.y,t:1.8,s:g[0]});btSay(`${u.name}: ${g[0]}.`);u.sigN=(u.sigN||0)+1;btSnd(window.WWSound?.sigSlot(u.sig)||'ult',.35,null,{alias:window.WWSound?.signature(u.sig),priority:u.team?1:2});
   if(fam==='area'){for(const e of near(E,t.x,t.y,52)){btHit(u,e,u.atk*1.4,{col,proc:1});if(!e.boss&&(g[2]==='quake'||g[2]==='quake2'||g[2]==='cage'))e.stun=Math.max(e.stun,.6)}BT.fx.push({k:'r',vfxSig:u.sig,x:t.x,y:t.y,t:.6,c:col,R:52})}
   else if(fam==='rush'){u.sh=Math.max(u.sh,2);for(const e of E.sort((a,b)=>Math.hypot(a.x-u.x,a.y-u.y)-Math.hypot(b.x-u.x,b.y-u.y)).slice(0,3)){btHit(u,e,u.atk*3,{col,proc:1});BT.fx.push({k:'r',vfxSig:u.sig,x:e.x,y:e.y,t:.35,c:col,R:14})}}
   else if(fam==='pull'){for(const e of near(E,u.x,u.y,90)){if(e.boss)continue;const d=Math.hypot(e.x-u.x,e.y-u.y)||1;e.x+=(u.x-e.x)/d*14;e.y+=(u.y-e.y)/d*14;e.stun=Math.max(e.stun,.8);btHit(u,e,u.atk*1.2,{col,proc:1})}BT.fx.push({k:'r',vfxSig:u.sig,x:u.x,y:u.y,t:.6,c:col,R:90})}
   else{u.hp=Math.min(u.mhp,u.hp+u.mhp*.15);for(const a of near(F,u.x,u.y,70))if(a!==u)a.hp=Math.min(a.mhp,a.hp+a.mhp*.15);BT.fx.push({k:'r',vfxSig:u.sig,x:u.x,y:u.y,t:.6,c:'#7fd6a0',R:70})}}}
 /* on a person's page */
 if(typeof SH!=='undefined'&&SH.char){const c0=SH.char;SH.char=function(s){const r=c0(s),c=C(s.id);if(!c||c===me()||c.age<16||!r||typeof r[1]!=='string')return r;const gid=sigOfChar(c),g=SIG[gid];if(g)r[1]+=`<p class="dim sig" style="display:flex;gap:10px;align-items:center">${sigIcon(gid,44)}<span><strong style="color:var(--gold)">${esc(g[0])}</strong>, ${c.cid&&SIG_CAST.includes(c.cid)?'a skill nobody else has':'a skill of that calling'}. ${esc(g[1])}</span></p>`;return r}}}
