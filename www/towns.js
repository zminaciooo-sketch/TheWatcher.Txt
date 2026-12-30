/* Every town is its own place. The page and its rooms stay as they were (town.js); this file gives each town a trade it is
   known for (what is cheap, what is dear, and a few goods found only there), a tavern with a name, a mood and one thing to do
   that other taverns do not have, and one sight. All of it is fixed per town for the life of a world: it comes from the seed
   and the town's place, never from the save. Pictures: scene/town-<trade>, scene/tavern-<mood> are used when drawn. */
const TWN_TRADE={
 smith:['its smiths','Hammers from first light. Half the swords in the realm were born in this smoke.','w','food',1,'Blades and hafts are a fifth cheaper here. Food costs more: nobody farms.'],
 loom:['its looms and tanneries','The river runs three colours below the dye works, and the whole town smells of oak bark.','a','w',1,'Armour and coats are a fifth cheaper here. Weapons are brought in, and cost it.'],
 charm:['its charm-makers','Every second door has a bead curtain and somebody behind it who can fix your luck for a price.','t','a',1,'Trinkets are a fifth cheaper here. Armour is dear.'],
 grain:['its granaries','Wagons queue at the weigh-house from dawn. Bread here is the cheapest you will ever eat.','food','t',0,'Food is a fifth cheaper here. Trinkets are a luxury, and priced like one.'],
 herb:['its apothecaries','Drying racks on every roof, and a smell that is half kitchen and half sickroom.','potion','food',0,'Potions are a quarter cheaper here. Food costs more.'],
 salt:['its salt pans and fish sheds','Gulls, nets, and white pans to the horizon. Everything is a little damp and a little salted.','food','a',0,'Food is a fifth cheaper here. Armour rusts on the shelf and is priced for the trouble.'],
 book:['its copyists','Quiet streets, ink-stained thumbs, and more people who can read than anywhere else you have been.','tome','potion',0,'Skill tomes are a quarter cheaper here. Potions are dear.']};
const TWN_TAV1=['Drowned','Three','Laughing','Blind','Gilded','Crooked','Last','Honest','Black','Sleeping','Red','Seventh'],TWN_TAV2=['Mule','Crowns','Widow','Heron','Anchor','Lantern','Ox','Pilgrim','Goose','Hound','Bell','Sister'];
const TWN_MOOD={
 rough:['Sawdust, a cracked mirror, and a landlord who keeps a cudgel where you can see it.','arm'],
 merry:['A fiddle that never stops, a fire too big for the room, and somebody always halfway through a song.','song'],
 quiet:['Low voices, high-backed settles, and a pot of something that has been on the fire since last winter.','stew'],
 sharp:['Clean tables, quick eyes, and a board by the hearth with a knife stuck in the middle of it.','darts'],
 old:['Smoke-black beams and a corner by the fire that belongs to whoever has the longest story.','tales']};
const TWN_HOUSE={arm:['Arm-wrestle the house champion','Strength. A purse if you put them down','str'],song:['Sing for the room','Charm. Renown if they cheer, and they tell you if they do not','cha'],stew:['Eat the house stew','gold. A quarter of your health back, and three food for the road',''],darts:['Throw at the board','Agility. A purse if you beat the room','agi'],tales:['Buy the old ones a drink','gold. Your company hears the stories and marches better for it','']};
const TWN_SIGHT={
 bell:["The Founders' Bell",'It hangs in the square and anyone may ring it, once, for a coin.','Ring the bell','gold. Your company takes heart'],
 garden:['The Terraced Garden','Somebody rich built it and somebody stubborn has kept it alive.','Walk the terraces','Half a day. A fifth of your health back'],
 school:['The Fencing School','A long room with a chalked floor and a master who has never once said well done.','Take a lesson','gold and a day. A little strength or agility, whichever is behind'],
 names:['The Wall of Names','Everyone who did something worth remembering here has their name cut in it.','Have your name cut','gold. Renown. Once only'],
 baths:['The Hot Springs','Stone pools above the town, older than the walls.','Send the wounded up','Half a day. Up to four of your wounded return to the ranks'],
 races:['The Dog Track','A dirt oval outside the gate and more shouting than a battle.','Put coin on a dog','gold. Even odds, double or nothing'],
 library:['The Chained Library','Every book is locked to its shelf and the librarian still watches your hands.','Read for a day','gold and a day. A little wit or magic, whichever is behind']};
/* the people who belong to a town: whoever keeps the tavern, and one maker of its trade. Names only; they are not characters in the world */
const TWN_FN=['Marta','Osric','Bela','Tobin','Ysolt','Garrick','Nessa','Hob','Wenna','Corin','Dagny','Pell','Sabine','Ulf','Rhosyn','Emmet'],TWN_LN=['Quill','Harrow','Tench','Ashby','Marrow','Pike','Dunmere','Sallow','Crake','Fenn','Orrel','Thatch'];
const TWN_MAKER={smith:'the smith',loom:'the dyer',charm:'the charm-maker',grain:'the weigh-master',herb:'the apothecary',salt:'the salt-boiler',book:'the copyist'};
const TWN_NEWS={smith:['has more orders than iron','says the new ore is soft and will not say where it came from'],loom:['is paying double for madder root','has a bolt of blue nobody else can match'],charm:['will not sell to anyone who asks the price twice','swears this season\'s luck is running thin'],grain:['says the harvest came in heavy','is weighing every sack twice since the short measure'],herb:['is out of feverwort and cross about it','has something new in a blue jar'],salt:['says the pans froze early','landed more herring than the sheds can hang'],book:['is copying something they will not show','says a buyer came asking for a book that does not exist']};
/* a name that plainly says a trade gets that trade */
const twnByName=n=>/salt|fish|haven|harbou?r|tide|gull/i.test(n)?'salt':/cinder|forge|iron|anvil|hammer|ember/i.test(n)?'smith':/mill|grain|wheat|barley|granary/i.test(n)?'grain':/loom|weav|wool|tann|dye/i.test(n)?'loom':/herb|physic|leech/i.test(n)?'herb':/quill|ink|scribe|book/i.test(n)?'book':'';
/* what a town is good for: one service of its trade, once a season in each town. This is the reason to ride to one town and not another.
   [what it is good for, the button, what it costs in base gold (0: worked out), what it does] */
const TWN_GOOD={smith:['a better edge','Have your weapon tempered',60,'The weapon in your hand, a tenth stronger for good. Once for each weapon'],herb:['mending a hurt company','Leave your wounded with the apothecary',0,'Every wounded soldier back on their feet, and you with them'],grain:['filling the wagons before a march','Fill the wagons',0,'Twenty days of food at a village price'],
 salt:['feeding a company well','Salt fish for the company',25,'Eight days of food and a company in better heart'],loom:['a company that looks like one','New colours for the company',40,'Morale, and a little renown: people notice a company in one colour'],book:['learning','Two days with the copyists',50,'Two days. Magic, as if you had trained it'],charm:['luck in a gate','A charm against the gate',45,'One more "offer others" in the next gate you enter']};
