'use strict';
/* The cast, alive. Reads cast-major.js and cast-minor.js and makes those people real in a world:
   seeds them with their homes, factions and ties; makes their tendencies matter (in the world and toward you);
   lets you learn their past by growing close; gives each great one a request; and moves the six stories forward.
   Everything a save needs is in S.cast and on the characters themselves (c.cid, c.know, c.asked, c.pm). */
const CAST=[...CAST_MAJOR.map(e=>(e.major=1,e)),...CAST_MINOR],CASTI=Object.fromEntries(CAST.map(e=>[e.id,e])),
 FACK={crown:'Crown of Halvern',circle:'Ashen Circle',banner:'Red Banner',choir:'Choir of Dawn',court:'Hollow Court'},
 FACSEAT={'Crown of Halvern':'Halvern Keep','Ashen Circle':'Ashen Spire','Red Banner':'Redwater Ford','Choir of Dawn':'Dawn Chapel','Hollow Court':'Cinder Row'},
 CRANK={E:50,D:110,C:200,B:340,A:580,S:1050},CFAME={E:0,D:2,C:8,B:20,A:45,S:80},
 TEND=['bold','warm','honor','greed','roam','grudge'],TIEW={child:'kin',kin:'kin',spouse:'spouse',lover:'lover'},
 TIEN={child:['child','parent'],kin:['kin','kin'],spouse:['spouse','spouse'],lover:['lover','lover'],friend:['friend','friend'],mentor:['teacher','student'],rival:['rival','rival'],enemy:['enemy','enemy'],debt:['creditor','debtor']};
const castOf=c=>c&&c.cid?CASTI[c.cid]:null,castC=id=>S&&S.cast&&S.cast.ids[id]?C(S.cast.ids[id]):null,castName=id=>castC(id)?.name||CASTI[id]?.n||'someone',
 tend=(c,k)=>{const e=castOf(c);return e?+e.t[TEND.indexOf(k)]:5},castFac=k=>facs().find(f=>f.name===FACK[k]),regByName=n=>Math.max(0,S.regions.findIndex(r=>r.n===n)),
 castFill=t=>String(t).replace(/\[(\w+)\]/g,(m,id)=>CASTI[id]?castName(id):m),castRefs=t=>[...String(t).matchAll(/\[(\w+)\]/g)].map(x=>x[1]).filter(id=>CASTI[id]);
/* the five seats of power sit where their names say. Called by newWorld */
function castCaps(){return FAC.map(f=>regByName(FACSEAT[f[0]]))}
function castMk(e){const f=e.fac?castFac(e.fac):null,c=mk({name:e.n,sex:e.sex,age:e.age,cls:e.cls,fac:f?.id,traits:e.traits,goal:e.goal});
 const pool=skPool(e.rank==='E'?'D':e.rank);if(pool.length){c.sid=pick(pool);c.skill=[SK[c.sid].n,SK[c.sid].r]}
 /* strength is set to the middle of their rank, keeping the shape their class gave them */
 const want=(CRANK[e.rank]||110)*(e.age<16?.5:1)*(.97+rnd()*.12),k0=Math.max(.2,(want-(RANKB[c.skill[1]]||0))/Math.max(1,basePower(c)-(RANKB[c.skill[1]]||0)));for(const k in c.stats)c.stats[k]=Math.max(3,Math.round(c.stats[k]*k0));
 if(e.look)c.look=normLook({...c.look,...e.look},c.sex,c.cls);else if(e.age>=56)c.look.hair=e.age>=66?'#e6e2da':'#a59f98';
 c.cid=e.id;c.fac0=c.fac;c.home=c.loc=regByName(e.home);c.fame=CFAME[e.rank]||0;c.know=0;c.gold+=tend(c,'greed')*15;S.cast.ids[e.id]=c.id;if(e.lead&&f&&!S.cast.late){f.leader=c.id;if(f.kind==='kingdom')c.look.head='crown'}return c}
/* ties: written once, held both ways */
function castTies(only){for(const e of CAST)for(const s of e.ties||[]){let[b,type,v,la,lb]=s.split(':');const hid=b[0]==='!';if(hid)b=b.slice(1);if(only&&e.id!==only&&b!==only)continue;
  const A=castC(e.id),B=castC(b);if(!A||!B||S.cast.ties.some(t=>t.a===e.id&&t.b===b))continue;S.cast.ties.push({a:e.id,b,type,v:+v,la,lb,hid:hid?1:0});
  A.rel[B.id]={v:+v,t:hid?'':TIEW[type]||''};B.rel[A.id]={v:+v,t:hid?'':TIEW[type]||''};if(type==='child'&&!hid)B.par=[...(B.par||[]),A.id].slice(0,2)}}
const tiesOf=id=>S.cast.ties.filter(t=>t.a===id||t.b===id).map(t=>t.a===id?{o:t.b,l:t.la,r:t.lb,t}:{o:t.a,l:t.lb,r:t.la,t});
function castInit(){S.cast={ids:{},ties:[],flags:{},beat:{},next:{},log:{},said:{}};for(const th in CAST_THREADS){S.cast.beat[th]=0;S.cast.next[th]=S.tick+ri(3,9)}}
/* a new world: the cast is its people. A handful of strangers are added so that not everyone has a file */
function castSeed(){castInit();for(const e of CAST)if(!e.late)castMk(e);castTies();for(const f of facs())if(!f.leader)succeed(f);
 for(let i=0;i<8;i++)mk();const a=all();for(let i=0;i<60;i++){const x=pick(a),y=pick(a);if(x!==y&&!rel(x,y).v)bond(x,y,ri(-30,35))}}
/* a world from before the cast existed: they arrive */
function castEnsure(){if(!S||S.cast)return;castInit();S.cast.late=1;for(const e of CAST)if(!e.late)castMk(e);castTies();say('Word spreads of people nobody had thought to mention before. The island is more crowded than it looked.',2,[],'god')}
/* ---------- deeds: what choices and story beats can do ---------- */
function castOps(L){for(const[op,a,b,d,x]of L||[]){const A=castC(a),B=castC(b);
  if(op==='bond'&&A&&B){bond(A,B,d);const t=S.cast.ties.find(t=>(t.a===a&&t.b===b)||(t.a===b&&t.b===a));if(t)t.v=clamp(t.v+d,-100,100)}
  else if(op==='bondme'&&A&&me())bond(me(),A,b)
  else if(op==='host'){const f=castFac(a),g=castFac(b);if(f&&g)f.host[g.id]=g.host[f.id]=clamp((f.host[g.id]||20)+d,0,100)}
  else if(op==='goal'&&A&&GOALS[b]){A.goal=b;A.goal0=b}
  else if(op==='flag')S.cast.flags[a]=b
  else if(op==='know'&&A)A.know=Math.max(A.know||0,b)
  else if(op==='threat')S.threat=clamp(S.threat+a,0,99)
  else if(op==='die'&&A&&A.alive)kill(A,b,null,true)
  else if(op==='fac'&&A)A.fac=A.fac0=b?castFac(b)?.id||null:null
  else if(op==='lead'&&A){const f=castFac(b);if(f&&lands(f)&&A.alive){A.fac=A.fac0=f.id;f.leader=A.id}}
  else if(op==='tie'&&A&&B){let t=S.cast.ties.find(t=>(t.a===a&&t.b===b)||(t.a===b&&t.b===a));if(!t){t={a,b,la:TIEN[d][0],lb:TIEN[d][1]};S.cast.ties.push(t)}else if(t.type!==d){t.la=TIEN[d][0];t.lb=TIEN[d][1]}t.type=d;t.v=x;t.hid=0;A.rel[B.id]={v:x,t:TIEW[d]||''};B.rel[A.id]={v:x,t:TIEW[d]||''}}}}
/* ---------- who they are, in words ---------- */
function tendText(c){const e=castOf(c),T=k=>tend(c,k),L=[];if(!e)return'';
 L.push(T('warm')>=7?'Warms to people quickly':T('warm')<=3?'Slow to let anyone close':'');L.push(T('bold')>=8?'Would rather fight than wait':T('bold')<=2?'Avoids a fight when there is any other way':'');
 L.push(T('honor')>=7?'Judges you by what you have done to others':T('honor')<=2?'Does not much care how you came by it':'');L.push(T('greed')>=7?'Notices what a thing cost':T('greed')<=1?'Cannot be bought':'');
 L.push(T('roam')>=6?'Seldom in one place for long':T('roam')<=1?'Almost never leaves home':'');L.push(T('grudge')>=7?'Does not forget a wrong':T('grudge')<=2?'Forgives easily':'');
 const W={encourage:'being encouraged',tease:'being teased',ask:'being asked about themselves',news:'trading news',flirt:'being flirted with',gift:'gifts',help:'being helped',spar:'a bout in the yard',chat:'idle talk'},list=s=>(s||'').split(' ').filter(Boolean).map(k=>W[k]).filter(Boolean);
 const li=list(e.like),ha=list(e.hate);return L.filter(Boolean).join('. ')+'.'+(li.length?` Likes ${li.join(', ')}.`:'')+(ha.length?` Has no patience for ${ha.join(' or ')}.`:'')}
