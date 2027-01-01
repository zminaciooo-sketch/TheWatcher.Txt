'use strict';
/* Daily life: food that training needs, guilds with ranks, and the family you start with.
   Loaded after items.js. Wraps doAct, coDay, season, sell, itemFx, heroMods, prog and SH.site. */

/* ---------- food ----------
   The company already ate every day. Now the player does too in a way that matters: training burns extra rations,
   a stronger body burns more, and an empty pack costs health every day. Food is bought, earned by small jobs,
   sent by family, or paid by simple postings on the job board. */
const TRAIN_FOOD=[6,9,13,18,25],trainFood=()=>TRAIN_FOOD[S.p.tier-1],harvestFood=()=>Math.round(8*(1+(S.p.tier-1)*.5));
{const d0=doAct;doAct=function(a,x){const p=S.p,m=me();if(!p||!m||busy())return d0(a,x);
  if(STATS[a]){const n=trainFood();if((p.food||0)<n)return UI.toast(`Training takes ${n} food. You have ${Math.floor(p.food||0)}`);p.food-=n}
  const g0=m.gold;d0(a,x);if(a==='pick'&&S.p===p&&m.gold>g0)p.n.picks=(p.n.picks||0)+1}}
{const c0=coDay;coDay=function(){const out=c0(),p=S.p,m=me();if(!p||!m)return out;
  if(p.food<=0){m.hp=Math.max(1,m.hp-Math.ceil(m.mhp*.06));if(!p.starv){p.starv=1;out.push('You have nothing to eat. You will weaken every day until you find food.')}}else p.starv=0;return out}}
{const s0=sell;sell=function(i){const p=S.p,m=me(),it=p.inv[i],g0=m.gold;s0(i);const got=m.gold-g0;if(got>0){p.n.sold=(p.n.sold||0)+1;/* DT11-09: the League's better price is now inside sellFor, so the button shows what is paid */}}}

/* ---------- guilds ----------
   Five of them, with a hall in every town. A person can belong to two. Standing comes from guild work and from the
   deeds each guild cares about; standing raises rank; rank gives a standing gift and opens the guild's own gear. */
