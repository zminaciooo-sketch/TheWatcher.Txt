/* A play log kept on this device only (director's branch, Vision item 10).
   It counts what the person playing actually does in gates and how long they play, so that tuning can rest on real
   play instead of the stand-in's. Nothing here is ever sent anywhere: it is one entry in this app's own storage,
   shown under Menu, where it can be copied as text or cleared.
   Loaded after tidings.js. It wraps svTake, svAct, svEnd and SH.menu, and adds SH.playlog, A.plcopy, A.plclear. */
const PLKEY='ww-playlog',PL_GATES=60,PL_DAYS=30;
let PL=null;
function plLoad(){if(PL)return PL;try{const o=JSON.parse(localStorage.getItem(PLKEY));if(o&&o.v===1)PL=o}catch{}return PL||(PL={v:1,since:new Date().toISOString().slice(0,10),days:{},gates:[],gifts:{},rr:0,lives:0})}
function plSave(){try{localStorage.setItem(PLKEY,JSON.stringify(PL))}catch{}}
const plGift=k=>plLoad().gifts[k]||(PL.gifts[k]={off:0,take:0});
/* time played, by day: counted while the page is in front */
{let t0=typeof performance!=='undefined'?performance.now():0,open=true;const bank=()=>{if(!open)return;const s=(performance.now()-t0)/1000;t0=performance.now();if(s<1||s>6*3600)return;const L=plLoad(),d=new Date().toISOString().slice(0,10),x=L.days[d]||(L.days[d]={s:0,n:0});x.s+=Math.round(s);const k=Object.keys(L.days).sort();while(k.length>PL_DAYS)delete L.days[k.shift()];plSave()};
 if(typeof document!=='undefined'){document.addEventListener('visibilitychange',()=>{if(document.hidden){bank();open=false}else{open=true;t0=performance.now();const L=plLoad(),d=new Date().toISOString().slice(0,10);(L.days[d]||(L.days[d]={s:0,n:0})).n++;plSave()}});addEventListener('pagehide',bank);
  const L=plLoad(),d=new Date().toISOString().slice(0,10);(L.days[d]||(L.days[d]={s:0,n:0})).n++}
 window.plBank=bank}
{const t0=svTake;svTake=function(k){const shown=!SV.bot&&SV.phase==='pick'&&SV.picks&&SV.picks.includes(k)?SV.picks.slice():null;t0(k);if(shown){for(const x of shown)plGift(x).off++;plGift(k).take++;plSave()}};
 const a0=svAct;svAct=function(x){const rr=x==='reroll'&&SV.on&&!SV.bot&&SV.phase==='pick'&&SV.picks&&(SV.rr??1)>0?SV.picks.slice():null;const r=a0(x);if(rr){for(const k of rr)plGift(k).off++;PL.rr++;plSave()}return r};
 const e0=svEnd;svEnd=function(how){const r=SV.run,rec=r&&!SV.bot&&S.p&&S.p.run===r?{d:new Date().toISOString().slice(0,10),rank:r.rank,len:Math.round(SV.len),q:+SV.q.toFixed(2),end:how==='dead'?'fell':how==='leave'?'left':'won',t:Math.round(SV.t),lv:SV.lv,lord:SV.bossT?Math.round(SV.t-SV.bossT):0,up:{...SV.up},evo:Object.keys(SV.evo||{}),first:r.first?1:0}:null;e0(how);if(rec){const L=plLoad();L.gates.push(rec);if(L.gates.length>PL_GATES)L.gates.splice(0,L.gates.length-PL_GATES);plSave()}};
 if(typeof A!=='undefined'&&A.begin){const b0=A.begin;A.begin=function(){b0();plLoad().lives++;plSave()}}}
/* the log as plain lines */
function plText(){const L=plLoad();if(window.plBank)plBank();const D=Object.entries(L.days).sort(),mins=D.reduce((a,[,x])=>a+x.s,0)/60,opens=D.reduce((a,[,x])=>a+x.n,0),G=L.gates,by=e=>G.filter(g=>g.end===e),avg=(A,f)=>A.length?Math.round(A.reduce((a,g)=>a+f(g),0)/A.length):0,mmss=s=>Math.floor(s/60)+':'+String(s%60).padStart(2,'0'),out=[];
 out.push(`Play log since ${L.since}. Kept on this device only.`);out.push(`Played ${Math.round(mins)} minutes over ${D.length} day${D.length===1?'':'s'}, opened ${opens} time${opens===1?'':'s'}${opens?`, about ${Math.round(mins/opens)} minutes each`:''}. Lives begun: ${L.lives}.`);
 out.push(`Gates: ${G.length} (${by('won').length} closed, ${by('fell').length} fell, ${by('left').length} left).`);
 if(G.length){out.push(`Average time inside: closed ${mmss(avg(by('won'),g=>g.t))}, fell ${mmss(avg(by('fell'),g=>g.t))}. Average level at the end: ${avg(G,g=>g.lv)}. The lord lasted ${avg(by('won').filter(g=>g.lord),g=>g.lord)} s when beaten.`);
  const ev={};for(const g of G)for(const e of g.evo||[])ev[e]=(ev[e]||0)+1;out.push(`Pairings taken: ${Object.entries(ev).map(([k,n])=>`${typeof SVE!=='undefined'&&SVE[k]?SVE[k][2]:k} ${n}`).join(', ')||'none'}. Other gifts asked for ${L.rr} time${L.rr===1?'':'s'}.`);
  out.push('Last gates: '+G.slice(-8).map(g=>`${typeof RANKS!=='undefined'?RANKS[g.rank][0]:g.rank} ×${g.q} ${g.end} ${mmss(g.t)} lv${g.lv}`).join(' | '))}
 const K=Object.entries(L.gifts).filter(([,x])=>x.off>0).sort((a,z)=>z[1].take/z[1].off-a[1].take/a[1].off);
 if(K.length){out.push('Gifts, taken when offered:');for(const[k,x]of K){const pc=Math.round(x.take/x.off*100);out.push(`  ${(typeof SVU!=='undefined'&&SVU[k]?SVU[k][0]:typeof SVE!=='undefined'&&SVE[k]?SVE[k][2]:k)}: ${x.take} of ${x.off} (${pc}%)${x.off>=8&&pc>=80?'  <- nearly always taken':x.off>=8&&pc<=10?'  <- nearly never taken':''}`)}}
 return out.join('\n')}
SH.playlog=function(){return['Play log',`<p class="dim">This counts how you play gates and for how long, so the game can be tuned on real play. It is stored on this device only and is never sent anywhere. Copy it if you want to show someone.</p><pre style="white-space:pre-wrap;font-family:var(--ui);font-size:.9em;line-height:1.45">${esc(plText())}</pre><div class="row">${b('Copy as text','plcopy','','go')}${b('Clear the log','plclear')}</div>`]};
A.plcopy=function(){copy(plText(),'Play log copied')};A.plclear=function(){PL=null;try{localStorage.removeItem(PLKEY)}catch{}plLoad();plSave();keepSheet();UI.toast('Play log cleared')};
{const m0=SH.menu;SH.menu=function(sh){const r=m0(sh);if(r)r[1]=r[1].replace('<h3>Scenario packs</h3>',`<div class="row">${b('Play log<small>Kept on this device only</small>','sheet','playlog')}</div><h3>Scenario packs</h3>`);return r}}
