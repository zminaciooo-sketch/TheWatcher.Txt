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
 rally:{n:'Rallying Cry',r:'C',t:'rally',p:0,cd:5,d:'Those who fled turn back, the wounded take heart, and for a moment everyone hits harder.'},
 drum:{n:'War Drum',r:'B',t:'haste',p:0,cd:5,d:'Everyone near you strikes half again as fast for ten seconds.'},
 volley:{n:'Loose!',r:'B',t:'volley',p:20,cd:5,d:'Every archer and mage you have fires at once at your target.'},
 glory:{n:'Glorious Charge',r:'S',t:'glory',p:0,cd:7,d:'The whole company strikes faster and harder, and nobody runs.'},
 smoke:{n:'Smoke Bomb',r:'B',t:'smoke',p:0,cd:5,d:'Foes around you lose their footing. Friends slip their blows.'},
 kindle:{n:'Kindled Blood',r:'C',t:'amp',p:0,cd:5,d:'Your side of the field hits a quarter harder for fourteen seconds.'},
 frost:{n:'Frost Lance',r:'D',t:'frost',p:20,cd:3,d:'A spear of ice. What it hits is slowed to a stop for a moment.'},
 rime:{n:'Rime Armour',r:'C',t:'guard',p:0,cd:4,d:'Ice closes over you and those beside you. Blows glance off.'},
 blizz:{n:'Whiteout',r:'B',t:'stun',p:22,cd:5,d:'A blizzard over your target. Nobody in it can act.'},
 zero:{n:'Absolute Zero',r:'S',t:'zero',p:44,cd:7,d:'Everything around you stops. Then it breaks.'},
 gale:{n:'Tailwind',r:'C',t:'haste',p:0,cd:5,d:'The wind is at your company\'s back. They strike half again as fast.'},
 tempest:{n:'Tempest',r:'S',t:'tempest',p:40,cd:6,d:'A storm of edges across the whole field in front of you.'},
 chain:{n:'Chain Lightning',r:'B',t:'chain',p:28,cd:4,d:'Leaps from foe to foe, six deep.'},
 spark:{n:'Quickening',r:'B',t:'quick',p:0,cd:6,d:'Your other skills are ready again almost at once, and your hands move faster.'},
 judg:{n:'Heaven\'s Judgment',r:'S',t:'judge',p:52,cd:6,d:'One bolt, for one enemy, from a clear sky.'},
 miasma:{n:'Miasma',r:'B',t:'miasma',p:20,cd:5,d:'A wide cloud that eats at everything in it for nine seconds.'},
 hex:{n:'Hex',r:'C',t:'mark',p:16,cd:4,d:'Curse a foe. Everything hits it a third harder for ten seconds.'},
 frenzy:{n:'Frenzy',r:'B',t:'frenzy',p:0,cd:5,d:'You strike faster and harder for ten seconds, and feel nothing.'},
 unmake:{n:'Unmaking',r:'S',t:'exec',p:58,cd:6,d:'Whatever is already breaking, you finish.'},
 smite:{n:'Smite',r:'C',t:'atk',p:26,cd:3,d:'Light, falling like a hammer.'},
 cauter:{n:'Cauterize',r:'D',t:'heal',p:26,cd:4,d:'Burn the wounds shut. You and those beside you mend.'},
 phoenix:{n:'Phoenix Heart',r:'S',t:'phoenix',p:0,cd:8,d:'Your whole company is healed and hits harder, wherever they stand.'},
 static:{n:'Static Field',r:'D',t:'smoke',p:0,cd:5,d:'The air bites. Foes around you seize up, and friends slip their blows.'},
 surge:{n:'Stormcaller\'s Surge',r:'S',t:'surge',p:0,cd:9,d:'Every skill you carry is ready at once, and the whole company strikes faster.'},
 veil:{n:'Wind Veil',r:'D',t:'guard',p:0,cd:4,d:'A wall of moving air. Blows slide off you and those beside you.'},
 eye:{n:'Eye of the Storm',r:'S',t:'eye',p:0,cd:8,d:'Calm falls over your side of the field. Nobody runs, and blows land soft.'},
 rlance:{n:'Radiant Lance',r:'B',t:'atk',p:34,cd:4,d:'A shaft of light through whatever stands in it.'},
 wrath:{n:'Wrath of Heaven',r:'S',t:'wrath',p:44,cd:7,d:'Fire from the sky over a wide circle, and silence after.'},
 mirror:{n:'Ice Mirror',r:'B',t:'ward',p:0,cd:6,d:'A wide ring of ice that takes the blows meant for your people.'},
 winter:{n:'The Long Winter',r:'S',t:'winter',p:0,cd:9,d:'Every enemy on the field stops where they stand, and breaks more easily while they do.'},
 antid:{n:'Leechcraft',r:'D',t:'heal',p:24,cd:4,d:'Bitter medicine. You and those beside you mend.'},
 plague:{n:'The Pale Court',r:'S',t:'weaken',p:0,cd:8,d:'Every enemy on the field sickens. Everything hits them a third harder.'},
 pact:{n:'Blood Pact',r:'B',t:'pact',p:0,cd:6,d:'Pay in your own blood. Everyone near you strikes faster and harder.'},
 rebirth:{n:'Turn the Wheel',r:'S',t:'wheel',p:0,cd:9,d:'Those who fled return, and the wounded stand as if the day had just begun.'},
 thousand:{n:'Thousand Cuts',r:'S',t:'chain',p:36,cd:6,hops:12,d:'One strike that does not stop until it has visited twelve of them.'},
 venom:{n:'Venom Edge',r:'A',t:'venom',p:30,cd:4,d:'One cut that keeps killing for eight seconds.'}});
const SK_SUP=['heal','guard','ward','rally','haste','glory','smoke','amp','quick','frenzy','phoenix','surge','eye','winter','weaken','pact','wheel'],skCat=id=>!SK[id]||SK[id].t==='pas'?'':SK_SUP.includes(SK[id].t)?'sup':'dmg';
/* The tree is a compass. The skill you were born with sits in the middle, and eight elements grow outward from it.
   Each element is a trunk of five steps with two side shoots and an ultimate at the tip:
     t1 a gift, t2 a skill, t3 a gift, t4 a skill, t5 a gift, s1 and s2 gifts off the trunk, u the ultimate.
   Every skill step, the ultimate included, is a choice between a strike and a support; only one can be taken.
   [name, colour, stat, [[strike, support] for t2, t4, u], gifts t3, t5, s1, s2, synergy: mods, proc, what the proc does] */
const ELEM={
 fire:['Fire','#ff8a3c','str',[['ember','cauter'],['burn','kindle'],['sun','phoenix']],['Hot blood','Attack +6%',{atk:.06}],['Forge heart','Attack +10%',{atk:.1}],['Searing','Critical hits +6%',{crit:.06}],['Embers','Skills hit 6% harder',{skp:.06}],{atk:.1},'burn','your blows set them alight'],
 light:['Lightning','#ffe27a','mag',[['storm','static'],['chain','spark'],['judg','surge']],['Charged','Skills hit 10% harder',{skp:.1}],['Live wire','Skills are ready 10% sooner',{cdr:.1}],['Overload','Skills hit 8% harder',{skp:.08}],['Crackle','Critical hits +6%',{crit:.06}],{skp:.1},'arc','your blows leap to a second foe'],
 wind:['Wind','#9fe3d0','agi',[['slash','veil'],['step','gale'],['tempest','eye']],['Fleet','You move 8% faster in battle',{spd:.08}],['Gale hands','You attack 8% faster',{fast:.08}],['Sharp air','Critical hits +6%',{crit:.06}],['Featherstep','You move 6% faster in battle',{spd:.06}],{fast:.08},'twice','you often strike twice'],
 div:['Divinity','#fff0b0','cha',[['smite','mend'],['rlance','ward'],['wrath','aegis']],['Blessed','Health +10%',{hp:.1}],['Anointed','Blows hurt 5% less',{def:.05}],['Shepherd','Your side starts every battle with better morale',{mor:6}],['Vigil','Your soldiers have 8% more health',{thp:.08}],{hp:.12},'leech','your blows heal you'],
 ice:['Ice','#9fd0ff','wit',[['frost','rime'],['blizz','mirror'],['zero','winter']],['Cold skin','Blows hurt 5% less',{def:.05}],['Glacier','Blows hurt 8% less',{def:.08}],['Winter heart','Health +8%',{hp:.08}],['Clear head','Skills are ready 8% sooner',{cdr:.08}],{def:.06},'chill','your blows freeze them in place'],
 steel:['Steel','#c9ced6','str',[['memory','rally'],['whirl','drum'],['thousand','glory']],['Drilled','Your soldiers hit 6% harder',{tatk:.06}],['Veterans','Your soldiers have 10% more health',{thp:.1}],['Quartermaster','Room for 6 more in the company',{cap:6}],['Whetstone','Attack +6%',{atk:.06}],{tatk:.08,thp:.08},'cleave','your blows cut through to those nearby'],
 poison:['Poison','#9be36a','luck',[['venom','antid'],['miasma','smoke'],['tide','plague']],['Patient','Critical hits +6%',{crit:.06}],['Virulent','Skills hit 8% harder',{skp:.08}],['Bitter','Attack +5%',{atk:.05}],['Mithridate','Blows hurt 4% less',{def:.04}],{crit:.06},'venom','your blows poison'],
 chaos:['Chaos','#c08bff','mag',[['drain','frenzy'],['hex','pact'],['unmake','rebirth']],['Unbound','Skills hit 8% harder',{skp:.08}],['Ruinous','Attack +8%',{atk:.08}],['Wild','Critical hits +8%',{crit:.08}],['Thick blood','Health +8%',{hp:.08}],{cdr:.08},'curse','your blows curse them, so everything hits harder']};
