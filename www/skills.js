'use strict';
/* ---------- the skill tree, battle loadout, equipment effects, and what skills open up outside battle ----------
   Loaded after town.js. Five branches of nine steps. A step either raises something for good or teaches a skill.
   Points come from rank, victories and the Tower, and are worked out from those each time, so nothing is stored
   but the steps taken (S.p.tree) and the four skills chosen for battle (S.p.load).
   In battle only the loadout can be used: at most four, of which at most two strike and two support.
   Outside battle every skill known counts, and many open a choice on the road, in camp or in a town (SKUSE). */
Object.assign(SK,{
 mark:{n:'Hunter\'s Mark',r:'C',t:'mark',p:14,cd:4,d:'Mark a foe. Everything hits it a third harder for ten seconds.'},
 whirl:{n:'Whirlwind',r:'B',t:'sweep',p:26,cd:4,d:'Cut down everything around your target.'},
 exec:{n:'Headsman\'s Stroke',r:'A',t:'exec',p:34,cd:4,d:'A killing blow. Far stronger against the wounded.'},
 burn:{n:'Wildfire',r:'C',t:'burn',p:18,cd:4,d:'Set the ground alight. They burn for six seconds.'},
 ward:{n:'Sanctuary',r:'A',t:'ward',p:0,cd:6,d:'A wide circle where blows land soft for eight seconds.'},
 rally:{n:'Rallying Cry',r:'C',t:'rally',p:0,cd:5,d:'Those who fled turn back, and the wounded take heart.'},
 drum:{n:'War Drum',r:'B',t:'haste',p:0,cd:5,d:'Everyone near you strikes half again as fast for ten seconds.'},
 volley:{n:'Loose!',r:'B',t:'volley',p:20,cd:5,d:'Every archer and mage you have fires at once at your target.'},
 glory:{n:'Glorious Charge',r:'S',t:'glory',p:0,cd:7,d:'The whole company strikes faster and harder, and nobody runs.'},
 smoke:{n:'Smoke Bomb',r:'B',t:'smoke',p:0,cd:5,d:'Foes around you lose their footing. Friends slip their blows.'},
 venom:{n:'Venom Edge',r:'A',t:'venom',p:30,cd:4,d:'One cut that keeps killing for eight seconds.'}});
const SK_SUP=['heal','guard','ward','rally','haste','glory','smoke'],skCat=id=>!SK[id]||SK[id].t==='pas'?'':SK_SUP.includes(SK[id].t)?'sup':'dmg';
/* [what it is, name, description, payload] */
const TCOST=[1,1,2,2,2,3,3,3,4],TREE={
 blade:{n:'Blade',d:'Steel, and the arm behind it.',c:'#e2a36a',s:[['st','Strong arm','Strength +6',{str:6}],['sk','slash'],['md','Keen edge','Attack +8%',{atk:.08}],['sk','mark'],['md','Killer\'s eye','Critical hits +10%',{crit:.1}],['sk','whirl'],['md','Weapon master','Attack +12%, Strength +10',{atk:.12,str:10}],['sk','memory'],['sk','exec']]},
 arcana:{n:'Arcana',d:'Fire, storm and the words for them.',c:'#c59bff',s:[['st','Open mind','Magic +6',{mag:6}],['sk','ember'],['md','Focus','Skills hit 12% harder',{skp:.12}],['sk','burn'],['md','Quick tongue','Skills are ready 12% sooner',{cdr:.12}],['sk','storm'],['md','Deep well','Skills hit 18% harder, Magic +10',{skp:.18,mag:10}],['sk','grave'],['sk','sun']]},
 ward:{n:'Ward',d:'Staying alive, and keeping others so.',c:'#7fd08a',s:[['md','Hardy','Health +10%',{hp:.1}],['sk','mend'],['md','Thick hide','Blows hurt 6% less',{def:.06}],['sk','iron'],['md','Enduring','Health +15%',{hp:.15}],['sk','mist'],['md','Unbowed','Blows hurt 8% less',{def:.08}],['sk','ward'],['sk','aegis']]},
 command:{n:'Command',d:'The company fights as you lead it.',c:'#f2c94c',s:[['st','Presence','Charm +6',{cha:6}],['sk','rally'],['md','Steady ranks','Your side starts every battle with better morale',{mor:6}],['sk','drum'],['md','Drilled','Your soldiers hit 6% harder',{tatk:.06}],['sk','volley'],['md','Quartermaster','Room for 6 more in the company',{cap:6}],['md','Veterans','Your soldiers have 10% more health',{thp:.1}],['sk','glory']]},
 shadow:{n:'Shadow',d:'Not being where the blow lands.',c:'#8aa0c8',s:[['st','Light feet','Agility +6',{agi:6}],['sk','step'],['md','Opportunist','Critical hits +8%',{crit:.08}],['sk','drain'],['md','Fleet','You move 10% faster in battle',{spd:.1}],['sk','smoke'],['md','Fortune\'s friend','Critical hits +10%, Luck +8',{crit:.1,luck:8}],['sk','venom'],['sk','tide']]}};
