/* Tidings (director's branch, Vision item 8).
   The world goes on while you ride, fight and sleep, and the chronicle records it, but a player living one life
   never saw that record. This picks out what happened to the people you know and puts it where you look:
   a chip on the map, a page of news, and a tab in your own chronicle.
   Loaded after opening.js. It wraps say, mvHud, A.sheet and SH.log. Saved state: S.logN, S.p.tidN, e.n on log lines. */
{const s0=say;say=function(t,i,ids,k){const n0=S.log.length;s0(t,i,ids,k);const e=S.log.at(-1);if(e&&!e.n)e.n=S.logN=(S.logN||0)+1}}
/* someone whose news you would want: family, companions, anyone you have a real tie to, anyone of the cast you have met */
function tidKnown(c){const m=me(),p=S.p;if(!c||!m||!p||c.id===m.id)return 0;const v=m.rel[c.id]?.v||0;
 return(p.fam||[]).includes(c.id)?3:p.party.includes(c.id)?3:Math.abs(v)>=40?2:Math.abs(v)>=15||c.pm?1:0}
function tidWho(e){let best=null,bw=0;for(const id of e.ids){const c=C(id),w=tidKnown(c);if(w>bw){bw=w;best=c}}return best}
/* news you were not part of. unread only, or the last forty */
function tidList(unread){const p=S.p;if(!p||!me())return[];const from=unread?p.tidN||0:0,L=[];for(let i=S.log.length-1;i>=0&&L.length<40;i--){const e=S.log[i];if(!e.n||e.n<=from)break;if(e.ids.includes(S.me))continue;const c=tidWho(e);if(c)L.push([e,c])}return L}
function tidTie(c){const m=me(),p=S.p;if((p.fam||[]).includes(c.id)&&typeof kinName==='function')return'Your '+kinName(m,c).toLowerCase();if(p.party.includes(c.id))return'Rides with you';const v=m.rel[c.id]?.v||0;return v>=40?'A friend':v<=-40?'An enemy':v<=-15?'No friend of yours':'Someone you know'}
SH.tidings=function(){const from=UI.tidFrom||0,L=tidList(false);
 return['Tidings',L.length?`<p class="dim">What has happened to people you know, newest first. Tap a line to open them.</p>${L.map(([e,c])=>`<button class="choice" data-a="open" data-x="${c.id}">${esc(e.t)}<small>${e.n>from?'<b class="gold">New</b> · ':''}${esc(tidTie(c))} · ${SEASON[e.s]} ${e.y}${c.alive?'':' · dead now'}</small></button>`).join('')}`:'<p class="dim" style="margin-top:14px">No word of anyone you know. The more people you are tied to, the more of the island reaches you.</p>']};
{const a0=A.sheet;A.sheet=function(k){if(k==='tidings'&&S&&S.p){UI.tidFrom=S.p.tidN||0;S.p.tidN=S.logN||0}return a0(k)};
 const h0=mvHud;mvHud=function(){h0();const e=$('mvhud');if(!e||!me()||!S.p||(typeof openStage==='function'&&openStage()===0))return;const L=tidList(true);if(!L.length)return;
  const names=[...new Set(L.sort((a,z)=>tidKnown(z[1])-tidKnown(a[1])).map(x=>x[1].name.split(' ')[0]))];e.insertAdjacentHTML('beforeend',`<button class="chip tid" data-a="sheet" data-x="tidings">News of ${esc(names[0])}${names.length>1?' and '+(names.length-1)+' more':''}</button>`)};
 const l0=SH.log;SH.log=function(sh){const r=l0(sh);if(r&&me()&&S.p)r[1]=`<div class="row" style="margin-bottom:8px">${b(`Tidings of people you know${tidList(true).length?' ('+tidList(true).length+' new)':''}`,'sheet','tidings')}</div>`+r[1];return r}}

/* ---------- news you can answer (second list, item 1) ----------
   A death, a wedding or a birth close to you is something to go to. It stays open for two seasons: the map says
   where, being in that region plays it out with whoever is there, and not coming is remembered.
   Saved state: S.p.calls = [{n, kind, who, reg, until, hosts}]. Wraps say (again), campDaily and mvHud. */
const CALL_SEASONS=2,CALL_WORD={death:'burial',wed:'wedding',birth:'child'};
function callKind(e){return e.k==='death'?'death':e.k==='birth'?'birth':/ are married | marr(y|ies) /.test(e.t)?'wed':''}
function callHosts(c,kind){const m=me(),p=S.p,L=[];const add=x=>{if(x&&x.alive&&x!==m&&x!==c&&!L.includes(x)&&(x.loc===c.loc||(p.fam||[]).includes(x.id)))L.push(x)};
 if(kind!=='death')add(c);if((p.fam||[]).includes(c.id))for(const id of p.fam)add(C(id));for(const id in c.rel)if(['kin','spouse','lover'].includes(c.rel[id].t))add(C(id));return L.sort((a,z)=>tidKnown(z)-tidKnown(a)).slice(0,3)}
