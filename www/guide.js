'use strict';
/* ---------- guidance: one-time tips when a system first appears, and ambitions the player chooses ----------
   Loaded last. It wraps draw, mvHud, btOpen and spoils instead of changing them. */
const TIPS={
 map:'This is the island. Tap a place to mark a route, then tap it again or press ▶ to ride. Time only passes while you travel or wait.',
 village:'Villages give volunteers and food. A few soldiers at your back make the roads much safer.',
 town:'Towns have a tavern for hired swords and companions, a market, work on the job board, guild halls and an arena.',
 castle:'Castles belong to lords. Enter the keep to swear an oath or ask for work, or train in the yard.',
 company:'Soldiers cost wages every week and food every day. Those who survive a fight can be promoted here.',
 deploy:'Before the fight, pick a group and tap inside the yellow band to place it. Choose an opening order for each group, or take one of the plans, then begin.',
 fight:'Tap a group\'s card to pick it. Time slows while you choose its order. Spears stop horse, horse rides down archers, and a shield wall shrugs off arrows.',
 amb:'Choose an ambition from the chip at the top of the map. It gives you something to aim for and pays a reward when you reach it.'};
const tipCtx=()=>(typeof BT!=='undefined'&&BT.on?'bt'+BT.phase:UI.view+UI.sheets.length+(UI.sheets.at(-1)?.k||''));
function tip(id){if(!META.set.tips||(META.tips||(META.tips={}))[id]||!TIPS[id])return;if(typeof SV!=='undefined'&&SV.on)return;/* cycle 218: not over a fight in the ring or a gate */if(typeof S!=='undefined'&&S&&S.camp&&S.camp.enc)return;/* not over a meeting on the road: it comes back at the next call */let e=$('tip');if(e&&!e.hidden)return;
 if(!e){e=document.createElement('div');e.id='tip';e.setAttribute('role','status');document.body.appendChild(e)}
 e.dataset.ctx=tipCtx();e.innerHTML=`<p>${esc(TIPS[id])}</p><button class="go" data-tip="${id}">Got it</button>`;e.hidden=false;e.classList.toggle('high',id==='deploy'||id==='fight')}
document.addEventListener('click',e=>{const x=e.target.closest('[data-tip]');if(!x)return;META.tips[x.dataset.tip]=1;saveMeta();$('tip').hidden=true;sfx('tap');if(S&&UI.view==='game'&&!BT.on)setTimeout(guideTick,250)});
/* ---------- ambitions ---------- */
const AMB=[ // id, name, what it asks, [have, need], reward
 ['five','Gather a following','Lead five soldiers or companions.',()=>[troopN(),5],{gold:40,mor:6}],
 ['blood','First blood','Win a battle in the field.',a=>[a.won,1],{fame:10,mor:8}],
 ['purse','A full purse','Hold 1,000 gold at once.',()=>[me().gold,1000],{fame:15}],
 ['fifteen','A proper company','Lead fifteen.',()=>[troopN(),15],{fame:20,gold:80}],
 ['rank','Rise a rank','Grow strong enough to be ranked higher than you are now.',a=>[S.p.rk-(a.rk0??S.p.rk),1],{gold:120,mor:6}],
 ['five wins','Five victories','Win five battles in the field.',a=>[a.won,5],{gold:200,fame:20}],
 ['banner','Under a banner','Swear to a realm, or raise a banner of your own.',()=>[me().fac?1:0,1],{fame:25}],
 ['tower','Ten floors up','Climb ten floors of the Tower of Trials.',()=>[S.p.tower||0,10],{gold:250,fame:20}],
 ['thirty','A warband','Lead thirty.',()=>[troopN(),30],{fame:40,gold:150}],
 ['fief','Land of your own','Hold a town, castle or village as its lord.',()=>[ambHeld(),1],{fame:60,gold:300}],
 ['twenty','A name the bards know','Win twenty battles in the field.',a=>[a.won,20],{fame:80,gold:400}],
 ['three','A realm in the making','Hold three places.',()=>[ambHeld(),3],{fame:120,gold:600}],
 /* D-34: something to aim for on the ways that are not war. A sixth entry names the way; the list offers the next one of each way */
 ['cargo','A first cargo','Carry goods to another town and sell them for more than you paid.',()=>[Math.min(1,(S.p.n.profit||0)>0?1:0),1],{fame:10,mor:4},'trade'],
 ['orders','Asked for by name','Fill three orders that towns have posted in their markets.',()=>[S.p.n.orders||0,3],{fame:25,gold:120},'trade'],
 ['trader','A known trader','Make 2,000 gold of profit carrying goods.',()=>[S.p.n.profit||0,2000],{fame:40,gold:200},'trade'],
 ['magnate','The one they borrow from','Make 15,000 gold of profit carrying goods.',()=>[S.p.n.profit||0,15000],{fame:150},'trade'],
 ['night','A hand in the dark','Rob a caravan by night and get away unseen.',()=>[S.p.n.night||0,1],{gold:60},'shadow'],
 ['backroom','The back room','Be let into the Hollow Court\'s back room. This is not the Thieves\' Guild of the guild halls, which anyone may join for a fee: the Court finds you, once you have robbed someone: ask in a town tavern.',()=>[S.p.thief?1:0,1],{fame:15,gold:100},'shadow'],
 ['ghost','Nobody saw','Rob five caravans by night without being seen.',()=>[S.p.n.night||0,5],{fame:60,gold:400},'shadow'],
 ['friend','Someone at your side','Have a companion march with you.',()=>[S.p.party.length,1],{mor:8,fame:5},'fellow'],
 ['bonds','Three who would follow','Hold three bonds of 60 or more.',()=>[/* DT21-R09: the living only; a dead mother's bond counted as a follower */Object.entries(me().rel||{}).filter(([id,r])=>r.v>=60&&C(id)&&C(id).alive).length,3],{fame:30,mor:8},'fellow'],
 ['fellowship','A fellowship','March with five companions. The Fellowship way makes room for them.',()=>[S.p.party.length,5],{fame:120,gold:300},'fellow'],
 ['oath','Something to march for','When five march with you, one of them will ask what it is for. Answer.',()=>[S.p.oath?1:0,1],{fame:150},'fellow'],
 ['rulings','A lord who is asked','Hold land, and rule on three matters brought to you.',()=>[S.p.n.rulings||0,3],{fame:120,gold:300},'crown']];
