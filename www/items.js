'use strict';
/* ---------- items: kinds, rarities, relics, and how they are found ----------
   Loaded after skills.js.
   Common, Fine, Rare and Epic gear is made at random and comes from shops, loot and gates. Its power follows the stage of
   the game it was found in, so better pieces keep turning up.
   Legendary and Mythic pieces are relics: each exists once, has a name and a gift of its own, and is never sold or dropped
   at random. They come from legends (quests in several steps across the map), the depths under strong gates, the high
   floors of the Tower, the Calamity and the gods. S.relics records which have been found in this world.
   Every kind of item and every relic has an art key (itemKey) for its icon and for what it looks like when worn. */
const ITEMK={Saber:'saber',Spear:'spear',Longsword:'longsword','Twin Daggers':'daggers','War Bow':'bow',Staff:'staff',Glaive:'glaive','Iron Fan':'fan',
 Leathers:'leathers',Chainmail:'chainmail','Scale Coat':'scale','Battle Robe':'battlerobe',Plate:'plate','Shadow Wrap':'wrap',
 Ring:'ring',Amulet:'amulet',Talisman:'talisman',Bracer:'bracer',Earring:'earring','Jade Seal':'seal',
 'War Hammer':'hammer',Halberd:'halberd',Rapier:'rapier',Crossbow:'crossbow','Throwing Knives':'knives',Wand:'wand',Greataxe:'greataxe','Chain Whip':'whip',
 Gambeson:'gambeson',Brigandine:'brigandine',Lamellar:'lamellar','Pilgrim Coat':'pilgrimcoat','Hide Armour':'hide','Duelling Coat':'duelcoat',
 Brooch:'brooch',Circlet:'circlet',Charm:'charm','Prayer Beads':'beads','War Horn':'horn',Compass:'compass',Signet:'signet'},
 /* the outfit layer an armour stands in for on a portrait until it has a picture of its own */
 ARMFIT={Leathers:'tunic',Chainmail:'armor','Scale Coat':'armor','Battle Robe':'robe',Plate:'armor','Shadow Wrap':'cloak',Gambeson:'tunic',Brigandine:'armor',Lamellar:'armor','Pilgrim Coat':'robe','Hide Armour':'tunic','Duelling Coat':'cloak'},
 RSC=[1,1.5,2.1,2.8],RARE_MAX=3,
 /* the power a random piece adds: a share of what a person is usually worth at the stage of the game it was found in */
 PW_STAGE=[170,450,1300,3500,8000],PW_SHARE=[.01,.02,.035,.05];