const twnWounded=()=>(S.p.tr||[]).reduce((n,h)=>n+(h.w||0),0);
function twnGoodCost(s){const t=townOf(s),T=S.p.tier-1,g=TWN_GOOD[t.trade];return t.trade==='herb'?Math.max(Math.round(10*GM[T]),twnWounded()*Math.round(3*GM[T])):t.trade==='grain'?Math.round(foodPrice(s)*20*.7):Math.round(g[2]*GM[T])}
function twnGoodWhy(s){const t=townOf(s),p=S.p,m=me(),st=sst(s.id);if(st.twnG===S.tick)return'Once a season';if(t.trade==='smith')return!p.eq.w?'You carry no weapon':p.eq.w.tmp?'This one has been tempered already':'';if(t.trade==='herb')return!twnWounded()&&m.hp>=m.mhp?'Nobody is hurt':'';if(t.trade==='charm')return p.twnCharm?'You already carry one':'';return''}
const twnHash=s=>{let h=2166136261;for(const ch of String(s))h=Math.imul(h^ch.charCodeAt(0),16777619);return h>>>0};
/* what a town is. Sights and moods are dealt round the towns of a world so neighbours differ; the trade follows the land */
function townOf(s){if(!s||s.kind!=='town')return null;const C0=townOf.c&&townOf.seed===S.seed?townOf.c:(townOf.seed=S.seed,townOf.c={});if(C0[s.id])return C0[s.id];
 const T=campSites().filter(x=>x.kind==='town'),i=T.indexOf(s),r=mulberry(S.seed^0x70c5),sh=L=>{const a=[...L];for(let k=a.length-1;k>0;k--){const j=Math.floor(r()*(k+1));[a[k],a[j]]=[a[j],a[k]]}return a},
  sights=sh(Object.keys(TWN_SIGHT)),moods=sh(Object.keys(TWN_MOOD)),inland=sh(['smith','loom','charm','grain','herb','book']),g=S.regions[s.reg],h=twnHash(S.seed+s.id);
 const port=g.kind==='port',used=T.slice(0,i).filter(x=>S.regions[x.reg].kind!=='port').length;
 const nm=(k)=>TWN_FN[(h>>>k)%TWN_FN.length]+' '+TWN_LN[(h>>>(k+5))%TWN_LN.length];
 return C0[s.id]={host:nm(3),maker:nm(11)===nm(3)?TWN_FN[(h>>>2)%TWN_FN.length]+' Vane':nm(11),trade:twnByName(s.n)||(port&&h%3?'salt':inland[used%inland.length]),mood:moods[i%moods.length],sight:sights[i%sights.length],tav:'The '+TWN_TAV1[h%TWN_TAV1.length]+' '+TWN_TAV2[(h>>>8)%TWN_TAV2.length]}}
const twnHere=()=>{const cp=S&&S.camp,id=cp&&cp.pp&&cp.pp.in;return id?townOf(site(id)):null};
/* the kind of thing an item is, for the purposes of a town's trade */
const twnCat=it=>it.k==='eq'?it.slot:it.id==='tome'||it.k==='tome'||/tome/i.test(it.n||'')?'tome':/potion|draught|elixir/i.test(it.n||'')||it.id==='potion'?'potion':'';
/* how well a town knows you: counted once a day when you walk in. From the third visit you are a regular */
const twnVisits=s=>sst(s.id).twnVis||0,twnRegular=s=>twnVisits(s)>=3;
function twnSeen(s){const st=sst(s.id),d=Math.floor(S.camp.d);if(st.twnDay!==d){st.twnDay=d;st.twnVis=(st.twnVis||0)+1}}
const twnK=cat=>{const t=twnHere();if(!t||!cat)return 1;const d=TWN_TRADE[t.trade];return cat===d[2]?(cat==='food'?.8:d[4]?.8:.75):cat===d[3]?1.2:1};
sellHere=it=>{const k=twnK(twnCat(it));return k>1?1.4:k<1?.8:1};
{const p0=price;price=it=>{const id=S.camp&&S.camp.pp&&S.camp.pp.in,s=id&&site(id);return Math.max(1,Math.round(p0(it)*twnK(twnCat(it))*(it.twn&&s&&townOf(s)&&twnRegular(s)?.9:1)))};const f0=foodPrice;foodPrice=s=>f0(s)*(s.kind==='town'&&townOf(s)?(()=>{const d=TWN_TRADE[townOf(s).trade];return d[2]==='food'?.8:d[3]==='food'?1.2:1})():1)}
/* goods found only in that town: three of its own trade, a rank better than the travelling stock, renewed each season */
function twnStock(s){const t=townOf(s),st=sst(s.id),d=TWN_TRADE[t.trade],T=S.p.tier;if(st.twnS===S.tick&&st.twn)return st.twn;st.twnS=S.tick;const c=d[2];
 st.twn=c==='food'?[]:c==='potion'?[mkUse('potion'),mkUse('potion'),mkUse('potion')]:c==='tome'?[0,1].map(()=>mkUse('tome',pick(skPool(['D','C','B','A','S'][clamp(T-1+ri(0,1),0,4)])))):[0,1,2].map(()=>mkItem(clamp(T+ri(0,1),0,5),c));for(const it of st.twn)it.twn=1;return st.twn}
/* ---------- trade goods by the sack (cycle 119; D-31: "a merchant need[s] their own paths… some are for trading") ----------
   Each town makes one good and sells a few sacks of it a season at its own price. Every other town buys it, and pays more the farther it has come.
   S.p.sacks=[{id,n,from,cost}] is what the hero carries. No town pays more for a good than it asks for it, so there is nothing to be made on the spot. */
const GOODS={smith:['ironware','Ironware',40],loom:['cloth','Cloth',36],charm:['charms','Charms',44],grain:['grain','Grain',24],herb:['herbs','Herbs',32],salt:['salt','Salt',28],book:['books','Books',48]},SACK_SEASON=6,
 goodOf=id=>Object.values(GOODS).find(g=>g[0]===id),sacksHeld=()=>(S.p.sacks||[]).reduce((n,x)=>n+x.n,0),sackCap=()=>4+Math.floor(stN(S.p.tr||[])/10)+2*(S.p.party||[]).length,
 sackLeft=s=>{const st=sst(s.id),k=Math.floor(S.camp.d/30);if(!st.gd||st.gd.t!==k)st.gd={t:k,left:SACK_SEASON};return st.gd.left},
 sackBuy=s=>Math.max(1,Math.round(GOODS[townOf(s).trade][2]*(1-Math.min(.4,wayK('price'))))),
 /* what this town pays for a sack that came from `from` */
 sackSell=(x,s)=>{const g=goodOf(x.id),t=townOf(s),src=site(x.from);if(!g||!t)return 0;if(GOODS[t.trade][0]===x.id)return Math.floor(Math.min(g[2]*.8,sackBuy(s)*.9));return Math.round(g[2]*(1.1+Math.min(.9,(src?dist(src,s):0)/300))*(1+wayK('sellk')/2))};
