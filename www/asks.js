'use strict';
/* A gate is never about nobody.
   Every gate on the map has a person attached to it: someone who asked, warned, or wants something out of it. They are the
   reason shown before you step through and the consequence shown when you come out. The person is chosen by closeness:
   family who live where the gate opened, then whoever travels with you, then people you already know there, then a stranger
   from the place (which is one way to meet the cast: one at a time, tied to something you did).
   What they want follows who they are: kin, a companion, or their tendencies (greed, honour, warmth, boldness).
   State: gate.ask and run.ask = {who, k, i}; on the person, c.gm = {n, at, y, fell} (what they remember of it).
   Loaded after cast.js. It wraps SH.gate, enterGate, finishRun, svEnd and SH.char. */
const ASK={
 kin:{src:c=>`${first(c)}, ${askKin(c)}, sent word`,
  ask:['"It opened behind the {place} mill. The children can hear it at night. I would not ask anyone else."','"Do not tell me it is nothing. I have seen what comes out of them. Shut it and come home."','"Your {kin2} went to look and came back white. If you must go in, come out again."'],
  win:['{N} holds your face in both hands and checks it for damage before saying a word.','{N} does not say thank you, and sets a place for you at the table, which is the same thing.'],
  fall:['{N} sat by you the whole night, and has not mentioned the gate since.'],bond:14,food:6},
 pal:{src:c=>`${first(c)}, beside you`,
  ask:['"I have never seen the inside of one. I want to, with you, while I still think it is a good idea."','"Something in there took a friend of mine, years back. I would like to return the favour."','"You go in, I go in. That is how this works."'],
  win:['{N} is laughing before the tear has finished closing. "Again. Not today. But again."','{N} cleans {their} blade and looks at you like someone adding something up, and liking the total.'],
  fall:['{N} carried you out, and will not say how far.'],bond:12},
 greed:{src:c=>`A note from ${c.name}`,
  ask:['"The core of a gate that size is worth a season\'s rent. Bring it out and I will make it worth your while."','"Nobody owns what is in there yet. I would like that to change. I pay on delivery."'],
  win:['{N} weighs the core in one hand, then counts coins into yours without being asked twice.'],
  fall:['{N} sends a short note: no core, no fee. And, lower down, in a different ink: glad you are breathing.'],bond:8,gold:1},
 honor:{src:c=>`${c.name} asks it of you`,
  ask:['"{Place} has no wall and no garrison worth the name. That gate is a week from spilling. I cannot leave my post. You can."','"I am asking, not ordering. There are forty families between that gate and the river."'],
  win:['{N} writes your name in the watch book of {place}. It is the only thanks {N} knows how to give, and it will be read for a hundred years.'],
  fall:['{N} came to the gate with six spears to bring you out, and will remember that you went in at all.'],bond:10,fame:1},
 warm:{src:c=>`${c.name} of ${S.regions[c.home]?.n||'the place'}`,
  ask:['"My neighbour\'s boy followed a dog through it three days ago. Nobody expects you to find him. Find something."','"We have stopped sleeping. If you are going in anyway, tell me when it is shut, so I can tell the others."'],
  win:['{N} finds you afterwards with bread still warm and does not let you refuse it.','{N} tells the whole street before you have reached the end of it.'],
  fall:['{N} brings broth to where you are laid up, and news you did not ask for, and stays an hour.'],bond:12,food:4},
 bold:{src:c=>`${c.name} dares you`,
  ask:['"I cleared one that rank when I was your age. Alone. Or so I tell it. Let us see how you tell yours."','"A drink says you are out before the second bell. Two say you are carried."'],
  win:['{N} pays for the drink, loudly, so the room knows who it is for.'],
  fall:['{N} collects on the wager and then spends it on you.'],bond:10},
 plain:{src:c=>`${c.name} of ${S.regions[c.home]?.n||'the place'}`,
  ask:['"It opened on my road. I do not know you, and I am asking anyway."','"If you are the kind who goes into those, that one is nearest my door."'],
  win:['{N} nods to you across the square afterwards, the way one nods to someone who is now from here.'],
  fall:['{N} was one of the four who carried you, and asked your name afterwards.'],bond:9}};