const itemBase=it=>it?it.b||Object.keys(ITEMK).find(n=>String(it.n).endsWith(n))||'':'',itemKey=it=>it?it.rid||ITEMK[itemBase(it)]||'':'';
/* [name, slot, kind, rarity, share of your own power, gifts, marks on every blow, special, what the special does, where it is] */
const RELIC={
 oathkeeper:['Oathkeeper','w','Longsword',4,.07,{atk:.2,mor:4},['cleave'],'','','quest'],
 windreaver:['Windreaver','w','Saber',4,.07,{fast:.14,crit:.08},['twice'],'','','quest'],
 heartstring:['Heartstring','w','War Bow',4,.07,{atk:.14,crit:.1},['arc'],'','','quest'],
 ashenmantle:['The Ashen Mantle','a','Battle Robe',4,.07,{skp:.2,cdr:.12},[],'','','quest'],
 wardenplate:['Warden\'s Plate','a','Plate',4,.07,{def:.16,hp:.1,thp:.08},[],'','','quest'],
 kingsseal:['Seal of the Last King','t','Jade Seal',4,.07,{mor:8,tatk:.12,cap:8},[],'','','quest'],
 stairbrand:['Stairbrand','w','Glaive',4,.07,{atk:.16,hp:.1},[],'','','tower:30'],
 wardeneye:['The Warden\'s Eye','t','Talisman',4,.07,{skp:.18,crit:.06},[],'','','tower:50'],
 gatefang:['Gatefang','w','Spear',4,.07,{atk:.14,def:.06},['venom'],'','','deep:4'],
 hollowshroud:['The Hollow Shroud','a','Shadow Wrap',4,.07,{crit:.1,spd:.08,fast:.06},[],'','','deep:4'],
 lanternheart:['Lantern Heart','t','Amulet',4,.07,{hp:.2},['leech'],'','','deep:4'],
 worldsedge:['World\'s Edge','w','Saber',5,.11,{atk:.2,fast:.16,crit:.1},['twice','curse'],'','','quest'],
 skysplitter:['Skysplitter','w','Longsword',5,.11,{atk:.28,crit:.08},['cleave','arc'],'','','tower:75'],
 laststair:['Crown of the Last Stair','t','Earring',5,.11,{cdr:.18,skp:.18},[],'ult','You can carry one more ultimate into battle','tower:100'],
 deeproad:['Plate of the Deep Road','a','Plate',5,.11,{def:.2,hp:.18},[],'bulwark','You begin every battle behind a shield','deep:7'],
 calamityheart:['Heart of the Calamity','t','Amulet',5,.11,{hp:.25,atk:.12},[],'undying','Once in every battle, the blow that would fell you does not','cal'],
 firstsilence:['Shroud of the First Silence','a','Battle Robe',5,.11,{skp:.26,cdr:.15,def:.06},[],'','','god:1'],
 prayerspear:['The Spear That Was a Prayer','w','Spear',5,.11,{atk:.24,fast:.1},['burn','chill'],'','','god:2'],
 emptythrone:['The Empty Throne','t','Jade Seal',5,.11,{tatk:.18,thp:.18,mor:10,cap:10},[],'','','god:3']},
 RELIC_LORE={oathkeeper:'A sword that was sworn on so often the oaths wore into the steel.',windreaver:'Light as a held breath. It has never been parried twice by the same hand.',heartstring:'Strung with something that still remembers being loved.',
  ashenmantle:'Woven from what was left of a circle of mages. It is always faintly warm.',wardenplate:'The harness of the first castellan, who never once opened a gate he did not choose to.',kingsseal:'Whoever holds it is obeyed a moment before they speak.',
  stairbrand:'Left on the thirtieth landing by someone who went on without it.',wardeneye:'It blinks, slowly, when you are about to make a mistake.',gatefang:'Pulled from the jaw of something under a gate. It has not finished biting.',
  hollowshroud:'It casts no shadow, and neither do you while you wear it.',lanternheart:'A small light that drinks from every wound you make.',worldsedge:'The last thing made by the first smith. It was meant to cut the island free.',
  skysplitter:'The Tower gives it only to those who no longer need it.',laststair:'There is no floor above the hundredth. This is what is there instead.',deeproad:'Forged by the gate itself, for the one who walked all the way down.',
  calamityheart:'It beats once a day. You have learned not to count.',firstsilence:'A god wore this before there were words to pray with.',prayerspear:'Every prayer ever aimed at heaven, sharpened.',emptythrone:'A seal for a seat nobody is left to fill.'},
 PROCN={burn:'your blows set them alight',arc:'your blows leap to a second foe',twice:'you often strike twice',leech:'your blows heal you',chill:'your blows freeze them in place',cleave:'your blows cut through to those nearby',venom:'your blows poison',curse:'your blows curse them'};
const relicOf=it=>it&&it.rid&&RELIC[it.rid]?RELIC[it.rid]:null,relicsWorn=()=>S&&S.p?Object.values(S.p.eq).map(relicOf).filter(Boolean):[],relicsOn=c=>Object.values(eqOf(c)||{}).map(relicOf).filter(Boolean),relicFx=k=>relicsWorn().some(R=>R[7]===k),
 relicHad=id=>!!(S.relics||(S.relics={}))[id],mkRelic=id=>{const R=RELIC[id];return{k:'eq',slot:R[1],r:R[3],n:R[0],b:R[2],rid:id,pw:0,pp:R[4],v:0}};
function relicText(id){const R=RELIC[id],t=[modText(R[5])];if(R[6].length)t.push(cap(R[6].map(p=>PROCN[p]).join(', and ')));if(R[8])t.push(R[8]);return t.join('. ')}
/* hand a relic to the player; a second copy can never exist, so an Epic piece of the same kind stands in */
function grantRelic(id,why){const R=RELIC[id];if(!R||!S.p)return null;if(relicHad(id)){const it=addItem(mkItem(3,R[1]));UI.toast('Gained '+it.n);return it}
 S.relics[id]=1;const it=mkRelic(id);S.p.inv.push(it);note(`${R[0]} is yours. ${why||''}`.trim(),'up');say(`${me().name} now carries ${R[0]}, a ${RAR[R[3]].toLowerCase()} relic.`,2,[S.me],'power');sfx('big');buzz(60);UI.toast(`${RAR[R[3]]} relic: ${R[0]}`);return it}