const MODN={atk:'Attack',hp:'Health',def:'Blows hurt less',crit:'Critical hits',skp:'Skill power',cdr:'Skills ready sooner',spd:'Speed',fast:'Attack speed',mor:'Company morale'};
function treeSt(){const p=S.p;if(!p.tree)p.tree={got:[],seen:0};return p.tree}
/* the path you chose at rank C makes its own branch cheaper */
const TPATH={blade:'blade',arcanist:'arcana',shadow:'shadow',saint:'ward',warlord:'command',sovereign:'command'},tCost=(b,i)=>Math.max(1,TCOST[i]-(S.p&&TPATH[S.p.cls]===b?1:0));
const treeId=(b,i)=>b+i,treeHas=(b,i)=>treeSt().got.includes(treeId(b,i)),
 treeEarned=()=>{const p=S.p;return 2+p.rk*2+Math.floor((p.n?.wins||0)/2)+Math.floor((p.tower||0)/5)},
 treeSpent=()=>treeSt().got.reduce((s,id)=>s+tCost(id.slice(0,-1),+id.slice(-1)),0),treePts=()=>treeEarned()-treeSpent();
function treeMods(){const o={};if(!S.p)return o;for(const id of treeSt().got){const st=TREE[id.slice(0,-1)]?.s[+id.slice(-1)];if(st&&st[0]==='md')for(const k in st[3])if(!(k in STATS))o[k]=(o[k]||0)+st[3][k]}return o}
function treeCap(){return S.p?treeMods().cap||0:0}
/* ---------- equipment: every kind of piece does something of its own, and rarity makes it do more ---------- */
const IFX={Saber:{fast:.04},Spear:{atk:.03,def:.012},Longsword:{atk:.05},'Twin Daggers':{crit:.04},'War Bow':{atk:.03,crit:.02},Staff:{skp:.06},Glaive:{atk:.04,hp:.03},'Iron Fan':{def:.02,cdr:.02},
 Leathers:{spd:.03},Chainmail:{def:.025},'Scale Coat':{def:.02,hp:.03},'Battle Robe':{cdr:.03,skp:.03},Plate:{def:.04,spd:-.015},'Shadow Wrap':{crit:.025,spd:.02},
 Ring:{crit:.02},Amulet:{hp:.05},Talisman:{skp:.04},Bracer:{atk:.03},Earring:{cdr:.03},'Jade Seal':{mor:2}};