const first=c=>c.name.split(' ')[0],askKin=c=>{try{return(typeof kinName==='function'&&kinName(me(),c)||'your kin').toLowerCase().replace(/^/,'your ')}catch(_){return'your kin'}};
function askHash(g){let h=7;for(const ch of `${g.rank}:${g.reg}:${Math.round(g.x||0)}:${Math.round(g.y||0)}:${S.tick}`)h=(h*31+ch.charCodeAt(0))>>>0;return h}
/* who this gate belongs to, chosen once and kept on the gate */
function gateAsk(g){if(!g||!S||!S.p||!me())return null;if(g.ask!==undefined)return g.ask&&C(g.ask.who)?.alive?g.ask:null;const m=me(),p=S.p,h=askHash(g),here=c=>c&&c.alive&&c!==m&&(c.loc===g.reg||c.home===g.reg)&&!(c.gm&&c.gm.fellT===S.tick);
 const fam=(p.fam||[]).map(C).filter(here),pals=p.party.map(C).filter(c=>c&&c.alive),known=Object.keys(m.rel).map(C).filter(c=>here(c)&&c.age>=16&&m.rel[c.id].v>=10&&!fam.includes(c)&&!pals.includes(c)),
  local=(S.cast?Object.values(S.cast.ids).map(C):[]).filter(c=>here(c)&&c.age>=16&&!(m.rel[c.id]&&m.rel[c.id].v<0)&&!fam.includes(c)&&!pals.includes(c));
 const L=fam.length?fam:pals.length&&h%3?pals:known.length?known:local.length?local:pals;if(!L.length)return g.ask=null;const c=L[h%L.length];
 const k=fam.includes(c)?'kin':pals.includes(c)?'pal':typeof tend!=='function'?'plain':tend(c,'greed')>=7?'greed':tend(c,'honor')>=7?'honor':tend(c,'warm')>=6?'warm':tend(c,'bold')>=7?'bold':'plain';
 return g.ask={who:c.id,k,i:(h>>>3)%ASK[k].ask.length}}
function askFill(t,c,reg){const P=sub(c),sib=(S.p.fam||[]).map(C).find(x=>x&&x.alive&&x!==c);return t.replace(/\{N\}/g,first(c)).replace(/\{They\}/g,cap(P[0])).replace(/\{they\}/g,P[0]).replace(/\{their\}/g,P[2]).replace(/\{place\}/g,S.regions[reg]?.n||'the village').replace(/\{Place\}/g,cap(S.regions[reg]?.n||'The village')).replace(/\{kin2\}/g,sib?askKin(sib).replace(/^your /,''):'cousin')/* DT20-01: a region named 'the Bonewood' after 'the' */.replace(/\b([Tt]he) the\b/g,'$1')}
/* a short tag for lists of gates: who wants this one closed */
function askTag(g){const a=gateAsk(g),c=a&&C(a.who);return c?` ${esc(first(c))} asked.`:''}
function askCard(a,reg){const c=a&&C(a.who);if(!c)return'';const A=ASK[a.k],met=!!(me().rel[c.id]);
 return`<div class="where here ask"><strong>${esc(A.src(c))}</strong>${met||a.k==='kin'||a.k==='pal'?'':' <small>· you have not met</small>'}<br>${esc(askFill(S.p.party.includes(c.id)?'"It is still open, the one I asked you about. I would go in with you."':a.k==='plain'&&rel(me(),c).v>=30?'"It opened on my road. I asked you before I knew you, and I am asking again."':A.ask[a.i%A.ask.length],c,reg))}</div>`}