const GRANK=['Initiate','Member','Adept','Master','Grandmaster'],GNEED=[0,8,24,60,130],GMAX=2,GPRICE=[60,150,380,900],
GUILD={
 adv:{n:"Adventurers' Guild",stat:'agi',col:'#d9a441',d:'Charters, bounties and people who go into gates on purpose.',work:'Walk a charter route',deed:'Postings finished, gates cleared and Tower floors climbed all count.',
  deeds:p=>(p.n.quests||0)*2+(p.n.gates||0)*3+Math.floor((p.tower||0)/5),mods:{hp:.03},perk:r=>`Job board pay +${r*8}%. Health +${r*3}%`,
  gear:[[1,'a','Leathers','Guild Leathers',1,{hp:.05}],[2,'w','Longsword','Charter Blade',2,{atk:.05}],[3,'t','Amulet',"Pathfinder's Amulet",3,{spd:.06,hp:.05}],[4,'a','Scale Coat',"Wayfarer's Harness",3,{hp:.12,def:.04}]]},
 mage:{n:'Circle of Mages',stat:'mag',col:'#8fb7ff',d:'Robes, arguments, and a library nobody is allowed to borrow from.',work:'Copy and test a working',deed:'Every skill you know and every step on the skill tree counts.',
  deeds:p=>p.sk.length*2+Math.floor((p.tree&&p.tree.got?p.tree.got.length:0)/2),mods:{skp:.04,cdr:.02},perk:r=>`Skill power +${r*4}%. Skills ready sooner +${r*2}%`,
  gear:[[1,'t','Talisman',"Apprentice's Talisman",1,{skp:.05}],[2,'w','Staff','Circle Staff',2,{skp:.08}],[3,'a','Battle Robe','Robe of the Third Ring',3,{cdr:.06,skp:.05}],[4,'w','Staff',"Archmage's Rod",3,{skp:.14,cdr:.06}]]},
 thief:{n:"Thieves' Guild",stat:'agi',col:'#a58bd6',d:'It has no hall. It has a door that is sometimes there.',work:'Run a quiet errand',deed:'Every purse you lift counts.',
  deeds:p=>(p.n.picks||0)*2,mods:{crit:.02,spd:.02},perk:r=>`Market prices −${r*4}%. Critical hits +${r*2}%, speed +${r*2}%`,
  gear:[[1,'w','Twin Daggers','Alley Knives',1,{crit:.04}],[2,'a','Shadow Wrap','Night Wrap',2,{spd:.08}],[3,'t','Ring',"Fence's Ring",3,{crit:.08}],[4,'w','Twin Daggers','The Quiet Pair',3,{crit:.12,fast:.06}]]},
 blade:{n:'Brotherhood of the Blade',stat:'str',col:'#d97a6a',d:'Sellswords with a charter, a pension fund, and opinions about your footwork.',work:'Drill the recruits',deed:'Every fight you win counts.',
  deeds:p=>p.n.wins||0,mods:{atk:.03,tatk:.02},perk:r=>`Attack +${r*3}%. Your soldiers hit ${r*2}% harder`,
  gear:[[1,'t','Bracer','Sworn Bracer',1,{atk:.04}],[2,'w','Spear','Brotherhood Pike',2,{atk:.06}],[3,'a','Plate','Hall Plate',3,{def:.05,hp:.06}],[4,'w','Glaive',"Marshal's Glaive",3,{atk:.12,tatk:.06}]]},
 merch:{n:"Merchants' League",stat:'cha',col:'#7fc8a0',d:'Ledgers, caravans, and a quiet certainty that everything has a price.',work:'Keep a factor\'s books',deed:'Everything you sell counts: gear, a load of sacks, an order filled. Two sales, one standing; an order counts twice.',
  deeds:p=>Math.floor((p.n.sold||0)/2),mods:{mor:1},perk:r=>`Food costs ${r*8}% less. Goods sell for ${r*10}% more. Company morale +${r}`,
  gear:[[1,'t','Ring','League Signet',1,{mor:2}],[2,'a','Chainmail','Caravan Mail',2,{hp:.06}],[3,'t','Jade Seal',"Factor's Seal",3,{mor:4,thp:.05}],[4,'t','Jade Seal','The Golden Scale',3,{mor:6,tatk:.06,thp:.06}]]}};
const gl=()=>{const p=S.p;if(!p.gl)p.gl={};return p.gl},gIn=id=>S&&S.p?gl()[id]:null,gRank=id=>gIn(id)?gIn(id).rk+1:0,   // 0 not a member, 1 Initiate ... 5 Grandmaster
 guildK=k=>!S||!S.p?1:k==='quest'?1+gRank('adv')*.08:k==='buy'?1-gRank('thief')*.04:k==='food'?1-gRank('merch')*.08:k==='sell'?1+gRank('merch')*.1:1,
 gFee=()=>Math.round(25*GM[S.p.tier-1]),gPrice=r=>Math.round(GPRICE[r]*GM[S.p.tier-1]*guildK('buy')),gOdds=id=>oddsRaw(GUILD[id].stat,QN[S.p.tier-1]*(1+gIn(id).rk*.15)),
 guildLine=()=>{const L=Object.keys(gl());return L.length?L.map(id=>`${GRANK[gl()[id].rk]} of the ${GUILD[id].n}`).join(' · '):'Five guilds. Each gives a standing gift and gear of its own'};