const castLikes=(c,k)=>{const e=castOf(c);return e?(' '+(e.like||'')+' ').includes(' '+k+' ')?1:(' '+(e.hate||'')+' ').includes(' '+k+' ')?-1:0:0};
function tieVisible(t){if(!t.hid)return true;const a=castC(t.a),b=castC(t.b);return(a?.know||0)>=2||(b?.know||0)>=2}
function castBlock(c){const e=castOf(c),m=me();if(!e)return'';const k=m?c.know||0:2,P=sub(c),pm=c.pm,th=e.th&&CAST_THREADS[e.th];
 const ties=tiesOf(e.id).filter(x=>tieVisible(x.t)&&castC(x.o)).map(x=>{const o=castC(x.o);return b(`${esc(o.name)}<small>${esc(cap(x.l))}${o.alive?'':' · dead'}</small>`,'open',o.id)}).join('');
 return`<div class="card castcard">${e.major&&k>=2?`<p><span class="pill">${esc(e.role)}</span>${th?` ${b(esc(th.n),'stories','','link')}`:''}</p>`:''}<p>${esc(e.first)}</p>
 ${k>=1?`<p>${esc(e.past)}</p>`:m?`<p class="dim">You do not know ${P[1]} well enough to have heard more. Ask about ${P[2]} life when you are closer.</p>`:''}
 ${e.secret?k>=2?`<p><em>${esc(e.secret)}</em></p>`:k>=1?`<p class="dim">There is something ${P[0]} ${P[0]==='they'?'are':'is'} not saying.</p>`:'':''}
 ${k>=1?`<p class="dim">${esc(tendText(c))}</p>`:''}${ties?`<h3>The people in ${P[2]} life</h3><div class="grid">${ties}</div>`:''}
 ${m&&pm?`<p class="dim">You met in ${SEASON[pm.s]} ${pm.y} at ${esc(pm.at)}.${pm.talk?` You have talked ${pm.talk} time${pm.talk>1?'s':''}.`:''}${pm.trav?` You have travelled together for ${pm.trav} season${pm.trav>1?'s':''}.`:''}${pm.spar?` You have crossed blades ${pm.spar} time${pm.spar>1?'s':''}, as friends.`:''}${pm.gift?` You have brought ${P[1]} ${pm.gift} gift${pm.gift>1?'s':''}.`:''}</p>`:''}</div>`}
function castMet(c){if(!c||c.pm||!S.p)return;const pp=S.camp?.pp;c.pm={y:year(),s:S.tick%4,at:pp&&pp.in&&site(pp.in)?site(pp.in).n:S.regions[c.loc]?.n||'the road'}}
{const c0=SH.char;SH.char=function(s){const r=c0(s),c=C(s.id);if(!S.cast||!c||!c.cid||c===me())return r;if(me()&&c.alive&&nearMe(c))castMet(c);const i=r[1].indexOf('<p>Wants to ');r[1]=i>=0?r[1].slice(0,i)+castBlock(c)+r[1].slice(i):r[1]+castBlock(c);return r}}
/* ---------- the stories page ---------- */
function castStories(){if(!S.cast)return'<p class="dim">This world has no stories of its own yet.</p>';let h='<p class="dim">What the island is quietly about. You learn more of each by knowing the people in it.</p>';
 for(const th in CAST_THREADS){const T=CAST_THREADS[th],M=CAST_MAJOR.filter(e=>e.th===th).map(e=>[e,castC(e.id)]).filter(x=>x[1]),deep=!me()||M.some(x=>(x[1].know||0)>=2),met=M.filter(x=>!me()||x[1].pm||(x[1].know||0)>0),L=S.cast.log[th]||[];
  h+=`<details ${L.length||met.length?'open':''}><summary><strong>${esc(T.n)}</strong></summary><p>${deep?esc(T.d):'<span class="dim">You have only heard the surface of this.</span>'}</p>
  ${L.slice(-6).map(x=>`<p><small>${SEASON[x[1]]} ${x[0]}</small><br>${esc(x[2])}</p>`).join('')}${met.length?`<div class="grid">${met.map(([e,c])=>b(`${esc(c.name)}<small>${(c.know||0)>=2||!me()?esc(e.role):c.alive?'Someone in it':'Dead'}</small>`,'open',c.id)).join('')}</div>`:'<p class="dim">You have met nobody who is part of it.</p>'}</details>`}return h}
/* ---------- talking: their voice, their past, what lands and what does not ---------- */
{const t0=GEN.talk;GEN.talk=function(q){const sc=t0(q),c=C(q.who),e=castOf(c),m=me();if(!e||!sc)return sc;const v=rel(m,c).v,P=sub(c),tier=v>=60?2:v>=25?1:0,line=Array.isArray(e.say)?e.say[Math.min(tier,e.say.length-1)]:e.say;
  if(line&&q.k%3!==0)sc.text=sc.text.replace(/"[^"]*"$/,'"'+line+'"');const tags=['encourage','tease','ask','news','flirt'];
  sc.choices.forEach((ch,i)=>{const tag=tags[i],lk=castLikes(c,tag),f=ch.ok.fx||(ch.ok.fx={});
   if(lk>0)f.bond=Math.round((f.bond||5)*1.6)+2;else if(lk<0){f.bond=-Math.abs(Math.round((f.bond||6)*.6))-2;ch.ok.text=tag==='ask'?`{Who} looks at you for a moment. "I would rather not." The subject is closed, and so, a little, are {they}.`:tag==='tease'?`{Who} does not find it funny, and lets you see that.`:tag==='encourage'?`"I did not ask to be handled," {they} say.`:tag==='flirt'?`{Who} lets the silence answer for {them}. It is a thorough answer.`:`{Who} has no interest in gossip and says so.`;delete ch.check;delete ch.bad}
   if(f.bond>0)f.bond=Math.max(1,Math.round(f.bond*(.6+tend(c,'warm')*.08)))});
  const ask=sc.choices[2];if(ask&&castLikes(c,'ask')>=0){const k=c.know||0,after=v+(ask.ok.fx?.bond||0);
   if(k<1&&after>=25){ask.ok.text=`{Who} is quiet for a while, and then, without being pressed, tells you. ${e.past}`;ask.ok.fx={bond:12,wit:1};ask.ok.run=()=>{c.know=1;return'You know '+P[1]+' better now'}}
   else if(k===1&&e.secret&&after>=60){ask.ok.text=`{Who} makes sure the door is shut. "I have not said this to anyone." ${e.secret}`;ask.ok.fx={bond:15,wit:2};ask.ok.run=()=>{c.know=2;return P[0]==='they'?'They have confided in you':cap(P[0])+' has confided in you'}}
   else if(k<1)ask.ok.text=`"${e.major?'That is a long story, and I do not know you':'Not much to tell. Not yet, anyway'}," {they} say, not unkindly.`;
   else if(k===1&&e.secret)ask.ok.text=`{They} tell you a little more about the old days. There is a place in the story {they} step around, every time.`}
  else if(ask&&castLikes(c,'ask')<0&&v>=(c.know?70:35)&&(c.know||0)<(e.secret?2:1)){const k=c.know||0;ask.ok.text=k?`{Who} is silent so long you think {they} will not answer. Then: ${e.secret}`:`"You keep asking," {they} say. "Fine." ${e.past}`;ask.ok.fx={bond:6};ask.ok.run=()=>{c.know=k+1;return''}}
  return sc}}
/* the one thing each of the great will ask of you */
GEN.castq=function(q){const c=C(q.who),e=castOf(c);if(!c||!e||!e.q)return null;const ok=t=>castRefs(t).every(id=>castC(id)?.alive);
 const ch=e.q.c.filter(x=>ok(x[0])&&ok(x[1])&&(x[3]||[]).every(o=>o[0]!=='bond'&&o[0]!=='tie'||(castC(o[1])&&castC(o[2])))).map(x=>({t:castFill(x[0]),ok:{text:castFill(x[1]),fx:{...(x[2]||{})},run(){castOps(x[3]);return''}}}));
 return{id:'castq',title:c.name,text:castFill(e.q.t),choices:ch}};