function itemFx(it){const o={};if(!it||it.k!=='eq')return o;const base=Object.keys(IFX).find(n=>it.n.endsWith(n));if(!base)return o;const s=1+(it.r||0)*.35;for(const k in IFX[base])o[k]=IFX[base][k]*s;return o}
const modText=o=>Object.keys(o).filter(k=>MODN[k]).map(k=>`${MODN[k]} ${o[k]>0?'+':'−'}${k==='mor'?Math.abs(Math.round(o[k])):Math.abs(Math.round(o[k]*100))+'%'}`).join(', '),itemFxText=it=>modText(itemFx(it));
function heroMods(){const o=treeMods();if(S.p)for(const k in S.p.eq){const f=itemFx(S.p.eq[k]);for(const j in f)o[j]=(o[j]||0)+f[j]}return o}
/* ---------- the battle loadout ---------- */
function skLoad(){const p=S.p,ok=id=>p.sk.some(x=>x.id===id)&&skCat(id);if(!Array.isArray(p.load)){p.load=[];for(const x of p.sk)skToggle(x.id,1)}p.load=p.load.filter(ok);return p.load}
function skToggle(id,quiet){const p=S.p,c=skCat(id);if(!c)return;const L=p.load,i=L.indexOf(id);if(i>=0){L.splice(i,1);return}
 if(L.filter(x=>skCat(x)===c).length>=2||L.length>=4){if(!quiet)UI.toast(c==='dmg'?'Two striking skills at most. Set one aside first':'Two support skills at most. Set one aside first');return}L.push(id)}