/* Optional artwork for trade sacks; never changes price, stock or the action. */
function goodIcon(id){const u=artUrl('item/good-'+id);return u?icoBox(u,'','var(--line)',36):''}
const twnWeek=(st,k)=>!(st[k]!==undefined&&S.camp.d-st[k]<7);
A.twn=function(x){const[a,v]=String(x).split(':'),cp=S.camp,s=site(cp.pp.in),t=townOf(s),m=me(),p=S.p;if(!t||busy())return;const st=sst(s.id),T=p.tier-1,reg=twnRegular(s),G=n=>Math.round(n*GM[T]),say=(tx,k)=>{UI.toast(tx);note(tx,k)};
 if(a==='buy'){const L=twnStock(s),it=L[+v];if(!it)return;if(m.gold<price(it))return UI.toast('Not enough gold');m.gold-=price(it);L.splice(+v,1);delete it.twn;{const g=price(it);addItem(it);UI.toast(`${it.n} bought for ${g} gold. ${p.eq[it.slot]===it?'You are wearing it':'It is in your bag'}`)}st.twnLast=`bought ${it.n} from ${t.maker}`;sfx('coin');return keepSheet()}
 if(a==='sack'){const g=GOODS[t.trade],c=sackBuy(s);if(sackLeft(s)<1)return UI.toast('They have no more to sell this season');if(sacksHeld()>=sackCap())return UI.toast(`You can carry ${sackCap()} sacks. Soldiers and companions carry more`);if(m.gold<c)return UI.toast('Not enough gold');m.gold-=c;st.gd.left--;p.sacks=p.sacks||[];const k=p.sacks.find(x=>x.id===g[0]&&x.from===s.id);if(k){k.cost=(k.cost*k.n+c)/(k.n+1);k.n++}else p.sacks.push({id:g[0],n:1,from:s.id,cost:c});sfx('coin');UI.toast(`A sack of ${g[1].toLowerCase()} for ${c} gold. Carrying ${sacksHeld()} of ${sackCap()}`);return keepSheet()}
 if(a==='unsack'){const x=(p.sacks||[])[+v];if(!x)return;const each=sackSell(x,s),tot=each*x.n,gain=Math.round(tot-x.cost*x.n);m.gold+=tot;p.sacks.splice(+v,1);p.n.profit=(p.n.profit||0)+Math.max(0,gain);sfx('coin');say(`${x.n} sack${x.n===1?'':'s'} of ${goodOf(x.id)[1].toLowerCase()} sold in ${s.n} for ${tot} gold, ${gain>=0?gain+' more than they cost':(-gain)+' less than they cost'}.`,gain>0?'up':'');return keepSheet()}
 if(a==='good'){const g=TWN_GOOD[t.trade],why=twnGoodWhy(s),c=twnGoodCost(s);if(why)return UI.toast(why);if(m.gold<c)return UI.toast('Not enough gold');sfx('town.'+t.trade);m.gold-=c;st.twnG=S.tick;const k=t.trade,mf=t.maker.split(' ')[0];
  if(k==='smith'){const w=p.eq.w;w.pw=Math.max(w.pw+1,Math.round(w.pw*1.1));w.tmp=1;say(`${mf} takes your ${w.n} to the back and gives it back with a different voice.`,'up')}
  else if(k==='herb'){const n=twnWounded();for(const h of p.tr||[])h.w=0;m.hp=m.mhp;say(n?`${mf} takes in your ${n} wounded. They walk out.`:`${mf} sees to you.`,'up')}
  else if(k==='grain'){p.food+=20;say(`${mf} fills your wagons at the weigh-house door. Twenty days of food.`,'up')}
  else if(k==='salt'){p.food+=8;p.mor=Math.min(99,p.mor+10);say(`Salt fish from ${mf}'s sheds. The company eats well for once.`,'up')}
  else if(k==='loom'){p.mor=Math.min(99,p.mor+12);m.fame+=2;say(`${mf} dyes the company's cloth in one colour. They look like something now.`,'up')}
  else if(k==='book'){const d=gain('mag',Math.max(1,tg()*.6),true);say(`Two days among ${mf}'s copyists. Magic +${d}.`,'up');passNow(2)}
  else if(k==='charm'){p.twnCharm=1;say(`${mf} ties something small to your wrist and will not say what is in it.`,'up')}
  st.twnLast={smith:'had a blade tempered',herb:'left your wounded with the apothecary',grain:'filled the wagons',salt:'bought salt fish',loom:'had the company\'s colours dyed',book:'sat with the copyists',charm:'bought a charm'}[k];sfx('coin');return keepSheet()}
 if(a==='house'){if(!twnWeek(st,'twnH'))return UI.toast('Once a week is enough for the house.');const k=TWN_MOOD[t.mood][1];
  if(k==='stew'){if(!reg){if(m.gold<G(8))return UI.toast('Not enough gold');m.gold-=G(8)}m.hp=Math.min(m.mhp,m.hp+m.mhp*.25);p.food+=3;say(`The stew at ${t.tav} is as old as the pot, and better than it has any right to be.`,'up')}
  else if(k==='tales'){if(!reg){if(m.gold<G(15))return UI.toast('Not enough gold');m.gold-=G(15)}p.mor=Math.min(99,p.mor+8);m.fame+=1;say(`An evening of old wars at ${t.tav}. Your company walks out taller.`,'up')}
  else{const sk=TWN_HOUSE[k][2],need=10+T*14+ri(0,10+T*8),ok=m.stats[sk]+ri(0,12)>=need;
   if(k==='song'){if(ok){m.fame+=3;p.mor=Math.min(99,p.mor+3);say(`You sing at ${t.tav} and they shout for another.`,'up')}else say(`You sing at ${t.tav}. Somebody claps, slowly.`,'')}
   else if(ok){m.gold+=G(35);say(k==='arm'?`You put the champion of ${t.tav} down. ${G(35)} gold, and a nod from the landlord.`:`Three in the ring at ${t.tav}. ${G(35)} gold off the board.`,'up')}
   else if(reg){say(k==='arm'?`The champion of ${t.tav} puts you down again. ${t.host.split(' ')[0]} waves your coin away.`:`You miss the board at ${t.tav}. ${t.host.split(' ')[0]} waves your coin away.`,'')}
   else{m.gold=Math.max(0,m.gold-G(10));if(k==='arm')m.hp=Math.max(1,m.hp-m.mhp*.05);say(k==='arm'?`The champion of ${t.tav} has not lost in nine years, and does not start tonight. ${G(10)} gold.`:`The board at ${t.tav} is not where you thought it was. ${G(10)} gold.`,'')}}
  st.twnH=cp.d;st.twnLast='spent an evening at '+t.tav;passNow(.25);return keepSheet()}
 if(a==='sight'){const k=t.sight,nm=TWN_SIGHT[k][0];if(k==='names'){if(st.twnN)return UI.toast('Your name is already there.')}else if(!twnWeek(st,'twnV'))return UI.toast('Come back in a few days.');
  const pay=n=>{if(m.gold<n){UI.toast('Not enough gold');return false}m.gold-=n;return true},low=(a,b)=>m.stats[a]<=m.stats[b]?a:b,up=k2=>{const d=Math.max(1,Math.round(m.stats[k2]*.03));m.stats[k2]+=d;return d};let days=.25;
  if(k==='bell'){if(!pay(G(10)))return;p.mor=Math.min(99,p.mor+7);say(`You ring ${nm}. The whole square turns to look, and your people stand straighter.`,'up')}
  else if(k==='garden'){m.hp=Math.min(m.mhp,m.hp+m.mhp*.2);days=.5;say(`Half a day on the terraces at ${s.n}. Nothing happens, which is the point.`,'up')}
  else if(k==='school'||k==='library'){if(!pay(G(45)))return;const sk=k==='school'?low('str','agi'):low('wit','mag'),d=up(sk);days=1;say(k==='school'?`A day on the chalked floor. ${STATS[sk]} +${d}. The master says nothing, which you are told is praise.`:`A day in the Chained Library. ${STATS[sk]} +${d}.`,'up')}
  else if(k==='names'){if(!pay(G(60)))return;st.twnN=1;m.fame+=6;say(`Your name is cut into the wall at ${s.n}. It will be there after you are not.`,'up')}
  else if(k==='baths'){let n=0;for(const x of p.tr){const h=Math.min(x.w||0,4-n);if(h>0){x.w-=h;n+=h}}days=.5;say(n?`${n} of your wounded come down from the springs on their own feet.`:'Nobody in your company needed the springs. They went anyway.','up')}
  else if(k==='races'){const bet=G(30);if(!pay(bet))return;if(rnd()<.5){m.gold+=bet*2;say(`Your dog wins by a nose. ${bet} gold up.`,'up')}else say(`Your dog stops to look at something. ${bet} gold down.`,'')}
  st.twnV=cp.d;st.twnLast={bell:'rang the bell',garden:'walked the terraces',school:'took a lesson at the fencing school',library:'read in the Chained Library',names:'had your name cut in the wall',baths:'sent your wounded to the springs',races:'bet on a dog'}[k];passNow(days);return keepSheet()}};