function castAsk(){const m=me(),p=S.p;if(!S.cast||!m||S.tick<(S.cast.askT||0))return null;const L=alive().filter(c=>c.cid&&!c.asked&&CASTI[c.cid]?.q&&(c.know||0)>=1&&rel(m,c).v>=45&&nearMe(c));if(!L.length)return null;const c=L.sort((a,z)=>rel(m,z).v-rel(m,a).v)[0];c.asked=1;S.cast.askT=S.tick+2;return{gen:'castq',who:c.id}}
{const n0=nextScene;nextScene=function(){castEnsure();const q=castAsk();if(q&&sceneEv(q)){S.p.scene=q;return}return n0()}}
/* ---------- dealing with them: what lands, what they remember, who will travel with you ---------- */
{const s0=soc;soc=function(a,id){const c=C(id),e=castOf(c),m=me(),p=S.p;if(!e||!c||busy()||p.acts<1)return s0(a,id);castMet(c);const tag={talk0:'chat',gift:'gift',help:'help',spar:'spar'}[a],v0=rel(m,c).v,pm=c.pm;
  if(a==='party'&&!p.party.includes(id)){if(power(c)>power(m)*2.5&&v0<70)return UI.toast(`${c.name.split(' ')[0]} is not ready to follow someone ${sub(c)[0]} would have to carry`);if(tend(c,'honor')>=7&&m.karma<-25)return UI.toast(`${c.name.split(' ')[0]} will not travel with someone of your reputation`);
   if(!e.major&&v0>=22&&v0<40&&p.party.length<3+wayK('pcap')&&c.age>=16&&!isLeader(c)){p.acts--;p.party.push(id);bond(m,c,8);const t=`${c.name} looks you over. "${e.say}" ${cap(sub(c)[0])} ${sub(c)[0]==='they'?'fetch':'fetches'} ${sub(c)[2]} things.`;note(t);res(c.name,t,'Joined your party');return prog()}}
  s0(a,id);if(a==='talk'||a==='talk0')pm.talk=(pm.talk||0)+1;if(a==='gift')pm.gift=(pm.gift||0)+1;if(a==='spar')pm.spar=(pm.spar||0)+1;
  const d=rel(m,c).v-v0,r=p.result;if(!tag||!c.alive)return;let x=0,why='';const lk=castLikes(c,tag),first=c.name.split(' ')[0];
  if(a==='spar'&&!d){x=lk>0?8:lk<0?-6:tend(c,'bold')>=7?4:0;why=x>0?`${first} enjoyed that`:x<0?`${first} did not want to fight you`:''}
  else if(d>0){if(lk>0){x=Math.round(d*.6);why=`${first} is glad of it`}else if(lk<0){x=-Math.round(d*1.4);why=a==='gift'?`${first} does not care for presents`:a==='help'?`${first} did not want help`:`${first} has no patience for small talk`}
   else{x=Math.round(d*(.6+tend(c,'warm')*.08))-d;if(a==='gift'||a==='help')x+=Math.round(d*(tend(c,'greed')-4)*.06);why=x>2?`${first} warms to you easily`:x<-2?`${first} is slow to warm`:''}}
  if(x){bond(m,c,x);if(r&&why)r.n=(r.n?r.n+' · ':'')+`${why} (${x>0?'+':''}${x})`}}}
/* in your party the bold hit harder and the careful last longer */
{const h0=heroUnit;heroUnit=function(c,team){const u=h0(c,team);if(c&&c.cid&&c.id!==S.me){const B=tend(c,'bold');if(B>=7)u.atk*=1+(B-6)*.03;else if(B<=3){u.mhp=Math.round(u.mhp*(1+(4-B)*.04));/* health is only set once the unit joins a battle; scaling an unset one made it not-a-number, which no blow could lower: every cautious authored character was unkillable on the field, and neither army could break (fixed cycle 48) */if(u.hp!=null)u.hp=Math.min(u.mhp,Math.round(u.hp*(1+(4-B)*.04)))}}return u}}
/* where they are: at home they keep to their own place in it, and stand at their own door */
const castSiteId=c=>{const e=castOf(c);if(!e||c.loc!==c.home)return null;const v=e.vil&&site('v'+c.home+'a');return v?v.id:'m'+c.home};
{const n0=nearMe;nearMe=function(c){const r=n0(c);if(!r||!c||!c.cid||!S.cast||!S.p||c.id===S.me||S.p.party.includes(c.id)||c.id===S.p.held)return r;if(typeof lordParty==='function'&&lordParty(c))return r;if(['spouse','lover'].includes(rel(me(),c).t))return r;const s=castSiteId(c),pp=S.camp.pp;return!s||!pp.in||pp.in===s}}
{const w0=whereIs;whereIs=function(c){const s=c&&c.cid&&!(typeof lordParty==='function'&&lordParty(c))?castSiteId(c):null;return s&&site(s)?site(s).n:w0(c)}}
{const r0=A.rideto;A.rideto=function(id){const c=C(id),s=c&&c.cid&&!lordParty(c)?castSiteId(c):null;if(s&&site(s)){UI.sheets=[];goSite(s);MV.run=true;MV.follow=true;return draw()}return r0.call(A,id)}}
/* companions notice where they are */
const HOMELINE=['I know every stone of this place.','Home. It is smaller every time.','Mind the third step by the well. Nobody ever fixes it.','If anyone here asks, I have been behaving.','I did not think I would see this place again so soon.'];
if(typeof siteOpen==='function'){const o0=siteOpen;siteOpen=function(id){o0(id);const s=site(id),p=S.p;if(!s||!p||!S.cast)return;for(const c of p.party.map(C)){const e=castOf(c);if(!e||!c.alive)continue;const key=c.cid+':'+id;if((S.cast.said[key]||-99)>S.tick-8)continue;
   const here=tiesOf(e.id).map(x=>[x,castC(x.o)]).find(([x,o])=>o&&o.alive&&o.id!==S.me&&!p.party.includes(o.id)&&tieVisible(x.t)&&castSiteId(o)===id),first=c.name.split(' ')[0];
   if(here){S.cast.said[key]=S.tick;const[x,o]=here,v=rel(c,o).v;UI.toast(`${first}: "${o.name.split(' ')[0]} is here. ${v>=30?'I should like to see '+sub(o)[1]+'.':v<=-30?'Keep me away from '+sub(o)[1]+'.':'We have things to say to each other.'}"`)}
   else if(s.reg===c.home&&castSiteId({...c,loc:c.home})===id){S.cast.said[key]=S.tick;UI.toast(`${first}: "${HOMELINE[wkHash(key)%HOMELINE.length]}"`)}}}}
/* ---------- death: the great are hard to kill by accident, and nobody dies unnoticed ---------- */
/* who will fight, and who will not: the careful do not start duels, the meek decline them */
{const d0=duel;duel=function(a,b,why){if(S.cast&&a.id!==S.me&&b.id!==S.me&&!a.cal&&!b.cal){if(a.cid&&tend(a,'bold')<=4)return;if(b.cid&&tend(b,'bold')<=2){if(rnd()<.3)say(`${b.name} declines a challenge from ${a.name}, and does not seem to mind what is said about it.`,1,[b.id,a.id]);bond(a,b,-5);return}}return d0(a,b,why)}}
const castStoryOpen=e=>e&&e.major&&S.cast&&(S.cast.beat[e.th]||0)<CAST_BEATS.filter(x=>x.th===e.th).length;
{const k0=kill;kill=function(c,why,by,force){const e=castOf(c);
  if(c&&c.alive&&!force&&S.cast&&by&&by.cid&&by.id!==S.me&&!c.cal){const tied=e&&tiesOf(e.id).some(x=>x.o===by.cid);
   if((tied&&(castStoryOpen(e)||castStoryOpen(castOf(by))))||(tend(by,'honor')>=6&&rnd()<.85)){c.hp=20;emo(c,{anger:25,pride:-20});say(tend(by,'honor')>=6?`${by.name} has ${c.name} at sword-point at ${S.regions[c.loc].n}, and steps back.`:`${by.name} leaves ${c.name} bleeding at ${S.regions[c.loc].n}. It is not finished between them.`,e&&e.major?2:1,[by.id,c.id],'war');return false}}
  if(e&&c.alive&&!force&&S.cast&&(!by||by.id!==S.me)&&rnd()<(e.major?.75:.4)){c.hp=20;emo(c,{fear:20,anger:15});if(rnd()<.5)say(`${c.name} is carried home from ${S.regions[c.loc].n}, badly hurt, and lives.`,1,[c.id]);return false}
  const was=c&&c.alive,r=k0(c,why,by,force);if(!r||!was||!e||!S.cast)return r;const m=me();
  for(const x of tiesOf(e.id)){const o=castC(x.o);if(!o||!o.alive)continue;const close=['child','kin','spouse','lover','friend','mentor'].includes(x.t.type)&&x.t.v>=20,foe=['rival','enemy'].includes(x.t.type)||x.t.v<=-30;
   if(close){emo(o,{grief:45,anger:by?25:5,joy:-20});if(by&&by.alive&&by!==o){bond(o,by,-55);if(tend(o,'grudge')>=6||tend(o,'bold')>=7){o.goal='revenge';o.goal0=o.goal0||CASTI[o.cid].goal}
     if(by.id===S.me)note(`${o.name} will not forgive you for ${c.name}.`,'bad');else if(tieVisible(x.t))say(`${o.name} swears to find ${by.name}, for ${c.name}.`,2,[o.id,by.id],'war')}
    else if(tieVisible(x.t)&&rnd()<.6)say(`${o.name} buries ${c.name}, ${x.r}.`,m&&rel(m,o).v>=25?2:1,[o.id])}
   else if(foe){emo(o,{pride:10});if(by&&by.id===S.me)bond(o,by,12)}}
  if(c.cid==='aldric'){const h=S.cast.flags.heir&&castC(S.cast.flags.heir),f=castFac('crown');if(h&&h.alive&&f&&lands(f)&&f.leader!==h.id){f.leader=h.id;h.fac=f.id;say(`A letter in the dead king's hand is read in the hall. ${h.name} is crowned.`,3,[h.id],'power')}}
  return r}}