const AMB_WAY={five:'command',blood:'command',fifteen:'command','five wins':'command',thirty:'command',twenty:'command',purse:'self',rank:'self',tower:'self',banner:'crown',fief:'crown',three:'crown'},ambWay=x=>x[5]||AMB_WAY[x[0]]||'self',
 AMB_WAYN={command:'Command',trade:'Trade',shadow:'Shadow',crown:'Crown',fellow:'Fellowship',self:'Your own strength'};
function ambHeld(){const m=me();if(!m)return 0;return S.regions.filter(g=>g.lord===m.id||(g.o&&F(g.o)&&F(g.o).leader===m.id)).length}
function ambState(){const p=S.p;if(!p.amb)p.amb={cur:null,done:[],won:0};return p.amb}
const ambOf=id=>AMB.find(x=>x[0]===id),ambOpen=()=>{const a=ambState(),seen={};return AMB.filter(x=>!a.done.includes(x[0])&&!seen[ambWay(x)]&&(seen[ambWay(x)]=1))},
 ambPay=r=>[r.gold?r.gold+' gold':'',r.fame?r.fame+' renown':'',r.mor?'morale +'+r.mor:''].filter(Boolean).join(', ');
function ambCheck(){const m=me();if(!m||!S.p||S.over)return;const a=ambState(),x=a.cur&&ambOf(a.cur);if(!x)return;const[h,n]=x[3](a);if(h<n)return;
 const r=x[4];a.done.push(x[0]);a.cur=null;if(r.gold)m.gold+=r.gold;if(r.fame)m.fame=(m.fame||0)+r.fame;if(r.mor)S.p.mor=Math.min(100,S.p.mor+r.mor);
 say(`Ambition fulfilled: ${x[1]}. ${cap(ambPay(r))} gained.`,2,[m.id],'up');sfx('up');buzz(30);UI.toast(`Ambition fulfilled: ${x[1]}`);/* DT21-L04: the purse and morale in the header stayed at the old figures until the next action */setTimeout(()=>{try{draw()}catch(_){}},0)}
