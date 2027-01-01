/* The opening (director's branch, Vision item 5).
   One tap on the title starts a life with ordinary defaults. The first thing that happens is at home:
   someone in the family tells you a gate has opened nearby. That gate is short, weak and theirs to ask.
   Until it is over (or six days pass) the map shows only what is needed; the rest arrives after.
   Loaded last. It wraps A.begin, A.choose, A.cont, enterGate, finishRun, svEnd, botV, mvHud and tip, and adds A.quick and A.first. */
const OPEN_Q=.8,OPEN_DAYS=6;
/* 0 while the first days of a first life are still being shown one thing at a time, 1 afterwards */
function openStage(){const p=S&&S.p;if(!p||!p.flags||!p.flags.first||p.flags.g1)return 1;return S.camp&&S.camp.d-(p.flags.d0||0)>=OPEN_DAYS?1:0}
/* after the first gate each part of the game arrives when it first matters: the Bag with the first thing in it, the Company with
   the first person who marches with you or the first village or town you enter, ambitions with the first town or castle.
   Everything is shown after OPEN_ALL days whatever happened, and always in lives begun before this existed. */
const OPEN_ALL=20,OPEN_SAY={bag:'Your Bag: what you carry and wear',co:'Company: who marches with you',amb:'Ambitions: something to aim for'};
function openShow(k){const p=S&&S.p;if(!p||!p.flags||!p.flags.first)return true;/* cycle 67: whoever has recruited sees the company, whatever the stage. (The bag keeps its own rule: some lives begin carrying something, and the first morning is meant to show little) */if(k==='co'&&p.tr&&p.tr.length)return true;if(openStage()===0)return false;const f=p.flags;if(f['rv'+k])return true;const pp=S.camp&&S.camp.pp,s=pp&&pp.in&&site(pp.in),late=S.camp&&S.camp.d-(f.d0||0)>=OPEN_ALL;
 const now=late||(k==='bag'?p.inv.length>0:k==='co'?(typeof troopN==='function'&&troopN()>0)||!!s:k==='amb'?!!(s&&s.kind!=='village')||!!(typeof ambState==='function'&&ambState().cur):true);
 if(now){f['rv'+k]=1;if(!late&&typeof UI!=='undefined'&&UI.toast){const t=OPEN_SAY[k];setTimeout(()=>{try{UI.toast(t)}catch{}},700+['bag','co','amb'].indexOf(k)*1600)}}return now}
const openGateI=()=>S&&S.p?S.p.gates.findIndex(g=>g.first):-1;
function openKin(){const m=me(),L=(S.p.fam||[]).map(C).filter(c=>c&&c.alive),hk=typeof houseOf==='function'&&S.p.house&&houseOf().kin,lead=hk&&L.find(c=>(m.par||[]).includes(c.id)&&c.sex===hk);if(lead)return lead;return L.find(c=>(m.par||[]).includes(c.id))||L.find(c=>c.age>=16)||L[0]||null}
function openDone(){const p=S.p;if(!p||!p.flags.first||p.flags.g1)return;p.flags.g1=1;if(!p.flags.awk){p.flags.awk=1;if(!p.scene)p.scene={gen:'wake'}}
}
const HOME={
 warm:['Home, before light',`{Who} is already up, standing in the doorway with a coat on over a nightshirt. "Something tore open past the far field in the night. The dogs will not go near it." A long look, the kind usually kept for weather. "Fifteen is old enough to be told. It is not old enough to be sent. So I am only telling you."`],
 cool:['Home, before light',`{Who} is at the window and does not turn round. "There is a tear in the air past the far field. It came in the night." A pause. "Somebody in this house will have to go and look at it, and I notice you are awake."`],
 sib:['Home, before light',`{Who} shakes you awake, eyes too wide. "There is a hole in the air past the far field. It is breathing. I went as close as the wall and I am not going closer." A swallow. "You are going to go and look, are you not. You always do."`]};