/* ---------- numbers ---------- */
{const m0=mkItem;mkItem=function(r,slot){const it=m0(Math.min(Math.round(r),RARE_MAX),slot),T=S&&S.p?S.p.tier-1:0;it.b=itemBase(it);it.pw=Math.max(1,Math.round(PW_STAGE[T]*PW_SHARE[it.r]*(.85+rnd()*.3)));it.v=Math.round(it.v*GM[T]);return it}}
itemFx=function(it){const o={};if(!it||it.k!=='eq')return o;const R=relicOf(it);if(R)return Object.assign(o,R[5]);const f=IFX[itemBase(it)];if(!f)return o;const s=RSC[Math.min(it.r||0,RARE_MAX)];for(const k in f)o[k]=f[k]*(f[k]<0?1:s);return o};
const itemPw=it=>it.pp?Math.round(basePower(gearWho())*it.pp):it.pw,
 itemLine=it=>{const R=relicOf(it),fx=R?relicText(it.rid):itemFxText(it);return`${RAR[it.r]} ${SLOT[it.slot].toLowerCase()}${R?' · relic':''}, power +${num(itemPw(it))}${it.tmp?', tempered':''}${fx?'. '+fx:''}`};
{const s0=sell;sell=function(i){const it=S.p.inv[i];if(it&&it.rid)return UI.toast('Nobody alive could pay what this is worth');s0(i)}}
/* ---------- companions wear gear too ----------
   Each of the three in your party has the same three slots. A piece does for them what it does for you: its power, its
   gifts to the bearer, and a relic's marks and specials. Gifts to the whole company (soldiers, morale, company size) and
   the extra ultimate only work on you. When someone leaves the party, or dies, their gear comes back to the pack. */
const gearWho=()=>{const p=S.p,c=p&&UI.gearWho&&p.party.includes(UI.gearWho)?C(UI.gearWho):null;return c&&c.alive?c:me()},gearEq=()=>eqOf(gearWho())||S.p.eq,
 gearTabs=()=>{const p=S.p,P=p.party.map(C).filter(c=>c&&c.alive),w=gearWho();return P.length?`<div class="seg" style="margin-top:6px">${[me(),...P].map(c=>b(c===me()?'You':esc(c.name.split(' ')[0]),'gearwho',c===me()?'':c.id,c===w?'on':'')).join('')}</div><p class="dim" style="margin:4px 0 0">${w===me()?'Choose a companion to dress them from your pack.':`${esc(w.name)}, power ${num(power(w))}. What they wear comes back to you if they leave or fall.`}</p>`:''};
function pieceMods(c){const o={},e=eqOf(c);if(e)for(const k in e){const f=itemFx(e[k]);for(const j in f)o[j]=(o[j]||0)+f[j]}return o}
function gearHome(){const p=S.p;if(!p||!S.chars)return;for(const id in S.chars){const c=S.chars[id];if(!c.eq||c.id===S.me)continue;if(c.alive&&p.party.includes(c.id))continue;const back=Object.values(c.eq).filter(Boolean);delete c.eq;if(back.length){p.inv.push(...back);note(`You take back what ${c.name} carried.`)}}}
equip=function(i){const p=S.p,it=p.inv[i];if(!it||it.k!=='eq')return;const e=gearEq(),old=e[it.slot];e[it.slot]=it;p.inv.splice(i,1);if(old)p.inv.push(old);sfx('tap');PART.cache.clear();prog()};
A.unequip=function(s){const e=gearEq();if(e[s]){S.p.inv.push(e[s]);e[s]=null;PART.cache.clear()}keepSheet()};A.gearwho=function(id){UI.gearWho=id||null;keepSheet()};
/* gear and relics act in battle through the figure of whoever wears them */
{const h0=heroUnit;heroUnit=function(c,team){const u=h0(c,team);if(!u.me&&c.eq&&eqOf(c)){const M=pieceMods(c);u.mhp=Math.round(u.mhp*(1+(M.hp||0)));u.hp=u.mhp;u.atk*=1+(M.atk||0);u.def=Math.min(.7,(u.def||0)+(M.def||0));u.spd*=1+(M.spd||0);u.iv*=1-Math.min(.4,M.fast||0);u.crit=(u.crit||0)+(M.crit||0);u.skp=1+(M.skp||0);u.cdr=1-Math.min(.4,M.cdr||0)}
  if(u.me||c.eq){const W=relicsOn(c);u.proc=[...new Set([...(u.proc||[]),...W.flatMap(R=>R[6])])];u.undying=W.some(R=>R[7]==='undying');u.bulwark=W.some(R=>R[7]==='bulwark')}return u};
 const a0=btAdd;btAdd=function(u){const r=a0(u);if(u.bulwark)u.sh=5;return r};
 const d0=btDown;btDown=function(t,by){if(t.undying&&!t.undid){t.undid=1;t.hp=t.mhp*.4;t.sh=Math.max(t.sh||0,3);btSay(t.me?'The Heart beats once. You are still standing.':`The Heart beats once. ${t.name||'Your companion'} is still standing.`);BT.fx.push({k:'r',x:t.x,y:t.y,t:.7,c:'#ff5f6d',R:60});return}d0(t,by)}}