SH.amb=function(){const a=ambState(),cur=a.cur&&ambOf(a.cur);if(!cur&&S.p&&S.camp)S.p.ambSeen=Math.floor(S.camp.d/28);const line=x=>{const[h,n]=x[3](a);return`${esc(x[2])} <b>${num(clamp(h,0,n))}/${num(n)}</b>`};
 return['Ambition',`${cur?`<p class="where here"><strong>${esc(cur[1])}</strong><br>${line(cur)}<br><small>Reward: ${ambPay(cur[4])}</small></p><p class="dim">You may set it aside and choose another. Nothing is lost.</p>`:'<p>What will you set your company to? Choose one. Reaching it pays a reward, and then you choose again.</p>'}
 ${ambOpen().filter(x=>x!==cur).map(x=>`<button class="choice" data-a="amb" data-x="${x[0]}">${esc(x[1])}<small>${(v=>v[0]>=v[1]?'You have already done this: choose it to take the reward · ':'')(x[3](ambState()))}${AMB_WAYN[ambWay(x)]} · ${line(x)} · ${ambPay(x[4])}</small></button>`).join('')||'<p class="dim">You have done everything this list can ask. The island is yours to shape.</p>'}
 ${a.done.length?`<h3>Fulfilled</h3><p class="dim">${a.done.map(i=>esc(ambOf(i)?.[1]||i)).join(' · ')}</p>`:''}`]};
A.amb=function(id){const a=ambState();if(!ambOf(id)||a.done.includes(id))return;a.cur=id;a.rk0=S.p.rk;UI.sheets.pop();UI.toast('Ambition set: '+ambOf(id)[1]);ambCheck();draw()};
/* ---------- hooks ---------- */
function guideTick(){if(!S||UI.view!=='game'||!me()||!S.camp||BT.on||document.querySelector('.modal'))return;const top=UI.sheets.at(-1);
 if(!top){tip('map');if(META.tips?.map&&!ambState().cur)tip('amb')}else if(top.k==='site'){const s=site(top.id);if(s)tip(s.kind==='village'?'village':s.kind==='castle'?'castle':'town')}else if(top.k==='company')tip('company')}
{const d0=draw;draw=function(){d0();try{if(S&&me()&&S.p&&!S.over)ambCheck();const t=$('tip');if(t&&!t.hidden&&t.dataset.ctx!==tipCtx())t.hidden=true;guideTick()}catch(e){console.warn(e)}};
 const h0=mvHud;mvHud=function(){h0();const e=$('mvhud');if(!e||!S||!me()||!S.p)return;const a=ambState(),x=a.cur&&ambOf(a.cur);let t='Choose an ambition',cls=x?'':'warn';if(!x){/* cycle 162: the chip nagged for forty days. Once the list has been looked at it goes quiet for the season, unless a reward is waiting */const met=ambOpen().some(y=>{const v=y[3](a);return v[0]>=v[1]});if(met)t='An ambition is met: take the reward';else if(S.p.ambSeen===Math.floor(S.camp.d/28))cls='quiet'}if(x){const[h,n]=x[3](a);t=`${esc(x[1])} <b>${num(clamp(h,0,n))}/${num(n)}</b>`}
  e.insertAdjacentHTML('beforeend',`<button class="chip amb ${cls}" data-a="sheet" data-x="amb">${t}</button>`);
  /* cycle 146: unspent skill points were said only by a dot on the portrait and a line on the hero's page */
  const pts=typeof treePts==='function'?treePts():0;if(pts>0&&!(S.p.flags&&S.p.flags.intro)&&(typeof openStage!=='function'||openStage()>0))e.insertAdjacentHTML('beforeend',`<button class="chip warn pts" data-a="sheet" data-x="tree">${pts} skill point${pts===1?'':'s'} to spend</button>`)};
 const b0=btOpen;btOpen=function(spec){b0(spec);const t=$('tip');if(t)t.hidden=true;if(!spec.watch&&!BT.duel)tip(BT.phase==='plan'?'deploy':'fight')};
 const g0=btBegin;btBegin=function(q){g0(q);const t=$('tip');if(t)t.hidden=true;if(!BT.spec.watch&&!BT.duel&&!BT.auto)tip('fight')};
 const c0=btClose;btClose=function(){const t=$('tip');if(t)t.hidden=true;c0()};
 const s0=spoils;spoils=function(o,i,q){if(S&&S.p&&me())ambState().won++;return s0(o,i,q)}}