GEN.home=function(q){const w=C(q.who),m=me();if(!w||!w.alive||openGateI()<0)return null;const par=(m.par||[]).includes(w.id),k=!par?'sib':rel(m,w).v>=50?'warm':'cool',kn='Your '+kinName(m,w).toLowerCase(),fn=w.name.split(' ')[0],F=t=>t.replace(/^\{Who\}/,kn).replace(/\{Who\}/g,fn),[title,t0]=HOME[k],text=F(t0);
 return{id:'home',title,text,choices:[
  {t:'Go and look at it',ok:{text:'You arm yourself with what hangs behind the door.',run(){S.p.flags.toGate=2;return''}}},
  {t:'Sit down and eat first',ok:{text:F(par?`Bread, an egg, and nobody saying what everyone is thinking. {Who} puts a second egg on your plate without being asked.`:`You eat standing up, the two of you, out of the same pan. {Who} keeps looking at the door.`),fx:{bond:4},run(){S.p.food=(S.p.food||0)+3;S.p.flags.toGate=1;return'Food +3'}}},
  {t:'Not today',ok:{text:F(`{Who} nods as though that was the answer expected. The tear will still be there. They do not close on their own.`).replace(/^Your /,'Your '),run(){return''}}}]}};
/* D-38: the introduction is the tutorial. A day at home before the gate: a parent trains you (what training does), someone sends you to
   market (buying food), your father or whoever raised you spars with you (a duel nobody can die in), then supper. The first card can skip
   the tasks; supper with the family still plays. Steps: 0 choose, 1 train, 2 market, 3 spar, 4 supper, then the old 'home' scene. */
function introKin(){const m=me(),L=(S.p.fam||[]).map(C).filter(c=>c&&c.alive),kin=openKin(),par=c=>(m.par||[]).includes(c.id),other=L.find(c=>c!==kin&&par(c))||L.find(c=>c!==kin&&c.age>=14)||kin,spar=L.find(c=>par(c)&&c.sex==='m')||L.find(c=>par(c))||L.find(c=>c.age>=16)||kin;return{kin,other,spar,all:L}}
const introVillage=()=>{const pp=S.camp.pp,h=pp.in&&site(pp.in);if(h&&h.kind==='village'&&!h.mkt)return h;return campSites().filter(s=>s.kind==='village'&&!s.mkt&&s.reg===me().loc).sort((a,b)=>Math.hypot(a.x-pp.x,a.y-pp.y)-Math.hypot(b.x-pp.x,b.y-pp.y))[0]||null},
 introMarket=()=>{const v=introVillage();if(!v)return false;const pp=S.camp.pp;if(pp.in!==v.id){pp.x=v.x;pp.y=v.y;pp.in=v.id}UI.sheets=[{k:'site',id:v.id}];return true};
