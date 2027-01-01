'use strict';
/* ---------- the player's life ---------- */
const TM=[1,2.2,4.5,8,15],DM=[1,3,9,25,70],UU=[4,9,20,38,70],QN=[18,60,190,520,1500],GM=[1,1.5,2.5,4,6],FM=[1,1.5,2,3,4],GATEPW=[80,140,250,430,750,1500,3400,7500,15000];
function note(t,k){const p=S.p;if(!p)return;p.life.push({y:year(),s:S.tick%4,t,k});if(p.life.length>400)p.life.splice(0,100)}
function res(title,text,n){S.p.result={title,text,n:n||''}}
const maxActs=()=>3+(S.p.boons.act||0),maxCharge=()=>{const m=me();return m.sss.lv+(S.p.boons.chg||0)+(META.perks.chg||0)+(m.sss.form==='mercy'?1:0)},
dmul=()=>[1.4,1,.8][S.diff],tg=()=>UU[S.p.tier-1],busy=()=>{const p=S.p;return!!(p&&(p.scene||p.battle||p.result||p.boon||p.evolve||p.run||p.cpick))},/* cycle 154: a season that turned while a result card was up (every errand for a lord ends on one) skipped every written scene that was due. A result card is read first and the scene follows it, as the older scenes always did */busyS=()=>{const p=S.p;return!!(p&&(p.scene||p.battle||p.boon||p.evolve||p.run||p.cpick))};
function gain(k,base,train){const m=me(),d=Math.max(1,Math.round(base*dmul()*(train?(1+.5*(S.p.boons.train||0))*trainMul(k):1)));m.stats[k]+=d;return d}
/* D-54: a new life starts over. What the world remembered of the last body (meetings, a face known at a town's gate and its regular's price, the old rival's star, a siege, wages owed) does not pass to the next. */
function lifeOver(){for(const x of Object.values(S.chars||{})){delete x.pm;delete x.asked;delete x.gm;if(x.know)x.know=0;x.fav=false;if(x.titles){const i=x.titles.indexOf('Rival');if(i>=0)x.titles.splice(i,1)}}
 const cp=S.camp;if(cp){for(const st of Object.values(cp.st||{})){delete st.twnVis;delete st.twnDay;delete st.twnLast}cp.owe=0;delete cp.mysg;cp.enc=null}}
function become(c,kind,name){/* DT21-R01/R02: always. After 'Stay as the Watcher' neither S.p nor S.over is left, and the old meetings and the old rival's star came through */lifeOver();S.me=c.id;S.over=null;c.mhp=c.mhp||100;c.hp=c.mhp;c.fav=false;if(!c.sss)c.sss={kind:SSS[kind]?kind:'debt',name:String(name||(SSS[kind]||SSS.debt).name).slice(0,40),lv:1,uses:0,form:''};
 S.p={tier:1,acts:3,charge:0,sk:[],inv:[],eq:{w:null,a:null,t:null},party:[],boons:{},boonq:0,n:{wins:0,kills:0,spared:0,gates:0,quests:0},tower:0,home:0,stand:0,seen:{},queue:[],flags:{},gods:0,slain:0,shades:0,
  scene:null,battle:null,result:null,boon:null,evolve:false,run:null,life:[],quests:[],gates:[],shop:[],feats:[],cp:null,rk:0};
 if(c.sid&&SK[c.sid])learn(c.sid);S.p.rk=rankI(power(c));S.p.charge=maxCharge();genQuests();genGates();genShop()}
function addItem(it){const p=S.p;if(it.k==='use'){const h=p.inv.find(x=>x.k==='use'&&x.id===it.id&&x.sid===it.sid);if(h){h.q+=it.q||1;return it}}/* a first sword is no use in the pack: a wearable thing goes straight on when nothing is in its place */if(it.k==='eq'&&it.slot&&p.eq&&!p.eq[it.slot]){p.eq[it.slot]=it;if(typeof PART!=='undefined'&&PART.cache)PART.cache.clear();return it}if(p.inv.length<60)p.inv.push(it);return it}
function takeUse(id){const p=S.p,i=p.inv.findIndex(x=>x.k==='use'&&x.id===id);if(i<0)return false;if(--p.inv[i].q<=0)p.inv.splice(i,1);return true}
const hasUse=id=>S.p.inv.some(x=>x.k==='use'&&x.id===id);
function learn(id){const p=S.p,m=me(),k=SK[id];if(!k)return'nothing';const h=p.sk.find(x=>x.id===id);if(h){h.lv=Math.min(5,h.lv+1);return k.n+' (now level '+(h.lv+1)+')'}
 p.sk.push({id,lv:0,u:0});if(k.fx)for(const s in k.fx)m.stats[s]+=k.fx[s];if(k.hp){m.mhp+=k.hp;m.hp+=k.hp}return k.n}
function randSkill(){const r=rankI(power(me())),ranks=r<2?['D','C']:r<4?['C','B']:r<5?['B','A']:['A','S'],pool=ranks.flatMap(skPool),fresh=pool.filter(i=>!S.p.sk.some(x=>x.id===i));return pick(fresh.length?fresh:pool)}
function use(){const m=me(),p=S.p;p.charge--;m.sss.uses++;if(m.sss.form==='mercy')m.fame+=4;if(m.sss.lv<4&&m.sss.uses>=[0,4,12,26][m.sss.lv])p.evolve=true}
function evolveTo(f){const m=me(),p=S.p,s=m.sss;s.form=f;s.lv++;p.evolve=false;p.charge++;if(f==='dread'){m.karma-=15;for(const k of['str','agi','mag'])m.stats[k]=Math.round(m.stats[k]*1.08)+6}else{m.karma+=15;m.mhp+=20;m.hp+=20;for(const k of['wit','cha','luck'])m.stats[k]=Math.round(m.stats[k]*1.1)+6}
 sfx('big');res(`${s.name}, level ${s.lv}`,f==='mercy'?'It opens like a hand.':'It opens like a mouth.','More charges each season · Power +25');prog()}
/* progression */
function prog(){const m=me(),p=S.p;if(!m||!p)return;m.hp=clamp(m.hp,0,m.mhp);const r=rankI(power(m));
 while(p.rk<r){p.rk++;if(p.rk>=5)p.trib=(p.trib||0)+1;else p.boonq++;say(`${m.name} breaks through to rank ${RANKS[p.rk][0]}.`,p.rk>=5?3:2,[m.id],'power')}
 if(!p.cpick&&!p.cls&&p.rk>=2)p.cpick=1;else if(!p.cpick&&p.cls&&!p.adv&&p.rk>=5)p.cpick=2;
 const pw=power(m),lead=isLeader(m),big=p.slain>0||(F(m.fac)?.leader===m.id&&lands(F(m.fac))>=8);
 if([,pw>=250&&m.fame>=45,pw>=700&&m.fame>=170,pw>=2000&&m.fame>=420&&lead,pw>=5500&&big][p.tier]){p.tier++;m.hp=m.mhp;sfx('big');say(`${m.name} is no longer a ${TIER[p.tier-1].toLowerCase()}. The world now calls ${sub(m)[1]}: ${TIER[p.tier]}.`,3,[m.id],'power');UI.toast('New tier: '+TIER[p.tier])}
 for(const f of FEATS)if(!p.feats.includes(f.id)){let ok=false;try{ok=f.t(p,m)}catch{}if(ok){p.feats.push(f.id);m.titles.push(f.n);m.title=f.n;note(`You earn a title: ${f.n}.`,'up');if(!META.feats[f.id]){META.feats[f.id]=1;META.soul++;saveMeta();UI.toast(`Feat unlocked: ${f.n} (+1 soul)`)}else UI.toast('Title earned: '+f.n)}}
 if(!p.boon&&p.boonq>0&&!p.battle){p.boonq--;p.boon=shuffle(BOONS.filter(b=>(p.boons[b.id]||0)<b.max)).slice(0,3+(META.perks.boon?1:0)).map(b=>b.id);sfx('up')}}