/* Shared, paint-only scene override; missing or loading art leaves the native banner intact. */
function twnPaint(r,key){const picture=scenePicture(key);if(picture&&r[1].startsWith('<div class="scene"'))r[1]=picture+r[1].slice(r[1].indexOf('</div>')+6)}
/* the page */
siteRule(function siteTown(sh,r){const s=site(sh.id),t=townOf(s);if(!t||!r||typeof r[1]!=='string')return r;const d=TWN_TRADE[t.trade],tt=sh.t||'',st=sst(s.id),T=S.p.tier-1,G=n=>Math.round(n*GM[T]),bt=(a,b2,x,c='',dis='')=>b(`${a}<small>${b2}</small>`,'twn',x,'choice '+c,dis);
 const pic=key=>twnPaint(r,key);
 if(tt===''&&r[0]===s.n&&r[1].includes("data-a=\"sgo\"")){pic('town-'+t.trade);twnSeen(s);const n=twnVisits(s),mk=esc(t.maker)+', '+TWN_MAKER[t.trade],know=n<=1?'Nobody here knows your face.':n===2?`The gate guard half remembers you. ${mk}, gives you a second look.`:`You are known here now. ${mk}, nods as you pass, and ${esc(t.host)} will have your corner free at ${esc(t.tav)}.`,last=st.twnLast&&n>1?` Last time you ${esc(st.twnLast)}.`:'';const sg=TWN_SIGHT[t.sight],done=t.sight==='names'?st.twnN:!twnWeek(st,'twnV');
  r[1]=r[1].replace('</p>',`</p><p class="twn">${esc(s.n)} is known for ${d[0]}. ${d[1]}</p><p class="dim twn">${know}${last}</p>`).replace('>Visit the tavern<small>','>'+esc(t.tav)+'<small>The tavern. ').replace('>Walk the market<small>','>Walk the market<small>'+esc(cap(d[0].replace(/^its /,'')))+'. ');
  {const g=TWN_GOOD[t.trade],why=twnGoodWhy(s);r[1]=r[1].replace(`${know}${last}</p>`,`${know}${last}</p><p class="twn">Come here for ${g[0]}.</p>`);r[1]+=`<h3>${esc(t.maker)}, ${TWN_MAKER[t.trade]}</h3>${bt(g[1],`${twnGoodCost(s)} gold. ${g[3]}${why?'. '+why:''}`,'good','',why?'disabled':'')}`}
  r[1]+=`<h3>Only in ${esc(s.n)}</h3><p class="dim">${esc(sg[0])}. ${sg[1]}</p>${bt(sg[2],sg[3].replace(/^gold/,G({bell:10,school:45,library:45,names:60,races:30}[t.sight]||0)+' gold'),'sight','',done?'disabled':'')}`}
 else if(tt==='tavern'){pic('tavern-'+t.mood);const k=TWN_MOOD[t.mood][1],h=TWN_HOUSE[k];r[0]=t.tav+', '+s.n;const reg=twnRegular(s),g=S.regions[s.reg],lord=g.lord&&C(g.lord)&&C(g.lord).alive?C(g.lord):null,nw=TWN_NEWS[t.trade],hh=twnHash(s.id+S.tick),news=st.siege?`Nobody at ${t.tav} talks about anything but the army outside.`:S.camp.tour&&S.camp.tour.site===s.id?`Every bed in ${s.n} is let for the tournament, and ${t.host.split(' ')[0]} has doubled the price of the bad ones.`:hh%3===0&&lord?`They say ${lord.name} has not been seen in the market since the last tax.`:`${t.maker}, ${TWN_MAKER[t.trade]}, ${nw[hh%nw.length]}.`;
   r[1]=r[1].replace('Low beams, loud dice, and a dozen conversations that stop for exactly one breath when you come in.',TWN_MOOD[t.mood][0]+' '+esc(t.host)+' keeps the bar'+(reg?', and has your corner free.':'.')).replace('<h3>Talk of the road</h3>',`<h3>Talk of the road</h3><p class="dim twn">"${esc(news)}"</p>`)
   .replace('<h3>The common room</h3>',`<h3>The common room</h3>${bt(h[0],reg?h[1].replace(/^gold\. /,'On the house for a regular. ').replace(/^(Strength|Agility|Charm)\. /,'$1. Nothing to lose as a regular. '):h[1].replace(/^gold/,G(k==='stew'?8:15)+' gold'),'house','',twnWeek(st,'twnH')?'':'disabled')}`)}
 else if(tt==='market'){const L=twnStock(s),m=me();r[1]=r[1].replace('<h3>Arms and curios</h3>',`<p class="twn">${d[5]}</p>${L.length?`<h3>Made in ${esc(s.n)} <small>${esc(t.maker)}, ${TWN_MAKER[t.trade]}${twnRegular(s)?'. A tenth off for a regular':''}</small></h3>${L.map((i,n)=>b(`<strong style="color:${i.k==='eq'?RARC[i.r]:'inherit'}">${esc(i.n)}</strong><b>${price(i)} gold</b><small>${esc(i.d||'')}</small>`,'twn','buy:'+n,'choice',m.gold<price(i)?'disabled':'')).join('')}`:''}<h3>Trade goods <small>carrying ${sacksHeld()} of ${sackCap()} sacks</small></h3><p class="dim">Every town makes one thing and buys the rest. The farther a sack has come, the more it fetches.</p>${b(`${goodIcon(GOODS[t.trade][0])}<strong>Buy a sack of ${GOODS[t.trade][1].toLowerCase()}</strong><b>${sackBuy(s)} gold</b><small>${sackLeft(s)} left this season. Made here, so cheap here.</small>`,'twn','sack','choice',sackLeft(s)<1||m.gold<sackBuy(s)||sacksHeld()>=sackCap()?'disabled':'')}${(S.p.sacks||[]).map((x,n)=>{const e=sackSell(x,s),g=Math.round(e-x.cost);return b(`${goodIcon(x.id)}<strong>Sell ${x.n} sack${x.n===1?'':'s'} of ${goodOf(x.id)[1].toLowerCase()}</strong><b>${e} gold each</b><small>From ${esc((site(x.from)||{}).n||'elsewhere')}, bought at ${Math.round(x.cost)}. ${g>0?g+' gain a sack':g<0?(-g)+' loss a sack':'No gain'}</small>`,'twn','unsack:'+n,'choice')}).join('')}<h3>Arms and curios</h3>`)}
 return r})