const TSLOT=['t1','t2','t3','t4','t5','s1','s2','u'],/* D-31: cheaper middle steps, so that thirteen branches fit the owner's two rules (Journal cycle 111) */TCOSTS={t1:1,t2:1,t3:1,t4:2,t5:3,s1:1,s2:1,u:5},TPREV={t1:null,t2:'t1',t3:'t2',t4:'t3',t5:'t4',s1:'t2',s2:'t4',u:'t5'},SYN_COST=6;
/* every step as {id, el, slot, kind 'st'|'md'|'sk', opts [strike, support], name, desc, give, cost, prev, x, y} on an 820 square */
const TNODE={},TSIZE=820,TANG={};{let i=0;for(const el in ELEM){const E=ELEM[el],a=TANG[el]=(-90+i++*45)*Math.PI/180,P=(r,off=0)=>[TSIZE/2+Math.cos(a+off)*r,TSIZE/2+Math.sin(a+off)*r];
 const def={t1:['st',E[0]+' affinity',STATS[E[2]]+' +6',{[E[2]]:6},P(74)],t2:['sk',E[3][0],0,0,P(124)],t3:['md',...E[4],P(174)],t4:['sk',E[3][1],0,0,P(224)],t5:['md',...E[5],P(274)],s1:['md',...E[6],P(158,.27)],s2:['md',...E[7],P(254,-.2)],u:['sk',E[3][2],0,0,P(338)]};
 for(const s of TSLOT){const d=def[s],id=el+'.'+s;TNODE[id]={id,el,slot:s,kind:d[0],opts:d[0]==='sk'?d[1]:null,name:d[0]==='sk'?null:d[1],desc:d[2],give:d[3],cost:TCOSTS[s],prev:TPREV[s]?el+'.'+TPREV[s]:null,x:d[4][0],y:d[4][1],lx:P(382)}}}}
/* D-31, the owner, 30 Dec 2026: "Different playstyles mean that a commander, or a merchant need their own paths… 4 ultimates are still the limit, but not all skills in these branches are for battle, some are for trading for example."
   Five ways of life beside the eight elements, on a wheel of their own. Every step is a lasting gift (no battle skill, no synergy); the tip counts as an ultimate toward the limit of four.
   WAY[key]=[name, colour, {slot:[name, what it says, what it gives]}]. Keys beyond the battle ones are read by wayK(): price, sellk, wage (shares), inc (share of land income), slip, talk (points of chance), pcap (companions) */
const WAY={
 command:['Command','#d9a441',{t1:['Sergeant','Room for 4 more in the company',{cap:4}],t2:['Drillmaster','Your soldiers hit 6% harder',{tatk:.06}],t3:['Paymaster','Wages cost 10% less',{wage:.1}],t4:['Standard-bearer','Your side starts every battle with better morale',{mor:8}],t5:['Captain of hundreds','Room for 10 more in the company',{cap:10}],s1:['Field surgeon','Your soldiers have 8% more health',{thp:.08}],s2:['Iron discipline','Your soldiers hit 6% harder and have 6% more health',{tatk:.06,thp:.06}],u:['Grand Marshal','Room for 20 more in the company. Your soldiers hit 15% harder and have 15% more health',{cap:20,tatk:.15,thp:.15}]}],
 trade:['Trade','#e0c36a',{t1:['Sharp eye','Everything you buy costs 6% less',{price:.06}],t2:['Haggler','Everything you sell fetches 15% more',{sellk:.15}],t3:['Ledger','Wages cost 8% less',{wage:.08}],t4:['Caravan friend','Everything you buy costs 10% less',{price:.1}],t5:['Factor','Everything you sell fetches 25% more',{sellk:.25}],s1:['Trusted customer','Everything you buy costs 5% less',{price:.05}],s2:['Silver tongue','Chance to talk your way out +8%',{talk:8}],u:['Merchant Prince','You buy 15% cheaper, sell 40% dearer, and wages cost 15% less',{price:.15,sellk:.4,wage:.15}]}],
 shadow:['Shadow','#9c95c4',{t1:['Soft step','Chance to slip away +8%',{slip:8}],t2:['Knife work','Critical hits +6%',{crit:.06}],t3:['Liar','Chance to talk your way out +8%',{talk:8}],t4:['Night eyes','Chance to slip away or rob by night +12%',{slip:12}],t5:['Throat-cutter','Critical hits +10%',{crit:.1}],s1:['Quick hands','Attack speed +5%',{fast:.05}],s2:['Light feet','Speed +6%',{spd:.06}],u:['Unseen','Chance to slip away +25%, to talk your way out +10%, and critical hits +12%',{slip:25,talk:10,crit:.12}]}],
 crown:['Crown','#d0786f',{t1:['Steward\'s ear','Your land pays 10% more',{inc:.1}],t2:['Banner','Your side starts every battle with better morale',{mor:5}],t3:['Tax rolls','Your land pays 15% more',{inc:.15}],t4:['Levy','Room for 8 more in the company',{cap:8}],t5:['Granaries','Your land pays 25% more',{inc:.25}],s1:['Presence','Chance to talk your way out +6%',{talk:6}],s2:['Household guard','Your soldiers have 8% more health',{thp:.08}],u:['Sovereign','Your land pays 60% more. Room for 12 more in the company, and better morale',{inc:.6,cap:12,mor:8}]}],
 fellow:['Fellowship','#7fc8a9',{t1:['Open hand','A fourth companion can travel with you',{pcap:1}],t2:['Shared fire','Your side starts every battle with better morale',{mor:5}],t3:['Shield-mate','Blows hurt you 5% less',{def:.05}],t4:['Second wind','Health +8%',{hp:.08}],t5:['Band of five','A fifth companion can travel with you',{pcap:1}],s1:['Good word','Chance to talk your way out +6%',{talk:6}],s2:['Watchful friends','Chance to slip away +8%',{slip:8}],u:['Sworn Company','A sixth companion can travel with you. Health +10% and attack +10%',{pcap:1,hp:.1,atk:.1}]}]};
{let i=0;for(const w in WAY){const a=(-90+i++*72)*Math.PI/180,P=(r,off=0)=>[TSIZE/2+Math.cos(a+off)*r,TSIZE/2+Math.sin(a+off)*r],R={t1:P(74),t2:P(124),t3:P(174),t4:P(224),t5:P(274),s1:P(158,.27),s2:P(254,-.2),u:P(338)};
 for(const sl of TSLOT){const d=WAY[w][2][sl],id=w+'.'+sl;TNODE[id]={id,el:w,way:1,slot:sl,kind:'md',opts:null,name:d[0],desc:d[1],give:d[2],cost:TCOSTS[sl],prev:TPREV[sl]?w+'.'+TPREV[sl]:null,x:R[sl][0],y:R[sl][1],lx:P(382)}}}}
/* name and colour of a branch, element or way */
const TEL=el=>ELEM[el]||WAY[el],
 /* what the ways of life give outside battle: wayK('price') and so on; 0 when there is no life */
 wayK=k=>{try{return S&&S.p?treeMods()[k]||0:0}catch(e){return 0}};
/* the first skill of a branch is a lesser one, the second a greater one, the tip an ultimate; ranks and strength follow from that */
for(const E of Object.values(ELEM))E[3].forEach((pair,tier)=>pair.forEach(id=>{const k=SK[id];k.r=tier===2?'S':tier===1?(k.r==='A'?'A':'B'):(k.r==='D'?'D':'C');if(k.p>0&&tier<2)k.p=tier?clamp(k.p,28,36):Math.min(k.p,20);if(!tier&&k.p>0&&k.cd<3)k.cd=3}));
const TIERN={t2:'lesser skill',t4:'greater skill',u:'ultimate'};
/* Synergies sit above the ultimates and stay hidden until two ultimates are held. Each joins two elements into one lasting gift:
   both elements' boons, and both of their marks on every blow you land. An ultimate can be part of one synergy only.
   With all eight ultimates and four synergies, whichever they are, the four become mastery of every element. */