const need=()=>{const p=S.p;return[,'Reach power 250 and fame 45','Reach power 700 and fame 170','Reach power 2,000 and fame 420 while leading a faction','Reach power 5,500, and slay a calamity or hold 8 lands',p.gods<3?'Defeat the three gods':'Heaven is empty. Do as you like.'][p.tier]};
function takeBoon(id){const p=S.p,m=me(),b=BOONS.find(x=>x.id===id);p.boon=null;p.boons[id]=(p.boons[id]||0)+1;let n=b.d;
 if(STATS[id])m.stats[id]=Math.round(m.stats[id]*(id==='wit'||id==='cha'?1.25:id==='luck'?1.3:1.2))+2;if(id==='hp'){m.mhp+=40;m.hp+=40}if(id==='act')p.acts++;if(id==='chg')p.charge++;
 if(id==='skill')n='Learned '+learn(randSkill());if(id==='gold')m.gold=Math.max(m.gold*2,m.gold+300);if(id==='gear'){const it=addItem(mkItem(clamp(p.tier+1,2,5)));n='Received '+it.n}
 res(b.n,'The breakthrough settles into your bones.',n);prog()}
/* scenes */
const evs=()=>EV.concat(...S.packs.map(p=>p.events));
function who(k){const m=me(),A=adults().filter(c=>c!==m),v=c=>rel(m,c).v,P=S.p.party.map(C).filter(c=>c?.alive);
 const L=k==='rival'&&C(S.p.rival)?.alive&&A.includes(C(S.p.rival))?[C(S.p.rival)]:k==='friend'?A.filter(c=>v(c)>25):k==='enemy'||k==='rival'?(A.filter(c=>v(c)<-20).length?A.filter(c=>v(c)<-20):A.filter(c=>c.goal==='power'&&v(c)<30&&!P.includes(c))):k==='strong'?A.filter(c=>power(c)>power(m)*.9&&!P.includes(c)):
  k==='single'?A.filter(c=>romOK(m,c)&&!partner(c)&&v(c)>-20):k==='lover'?A.filter(c=>['lover','spouse'].includes(rel(m,c).t)):k==='spouse'?A.filter(c=>rel(m,c).t==='spouse'):k==='party'?P:
  k==='child'?kidsOf(m).filter(c=>c.alive&&c.age>=10&&c.age<20):k==='ruler'?A.filter(c=>isLeader(c)&&c.fac!==m.fac&&romOK(m,c)&&!partner(c)):k==='dead'?all().filter(c=>!c.alive&&!c.cal):A;
 return pick(k==='strong'&&!L.length?A.sort((a,b)=>power(b)-power(a)).slice(0,3):L)}
function nextScene(){const m=me(),p=S.p;p.queue=p.queue.filter(q=>!q.who||C(q.who)?.alive||q.at>S.tick+40);
 const qi=p.queue.findIndex(q=>q.at<=S.tick&&(!q.who||C(q.who)?.alive));
 if(qi>=0){const q=p.queue.splice(qi,1)[0];if(evs().some(e=>e.id===q.id)){p.scene={id:q.id,who:q.who||(who('enemy')||who('any'))?.id};return}}
 if(rnd()<.3){const q=npcAsk();if(q){p.scene=q;return}}
 if(rnd()<.12)return;
 const L=evs().filter(e=>!e.only&&p.tier>=(e.tier?.[0]||1)&&p.tier<=(e.tier?.[1]||5)&&!(S.tick-(p.seen[e.id]??-99)<24)&&(!e.flag||p.flags[e.flag])&&!(e.adult&&m.age<18)&&!(e.id==='spark'&&partner(m))&&(!e.c||e.c(m,p)));
 L.sort((a,b)=>(p.seen[a.id]??-99)-(p.seen[b.id]??-99));const fresh=L.slice(0,Math.max(6,Math.ceil(L.length/2)));
 for(let n=0;n<8&&fresh.length;n++){const e=pick(fresh),w=e.who?who(e.who):null;if(e.who&&!w){fresh.splice(fresh.indexOf(e),1);continue}p.seen[e.id]=S.tick;p.scene={id:e.id,who:w?.id};return}}
function oddsRaw(stat,nd){const m=me();return clamp(Math.round(55+(m.stats[stat]+m.stats.luck*.2-nd)/nd*70),5,95)}
const odds=k=>oddsRaw(k.stat,k.dc*DM[S.p.tier-1]*[.85,1,1.1][S.diff]);
function fx(o,w,exact){const m=me(),p=S.p,n=[],T=p.tier-1;if(!o)return'';if(o.spawn){w=mk({age:o.spawn==='child'?9:ri(20,30),goal:'power'});w.loc=m.loc}
 for(const k in STATS)if(o[k]){const d=o[k]>0?Math.max(1,Math.round(o[k]*TM[T]*dmul()*.8)):o[k];m.stats[k]=Math.max(1,m.stats[k]+d);n.push(`${STATS[k]} ${d>0?'+':''}${d}`)}
 if(o.gold){const d=Math.round(o.gold*(exact?1:GM[T]));m.gold=Math.max(0,m.gold+d);n.push(`Gold ${d>0?'+':''}${d}`)}if(o.fame){const d=Math.round(o.fame*FM[T]);m.fame=Math.max(0,m.fame+d);n.push(`Fame ${d>0?'+':''}${d}`)}
 if(o.karma){m.karma=clamp(m.karma+o.karma,-200,200);n.push(`Karma ${o.karma>0?'+':''}${o.karma}`)}
 if(o.threat)S.threat=clamp(S.threat+o.threat,0,99);if(o.emo)emo(m,o.emo);if(o.flag)p.flags[o.flag]=1;if(o.charge){p.charge+=o.charge;n.push('SSS charges +'+o.charge)}
 if(o.tower){p.tower+=o.tower;n.push(`Tower floor ${p.tower}`)}
 if(o.item!==undefined&&o.item!==null){const it=addItem(typeof o.item==='string'&&USE[o.item]?mkUse(o.item):Object.assign(mkItem(clamp(T+(+o.item||0),0,5),o.slot),o.iname?{n:o.iname,b:o.ibase}:{}));n.push('Gained '+it.n)}
 if(o.skill)n.push('Learned '+learn(SK[o.skill]?o.skill:randSkill()));
 if(o.war){const f=F(m.fac),e=pick(liveFacs().filter(x=>x!==f));if(f&&e)war(f,e)}
 if(o.exile&&m.fac){const f=F(m.fac);if(f.leader===m.id&&w){f.leader=w.id;w.fac=f.id}m.fac=null;p.stand=0;n.push('You are cast out')}
 if(w){if(o.bond){bond(m,w,o.bond);n.push(`Bond with ${w.name} ${o.bond>0?'+':''}${o.bond}`)}if(o.owe){w.owe=(w.owe||0)+o.owe;n.push(`${w.name} owes you ${w.owe}`)}
  if(o.love&&romOK(m,w)&&!partner(m))bond(m,w,0,'lover');if(o.marry&&romOK(m,w)){bond(m,w,0,'spouse');say(`${m.name} marries ${w.name}.`,2,[m.id,w.id],'love')}
  if(o.pact&&F(w.fac)&&F(m.fac)){F(w.fac).host[m.fac]=F(m.fac).host[w.fac]=0;n.push('Alliance with the '+F(w.fac).name)}
  if(o.join&&m.fac&&!isLeader(w))w.fac=m.fac;if(o.buff)for(const k of['str','agi','mag'])w.stats[k]+=Math.round(o.buff*TM[T]*.6);
  if(o.party&&w.alive&&w.age>=16&&!p.party.includes(w.id)&&p.party.length<3+wayK('pcap')){p.party.push(w.id);n.push(w.name+' joins your party')}if(o.unparty)p.party=p.party.filter(i=>i!==w.id);
  if(o.learn&&w.sid){n.push('Learned '+learn(w.sid))}if(o.kill){kill(w,'executed on the order of '+m.name,m,true);p.n.kills++}}
 if(o.follow)p.queue.push({id:o.follow.id,at:S.tick+(+o.follow.in||8),who:w?.id});
 if(o.hp){m.hp=clamp(m.hp+Math.round(o.hp*m.mhp/100),0,m.mhp);n.push(`Health ${o.hp>0?'+':''}${o.hp}%`);if(m.hp<=0){if(S.diff===0)m.hp=5;else{die('wounds that would not close');return''}}}
 if(o.fight&&w&&w.alive&&S.me)startB(w,{scale:1});else if(o.fightM&&S.me)startB(null,{name:o.fightM.n,pw:power(m)*(o.fightM.x||1),kind:'beast',art:o.fightM.art||'beast'});
 prog();return n.join(' · ')}