function guildMods(){const o={};if(!S||!S.p)return o;for(const id in gl()){const M=GUILD[id].mods,r=gRank(id);for(const k in M)o[k]=(o[k]||0)+M[k]*r}return o}
function guildPiece(id,i){const[,slot,base,name,r,gx]=GUILD[id].gear[i],it=mkItem(r,slot);it.b=base;it.n=name;it.g=id;it.gx=gx;it.v=Math.round(GPRICE[r]*GM[S.p.tier-1]);return it}
/* standing from deeds done since the last look, then any rank it has earned */
function guildTick(){const p=S.p;if(!p||!p.gl)return;for(const id in p.gl){const g=p.gl[id],d=GUILD[id].deeds(p);if(d>g.seen){g.st+=d-g.seen;g.seen=d}
  while(g.rk<4&&g.st>=GNEED[g.rk+1]){g.rk++;note(`You are named ${GRANK[g.rk]} of the ${GUILD[id].n}.`,'up');UI.toast(`${GRANK[g.rk]} of the ${GUILD[id].n}`);sfx('up')}}}
{const h0=heroMods;heroMods=function(){const o=h0(),G=guildMods();for(const k in G)o[k]=(o[k]||0)+G[k];return o};
 const f0=itemFx;itemFx=function(it){const o=f0(it);if(it&&it.gx)for(const k in it.gx)o[k]=(o[k]||0)+it.gx[k];return o};
 const p0=prog;prog=function(){p0();try{if(S&&S.p&&me())guildTick()}catch(e){console.warn(e)}}}
function guildHalls(s,head,back){const p=S.p,m=me(),n=Object.keys(gl()).length;
 return['Guild halls of '+s.n,`${head}<p class="dim">Five guilds keep a door in every town. You can belong to ${GMAX}. Standing comes from guild work and from what each guild respects, and it follows you from town to town.</p>${Object.keys(GUILD).map(id=>{const G=GUILD[id],g=gIn(id);
  if(!g)return`<div class="card" style="border-left:3px solid ${G.col}"><strong>${esc(G.n)}</strong><br><small>${esc(G.d)} ${G.perk(1).replace(/\.$/,'')} on joining, more with every rank.</small>${b(`Join<small>${gFee()} gold</small>`,'guild','join:'+id,'choice',n>=GMAX||m.gold<gFee()?'disabled':'')}</div>`;
  const nx=g.rk<4?GNEED[g.rk+1]:0;
  return`<div class="card" style="border-left:3px solid ${G.col}"><strong style="color:${G.col}">${esc(G.n)}</strong> <small>${GRANK[g.rk]} · standing ${g.st}${nx?' of '+nx+' for '+GRANK[g.rk+1]:''}</small><br><small>${G.perk(g.rk+1)}. ${G.deed}</small>
   ${b(`${G.work}<b>${STATS[G.stat]} ${gOdds(id)}%</b><small>Three days. If it goes well: guild standing +3, ${Math.round(18*GM[S.p.tier-1]*(1+gIn(id).rk*.3))} gold${id==='merch'||id==='adv'?' and '+(4+(S.p.tier-1)*2)+' food':''}</small>`,'guild','work:'+id,'choice go')}
   <h3>Guild stores</h3>${G.gear.map(([rk,slot,base,name,r,gx],i)=>{const ok=g.rk>=rk,c=gPrice(r);return b(`<strong style="color:${RARC[r]}">${esc(name)}</strong><b>${ok?c+' gold':GRANK[rk]}</b><small>${RAR[r]} ${SLOT[slot].toLowerCase()} · ${base.toLowerCase()}. ${modText(gx)} on top of its own</small>`,'guild','buy:'+id+':'+i,'choice',ok&&m.gold>=c?'':'disabled')}).join('')}
   <div class="row">${b('Leave the guild','guild','leave:'+id,'bad')}</div></div>`}).join('')}${back}`]}