/* the charm from a charm town is spent on the next gate */
{const o0=svOpen;svOpen=function(run,back){const r=o0(run,back);const p=S.p;if(!back&&p&&p.twnCharm&&run&&run.kind==='gate'&&SV.on){SV.rr=SV_RR+1;p.twnCharm=0}return r}}
/* ways out that rest on who you are (cycle 54, on the owner's word: "build on the option the player has, like for example charming their way out, or attacking
   the caravan with high stealth, or being a part of the thieves guild. Options should often be stat and percentage based. Also if a very powerful lord catches
   you, you should have the option to confess and surrender"). Every one of these shows its chance before you take it.
   outCharm: your Charm against the lord's Wit. outSlip: your Agility against theirs, harder with a large company. outNight: Agility against the number of guards.
   The thieves' guild (S.p.thief) adds fifteen to the last two. Confessing is offered when the lord's host would crush you */
/* square roots, so a beginner facing a great lord has a poor chance and not none */
/* ---------- villages: each has a living and one thing only it sells (cycle 69) ----------
   [what the place lives by, the sentence on its page, the offer, what the offer says, kind of gain]. Chosen by the village's name, so it never changes. */
const VIL_KIND={
 orchard:['orchards','Apple trees right up to the doors, and a press that has not been dry since harvest.','A cask of cider for the company','gold. Morale, at once','mor'],
 sheep:['sheep','Dry-stone walls, more sheep than people, and dogs that watch you the whole way in.','Mutton for the road','gold. Six days of food, cheaper than grain','food'],
 bees:['bees','Straw hives along every south wall. The honey is famous and so is the mead.','Honey for the wounded','gold. Up to two of your wounded return to the ranks','wound'],
 river:['the river','Eel traps and flat boats. The smokehouse is the biggest building in the place.','Smoked eel by the string','gold. Six days of food, cheaper than grain','food'],
 charcoal:['charcoal','Stacks smouldering in the trees and a whole village with soot to the elbows.','Sit with the burners','Half a day. They know every path: no hunter finds your trail for a week','hide'],
 shrine:['a shrine','A stone older than the village with fresh flowers on it every morning.','Leave an offering','gold. A fifth of your health back, and you ride on lighter','heal'],
 horses:['horses','Paddocks, a farrier, and children who ride before they walk.','Have the farrier look at the mounts','gold. Your company rides faster for three days','speed'],
 hops:['hops','Poles in rows up the hillside and a brewhouse that scents the whole valley.','A barrel from the brewhouse','gold. Morale, at once','mor']};
const vilKind=s=>{const n=s.n||'',k=/apple|orchard|cider/i.test(n)?'orchard':/wool|sheep|ewe|wether|down\b/i.test(n)?'sheep':/bee|honey|mead/i.test(n)?'bees':/brook|ford|water|river|mere|bridge/i.test(n)?'river':/ash|wood|oak|coal|cinder/i.test(n)?'charcoal':/stone|holy|saint|stead|cross/i.test(n)?'shrine':/horse|colt|mare|stall/i.test(n)?'horses':/hop|ale|brew/i.test(n)?'hops':null;return k||Object.keys(VIL_KIND)[twnHash(s.id+'|'+n+'|'+S.seed)%8]};
const vilCost=k=>Math.round(({mor:10,food:7,wound:14,hide:0,heal:8,speed:12})[VIL_KIND[k][4]]*GM[S.p.tier-1]);
function vilWhy(s){const k=vilKind(s),e=VIL_KIND[k][4],st=sst(s.id),p=S.p,m=me();if(st.raid>0)return'Nobody will sell to you here';if(!twnWeek(st,'vilD'))return'Once a week';if(m.gold<vilCost(k))return'You cannot pay';if(e==='wound'&&!twnWounded())return'Nobody is wounded';if(e==='heal'&&m.hp>=m.mhp)return'You are not hurt';return''}
siteRule(function siteVillage(sh,r){const s=site(sh.id);if(!s||s.kind!=='village'||!r||typeof r[1]!=='string')return r;const k=vilKind(s),d=VIL_KIND[k],st=sst(s.id),why=vilWhy(s),c=vilCost(k);
 if(!sh.t&&st.raid<=0&&r[0]===s.n)twnPaint(r,'village-'+k);
 r[1]=r[1].replace('Chickens, a well, and people who stop talking when armed strangers ride in.',d[1]);
 const card=`<h3>Only in ${esc(s.n)}</h3>${b(`${d[2]}<small>${c?c+' ':''}${c?d[3]:d[3]}${why?'. '+why:''}</small>`,'vil','go','choice',why?'disabled':'')}`,i=r[1].indexOf('<h3>Supplies');r[1]=i>=0?r[1].slice(0,i)+card+r[1].slice(i):r[1]+card;return r});
A.vil=function(){const cp=S.camp,s=site(cp.pp.in),p=S.p,m=me();if(!s||s.kind!=='village'||busy()||vilWhy(s))return;const k=vilKind(s),d=VIL_KIND[k],e=d[4],st=sst(s.id),c=vilCost(k);m.gold-=c;st.vilD=cp.d;let t='';
 if(e==='mor'){p.mor=Math.min(100,p.mor+10);t='The company drinks to you, and means it.'}
 else if(e==='food'){p.food+=6;t='Six days of food on the wagons.'}
 else if(e==='wound'){let n=2;for(const h of p.tr){while(n>0&&(h.w||0)>0){h.w--;n--}}t='Honey on the dressings. Some of your wounded are on their feet.'}
 else if(e==='heal'){m.hp=Math.min(m.mhp,m.hp+m.mhp*.2);t='You leave the stone feeling lighter than you came.'}
 else if(e==='hide'){p.vilHide=cp.d+7;if(typeof passNow==='function')passNow(.5);t='They draw you a map in the ash. For a week nobody will pick up your trail.'}
 else if(e==='speed'){p.vilFast=cp.d+3;t='Every hoof seen to. The company will ride faster for a few days.'}
 sfx('town.village.'+k,'coin');note(t,'up');UI.toast(t);keepSheet()};

/* ---------- castles: each has a character and one thing to do there (cycle 70) ----------
   [the sentence, the offer, what it says, kind]. Chosen by the castle's id and the world's seed. Closed to anyone the holding faction hunts or has reason to hate (p.fh <= -20). */
