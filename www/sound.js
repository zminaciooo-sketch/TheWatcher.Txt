/* Sound slots (SOUND.md is the map). Loaded after everything else; it wraps sfx().
   The game asks for a sound by slot name: sfx('wpn.saber.hit'). This file answers in three steps:
   1. a recorded sample, if a file for that slot is listed in snd/manifest.json (snd/wpn.saber.hit.ogg, or variants wpn.saber.hit-2.ogg ...);
   2. otherwise the same question for the slot one level up (wpn.saber.hit, then wpn.hit, then wpn), so one file can cover a family;
   3. otherwise the synthesized sound the game has always made (SFX in core.js), through SND_FALL below.
   So the game is complete with no files at all, and any file dropped in is used without touching code.
   Nothing here changes play, saves or music. The sound setting (META.set.sfx) and the callers' own rate limits (btSnd, svSnd) still apply. */
const SND={list:[],by:{},buf:{},last:{},ready:false},
 /* which old synthesized sound stands in for a slot family that has no file yet. Longest matching prefix wins */
 SND_FALL={'wpn.bow':'bow','wpn.staff':'zap','wpn.wand':'zap','wpn':'clash','hit.shield':'thud','hit':'hit','hurt':'hurt','fall':'fall','beast':'maul',
  'skill.fire':'zap','skill.frost':'zap','skill.storm':'zap','skill.heal':'up','skill':'big','sig.mend':'up','sig':'big','ult':'ult',
  'swing':'','ui.tap':'tap','ui.page':'page','ui.coin':'coin','ui.good':'up','ui.bad':'bad','ui':'tap','horn':'horn','step':'step',
  'gate.open':'horn','gate.close':'god','gate.lord':'big','gate':'sys','duel.open':'horn','duel':'clash',
  'town.smith':'clash','town.herb':'up','town.book':'page','town.charm':'sys','town':'coin','camp':'step','voice':'tap','amb':''},
 SND_MAX=6,SND_GAP=45;
function sndParents(n){const o=[n];let i;while((i=n.lastIndexOf('.'))>0){n=n.slice(0,i);o.push(n)}return o}
function sndFile(n){for(const k of sndParents(n)){const L=SND.by[k];if(L&&L.length)return L[Math.floor(Math.random()*L.length)]}return null}
function sndFall(n){for(const k of sndParents(n))if(k in SND_FALL)return SND_FALL[k];return null}
function sndPlay(file,vol){const a=typeof ac==='function'&&ac();if(!a)return false;const now=performance.now();if(now-(SND.last[file]||0)<SND_GAP)return true;SND.last[file]=now;
 const go=b=>{if((SND.live=SND.live||0)>=SND_MAX)return;const s=a.createBufferSource(),g=a.createGain();s.buffer=b;g.gain.value=vol??.8;s.connect(g);g.connect(a.destination);SND.live++;s.onended=()=>{SND.live--};s.start()};
 const b=SND.buf[file];if(b&&b!==1){go(b);return true}if(b===1)return true;SND.buf[file]=1;
 fetch('snd/'+file).then(r=>r.arrayBuffer()).then(d=>a.decodeAudioData(d)).then(x=>{SND.buf[file]=x;go(x)}).catch(()=>{delete SND.by[file.replace(/(-\d+)?\.[a-z0-9]+$/i,'')];SND.buf[file]=null});return true}
{const s0=sfx;sfx=function(n,vol){if(!META.set.sfx||!n)return;try{const f=SND.ready&&sndFile(n);if(f&&sndPlay(f,vol))return;if(typeof SFX!=='undefined'&&SFX[n])return s0(n);const k=sndFall(n);if(k)s0(k)}catch{}};
 try{fetch('snd/manifest.json').then(r=>r.ok?r.json():null).then(j=>{if(!Array.isArray(j))return;SND.list=j;for(const f of j){const k=f.replace(/(-\d+)?\.[a-z0-9]+$/i,'');(SND.by[k]=SND.by[k]||[]).push(f)}SND.ready=true}).catch(()=>{})}catch{}}