function guildAct(x){const[a,id,i]=x.split(':'),p=S.p,m=me(),G=GUILD[id],T=p.tier-1;if(!G||busy())return;
 if(a==='join'){if(gIn(id)||Object.keys(gl()).length>=GMAX)return;const c=gFee();if(m.gold<c)return UI.toast(`The entry fee is ${c} gold`);m.gold-=c;gl()[id]={st:0,rk:0,seen:G.deeds(p)};sfx('up');note(`You join the ${G.n}.`,'up');return keepSheet()}
 if(a==='leave'){if(!gIn(id))return;if(!confirm(`Leave the ${G.n}? Your standing is lost.`))return;delete gl()[id];return keepSheet()}
 if(!gIn(id))return;
 if(a==='buy'){const[rk,,,,r]=G.gear[+i]||[];if(rk===undefined||gIn(id).rk<rk)return;const c=gPrice(r);if(m.gold<c)return UI.toast(`That costs ${c} gold`);m.gold-=c;{const it=addItem(guildPiece(id,+i));it.paid=c;sfx('coin');UI.toast(p.eq[it.slot]===it?'You are wearing it':'It is in your pack')}return keepSheet()}
 if(a==='work'){const g=gIn(id),win=rnd()*100<gOdds(id);UI.sheets=[];
  if(win){const gd=Math.round(18*GM[T]*(1+g.rk*.3)),fd=id==='merch'||id==='adv'?4+T*2:0;g.st+=3;m.gold+=gd;p.food=(p.food||0)+fd;sfx('coin');res(G.work,'Three days of honest guild work. Somebody senior nods at you in a corridor.',`Standing +3 · Gold +${gd}${fd?' · Food +'+fd:''}`)}
  else{g.st+=1;m.hp=Math.max(1,m.hp-Math.round(m.mhp*.1));sfx('bad');res(G.work,'It goes badly, and everyone is polite about it, which is worse.','Standing +1 · Health -10%')}
  passNow(3);prog();return draw()}}
Object.assign(A,{guild(x){guildAct(x)},life(x){lifeAct(x)}});

/* ---------- family and the age you start at ----------
   A new life begins at fifteen, with the family its origin implies. They are ordinary people of the world from then
   on: they age, travel, marry and die like anyone. While you are under eighteen, those who love you send food. */
const START_AGE=15,
FAMILY={
 native:{par:2,sib:[1,2],bond:70,cls:'farmer',t:'Your mother and father farm here, as their parents did.'},
 summoned:{par:2,sib:[0,1],bond:35,foster:1,cls:'farmer',t:'The couple who found you in their barley field took you in. They are still deciding what you are.'},
 fallen:{par:2,dead:2,sib:[1,1],bond:80,cls:'noble',t:'Your parents died the night the house fell. One of your blood got out with you.'},
 villain:{par:2,sib:[1,1],bond:15,sibBond:-25,cls:'noble',t:'Your family keeps a careful distance from you, and one of them has never pretended otherwise.'},
 regressor:{par:2,sib:[1,2],bond:90,cls:'farmer',t:'They are alive. All of them. You remember burying them.'},
 monster:{par:1,sib:[0,0],bond:85,cls:'hunter',t:'Your mother hid what you are for fifteen years, and paid for it.'}};
/* D-38: who raised you. Chosen at creation where the origin leaves room for it (born here, summoned, regressor); the other origins keep their own story.
   A house sets the parents' trades and tempers, how warm the home is, a small lean and one small thing to start with: never power. */