const SYN_N={'fire+light':'Plasma','fire+wind':'Firestorm','div+fire':'Holy Flame','fire+ice':'Frostfire','fire+steel':'Forgefire','fire+poison':'Brimstone','chaos+fire':'Hellfire','light+wind':'Thunderhead','div+light':'Thunder Halo','ice+light':'White Storm','light+steel':'Lightning Rod','light+poison':'Galvanic Venom','chaos+light':'Wild Arc',
 'div+wind':'Breath of Heaven','ice+wind':'Winter Gale','steel+wind':'Dancing Blades','poison+wind':'Plague Wind','chaos+wind':'Maelstrom','div+ice':'Sacred Frost','div+steel':'Crusade','div+poison':'Bitter Mercy','chaos+div':'Twilight','ice+steel':'Cold Iron','ice+poison':'Hemlock','chaos+ice':'Entropy','poison+steel':'Envenomed Steel','chaos+steel':'Bloodlust','chaos+poison':'Corruption'};
const synKey=(a,b)=>[a,b].sort().join('+'),MASTER={atk:.06,hp:.06,tatk:.06,thp:.06},
 /* skill power and shorter waits feed each other, so past a point each further share counts half */
 soft=(v,at)=>v>at?at+(v-at)/2:v;
const MODN={atk:'Attack',hp:'Health',def:'Blows hurt less',crit:'Critical hits',skp:'Skill power',cdr:'Skills ready sooner',spd:'Speed',fast:'Attack speed',mor:'Company morale',tatk:'Soldiers\' attack',thp:'Soldiers\' health',cap:'Company size'};
function treeSt(){const p=S.p;if(!p.tree)p.tree={got:[],seen:0};const t=p.tree;if(!t.pick||t.got.some(id=>!TNODE[id]||(TNODE[id].kind==='sk'&&!t.pick[id]))){t.got=[];t.pick={};t.add={};t.syn=[]}if(!t.add)t.add={};if(!t.syn)t.syn=[];return t}
/* sixteen ultimates, two to an element. While the Calamity walks, a person can hold four elements' ultimates and carry two into battle; after it falls, all of them */
const ULTS=Object.values(ELEM).flatMap(E=>E[3][2]),ULT_HOLD=4,ULT_CARRY=2,ULT_GAP=10,ultCarry=()=>ULT_CARRY+(typeof relicFx==='function'&&relicFx('ult')?1:0);
const treeHas=id=>treeSt().got.includes(id),treeFree=()=>S.p.slain>0,treeUlts=()=>treeSt().got.filter(id=>id.endsWith('.u')).length,treeSealed=()=>!treeFree()&&treeUlts()>=ULT_HOLD,
 synBound=()=>treeSt().syn.flat(),synOpen=()=>{const B=synBound(),F=Object.keys(ELEM).filter(e=>treeHas(e+'.u')&&!B.includes(e)),o=[];for(let i=0;i<F.length;i++)for(let j=i+1;j<F.length;j++)o.push([F[i],F[j]]);return o},treeMaster=()=>treeSt().syn.length>=4,
 /* enough by the late game for about four fifths of the tree; the rest comes after the Calamity */
 treeEarned=()=>{const p=S.p,n=p.n||{};return 3+p.rk*4+Math.min(28,Math.floor((n.wins||0)/2))+/* D-31: other ways of living earn points too; the ten come out of what fighting alone used to give */Math.min(6,Math.floor((n.profit||0)/120))+Math.min(3,(()=>{try{const f=myFac();return f&&f.leader===me().id?lands(f):0}catch(e){return 0}})())+Math.min(3,Object.values(me().rel||{}).filter(r=>r.v>=60).length)+Math.min(10,Math.floor((p.tower||0)/5))+Math.min(8,Math.floor((n.gates||0)/3))+Math.min(6,Math.floor((n.quests||0)/4))+(p.slain>0?70:0)},
 treeSpent=()=>treeSt().got.reduce((s,id)=>s+TNODE[id].cost,0)+treeSt().syn.length*SYN_COST,treePts=()=>treeEarned()-treeSpent();
function treeMods(){const o={},add=g=>{for(const k in g)o[k]=(o[k]||0)+g[k]};if(!S.p)return o;const t=treeSt();for(const id of t.got){const n=TNODE[id];if(n.kind==='md')add(n.give)}for(const e of t.syn.flat())add(ELEM[e][8]);if(treeMaster())add(MASTER);return o}
const treeProcs=()=>S.p?treeSt().syn.flat().map(e=>ELEM[e][9]):[];
function treeCap(){return S.p?treeMods().cap||0:0}
/* ---------- equipment: every kind of piece does something of its own, and rarity makes it do more ---------- */
const IFX={Saber:{fast:.04},Spear:{atk:.03,def:.012},Longsword:{atk:.05},'Twin Daggers':{crit:.04},'War Bow':{atk:.03,crit:.02},Staff:{skp:.06},Glaive:{atk:.04,hp:.03},'Iron Fan':{def:.02,cdr:.02},
 Leathers:{spd:.03},Chainmail:{def:.025},'Scale Coat':{def:.02,hp:.03},'Battle Robe':{cdr:.03,skp:.03},Plate:{def:.04,spd:-.015},'Shadow Wrap':{crit:.025,spd:.02},
 Ring:{crit:.02},Amulet:{hp:.05},Talisman:{skp:.04},Bracer:{atk:.03},Earring:{cdr:.03},'Jade Seal':{mor:2},
 'War Hammer':{atk:.07,fast:-.02},Halberd:{atk:.04,def:.015},Rapier:{crit:.03,fast:.03},Crossbow:{atk:.05},'Throwing Knives':{crit:.03,fast:.02},Wand:{skp:.04,cdr:.03},Greataxe:{atk:.07,def:-.01},'Chain Whip':{fast:.03,crit:.02},
 Gambeson:{hp:.03,spd:.01},Brigandine:{def:.03,crit:.01},Lamellar:{def:.03,hp:.02},'Pilgrim Coat':{cdr:.02,skp:.02},'Hide Armour':{hp:.05,spd:-.01},'Duelling Coat':{crit:.02,fast:.02},
 Brooch:{def:.02},Circlet:{skp:.03,cdr:.01},Charm:{crit:.015,spd:.01},'Prayer Beads':{hp:.03,cdr:.02},'War Horn':{mor:3},Compass:{spd:.03},Signet:{atk:.02,mor:1}};
function itemFx(it){const o={};if(!it||it.k!=='eq')return o;const base=Object.keys(IFX).find(n=>it.n.endsWith(n));if(!base)return o;const s=1+(it.r||0)*.35;for(const k in IFX[base])o[k]=IFX[base][k]*s;return o}
const modText=o=>Object.keys(o).filter(k=>MODN[k]).map(k=>`${MODN[k]} ${o[k]>0?'+':'−'}${k==='mor'||k==='cap'?Math.abs(Math.round(o[k])):Math.abs(Math.round(o[k]*100))+'%'}`).join(', '),itemFxText=it=>modText(itemFx(it));
function heroMods(){const o=treeMods();if(S.p)for(const k in S.p.eq){const f=itemFx(S.p.eq[k]);for(const j in f)o[j]=(o[j]||0)+f[j]}return o}
/* ---------- the battle loadout ---------- */
function skLoad(){const p=S.p,ok=id=>p.sk.some(x=>x.id===id)&&skCat(id);if(!Array.isArray(p.load)){p.load=[];for(const x of p.sk)skToggle(x.id,1)}p.load=p.load.filter(ok);return p.load}
function skToggle(id,quiet){const p=S.p,c=skCat(id);if(!c)return;const L=p.load,i=L.indexOf(id);if(i>=0){L.splice(i,1);return}
 if(!treeFree()&&ULTS.includes(id)&&L.filter(x=>ULTS.includes(x)).length>=ultCarry()){if(!quiet)UI.toast(`Only ${ultCarry()} ultimates can be carried into battle while the Calamity walks`);return}
 if(L.filter(x=>skCat(x)===c).length>=2||L.length>=4){if(!quiet)UI.toast(c==='dmg'?'Two striking skills at most. Set one aside first':'Two support skills at most. Set one aside first');return}L.push(id)}
const skBattle=()=>{const L=skLoad();return S.p.sk.filter(k=>L.includes(k.id))};
/* ---------- battle ---------- */
const btIv=u=>u.iv*(u.haste>BT.t?.66:1);
function btDots(dt){for(const u of BT.U){if(!u.dot||u.st>=2)continue;u.dotT-=dt;if(u.dotT<=0){u.dot=0;continue}u.dotN=(u.dotN||0)+dt;if(u.dotN>=.5){u.dotN=0;btHit(null,u,u.dot*.5,{col:u.dotC,big:1,dot:1})}}}
btSkill=function(id){const me=BT.U.find(u=>u.me),x=S.p.sk.find(k=>k.id===id),k=x&&SK[id];if(!me||me.st>=2||!k||BT.skcd[id]>0||BT.phase!=='run'||!skLoad().includes(id))return;
 BT.skcd[id]=k.cd*4*(me.cdr||1);x.u++;if(x.lv<5&&x.u>=[4,10,20,35,55][x.lv]){x.lv++;btSay(`${k.n} is now level ${x.lv+1}`)}
 btJolt(.05,.18,18);skCast(me,id,x.lv,hasCls('arcanist')?1+.3*clsK():1);
 /* ultimates share a breath: after one, the others must wait */
 if(ULTS.includes(id))for(const o of skLoad())if(o!==id&&ULTS.includes(o))BT.skcd[o]=Math.max(BT.skcd[o]||0,ULT_GAP);btCtl()};