function callMaybe(e){const p=S.p,m=me();if(!p||!m||!m.alive||e.ids.includes(m.id))return;const kind=callKind(e);if(!kind)return;const c=e.ids.map(C).filter(Boolean).sort((a,z)=>tidKnown(z)-tidKnown(a))[0];if(!c||tidKnown(c)<2)return;
 const hosts=callHosts(c,kind);if(kind!=='death'&&!hosts.length)return;p.calls=p.calls||[];if(p.calls.some(x=>x.who===c.id&&x.kind===kind))return;p.calls.push({n:e.n,kind,who:c.id,reg:c.loc,until:S.tick+CALL_SEASONS,hosts:hosts.map(x=>x.id)});if(p.calls.length>3)p.calls.shift()}
const callHere=()=>{const pp=S.camp&&S.camp.pp;if(!pp)return-1;const s=pp.in&&site(pp.in);return regAt(s?s.x:pp.x,s?s.y:pp.y)};
const callName=c=>c.name.split(' ')[0];
GEN.call=function(q){const p=S.p,m=me(),k=(p.calls||[]).find(x=>x.n===q.n),c=k&&C(k.who);if(!k||!c)return null;const H=k.hosts.map(C).filter(x=>x&&x.alive),w=H[0],place=S.regions[k.reg]?.n||'home',T=p.tier-1,cost=[20,45,100,220,500][T]||20,N=callName(c),W=w?callName(w):'',
  all=(d,extra)=>()=>{for(const x of H)bond(m,x,d);if(k.kind!=='death')bond(m,c,d);p.calls=p.calls.filter(x=>x!==k);(c.rem||(c.rem=[])).push([year(),'came']);return(H.length?H.map(x=>callName(x)+' +'+d).join(' · '):'')+(extra?(H.length?' · ':'')+extra:'')},pay=(d)=>()=>{m.gold-=cost;return all(d,'Gold -'+cost)()};
 if(k.kind==='death')return w?{id:'call',title:`The burial of ${N}`,text:`${N} is already in the ground at ${place}; you are in time for what comes after. ${W} sees you across the yard and stops in the middle of a sentence.`,choices:[
   {t:'Stay, and sit up with them',ok:{text:`Nobody says much. You are handed a cup, then somebody's child, then a spade. It is enough to have been here.`,run(){passNow(1);return all(10)()}}},
   {t:`Say what ${N} was to you`,ok:{text:`You say it badly, and it is the right thing anyway. ${W} grips your arm hard enough to leave a mark.`,run:all(7)}},
   ...(m.gold>=cost?[{t:`Pay for the stone (${cost} gold)`,ok:{text:`A proper stone, with the name cut deep. ${W} cannot find anything to say, and does not need to.`,run:pay(9)}}]:[])]}
  :{id:'call',title:`The grave of ${N}`,text:`There is a new mound at ${place} and nobody standing at it. Somebody has left a cup, upside down.`,choices:[{t:'Stand there a while',ok:{text:`You say the things there was never a moment for. The wind does not answer, which is an answer.`,fx:{karma:2},run:all(0)}},{t:'Turn the cup the right way up, and go',ok:{text:'It seemed wrong to leave it like that.',run:all(0)}}]};
 if(k.kind==='wed')return{id:'call',title:`A wedding at ${place}`,text:`Trestles in the lane, a fiddle, somebody's uncle already asleep in a cart. ${N} sees you over the heads of the crowd and shouts your name as though it had been the one thing missing.`,choices:[
   {t:'Dance',ok:{text:`Badly, and for hours. By the end ${N} is laughing too hard to stand.`,run(){p.mor=Math.min(100,p.mor+6);return all(8,'Morale +6')()}}},
   ...(m.gold>=cost?[{t:`Give coin for the house (${cost} gold)`,ok:{text:`${N} tries to hand it back, twice, and then holds on to you instead.`,run:pay(11)}}]:[]),
   {t:'Raise one cup and slip away',ok:{text:`You were seen, and that was the point of coming.`,run:all(4)}}]};
 return{id:'call',title:`A child at ${place}`,text:`The house smells of milk and woodsmoke. ${W||N} puts the child in your arms before you have set down your pack, and watches to see what your face does.`,choices:[
   {t:'Hold the child',ok:{text:`It weighs nothing, and frowns at you like a magistrate. Something in the room loosens.`,run:all(8)}},
   ...(m.gold>=cost?[{t:`Leave something for the cradle (${cost} gold)`,ok:{text:`It goes into a jar on the high shelf, where such things are kept for later.`,run:pay(10)}}]:[])]}};