const skBattle=()=>{const L=skLoad();return S.p.sk.filter(k=>L.includes(k.id))};
/* ---------- battle ---------- */
const btIv=u=>u.iv*(u.haste>BT.t?.66:1);
function btDots(dt){for(const u of BT.U){if(!u.dot||u.st>=2)continue;u.dotT-=dt;if(u.dotT<=0){u.dot=0;continue}u.dotN=(u.dotN||0)+dt;if(u.dotN>=.5){u.dotN=0;btHit(null,u,u.dot*.5,{col:u.dotC,big:1,dot:1})}}}
btSkill=function(id){const me=BT.U.find(u=>u.me),x=S.p.sk.find(k=>k.id===id),k=x&&SK[id];if(!me||me.st>=2||!k||BT.skcd[id]>0||BT.phase!=='run'||!skLoad().includes(id))return;
 const K=(hasCls('arcanist')?1+.3*clsK():1)*(me.skp||1),pw=k.p*(1+x.lv*.15)*K,E=BT.U.filter(e=>e.team===1&&e.st<2),near=(u,R)=>BT.U.filter(a=>a.team===0&&a.st<2&&Math.hypot(a.x-u.x,a.y-u.y)<R),ring=(u,R,c)=>BT.fx.push({k:'r',x:u.x,y:u.y,t:.6,c,R});
 let t=me.tgt&&me.tgt.st<2?me.tgt:E.sort((a,z)=>Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(z.x-me.x,z.y-me.y))[0];BT.skcd[id]=k.cd*4*(me.cdr||1);x.u++;if(x.lv<5&&x.u>=[4,10,20,35,55][x.lv]){x.lv++;btSay(`${k.n} is now level ${x.lv+1}`)}
 BT.fx.push({k:'t',x:me.x,y:me.y,t:1.3,s:k.n});sfx('ult');btJolt(.05,.18,18);
 const blast=(R,m,col,stun,each)=>{if(!t)return 0;let tot=0;for(const e of E){const d=Math.hypot(e.x-t.x,e.y-t.y);if(d<R){const dm=me.atk*m*(e===t?1:.6);tot+=dm;btHit(me,e,dm,{col,big:1});if(stun)e.stun=Math.max(e.stun||0,stun);if(each)each(e)}}BT.fx.push({k:'r',x:t.x,y:t.y,t:.5,c:col,R});if(Math.hypot(t.x-me.x,t.y-me.y)>30)BT.fx.push({k:'b',x:me.x,y:me.y,tx:t.x,ty:t.y,t:.25,c:col});return tot};
 const T=k.t;
 if(T==='atk')blast(34,pw/7,'#ffd27a');else if(T==='stun')blast(60,pw/12,'#9fd0ff',2.6);else if(T==='drain'){const d=blast(30,pw/8,'#ff5f8a');me.hp=Math.min(me.mhp,me.hp+d*.5)}
 else if(T==='sweep')blast(72,pw/9,'#ffd27a');
 else if(T==='mark'){if(t){t.mark=BT.t+10;blast(14,pw/9,'#ff8a5c')}}
 else if(T==='exec'){if(t){const low=t.hp<t.mhp*.45;btHit(me,t,me.atk*pw/7*(low?2.6:1),{col:'#ff5f6d',big:1});ring(t,22,'#ff5f6d');if(low)btSay('A killing stroke!')}}
 else if(T==='burn')blast(58,pw/14,'#ff8a3c',0,e=>{e.dot=me.atk*pw/26;e.dotT=6;e.dotC='#ff8a3c'});
 else if(T==='venom'){if(t){btHit(me,t,me.atk*pw/12,{col:'#9be36a',big:1});t.dot=me.atk*pw/11;t.dotT=8;t.dotC='#9be36a';ring(t,18,'#9be36a')}}
 else if(T==='volley'){const A=BT.U.filter(a=>a.team===0&&a.st===0&&!a.hero&&a.range>40);if(t)for(const a of A){const e=E.filter(e=>Math.hypot(e.x-t.x,e.y-t.y)<50).sort(()=>Math.random()-.5)[0]||t;btHit(a,e,a.atk*(1.1+pw/40),{col:'#f3e7c4'});a.swing=.3;BT.fx.push({k:'b',x:a.x,y:a.y,tx:e.x,ty:e.y,t:.3,c:'#f3e7c4'})}
  if(t)ring(t,50,'#f3e7c4');btSay(A.length?`${A.length} loose at once`:'You have nobody to loose')}
 else if(T==='heal'){for(const a of near(me,90))a.hp=Math.min(a.mhp,a.hp+a.mhp*(a.hero?pw/100:.6));ring(me,90,'#7fd08a')}
 else if(T==='guard'){for(const a of near(me,70))a.sh=Math.max(a.sh||0,a===me?6:4);if(pw>0)blast(30,pw/14,'#cfe8ff');ring(me,70,'#cfe8ff')}
 else if(T==='ward'){for(const a of near(me,130))a.sh=Math.max(a.sh||0,8);ring(me,130,'#fff0b0')}
 else if(T==='rally'){let n=0;for(const a of BT.U)if(a.team===0&&a.st<2&&Math.hypot(a.x-me.x,a.y-me.y)<160){if(a.st===1){a.st=0;n++}a.hp=Math.min(a.mhp,a.hp+a.mhp*.15)}BT.shock&&(BT.shock[0]=0);BT.holdT=BT.t+8;ring(me,160,'#f2c94c');if(n)btSay(`${n} turn back to the fight`)}
 else if(T==='haste'){for(const a of near(me,120))a.haste=BT.t+10;ring(me,120,'#ffb84a')}
 else if(T==='glory'){for(const a of BT.U)if(a.team===0&&a.st<2){if(a.st===1)a.st=0;a.haste=BT.t+9;a.amp=BT.t+9}BT.holdT=BT.t+9;ring(me,200,'#f2c94c');btSay('The whole line surges forward')}
 else if(T==='smoke'){for(const e of E)if(Math.hypot(e.x-me.x,e.y-me.y)<70){e.stun=Math.max(e.stun||0,2.2);e.tgt=null}for(const a of near(me,70))a.sh=Math.max(a.sh||0,3);ring(me,70,'#b8bcc8')}
 btCtl()};
