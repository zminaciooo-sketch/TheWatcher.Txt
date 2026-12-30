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
  const names=[...new Set(L.sort((a,z)=>tidKnown(z[1])-tidKnown(a[1])).map(x=>x[1].name.split(' ')[0]))];e.insertAdjacentHTML('beforeend',`<button class="chip tid" data-a="sheet" data-x="tidings">Word of ${esc(names[0])}${names.length>1?' +'+(names.length-1):''}</button>`)};
 const l0=SH.log;SH.log=function(sh){const r=l0(sh);if(r&&me()&&S.p)r[1]=`<div class="row" style="margin-bottom:8px">${b(`Tidings of people you know${tidList(true).length?' ('+tidList(true).length+' new)':''}`,'sheet','tidings')}</div>`+r[1];return r}}