/* coming out: the person is different because of it, and it is shown where the result is */
function askDone(r,won){const a=r&&r.ask,c=a&&C(a.who),m=me(),p=S.p;if(!c||!c.alive||!m||r.askDone)return'';r.askDone=1;const A=ASK[a.k],T=p.tier-1,reg=r.reg??m.loc,b0=(m.rel[c.id]||{v:0}).v,gm=c.gm||(c.gm={n:0,fell:0});
 if(typeof castMet==='function'&&c.cid)castMet(c);let extra=[];
 if(won){bond(m,c,A.bond+r.rank*2);gm.n++;gm.at=S.regions[reg]?.n||'';gm.y=year();if(A.gold){const g=Math.round(45*GM[T]*(1+r.rank*.25));m.gold+=g;extra.push(`${g} gold from ${first(c)}`)}if(A.food){p.food+=A.food+r.rank*2;extra.push(`Food +${A.food+r.rank*2}`)}if(A.fame){const f=3+r.rank*2;m.fame+=f;extra.push(`Fame +${f}`)}}
 else{bond(m,c,Math.round(A.bond/3));gm.fell++;/* cycle 150: the card says they have not mentioned the gate since; yet the next gate's chip had the same person asking again within the hour. Whoever saw the hero carried out asks for no gate for the rest of that season */gm.fellT=S.tick;for(const g of p.gates||[])if(g&&g.ask&&g.ask.who===a.who)g.ask=undefined}
 const d=(m.rel[c.id]||{v:0}).v-b0,line=askFill(!won&&a.k==='plain'&&(S.p.party.includes(c.id)||b0>=30)?'{N} was one of the four who carried you out.':pick(won?A.win:A.fall),c,reg);say(`${m.name} ${won?'closes':'falls in'} the gate at ${S.regions[reg]?.n||'the edge of the map'}${won?` for ${c.name}`:`; ${c.name} is there when ${sub(m)[0]} wake${sub(m)[0]==='they'?'':'s'}`}.`,1,[m.id,c.id],won?'up':'');
 return{line,foot:[`${first(c)} ${d>=0?'+':''}${d}`,...extra].join(' · ')}}
/* ---------- hooks ---------- */
{const g0=SH.gate;SH.gate=function(s){const r=g0(s),g=S.p.gates[s.i];if(!g)return r;const a=gateAsk(g);if(a){const i=r[1].indexOf('<p class="where">');r[1]=i>=0?r[1].slice(0,i)+askCard(a,g.reg)+r[1].slice(i):askCard(a,g.reg)+r[1]}return r};
 const e0=enterGate;enterGate=function(i){const g=S.p.gates[i],a=g&&gateAsk(g),reg=g&&g.reg;e0(i);const r=S.p.run;if(r&&r.kind==='gate'&&g&&!r.ask){r.ask=a||null;r.reg=reg}};
 const f0=finishRun;finishRun=function(clear){const r=S.p.run,o=r&&r.kind==='gate'&&clear?askDone(r,true):null;f0(clear);const R=S.p.result;if(o&&R){R.text+=' '+o.line;R.n=o.foot+(R.n?' · '+R.n:'')}};
 const v0=svEnd;svEnd=function(how){const r=SV.run,o=how==='dead'&&r&&S.p.run===r?askDone(r,false):null;v0(how);const R=S.p.result;if(o&&R){R.text+=' '+o.line;R.n=o.foot+(R.n?' · '+R.n:'');draw()}};
 /* what they remember, on their page */
 const c0=SH.char;SH.char=function(s){const r=c0(s),c=C(s.id),gm=c&&c.gm;if(!gm||c===me()||!(gm.n||gm.fell))return r;const P=sub(c);
  r[1]+=`<p class="dim">${gm.n?`You have closed ${gm.n===1?'a gate':gm.n+' gates'} for ${P[1]}${gm.at?`, the last at ${esc(gm.at)} in ${gm.y}`:''}.`:''}${gm.fell?` ${cap(P[0])} ${P[0]==='they'?'have':'has'} seen you carried out of one${gm.fell>1?' more than once':''}.`:''}</p>`;return r}}