const HOUSE={
 farm:{n:'A farm',d:'Two farmers, warm and tired. Strength, and a fuller larder',cls:['farmer','farmer'],tr:[['Kind','Patient'],['Loyal','Stoic']],bond:0,lean:{str:2},food:8,
  day:'is already out in the yard',yard:'hands you the work nobody else wants. "You can do it badly or you can do it properly. Pick how."',spar:'"Yard. Before the light goes. I will not hurt you, and you will not manage to hurt me, so there is nothing to be afraid of. Stand close and keep moving."',pw:.45},
 soldier:{n:"An old soldier's house",d:'A father who drilled spears for twenty years. Strict. Agility, and a harder bout',cls:['farmer','sword'],tr:[['Patient','Loyal'],['Stoic','Proud']],bond:-15,lean:{agi:2,str:1},kin:'m',
  day:'has been up since before light, as on every day of his life',yard:'has chalked a square on the yard stones. "Three things a soldier does all day. None of them is fighting. Pick one and do it until I say stop."',spar:'"Yard. I held a line for twenty years; I will go easy, and easy from me is still more than you have met. Stand close. If you back away I will know what you are."',pw:.62},
 trader:{n:"A trader's house",d:'A mother with a market stall and a sharp eye. Charm and wit, and a few more coins',cls:['merchant','farmer'],tr:[['Charming','Cunning'],['Gentle','Patient']],bond:-5,lean:{cha:2,wit:1},gold:25,kin:'f',
  day:'is counting yesterday\'s takings twice, as always',yard:'looks you over like stock. "A stall needs a back, a pair of legs and a head. I have not decided which of yours is worth the most. Show me."',spar:'"Yard. Your mother thinks you can talk your way out of anything. Sometimes you cannot. I will not hurt you. Stand close and keep moving."',pw:.45},
 healer:{n:"A healer's cottage",d:'One parent, alone, who mends the village. Gentle. Magic and wit, and a closer bond',cls:['priest'],par:1,tr:[['Gentle','Pious']],bond:10,lean:{mag:2,wit:1},kin:'f',
  day:'has had someone at the door since dawn with a child\'s fever',yard:'ties her hair back. "People come here hurt and I have two hands. Today I get four. Choose what you would rather learn by doing."',spar:'"Yard. I mend what fighting breaks, so I learned how it breaks. I will not hurt you. Stand close, and watch my feet, not my hands."',pw:.4}},
 HOUSE_OK=o=>['native','summoned','regressor'].includes(o),houseOf=()=>HOUSE[S.p&&S.p.house]||HOUSE.farm;
function mkFamily(c,origin){const p=S.p,H0=HOUSE_OK(origin)&&typeof UI!=='undefined'&&UI.setup&&HOUSE[UI.setup.house]?UI.setup.house:'',H=H0?HOUSE[H0]:null,F0=H?{...(FAMILY[origin]||FAMILY.native),par:H.par||2}:FAMILY[origin]||FAMILY.native,parts=c.name.trim().split(/\s+/),own=parts.length>1?parts.at(-1):'',ln=F0.foster?pick(LNC):own||pick(LNC),fam=[];
 if(!own&&!F0.foster)c.name=(c.name+' '+ln).slice(0,40);
 const put=x=>{x.loc=c.loc;x.fac=null;fam.push(x);return x},par=[];
 for(let i=0;i<F0.par;i++){const hc=H&&H.cls[i],x=put(mk({sex:F0.par===1?'f':['f','m'][i],age:ri(34,47),ln,cls:hc&&CLS[hc]?hc:CLS[F0.cls]?F0.cls:'farmer'}));if(H&&H.tr[i])x.traits=H.tr[i].slice();par.push(x);
  if(i<(F0.dead||0)){x.alive=false;x.died=year()-1;x.cause='the night the house fell'}}
 if(par.length===2)bond(par[0],par[1],70,'spouse');/* DT5-05: nobody in the house shares the hero's first name (a hero and mother both 'Yuna Im'); checked again after the siblings below */const sameFirst=()=>{const f0=c.name.trim().split(/\s+/)[0];for(const x of fam){let n=0;while(x.name.split(/\s+/)[0]===f0&&n++<8){const y=mk({sex:x.sex,age:x.age,ln});x.name=y.name;delete S.chars[y.id]}}};sameFirst();
 const sibs=[];for(let i=0,n=ri(F0.sib[0],F0.sib[1]);i<n;i++){const old=i===0&&rnd()<.5,x=put(old?mk({age:ri(17,21),ln,cls:CLS[F0.cls]?F0.cls:'farmer'}):mk({child:1,age:ri(6,13),ln}));x.par=par.map(q=>q.id);sibs.push(x)}sameFirst();
 c.par=par.map(q=>q.id);
 for(const x of par){bond(c,x,clamp(F0.bond+(H?H.bond:0),5,95),'kin');for(const s of sibs)bond(s,x,60,'kin')}
 for(const s of sibs){bond(c,s,F0.sibBond??Math.round(F0.bond*.8),'kin');for(const t of sibs)if(t!==s&&!rel(s,t).t)bond(s,t,45,'kin')}
 p.fam=fam.map(x=>x.id);p.famT=F0.t;p.foster=F0.foster?1:0;if(H){p.house=H0;for(const k in H.lean)c.stats[k]+=H.lean[k];if(H.gold)c.gold=(c.gold||0)+H.gold;if(H.food)p.food=(p.food||0)+H.food}return fam}