/* cycle 148: a choice that spends gold the hero does not have. "Give generously" with an empty purse reported "Gold -80", took nothing, and paid the karma and the bond in full.
   Such a choice is closed, with what it needs, unless every choice on the card is beyond the purse (then the card stays answerable). */
/* DT21-R11: a choice that names its own figure ("150 gold") moves exactly that much; it was scaled by rank, so a lord paid 225 for a price written as 150 */
function goldExact(c,o){const g=o&&o.fx&&o.fx.gold;return!!g&&new RegExp('(^|[^0-9])'+Math.abs(g)+'([^0-9]|$)').test((c&&c.t||'')+' '+(o.text||''))}
function choiceCost(c){const g=c&&c.ok&&c.ok.fx&&c.ok.fx.gold;return g<0?-Math.round(g*(goldExact(c,c.ok)?1:GM[S.p.tier-1])):0}
function choiceShut(e,i){const m=me(),k=x=>choiceCost(x)>m.gold;return k(e.choices[i])&&e.choices.some(x=>!k(x))}
function choose(i,sure){const p=S.p,q=p.scene,e=sceneEv(q);if(!e){p.scene=null;return}if(e.choices[i]&&choiceShut(e,i))return;const c=e.choices[i],w=C(q.who);p.scene=null;const win=!c.check||sure||rnd()*100<odds(c.check),o=win?c.ok:c.bad,x={place:place(),me:me().name},text=fillRaw(o.text,w,x);
 if(sure)use();let n=fx(o.fx||{},w,goldExact(c,o));if(!S.p)return;if(o.run){const r=o.run(w,q);if(r)n=n?n+' · '+r:r}if(!S.p)return;note(fillRaw(e.title,w,x)+'. '+text,win?'':'bad');sfx(win?'sys':'bad');
 if(S.p.battle){S.p.battle.msg=text}else if(!S.p.result)res(c.check?(win?'Success':'It goes wrong'):fillRaw(e.title,w,x),text,n);else S.p.result.text=text+' '+S.p.result.text}
/* battle */
function startB(w,o={}){const m=me(),nm=o.name||w.name;S.p.battle={id:w?.id||null,name:nm,pw:Math.max(20,Math.round((o.pw||Math.max(power(w),o.scale?power(m)*.6:0))*[.85,1,1.15][S.diff])),hp:100,ult:true,kind:o.kind||(w?.cal?'calamity':'person'),art:o.art||null,boss:!!o.boss,spar:!!o.spar,usurp:o.usurp||null,
 intent:ri(0,2),cd:{},sec:!!S.p.boons.sec,msg:o.msg||`${nm} takes the measure of you.`,last:null,mom:0,turn:0,dot:0,rage:false,hide:false,trib:!!o.trib}}
const INT=[['draws back for a crushing blow','heavy'],['raises a careful guard','guard'],['gathers power, briefly open','charge'],['is gathering something terrible','ult']];
/* hit(a), the old text fight, lived here; depth.js defines the one in use */
function lose(){const p=S.p,b=p.battle,m=me(),w=C(b.id);p.battle=null;sfx('bad');if(b.trib){m.hp=Math.max(5,Math.round(m.mhp*.05));p.tribSkip=S.tick+2;return res('The sky relents','You are still alive. The clouds do not leave. They wait for you to try again.','Tribulation remains')}
 const v=pick(p.party.map(C).filter(c=>c?.alive));if(v&&!b.spar&&rnd()<.22){kill(v,`died covering ${m.name}'s retreat from ${b.name}`,null,true);note(`${v.name} dies so that you can get away.`,'bad')}
 if(b.spar){m.hp=Math.round(m.mhp*.2);return res('Beaten',`${w.name} helps you up and tells you, in detail, what you did wrong.`,'Health low')}
 if(p.run){const tw=p.run.kind==='tower';p.run=null;if(!tw&&rnd()<[0,.3,.65][S.diff])return die(`killed by ${b.name} inside a gate`);m.hp=5;return res(tw?'Thrown from the Tower':'Carried out',tw?'You wake at the foot of the Tower. It will let you try again.':'You wake outside the gate with no memory of the last hour. Everything you found is still inside.',tw?`Health low · Your best is still floor ${p.tower}`:'Health low · Loot lost')}
 if(b.kind==='god'||b.kind==='calamity'||!w)return S.diff===0?(m.hp=5,res('Broken',`${b.name} loses interest and leaves you in the crater.`)):die(`killed by ${b.name}`);
 if(S.diff===0||(S.diff<2&&!w.traits.includes('Cruel')&&rnd()<.6&&rel(m,w).v>-85)){m.hp=15;bond(m,w,-5);res('Beaten',`${w.name} stands over you, breathing hard, and walks away. Being spared stings more than the wounds.`,'Health low')}else die(`killed by ${b.name}`)}
function endB(a){const p=S.p,b=p.battle,m=me(),w=C(b.id),T=p.tier-1;p.battle=null;p.n.wins++;let t='',n=[];const k=pick(['str','agi','mag']),g=gain(k,p.run?(p.run.kind==='tower'?Math.max(1,tg()*.2):0):tg());if(g&&!(p.run&&p.run.kind==='gate'))n.push(`${STATS[k]} +${g}`);else if(p.run)me().stats[k]-=g;
 if(b.spar){bond(m,w,12);w.stats[pick(['str','agi'])]+=3;res('A good bout',`${w.name} yields, laughing. You both learned something.`,n.join(' · ')+' · Bond +12');return prog()}
 const fm=b.kind==='person'?8+p.tier*4:b.kind==='calamity'?150:b.kind==='god'?200:2+p.tier;m.fame+=fm;n.push('Fame +'+fm);
 if(a==='devour'){use();const gd=Math.max(3,Math.round(tg()*.6*(m.sss.form==='dread'?1.5:1)*clamp(b.pw/power(m),.5,2)));const ds=pick(['str','agi','mag']);m.stats[ds]+=gd;n.push(`${STATS[ds]} +${gd}, devoured`);m.karma-=4;if(w&&b.kind==='person'){for(const s of['str','agi','mag'])w.stats[s]=Math.max(1,Math.round(w.stats[s]*.85));bond(m,w,-40);emo(w,{fear:60})}t=`You take what made ${b.name} strong. It settles behind your ribs as if it had always lived there.`}
 if(a==='raise'){use();const ad=Math.round(b.pw*(m.sss.form==='dread'?.5:.35));p.shades+=ad;n.push(`Legion +${ad}`);t=`${b.name} stands back up, grey and silent, and falls in behind you.`;if(w&&b.kind==='person'){kill(w,'killed and raised by '+m.name,m,true);p.n.kills++;m.karma-=8}}
 if(a==='kill'&&w){m.karma-=10;p.n.kills++;m.gold+=w.gold;n.push(`Gold +${w.gold}`);kill(w,'killed by '+m.name,m,true);t=`${b.name} does not get up. You make yourself look.`}
 if(a==='spare'&&w){m.karma+=8;p.n.spared++;const good=rnd()<(w.traits.includes('Vengeful')||w.traits.includes('Cruel')?.25:.7);p.queue.push({id:good?'spared_friend':'spared_foe',at:S.tick+ri(6,24),who:w.id});bond(m,w,good?15:-15);t=`You offer a hand. ${b.name} looks at it for a long time.`}
 if(b.usurp&&F(b.usurp)&&w){const f=F(b.usurp);f.leader=m.id;m.fac=f.id;say(`${m.name} takes the ${f.name} from ${w.name} by right of challenge.`,3,[m.id,w.id],'power');n.push('You lead the '+f.name)}
 if(b.kind==='calamity'){if(w?.alive)kill(w,'slain by '+m.name,m,true);p.slain++;const it=addItem(mkItem(4));n.push('Gained '+it.n);t=t||`${b.name} falls, and the whole island hears it.`}
 if(b.kind==='god'){p.gods++;const gg=tg()*4;for(const s in STATS)m.stats[s]+=gg;const it=addItem(mkItem(5));n.push('All stats +'+gg,'Gained '+it.n);say(`${m.name} has killed a god: ${b.name}.`,3,[m.id],'god');sfx('god');
  t=`${b.name} comes apart into light and small, astonished sounds.`+(p.gods===3?' The highest seat is empty now. From here you can see every page of the world. Whenever you choose to leave your body, you will be the one who watches.':'')}
 if(b.kind==='beast'){const gd=Math.round((10+rnd()*20)*GM[T]);if(p.run&&p.run.kind==='gate'){p.run.gold+=gd;if(rnd()<.25||b.boss)p.run.loot.push(runLoot())}else{m.gold+=gd;n.push('Gold +'+gd)}}
 if(p.run&&p.run.kind==='tower'){p.tower++;const gd=p.tower*12;m.gold+=gd;n.push(`Floor ${p.tower} cleared, the Tower pays ${gd} gold`);if(p.tower%5===0){const it=addItem(mkItem(clamp(Math.floor(p.tower/12),0,5)));n.push('Gained '+it.n)}if(p.tower%10===0){p.boonq++;n.push('The Tower grants a boon')}}
 if(b.trib){p.trib=Math.max(0,(p.trib||1)-1);p.boonq++;n.push('Tribulation passed')}
 if(b.boss&&p.run)p.run.done=true;
 res('Victory',t||`${b.name} is finished. You clean your weapon and keep walking.`,n.join(' · '));prog()}