/* a rallied line does not break again for a few seconds */
{const m0=btMorale;btMorale=function(){m0();if(BT.holdT>BT.t)for(const u of BT.U)if(u.team===0&&u.st===1)u.st=0}}
/* the player's own figure carries the tree and the gear; the company carries what Command gives it */
{const h0=heroUnit;heroUnit=function(c,team){const u=h0(c,team);if(u.me){const M=heroMods();u.mhp=Math.round(u.mhp*(1+(M.hp||0)));u.atk*=1+(M.atk||0);u.def=Math.min(.7,u.def+(M.def||0));u.spd*=1+(M.spd||0);u.iv*=1-Math.min(.4,M.fast||0);
  u.crit=.04+(M.crit||0);u.skp=1+(M.skp||0);u.cdr=1-Math.min(.5,M.cdr||0)}return u};
 const o0=btOpen;btOpen=function(spec){const mine=S&&S.p&&me()&&!spec.watch,M=mine?heroMods():null;if(M&&M.mor&&spec.A)spec.A=Object.assign({},spec.A,{morale:(spec.A.morale||0)+M.mor});o0(spec);
  if(M&&BT.U.some(u=>u.me)){for(const u of[...BT.U,...(BT.rsv?.[0]||[])])if(u.team===0&&!u.hero){u.atk*=1+(M.tatk||0);u.mhp=Math.round(u.mhp*(1+(M.thp||0)));u.hp=u.mhp}}
  if(spec.ambush){for(const u of BT.U)if(u.team===1)u.hp=Math.round(u.mhp*.75);btSay('They never saw you coming')}}}
/* ---------- skills outside battle: each opens a choice somewhere, and then needs a few days before it can again ---------- */
const skKnown=(...ids)=>ids.find(id=>S.p.sk.some(x=>x.id===id)),skDay=()=>S.camp?S.camp.d:0,
 skReady=k=>((S.p.skd||(S.p.skd={}))[k]||0)<=skDay(),skWait=k=>Math.max(0,(S.p.skd?.[k]||0)-skDay()),skSpend=(k,d)=>{(S.p.skd||(S.p.skd={}))[k]=skDay()+d},
 skBtn=(k,id,title,sub,x)=>b(`${title}<small><span style="color:var(--sys)">${esc(SK[id].n)}</span> · ${skReady(k)?sub:`ready again in ${skWait(k)} day${skWait(k)===1?'':'s'}`}</small>`,'skuse',k+(x?':'+x:''),'choice',skReady(k)?'':'disabled');
function skEnc(){const cp=S.camp,e=cp.enc,q=e&&cp.parties[e.id];if(!q||e.k==='defend'||q.k==='cal')return'';const hos=hostile(q),r=myStr()/Math.max(1,pStr(q));let h='',id;
 if(hos){if(id=skKnown('mark'))h+=skBtn('ambush',id,'Strike from ambush','They start the fight already bloodied');
  if(q.k==='bandit'&&(id=skKnown('storm','sun','burn','ember')))h+=skBtn('awe',id,'Show them what you are',r>.5?'Rabble like this will scatter':'They are many. It may only amuse them');
  if(q.k==='bandit'&&(id=skKnown('rally','tongue')))h+=skBtn('sway',id,'Offer them a place with you',r>1?'Hungry men listen to a full company':'They will not follow someone weaker');
  if(e.caught&&(id=skKnown('mist','smoke','step')))h+=skBtn('vanish',id,'Vanish','Leave without losing a soul')}
 return h}
function skCamp(){const p=S.p;let h='',id;
 if(id=skKnown('mend','aegis'))h+=skBtn('tend',id,'Tend the wounded',`${p.tr.reduce((s,x)=>s+(x.w||0),0)} soldiers hurt. They stand again by morning`);
 if(id=skKnown('rally','drum','glory'))h+=skBtn('speech',id,'Speak to the company','Morale rises');
 if(id=skKnown('mark'))h+=skBtn('hunt',id,'Hunt for the pot','Fresh meat. Several days of food');
 if(id=skKnown('grave'))h+=skBtn('dead',id,'Call the fallen','The dead of your battles answer, and follow');
 return h?`<h3>Your skills</h3>${h}`:''}
function skSite(s,hos){let h='',id;if(s.kind==='tower')return'';
 if(!hos&&(id=skKnown('mend','aegis')))h+=skBtn('heal',id,'Heal the sick','They will remember you here',s.id);
 if(s.kind==='town'&&(id=skKnown('smoke','mist','step')))h+=skBtn('purse',id,'Work the crowd','Light fingers. Gold if it goes well',s.id);
 if(s.kind!=='village'&&!hos&&(id=skKnown('storm','sun','burn','whirl','memory','exec')))h+=skBtn('show',id,'Give a display in the square','Renown, and a few coins in the hat',s.id);
 return h?`<h3>Your skills</h3>${h}`:''}