/* ---------- each season ---------- */
const TIEBEAT={kin:[['{a} and {b} are seen walking together at {p}, saying little.',6],['{a} sends {b} a letter that takes three days to answer.',4],['{a} and {b} quarrel at {p}, as family does.',-8]],
 child:[['{a} sends for {b}. They talk until the candles need changing.',7],['{a} and {b} disagree, at length, about what {b} should be doing with a life.',-7],['{b} goes home to see {a} and stays longer than planned.',8]],
 spouse:[['{a} and {b} are seen laughing at something nobody else heard.',6],['{a} and {b} sit up late over an old argument.',-5]],lover:[['{a} and {b} find an hour nobody else knows about.',8],['A letter passes between {a} and {b}. It is read more than once.',6]],
 friend:[['{a} and {b} share a table at {p} until it is the only one lit.',6],['{a} turns up at {b}\'s door with a bottle and no reason.',7],['{a} does {b} a favour and refuses to hear about it.',8]],
 mentor:[['{a} goes to {b} with a question, and comes away with three.',6],['{b} watches {a} work for an hour and corrects one thing.',5],['{a} finally does it the way {b} taught, and is annoyed that it works.',7]],
 rival:[['{a} and {b} meet at {p}. Each is carefully polite. Everyone else leaves the room.',-5],['{a} hears what {b} has done lately, and trains until dark.',-3],['{a} and {b} cross blades at {p}. It is called a friendly bout.',-6],['{a} is heard to say something almost generous about {b}.',8]],
 enemy:[['{a} and {b} pass on the road at {p}. Hands rest on hilts until they are out of sight.',-6],['{a} learns that {b} has been asking after them, and doubles the watch.',-5],['Someone in {b}\'s household is found to be in {a}\'s pay.',-9]],
 debt:[['{a} pays {b} a little of what is owed. It is not much. It is noticed.',6],['{b} reminds {a}, gently, of what is owed.',-5]]};
function castTieBeat(){const L=S.cast.ties.filter(t=>castC(t.a)?.alive&&castC(t.b)?.alive);if(!L.length)return;const t=pick(L),a=castC(t.a),b=castC(t.b),m=me(),bt=pick(TIEBEAT[t.type]||TIEBEAT.friend);let d=bt[1];
 if(d<0&&t.type==='rival'&&tend(a,'bold')+tend(b,'bold')>=14&&rnd()<.25){const w=power(a)*rnd()>power(b)*rnd()?a:b,l=w===a?b:a;w.fame+=3;l.stats[pick(['str','agi','mag'])]+=2;emo(l,{anger:15,pride:-10});bond(a,b,-8);t.v=clamp(t.v-4,-100,100);if(!t.hid)say(`${w.name} beats ${l.name} in front of witnesses at ${S.regions[w.loc].n}. ${l.name} will remember it.`,1,[w.id,l.id]);return}
 if(d<0)d=Math.round(d*(.6+(tend(a,'grudge')+tend(b,'grudge'))*.05));else d=Math.round(d*(.6+(tend(a,'warm')+tend(b,'warm'))*.05));bond(a,b,d);t.v=clamp(t.v+Math.sign(d),-100,100);
 const near=m&&(rel(m,a).v>=25||rel(m,b).v>=25);if(!tieVisible(t)||rnd()>(near?.9:.45))return;say(bt[0].replace(/\{a\}/g,a.name).replace(/\{b\}/g,b.name).replace('{p}',S.regions[rnd()<.5?a.loc:b.loc].n),near?2:1,[a.id,b.id])}
function castBeat(th){const C0=S.cast,B=CAST_BEATS.filter(x=>x.th===th);let i=C0.beat[th]||0;while(i<B.length){const x=B[i];
  if(x.unless&&C0.flags[x.unless]){i++;continue}if(!(x.need||[]).every(id=>castC(id)?.alive)){i++;continue}
  if(x.dead&&!x.dead.every(id=>{const c=castC(id);return!c||!c.alive})){C0.beat[th]=i;C0.next[th]=S.tick+2;return}
  if(x.spend&&C0.flags[x.spend]){delete C0.flags[x.spend];C0.beat[th]=i;C0.next[th]=S.tick+4;return}
  const ids=castRefs(x.t).map(id=>castC(id)?.id),t=castFill(x.t);(C0.log[th]=C0.log[th]||[]).push([year(),S.tick%4,t]);say(t,(x.ops||[]).some(o=>o[0]==='die'||o[0]==='lead')?3:2,ids,'power');castOps(x.ops);C0.beat[th]=i+1;C0.next[th]=S.tick+ri(5,9);return}
 C0.beat[th]=i;C0.next[th]=1e9}
function castArrive(){const L=CAST.filter(e=>!S.cast.ids[e.id]);if(!L.length||adults().length>150)return;const e=pick(L),c=castMk(e);castTies(e.id);const t=tiesOf(e.id).filter(x=>tieVisible(x.t)&&castC(x.o)?.alive)[0];
 say(`${c.name} arrives at ${S.regions[c.loc].n}${t?', asking after '+castC(t.o).name:''}.`,2,[c.id])}
function castTick(){castEnsure();const m=me(),p=S.p,R=S.regions;
 for(const c of alive()){const e=castOf(c);if(!e)continue;const inParty=p&&p.party.includes(c.id);
  if(c.age>=18&&!c.grown&&e.age<18){c.grown=1;c.cls=e.cls;c.look.fit=CLS[e.cls].fit;c.goal=e.goal}
  if(c.goal!==(c.goal0||e.goal)&&c.goal!=='revenge'&&rnd()<.6)c.goal=c.goal0||e.goal;else if(c.goal==='revenge'&&tend(c,'grudge')<=4&&rnd()<.3)c.goal=c.goal0||e.goal;
  /* they belong where they belong: a schemer thrown out drifts, and may be let back, but does not turn up running someone else's church */
  if(c.fac!==c.fac0&&!(m&&c.fac&&c.fac===m.fac)){const f0=F(c.fac0);if(c.fac&&!isLeader(c))c.fac=f0&&lands(f0)?c.fac0:null;else if(!c.fac&&f0&&lands(f0)&&rnd()<.15){c.fac=c.fac0;say(`${c.name} is quietly allowed back into the ${f0.name}.`,1,[c.id])}}
  if(inParty){if(c.pm)c.pm.trav=(c.pm.trav||0)+1;continue}
  if(c.held){}else if(!(typeof lordParty==='function'&&S.camp&&lordParty(c))){const ro=tend(c,'roam');if(c.loc!==c.home){if(rnd()<.55-ro*.05)c.loc=c.home}else if(rnd()<ro*.035&&R[c.loc].adj.length)c.loc=pick(R[c.loc].adj)}
  if(!m||c===m)continue;const r=c.rel[m.id];if(!r)continue;const H=tend(c,'honor'),G=tend(c,'grudge');
  if(H>=7&&m.karma<-20&&r.v>-40){bond(m,c,-3);if(r.v>=20&&!c.warned){c.warned=1;note(`${c.name} has heard what you have been doing, and looks at you differently.`,'bad')}}else if(H>=7&&m.karma>30&&r.v>0&&r.v<70)bond(m,c,1);else if(H<=2&&m.karma<-20&&r.v>0&&r.v<60)bond(m,c,1);
  if(r.v<0&&G<=3)bond(m,c,2);
  if(r.v>=40&&!nearMe(c)&&rnd()<.07){const line=Array.isArray(e.say)?e.say[Math.min(r.v>=60?2:1,e.say.length-1)]:e.say;note(`A letter from ${c.name}, from ${R[c.loc].n}: "${line}"`,'up');bond(m,c,2);if(tend(c,'warm')>=7&&rnd()<.35&&typeof mkUse==='function'){addItem(mkUse('potion'));note(`${c.name.split(' ')[0]} has sent something with it, wrapped in cloth.`,'up')}}}
 if(p&&m&&!p.oathStay)for(const id of[...p.party]){const c=C(id);if(c&&c.cid&&tend(c,'honor')>=7&&m.karma<-40){p.party=p.party.filter(i=>i!==id);bond(m,c,-20);note(`${c.name} leaves your company. "I will not be part of this."`,'bad')}}
 const n=1+Math.floor(S.cast.ties.length/45);for(let i=0;i<n+1;i++)castTieBeat();
 for(const th in CAST_THREADS)if(S.tick>=(S.cast.next[th]||0))castBeat(th);
 if(rnd()<.2)castArrive();
 for(const t of S.cast.ties){const a=castC(t.a),b=castC(t.b);if(!a||!b||!a.alive||!b.alive)continue;const v=rel(a,b).v,d=Math.sign(t.v-v)*Math.min(3,Math.abs(t.v-v));if(d)bond(a,b,d)}}
{const w0=worldTick;worldTick=function(){w0();if(S)castTick()}}
Object.assign(A,{stories(){UI.wtab='stories';open({k:'world'})}});
/* ---------- D-34, D-39: the company talks. Two companions with a written tie between them have it out, once, by the fire. ----------
   PAIR_WRITTEN holds scenes written for one pair (key: the two ids in alphabetical order, joined by +). Any other tied pair gets a scene built from the tie's own
   words (what each is to the other). Each choice: [label, what happens, hero effects, [[idA,idB,bond] ...]] where 'me' is the hero. To add a scene, add a row. */