/* ---------- pictures: an icon for every item and skill, drawn in code until a file exists ---------- */
const ICO_W='M5 19l2 0 9-9 1-5-5 1-9 9zM4 20l3-3',ICO_A='M12 3l7 3v6c0 4-3 7-7 9-4-2-7-5-7-9V6z',ICO_T='M12 8a6 6 0 1 0 .01 0zM9 5l3-3 3 3-3 3z';
function icoBox(url,svg,col,sz){return`<span class="tico" style="float:left;margin:2px 9px 2px 0;width:${sz||40}px;height:${sz||40}px;border-color:${col};${url?`background-image:url(${url})`:'background:#241a10'}">${url?'':svg}</span>`}
function itemIcon(it,sz){if(!it||it.k!=='eq')return'';const col=RARC[it.r]||RARC[0],k=itemKey(it),url=(k&&(artUrl('item/'+k)||(it.rid&&artUrl('item/'+ITEMK[itemBase(it)]))))||'';
 return icoBox(url,`<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="${{w:ICO_W,a:ICO_A,t:ICO_T}[it.slot]}" fill="none" stroke="${col}" stroke-width="1.6" stroke-linejoin="round"/></svg>`,col,sz)}
const skElem=id=>Object.keys(ELEM).find(e=>ELEM[e][3].flat().includes(id))||'';
function skIcon(id,sz){const k=SK[id];if(!k)return'';const el=skElem(id),col=el?ELEM[el][1]:'#b9b0a8',sup=skCat(id)==='sup';
 return icoBox(artUrl('skill/'+id),`<svg viewBox="0 0 24 24" width="100%" height="100%">${sup?`<circle cx="12" cy="12" r="7" fill="none" stroke="${col}" stroke-width="1.6"/><path d="M12 8v8M8 12h8" stroke="${col}" stroke-width="1.6"/>`:`<path d="M12 3l2.5 6.5L21 12l-6.5 2.5L12 21l-2.5-6.5L3 12l6.5-2.5z" fill="none" stroke="${col}" stroke-width="1.6" stroke-linejoin="round"/>`}</svg>`,col,sz)}