A.skuse=function(x){const[k,arg]=String(x).split(':'),p=S.p,m=me(),cp=S.camp,e=cp.enc,q=e&&cp.parties[e.id],T=p.tier,done=(t,kind)=>{note(t,kind||'up');UI.toast(t);prog();draw()};if(!skReady(k))return;
 if(k==='ambush'&&q){skSpend(k,5);S.ambushNext=1;return A.enc('fight')}
 if(k==='awe'&&q){skSpend(k,4);const r=myStr()/Math.max(1,pStr(q));if(r>.5){const g=Math.round(q.gold*.5)+ri(5,20);m.gold+=g;m.fame+=2;cp.enc=null;delParty(q);return done(`The sky answers you. ${cap(pName(q))} scatter and leave ${g} gold in the road.`)}return done('They laugh, and keep coming.','bad')}
 if(k==='sway'&&q){skSpend(k,6);const r=myStr()/Math.max(1,pStr(q)),room=partyCap()-troopN();if(r>1&&room>0){const n=Math.min(room,Math.max(1,Math.round(stN(q.tr)*.4)));cp.enc=null;delParty(q);recruit('b1',n,true);return done(`${n} of them take your coin and your road. The rest drift off.`)}return done(r>1?'You have no room for them.':'They spit. You are not strong enough to make promises.','bad')}
 if(k==='vanish'&&q){skSpend(k,3);cp.enc=null;q.cool=cp.t+2;q.chase=null;q.path=null;return done('When the dust settles you are simply not there.')}
 if(k==='tend'){skSpend(k,4);let n=0;for(const t of p.tr){n+=t.w||0;t.w=0}m.hp=Math.min(m.mhp,m.hp+Math.round(m.mhp*.3));return done(n?`${n} wounded are on their feet again.`:'You bind what small hurts there are.')}
 if(k==='speech'){skSpend(k,5);p.mor=Math.min(100,p.mor+12);return done('They cheer you hoarse. Morale rises.')}
 if(k==='hunt'){skSpend(k,3);const f=4+T*2;p.food+=f;return done(`You come back with a deer over the saddle. Food for ${f} more days.`)}
 if(k==='dead'){skSpend(k,7);const n=2+Math.min(8,Math.floor((p.n?.kills||0)/20));p.shades=(p.shades||0)+n;return done(`${n} shades rise out of old ground and fall in behind you.`)}
 const s=arg&&site(arg),g=s&&S.regions[s.reg];if(!s)return;
 if(k==='heal'){skSpend(k,6);m.fame+=2;p.stand=(p.stand||0)+1;g.w=clamp((g.w||50)+1,5,100);const gold=6*T;m.gold+=gold;return done(`You sit with the sick of ${s.n} until dark. They press ${gold} gold on you anyway.`)}
 if(k==='purse'){skSpend(k,4);if(rnd()<.72+m.stats.luck/600){const gold=ri(20,45)*T;m.gold+=gold;return done(`${gold} gold changes pockets and nobody is the wiser.`)}p.stand=Math.max(0,(p.stand||0)-2);return done('A hand closes on your wrist. You get away, but your face is known here now.','bad')}
 if(k==='show'){skSpend(k,5);const gold=ri(8,20)*T;m.gold+=gold;m.fame+=3;return done(`The square of ${s.n} goes silent, then wild. ${gold} gold in the hat, and they will talk about it.`)}};
{const f0=fightParty;fightParty=function(q){const amb=S.ambushNext;S.ambushNext=0;if(!amb)return f0(q);const o=btOpen;btOpen=function(spec){btOpen=o;spec.ambush=1;return o(spec)};try{return f0(q)}finally{btOpen=o}};
 const e0=encV;encV=function(){const h=e0(),x=h&&S.p&&me()?skEnc():'';if(!x)return h;const i=h.lastIndexOf('</div>');return i<0?h+x:h.slice(0,i)+x+h.slice(i)};
 const c0=SH.camp;SH.camp=function(sh){const r=c0(sh);if(r)r[1]+=skCamp();return r};
 const s0=SH.site;SH.site=function(sh){const r=s0(sh);if(r&&!sh.t){const s=site(sh.id),f=siteFac(s);r[1]+=skSite(s,f&&facHostile(f.id))}return r}}