function cont(){const p=S.p;p.result=null;if(p.run&&!p.battle){if(p.run.done)finishRun(true);else nextRoom()}prog()}
/* gates and the tower */
function genGates(){const r=rankI(power(me()));S.p.gates=[-1,0,1].map(d=>{const k=clamp(r+d,0,8);return{rank:k,reg:ri(0,S.regions.length-1),rooms:3+Math.min(3,Math.floor(k/2)),red:rnd()<.12}})}
function runLoot(){const p=S.p,r=p.run,q=clamp(Math.floor(r.rank*.62)+(p.boons.loot?1:0)+(r.red?1:0)+(rnd()<.2?1:0),0,5);return rnd()<.25?mkUse(pick(['potion','potion','elixir','gift'])):rnd()<.08?mkUse('tome',randSkill()):mkItem(q)}
function enterGate(i){const p=S.p,g=p.gates[i];if(!g||p.acts<1)return;p.acts--;p.gates.splice(i,1);me().loc=g.reg;
 p.run={kind:'gate',rank:g.rank,red:g.red,room:0,rooms:g.rooms,loot:[],gold:0,name:`${g.red?'Red ':''}${RANKS[g.rank][0]}-rank gate at ${S.regions[g.reg].n}`,base:GATEPW[g.rank]*(g.red?1.3:1),cur:null,done:false};nextRoom()}
function enterTower(){const p=S.p;if(p.acts<1)return;p.acts--;p.run={kind:'tower',name:'The Tower of Trials',loot:[],gold:0,cur:{t:'tower'},done:false}}
const towerPw=n=>Math.round(60*1.07**n+n*14);
function nextRoom(){const r=S.p.run;if(!r)return;if(r.kind==='tower'){r.cur={t:'tower'};return}r.room++;if(r.room>r.rooms){r.cur={t:'boss',mon:pick(MON)};return}r.cur={t:pick(['fight','fight','fight','trap','trap','treasure','treasure','shrine']),mon:pick(MON)}}
function roomAct(a){const p=S.p,r=p.run,m=me(),c=r.cur,nd=r.base*.25;
 if(a==='leave')return finishRun(false);
 if(c.t==='tower'){const f=p.tower+1,mon=pick(MON);return startB(null,{name:`Floor ${f}: ${f%10===0?'Warden of the Stair':mon[0]}`,pw:towerPw(f)*(f%10===0?1.25:1),kind:'beast',art:f%10===0?'god':mon[1],msg:`Floor ${f}. The door seals behind you.`})}
 const fight=(first)=>{startB(null,{name:c.t==='boss'?'Gate Lord: '+c.mon[0]:c.mon[0],pw:r.base*(c.t==='boss'?1.15:.72),kind:'beast',art:c.mon[1],boss:c.t==='boss',msg:first||`${c.mon[0]} unfolds from the dark.`})};
 if(a==='fight')return fight();
 if(a==='sneak'){if(rnd()*100<oddsRaw('agi',nd)){res('Unseen',`You go past ${c.mon[0]} one held breath at a time.`,'')}else{m.hp=Math.max(1,m.hp-Math.round(m.mhp*.1));fight(`${c.mon[0]} heard you. It gets the first blow in.`)}return}
 if(a==='wit'||a==='agi'){if(rnd()*100<oddsRaw(a,nd)){const gd=Math.round(30*GM[p.tier-1]);r.gold+=gd;res(a==='wit'?'Disarmed':'Clear',a==='wit'?'You find the pressure plate, and the coin purse of the last person who did not.':'You cross in three strides. Something clicks behind you, too late.',`Run gold +${gd}`)}
  else{const d=ri(14,26);m.hp=Math.max(1,m.hp-Math.round(m.mhp*d/100));res('The trap closes','Darts, fire, or teeth. It is hard to say in the dark.',`Health -${d}%`)}return}
 if(a==='open'){if(rnd()<.15)return fight('The chest has teeth. The chest was never a chest.');const it=runLoot();r.loot.push(it);const gd=Math.round(40*GM[p.tier-1]);r.gold+=gd;return res('Treasure',`Under dust and old coins: ${it.n}.`,`Run gold +${gd}`)}
 if(a==='pray'){m.hp=clamp(m.hp+Math.round(m.mhp*.4),0,m.mhp);return res('The shrine is warm','Whoever is worshipped here does not mind visitors.','Health +40%')}
 if(a==='rob'){const gd=Math.round(90*GM[p.tier-1]);r.gold+=gd;m.karma-=6;return res('Offerings','You empty the bowl. The statue watches you do it.',`Run gold +${gd} · Karma -6`)}}
function finishRun(clear){const p=S.p,r=p.run,m=me();p.run=null;if(!r)return;if(r.kind==='tower')return res('You descend',`The Tower remembers: floor ${p.tower}.`,'');
 const n=[];for(const it of r.loot){addItem(it);n.push(it.n+(p.eq[it.slot]===it?' (now worn)':''))}m.gold+=r.gold;if(clear){p.n.gates++;const f=Math.round((6+r.rank*4)*(r.red?1.5:1));m.fame+=f;S.threat=clamp(S.threat-2,0,100);const k=pick(['str','agi','mag']),g=gain(k,tg()+r.rank);n.unshift(`${STATS[k]} +${g}`,`Fame +${f}`);note(`You clear the ${r.name}.`,'up')}
 res(clear?'Gate cleared':'You withdraw',clear?'The tear in the air folds shut behind you.':'You leave while leaving is still a choice.',`Gold +${r.gold}${n.length?' · '+n.join(' · '):''}`);prog()}
/* quests, shop */
const QT=[['Escort a nervous merchant to {place}','agi'],['Find the missing heir of the {fac}','wit'],['Cull the things in the fields near {place}','str'],['Negotiate a debt for the {fac}','cha'],['Seal a leaking gate under {place}','mag'],['Win a bet for a desperate brewer','luck'],
 ['Guard a wedding at {place}','str'],['Recover a stolen ledger from {place}','agi'],['Break the curse on a village well','mag'],['Argue a case before the magistrate','wit'],['Charm a dragon-blooded tax collector','cha'],['Carry a sealed box and never open it','luck'],
 ['Hunt the thing that sings near {place}','str'],['Translate a tablet for the {fac}','wit'],['Ghostwrite a love letter for a tongue-tied knight','cha'],['Map the tunnels under {place}','agi']],
 QOK=['Done cleanly. They pay without counting.','It gets complicated, then it gets solved.','Harder than advertised. You bill accordingly.','You make it look easy. It was not.'],QBAD=['It goes sideways. You are paid in apologies.','You limp home. Someone else will take the notice down.','The client disappears, owing you.'];