GEN.intro=function(q){const m=me(),K=introKin();if(!K.kin)return null;const nm=c=>'your '+kinName(m,c).toLowerCase(),fn=c=>c.name.split(' ')[0],Cap=t=>t[0].toUpperCase()+t.slice(1),next=(n,now)=>{S.p.flags.inx=n;if(now)S.p.flags.inow=1},st=q.step|0;
 const HS=typeof houseOf==='function'?houseOf():{};if(st===0)return{id:'intro',title:'The day before',text:`${(m.par||[]).some(i=>C(i)&&C(i).alive)?'An ordinary day at home, the last one.':'An ordinary day, the last of its kind.'} ${Cap(nm(K.kin))}, ${fn(K.kin)}, ${S.p.house&&HS.day||'is already out in the yard'}${K.other!==K.kin?`, and ${nm(K.other)}, ${fn(K.other)}, is counting what is left in the larder`:''}. Nobody knows yet what the night will bring.`,choices:[
   {t:'Spend the day with them',ok:{text:'',run(){next(1,1);return''}}},
   {t:'Skip to the evening',ok:{text:'',run(){S.p.flags.iskip=1;next(4,1);return''}}}]};
 if(st===1){const tr=k=>({text:`${Cap(nm(K.kin))} does it beside you, slower than you and better. By noon your arms shake and ${fn(K.kin)} is not even breathing hard. "Again tomorrow. It only counts if you keep at it."`,fx:{bond:3},run(){const d=gain(k,3,true);next(2);return`${STATS[k]} +${d}. You can train like this any season, from your own page`}});
  return{id:'intro',who:K.kin.id,title:'The yard',text:`${Cap(nm(K.kin))} ${S.p.house&&HS.yard||'hands you the work nobody else wants. "You can do it badly or you can do it properly. Pick how."'}`,choices:[{t:'Split the winter wood (Strength)',ok:tr('str')},{t:'Chase the goats back down the hill (Agility)',ok:tr('agi')},{t:'Sit with the old book and the candle trick (Magic)',ok:tr('mag')}]}}
 if(st===2){const v=introVillage();/* D-59: the bar read seven weeks of food while the bin was shown empty. The house's store is set aside for the scene (two days are left) and comes back with the sack. */{const P=S.p;if(!P.flags.lardSet){P.flags.lardSet=1;P.flags.lard=Math.max(0,P.food-.5);P.food=Math.min(P.food,.5)}}return{id:'intro',who:K.other.id,title:'The larder',text:`${Cap(nm(K.other))} tips the flour bin so you can see the bottom of it. "That is the end of it. Take these to the market${v?' in '+v.n:''} and come back with a sack. People who run out of food on the road do not come home."`,choices:[
   {t:'Take the coins and go',ok:{text:'',run(){m.gold+=15;const P=S.p;P.flags.ifood=1;P.flags.food0=P.food;if(!introMarket()){P.flags.ifood=0;P.food+=10;larderBack();next(3,1)}else P.flags.inow=2;return''}}},
   {t:`Let ${fn(K.other)} go this time`,ok:{text:`${fn(K.other)} goes, and comes back with the sack and a look. The larder is full either way.`,run(){S.p.food+=10;larderBack();next(3);return'Food +10'}}}]}}
 if(st===3){const w=K.spar;return{id:'intro',who:w.id,title:'Before supper',text:`${Cap(nm(w))} throws you one of the two practice swords from behind the door. ${S.p.house&&HS.spar||'"Yard. Before the light goes. I will not hurt you, and you will not manage to hurt me, so there is nothing to be afraid of. Stand close and keep moving."'}`,choices:[
   {t:'Take the sword',ok:{text:'',run(){const P=S.p;P.flags.inow=2;P.result=null;bout(w.name,Math.max(20,power(m)*(S.p.house&&HS.pw||.45)),w,win=>{const M=me();if(!M||!S.p)return;M.hp=M.mhp;bond(M,w,win?5:3);S.p.result=null;S.p.scene={gen:'intro',step:4,won:win?1:2}},'A bout in the yard. Nobody is hurt');return''}}},
   {t:'Not tonight',ok:{text:`${fn(w)} puts both swords back behind the door without a word about it.`,run(){next(4);return''}}}]}}
 const all=K.all.filter(c=>c.age>=4),names=all.map(fn),list=names.length>1?names.slice(0,-1).join(', ')+' and '+names.at(-1):names[0],won=q.won;
 return{id:'intro',who:K.kin.id,title:'Supper',text:`${won===1?`"Put ${fn(K.spar)} on the ground, this one did," ${fn(K.kin===K.spar?K.other:K.kin)} tells the table, and ${fn(K.spar)} lets it stand. `:won===2?`${fn(K.spar)} says nothing about the yard, and passes you the bread first. `:''}${list} around one table, one lamp, the same stew as yesterday. You know every scratch on this table. Tomorrow will be the same as today; everybody here would bet on it.`,choices:[
   {t:`Ask ${fn(K.kin)} how things were at your age`,ok:{text:'',run(){for(const c of all)bond(m,c,2);bond(m,K.kin,3);S.p.flags.inx=9;S.p.flags.inow=1;return''}}},
   {t:'Eat, and listen to them talk',ok:{text:'',run(){for(const c of all)bond(m,c,3);S.p.flags.inx=9;S.p.flags.inow=1;return''}}}]}};