/* ---------- the tree sheet ---------- */
function treeTake(b,i){const st=TREE[b]?.s[i],m=me();if(!st||treeHas(b,i)||(i>0&&!treeHas(b,i-1))||treePts()<tCost(b,i))return;treeSt().got.push(treeId(b,i));
 if(st[0]==='sk'){const had=S.p.sk.some(x=>x.id===st[1]);learn(st[1]);if(!had){skLoad();skToggle(st[1],1)}UI.toast(had?`${SK[st[1]].n} grows stronger`:`Learned ${SK[st[1]].n}`)}
 else{for(const k in st[3])if(k in STATS)m.stats[k]+=st[3][k];UI.toast(st[1])}sfx('up');buzz(20);prog()}
A.tree=function(x){const[b,i]=x.split(':');treeTake(b,+i);keepSheet()};A.skload=function(id){skLoad();skToggle(id);keepSheet()};A.treetab=function(b){UI.sheets.at(-1).b=b;draw()};
SH.tree=function(sh){const p=S.p,pts=treePts(),cur=TREE[sh.b]?sh.b:'blade',B=TREE[cur],L=skLoad();treeSt().seen=treeEarned();
 const node=(st,i)=>{const has=treeHas(cur,i),open=!has&&(i===0||treeHas(cur,i-1)),sk=st[0]==='sk'?SK[st[1]]:null,name=sk?sk.n:st[1],desc=sk?`${skCat(st[1])==='sup'?'Support':'Strike'} skill. ${sk.d}`:st[2];
  return`<button class="choice tn ${has?'has':open?'':'far'}" data-a="tree" data-x="${cur}:${i}" ${open&&pts>=tCost(cur,i)?'':'disabled'}><span class="tc" style="${has?`background:${B.c};color:#1a120a`:''}">${has?'✓':tCost(cur,i)}</span><span><strong>${esc(name)}</strong><small>${esc(desc)}</small></span></button>`};
 const act=p.sk.filter(k=>skCat(k.id));
 return['Skills',`<p><strong style="color:var(--gold)">${pts}</strong> point${pts===1?'':'s'} to spend. Points come with each new rank, every second victory and every fifth floor of the Tower.</p>
 <div class="seg">${Object.keys(TREE).map(k=>b(`${TREE[k].n}<small>${TREE[k].s.filter((_,i)=>treeHas(k,i)).length}/9</small>`,'treetab',k,k===cur?'on':'')).join('')}</div>
 <p class="dim">${B.d} Each step needs the one before it.${TPATH[p.cls]===cur?' Your path makes this branch cheaper.':''}</p>${B.s.map(node).join('')}
 <h3>Taken into battle <small>${L.length}/4 · two strikes and two supports at most</small></h3>
 ${act.length?act.map(k=>{const o=SK[k.id],on=L.includes(k.id);return b(`${esc(o.n)} <small>${skCat(k.id)==='sup'?'Support':'Strike'}, level ${k.lv+1}. ${esc(o.d)}</small>`,'skload',k.id,'choice '+(on?'on':''),`aria-pressed="${on}"`)}).join(''):'<p class="dim">You know no battle skills yet. The first steps of any branch teach one.</p>'}
 <p class="dim">Outside battle you can use every skill you know. Look for them on the road, in camp and in towns.</p>`]};
/* tell the player when a point arrives */
{const d0=draw;draw=function(){d0();try{if(S&&S.p&&me()&&!BT.on){const t=treeSt(),e=treeEarned();if(e>t.seen){if(t.seen)UI.toast(`Skill point gained. ${treePts()} to spend`);t.seen=e}}}catch(e){console.warn(e)}}}