function genQuests(){const p=S.p,m=me();let L=shuffle(QT);/* cycle 72: in the first tier the Simple posting is one the reader is good at, so a first job can be expected to work */if(p.tier===1&&m){const best=Object.keys(STATS).filter(k=>k!=='luck').sort((x,y)=>m.stats[y]-m.stats[x])[0],i=L.findIndex(q=>q[1]===best);if(i>0)L.unshift(L.splice(i,1)[0])}p.quests=L.slice(0,3).map(([t,stat],i)=>({t:fillRaw(t,null,{place:place(),fac:pick(liveFacs())?.name||'guild'}),stat,hard:i}))}
function doQuest(i){const p=S.p,m=me(),q=p.quests[i];if(!q||p.acts<1)return;p.acts--;p.quests.splice(i,1);const nd=QN[p.tier-1]*(1+q.hard*.3);
 if(rnd()*100<oddsRaw(q.stat,nd)){const gd=Math.round((30+p.tier*25)*(1+q.hard*.7)*GM[p.tier-1]*(typeof guildK==='function'?guildK('quest'):1)),fd=q.hard===0?6+p.tier*4:0,f=3+p.tier*2+q.hard*3,g=gain(q.stat,tg()*.6);m.gold+=gd;p.food=(p.food||0)+fd;m.fame+=f;p.n.quests++;sfx('coin');note(q.t+'. '+pick(QOK));res(q.t,pick(QOK),`Gold +${gd}${fd?' · Food +'+fd:''} · Fame +${f} · ${STATS[q.stat]} +${g}`)}
 else{const d=ri(8,20);m.hp=Math.max(1,m.hp-Math.round(m.mhp*d/100));sfx('bad');note(q.t+'. '+pick(QBAD),'bad');res('Failed: '+q.t,pick(QBAD),`Health -${d}%`)}prog()}
const questOdds=q=>oddsRaw(q.stat,QN[S.p.tier-1]*(1+q.hard*.3));
function genShop(){const p=S.p,t=p.tier;p.shop=[mkUse('potion'),mkUse('gift'),mkItem(clamp(t-1+ri(-1,1),0,5)),mkItem(clamp(t-1+ri(0,1),0,5)),mkUse('tome',pick(skPool(['D','C','B','A','S'][clamp(t-1+ri(-1,0),0,4)])))];if(rnd()<.5)p.shop.push(mkUse('elixir'));if(t>=3&&rnd()<.35)p.shop.push(mkUse('feather'))}
let price=it=>Math.round(it.v*(1-Math.min(.4,wayK('price')))*(typeof guildK==='function'?guildK('buy'):1)*(it.k==='eq'?1:GM[S.p.tier-1]**.5)*(S.p.sk.some(x=>x.id==='haggle')?.8:1)*(S.om&&S.om[year()]==='plenty'?.75:1));
function buy(i){const p=S.p,m=me(),it=p.shop[i];if(!it||m.gold<price(it))return UI.toast('Not enough gold');const g=price(it);m.gold-=g;p.shop.splice(i,1);addItem(it);sfx('coin');UI.toast(`${it.n||'It'} bought for ${g} gold. ${p.eq[it.slot]===it?'You are wearing it':'It is in your bag'}`);prog()}
/* what a thing fetches here. towns.js makes sellHere follow the town's trade: a town pays more for what it must bring in and less for what it makes (cycle 117, so that carrying goods between towns can pay) */
let sellHere=it=>1;/* never more than nine tenths of what the same town asks for it, or buying and selling on the spot would mint gold */const sellFor=it=>{const g=Math.max(1,Math.min(Math.round(it.v*.5*sellHere(it)*(1+wayK('sellk'))),Math.floor(price(it)*.9))),k=typeof guildK==='function'?guildK('sell'):1;/* DT16-04: the guild's bonus was added after the cap, so a thing sold for more than it cost in the same shop, again and again. No sale pays more than nine tenths of what the thing costs here, or of what was paid for it at a guild store */return Math.max(1,Math.min(g+(k>1?Math.round(g*(k-1)):0),Math.floor(price(it)*.9),it.paid?Math.floor(it.paid*.9):1e9))};
function sell(i){const p=S.p,it=p.inv[i];if(!it)return;{const g=sellFor(it);me().gold+=g;UI.toast(`${it.n||'It'} sold for ${g} gold`)};if(it.k==='use'&&it.q>1)it.q--;else p.inv.splice(i,1);sfx('coin')}
function equip(i){const p=S.p,it=p.inv[i];if(!it||it.k!=='eq')return;const old=p.eq[it.slot];p.eq[it.slot]=it;p.inv.splice(i,1);if(old)p.inv.push(old);sfx('tap');prog()}
function useItem(i){const p=S.p,m=me(),it=p.inv[i];if(!it||it.k!=='use')return;
 if(it.id==='potion'){m.hp=clamp(m.hp+Math.round(m.mhp*.45),0,m.mhp);takeUse('potion');UI.toast('Health restored')}
 else if(it.id==='elixir'){const k=pick(Object.keys(STATS)),g=gain(k,tg()*1.2);takeUse('elixir');UI.toast(`${STATS[k]} +${g}`)}
 else if(it.id==='tome'){const n=learn(it.sid);if(--it.q<=0)p.inv.splice(i,1);UI.toast('Learned '+n)}
 else UI.toast(it.id==='gift'?'Give it from someone\'s page':'It works by being carried');prog()}
/* season */
function sysReward(big){const m=me(),p=S.p,r=rnd();let t;if(r<.35&&!big){const g=Math.round(40*GM[p.tier-1]);m.gold+=g;t=`${g} gold`}else if(r<.6){const k=pick(Object.keys(STATS)),g=gain(k,big?tg()*2:tg()*.7);t=`${STATS[k]} +${g}`}
 else if(r<.85){const it=addItem(big?mkItem(clamp(p.tier+ri(0,1),1,5)):mkUse(pick(['potion','gift','elixir'])));t=it.n}else{t='a skill: '+learn(randSkill())}return t}
function season(){const p=S.p;worldTick();const m=me();if(!m||!m.alive){if(S.me&&!S.over)die('the turning of the world');return}
 m.hp=clamp(m.hp+Math.round(m.mhp*(.22+.06*p.home)),0,m.mhp);p.acts=maxActs();p.charge=maxCharge();genQuests();genGates();genShop();
 for(const id of[...p.party]){const c=C(id);if(!c?.alive)p.party=p.party.filter(x=>x!==id);else{bond(m,c,2);c.loc=m.loc;if(rnd()<.5)c.stats[pick(['str','agi','mag'])]+=ri(1,2+p.tier)}}
 if(m.sss.kind==='system')note(`[System] Seasonal reward: ${sysReward()}.`,'sys');
 const f=F(m.fac);if(f&&f.leader===m.id){/* land income is paid once, in depthSeason (D-36) */}else if(f){m.gold+=5+p.stand*4}
 const sp=partner(m);if(sp&&rel(m,sp).t==='spouse'&&sp.age<48&&m.age<60&&/* DT21-R06: the world's head count (62) stopped every child of the player's in a world that starts above a hundred; the player's own family has its own, far higher, limit */alive().length<260&&kidsOf(m).filter(k=>k.alive).length<5&&rnd()<.08){const k=child(m,sp);note(`Your child ${k.name} is born.`,'up')}
 const lim=72+m.stats.mag/8+(p.boons.life||0)*30+[0,0,0,0,10,30,80,9999,9999][rankI(power(m))];if(m.age>lim&&rnd()<.12)return die('old age, with the window open');
 if(S.tick%4===0&&m.sss.kind==='regress'){p.cp=null;p.cp=JSON.stringify({...S,log:S.log.slice(-50),annals:S.annals.slice(-80)})}
 if(S.tick%4===1&&(year()-S.start)%3===0&&!p.queue.some(q=>q.id==='tournament'))p.queue.push({id:'tournament',at:S.tick});
 nextScene();prog()}