const PAIR_WRITTEN={
 'ash+cassian':{t:'Cassian Voss deals cards by the fire, for nobody. Ash sits on the far side of it on a rock, higher than everyone, the way a cat picks a shelf. "You took something," Cassian says pleasantly, not looking up. "I do not know what. I know the Queen counted twice last month." Ash says nothing at all, very loudly.',
  c:[['Change the subject, badly','You ask Cassian whether he cheats at solitaire. "Only when I am losing," he says, and lets it go. For tonight. Ash\'s shoulders come down an inch.',{},[['me','ash',10]]],
     ['"It is not your book yet."','"Yet," he repeats, delighted. "You hear that, stray? Even your friends think it is a matter of time." But he gathers the cards and goes to bed, and Ash looks at you for a long moment before climbing down.',{},[['me','ash',14],['me','cassian',-8],['ash','cassian',-8]]],
     ['Leave them to it','By morning neither has moved and neither has slept. Ash is the one who looks tired.',{},[['ash','cassian',-6]]]]},
 'garrick+ren':{t:'Garrick Hale watches his son go through the sword forms at dusk. Ren knows he is being watched, and gets worse. The champion opens his mouth. Everyone in camp who has ever had a father waits for it.',
  c:[['Catch Garrick\'s eye and shake your head','He shuts it again. After a while he says, "Your back foot is good." Ren misses the next step entirely. It is the first thing his father has ever said about his sword that was not a correction.',{},[['garrick','ren',22],['me','ren',8],['me','garrick',4]]],
     ['Ask Garrick to show you the form instead','He shows you. Ren watches from the side, and sees for once what it looks like when the man teaches someone he is not afraid for.',{str:1,agi:1},[['garrick','ren',8],['me','garrick',6],['me','ren',6]]],
     ['Say nothing','"Elbow," Garrick says. Ren sheathes the sword and goes to see to the horses.',{},[['garrick','ren',-8]]]]},
 'ash+yerin':{t:'Yerin Cheon is showing Ash a lift she invented. Ash is showing Yerin why it would get her killed on a roof. Somewhere in the demonstration your own purse has gone, and both of them are looking at you with great innocence.',
  c:[['Hold out your hand','Yerin gives it back. Then Ash gives back the other one, which you had not missed.',{},[['me','ash',8],['me','yerin',8],['ash','yerin',8]]],
     ['Ask to be taught','It takes an hour and you are terrible. They are kind about it, which is worse.',{agi:2},[['me','ash',6],['me','yerin',6]]],
     ['Count it in front of them','It is all there. Yerin looks hurt. Ash looks at Yerin. "Told you," says Ash.',{},[['me','ash',-4],['me','yerin',-4]]]]},
 'ines+kestrel':{t:'Ines Baek has cut a mark in a tree at sixty paces and hit it four times. Kestrel Ryu has not looked up from the map. "You rush the fifth," Kestrel says. Ines looses the fifth. It is wide.',
  c:[['"The first four were good."','"They were," says Kestrel, unexpectedly. "Dael rushed the fifth too." Nobody says anything after that. Ines sits down beside her, and Kestrel moves the map so they can both see it.',{},[['ines','kestrel',22],['me','ines',6],['me','kestrel',6]]],
     ['Ask Kestrel to shoot','She puts one arrow through the mark without standing up and goes back to the map. Ines stares at the tree for a long time and then, to everyone\'s surprise, laughs.',{},[['ines','kestrel',12],['me','kestrel',4]]],
     ['Stay out of it','Ines cuts a new mark, farther off, and shoots until the light goes.',{},[['ines','kestrel',-4]]]]},
 'jaeho+lucan':{t:'Lucan Moyong sweeps the ground where he will sleep. Jaeho Kwon counts the day\'s coin twice. They were sold out of the same school in the same year. "You still do it for nothing," Jaeho says. "I stopped," says Lucan. "Did you." Jaeho does not look up. "How many trees?"',
  c:[['"How many coins?"','Jaeho\'s hands stop. "Enough to buy the school," he says at last. "Then I am going to close it." Lucan puts down the broom. It is the first time in twenty-three years the two of them have wanted the same thing.',{wit:1},[['jaeho','lucan',25],['me','jaeho',6],['me','lucan',6]]],
     ['Ask Lucan about the trees','"Thirty-one," he says. Jaeho, who has collected on more than that, is quiet for a while. "I never planted anything," he says.',{},[['jaeho','lucan',12],['me','lucan',10]]],
     ['Leave it','The broom and the coins go on until the fire is out.',{},[]]]}};
const pairKey=(a,b)=>[a,b].sort().join('+'),pairPeople=()=>(S.p?S.p.party:[]).map(C).filter(c=>c&&c.alive&&c.cid);
function pairDue(){const p=S.p;if(!p||!S.cast||S.tick<(p.pairT||0))return null;const L=pairPeople(),seen=p.pairSeen||{};for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const k=pairKey(L[i].cid,L[j].cid);if(seen[k])continue;const t=S.cast.ties.find(t=>pairKey(t.a,t.b)===k);if(t&&(tieVisible(t)||PAIR_WRITTEN[k]))return{gen:'pair',a:t.a,b:t.b}}return null}
function pairDo(L){const m=me(),who=x=>x==='me'?m:castC(x);for(const[a,b,v]of L||[]){const A_=who(a),B_=who(b);if(A_&&B_)bond(A_,B_,v);const t=a!=='me'&&b!=='me'&&S.cast.ties.find(t=>pairKey(t.a,t.b)===pairKey(a,b));if(t)t.v=clamp(t.v+v,-100,100)}}
GEN.pair=function(q){const a=castC(q.a),b=castC(q.b),p=S.p;if(!a||!b||!a.alive||!b.alive||!p.party.includes(a.id)||!p.party.includes(b.id))return null;const k=pairKey(q.a,q.b),W=PAIR_WRITTEN[k],t=S.cast.ties.find(t=>pairKey(t.a,t.b)===k),A_=a.name.split(' ')[0],B_=b.name.split(' ')[0],
  mk=(lab,text,fx,L)=>({t:lab,ok:{text,fx:{...(fx||{})},run(){(p.pairSeen=p.pairSeen||{})[k]=1;p.pairT=S.tick+2;p.n.pairs=(p.n.pairs||0)+1;pairDo(L);return''}}});
 if(W)return{id:'pair',title:`${A_} and ${B_}`,text:W.t,choices:W.c.map(x=>mk(x[0],x[1],x[2],x[3]))};if(!t)return null;
 const said=c=>{const e=castOf(c),l=Array.isArray(e.say)?e.say[1]:e.say;return l},cold=['rival','enemy'].includes(t.type)||t.v<0,debt=t.type==='debt';
 if(cold)return{id:'pair',title:`${A_} and ${B_}`,text:`${a.name} and ${b.name} have not spoken since the last village. To ${A_}, ${B_} is ${t.la}. To ${B_}, ${A_} is ${t.lb}. Tonight it comes out, over nothing: who takes the first watch.`,choices:[
   mk('Give them the watch together',`By the second hour they are arguing about something else entirely, which is progress. By the fourth, ${B_} has said one thing that ${A_} did not answer back.`,{},[[q.a,q.b,12]]),
   mk(`Take ${A_}'s part`,`${B_} takes the watch alone and does not look at either of you when it ends.`,{},[['me',q.a,8],['me',q.b,-6],[q.a,q.b,-5]]),
   mk(`Take ${B_}'s part`,`${A_} takes the watch alone and does not look at either of you when it ends.`,{},[['me',q.b,8],['me',q.a,-6],[q.a,q.b,-5]]),
   tend(a,'bold')>=6&&tend(b,'bold')>=6?mk('Let them have it out',`It takes four minutes and one split lip. Afterwards they sit on the same log, bruised and oddly cheerful, and share the watch without being told.`,{},[[q.a,q.b,16]]):mk('Let them have it out',`Nobody throws a punch. It would have been better if somebody had. They take separate watches, and the camp is quiet in the wrong way.`,{},[[q.a,q.b,-8]])]};
 if(debt)return{id:'pair',title:`${A_} and ${B_}`,text:`There is money between ${a.name} and ${b.name}, and it sits at the fire like a third person. To ${A_}, ${B_} is ${t.la}. To ${B_}, ${A_} is ${t.lb}. Neither will be the first to say the figure.`,choices:[
   mk('Say the figure for them',`It is smaller, said aloud, than either had been carrying. ${B_} laughs first.`,{cha:1},[[q.a,q.b,12],['me',q.a,4],['me',q.b,4]]),
   mk('Put forty gold on the log between them',`They both look at it. Then at you. Neither takes it, and somehow that settles more than taking it would have.`,{gold:-40},[[q.a,q.b,18],['me',q.a,8],['me',q.b,8]]),
   mk('Stay out of it',`The third person stays at the fire.`,{},[])]};
 return{id:'pair',title:`${A_} and ${B_}`,text:`${a.name} and ${b.name} sit a little apart from the fire, talking low. To ${A_}, ${B_} is ${t.la}. To ${B_}, ${A_} is ${t.lb}. They stop when you come near, and then ${A_} moves over to make room.`,choices:[
   mk('Sit and listen',`Mostly it is names you do not know and a place you have not been. Once ${B_} turns to you: "${said(b)}"`,{},[['me',q.a,7],['me',q.b,7]]),
   mk('Ask how they came to know each other',`${A_} tells it and ${B_} corrects it. ${castOf(a).past}`,{wit:1},[['me',q.a,6],['me',q.b,6],[q.a,q.b,5]]),
   mk('Leave them to it',`You bank the fire and take the watch. They are still talking when it ends.`,{},[[q.a,q.b,10]])]}};