/* one skill, cast by anyone: the player, a companion, or a lord on the other side */
function skCast(me,id,lv,K0){const k=SK[id],own=me.team,K=(K0||1)*(me.skp||1),pw=k.p*(1+lv*.15)*K,E=BT.U.filter(e=>e.team!==own&&e.st<2),near=(u,R)=>BT.U.filter(a=>a.team===own&&a.st<2&&Math.hypot(a.x-u.x,a.y-u.y)<R),ring=(u,R,c)=>BT.fx.push({k:'r',vfxSkill:id,x:u.x,y:u.y,t:.6,c,R}),
  say=t=>{if(!own)btSay(t)},big=k.r==='S'?2:'AB'.includes(k.r)?1:0;
 let t=me.tgt&&me.tgt.st<2?me.tgt:E.sort((a,z)=>Math.hypot(a.x-me.x,a.y-me.y)-Math.hypot(z.x-me.x,z.y-me.y))[0];
 BT.fx.push({k:'t',vfxSkill:id,x:me.x,y:me.y,t:1.3,s:k.n});btSnd(window.WWSound?.skillSlot(id)||'ult',.16,me.me?'ult':null,{alias:window.WWSound?.skill(id),priority:me.me?2:0,gain:k.r==='S'?1.25:1});
 const blast=(R,m,col,stun,each)=>{if(!t)return 0;let tot=0;for(const e of E){const d=Math.hypot(e.x-t.x,e.y-t.y);if(d<R){const dm=me.atk*m*(e===t?1:.45);tot+=dm;btHit(me,e,dm,{col,big:1});if(stun)e.stun=Math.max(e.stun||0,stun);if(each)each(e)}}BT.fx.push({k:'r',vfxSkill:id,x:t.x,y:t.y,t:.5,c:col,R});if(Math.hypot(t.x-me.x,t.y-me.y)>30)BT.fx.push({k:'b',vfxSkill:id,x:me.x,y:me.y,tx:t.x,ty:t.y,t:.25,c:col});return tot};
 const T=k.t;
 if(T==='atk')blast(34,pw/7,'#ffd27a');else if(T==='stun')blast(60,pw/12,'#9fd0ff',2.6);else if(T==='drain'){const d=blast(30,pw/8,'#ff5f8a');me.hp=Math.min(me.mhp,me.hp+d*.5)}
 else if(T==='sweep')blast(72,pw/9,'#ffd27a');else if(T==='tempest')blast(125,pw/9,'#9fe3d0');else if(T==='frost')blast(30,pw/7,'#9fd0ff',1.4);
 else if(T==='zero'){const s=t;t=me;blast(150,pw/11,'#cfe8ff',4.5);t=s}
 else if(T==='judge'){if(t){btHit(me,t,me.atk*pw/6,{col:'#ffe27a',big:1});t.stun=Math.max(t.stun||0,2);blast(40,pw/22,'#ffe27a');btJolt(.12,.35,35)}}
 else if(T==='chain'){let c=t,d=pw/7;const seen=new Set();for(let i=0;i<(k.hops||6)&&c;i++){seen.add(c);btHit(me,c,me.atk*d,{col:'#ffe27a',big:1});d*=k.hops?.93:.8;const nx=E.filter(e=>!seen.has(e)&&e.st<2).sort((a,z)=>Math.hypot(a.x-c.x,a.y-c.y)-Math.hypot(z.x-c.x,z.y-c.y))[0];if(nx&&Math.hypot(nx.x-c.x,nx.y-c.y)<90){BT.fx.push({k:'b',vfxSkill:id,x:c.x,y:c.y,tx:nx.x,ty:nx.y,t:.2,c:'#ffe27a'});c=nx}else c=null}if(t&&Math.hypot(t.x-me.x,t.y-me.y)>30)BT.fx.push({k:'b',vfxSkill:id,x:me.x,y:me.y,tx:t.x,ty:t.y,t:.25,c:'#ffe27a'})}
 else if(T==='miasma')blast(85,pw/22,'#9be36a',0,e=>{e.dot=me.atk*pw/120;e.dotT=9;e.dotC='#9be36a'});
 else if(T==='wrath')blast(115,pw/9,'#fff0b0',2);
 else if(T==='phoenix'){for(const a of BT.U)if(a.team===own&&a.st<2){a.hp=Math.min(a.mhp,a.hp+a.mhp*.45);a.amp=BT.t+10}ring(me,200,'#ff8a3c');say('The company burns brighter')}
 else if(T==='surge'){if(me.me)for(const i in BT.skcd)if(i!==id)BT.skcd[i]=0;for(const a of BT.U)if(a.team===own&&a.st<2)a.haste=BT.t+12;ring(me,200,'#ffe27a')}
 else if(T==='eye'){for(const a of BT.U)if(a.team===own&&a.st<2){if(a.st===1)a.st=0;a.sh=Math.max(a.sh||0,8)}if(!own)BT.holdT=BT.t+10;ring(me,200,'#9fe3d0');say('Calm falls over your line')}
 else if(T==='winter'){for(const e of E){e.stun=Math.max(e.stun||0,e.hero?3.5:6);e.mark=Math.max(e.mark||0,BT.t+6)}ring(me,220,'#cfe8ff');say('The whole field stands still')}
 else if(T==='weaken'){for(const e of E)e.mark=BT.t+15;ring(me,220,'#9be36a');say('They sicken where they stand')}
 else if(T==='pact'){me.hp=Math.max(1,me.hp-me.mhp*.15);for(const a of near(me,130)){a.haste=BT.t+8;a.amp=BT.t+8}ring(me,130,'#c08bff')}
 else if(T==='wheel'){let n=0;for(const a of BT.U)if(a.team===own&&a.st<2){if(a.st===1){a.st=0;n++}a.hp=Math.min(a.mhp,a.hp+a.mhp*.35)}BT.shock&&(BT.shock[own]=0);if(!own)BT.holdT=BT.t+10;ring(me,200,'#c08bff');say(n?`${n} return to the line`:'The day begins again')}
 else if(T==='amp'){for(const a of near(me,200))a.amp=BT.t+14;ring(me,200,'#ff8a3c')}
 else if(T==='quick'){if(me.me)for(const i in BT.skcd)if(i!==id)BT.skcd[i]*=.25;me.haste=Math.max(me.haste||0,BT.t+8);ring(me,40,'#ffe27a')}
 else if(T==='frenzy'){me.haste=me.amp=BT.t+10;me.sh=Math.max(me.sh||0,3);ring(me,36,'#c08bff')}
 else if(T==='mark'){if(t){t.mark=BT.t+10;blast(14,pw/9,'#ff8a5c')}}
 else if(T==='exec'){if(t){const low=t.hp<t.mhp*.55;btHit(me,t,me.atk*pw/7*(low?2.6:1),{col:'#ff5f6d',big:1});ring(t,22,'#ff5f6d');if(low)say('A killing stroke!')}}
 else if(T==='burn')blast(58,pw/14,'#ff8a3c',0,e=>{e.dot=me.atk*pw/95;e.dotT=6;e.dotC='#ff8a3c'});
 else if(T==='venom'){if(t){btHit(me,t,me.atk*pw/12,{col:'#9be36a',big:1});t.dot=me.atk*pw/40;t.dotT=8;t.dotC='#9be36a';ring(t,18,'#9be36a')}}
 else if(T==='volley'){const A=BT.U.filter(a=>a.team===own&&a.st===0&&!a.hero&&a.range>40);if(t)for(const a of A){const e=E.filter(e=>Math.hypot(e.x-t.x,e.y-t.y)<50).sort(()=>Math.random()-.5)[0]||t;btHit(a,e,a.atk*(1.1+pw/40),{col:'#f3e7c4'});a.swing=.3;BT.fx.push({k:'b',vfxSkill:id,x:a.x,y:a.y,tx:e.x,ty:e.y,t:.3,c:'#f3e7c4'})}
  if(t)ring(t,50,'#f3e7c4');say(A.length?`${A.length} loose at once`:'You have nobody to loose')}
 else if(T==='heal'){for(const a of near(me,90))a.hp=Math.min(a.mhp,a.hp+a.mhp*(a.hero?pw/100:.6));ring(me,90,'#7fd08a')}
 else if(T==='guard'){for(const a of near(me,70))a.sh=Math.max(a.sh||0,a===me?6:4);if(pw>0)blast(30,pw/14,'#cfe8ff');ring(me,70,'#cfe8ff')}
 else if(T==='ward'){for(const a of near(me,130))a.sh=Math.max(a.sh||0,8);ring(me,130,'#fff0b0')}
 else if(T==='rally'){let n=0;for(const a of BT.U)if(a.team===own&&a.st<2&&Math.hypot(a.x-me.x,a.y-me.y)<160){if(a.st===1){a.st=0;n++}a.hp=Math.min(a.mhp,a.hp+a.mhp*.25);a.amp=Math.max(a.amp||0,BT.t+6)}BT.shock&&(BT.shock[own]=0);if(!own)BT.holdT=BT.t+8;ring(me,160,'#f2c94c');if(n)say(`${n} turn back to the fight`)}
 else if(T==='haste'){for(const a of near(me,120))a.haste=BT.t+10;ring(me,120,'#ffb84a')}
 else if(T==='glory'){for(const a of BT.U)if(a.team===own&&a.st<2){if(a.st===1)a.st=0;a.haste=BT.t+9;a.amp=BT.t+9}if(!own)BT.holdT=BT.t+9;ring(me,200,'#f2c94c');say('The whole line surges forward')}
 else if(T==='smoke'){{const R=big?115:85;for(const e of E)if(Math.hypot(e.x-me.x,e.y-me.y)<R){e.stun=Math.max(e.stun||0,big?3.6:2.6);e.tgt=null}for(const a of near(me,R))a.sh=Math.max(a.sh||0,big?4.5:4);ring(me,R,'#b8bcc8')}}}