/* what the player's gear looks like when worn: the outfit an armour stands in for, and the art keys of each piece, most particular first */
function gearLook(c){const e=eqOf(c);if(!e||c.id!==S.me&&!c.eq)return null;const keys=it=>it?[...new Set([it.rid,ITEMK[itemBase(it)]].filter(Boolean))]:null,a=e.a&&itemBase(e.a);
 return e.w||e.a||e.t?{fit:a&&ARMFIT[a]||null,fitKeys:keys(e.a),wpn:keys(e.w),trk:keys(e.t)}:null}
{const f0=face;face=function(c){const G=gearLook(c);if(!G||!G.fit||G.fit===c.look.fit)return f0(c);const L=c.look;try{c.look=Object.assign({},L,{fit:G.fit});return f0(c)}finally{c.look=L}}}
/* ---------- where relics are: the Tower, the Calamity, the gods ---------- */
function relicSweep(){const p=S.p;if(!p||!me())return;const due=[];for(const id in RELIC){const[k,n]=RELIC[id][9].split(':');if(relicHad(id))continue;
  if((k==='tower'&&(p.tower||0)>=+n)||(k==='cal'&&p.slain>0)||(k==='god'&&(p.gods||0)>=+n))due.push([id,k==='tower'?`The Tower lays it on the landing of floor ${n}.`:k==='cal'?'It was still beating when you cut it out.':'It lies where the god fell.'])}
 for(const[id,why]of due)grantRelic(id,why)}
{const p0=prog;prog=function(){p0();try{if(S&&S.p&&me()){gearHome();if(!S.p.battle)relicSweep()}}catch(e){console.warn(e)}}}
/* ---------- the depths: below the lord of a strong gate ---------- */
const DEEP_RANK=4,deepPool=r=>Object.keys(RELIC).filter(id=>{const[k,n]=RELIC[id][9].split(':');return k==='deep'&&r.rank>=+n&&!relicHad(id)}).sort((a,z)=>RELIC[z][3]-RELIC[a][3]);
{const c0=cont;cont=function(){const p=S.p,r=p.run;if(r&&r.kind==='gate'&&r.done&&!p.battle&&r.rank>=DEEP_RANK&&!r.asked){r.asked=1;p.result=null;r.cur={t:'depths',mon:['the dark','beast']};return prog()}c0()};
 const n0=nextRoom;nextRoom=function(){const r=S.p.run;if(r&&r.deep&&r.room>=r.rooms){r.room++;r.cur={t:'boss',mon:['the Heart of the Gate','demon'],heart:1};return}n0()};
 const a0=roomAct;roomAct=function(a){const p=S.p,r=p.run;if(!r)return;if(a==='seal')return finishRun(true);
  if(a==='descend'){r.deep=1;r.done=false;r.rooms+=3;r.base*=1.4;r.name='the depths of the '+r.name;note('You go down past the place where the gate should have ended.','up');return nextRoom()}
  if(a==='leave'&&r.deep)return finishRun(true);a0(a)};
 const f0=finishRun;finishRun=function(clear){const r=S.p.run,won=r&&r.deep&&r.done&&clear,id=won&&deepPool(r)[0];f0(clear);if(won){S.p.n.depths=(S.p.n.depths||0)+1;if(id)grantRelic(id,'It was the only thing left where the Heart had been.');else{const it=addItem(mkItem(3));UI.toast('Gained '+it.n)}}}}
/* ---------- legends: quests in several steps, each ending in a relic ----------
   A step happens at a place on the map. [where, title, text, kind, a, b]
   kinds: talk; test (stat, difficulty); pay (gold at tier one); battle (band kind, strength against yours, captain); duel (name, art, power against yours) */