/* actions from the Do menu */
/* D-40 (owner, 31 Dec 2026): one errand a week from a hall. p.serveT is the day the hall has work again */
function serveWait(){const p=S.p;return p&&S.camp?Math.max(0,Math.ceil((p.serveT||0)-S.camp.d)):0}
function serveOr(btn){if(S.camp&&S.camp.enc)return`<p class="dim">Nobody in the hall is thinking of errands. Something outside will not wait: close this page and see to it.</p>`;const n=serveWait();return n?`<p class="dim">The hall has nothing more for you for ${n} more day${n===1?'':'s'}. One errand a week.</p>`:btn}
function doAct(a,x){const p=S.p,m=me(),T=p.tier-1;if(busy())return;const cost=!['buyhome'].includes(a);if(cost&&p.acts<1)return UI.toast('No actions left this season');if(cost)p.acts--;let t,n='';
 if(STATS[a]){const d=gain(a,tg()+ri(0,2),1);t={str:'You lift, carry and hit things until the ache turns into something useful.',agi:'Rooftops, ropes and one very angry goose.',mag:'You hold a candle flame still with your mind until it asks to be let go.',wit:'Old books, older arguments.',cha:'You practise saying hard things kindly, and kind things clearly.',luck:'You play dice with a retired saint, who cheats.'}[a];n=`${STATS[a]} +${d}`}
 else if(a==='rest'){m.hp=m.mhp;emo(m,{joy:15,anger:-20,grief:-15,fear:-20});t='You sleep until noon and nobody dies of it.';n='Health full'}
 else if(a==='tavern'){const c=pick(adults().filter(c=>c!==m&&Math.abs(rel(m,c).v)<15));if(!c){t='Nobody new tonight.'}else{const d=ri(10,22);bond(m,c,d);c.loc=m.loc;t=`You share a table with ${c.name}, ${CLS[c.cls].n.toLowerCase()}. By closing time you know each other's worst story.`;n=`Met ${c.name} · Bond +${d}`}}
 else if(a==='feast'){const c=Math.round(120*GM[T]);if(m.gold<c){p.acts++;return UI.toast(`A feast costs ${c} gold`)}m.gold-=c;const f=Math.round(14*FM[T]);m.fame+=f;for(const o of shuffle(adults().filter(o=>o!==m)).slice(0,8))bond(m,o,ri(4,12));t='Roast boar, bad speeches, and a fight over the last pie. People will talk about it.';n=`Gold -${c} · Fame +${f} · Eight people think better of you`}
 else if(a==='temple'){const c=Math.round(60*GM[T]);if(m.gold<c){p.acts++;return UI.toast(`An offering costs ${c} gold`)}m.gold-=c;m.karma=clamp(m.karma+8,-200,200);p.n.offer=(p.n.offer||0)+1;m.hp=m.mhp;S.threat=clamp(S.threat-1,0,100);t='You leave the coins and stay for the quiet.';n=`Gold -${c} · Karma +8 · Health full`}
 else if(a==='gamble'){const bet=Math.min(m.gold,Math.round(100*GM[T]));if(bet<10){p.acts++;return UI.toast('You have nothing to bet')}const win=rnd()*100<clamp(38+m.stats.luck/(2*DM[T]),20,70);m.gold+=win?bet:-bet;sfx(win?'coin':'bad');t=win?'The dice love you tonight.':'The dice have never heard of you.';n=`Gold ${win?'+':'-'}${bet}`}
 else if(a==='pick'){const nd=QN[T];if(rnd()*100<oddsRaw('agi',nd)){const g=Math.round(70*GM[T]);m.gold+=g;m.karma-=4;t='A purse changes owners. Its former owner is still telling a story about his horse.';n=`Gold +${g} · Karma -4`}else{m.karma-=4;m.fame=Math.max(0,m.fame-4);const d=Math.round(m.mhp*.15);m.hp=Math.max(1,m.hp-d);t='A hand closes on your wrist. The watch is thorough.';n='Health -15% · Fame -4'}}
 else if(a==='contract'){const v=pick(adults().filter(c=>c!==m&&!p.party.includes(c.id)&&rel(m,c).v<30&&power(c)<power(m)*1.3));if(!v){p.acts++;return UI.toast('No contracts worth taking')}{const L=p.conV&&C(p.conV.id);if(L&&L.alive&&S.camp&&S.camp.d-p.conV.d<28){p.acts++;return UI.toast(`You were paid for ${L.name}, who still walks. Nobody pays you again until that is done or forgotten.`)}p.conV={id:v.id,d:S.camp?S.camp.d:0}}/* DT13-08: the fee could be taken again and again without the work */m.karma-=12;m.gold+=Math.round(150*GM[T]);startB(v,{msg:`The contract names ${v.name}. Half the fee is already in your pocket.`});bond(m,v,-60);return}
 else if(a==='serve'){const f=F(m.fac);if(!f){p.acts++;return}if(S.camp&&S.camp.enc){p.acts++;return UI.toast('Something outside will not wait. See to it first')}if(serveWait()){p.acts++;return UI.toast('The hall has nothing more for you yet')}p.serveT=Math.floor(S.camp.d)+7;const g=Math.round(50*GM[T]);m.gold+=g;m.fame+=4;p.stand++;f.gold+=30;{const er=typeof errandOf==='function'?errandOf(f):null,es=er&&typeof errandScene==='function'&&!p.scene?errandScene(f):null;const es2=es&&sceneEv(es)?es:null;if(es2){p.scene=es2;p.errQ=es2}if(er){bond(m,er[0],3);p.errTold=p.errTold||{};t=p.errTold[er[3]]&&er[2]&&!es2?er[2]:er[1];if(t===er[2]&&er[3]==='choir:oswin'&&p.flags.fordSix)t='Oswin Thornbury\'s list again. The name you know is still on the side that must not be asked. This week there is a second blanket on that bed, and Oswin does not look at you while you notice.';p.errTold[er[3]]=1;n=`Gold +${g} · Fame +4 · Standing ${p.stand} · ${er[0].name} +3`}else{t=`You carry out the ${f.name}'s business in ${place()}. They notice.`;n=`Gold +${g} · Fame +4 · Standing ${p.stand}`}}}
 else if(a==='usurp'){const f=F(m.fac),l=f&&C(f.leader);if(!l||l===m){p.acts++;return}startB(l,{usurp:f.id,msg:`You challenge ${l.name} for the ${f.name}, in front of everyone.`});return}
 else if(a==='found'){const L=nextLand();if(!L){p.acts++;return UI.toast(S.regions.some(r=>!r.o&&(r.hn||r.kp))?'No land is for sale. What nobody holds is held by the dead or by its own people: go to its hall':'There is no free land. Join a faction and take it over instead')}if(m.gold<landPrice(L)){p.acts++;return UI.toast(`Raising a banner over ${L.n} takes ${landPrice(L)} gold`)}const g=S.regions.indexOf(L);m.gold-=landPrice(L);const f=mkFac(m.name.split(' ').slice(-1)[0]+' Company','#86ece4','your banner');S.regions[g].o=f.id;f.leader=m.id;m.fac=f.id;
  for(const c of adults())if(c!==m&&(rel(m,c).v>45||p.party.includes(c.id))&&!isLeader(c))c.fac=f.id;say(`${m.name} raises a new banner over ${S.regions[g].n}: the ${f.name}.`,3,[m.id],'power');t='You plant the banner in a muddy field. By evening there are tents around it.';n=`You lead a faction · ${L.n} pays ${landYield(L)} gold a season`}
 else if(a==='claim'){const f=F(m.fac),L=nextLand(f.id),g=L?S.regions.indexOf(L):-1,c=L?landPrice(L):0;if(g<0||m.gold<c){p.acts++;return UI.toast(g<0?(S.regions.some(r=>!r.o&&(r.hn||r.kp))?'No land is for sale. What nobody holds is held by the dead or by its own people: go to its hall':'No free land left. Take it by war'):`Claiming ${L.n} costs ${c} gold`)}m.gold-=c;S.regions[g].o=f.id;t=`Your banner goes up over ${S.regions[g].n}.`;n=`Gold -${c} · ${L.n} pays ${landYield(L)} gold a season · Lands ${lands(f)}`}
 else if(a==='tax'){const f=F(m.fac),g=lands(f)*Math.round(40*GM[T]**.5);m.gold+=g;m.karma-=4;t='The collectors ride out. They come back heavier.';n=`Gold +${g} · Karma -4`}
 else if(a==='war'){const f=F(m.fac),e=F(x);if(!war(f,e)){p.acts++;return UI.toast('One of you is already at war')}t=`You declare war on the ${e.name}. The drums start before the ink dries.`}
 else if(a==='envoy'){const f=F(m.fac),e=F(x),c=Math.round(80*GM[T]**.5);if(m.gold<c){p.acts++;return UI.toast(`An envoy costs ${c} gold`)}m.gold-=c;f.host[x]=e.host[f.id]=clamp((f.host[x]||0)-35,0,100);if(f.war===x&&rnd()<(hasCls('sovereign')?1:.6)){f.war=e.war=null;say(`An envoy from ${m.name} ends the war with the ${e.name}.`,2,[m.id],'war');t='Your envoy comes back with a treaty and a headache.'}else t='Gifts are exchanged. Tempers cool.';n=`Gold -${c}`}
 else if(a==='strike'){const f=F(m.fac),e=F(f.war);if(!e){p.acts++;return}startB(null,{name:`Host of the ${e.name}`,pw:Math.max(80,fpow(e)*.22),kind:'beast',art:'golem',msg:'You lead the charge yourself.'});p.flags.strike=e.id;return}
 else if(a==='cal'){const c=alive().find(z=>z.cal);if(!c){p.acts++;return}startB(c);return}
 else if(a==='god'){const q=GODS[p.gods];if(!q){p.acts++;return}startB(null,{name:q[0],pw:q[1],kind:'god',art:'god',msg:'The stairs end. '+q[0]+' puts down what it was reading.'});return}
 else if(a==='box'){p.acts++;if(p.charge<1)return;use();sfx('sys');t='[Reward box opened.]';n='You receive '+sysReward(1)}
 else if(a==='kidtrain'){const k=C(x);if(!k){p.acts++;return}bond(m,k,10);for(const s of['str','agi','mag','wit'])k.stats[s]+=ri(2,4+p.tier*2)+Math.round(tg()*.3);t=`You spend the season with ${k.name}. ${cap(sub(k)[0])} is quicker than you were.`;n='Bond +10 · Their stats rise'}
 else{p.acts++;return}
 note(t+(n?' ('+n+')':''));res(actTitle(a,t,n),t,n);sfx('tap');prog()}