/* what a relative is to you, for lists */
function kinName(m,c){const w=(f,ma,n)=>c.sex==='f'?f:c.sex==='m'?ma:n,fo=S.p&&S.p.foster&&(S.p.fam||[]).includes(c.id)?'Foster ':'';const low=s=>fo?fo+s.toLowerCase():s;
 if((m.par||[]).includes(c.id))return low(w('Mother','Father','Parent'));if((c.par||[]).includes(m.id))return w('Daughter','Son','Child');if(c.par&&m.par&&c.par.some(i=>m.par.includes(i)))return low(w('Sister','Brother','Sibling'));return'Kin'}
const famLiving=()=>S&&S.p&&S.p.fam?S.p.fam.map(C).filter(c=>c&&c.alive):[];
function lifeBegin(c,origin){const fam=mkFamily(c,origin),live=fam.filter(x=>x.alive);
 note(`You are ${START_AGE}. ${S.p.famT}${live.length?' '+live.map(x=>x.name.split(' ')[0]).join(', ')+(live.length>1?' are':' is')+' listed under Bonds.':''}`,'sys');
 note('Training burns food. Buy it in villages and markets, earn it at harvest work or simple postings, or join a guild in any town.','sys')}
{const s0=season;season=function(){s0();const p=S.p,m=me();if(!p||!m||!m.alive)return;
  if(m.age<18){const kin=famLiving().filter(x=>x.age>=18&&rel(m,x).v>20&&!p.party.includes(x.id)/* DT19-02: a parent riding with you sends no parcel from home */);if(kin.length){const f=4+kin.length*2;p.food=(p.food||0)+f;note(`${kin[0].name.split(' ')[0]} sends a parcel from home: bread, cheese and advice. Food +${f}.`,'up')}}
  else if(!p.flags.ofage){p.flags.ofage=1;if(p.fam){for(const k in STATS)m.stats[k]+=ri(3,8);note('You are eighteen. Nobody sends parcels to a grown adult, but you are stronger for the years.','up')}}}}
function lifeAct(x){const p=S.p,m=me(),s=site(S.camp.pp.in);if(busy()||!s)return;
 if(x==='harvest'){const st=sst(s.id);if(st.raid>0)return UI.toast('There is no harvest left to bring in');const f=harvestFood();p.food=(p.food||0)+f;UI.sheets=[];sfx('coin');res('Two days in the fields','Blisters, sunburn, and a farmer who pays in what he has.',`Food +${f}`);passNow(2);prog();return draw()}}
/* the village offers harvest work; the town offers the guild halls */
siteRule(function siteLife(sh,r){const s=site(sh.id);if(!r||!s||!S.p)return r;
  /* cycle 175: a village page opened on two buttons that spend; a hero short of gold is shown the work first */
  if(s.kind==='village'&&!sh.t&&me().gold<200&&r[1].includes('<h3>Volunteers'))r[1]=r[1].replace('<h3>Volunteers',`<p class="work"><small>You have ${Math.floor(me().gold)} gold. Work here:</small> <button class="chip" data-a="life" data-x="harvest"${sst(s.id).raid>0?' disabled':''}>The fields · ${harvestFood()} food, two days</button> <small>No gold in it: a village pays in what it has.</small></p><h3>Volunteers`);
  if(s.kind==='village'&&!sh.t&&r[1].includes('<h3>Other business</h3>'))r[1]=r[1].replace('<h3>Other business</h3>',`<h3>Other business</h3>${b(`Work the fields<small>Two days. They pay ${harvestFood()} food</small>`,'life','harvest','choice',sst(s.id).raid>0?'disabled':'')}`);
  return r})