const LEGEND={
 oathkeeper:{n:'The Oath Under the Hill',tier:2,hint:'Old soldiers in village taverns still drink to a sword nobody has seen.',steps:[
  ['village','The last of the company','An old man mends nets by the well. He was a boy when the company marched under the hill, and he is the only one who came back. He will not speak of it to someone who looks like a grave robber.','test','cha',1],
  ['castle','The muster roll','The names are in a castle archive, on a roll the clerks would rather nobody read. It lists every man who swore, and where the swearing was done.','test','wit',1.15],
  ['village','Those who dig','You are not the first to find the hill. A band of tomb breakers has the barrow half open, and they do not mean to share it.','battle','forest',1.05,'the Barrow Breaker'],
  ['village','The one who kept it','At the end of the barrow a figure in rusted harness stands with both hands on the hilt. It has been keeping its oath for two hundred years. It will not hand the sword to anyone who cannot take it.','duel','the Oathbound','wraith',1.15]]},
 windreaver:{n:'The Race Nobody Won',tier:2,hint:'Couriers swear a blade once outran the wind along the coast road.',steps:[
  ['town','A debt of honour','A fencing master in the town has the hilt and nothing else. She will tell you where the blade went, for a price, and the price is that you cover what she lost betting on it.','pay',260],
  ['village','The coast road','The blade was thrown from a cliff during a race. The path down is a goat track in a gale, and the tide is coming in.','test','agi',1.15],
  ['town','Wreckers','The people who live off that shore found it first. They have sold a great many things that washed up, and buried the owners of most of them.','battle','sea',1.1,'the Wrecker King'],
  ['town','The race, again','Hilt and blade together, the sword wakes, and so does what has waited inside it. The wind that lost the race wants it run again.','duel','the Gale That Lost','wraith',1.2]]},
 heartstring:{n:'The Unstrung Bow',tier:3,hint:'A hunter\'s song has one verse too many, and the last verse is directions.',steps:[
  ['village','The last verse','A grandmother knows the whole song. She will sing it once, for someone who can sit still that long and catch what it means.','test','wit',1.1],
  ['castle','The widower','The lord who owns the bow has kept it unstrung in his hall for thirty years. He will not sell it. He might be talked into lending it to someone who would finish what his wife began.','test','cha',1.25],
  ['village','The hunt she began','The beast she was hunting when she died still keeps the high wood, and it has gathered a pack since.','battle','gate',1.15,'the Old Stag-Eater'],
  ['village','String it','A bow like this is strung with something given up. It asks you for an answer, and it asks with teeth.','duel','the Bow\'s Shadow','beast',1.25]]},
 ashenmantle:{n:'The Circle That Burned',tier:3,hint:'Mages lower their voices when they pass a certain ruin.',steps:[
  ['town','The survivor','One apprentice walked out of the fire. He is an old drunk now, in a town that does not know his name, and he sells what he remembers a cup at a time.','pay',420],
  ['castle','The sealed wing','The circle\'s tower was built into a castle wall and bricked shut. The ward on the door is still awake and still angry.','test','mag',1.25],
  ['castle','What the fire left','The things that came through when the circle fell never went back. They have been waiting behind the bricks.','battle','gate',1.2,'the Cinder Shepherd'],
  ['castle','The mantle','It hangs in the air where the archmage died, and something that is partly her is still wearing it.','duel','the Ashen Archmage','wraith',1.3]]},
 wardenplate:{n:'The Gate That Never Opened',tier:3,hint:'A castle on the border has never fallen, and its garrison will not say why.',steps:[
  ['castle','The standing watch','The garrison keeps a watch at a door inside the keep, not on the walls. To learn why, you must first stand it with them, all night, in full harness.','test','str',1.2],
  ['town','The armourer\'s heirs','The plate was broken into pieces and pawned by a desperate castellan. The family that holds the pledges will part with them for what was owed, and the interest.','pay',700],
  ['castle','The siege that never ended','Wearing the first pieces, you can see them: the host that besieged this place three hundred years ago, still camped below, still waiting for the gate to open.','battle','gate',1.25,'the Patient General'],
  ['castle','The first castellan','The last piece is the helm, and the first castellan is still in it. He will open his gate for one person: whoever can make him.','duel','the First Castellan','golem',1.3]]},
 kingsseal:{n:'The King Without a Grave',tier:4,hint:'Every realm on the island claims descent from a king whose tomb has never been found.',steps:[
  ['town','The forger','A forger made a living copying the seal, which means she once held the real one. She is in a town jail under another name, and getting to her takes a silver tongue or a great deal of silver.','test','cha',1.3],
  ['castle','Three false tombs','There are three tombs, and each great house swears by its own. The true one is none of them. The proof is in the stonework, for someone who can read masons\' marks.','test','wit',1.35],
  ['village','The king\'s own guard','His household swore to keep his rest. Their descendants still farm the valley, still drill at dawn, and still take the oath seriously.','battle','peak',1.3,'the Hereditary Captain'],
  ['village','An audience','He sits where they left him, the seal on his finger, and he opens his eyes. He would like to know by what right you command anyone.','duel','the King Without a Grave','wraith',1.4]]},
 worldsedge:{n:'The First Smith\'s Last Work',tier:4,need:3,hint:'Three relics, carried together, begin to pull the same way.',steps:[
  ['town','What the relics want','They hum when you lay them side by side, and a scholar who has spent her life on the first smith goes white when she hears it. She can tell you where they are pulling, if you can follow what she says.','test','wit',1.4],
  ['village','The drowned forge','The forge is under a lake that was not there when it was built. The door is forty feet down and opens only to someone who can hold a breath and a spell at once.','test','mag',1.45],
  ['castle','The heirs of the hammer','An order of knights has guarded the road to the forge since before the kingdoms. They have never once been asked nicely, and they are not going to start listening now.','battle','peak',1.4,'the Grand Master of the Hammer'],
  ['village','Quenching','The blade lies unfinished on the anvil. It was never quenched, because the smith knew what it needed to be quenched in. The forge wakes to help you finish.','battle','gate',1.45,'the Forge Unbound'],
  ['village','The first smith','He is still at the bellows. He made the sword to cut the island free of heaven, and he has waited a very long time for someone worth giving it to. He intends to be sure.','duel','the First Smith','god',1.6]]}};
const rq=()=>S.p.rq||null,rqStep=()=>{const q=rq();return q?LEGEND[q.id].steps[q.st]:null},
 legendDone=id=>relicHad(id),legendWhy=id=>{const L=LEGEND[id],p=S.p;if(legendDone(id))return'Done';if(rq())return rq().id===id?'':'You are already following another legend';if(p.tier<L.tier)return`You are not yet known enough to be told. Reach the tier "${TIER[L.tier]}"`;
  if(L.need&&Object.keys(LEGEND).filter(i=>i!==id&&legendDone(i)).length<L.need)return`Finish ${L.need} other legends first`;return''};
