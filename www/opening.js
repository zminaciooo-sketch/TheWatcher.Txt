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
function openKin(){const m=me(),L=(S.p.fam||[]).map(C).filter(c=>c&&c.alive);return L.find(c=>(m.par||[]).includes(c.id))||L.find(c=>c.age>=16)||L[0]||null}
function openDone(){const p=S.p;if(!p||!p.flags.first||p.flags.g1)return;p.flags.g1=1;if(!p.flags.awk){p.flags.awk=1;if(!p.scene)p.scene={gen:'wake'}}
}
const HOME={
 warm:['Home, before light',`{Who} is already up, standing in the doorway with a coat on over a nightshirt. "Something tore open past the far field in the night. The dogs will not go near it." A long look, the kind usually kept for weather. "Fifteen is old enough to be told. It is not old enough to be sent. So I am only telling you."`],
 cool:['Home, before light',`{Who} is at the window and does not turn round. "There is a tear in the air past the far field. It came in the night." A pause. "Somebody in this house will have to go and look at it, and I notice you are awake."`],
 sib:['Home, before light',`{Who} shakes you awake, eyes too wide. "There is a hole in the air past the far field. It is breathing. I went as close as the wall and I am not going closer." A swallow. "You are going to go and look, are you not. You always do."`]};
GEN.home=function(q){const w=C(q.who),m=me();if(!w||!w.alive||openGateI()<0)return null;const par=(m.par||[]).includes(w.id),k=!par?'sib':rel(m,w).v>=50?'warm':'cool',kn='Your '+kinName(m,w).toLowerCase(),fn=w.name.split(' ')[0],F=t=>t.replace(/^\{Who\}/,kn).replace(/\{Who\}/g,fn),[title,t0]=HOME[k],text=F(t0);
 return{id:'home',title,text,choices:[
  {t:'Go and look at it',ok:{text:'You take the old spear from behind the door.',run(){S.p.flags.toGate=2;return''}}},
  {t:'Sit down and eat first',ok:{text:F(par?`Bread, an egg, and nobody saying what everyone is thinking. {Who} puts a second egg on your plate without being asked.`:`You eat standing up, the two of you, out of the same pan. {Who} keeps looking at the door.`),fx:{bond:4},run(){S.p.food=(S.p.food||0)+3;S.p.flags.toGate=1;return'Food +3'}}},
  {t:'Not today',ok:{text:F(`{Who} nods as though that was the answer expected. The tear will still be there. They do not close on their own.`).replace(/^Your /,'Your '),run(){return''}}}]}};
GEN.wake=function(){const e=evs().find(v=>v.id==='awake');return e?{...e,text:'Whoever comes out of a gate alive is sent to town to be tested. '+e.text}:null};
function openGateSheet(i=openGateI()){if(i<0||!S.p.gates[i])return false;UI.sheets=[];open({k:'gate',i});return true}
/* the one thing somebody is waiting on you for: the first gate, else a gate asked by the person closest to you */
function threadGate(){const p=S.p,m=me();if(!p||!m)return-1;const f=openGateI();if(f>=0)return f;if(openStage()===0||typeof gateAsk!=='function')return-1;let best=-1,bv=-1e9;
 p.gates.forEach((g,i)=>{const a=gateAsk(g),w=a&&C(a.who);if(!w||!w.alive)return;const v=(m.rel[w.id]?.v||0)+((p.fam||[]).includes(w.id)?60:0)+(p.party.includes(w.id)?40:0)-g.rank*2;if(v>bv){bv=v;best=i}});return bv>=20?best:-1}
{const b0=A.begin;A.begin=function(){const fresh=!S||(UI.setup&&UI.setup.fresh);b0();const p=S&&S.p,m=me();if(!p||!m||!fresh)return;
  const kin=openKin();if(!kin)return;p.flags.first=1;p.flags.d0=S.camp?S.camp.d:0;p.gates.unshift({rank:0,reg:m.loc,rooms:3,red:false,first:1});
  if(typeof gateAsk==='function'){const a=gateAsk(p.gates[0]);if(a&&a.k==='kin')a.who=kin.id;else p.gates[0].ask={who:kin.id,k:'kin',i:0}}p.scene={gen:'home',who:kin.id};draw()};
 A.quick=function(){const i=META.slots.findIndex(s=>!s);if(i<0)return A.sheet('new');UI.newSlot=i;META.slot=i;newSetup(true);UI.setup.origin='native';UI.sheets=[];A.begin()};
 A.first=function(x){if(!busy())openGateSheet(x===undefined||x===''?threadGate():+x);draw()};
 const c0=A.choose;A.choose=function(i){const home=S.p&&S.p.scene&&S.p.scene.gen==='home';c0(i);const p=S.p;if(!home||!p)return;
  if(p.flags.toGate===2){p.flags.toGate=0;p.result=null;openGateSheet();draw()}};
 const n0=A.cont;A.cont=function(){const p=S.p,go=p&&p.flags.toGate===1;n0();if(go&&S.p){S.p.flags.toGate=0;if(!busy())openGateSheet();draw()}};
 const e0=enterGate;enterGate=function(i){const g=S.p.gates[i],first=g&&g.first;e0(i);const r=S.p.run;if(first&&r&&r.kind==='gate'){r.first=1;r.base=Math.min(r.base,Math.max(20,power(me())*OPEN_Q));if(SV.on&&SV.run===r){SV.q=clamp(r.base/Math.max(1,power(me())),.35,3.5);SV.msg='Drag to move. You strike by yourself.';SV.msgT=9;SV.aim=1}}};
 /* the first gate also says what it wants, once the first hint has gone */
 {const s0=svStep;svStep=function(dt){s0(dt);if(SV.aim&&SV.on&&SV.phase==='run'&&SV.t>9.5&&!(SV.msgT>0)){SV.aim=0;SV.msg='Outlast the clock and the lord of this gate comes. Chests are marked at the edge.';SV.msgT=9}}}
 const f0=finishRun;finishRun=function(clear){const first=S.p.run&&S.p.run.first;f0(clear);if(first)openDone()};
 const v0=svEnd;svEnd=function(how){const first=SV.run&&SV.run.first&&S.p.run===SV.run;v0(how);if(first&&S.p&&!S.p.run)openDone()};
 const o0=botV;botV=function(){let h=o0();if(me()){if(!openShow('co'))h=h.replace(/<button[^>]*data-x="people"[^>]*>.*?<\/button>/g,'');if(!openShow('bag'))h=h.replace(/<button[^>]*data-x="bag"[^>]*>.*?<\/button>/g,'')}return h};
 const h0=mvHud;mvHud=function(){h0();const e=$('mvhud');if(!e||!me()||!S.p)return;const st=openStage();
  for(const c of[...e.querySelectorAll('.chip')]){const t=c.textContent;if(/^Morale/.test(t)?(!st||S.p.mor>=30):/^Company/.test(t)?!openShow('co'):c.classList.contains('amb')?!openShow('amb'):false)c.remove()}
  const i=threadGate();if(i>=0){const g=S.p.gates[i],a=g.ask,w=a&&C(a.who);e.insertAdjacentHTML('beforeend',`<button class="chip ${st?'':'warn'} thread" data-a="first" data-x="${i}">${g.first?'The gate near home':'Gate at '+esc(S.regions[g.reg].n)}${w?' · '+esc(w.name.split(' ')[0])+' asked':''}</button>`)}};
 const t0=tip;tip=function(id){if(S&&S.p&&me()&&id!=='map'&&id!=='gate'&&(openStage()===0||id==='amb'&&!openShow('amb')||id==='company'&&!openShow('co')))return;t0(id)}}