const CAS_KIND={
 yard:['The yard is never empty. Somebody is always being knocked down in it, and somebody else is always laughing.','Call out the yard champion','Strength against the garrison\'s best. Renown if you put them down, bruises if not','champ'],
 armoury:['The armourer here will tell you what is wrong with your company\'s kit before you have dismounted.','Let the armourer at your company','gold. Straps mended, edges seen to: morale','mor'],
 table:['The hall keeps an open table, and a seat at it says a good deal about where you stand.','Talk your way to the high table','Charm. A meal, four days of food, and a company that feels noticed','table'],
 chapel:['A chapel is cut into the rock under the keep, cold in summer and quiet always.','Keep a vigil in the chapel','Half a day. A fifth of your health back','heal'],
 stables:['The stables are finer than the hall, and the grooms know it.','Have the grooms see to the mounts','gold. Your company rides faster for three days','speed'],
 watch:['From the watchtower you can see two days\' ride in every direction, and the watch misses nothing.','Ask the watch what they have seen','gold. Who is on the roads near here, and how many','watch']};
const casKind=s=>Object.keys(CAS_KIND)[twnHash('cas|'+s.id+'|'+S.seed)%6],casCost=k=>Math.round(({mor:12,speed:12,watch:6})[CAS_KIND[k][3]]*GM[S.p.tier-1])||0;
const casPct=(s,k)=>{const m=me(),g=sst(s.id).gar||30;return k==='champ'?outPct(18+outStat(m,'str')*9-g*.35):outPct(22+outStat(m,'cha')*9+(S.p.fh[(siteFac(s)||{}).id]||0)*.5-g*.2)};
function casWhy(s){const k=casKind(s),e=CAS_KIND[k][3],st=sst(s.id),p=S.p,m=me(),f=siteFac(s);if(f&&(p.fh[f.id]||0)<=-20)return'The gate guard knows your face';if(st.siege)return'Not during a siege';if(!twnWeek(st,'casD'))return'Once a week';if(m.gold<casCost(k))return'You cannot pay';if(e==='heal'&&m.hp>=m.mhp)return'You are not hurt';return''}
siteRule(function siteCastle(sh,r){const s=site(sh.id);if(!s||s.kind!=='castle'||(sh.t&&sh.t!=='')||!r||typeof r[1]!=='string')return r;const k=casKind(s),d=CAS_KIND[k],e=d[3],why=casWhy(s),c=casCost(k),f=siteFac(s),base=f&&CULT[cultOf(f)]?.[1],pc=e==='champ'||e==='table'?casPct(s,e):0;
 if(r[0]===s.n&&r[1].includes('data-a="sgo"'))twnPaint(r,'castle-'+k);
 const line=`<p>${d[0]}${base&&TR[base]?` The garrison is drawn from the ${esc(CULT[cultOf(f)][0])} levies.`:''}</p>`,card=`<h3>Only in ${esc(s.n)}</h3>${b(`${d[1]}<small>${c?c+' ':''}${d[2]}${pc?`. Your chance: ${pc}%`:''}${why?'. '+why:''}</small>`,'cas','go','choice',why?'disabled':'')}`;
 const i=r[1].indexOf('</p>');if(i<0)return r;const j=r[1].indexOf('<h3>Here now</h3>');r[1]=r[1].slice(0,i+4)+line+(j>i?r[1].slice(i+4,j)+card+r[1].slice(j):r[1].slice(i+4)+card);return r});
A.cas=function(){const cp=S.camp,s=site(cp.pp.in),p=S.p,m=me();if(!s||s.kind!=='castle'||busy()||casWhy(s))return;const k=casKind(s),e=CAS_KIND[k][3],st=sst(s.id),c=casCost(k);m.gold-=c;st.casD=cp.d;let t='',kind='up';
 if(e==='champ'){if(rnd()*100<casPct(s,e)){m.fame+=Math.round(6*GM[p.tier-1]);t='The champion goes down in the dust and the whole yard goes quiet, then loud. Renown.'}else{m.hp=Math.max(1,m.hp-m.mhp*.2);kind='bad';t='You get up more slowly than you went down. The yard is kind about it, which is worse.'}}
 else if(e==='mor'){p.mor=Math.min(100,p.mor+8);t='The company rides out looking like one.'}
 else if(e==='table'){if(rnd()*100<casPct(s,e)){p.food+=4;p.mor=Math.min(100,p.mor+6);t='A place near the salt, and the company fed from the lord\'s kitchen.'}else{kind='bad';t='You are shown, politely, to the lower hall.'}}
 else if(e==='heal'){if(typeof passNow==='function')passNow(.5);m.hp=Math.min(m.mhp,m.hp+m.mhp*.2);t='Half a day on cold stone, and you come up mended.'}
 else if(e==='speed'){p.vilFast=cp.d+3;t='Every mount groomed and shod. The company will ride faster for a few days.'}
 else if(e==='watch'){const L=parties().filter(q=>(q.k==='bandit'||q.k==='mon')&&Math.hypot(q.x-s.x,q.y-s.y)<70).sort((a,b2)=>Math.hypot(a.x-s.x,a.y-s.y)-Math.hypot(b2.x-s.x,b2.y-s.y)).slice(0,3),dir=q=>{const dx=q.x-s.x,dy=q.y-s.y;return Math.abs(dx)>Math.abs(dy)?(dx>0?'east':'west'):(dy>0?'south':'north')};
  t=L.length?'The watch has seen: '+L.map(q=>`${q.name||'a band'}, about ${stN(q.tr)}, to the ${dir(q)}`).join('; ')+'.':'The watch has seen nothing on the roads worth the telling.'}
 if(kind==='up')sfx('town.castle.'+k,'coin');else sfx('bad');note(t,kind);UI.toast(t);keepSheet()};

/* ---------- a word at the town gate for a new life (cycle 72) ---------- */
siteRule(function siteNewHere(sh,r){const s=site(sh.id),p=S.p;if(!s||s.kind!=='town'||(sh.t&&sh.t!=='')||!r||typeof r[1]!=='string'||META.set.tips===false||p.tier>1||p.tr.length||p.n.quests||p.jobSeen)return r;
 const i=r[1].indexOf('<p>');if(i<0)return r;r[1]=r[1].slice(0,i)+'<p class="newhere"><strong>New here?</strong> The job board pays, and its first posting suits you. The tavern hires swords. The market feeds them.</p>'+r[1].slice(i);return r});