/* cycle 172: each day action carries its own title; it used to be 'Time well spent' for all of them, the dice included */
function actTitle(a,t,n){if(STATS[a])return({str:'At the yard',agi:'On the rooftops',mag:'By candlelight',wit:'Among the books',cha:'Practising words',luck:'A game of dice with a saint'})[a]||'Training';if(a==='serve'){const m=/· ([^·+]+?) \+3$/.exec(n||'')||/^([A-Z][a-z]+ [A-Z][a-z]+)[, ]/.exec(t||'');return m?'An errand for '+m[1]:'Five days of errands'}return({rest:'A day of rest',tavern:'A round bought',feast:'Your feast',temple:'At the temple',gamble:'The dice',pick:'A purse',contract:'A contract',tax:'The tax',envoy:'An envoy sent',kidtrain:'A lesson'})[a]||'Time well spent'}
function buyHome(){const p=S.p,m=me(),h=HOMES[p.home+1];if(!h||m.gold<h[1])return UI.toast(h?`You need ${h[1]} gold`:'There is nothing grander to buy');m.gold-=h[1];p.home++;m.fame+=p.home*6;sfx('coin');note(`You move into ${h[0].toLowerCase()}.`,'up');prog()}
/* dealing with people */
function soc(a,id){const p=S.p,m=me(),c=C(id);if(!c||busy()||p.acts<1)return;p.acts--;let t,n='';
 if(a==='duel'){const r=typeof dlReason==='function'?dlReason(c):{line:''};if(!r){p.acts++;return}note(`You call ${c.name} out${r.line?' '+r.line:''}.`,'bad');startB(c);if(r.k){p.battle.why=r.k;p.battle.x=r.x||null;p.battle.kin=r.kin||null}bond(m,c,-10);return}if(a==='spar'){startB(c,{spar:1,msg:`${c.name} bows. First to yield.`});return}
 if(a==='talk'){p.scene={gen:'talk',who:id,k:ri(0,99)};return}
 if(a==='talk0'){const d=ri(5,12)+Math.round(Math.min(20,m.stats.cha/(6*DM[p.tier-1])));bond(m,c,d);emo(c,{joy:10});t=pick(['You talk about nothing until it becomes something.',`${c.name} tells you a story you suspect is about someone else entirely.`,'You both complain about the weather with real passion.',`${c.name} asks what you would do if you were not you. You do not have an answer ready.`]);n='Bond +'+d}
 else if(a==='help'){const g=Math.round(30*GM[p.tier-1]);if(m.gold<g){p.acts++;return UI.toast(`It would take ${g} gold`)}m.gold-=g;c.owe=(c.owe||0)+1;bond(m,c,18);m.karma+=4;t=`You solve a problem ${c.name} was too proud to mention.`;n=`Bond +18 · Owes you ${c.owe} · Karma +4`}
 else if(a==='gift'){if(!takeUse('gift')){p.acts++;return UI.toast('Buy a gift box at the market first')}bond(m,c,25);emo(c,{joy:25});t=`${c.name} turns the box over twice before opening it, to make it last.`;n='Bond +25'}
 else if(a==='court'){if(!romOK(m,c)||partner(m)||partner(c)){p.acts++;return}const d=ri(8,20)+Math.round(Math.min(20,m.stats.cha/(5*DM[p.tier-1])));bond(m,c,d);if(rel(m,c).v>=55){bond(m,c,5,'lover');emo(m,{joy:30,love:30});emo(c,{joy:30,love:30});t=`${c.name} takes your hand first. You do not sleep much that night, or mind.`;say(`${m.name} and ${c.name} become lovers.`,2,[m.id,c.id],'love')}else t=`A long walk, a bad joke, a better silence. ${c.name} agrees to another.`;n='Bond +'+d}
 else if(a==='night'){if(!romOK(m,c)||!['lover','spouse'].includes(rel(m,c).t)){p.acts++;return}bond(m,c,10);emo(m,{joy:30,love:20,anger:-20});emo(c,{joy:30,love:20});m.hp=clamp(m.hp+Math.round(m.mhp*.2),0,m.mhp);t=pick([`You and ${c.name} bar the door and let the world manage without you until morning.`,`A slow evening, a shared bottle, and ${c.name}'s laugh in the dark.`,`${c.name} pulls you down by the collar. The candle burns out on its own.`]);n='Bond +10 · Health +20%'}
 else if(a==='propose'){if(rel(m,c).t!=='lover'||rel(m,c).v<75){p.acts++;return UI.toast('Not yet. Grow closer first')}bond(m,c,10,'spouse');emo(c,{joy:50});m.fame+=10;say(`${m.name} marries ${c.name}.`,2,[m.id,c.id],'love');sfx('up');t=`"Yes," ${c.name} says, before you finish asking.`;n='Married · Fame +10'}
 else if(a==='party'){if(p.party.length>=3+wayK('pcap')||rel(m,c).v<(typeof inviteBar==='function'?inviteBar(c):40)||isLeader(c)){p.acts++;return UI.toast(p.party.length>=3+wayK('pcap')?'Your party is full':isLeader(c)?'They have a faction to run':'They do not trust you enough yet')}p.party.push(c.id);bond(m,c,8);t=typeof inviteLine==='function'&&inviteLine(c)||`${c.name} shoulders a pack. "Where are we going?"`;n='Joined your party'}
 else if(a==='dismiss'){p.acts++;p.party=p.party.filter(i=>i!==id);t=`${c.name} nods and goes ${sub(c)[2]} own way, for now.`}
 else if(a==='teach'){if(rel(m,c).v<50||!c.sid||c.taught){p.acts++;return UI.toast(c.taught?'They have taught you what they know':'They do not trust you enough yet')}c.taught=1;n='Learned '+learn(c.sid);t=`${c.name} shows you the trick of it, slowly, three times.`}
 else if(a==='recruit'){const pr=clamp(20+rel(m,c).v+Math.min(40,m.stats.cha/(2*DM[p.tier-1]))+(c.owe||0)*15-(isLeader(c)?60:0),3,95);if(rnd()*100<pr){for(const f of facs())if(f.leader===c.id){c.fac=m.fac;succeed(f,c)}c.fac=m.fac;t=`${c.name} packs before you finish asking.`;n='Joined your faction'}else{t=`"Not yet," says ${c.name}. It is not quite a no.`;n=`The chance was ${Math.round(pr)}%`}}
 else{p.acts++;return}
 note(t);res(c.name,t,n);prog()}