/* When five march together, one of them asks what it is for. The answer is kept (S.p.oath) and each answer has one stated, lasting effect. */
const OATH_SAY={power:'I came to get stronger. I have. I would like to know what the strength is for.',wealth:'I came for the pay. I notice I have stopped counting it.',love:'I came because of one person. I stayed because of all of you, which I did not plan.',revenge:'I came to find someone. I have not forgotten. But I would wait, for the right answer.',throne:'I came because you looked like someone on the way up. I still think so. Up to where?',knowledge:'I came to find something out. Whatever is behind the gates, I think we find it together or not at all.',peace:'I came so that it would stop. All of it. Tell me that is where we are going.',faith:'I came because I was sent. I am no longer certain by whom.'};
function oathDue(){const p=S.p;return p&&!p.oath&&p.party.length>=5&&p.party.map(C).filter(c=>c&&c.alive).length>=5?{gen:'oath'}:null}
GEN.oath=function(){const p=S.p,m=me(),L=p.party.map(C).filter(c=>c&&c.alive);if(p.oath||L.length<5)return null;const by=L.slice().sort((a,b)=>rel(m,b).v-rel(m,a).v),T=[];for(const c of by)if(T.length<3&&!T.some(x=>x.goal===c.goal))T.push(c);const rest=by.filter(c=>!T.includes(c)),lines=T.map(c=>`${c.name}: "${OATH_SAY[c.goal]||OATH_SAY.power}"`).join(' ')+(rest.length?` ${rest.map(c=>c.name.split(' ')[0]).join(' and ')} say${rest.length===1?'s':''} nothing, and wait${rest.length===1?'s':''} for your answer like the rest.`:''),first=T[T.length-1].name.split(' ')[0],
  set=(k,f)=>()=>{p.oath=k;for(const c of L){bond(m,c,10);f&&f(c)}note(`The company has something to march for.`,'up');return''};
 return{id:'oath',title:'What is this for?',text:`Five fires' worth of people now eat at one. It is ${first} who asks it, because nobody else will. "What is this for?" Nobody laughs. ${lines}`,choices:[
  {t:'"To be standing in front of the Calamity when it comes."',ok:{text:`Nobody cheers. They check their straps. They train the next morning like people who know what for. (Every companion is a twentieth stronger, for good.)`,fx:{fame:20},run:set('calamity',c=>{for(const k in c.stats)c.stats[k]=Math.round(c.stats[k]*1.05)})}},
  {t:'"To make one place on this island that nobody can take."',ok:{text:`Somebody says the name of a valley. Somebody else argues for the coast. They are still arguing when the fire goes out, happily. (They will not leave your company over what you do. They will tell you instead.)`,fx:{karma:5},run:set('home',()=>{p.oathStay=1})}},
  {t:'"For each other. That is enough."',ok:{text:`It is quiet for a while. Then someone passes the bread the long way round, so that it goes through every pair of hands. (Every pair in the company grows closer, and closer to you.)`,fx:{},run:set('each',c=>{bond(m,c,10);for(const d of L)if(d.id>c.id)bond(c,d,15)})}}]}};
{const n0=nextScene;nextScene=function(){const q=(S.p&&!busy()&&S.cast)?(oathDue()||pairDue()):null;if(q&&sceneEv(q)){S.p.scene=q;return}return n0()}}
/* ---------- D-34, D-39: Command has a voice. Orla Kett (cast-minor.js) asks to carry the roll when the company reaches twenty soldiers.
   With her on it: half as many slip away at low morale (troops.js coDay), and the army's real state reaches the hero in her words. ---------- */
const sergOn=()=>!!(S.p&&S.p.serg&&castC('orla')?.alive),sergSoldiers=()=>S.p&&S.p.tr?S.p.tr.reduce((n,x)=>n+x.n,0):0;
function sergDue(){const p=S.p,m=me(),o=castC('orla');if(!p||!o||!o.alive||!p.tr)return null;const n=sergSoldiers();
 if(!p.serg){return n>=20&&S.tick>=(p.sergT||0)&&!p.sergGone?{gen:'serg'}:null}
 if(n&&typeof payIn==='function'&&payIn()<=2&&m.gold<weekWage()&&S.tick>=(p.sergPayT||0)&&!p.payGrace)return{gen:'sergpay'};
 if(p.sergRollQ)return{gen:'sergroll'};
 if(m.karma<-30&&!p.sergK)return{gen:'sergask'};return null}
GEN.serg=function(){const p=S.p,o=castC('orla'),n=sergSoldiers();if(!o||p.serg||n<20)return null;return{id:'serg',title:'Orla Kett',text:`A grey woman in a mended Red Banner coat, with the badge cut off, is waiting by your picket line. She has counted your company on the way in: ${n}. "Twenty is where it stops being a band and starts being something that can go wrong," she says. "I called the roll at Redwater Ford for eleven mornings. I will not tell you about the twelfth. You have no sergeant. I can tell, because nobody stopped me walking in."`,choices:[
  {t:'Give her the roll',ok:{text:`She reads it through once, aloud, and by evening is calling it from memory. (With Orla Kett on the roll, half as many slip away when morale is low, and she will come to you before the company does. Morale +8.)`,fx:{},run(){p.serg=1;p.mor=Math.min(100,(p.mor||60)+8);bond(me(),o,15);return''}}},
  {t:'"Not yet."',ok:{text:`"Then post a sentry," she says, and goes. She will ask once more.`,fx:{},run(){p.sergT=S.tick+4;if(p.sergAsked)p.sergGone=1;p.sergAsked=1;return''}}}]}};
GEN.sergpay=function(){const p=S.p,m=me(),o=castC('orla');if(!sergOn())return null;const w=weekWage(),g=Math.floor(m.gold),short=w-g,top=p.tr.slice().sort((a,b)=>trWage(b.id)-trWage(a.id))[0],tn=TR[top.id].n,n=sergSoldiers(),pc=outPct(100*outStat(m,'cha')/(outStat(m,'cha')+Math.sqrt(n)*1.2)),cost=Math.max(5,Math.round(short/8));if(short<=0)return null;
 const done=()=>{p.sergPayT=S.tick+4};
 return{id:'sergpay',title:'Orla Kett, with the roll',text:`"Payday is in ${payIn()} day${payIn()===1?'':'s'}. The wage is ${w}. You have ${g}." She does not make it a question. ${p.tr.length>1?`"The ones on the roll as ${tn} will walk first. They have been paid properly before and know what it looks like. The rest will stay a week longer, because they have nowhere to go, and hate you for it.`:`"The ones with a trade or a farm to go back to will walk first. The rest will stay a week longer, because they have nowhere to go, and hate you for it.`} Tell me which it is to be and I will see it is done."`,choices:[
  {t:`Borrow the ${short} against your name (Fame -${cost})`,ok:{text:`A moneylender in the nearest town takes your name as surety and looks pleased about it. The company is paid in full and never knows how close it was. Orla knows.`,fx:{fame:-cost,gold:short},run(){done();return''}}},
  {t:'Pay the veterans what there is',ok:{text:`"That is what I would do," she says, "and I would hate it too." (On payday: morale -8 instead of -18, and only a few leave.)`,fx:{},run(){p.payGrace='vets';done();return''}}},
  {t:`Stand in front of them and say it (Charisma against ${n} soldiers: ${pc}%)`,ok:{text:'',fx:{},run(){done();if(Math.random()*100<pc){p.payGrace='truth';bond(m,o,8);return`You tell them the purse is short and by how much, and that it will be made good. Somebody at the back says, "First officer I ever heard say the number." (On payday nobody leaves and morale holds.)`}p.mor=Math.max(0,p.mor-6);return`You tell them. It lands badly: the ones who trusted you look at the ones who never did. (Morale -6 now, and payday is still to come.)`}}}]}};