/* a place for the next step: of the right kind, not where you stand, and nearer rather than farther */
function rqPlace(kind){const pp=S.camp.pp,L=campSites().filter(s=>s.kind===kind&&s.id!==pp.in&&s.id!==(rq()&&rq().site)).sort((a,z)=>Math.hypot(a.x-pp.x,a.y-pp.y)-Math.hypot(z.x-pp.x,z.y-pp.y));return(L[Math.min(L.length-1,1+ri(0,2))]||L[0]||campSites()[0]).id}
function rqNext(){const q=rq(),L=LEGEND[q.id];q.st++;q.fail=0;if(q.st>=L.steps.length){S.p.rq=null;me().fame+=10+L.tier*8;S.p.n.legends=(S.p.n.legends||0)+1;grantRelic(q.id,`So ends ${L.n}.`);return}
 q.site=rqPlace(L.steps[q.st][0]);note(`${L.n}: the trail leads to ${site(q.site).n}.`,'up')}
function rqOdds(st){return oddsRaw(st[4],QN[S.p.tier-1]*st[5]*1.35)}
/* enough of a band that its strength is k times yours */
function rqBand(kind,k){const want=myStr()*k/foeMul(),q=clamp(S.p.tier/5,.2,1);let tr=mkBand(kind,8,q),g=0;while(stStr(tr)<want&&g++<60)for(const x of mkBand(kind,4,q))stAdd(tr,x.id,x.n);return tr}
A.rq=function(x){const p=S.p,m=me(),q=rq(),[a,id]=String(x).split(':');if(busy())return;
 if(a==='start'){if(legendWhy(id)||q)return;p.rq={id,st:-1,site:null,fail:0};note(`You set out after a legend: ${LEGEND[id].n}.`,'up');rqNext();UI.sheets=[];return draw()}
 if(a==='drop'){if(q){note(`You let ${LEGEND[q.id].n} go.`,'bad');p.rq=null}return draw()}
 if(!q||S.camp.pp.in!==q.site)return;const st=rqStep(),L=LEGEND[q.id],s=site(q.site),fin=t=>{UI.sheets=[];res(st[1],t,'');prog();draw()};
 if(st[3]==='talk'){rqNext();passNow(1);return fin('You have what you came for.')}
 if(st[3]==='pay'){const g=Math.round(st[4]*GM[p.tier-1]);if(m.gold<g)return UI.toast('Not enough gold');m.gold-=g;rqNext();passNow(1);return fin(`${g} gold changes hands, and the trail opens.`)}
 if(st[3]==='test'){const ok=rnd()*100<rqOdds(st)+q.fail*6;passNow(2);if(ok){gain(st[4],tg()*.8);rqNext();return fin('It takes two days and everything you have. It is enough.')}
  q.fail++;m.hp=Math.max(1,m.hp-Math.round(m.mhp*.15));return fin('Two days, and nothing to show for them but bruises. You know a little more about how not to do it.')}
 UI.sheets=[];
 if(st[3]==='battle'){const tr=rqBand(st[4],st[5]);return fieldBattle({title:st[1],sub:L.n,foeName:st[6],foeColor:'#7b4bb0',tr,boss:bossUnit(cap(st[6]),power(m)*.7,1,st[4]==='gate'?'demon':'beast'),wild:true,fearless:true,gold:Math.round(120*GM[p.tier-1]),
   onWin(o,i){spoils(o,i);rqNext()}})}
 if(st[3]==='duel'){const u=myUnits()[0];return btOpen({title:cap(st[4]),sub:L.n+' · single combat',terrain:'ruin',flee:true,ult:m.sss.name,A:{name:m.name,color:myColor(),heroes:[u],troops:[]},B:{name:cap(st[4]),color:'#7b4bb0',heroes:[bossUnit(cap(st[4]),power(m)*st[6]*[.9,1,1.1][S.diff],1,st[5])],troops:[],fearless:true,wild:true},
   done(r){m.hp=Math.max(1,Math.round(m.mhp*(r.meDown?.08:Math.max(.1,r.me))));if(r.win){p.n.wins++;rqNext();res('It is done',`${cap(st[4])} is still at last.`,'')}else{q.fail++;passNow(3);res(r.fled?'You withdraw':'Left for dead',r.fled?`${cap(st[4])} does not follow. It has all the time there is.`:`You wake three days later at the edge of ${s.n}. ${cap(st[4])} did not think you worth finishing.`,'It will be waiting')}prog();draw()}})}};