/* Companions and lords carry one skill each (c.sid) and use it by themselves: strikes when a foe is in reach, mending when someone is hurt,
   the rest once the lines have met. They wait a quarter longer between uses than the player does, and fall back on the plain move of their role in between. */
function skWise(u,id){const k=SK[id],own=u.team,E=BT.U.filter(e=>e.team!==own&&e.st<2),A2=BT.U.filter(a=>a.team===own&&a.st<2),near=E.some(e=>Math.hypot(e.x-u.x,e.y-u.y)<(u.range>40?u.range+10:75));
 if(!E.length)return false;if(skCat(id)==='dmg')return near;const hurt=A2.reduce((s,a)=>s+a.hp/a.mhp,0)/Math.max(1,A2.length);
 if(['heal','phoenix'].includes(k.t))return u.hp<u.mhp*.6||hurt<.7;if(['rally','wheel'].includes(k.t))return A2.filter(a=>a.st===1).length>=3||hurt<.6;if(k.t==='quick'||k.t==='surge')return false;return near&&BT.t-BT.lastHit<1.5}
{const c0=btCast;btCast=function(u,t){const id=u.sid;if(u.boss||u.me||!id||!skCat(id))return c0(u,t);if(BT.t<(u.skT||0)||!skWise(u,id))return c0(u,t);u.skT=BT.t+SK[id].cd*5*(u.cdr||1);skCast(u,id,u.sklv||0,1)}}
/* a rallied line does not break again for a few seconds */
{const m0=btMorale;btMorale=function(){m0();if(BT.holdT>BT.t)for(const u of BT.U)if(u.team===0&&u.st===1)u.st=0}}
/* the player's own figure carries the tree and the gear; the company carries what Command gives it */
{const h0=heroUnit;heroUnit=function(c,team){const u=h0(c,team);if(!u.me&&c.sid&&SK[c.sid]&&skCat(c.sid)&&!['quick','surge'].includes(SK[c.sid].t)){u.sid=c.sid;u.sklv=clamp(Math.floor((c.age-16)/12),0,3)}if(u.me){const M=heroMods();u.mhp=Math.round(u.mhp*(1+(M.hp||0)));u.atk*=1+(M.atk||0);u.def=Math.min(.7,u.def+(M.def||0));u.spd*=1+(M.spd||0);u.iv*=1-Math.min(.4,M.fast||0);
  u.proc=treeProcs();u.master=treeMaster();u.crit=.04+(M.crit||0);u.skp=1+soft(M.skp||0,.4);u.cdr=1-Math.min(.4,soft(M.cdr||0,.2))}return u};
 const o0=btOpen;btOpen=function(spec){const mine=S&&S.p&&me()&&!spec.watch,M=mine?heroMods():null;if(M&&M.mor&&spec.A)spec.A=Object.assign({},spec.A,{morale:(spec.A.morale||0)+M.mor});o0(spec);
  if(M&&BT.U.some(u=>u.me)){for(const u of[...BT.U,...(BT.rsv?.[0]||[])])if(u.team===0&&!u.hero){u.atk*=1+(M.tatk||0);u.mhp=Math.round(u.mhp*(1+(M.thp||0)));u.hp=u.mhp}}
  if(spec.ambush){for(const u of BT.U)if(u.team===1)u.hp=Math.round(u.mhp*.75);btSay('They never saw you coming')}}}
/* ---------- skills outside battle: each opens a choice somewhere, and then needs a few days before it can again ---------- */
const skKnown=(...ids)=>ids.find(id=>S.p.sk.some(x=>x.id===id)),skDay=()=>S.camp?S.camp.d:0,
 skReady=k=>((S.p.skd||(S.p.skd={}))[k]||0)<=skDay(),skWait=k=>Math.max(0,(S.p.skd?.[k]||0)-skDay()),skSpend=(k,d)=>{(S.p.skd||(S.p.skd={}))[k]=skDay()+d},
 skBtn=(k,id,title,sub,x)=>b(`${title}<small><span style="color:var(--sys)">${esc(SK[id].n)}</span> · ${skReady(k)?sub:`ready again in ${skWait(k)} day${skWait(k)===1?'':'s'}`}</small>`,'skuse',k+(x?':'+x:''),'choice',skReady(k)?'':'disabled');
function skEnc(){const cp=S.camp,e=cp.enc,q=e&&cp.parties[e.id];if(!q||e.k==='defend'||q.k==='cal')return'';const hos=hostile(q),r=myStr()/Math.max(1,pStr(q));let h='',id;
 if(hos){if(id=skKnown('mark','hex','venom','step'))h+=skBtn('ambush',id,'Strike from ambush','They start the fight already bloodied');
  if(q.k==='bandit'&&(id=skKnown('storm','sun','burn','ember','chain','judg','smite','tempest','zero','wrath','rlance','thousand')))h+=skBtn('awe',id,'Show them what you are',r>.5?'Rabble like this will scatter':'They are many. It may only amuse them');
  if(q.k==='bandit'&&(id=skKnown('rally','tongue','glory','eye','pact')))h+=skBtn('sway',id,'Offer them a place with you',r>1?'Hungry men listen to a full company':'They will not follow someone weaker');
  if(e.caught&&(id=skKnown('mist','smoke','step','gale','veil','static','winter')))h+=skBtn('vanish',id,'Vanish','Leave without losing a soul')}
 return h}
function skCamp(){const p=S.p;let h='',id;
 if(id=skKnown('mend','aegis','ward','cauter','antid','phoenix','rebirth'))h+=skBtn('tend',id,'Tend the wounded',`${p.tr.reduce((s,x)=>s+(x.w||0),0)} soldiers hurt. They stand again by morning`);
 if(id=skKnown('rally','drum','glory','kindle','surge','eye','pact'))h+=skBtn('speech',id,'Speak to the company','Morale rises');
 if(id=skKnown('frost','rime','blizz','zero','mirror','winter'))h+=skBtn('ice',id,'Pack the stores in ice','Nothing spoils. Food lasts longer');
 if(id=skKnown('mark','venom','slash','hex'))h+=skBtn('hunt',id,'Hunt for the pot','Fresh meat. Several days of food');
 if(id=skKnown('grave','drain','unmake','tide','rebirth','plague'))h+=skBtn('dead',id,'Call the fallen','The dead of your battles answer, and follow');
 return h?`<h3>Your skills</h3>${h}`:''}
function skSite(s,hos){let h='',id;if(s.kind==='tower')return'';
 if(!hos&&(id=skKnown('mend','aegis','ward','cauter','antid','phoenix')))h+=skBtn('heal',id,'Heal the sick','They will remember you here',s.id);
 if(s.kind==='town'&&(id=skKnown('smoke','mist','step','gale','hex')))h+=skBtn('purse',id,'Work the crowd','Light fingers. Gold if it goes well',s.id);
 if(s.kind!=='village'&&!hos&&(id=skKnown('storm','sun','burn','whirl','memory','exec','chain','tempest','blizz','ember','smite','frost')))h+=skBtn('show',id,'Give a display in the square','Renown, and a few coins in the hat',s.id);
 return h?`<h3>Your skills</h3>${h}`:''}