const outStat=(c,k)=>Math.sqrt(Math.max(1,(c&&c.stats&&c.stats[k])||1)),outPct=x=>Math.round(clamp(x,5,90)),
 outCharm=q=>{const c=C(q.lead),m=me();return outPct(100*outStat(m,'cha')/(outStat(m,'cha')+outStat(c,'wit'))+clamp(rel(m,c).v/4,-10,10)+wayK('talk'))},
 outSlip=q=>{const c=q.lead&&C(q.lead),m=me(),a=outStat(m,'agi');return outPct(100*a/(a+(c?outStat(c,'agi'):a))-Math.max(0,troopN()-10)*.4+(S.p.thief?15:0)+(S.p.cls==='shadow'?10:0)+wayK('slip'))},
 outNight=q=>{const m=me(),S6=['str','agi','mag','wit','cha'].reduce((s,k)=>s+outStat(m,k),0)/5;return outPct(42*outStat(m,'agi')/S6-stN(q.tr)*.8+(S.p.thief?15:0)+(S.p.cls==='shadow'?10:0)+wayK('slip'))},
 /* D-29: talking down a band with no lord. Charm against how sure of themselves they are, which grows with their numbers; hard for a new life (about one in four against seven looters at charm 15) */outBand=q=>{const a=outStat(me(),'cha');return outPct(100*a/(a+Math.sqrt(60+stN(q.tr)*15))+wayK('talk'))},
 outFine=()=>Math.round(me().gold*.25),outCrush=q=>fightRate(q)<=.5;
{const v0=encV;encV=function(){let h=v0();const cp=S.camp,e=cp.enc,q=e&&e.k==='party'&&cp.parties[e.id];if(!q||!h)return h;const lead=q.k==='lord'&&C(q.lead),ch=(t,s,a,c='')=>b(`${t}<small>${s}</small>`,'enc',a,'choice '+c);let add='';
  /* cycle 110: bandits and other leaderless hunters can be slipped too; talking needs someone to talk to */if(hostile(q)&&e.caught&&!lead)add+=ch('Talk your way out',`Charm against ${stN(q.tr)} of them: ${outBand(q)}% they let you walk. If not, it is a fight`,'otalk')+ch('Slip away in the dark',`Agility: ${outSlip(q)}% ${troopN()?'all of you get':'you get'} clear. If not, they are on you`,'oslip');
  if(hostile(q)&&lead&&e.caught){add+=ch('Talk your way out',`Charm against ${esc(lead.name.split(' ')[0])}'s wit: ${outCharm(q)}% they let you ride on. If not, it is a fight`,'ocharm')+ch('Slip away in the dark',`Agility: ${outSlip(q)}% all of you get clear. If not, they are on you`,'oslip');
   if(outCrush(q))add+=ch('Confess and surrender',`Name what you did and lay down your sword. A fine of ${outFine()} gold; your company keeps its arms; the matter is closed`,'oconfess')}
  else if(!hostile(q)&&q.k==='caravan')add+=ch('Rob it by night',`Agility against ${stN(q.tr)} guards: ${outNight(q)}% you take the strongbox and nobody knows who. If not, the guards are on you and the ${esc(F(q.fac)?.name||'owners')} will know`,'onight','bad');
  return add?h.replace(/<\/div>$/,add+'</div>'):h};
 const e0=A.enc;A.enc=function(a){const cp=S.camp,e=cp.enc,p=S.p,m=me(),q=e&&e.k==='party'&&cp.parties[e.id];if(!q||!/^o(charm|slip|confess|night|talk)$/.test(a))return e0.apply(this,arguments);
  const lead=q.k==='lord'&&C(q.lead),name=lead?lead.name:pName(q),out=d=>{cp.enc=null;q.cool=cp.t+d;q.chase=null;q.hunt=0;q.path=null;draw()},roll=pc=>rnd()*100<pc;
  if(a==='ocharm'){const pc=outCharm(q);if(roll(pc)){bond(m,lead,3);note(`${name} hears you out, and somewhere in it stops wanting to hang you. "Ride on. Do not make me regret it." (${pc}% chance)`,'up');return out(8)}
   note(`${name} lets you finish, and smiles, and draws. (${pc}% chance)`,'bad');p.mor=Math.max(0,p.mor-5);return fightParty(q)}
  if(a==='otalk'){const pc=outBand(q);if(roll(pc)){note(`You talk, and keep talking, and somewhere in it ${name} decide you are more trouble than your purse is worth. (${pc}% chance)`,'up');return out(6)}
   note(`${name} hear you out. Then one of them laughs, and that is the end of the talking. (${pc}% chance)`,'bad');p.mor=Math.max(0,p.mor-5);return fightParty(q)}
  if(a==='oslip'){const pc=outSlip(q);if(roll(pc)){note(`You go out through their pickets a few at a time. By morning ${name} is searching an empty camp. (${pc}% chance)`,'up');return out(5)}
   note(`A horse screams, a torch comes up, and ${name}'s line is already moving. (${pc}% chance)`,'bad');p.mor=Math.max(0,p.mor-5);return fightParty(q)}
  if(a==='oconfess'){const g=outFine(),f=F(q.fac);m.gold-=g;q.gold=(q.gold||0)+g;if(f){p.fh[f.id]=Math.max(p.fh[f.id]||0,-20);for(const z of parties())if(z.fac===f.id)z.hunt=0}m.fame=Math.max(0,m.fame-2);p.mor=Math.max(0,p.mor-8);
   note(`You name what you did and put your sword on the ground. ${name} has the fine counted, ${g} gold, and gives the sword back hilt first.${f?` The ${f.name} will not hunt you, and its gates are open again.`:''}`,'');res('Confessed',`${name} could have had you in irons. "You came to me," ${lead?sub(lead)[0]:'they'} says. "That counts once."`,`Gold -${g} · Renown -2${f?` · The ${f.name} no longer hunts you`:''}`);return out(10)}
  if(a==='onight'){const pc=outNight(q),f=F(q.fac);if(roll(pc)){const g=Math.max(20,Math.round((q.gold||0)*.6+stN(q.tr)*6));m.gold+=g;q.gold=Math.max(0,(q.gold||0)-g);m.karma-=3;p.robbed=(p.robbed||0)+1;p.n.night=(p.n.night||0)+1;if(p.thJob&&p.thJob.until>S.camp.d&&q.fac===p.thJob.fac){m.gold+=p.thJob.pay;p.n.jobs=(p.n.jobs||0)+1;(p.thDone=p.thDone||{})[p.thJob.key]=1;note(`The marked caravan never arrives. The guild pays ${p.thJob.pay} gold.`,'up');p.thJob=null}
    note(`In the morning the master finds the strongbox open and nobody to blame. (${pc}% chance)`,'up');res('By night',`You were in and out between two turns of the watch.`,`Gold +${g}`);return out(8)}
   note(`A guard's lantern finds you with your hand on the box. (${pc}% chance)`,'bad');p.robbed=(p.robbed||0)+1;return fightParty(q)}}}
/* the thieves' guild: a back room in any town's tavern, once you have robbed someone */
/* D-34: work from the back room. Each town's guild has one or two jobs a season (more with standing in the guild), each against someone or somewhere real,
   each a stated chance from the hero's stats. lift: Agility against the mark's Wit. spring: Agility and Wit against a keep's garrison. vanish: a marked realm's caravan,
   robbed by night on the road before the season ends, pays a bounty on top. */