function callDaily(){const p=S.p,m=me();if(!p||!m||!m.alive||!p.calls||!p.calls.length)return;
 for(const k of p.calls.slice()){const c=C(k.who);if(!c){p.calls=p.calls.filter(x=>x!==k);continue}
  if(S.tick>k.until){p.calls=p.calls.filter(x=>x!==k);const H=k.hosts.map(C).filter(x=>x&&x.alive),d=k.kind==='death'?-8:-4;for(const x of H)bond(m,x,d);(c.rem||(c.rem=[])).push([year(),'away']);
   if(H.length)note(k.kind==='death'?`You were not there when they buried ${callName(c)}. ${callName(H[0])} does not bring it up. That is how you know.`:k.kind==='wed'?`${callName(c)}'s wedding went by without you. A place was kept at the table until dark.`:`The child at ${S.regions[k.reg]?.n||'home'} has a name now. You were not there to hear it given.`,'bad');continue}
  if(!busy()&&callHere()===k.reg&&sceneEv({gen:'call',n:k.n})){p.scene={gen:'call',n:k.n,who:k.hosts[0]||null};if(typeof MV!=='undefined')MV.run=false;return}}}
function callGo(n){const p=S.p,k=(p.calls||[]).find(x=>x.n===+n)||(p.calls||[])[0];if(!k||busy())return;const pp=S.camp.pp,L=campSites().filter(s=>regAt(s.x,s.y)===k.reg);if(callHere()===k.reg)return callDaily();if(!L.length)return;const s=L.sort((a,z)=>Math.hypot(a.x-pp.x,a.y-pp.y)-Math.hypot(z.x-pp.x,z.y-pp.y))[0];UI.sheets=[];goSite(s.id);MV.run=true;MV.follow=true}
A.call=function(n){callGo(n);draw()};
{const s1=say;say=function(t,i,ids,k){s1(t,i,ids,k);try{const e=S.log.at(-1);if(e&&S.p&&S.me)callMaybe(e)}catch(e){console.warn(e)}};
 dayRule(function dayCalls(){callDaily()});
 const h1=mvHud;mvHud=function(){h1();const e=$('mvhud'),p=S.p;if(!e||!me()||!p||!p.calls||!p.calls.length)return;const k=p.calls[0],c=C(k.who);if(!c)return;const left=k.until-S.tick;
  e.insertAdjacentHTML('beforeend',`<button class="chip warn call" data-a="call" data-x="${k.n}">${esc(callName(c))}'s ${CALL_WORD[k.kind]} · ${esc(S.regions[k.reg]?.n||'')} · ${left<=0?'this season':'by next season'}</button>`)}}
/* cycle 171: bad news stays in front of the player until it is read. The map's bottom line shows only the newest note, so
   "You cannot make the wages" was gone within the day (cycle 170). A note of kind 'bad' is marked unread; a red chip counts them; opening it clears them. */
{const n0=note;note=function(t,k){n0(t,k);const p=S.p;if(p&&k==='bad'&&p.life.length){const e=p.life.at(-1);if(e.t===t){e.u=1;e.d=S.camp?Math.floor(S.camp.d%DAYS)+1:0}}};
 /* cycle 175: played thirty days, the list was four things the player had already been shown on a card (two failed jobs, a lost gate). A bad note that is followed at once by a result card has been seen; only the ones that pass on the map's bottom line wait. */
 {const r0=res;res=function(){const p=S.p,e=p&&p.life.length?p.life.at(-1):null;if(e&&e.u)delete e.u;return r0.apply(this,arguments)}}
 const wrongNew=()=>S.p?S.p.life.filter(e=>e.u):[];
 SH.wrong=function(){const p=S.p,N=UI.wrongNew||[],L=p.life.filter(e=>e.k==='bad').slice(-5).reverse();
  return['What went wrong',L.length?`<p class="dim">The last things that went against you, newest first.</p>${L.map(e=>`<p>${N.includes(e)?'<b class="gold">New</b> · ':''}<small>${SEASON[e.s]} ${e.y}${e.d?', day '+e.d:''}</small><br>${esc(e.t)}</p>`).join('')}`:'<p class="dim">Nothing has gone against you yet.</p>']};
 const a0=A.sheet;A.sheet=function(k){if(k==='wrong'&&S&&S.p){UI.wrongNew=wrongNew();for(const e of UI.wrongNew)delete e.u}return a0(k)};
 const h0=mvHud;mvHud=function(){h0();const e=$('mvhud');if(!e||!me()||!S.p)return;const n=wrongNew().length;if(n)e.insertAdjacentHTML('beforeend',`<button class="chip warn wrong" data-a="sheet" data-x="wrong">${n===1?'Something went wrong':n+' things went wrong'}: read</button>`)}}