function rqCard(){const q=rq();if(!q)return'';const L=LEGEND[q.id],st=rqStep(),s=site(q.site),here=S.camp.pp.in===q.site,R=RELIC[q.id];
 const act=!here?'':st[3]==='talk'?b('Hear it out','rq','do','choice go'):st[3]==='pay'?b(`Pay <b>${num(Math.round(st[4]*GM[S.p.tier-1]))} gold</b>`,'rq','do','choice go',me().gold<Math.round(st[4]*GM[S.p.tier-1])?'disabled':''):st[3]==='test'?b(`Attempt it <b>${STATS[st[4]]} ${clamp(rqOdds(st)+q.fail*6,5,95)}%</b><small>Two days. Failure costs blood, and teaches a little</small>`,'rq','do','choice go')
  :st[3]==='battle'?b(`Give battle<small>Against ${esc(st[6])} and a host about ${Math.round(st[5]*100)}% of your strength</small>`,'rq','do','choice bad'):b(`Face ${esc(st[4])} alone<small>Single combat. Power about ${num(power(me())*st[6])} against your ${num(power(me()))}</small>`,'rq','do','choice bad');
 return`<div class="where here" style="border-color:${RARC[R[3]]}"><strong style="color:${RARC[R[3]]}">${esc(L.n)}</strong> <small>step ${q.st+1} of ${L.steps.length} · ${esc(st[1])}</small><br>${here?esc(st[2]):`The trail leads to <strong>${esc(s.n)}</strong>. Ride there.`}${act}</div>`}
{const s0=SH.site;SH.site=function(sh){const r=s0(sh);try{if(r&&!sh.t&&rq()&&rq().site===sh.id)r[1]=rqCard()+r[1]}catch(e){console.warn(e)}return r};
 const b0=SH.bag;SH.bag=function(sh){const r=b0(sh);if(r&&S.p)r[1]=b(`Relics and legends<small>${Object.keys(RELIC).filter(relicHad).length} of ${Object.keys(RELIC).length} found${rq()?' · following '+esc(LEGEND[rq().id].n):''}</small>`,'sheet','relics','choice '+(rq()?'go':''))+r[1];return r}}
SH.relics=function(){const p=S.p,src=id=>{const[k,n]=RELIC[id][9].split(':');return k==='quest'?`Legend: ${LEGEND[id].n}`:k==='tower'?`The Tower of Trials, floor ${n}`:k==='deep'?`The depths under a gate of rank ${RANKS[+n][0]} or higher`:k==='cal'?'The Calamity':`The ${['first','second','third'][n-1]} god to fall`};
 const row=id=>{const R=RELIC[id],had=relicHad(id),L=LEGEND[id],why=L?legendWhy(id):'',on=rq()&&rq().id===id;
  return`<div class="where${had?' here':''}" style="border-color:${had?RARC[R[3]]:'var(--line)'}">${itemIcon(mkRelic(id),44)}<strong style="color:${RARC[R[3]]}">${esc(R[0])}</strong> <small>${RAR[R[3]]} ${SLOT[R[1]].toLowerCase()} · ${esc(R[2].toLowerCase())}${had?' · found':''}</small><br><small>${esc(relicText(id))}.</small><br><small class="dim">${had?esc(RELIC_LORE[id]):esc(src(id))+(L?'. '+esc(L.hint):'')}</small>
   ${L&&!had?(on?b('Give up this legend','rq','drop','','style="margin-top:6px"'):b(`Follow this legend<small>${why?esc(why):L.steps.length+' steps across the map'}</small>`,'rq','start:'+id,'choice go',why?'disabled':'')):''}</div>`};
 const ids=Object.keys(RELIC),grp=r=>ids.filter(id=>RELIC[id][3]===r).map(row).join('');
 return['Relics and legends',`<p class="dim">Common to Epic gear is bought, looted and found. Legendary and Mythic pieces are relics: there is one of each in the world, and each must be won. They grow with you, and cannot be sold.</p>${rqCard()}
  <h3 style="color:${RARC[4]}">Legendary</h3>${grp(4)}<h3 style="color:${RARC[5]}">Mythic</h3>${grp(5)}`]};