const TH_RANK=['a new hand','a known hand','a knife of the guild','a shadow of the guild'],thRank=()=>{const j=(S.p.n&&S.p.n.jobs)||0;return j>=10?3:j>=5?2:j>=2?1:0},thSeason=()=>Math.floor((S.camp?S.camp.d:0)/28);
function thJobs(s){const p=S.p,m=me(),sn=thSeason(),r=mulberry((S.seed^(sn*7919)^[...String(s.id)].reduce((h,ch)=>h*31+ch.charCodeAt(0)|0,7))>>>0),T=p.tier-1,fam=p.fam||[],out=[],bonus=thRank()*5+wayK('slip');
 const marks=adults().filter(c=>c.id!==m.id&&c.loc===s.reg&&!fam.includes(c.id)&&!p.party.includes(c.id)&&(c.gold||0)>=40).sort((a,b)=>(b.gold||0)-(a.gold||0)).slice(0,4),mk=marks.length?marks[Math.floor(r()*marks.length)]:null;
 if(mk){const pc=outPct(100*outStat(m,'agi')/(outStat(m,'agi')+outStat(mk,'wit'))+bonus),pay=Math.round(clamp((mk.gold||0)*.3,30,600));out.push({k:'lift',who:mk.id,pc,pay,t:`Lift the strongbox of ${mk.name}`,d:`Agility against ${sub(mk)[2]} Wit: ${pc}% you are in and out. ${pay} gold. If not, ${sub(mk)[0]} knows your face and the watch fines you`})}
 const keeps=campSites().filter(k=>k.kind==='castle'&&siteFac(k)&&siteFac(k).id!==(siteFac(s)||{}).id&&siteFac(k).id!==m.fac),kp=keeps.length?keeps[Math.floor(r()*keeps.length)]:null,pris=adults().filter(c=>c.id!==m.id&&!isLeader(c)&&!fam.includes(c.id)&&!p.party.includes(c.id)&&c.fac!==(kp&&siteFac(kp).id)),pr=pris.length?pris[Math.floor(r()*pris.length)]:null;
 if(kp&&pr){const x=(outStat(m,'agi')+outStat(m,'wit'))/2,gar=Math.max(10,sst(kp.id).gar||40),pc=outPct(100*x/(x+Math.sqrt(gar)*1.6)+bonus),pay=Math.round(140*GM[T]**.5);out.push({k:'spring',who:pr.id,keep:kp.id,pc,pay,t:`Get ${pr.name} out of ${kp.n}`,d:`Agility and Wit against a garrison of ${gar}: ${pc}%. ${pay} gold from the guild, and ${pr.name.split(' ')[0]} will owe you. If not, the ${siteFac(kp).name} learns who tried, and bail is 40 gold`})}
 const facs=Object.values(S.facs).filter(f=>lands(f)&&f.id!==m.fac&&f.id!==(siteFac(s)||{}).id),vf=facs.length?facs[Math.floor(r()*facs.length)]:null;
 if(vf){const pay=Math.round(120*GM[T]**.5*(thRank()>=3?1.5:1));out.push({k:'vanish',fac:vf.id,pc:0,pay,t:`A ${vf.name} caravan should not arrive`,d:`Find one on the road and rob it by night before the season turns. ${pay} gold on top of what is in the box`})}
 return out.slice(0,1+(thRank()>=1?1:0)+(thRank()>=3?1:0)).map((j,i)=>({...j,key:s.id+':'+sn+':'+j.k}))}
function thDo(s,i){const p=S.p,m=me(),j=thJobs(s)[i];if(!j||busy())return;p.thDone=p.thDone||{};if(p.thDone[j.key])return;const w=C(j.who),fin=(ok,t,n)=>{p.thDone[j.key]=ok?1:2;if(ok){p.n.jobs=(p.n.jobs||0)+1}UI.sheets=[];res(ok?'The guild is pleased':'It went wrong',t,n);draw()};
 if(j.k==='vanish'){p.thJob={fac:j.fac,until:(thSeason()+1)*28,pay:j.pay,key:j.key};p.thDone[j.key]=3;note(`The guild marks a ${F(j.fac).name} caravan for you. It pays ${j.pay} gold if one is robbed by night before the season turns.`,'up');UI.toast('Job taken');return draw()}
 const ok=Math.random()*100<j.pc;
 if(j.k==='lift'){if(ok){const g=Math.min(j.pay,w.gold||j.pay);w.gold=Math.max(0,(w.gold||0)-g);m.gold+=g;m.karma-=2;return fin(1,`The box is lighter than it looked and heavier than you hoped. ${w.name} will count twice tomorrow and blame the servants.`,`Gold +${g} · ${j.pc}% chance`)}
  bond(m,w,-15);const fine=Math.min(m.gold,30);m.gold-=fine;return fin(0,`A dog, a lamp, and ${w.name} at the head of the stairs. You talk your way down to a fine, and ${sub(w)[0]} will not forget which face it was.`,`Gold -${fine} · ${w.name.split(' ')[0]} thinks less of you · ${j.pc}% chance`)}
 const kp=site(j.keep),f=siteFac(kp);if(ok){m.gold+=j.pay;w.owe=(w.owe||0)+2;bond(m,w,25);return fin(1,`A laundry cart, a sergeant who was paid to look at the wall, and ${w.name} blinking at the first daylight in a month. "Whoever you are," ${sub(w)[0]} says, "I will not forget this."`,`Gold +${j.pay} · ${w.name.split(' ')[0]} owes you · ${j.pc}% chance`)}
 if(f)angerFac(f.id,15);const bail=Math.min(m.gold,40);m.gold-=bail;return fin(0,`The cart was searched. You spend a night in the gatehouse of ${kp.n} and the guild pays most of what it takes to get you out. Most.`,`Gold -${bail} · the ${f?f.name:'keep'} is angered · ${j.pc}% chance`)}
{siteRule(function siteBackRoom(sh,r){if(r&&sh.t==='tavern'&&typeof r[1]==='string'){const s=site(sh.id),p=S.p,m=me();if(s&&townOf(s)&&((p.robbed||0)>0||p.thief))r[1]+=p.thief?`<h3>The back room <small>${TH_RANK[thRank()]}, ${(p.n.jobs||0)} job${(p.n.jobs||0)===1?'':'s'} done</small></h3><p class="dim">Guild: fifteen more in a hundred when you slip away or rob by night. Standing in the guild adds five in a hundred to its jobs for each step, and more work is offered.</p>${thJobs(s).map((j,i)=>{const d=(p.thDone||{})[j.key];return b(`${esc(j.t)}<small>${d===1?'Done.':d===2?'Tried, and failed. The guild will have something else next season.':d===3?'Taken. '+esc(j.d):esc(j.d)}</small>`,'site','tjob:'+i,'choice',d?'disabled':'')}).join('')||'<p class="dim">Nothing on the table this season.</p>'}${p.thJob&&p.thJob.until>S.camp.d?`<p class="dim">Marked: a ${esc(F(p.thJob.fac)?.name||'')} caravan, ${Math.ceil(p.thJob.until-S.camp.d)} days left.</p>`:''}`:`<h3>The back room</h3>${b(`Join the thieves' guild<b>120 gold</b><small>Somebody heard about the caravan. Fifteen more in a hundred when you slip away from a pursuer or rob by night</small>`,'site','thief','choice',m.gold<120?'disabled':'')}`}return r});
 const a0=siteAct;siteAct=function(x){if(String(x).startsWith('tjob:')){const s=site(S.camp.pp.in);if(s&&S.p.thief)thDo(s,+x.split(':')[1]);return}if(x==='thief'){const p=S.p,m=me();if(p.thief||m.gold<120||!((p.robbed||0)>0))return;m.gold-=120;p.thief=1;note(`A door you had taken for a cupboard opens. You are shown a sign, a name not to use, and where the guild drinks in every town.`,'up');return draw()}return a0.apply(this,arguments)}}