GEN.sergask=function(){const p=S.p,m=me(),o=castC('orla');if(!sergOn())return null;return{id:'sergask',title:'Orla Kett',text:`She has the roll under her arm and does not open it. "I have served three banners. I know what one looks like when it starts to turn: the jokes change. Ours have changed." She looks at you steadily. "I left the last company because of what was done to it. I would leave this one because of what it does. Is this the company I signed for?"`,choices:[
  {t:'"No. It will change."',ok:{text:`"Then I will tell them you said so," she says, "which means you will have to." (Morale +4. She stays, and is watching.)`,fx:{karma:6},run(){p.sergK=1;p.mor=Math.min(100,p.mor+4);return''}}},
  {t:'"It is the company that wins."',ok:{text:`She puts the roll down on your table, squares it to the edge, and goes. The company learns of it by noon. (Orla Kett leaves. Morale -12.)`,fx:{},run(){p.sergK=1;p.serg=0;p.sergGone=1;p.mor=Math.max(0,p.mor-12);bond(m,o,-30);o.loc=o.home;return''}}}]}};
{const n0=nextScene;nextScene=function(){const q=(S.p&&!busy()&&S.cast&&S.camp)?sergDue():null;if(q&&sceneEv(q)){S.p.scene=q;return}return n0()}}
/* the roll of the dead: after a battle that cost the company a tenth of itself (and five at least), she comes with the count. Once a season. */
function sergRoll(dead,lost,mine){const p=S.p;if(!p||!(dead>0))return;p.n.fallen=(p.n.fallen||0)+dead;if(!sergOn()||S.tick<(p.sergRollT||0))return;const n=sergSoldiers()+dead;if(dead<Math.max(5,n/10))return;
 const worst=Object.keys(lost||{}).filter(id=>mine&&mine[id]&&TR[id]).sort((a,b)=>lost[b]-lost[a])[0],pp=S.camp.pp,near=campSites().slice().sort((a,b)=>dist(a,pp)-dist(b,pp))[0];p.sergRollQ={dead,worst:worst||'',place:near?near.n:'the field'};p.sergRollT=S.tick+4}
GEN.sergroll=function(){const p=S.p,m=me(),q=p.sergRollQ,o=castC('orla');if(!q||!sergOn())return null;const each=8,cost=q.dead*each,n=sergSoldiers(),pc=outPct(100*outStat(m,'cha')/(outStat(m,'cha')+Math.sqrt(q.dead)*2)),pe=castC('petra'),end=()=>{p.sergRollQ=null},
  ch=[];if(m.gold>=cost)ch.push({t:`Send ${each} gold to each family (${cost} gold)`,ok:{text:`She counts it into ${q.dead} folded papers herself and writes a name on each from memory. "They will know it was not the Crown's way of doing it," she says. (Morale +8.${pe&&pe.alive?' Petra Morrow, who keeps the Banner\'s fund, hears how this company does it.':''})`,fx:{gold:-cost,karma:6},run(){end();p.mor=Math.min(100,p.mor+8);if(pe&&pe.alive)bond(m,pe,6);bond(m,o,6);return''}}});
 ch.push({t:`Say the names yourself, in front of the company (Charisma: ${pc}%)`,ok:{text:'',fx:{},run(){end();if(Math.random()*100<pc){p.mor=Math.min(100,p.mor+6);bond(m,o,4);return`You read all ${q.dead}. You get two of them wrong and are corrected from the ranks, quietly, and somehow that is what makes it land. (Morale +6.)`}p.mor=Math.max(0,p.mor-3);return`You read all ${q.dead}. It sounds like a list. Orla takes the roll back without a word and reads it again, properly, after you have gone. (Morale -3.)`}}});
 ch.push({t:'"We march at dawn."',ok:{text:`"Yes," she says. She reads the roll that night anyway, to whoever comes. Most of them come. (Morale -6.)`,fx:{},run(){end();p.mor=Math.max(0,p.mor-6);return''}}});
 return{id:'sergroll',title:'Orla Kett, with the roll',text:`She waits until the wounded are seen to. "${q.dead} did not answer this evening, at ${q.place}.${q.worst?` The ${TR[q.worst].n} had the worst of it.`:''} The roll stands at ${n} who answer and ${p.n.fallen||q.dead} who will not, since I have carried it." She holds it out, open. "At the Ford nobody said anything to the families, because there was nobody left to say it. What do we say to these?"`,choices:ch}};
/* what ruling asks. A hero who holds land is brought one matter a season, by someone whose own story explains why it is them, and only when the thing is true in the world.
   What was ruled is kept (S.p.rulings, last 6) and the same person remembers it when they come again. */
const ruleMine=()=>{const m=me(),f=myFac();return m?S.regions.map((r,i)=>({r,i})).filter(x=>x.r.lord===m.id||(f&&x.r.o===f.id)):[]},ruleLast=who=>((S.p.rulings||[]).filter(x=>x.who===who).pop()||null),
 ruleKeep=(who,what)=>{const p=S.p;(p.rulings=p.rulings||[]).push({who,what,t:S.tick});if(p.rulings.length>6)p.rulings.shift();p.n.rulings=(p.n.rulings||0)+1},
 ruleStand=(f,n)=>{if(f){const p=S.p;p.fh=p.fh||{};p.fh[f.id]=clamp((p.fh[f.id]||0)+n,-100,100)}};