A.skuse=function(x){const[k,arg]=String(x).split(':'),p=S.p,m=me(),cp=S.camp,e=cp.enc,q=e&&cp.parties[e.id],T=p.tier,done=(t,kind)=>{note(t,kind||'up');UI.toast(t);prog();draw()};if(!skReady(k))return;
 if(k==='ambush'&&q){skSpend(k,5);S.ambushNext=1;return A.enc('fight')}
 if(k==='awe'&&q){skSpend(k,4);const r=myStr()/Math.max(1,pStr(q));if(r>.5){const g=Math.round(q.gold*.5)+ri(5,20);m.gold+=g;m.fame+=2;cp.enc=null;delParty(q);return done(`The sky answers you. ${cap(pName(q))} scatter and leave ${g} gold in the road.`)}return done('They laugh, and keep coming.','bad')}
 if(k==='sway'&&q){skSpend(k,6);const r=myStr()/Math.max(1,pStr(q)),room=partyCap()-troopN();if(r>1&&room>0){const n=Math.min(room,Math.max(1,Math.round(stN(q.tr)*.4)));cp.enc=null;delParty(q);recruit('b1',n,true);return done(`${n} of them take your coin and your road. The rest drift off.`)}return done(r>1?'You have no room for them.':'They spit. You are not strong enough to make promises.','bad')}
 if(k==='vanish'&&q){skSpend(k,3);cp.enc=null;q.cool=cp.t+2;q.chase=null;q.path=null;return done('When the dust settles you are simply not there.')}
 if(k==='tend'){skSpend(k,4);let n=0;for(const t of p.tr){n+=t.w||0;t.w=0}m.hp=Math.min(m.mhp,m.hp+Math.round(m.mhp*.3));return done(n?`${n} wounded are on their feet again.`:'You bind what small hurts there are.')}
 if(k==='speech'){skSpend(k,5);p.mor=Math.min(100,p.mor+12);return done('They cheer you hoarse. Morale rises.')}
 if(k==='ice'){skSpend(k,5);const f=3+T;p.food+=f;return done(`Frost on every sack and barrel. The stores will last ${f} days longer.`)}
 if(k==='hunt'){skSpend(k,3);const f=4+T*2;p.food+=f;return done(`You come back with a deer over the saddle. Food for ${f} more days.`)}
 if(k==='dead'){skSpend(k,7);const n=2+Math.min(8,Math.floor((p.n?.kills||0)/20));p.shades=(p.shades||0)+n;return done(`${n} shades rise out of old ground and fall in behind you.`)}
 const s=arg&&site(arg),g=s&&S.regions[s.reg];if(!s)return;
 if(k==='heal'){skSpend(k,6);m.fame+=2;p.stand=(p.stand||0)+1;g.w=clamp((g.w||50)+1,5,100);const gold=6*T;m.gold+=gold;return done(`You sit with the sick of ${s.n} until dark. They press ${gold} gold on you anyway.`)}
 if(k==='purse'){skSpend(k,4);if(rnd()<.72+m.stats.luck/600){const gold=ri(20,45)*T;m.gold+=gold;return done(`${gold} gold changes pockets and nobody is the wiser.`)}{const s0=p.stand||0;p.stand=Math.max(0,s0-2);const f=m.fac&&F(m.fac);return done('A hand closes on your wrist. You get away, but your face is known here now.'+(f&&s0>p.stand?` Word reaches the ${f.name}: standing ${s0} to ${p.stand}.`:''),'bad')}}
 if(k==='show'){skSpend(k,5);const gold=ri(8,20)*T;m.gold+=gold;m.fame+=3;return done(`The square of ${s.n} goes silent, then wild. ${gold} gold in the hat, and they will talk about it.`)}};
{const f0=fightParty;fightParty=function(q){const amb=S.ambushNext;S.ambushNext=0;if(!amb)return f0(q);const o=btOpen;btOpen=function(spec){btOpen=o;spec.ambush=1;return o(spec)};try{return f0(q)}finally{btOpen=o}};
 const e0=encV;encV=function(){const h=e0(),x=h&&S.p&&me()?skEnc():'';if(!x)return h;const i=h.lastIndexOf('</div>');return i<0?h+x:h.slice(0,i)+x+h.slice(i)};
 const c0=SH.camp;SH.camp=function(sh){const r=c0(sh);if(r)r[1]+=skCamp();return r};
 siteRule(function siteSkills(sh,r){if(r&&!sh.t){const s=site(sh.id),f=siteFac(s);r[1]+=skSite(s,f&&facHostile(f.id))}return r})}
/* ---------- the tree sheet ---------- */
/* what your blows carry once elements are joined */
/* the marks a blow carries. Four at full strength; someone carrying more spreads the same strength across them all */
function btProc(u,t,d){if(typeof synFieldHit==='function')synFieldHit(u,t);const P=u.proc,ch=Math.min(1,4/new Set(P).size),E=BT.U.filter(e=>e.team!==u.team&&e.st<2&&e!==t),nearE=R=>E.filter(e=>Math.hypot(e.x-t.x,e.y-t.y)<R),o={proc:1,big:1};
 if(P.includes('burn')&&t.st<2){t.dot=Math.max(t.dot||0,u.atk*.25*ch);t.dotT=4;t.dotC='#ff8a3c'}
 if(P.includes('venom')&&t.st<2){t.dot=Math.max(t.dot||0,u.atk*.18*ch);t.dotT=8;t.dotC='#9be36a'}
 if(P.includes('curse'))t.mark=Math.max(t.mark||0,BT.t+2*ch);
 if(P.includes('chill')&&Math.random()<.1*ch)t.stun=Math.max(t.stun||0,1);
 if(P.includes('leech'))u.hp=Math.min(u.mhp,u.hp+d*.1*ch);
 if(P.includes('cleave'))for(const e of nearE(24))btHit(u,e,d*.22*ch,o);
 if(P.includes('arc')&&Math.random()<.25*ch){const e=nearE(80).sort((a,z)=>Math.hypot(a.x-t.x,a.y-t.y)-Math.hypot(z.x-t.x,z.y-t.y))[0];if(e){btHit(u,e,d*.5,Object.assign({col:'#ffe27a'},o));BT.fx.push({k:'b',x:t.x,y:t.y,tx:e.x,ty:e.y,t:.18,c:'#ffe27a'})}}
 if(P.includes('twice')&&Math.random()<.18*ch&&t.st<2)btHit(u,t,d*.6,Object.assign({col:'#9fe3d0'},o))}
/* why a step cannot be taken yet, or '' if it can */
function treeWhy(n){if(treeHas(n.id))return'Yours';if(n.prev&&!treeHas(n.prev))return'Take the step before it first';if(n.slot==='u'&&treeSealed())return`Sealed. Nobody has held more than ${ULT_HOLD} ultimates while the Calamity still walks`;if(treePts()<n.cost)return`Needs ${n.cost} points`;return''}
function treeTake(id,which){const n=TNODE[id],m=me(),t=treeSt();if(!n||treeWhy(n))return;
 if(n.kind==='sk'){const sk=n.opts[which?1:0],had=S.p.sk.some(x=>x.id===sk);t.got.push(id);t.pick[id]=sk;learn(sk);t.add[id]=had?'lv':'new';if(!had){skLoad();skToggle(sk,1)}UI.toast(had?`${SK[sk].n} grows stronger`:`Learned ${SK[sk].n}`);
  if(n.slot==='u'&&synOpen().length&&!t.told){t.told=1;setTimeout(()=>UI.toast('Two ultimates answer each other. Something new has appeared on the tree'),1600)}}
 else{t.got.push(id);if(n.kind==='st')for(const k in n.give)m.stats[k]+=n.give[k];UI.toast(n.name)}sfx('up');buzz(20);prog()}
function synTake(a,b){const t=treeSt();if(!synOpen().some(p=>synKey(...p)===synKey(a,b))||treePts()<SYN_COST)return;t.syn.push([a,b]);sfx('ult');buzz(40);UI.toast(treeMaster()?'Master of All Elements':`${SYN_N[synKey(a,b)]} awakens`);
 if(treeMaster())note('Eight elements, joined four ways, become one thing. There is no name for what you are now.','up');prog()}
/* forgetting: everything the tree gave is handed back, and the points with it */
function treeReset(){const t=treeSt(),p=S.p,m=me();for(const id of t.got){const n=TNODE[id];if(n.kind==='st')for(const k in n.give)m.stats[k]=Math.max(1,m.stats[k]-n.give[k]);
  if(n.kind==='sk'){const i=p.sk.findIndex(x=>x.id===t.pick[id]);if(i>=0){if(t.add[id]==='lv')p.sk[i].lv=Math.max(0,p.sk[i].lv-1);else p.sk.splice(i,1)}}}t.got=[];t.add={};t.pick={};t.syn=[];t.told=0;skLoad();prog()}