function introNext(){const p=S.p;if(!p||!p.flags.inx)return false;const n=p.flags.inx;p.flags.inx=0;p.flags.inow=0;p.result=null;const kin=openKin();if(n===9){p.flags.intro=0;larderBack()}p.scene=n===9?(kin?{gen:'home',who:kin.id}:null):{gen:'intro',step:n};return true}
GEN.wake=function(){const e=evs().find(v=>v.id==='awake');return e?{...e,text:'Whoever comes out of a gate alive is sent to town to be tested. '+e.text}:null};
function openGateSheet(i=openGateI()){if(i<0||!S.p.gates[i])return false;UI.sheets=[];open({k:'gate',i});return true}
/* the one thing somebody is waiting on you for: the first gate, else a gate asked by the person closest to you */
function threadGate(){const p=S.p,m=me();if(!p||!m||p.flags.intro)return-1;const f=openGateI();if(f>=0)return f;if(openStage()===0||typeof gateAsk!=='function')return-1;let best=-1,bv=-1e9;
 p.gates.forEach((g,i)=>{const a=gateAsk(g),w=a&&C(a.who);if(!w||!w.alive)return;const v=(m.rel[w.id]?.v||0)+((p.fam||[]).includes(w.id)?60:0)+(p.party.includes(w.id)?40:0)-g.rank*2;if(v>bv){bv=v;best=i}});return bv>=20?best:-1}
{const b0=A.begin;A.begin=function(){const fresh=!S||(UI.setup&&UI.setup.fresh);b0();const p=S&&S.p,m=me();if(!p||!m||!fresh)return;
  const kin=openKin();if(!kin)return;p.flags.first=1;p.flags.d0=S.camp?S.camp.d:0;p.gates.unshift({rank:0,reg:m.loc,rooms:3,red:false,first:1});
  if(typeof gateAsk==='function'){const a=gateAsk(p.gates[0]);if(a&&a.k==='kin')a.who=kin.id;else p.gates[0].ask={who:kin.id,k:'kin',i:0}}p.flags.intro=1;p.scene={gen:'intro',step:0};draw()};
 A.quick=function(){const i=META.slots.findIndex(s=>!s);if(i<0)return A.sheet('new');UI.newSlot=i;META.slot=i;newSetup(true);UI.setup.origin='native';UI.setup.house=pick(Object.keys(HOUSE));UI.sheets=[];A.begin()};
 A.first=function(x){if(!busy())openGateSheet(x===undefined||x===''?threadGate():+x);draw()};
 const c0=A.choose;A.choose=function(i){const home=S.p&&S.p.scene&&S.p.scene.gen==='home',intro=S.p&&S.p.scene&&S.p.scene.gen==='intro';c0(i);const p=S.p;if(intro&&p){if(p.flags.inow===1){introNext();draw()}else if(p.flags.inow===2){p.flags.inow=0;p.result=null;draw()}return}if(!home||!p)return;
  if(p.flags.toGate===2){p.flags.toGate=0;p.result=null;openGateSheet();draw()}};
 const n0=A.cont;A.cont=function(){const p=S.p,go=p&&p.flags.toGate===1;n0();if(S.p&&S.p.flags.inx&&!busy()){introNext();draw();return}if(go&&S.p){S.p.flags.toGate=0;if(!busy())openGateSheet();draw()}};
 {const sa0=siteAct;siteAct=function(x){sa0(x);const p=S.p;if(p&&p.flags.ifood&&p.food>(p.flags.food0||0)){p.flags.ifood=0;larderBack();UI.sheets=[];if(!busy()){p.result=null;p.scene={gen:'intro',step:3}}draw()}};A.introfood=function(){if(!busy()&&introMarket())draw()}}
 const e0=enterGate;enterGate=function(i){const g=S.p.gates[i],first=g&&g.first;e0(i);const r=S.p.run;if(first&&r&&r.kind==='gate'){r.first=1;r.base=Math.min(r.base,Math.max(20,power(me())*OPEN_Q));if(SV.on&&SV.run===r){SV.q=clamp(r.base/Math.max(1,power(me())),.35,3.5);SV.msg='Drag to move. You strike by yourself.';SV.msgT=9;SV.aim=1}}};
 /* the first gate also says what it wants, once the first hint has gone */
 {const s0=svStep;svStep=function(dt){s0(dt);if(SV.aim&&SV.on&&SV.phase==='run'&&SV.t>9.5&&!(SV.msgT>0)){SV.aim=0;SV.msg='Outlast the clock and the lord of this gate comes. Chests are marked at the edge.';SV.msgT=9}}}
 const f0=finishRun;finishRun=function(clear){const first=S.p.run&&S.p.run.first;f0(clear);if(first)openDone()};
 const v0=svEnd;svEnd=function(how){const first=SV.run&&SV.run.first&&S.p.run===SV.run;v0(how);if(first&&S.p&&!S.p.run)openDone()};
 const o0=botV;botV=function(){let h=o0();if(me()){if(!openShow('co'))h=h.replace(/<button[^>]*data-x="people"[^>]*>.*?<\/button>/g,'');if(!openShow('bag'))h=h.replace(/<button[^>]*data-x="bag"[^>]*>.*?<\/button>/g,'')}return h};
 const h0=mvHud;mvHud=function(){h0();const e=$('mvhud');if(!e||!me()||!S.p)return;const st=openStage();
  for(const c of[...e.querySelectorAll('.chip')]){const t=c.textContent;if(/^Morale/.test(t)?(!st||S.p.mor>=30):/^Company/.test(t)?!openShow('co'):c.classList.contains('amb')?!openShow('amb'):false)c.remove()}
  if(S.p.flags.ifood){e.insertAdjacentHTML('beforeend',`<button class="chip warn thread" data-a="introfood">Buy food at the market · they are waiting</button>`);return}
  const i=threadGate();if(i>=0){const g=S.p.gates[i],a=g.ask,w=a&&C(a.who);e.insertAdjacentHTML('beforeend',`<button class="chip ${st?'':'warn'} thread" data-a="first" data-x="${i}">${g.first?'The gate near home':'Gate at '+esc(S.regions[g.reg].n)}${w?' · '+esc(w.name.split(' ')[0])+' asked':''}</button>`)}};
 const t0=tip;tip=function(id){if(S&&S.p&&S.p.flags&&S.p.flags.intro)return;if(S&&S.p&&me()&&id!=='map'&&id!=='gate'&&(openStage()===0||id==='amb'&&!openShow('amb')||id==='company'&&!openShow('co')))return;t0(id)}}