const RULES={
 silas:{ok(L){const c=castFac('crown');return!!c&&L.some(x=>x.r.adj.some(j=>S.regions[j].o===c.id))},
  make(L,c){const m=me(),cr=castFac('crown'),od=castC('odile'),land=L.find(x=>x.r.adj.some(j=>S.regions[j].o===cr.id)).r.n,b=ruleLast('silas');
   return{title:'A covered wagon at your boundary',text:`${b?b.what==='open'?'Silas Venn again, with two of the warden\'s riders this time, who look at you and not at the road. ':b.what==='toll'?'Silas Venn again. He has the toll counted out before he stops. ':'Silas Venn again. He touches his cap, as to a man who did not ask last time. ':''}The chancellor's carter is on the road through ${land}, as he is twice a season, with a covered wagon that sits low on its axles. Your reeve wants to know what a lord of ${land} does about a load nobody has ever declared. "Flour," Silas says. "Heavy flour."`,choices:[
    {t:'Wave him through (the Crown and its chancellor think better of you)',ok:{text:'He drives on. At the Keep, a chancellor who notices everything notices this. (The Crown thinks better of you: +6. Odile Sterling: +8.)',fx:{},run(){ruleKeep('silas','wave');ruleStand(cr,6);if(od)bond(m,od,8);bond(m,c,6);return''}}},
    {t:'Charge the road toll on a full load (60 gold)',ok:{text:'He pays without a word and writes it in a small book. It is your road and your right. (60 gold. Odile Sterling: -6.)',fx:{gold:60},run(){ruleKeep('silas','toll');if(od)bond(m,od,-6);return''}}},
    ...(S.p.flags.crownDebt?[]:[{t:'Have the load opened (you will know; the Crown and its chancellor will not forgive it)',ok:{text:'Coin. Chest after chest of it, sealed with the chancellor\'s own ring, and a bill made out to an old lady in Cinder Row who knits. Silas watches you read it. "Now you carry it too," he says, "and you do not even get the wage." (You know where the Crown\'s interest goes. The Crown: -10. Odile Sterling: -20. Karma -2.)',fx:{karma:-2},run(){ruleKeep('silas','open');ruleStand(cr,-10);if(od)bond(m,od,-20);bond(m,c,-10);S.p.flags.crownDebt=1;return''}}}])]}}},
 halward:{ok(L){return ruleBandits(L).length>0},
  make(L,c){const m=me(),f=myFac(),cr=castFac('crown'),B=ruleBandits(L),q=B[0],n=stN(q.tr),b=ruleLast('halward'),send=f?Math.min(10,f.army|0):0;
   const ch=[];if(send>=5)ch.push({t:`Lend him ${send} of your soldiers for the season`,ok:{text:`They ride out under his rope and his book. Nine days later the road is quiet and ${send-2} of them come back. (Your army: -2. The band is gone. The Crown: +8.)`,fx:{},run(){ruleKeep('halward','men');f.army=Math.max(0,(f.army|0)-2);delParty(q);ruleStand(cr,8);bond(m,c,10);return''}}});
   ch.push({t:'Pay for his riders\' remounts (150 gold)',ok:{text:'He counts it twice and signs for it. The band is run off your land before the month is out. (The band is gone. The Crown: +4.)',fx:{gold:-150},run(){ruleKeep('halward','gold');delParty(q);ruleStand(cr,4);bond(m,c,5);return''}},need:150});
   ch.push({t:'"My land, my road. I will see to it." (the band stays; he thinks less of you)',ok:{text:'He nods, and writes that down too. The band is still there. (Nothing changes. Halward Pryce: -5.)',fx:{},run(){ruleKeep('halward','no');bond(m,c,-5);return''}}});
   return{title:'The warden of the king\'s road',text:`${b?b.what==='no'?'"You said you would see to it," Halward Pryce says. He does not say anything else about that. ':'Halward Pryce, who does not forget who helped. ':''}Halward Pryce has ridden to you with his book of cart-marks. ${n} bandits are camped within a morning's ride of your land, and three carts are overdue. "I have twelve men and forty miles," he says. "I have never asked the marshal for more. I am asking you."`,choices:ch.filter(x=>!x.need||m.gold>=x.need)}}},
 edda:{ok(L){return!ruleLast('edda')&&L.some(x=>x.r.kind==='port'||x.r.kind==='town')},
  make(L,c){const m=me(),mi=castC('mirae'),land=L.find(x=>x.r.kind==='port'||x.r.kind==='town').r.n,b=ruleLast('edda');
   return{title:'The harbour clerk\'s slip',text:`${b?b.what==='stop'?'Edda Marsh, who has slept better since. ':b.what==='mine'?'Edda Marsh, with your copy in her hand before you ask. ':'Edda Marsh, still carrying the slip. ':''}Edda Marsh has come to ${land} on the tide to ask its lord a question nobody has ever answered for her. Every order chalked on a market board is copied on a slip and carried to Mirae Sterling's counting-house before noon. "Nobody told me to stop," she says. "I have begun to wonder whether anybody ever told me to start. It is your market now. What do I do with the slip?"`,choices:[
    {t:'"Send it as you always have." (Mirae Sterling thinks better of you)',ok:{text:'She nods, a little disappointed, and goes back to her board. (Mirae Sterling: +8.)',fx:{},run(){ruleKeep('edda','keep');if(mi)bond(m,mi,8);return''}}},
    {t:'"Stop sending it." (Mirae fills orders four days later; she will resent it)',ok:{text:'"Then some people will have to read the board like everybody else," she says, and very nearly smiles. (Mirae Sterling fills orders four days later from now on. Mirae Sterling: -15. Edda Marsh: +15.)',fx:{karma:2},run(){ruleKeep('edda','stop');if(mi)bond(m,mi,-15);bond(m,c,25);return''}}},
    {t:'"Send it to me first." (your land pays 40 gold more a season)',ok:{text:'She looks at you for a moment, then writes your name above the other one. (Your land pays 40 gold more each season. Edda Marsh: -5.)',fx:{karma:-1},run(){ruleKeep('edda','mine');S.p.slip=1;bond(m,c,-5);return''}}}]}}},
 border:{who(L){const f=myFac(),mf=me().fac;for(const x of L)for(const j of x.r.adj){const g=F(S.regions[j].o);if(!g||g.id===mf)continue;if(((S.p.fh||{})[g.id]||0)<0||(f&&f.war===g.id)){const l=C(g.leader);if(l&&l.alive)return{l,g,land:x.r.n}}}return null},ok(L){return!!this.who(L)},
  make(L){const m=me(),f=myFac(),{l,g,land}=this.who(L),k=typeof foeKind==='function'?foeKind(l):'',pc=outPct(100*outStat(m,'cha')/(outStat(m,'cha')+outStat(l,'cha'))),b=ruleLast('border'),cost=Math.round(landYield(L[0].r)*.3);
   return{title:`${l.name}'s riders on your boundary`,text:`${b?b.what==='yield'?'They have come back for more, as people do. ':b.what==='post'?'Your posts are still standing, and so are they. ':'':''}Riders of the ${g.name} have moved the boundary stones of ${land} forty paces in the night and are sitting their horses beside them to see what you do. ${l.name} has not come ${l.sex==='f'?'herself':'himself'}. ${k==='schemer'?'That is how this one works: nothing you could call an act of war.':k==='commander'?'There is a column behind the riders, drawn up neatly where you can count it.':k==='one'?'There is no column behind them. There does not need to be.':'It is a question, asked with stones.'}`,choices:[
    ...(f&&(f.army|0)>=6?[    {t:'Post soldiers on the stones (your army: 6 tied down for the season)',ok:{text:`The stones go back. The riders watch them go back. (Your army: -6 until next season's levy. The ${g.name}: -4.)`,fx:{},run(){ruleKeep('border','post');f.army=Math.max(0,(f.army|0)-6);ruleStand(g,-4);return''}}}]:[]),
    {t:`Ride out and talk to their captain (Charisma: ${pc}%)`,ok:{text:'',fx:{},run(){ruleKeep('border','talk');if(Math.random()*100<pc){ruleStand(g,15);bond(m,l,8);return`You share bread on the boundary. The stones go back by evening, carried by their own men. (The ${g.name}: +15.)`}ruleStand(g,-6);return`He listens politely and moves nothing. You ride home past your own stones. (The ${g.name}: -6.)`}}},
    {t:`Let the forty paces go (${cost} gold of this season's rents)`,ok:{text:`It is forty paces. (${cost} gold lost. The ${g.name}: +10. Your own people noticed.)`,fx:{gold:-cost,fame:-5},run(){ruleKeep('border','yield');ruleStand(g,10);return''}}}]}}},
 odile:{ok(L){return L.length>=2&&me().gold>=500&&!S.p.crownLoan&&!!castFac('crown')},
  make(L,c){const m=me(),cr=castFac('crown'),b=ruleLast('odile'),know=S.p.flags.crownDebt;
   return{title:'The chancellor writes',text:`${b?b.what==='lend'?'Odile Sterling writes again, warmly, as to a creditor. ':'Odile Sterling writes again, as if the last letter had gone astray. ':''}A letter under the chancellor's seal. The Crown's guards are owed a quarter's pay, the treasury is "momentarily embarrassed", and a lord of your standing might care to advance five hundred gold against the autumn rents, to be returned as six hundred and fifty in two seasons.${know?' You have seen what her wagon carries to Cinder Row, and you know what "momentarily" means.':''} She does not say what happens to the guards if you decline.`,choices:[
    {t:'Lend the Crown 500 gold (owed 650 in two seasons; she repays about one time in two)',ok:{text:'The receipt comes back by the same rider, beautifully written. (The Crown: +15. Odile Sterling: +15.)',fx:{gold:-500},run(){ruleKeep('odile','lend');S.p.crownLoan={due:S.tick+2,owe:650};ruleStand(cr,15);bond(m,c,15);return''}}},
    {t:'Decline, politely (the chancellor thinks less of you)',ok:{text:'She thanks you for your candour, which in her hand is not a compliment. (Odile Sterling: -8.)',fx:{},run(){ruleKeep('odile','no');bond(m,c,-8);return''}}}]}}}};
function ruleBandits(L){const S0=campSites().filter(s=>L.some(x=>x.i===s.reg));return parties().filter(q=>q.k==='bandit'&&S0.some(s=>dist(s,q)<60))}
function ruleDue(){const p=S.p;if(!p||!S.camp||p.ruleT===S.tick)return null;const L=ruleMine();if(!L.length)return null;const last=(p.rulings||[]).slice(-1)[0];
 const K=Object.keys(RULES).filter(k=>{const c=k==='border'?1:castC(k);return c&&(k==='border'||c.alive)&&RULES[k].ok(L)});if(!K.length)return null;const age=k=>{const b=ruleLast(k);return b?b.t:-99},k=K.filter(k=>S.tick-age(k)>=4).sort((a,b)=>age(a)-age(b))[0];return k?{gen:'rule',k}:null}
GEN.rule=function(q){const L=ruleMine(),R=RULES[q.k];if(!R||!L.length||!R.ok(L))return null;const c=castC(q.k),e=R.make(L,c);for(const x of e.choices){const r0=x.ok.run;x.ok.run=function(){S.p.ruleT=S.tick;return r0()}}return{id:'rule',...e}};
{const n0=nextScene;nextScene=function(){const q=(S.p&&!busy()&&S.cast&&S.camp)?ruleDue():null;if(q&&sceneEv(q)){S.p.scene=q;return}return n0()}}