A.tree=function(x){const[id,w]=String(x).split('|');if(id.startsWith('syn:'))synTake(...id.slice(4).split('+'));else treeTake(id,+w);treeRedraw()};A.tnode=function(id){UI.sheets.at(-1).sel=id;sfx('tap');treeRedraw()};A.skload=function(id){skLoad();skToggle(id);keepSheet()};
A.respec=function(){const p=S.p;if(!(p.respec>0)||!treeSt().got.length)return;p.respec--;treeReset();note('You drink the draught of forgetting. Everything you trained comes loose, ready to be shaped again.','up');UI.toast('Your points are returned');treeRedraw()};
const TV={x:null,y:null,zoom:1/* D-51: the wheel opens zoomed in; 'Show the whole tree' zooms out */,way:0};A.treeway=function(w){TV.way=+w?1:0;const sh=UI.sheets.at(-1);if(sh)sh.sel=null;sfx('tap');treeRedraw()};A.treezoom=function(){TV.zoom=TV.zoom?0:1;TV.x=null;treeRedraw()};function treeRedraw(){const e=document.querySelector('.sheet .body'),t=e?e.scrollTop:0;draw();const n=document.querySelector('.sheet .body');if(n)n.scrollTop=t}
document.addEventListener('scroll',e=>{if(e.target&&e.target.id==='treebox'){TV.x=e.target.scrollLeft;TV.y=e.target.scrollTop}},true);
/* where a synergy sits: on the corners of an unseen polygon around the tree, one corner for each synergy held or on offer */
function synSpots(){const t=treeSt(),C0=TSIZE/2,L=[...t.syn.map(q=>[q[0],q[1],1]),...synOpen().map(q=>[q[0],q[1],0])],N=L.length;
 return L.map(([a,b,on],i)=>{const g=-Math.PI/2+Math.PI/8+i*2*Math.PI/Math.max(N,1);return{a,b,on,id:'syn:'+synKey(a,b),x:C0+Math.cos(g)*436,y:C0+Math.sin(g)*436}})}
function treeSvg(sel){const m=me(),C0=TSIZE/2,seal=treeSealed(),t=treeSt(),mast=treeMaster();let s='',lab='';
 for(const id in TNODE){const n=TNODE[id];if(!!n.way!==!!TV.way)continue;const E=TEL(n.el),px=n.prev?TNODE[n.prev].x:C0,py=n.prev?TNODE[n.prev].y:C0,on=treeHas(id);s+=`<line x1="${px.toFixed(1)}" y1="${py.toFixed(1)}" x2="${n.x.toFixed(1)}" y2="${n.y.toFixed(1)}" stroke="${on?E[1]:'#5a4a36'}" stroke-width="${on?4:2}" ${on?'':'stroke-dasharray="3 5"'}/>`}
 for(const el in TV.way?WAY:ELEM){const E=TEL(el),n=TNODE[el+'.u'],got=TSLOT.filter(x=>treeHas(el+'.'+x)).length;lab+=`<text x="${n.lx[0].toFixed(1)}" y="${n.lx[1].toFixed(1)}" text-anchor="middle" dominant-baseline="middle" fill="${E[1]}" font-family="Cinzel,serif" font-weight="700" font-size="17">${E[0]}</text><text x="${n.lx[0].toFixed(1)}" y="${(n.lx[1]+17).toFixed(1)}" text-anchor="middle" fill="#b9a98a" font-size="12">${got}/8</text>`}
 let nodes='';for(const id in TNODE){const n=TNODE[id];if(!!n.way!==!!TV.way)continue;const E=TEL(n.el),on=treeHas(id),why=on?'':treeWhy(n),can=!on&&!why,near=!on&&(!n.prev||treeHas(n.prev)),u=n.slot==='u',sk=n.kind==='sk',r=u?24:sk?19:14,x=n.x.toFixed(1),y=n.y.toFixed(1),sup=on&&sk&&skCat(t.pick[id])==='sup',
   shape=sk&&!u?`<rect x="${(n.x-r).toFixed(1)}" y="${(n.y-r).toFixed(1)}" width="${r*2}" height="${r*2}" rx="6" transform="rotate(45 ${x} ${y})"`:`<circle cx="${x}" cy="${y}" r="${r}"`;
  nodes+=`<g data-a="tnode" data-x="${id}" style="cursor:pointer" opacity="${on||near?1:.6}"><circle cx="${x}" cy="${y}" r="${r+10}" fill="transparent"/>${id===sel?`<circle cx="${x}" cy="${y}" r="${r+11}" fill="none" stroke="#f1e6cc" stroke-width="2"/>`:''}${can?`<circle cx="${x}" cy="${y}" r="${r+6}" fill="none" stroke="${E[1]}" stroke-width="2" class="tpulse"/>`:''}
   ${shape} fill="${on?E[1]:'#2a2014'}" stroke="${u&&seal&&!on?'#7a6a5a':E[1]}" stroke-width="${on?2:2.5}"/><text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="${u?20:sk?15:14}" font-weight="700" fill="${on?'#1a120a':u&&seal?'#7a6a5a':E[1]}" style="pointer-events:none">${u?(!seal||on?(sup?'✚':'★'):'🔒'):sk?(sup?'✚':'✦'):'+'}</text>${(()=>{/* D-30: a picture on every step. A skill step shows the skill chosen, or the first on offer; a boon step has its own slot tree/<element>.<step>. No picture, and the mark above is what shows */const key=sk?'skill/'+((on&&t.pick[id])||n.opts[0]):'tree/'+id,url=typeof artUrl==='function'&&!(u&&seal&&!on)?artUrl(key):'';if(!url)return'';const cid='tc-'+id.replace('.','-'),ir=r-2;return`<clipPath id="${cid}"><circle cx="${x}" cy="${y}" r="${ir}"/></clipPath><image href="${url}" x="${(n.x-ir).toFixed(1)}" y="${(n.y-ir).toFixed(1)}" width="${ir*2}" height="${ir*2}" clip-path="url(#${cid})" opacity="${on?1:.83}" preserveAspectRatio="xMidYMid slice" style="pointer-events:none"/>`})()}<circle cx="${x}" cy="${y}" r="${Math.max(r,22)}" fill="transparent"/></g>`}
 /* synergies: only drawn once they can exist */
 let syn='',defs='';for(const q of TV.way?[]:synSpots()){const A_=ELEM[q.a],B_=ELEM[q.b],gid='sg'+q.a+q.b,x=q.x.toFixed(1),y=q.y.toFixed(1),can=!q.on&&treePts()>=SYN_COST;
  defs+=`<linearGradient id="${gid}"><stop offset=".5" stop-color="${A_[1]}"/><stop offset=".5" stop-color="${B_[1]}"/></linearGradient>`;
  syn+=`<g data-a="tnode" data-x="${q.id}" style="cursor:pointer">${q.id===sel?`<circle cx="${x}" cy="${y}" r="33" fill="none" stroke="#f1e6cc" stroke-width="2"/>`:''}${can?`<circle cx="${x}" cy="${y}" r="28" fill="none" stroke="url(#${gid})" stroke-width="2" class="tpulse"/>`:''}
   <polygon points="${[0,1,2,3,4,5].map(i=>(q.x+Math.cos(i*1.047+.52)*22).toFixed(1)+','+(q.y+Math.sin(i*1.047+.52)*22).toFixed(1)).join(' ')}" fill="url(#${gid})" fill-opacity="${q.on?1:.3}" stroke="url(#${gid})" stroke-width="3"/><text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="central" font-size="18" font-weight="700" fill="${q.on?'#1a120a':'#f1e6cc'}" style="pointer-events:none">❖</text></g>`}
 return`<svg style="${TV.zoom?`width:${TSIZE+120}px;height:${TSIZE+120}px;max-width:none`:'width:100%;height:auto'}" viewBox="-60 -60 ${TSIZE+120} ${TSIZE+120}" role="img" aria-label="Skill tree"><defs>${defs}<linearGradient id="mastg" gradientTransform="rotate(45)">${Object.values(ELEM).map((E,i)=>`<stop offset="${(i/7).toFixed(2)}" stop-color="${E[1]}"/>`).join('')}</linearGradient></defs>
  <circle cx="${C0}" cy="${C0}" r="338" fill="none" stroke="#3a2d1c" stroke-width="1"/><circle cx="${C0}" cy="${C0}" r="224" fill="none" stroke="#3a2d1c" stroke-width="1"/><circle cx="${C0}" cy="${C0}" r="124" fill="none" stroke="#3a2d1c" stroke-width="1"/>
  ${s}${syn}${mast?`<circle cx="${C0}" cy="${C0}" r="52" fill="none" stroke="url(#mastg)" stroke-width="7" class="tpulse"/>`:''}<g data-a="tnode" data-x="centre" style="cursor:pointer"><circle cx="${C0}" cy="${C0}" r="40" fill="#3a2d1c" stroke="${mast?'url(#mastg)':'#f2c94c'}" stroke-width="${mast?5:3}"/><text x="${C0}" y="${C0-4}" text-anchor="middle" font-size="22" fill="#f2c94c">✺</text><text x="${C0}" y="${C0+16}" text-anchor="middle" font-size="9.5" fill="#f1e6cc" font-family="Cinzel,serif">${esc((m.sss?.name||'Your gift').slice(0,16))}</text></g>${nodes}${lab}</svg>`}