/* cycle 144: on the larder errand the village page is about the errand. A new player was shown "Recruit 4 Red Recruits" in gold as the first thing on the page,
   with the coins meant for flour, and a button to raid their own village. Recruiting and raiding are back the moment the sack is bought. */
siteRule(function siteErrand(sh,r){const p=S.p;if(!r||sh.t||!p||!p.flags.ifood||typeof r[1]!=='string')return r;const s=site(sh.id);if(!s||s.kind!=='village')return r;
 let h=r[1].replace(/<h3>Volunteers[\s\S]*?(?=<h3)/,'').replace(/<button(?:(?!<\/button>)[\s\S])*?Raid the village(?:(?!<\/button>)[\s\S])*?<\/button>/,'');
 const i=h.indexOf('<h3');r[1]=(i<0?h:h.slice(0,i))+`<p class="twn"><b>The errand.</b> You came for a sack of food and you are holding the coins for it. "Buy grain and salt pork", below, is what they are waiting for at home.</p>`+(i<0?'':h.slice(i));return r});
/* cycle 145: the first map hint ("Tap a place to mark a route") stayed over the bottom of the map for seventeen days of riding, because only its own button closed it.
   Marking a route is the thing it teaches: doing that once closes it for good. */
{const learned=()=>{if(typeof META==='undefined'||!META.set)return;const T=META.tips||(META.tips={});if(T.map)return;T.map=1;if(typeof saveMeta==='function')saveMeta();const e=document.getElementById('tip'),x=e&&e.querySelector('[data-tip="map"]');if(x)e.hidden=true};
 const g0=goSite;goSite=function(id){const r=g0(id);if(S.camp&&S.camp.pp.dest)learned();return r};const p0=goPoint;goPoint=function(x,y){const r=p0(x,y);if(S.camp&&S.camp.pp.dest)learned();return r}}
function larderBack(){const P=S.p;if(P&&P.flags.lard){P.food+=P.flags.lard;P.flags.lard=0}}