function sssAct(a,id){const p=S.p,m=me(),c=C(id);if(!c||busy()||p.charge<1)return;let t,n;
 if(a==='debt'){if(!c.owe)return;c.owe--;use();const k=Object.keys(STATS).sort((x,y)=>c.stats[y]-c.stats[x])[0],d=Math.max(Math.round(tg()*1.5),Math.round(c.stats[k]*(m.sss.form==='dread'?.35:.2)));m.stats[k]+=d;if(m.sss.form==='dread'){bond(m,c,-15);emo(c,{fear:25})}t=`${c.name} feels something leave, politely, like a guest. You feel it arrive.`;n=`${STATS[k]} +${d}`}
 else if(a==='cut'){use();c.rel[m.id]={v:0,t:rel(c,m).t==='kin'?'kin':''};m.rel[c.id]={...c.rel[m.id]};const g=gain('mag',tg());t=`${c.name} looks at you and finds nothing there to hate, or love.`;n=`Bond reset · Magic +${g}`}
 else if(a==='tie'){use();bond(m,c,60);c.owe=(c.owe||0)+1;if(m.sss.form==='dread')emo(c,{fear:30});t=`${c.name} will remember a kindness you never did.`;n='Bond +60 · Owes you a favor'}
 else if(a==='mirror'){if(c.copied)return UI.toast('You have already copied this one');use();c.copied=1;if(c.sid)n='Learned '+learn(c.sid);else{const k=Object.keys(STATS).sort((x,y)=>c.stats[y]-c.stats[x])[0],d=Math.max(Math.round(tg()*1.5),Math.round(c.stats[k]*.15));m.stats[k]+=d;n=`${STATS[k]} +${d}`}t=`You watch ${c.name} once. That is all it has ever taken.`}
 else return;sfx('sys');note(t);res(m.sss.name,t,n);prog()}
/* death and what comes after */
function ribbon(m,p){return p.gods>=3?'The Godslayer':p.slain?'Calamity\'s End':m.karma>=100?'The Saint':m.karma<=-100?'The Tyrant':F(m.fac)?.leader===m.id&&lands(F(m.fac))>=8?'The Unifier':p.n.kills>=20?'The Butcher':kidsOf(m).length>=3?'The Dynast':m.gold>=5000?'The Merchant Prince':p.tower>=30?'The Climber':m.fame>=300?'The Legend':p.tier>=2?'The Rising Star':m.age<21?'The Brief Candle':'The Unremembered'}
function back(t){const p0=S.p,m0=clone(me()),old=JSON.parse(p0.cp);old.log=S.log.slice(-80).concat();S=old;oldThey();const x=me();for(const k in STATS)x.stats[k]=Math.max(x.stats[k],Math.round(m0.stats[k]*1.03)+2);x.sss=m0.sss;x.sss.uses++;x.fame=Math.max(x.fame,Math.round(m0.fame*.7));x.mhp=Math.max(x.mhp,m0.mhp);x.hp=x.mhp;
 const p=S.p;p.scene=p.battle=p.run=p.boon=null;p.sk=p0.sk;p.feats=p0.feats;p.boons=p0.boons;p.tower=Math.max(p.tower,p0.tower);p.rk=Math.max(p.rk,p0.rk);if(x.sss.lv<4&&x.sss.uses>=[0,4,12,26][x.sss.lv])p.evolve=true;p.cp=JSON.stringify({...S,p:{...p,cp:null}});
 say(`${x.name} has lived this year before.`,2,[x.id],'god');res('You return',t,'You keep your strength and your skills. Nobody else remembers.');sfx('god');prog()}
/* D-54: a Grace may carry a dying hero back, once in a life. Never certain, never for old age or the world's end, and the roll is not shown: only what happened.
   The chance is earned: a low floor, more for a good name with heaven (karma), for offerings left at a temple in this life, for the saint's calling, and for a priest or saint riding with you. */
function graceChance(){const m=me(),p=S.p;if(!m||!p)return 0;let c=.08;if(m.karma>=20)c+=.08;if(m.karma>=60)c+=.08;c+=Math.min(3,p.n.offer||0)*.03;if(p.cls==='saint')c+=.1;if(p.party.some(id=>{const x=C(id);return x&&x.alive&&['priest','saint'].includes(x.cls)}))c+=.06;if(m.karma<=-40)c-=.06;return clamp(c,.02,.45)}
function graceAsk(why){const p=S.p;return!p.flags.grace&&!S.god&&!/old age|turning of the world/.test(why)&&rnd()<graceChance()}
function graced(why){const m=me(),p=S.p,cp=S.camp;p.flags.grace=1;p.flags.graceWhy=why;m.hp=Math.max(1,Math.round(m.mhp*.15));for(const k of['scene','battle','boon','cpick'])p[k]=null;if(p.run){p.run=null}
 if(cp){cp.enc=null;if(cp.mysg&&typeof liftSiege==='function')liftSiege();if(typeof stLose==='function'&&p.tr&&p.tr.length){stLose(p.tr,.5);p.pris=[];p.mor=Math.max(5,p.mor-25)}
  const pp=cp.pp,S0=campSites().filter(s=>s.kind==='town'||s.kind==='castle').sort((a,b)=>Math.hypot(a.x-pp.x,a.y-pp.y)-Math.hypot(b.x-pp.x,b.y-pp.y))[0];if(S0){pp.in=S0.id;pp.x=S0.x;pp.y=S0.y;pp.dest=null;pp.path=null;p.flags.graceAt=S0.n}cp.d+=5;cp.t=(cp.t||0)}
 if(typeof UI!=='undefined')UI.sheets=[];say(`${m.name} should have died: ${why}. Something carried ${sub(m)[1]} back.`,3,[m.id],'god');note('You were dead. You are not now.','up');sfx('god');
 S.p.result={title:'Grace',pic:'grace',text:`It ends: ${why}. There is the cold, and then there is not. Something with no face that you can remember lifts you as if you weighed nothing, and carries you a long way without hurry, and sets you down. You wake ${p.flags.graceAt?'on a temple floor in '+p.flags.graceAt:'under a roof you do not know'}, five days later, with the wound closed and no memory of closing it. Nobody saw who brought you.`,n:`You live. Health ${m.hp} of ${m.mhp}${p.tr&&p.tr.length?' · Half your company is scattered':''} · A Grace does not come twice in one life`}}
function die(why){const m=me(),p=S.p;if(!m||!p)return;if(m.sss.kind==='regress'&&p.cp)return back('You die: '+why+'. Then you hear a familiar bell, and it is last year again.');
 if(m.safe){m.hp=Math.round(m.mhp*.3);return res('Refused','You should be dead. A hand you cannot see closes gently around you.','Protected from death')}
 if(graceAsk(why))return graced(why);
 const rib=ribbon(m,p),soul=p.tier*2+(p.gods>=3?5:0),L={name:m.name,pw:power(m),y:year(),age:m.age,skill:m.sss.name,karma:m.karma,fame:m.fame,rib,tier:p.tier,look:clone(m.look),sex:m.sex};
 S.legends.push(L);META.legends.push(L);if(META.legends.length>40)META.legends.shift();META.soul+=soul;saveMeta();
 S.inherit={gold:Math.round(m.gold*.7),eq:p.eq,home:p.home,sss:{kind:m.sss.kind,name:m.sss.name},stats:clone(m.stats),from:m.name};
 const led=F(m.fac)?.leader===m.id?m.fac:null;m.safe=false;kill(m,why,null,true);
 if(m.fame>250&&!led){const f=mkFac(`${m.karma>=0?'Disciples':'Heirs'} of ${m.name.split(' ')[0]}`,m.karma>=0?'#8fd6cf':'#ff6b57',m.karma>=0?'faith':'cult'),g=freeRegion();if(g>=0){S.regions[g].o=f.id;succeed(f);say(`Those who loved or feared ${m.name} raise a banner in that name.`,3,[],'power')}}
 S.over={id:m.id,name:m.name,why,age:m.age,graced:!!p.flags.grace,tier:p.tier,rib,soul,pw:L.pw,n:p.n,tower:p.tower,feats:p.feats.length};S.me=null;S.p=null;/* a town or keep page left open would go on drawing for a hero who is gone, and throw (seen in CI's random play, cycle 207) */if(typeof UI!=='undefined')UI.sheets=[];sfx('death')}
function heirTo(id){const c=C(id),I=S.inherit;if(!c?.alive)return false;let g=0;while(c.age<18&&c.alive&&g++<80)worldTick();if(!c.alive)return false;
 become(c,I?.sss.kind||'debt',I?.sss.name);const p=S.p;if(I){c.gold+=I.gold;p.eq=I.eq;p.home=I.home;for(const k in STATS)c.stats[k]+=Math.round(I.stats[k]*.08)}p.flags.heir=1;S.inherit=null;
 say(`${c.name} takes up the name and the unfinished work of ${I?.from||'a parent'}.`,3,[c.id],'power');p.scene={id:'awake'};prog();return true}