const synText=(a,b)=>`${typeof synParts==='function'?synParts(a,b)+' ':''}${cap(ELEM[a][10])}, and ${ELEM[b][10]}. ${modText(Object.assign({},ELEM[a][8],Object.fromEntries(Object.entries(ELEM[b][8]).map(([k,v])=>[k,v+(ELEM[a][8][k]||0)]))))}.`;
SH.tree=function(sh){const p=S.p,pts=treePts(),L=skLoad(),t=treeSt(),n=TNODE[sh.sel],tot=Object.keys(TNODE).length,mast=treeMaster();t.seen=treeEarned();
 const first1=t.got.length?'':'<b>Your first point:</b> tap the first small step on any spoke. Each costs 1 point and is a lasting gift, with its figure shown before you spend. ';
 let card=TV.way?'<p class="dim">'+first1+'Tap a step to read it. These are ways of living, not of fighting: a commander, a merchant, a shadow, a ruler, a friend. Every step is a lasting gift. The star at each tip is that way\'s height, and you may hold only four heights in all, elements and ways together.</p>':'<p class="dim">'+first1+'Tap a step on the diagram to read it. Each element has a lesser skill, a greater skill and an ultimate, and each is a choice between a strike and a support. Circles are lasting gifts, and the star at each tip is that element\'s ultimate.</p>';
 const opt=(n,w)=>{const id=n.opts[w],k=SK[id],why=treeWhy(n);return`<div class="topt">${typeof skIcon==='function'?skIcon(id,38):''}<strong>${esc(k.n)}</strong> <small>${w?'support':'strike'}</small><br><small>${esc(k.d)}${k.p?` Power ${k.p}; about ${k.cd*4} seconds between uses.`:''}</small>${treeHas(n.id)?'':b(`Learn · ${n.cost} point${n.cost===1?'':'s'}`,'tree',n.id+'|'+w,'go',why?'disabled':'')}</div>`};
 if(n){const E=TEL(n.el),why=treeWhy(n),on=treeHas(n.id);
  if(n.kind==='sk'){const got=t.pick[n.id];card=`<div class="where here" style="border-color:${E[1]}"><strong style="color:${E[1]}">${E[0]} · ${TIERN[n.slot]}</strong> <small>${on?'You chose '+esc(SK[got].n)+'. The other road is closed unless you start over.':'Choose one. The other is closed to you unless you start over.'}</small>${on?opt(n,n.opts.indexOf(got)):opt(n,0)+opt(n,1)}${!on&&why?`<small>${esc(why)}</small>`:''}</div>`}
  else card=`<div class="where here" style="border-color:${E[1]}">${(()=>{const u=artUrl("tree/"+n.id);return u?icoBox(u,"",E[1],40):""})()}<strong style="color:${E[1]}">${esc(n.name)}</strong> <small>${E[0]} · ${n.way&&n.slot==='u'?'the height of this way. You may hold four such heights, elements and ways together, while the Calamity walks':'lasting gift'}</small><br>${esc(n.desc)}${on?'<br><small>You have this.</small>':`<div class="row" style="margin-top:8px">${b(`Learn · ${n.cost} point${n.cost===1?'':'s'}`,'tree',n.id,'go',why?'disabled':'')}${why?`<small>${esc(why)}</small>`:''}</div>`}</div>`}
 else if(String(sh.sel).startsWith('syn:')){const[a,b_]=sh.sel.slice(4).split('+'),on=t.syn.some(q=>synKey(...q)===synKey(a,b_)),open=synOpen().some(q=>synKey(...q)===synKey(a,b_));
  if(on||open)card=`<div class="where here" style="border-image:linear-gradient(${ELEM[a][1]},${ELEM[b_][1]}) 1"><strong>${esc(SYN_N[synKey(a,b_)])}</strong> <small>synergy of ${ELEM[a][0]} and ${ELEM[b_][0]} · always on</small><br>${esc(synText(a,b_))}${on?'<br><small>You have this.</small>':`<div class="row" style="margin-top:8px">${b(`Join them · ${SYN_COST} points`,'tree',sh.sel,'go',pts>=SYN_COST?'':'disabled')}<small>Each ultimate can be joined once. Choose its partner with care.</small></div>`}</div>`}
 else if(sh.sel==='centre')card=`<div class="where here"><strong>${esc(me().sss?.name||'Your gift')}</strong> <small>where you began</small><br>${mast?`<strong style="color:var(--gold)">Master of All Elements.</strong> ${modText(MASTER)}. Your blows carry every mark at once, each a little lighter for the company it keeps.`:'Every element grows out from this. It is said that someone who joined all eight would become something else.'}</div>`;
 const act=p.sk.filter(k=>skCat(k.id)),so=synOpen().length;
 return['Skills',`<p><strong style="color:var(--gold)">${pts}</strong> point${pts===1?'':'s'} to spend · ${t.got.length}/${tot} steps taken${t.syn.length?` · ${t.syn.length} synerg${t.syn.length===1?'y':'ies'}`:''}.</p>
 <div class="seg">${b('Elements','treeway','0',TV.way?'':'on')}${b('Ways of life','treeway','1',TV.way?'on':'')}</div>
 <div class="tsplit"><div><div id="treebox" class="${TV.zoom?'zoom':''}">${treeSvg(sh.sel)}</div><div class="row">${b(TV.zoom?'Show the whole tree':'Zoom in','treezoom')}<small class="dim">${treeFree()?'The Calamity has fallen. Nothing is sealed.':`Ultimates held: ${treeUlts()} of ${ULT_HOLD} while the Calamity walks.`}${so?' A synergy is waiting at the edge of the tree.':''}</small></div></div><div class="tside">${card}</div></div>
 ${TV.way?'<p class="dim">Nothing here needs choosing before a battle. What you have taken is always with you.</p>':`<h3>Taken into battle <small>${L.length}/4 · two strikes and two supports at most${treeFree()?'':', and two ultimates'}</small></h3>
 ${act.length?act.map(k=>{const o=SK[k.id],on=L.includes(k.id);return b(`${esc(o.n)} <small>${skCat(k.id)==='sup'?'Support':'Strike'}${ULTS.includes(k.id)?' ultimate':''}, level ${k.lv+1}. ${esc(o.d)}</small>`,'skload',k.id,'choice '+(on?'on':''),`aria-pressed="${on}"`)}).join(''):'<p class="dim">You know no battle skills yet. The second step of any element teaches one.</p>'}
 <p class="dim">Outside battle you can use every skill you know. Look for them on the road, in camp and in towns.</p>`}
 <h3>Starting over</h3><p class="dim">Points come with rank, victories, cleared gates, quests and the Tower, and a few from profit made in trade, land held and close bonds. A draught of forgetting returns every point you have spent, and lets you choose again between strike and support. Hermits on the road sometimes offer one, and the Tower leaves one every tenth floor.</p>
 ${b(`Drink a draught of forgetting<small>${p.respec>0?p.respec+' in your pack':'You have none'}</small>`,'respec','','choice',p.respec>0&&t.got.length?'':'disabled')}`]};
/* after any redraw, put the diagram back where the player left it (or on its centre the first time) */
{const d0=draw;draw=function(){d0();try{const bx=$('treebox');if(bx&&TV.zoom){if(TV.x===null){TV.x=(TSIZE-bx.clientWidth)/2;TV.y=(TSIZE-bx.clientHeight)/2}bx.scrollLeft=TV.x;bx.scrollTop=TV.y}
  if(S&&S.p&&me()&&!BT.on){const t=treeSt(),e=treeEarned();if(e>t.seen){if(t.seen)UI.toast(`Skill point gained. ${treePts()} to spend`);t.seen=e}
   /* draughts of forgetting: one from the Tower every tenth floor, one when the Calamity falls */
   const due=Math.floor((S.p.tower||0)/10)+(S.p.slain>0?1:0);if(due>(t.dr||0)){S.p.respec=(S.p.respec||0)+due-(t.dr||0);t.dr=due;if(S.p.tower||S.p.slain)UI.toast('You find a draught of forgetting')}}}catch(e){console.warn(e)}}}
/* a hermit on the road, now and then, with the same draught */
dayRule(function dayHermit(){try{const p=S.p;if(p&&me()&&S.camp.d%DAYS===7&&(p.respec||0)<2&&treeSt().got.length>=6&&rnd()<.3){p.respec=(p.respec||0)+1;note('A hermit shares your fire and leaves a small clay bottle behind. "For when you are tired of who you became."','up');UI.toast('A hermit leaves you a draught of forgetting')}}catch(e){console.warn(e)}})

