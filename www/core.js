'use strict';
/* ---------- helpers ---------- */
const $=i=>document.getElementById(i),rnd=Math.random,ri=(a,b)=>a+Math.floor(rnd()*(b-a+1)),pick=a=>a[Math.floor(rnd()*a.length)],
clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),clone=o=>JSON.parse(JSON.stringify(o)),cap=s=>s?s[0].toUpperCase()+s.slice(1):s,
esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),
shuffle=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=ri(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
function mulberry(a){return()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
/* ---------- colour ---------- */
const okHex=h=>/^#[0-9a-f]{6}$/i.test(h||''),hex2=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),
rgb2=a=>'#'+a.map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join(''),
mix=(a,b,t)=>{const x=hex2(a),y=hex2(b);return rgb2(x.map((v,i)=>v+(y[i]-v)*t))},dark=(h,t=.25)=>mix(h,'#000000',t),lite=(h,t=.25)=>mix(h,'#ffffff',t);
function hueName(h){const[r,g,b]=hex2(h).map(v=>v/255),mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2,d=mx-mn,s=d?d/(1-Math.abs(2*l-1)):0;
 if(l<.24&&s<.3||l<.16)return'black';if(s<.14)return l>.82?'white':l>.55?'silver':'grey';if(l>.8&&s<.4||l>.9)return'white';/* cycle 279: the palest hair in the palette (#f7f3ec) was named copper under a white-haired portrait, and the pink (#e08aa6) was named red *//* cycle 71: near-black read as grey, and a pale tint as its hue, beside portraits that showed black and white */
 let u=mx===r?((g-b)/d)%6:mx===g?(b-r)/d+2:(r-g)/d+4;u=(u*60+360)%360;
 return u<15?'red':u<42?(l<.42?'brown':'copper'):u<66?(l<.4?'brown':'gold'):u<165?'green':u<200?'teal':u<255?'blue':u<292?'violet':u<348?'pink':'red'}
/* ---------- persistent data ---------- */
const MKEY='ww2-meta',SKEY=i=>'ww2-slot-'+i;
let S=null,META={v:2,slot:0,slots:[null,null,null],soul:0,perks:{},feats:{},legends:[],packs:[],set:{sfx:1,music:1,sfxv:3,musicv:2,mus1:1,diff:1,hap:1,shake:1,slow:1,ts:1,confirm:1,tips:1,ill:1,flash:1,pace:0,combat2d:1,c2d:1}};
function loadMeta(){try{const m=JSON.parse(localStorage.getItem(MKEY));if(m&&m.v===2){Object.assign(META,m,{set:Object.assign(META.set,m.set)});/* D-47: drawn combat became the default; a save from before that is switched on once, and the menu switch is the player's after that */if(!(m.set&&m.set.c2d)){META.set.combat2d=1;META.set.c2d=1}/* D-66: the soundtrack arrived; a save from before it has music switched on once, and the Menu is the player's after that */if(!(m.set&&m.set.mus1)){META.set.music=1;META.set.musicv=2;META.set.mus1=1}}}catch{}
 if(!META.mig){META.mig=1;try{const p=JSON.parse(localStorage.getItem('watched-world-packs'));if(Array.isArray(p))for(const x of p)if(!META.packs.some(y=>y.name===x.name))META.packs.push(x)}catch{}}}
const TSCALE=[.9,1,1.15,1.3],TSNAME=['small','normal','large','largest'],VOLNAME=['off','quiet','medium','loud'];
function applySet(){document.documentElement.style.setProperty('--ts',TSCALE[META.set.ts]??1)}
function saveMeta(){window.WWSound?.syncMute();try{localStorage.setItem(MKEY,JSON.stringify(META))}catch{}}
function saveGame(){if(!S)return;const m=S.me&&S.chars[S.me];META.slots[META.slot]={name:m?m.name:'The Watcher',year:S.start+Math.floor(S.tick/4),mode:m?'life':'watch'};
 try{localStorage.setItem(SKEY(META.slot),JSON.stringify(S))}catch{try{S.log=S.log.slice(-120);if(S.p)S.p.cp=null;localStorage.setItem(SKEY(META.slot),JSON.stringify(S))}catch{}}saveMeta()}
function readSlot(i){try{const o=JSON.parse(localStorage.getItem(SKEY(i)));if(o&&o.v===2)return o}catch{}return null}
function oldSave(){try{const o=JSON.parse(localStorage.getItem('watched-world-1'));if(o&&o.v===1&&o.chars)return o}catch{}return null}
/* ---------- sound ---------- */
let AC=null,musicT=null,musicN=0;
function ac(){if(!AC){try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch{return null}}if(AC.state==='suspended')AC.resume().catch(()=>{});return AC}
function tone(f,d=.12,type='sine',v=.1,when=0,slide=0){const a=ac();if(!a)return;v*=typeof volK==='function'?volK('sfx')||1:1;const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+when;o.type=type;o.frequency.setValueAtTime(f,t);
 if(slide)o.frequency.exponentialRampToValueAtTime(Math.max(30,f*slide),t+d);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g).connect(a.destination);o.start(t);o.stop(t+d+.05)}
let NB=null;
function noise(d=.12,f=1800,q=1,v=.1,when=0,type='bandpass',slide=0){const a=ac();if(!a)return;if(!NB){NB=a.createBuffer(1,a.sampleRate*.6,a.sampleRate);const D=NB.getChannelData(0);for(let i=0;i<D.length;i++)D[i]=Math.random()*2-1}
 const s=a.createBufferSource(),fl=a.createBiquadFilter(),g=a.createGain(),t=a.currentTime+when;s.buffer=NB;s.loop=true;fl.type=type;fl.frequency.setValueAtTime(f,t);if(slide)fl.frequency.exponentialRampToValueAtTime(Math.max(40,f*slide),t+d);fl.Q.value=q;
 g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl).connect(g).connect(a.destination);s.start(t,Math.random()*.4);s.stop(t+d+.05)}
const SFX={clash:()=>{const f=2200+Math.random()*1800;noise(.07,f,6,.07);tone(f*.5,.09,'square',.012,0,.9)},thud:()=>{noise(.2,160,1,.22,0,'lowpass',.5);tone(70,.18,'sine',.14,0,.5)},maul:()=>noise(.16,300,1.2,.14,0,'lowpass',.5),
 bow:()=>noise(.14,900+Math.random()*500,2,.035,0,'bandpass',2.4),zap:()=>{tone(700+Math.random()*300,.2,'sawtooth',.03,0,.35);noise(.12,3000,3,.02)},fall:()=>noise(.18,220,1,.08,0,'lowpass',.6),
 step:()=>noise(.05,500,1.5,.03,0,'lowpass'),page:()=>noise(.09,2600,1.2,.022,0,'bandpass',.5),horn:()=>{tone(196,.7,'sawtooth',.05,0,1.02);tone(294,.6,'sawtooth',.035,.08,1.01)},tap:()=>tone(540,.05,'triangle',.04),sys:()=>{tone(660,.14,'sine',.08);tone(990,.3,'sine',.08,.09)},hit:()=>tone(150,.16,'sawtooth',.12,0,.4),hurt:()=>tone(90,.22,'square',.09,0,.6),
 up:()=>[523,659,784,1047].forEach((f,i)=>tone(f,.34,'triangle',.09,i*.09)),big:()=>[392,523,659,784,1047,1319].forEach((f,i)=>tone(f,.5,'triangle',.08,i*.08)),
 death:()=>{tone(196,1.4,'sine',.12,0,.5);tone(98,1.8,'sine',.1,.25)},coin:()=>{tone(1319,.07,'square',.04);tone(1760,.12,'square',.04,.06)},bad:()=>tone(180,.3,'sawtooth',.07,0,.55),
 god:()=>{tone(110,1.2,'sine',.12);tone(165,1.2,'sine',.08,.05);tone(220,1.4,'triangle',.05,.1)},ult:()=>{tone(220,.5,'sawtooth',.08,0,4);tone(880,.6,'sine',.08,.3)}};
function sfx(n,fallback=n,opt){if(META.set.sfx)try{if(!window.WWSound?.play(n,opt)){const k=fallback===n&&!SFX[n]?window.WWSound?.fallback(n):fallback;SFX[k]?.()}}catch{}}
/* a short tap in the hand. Uses the native plugin inside the app, the browser's vibration elsewhere */
function buzz(ms){if(!META.set.hap)return;try{const H=window.Capacitor?.Plugins?.Haptics;if(H&&window.Capacitor.isNativePlatform?.())H.impact({style:ms>=40?'HEAVY':ms>=20?'MEDIUM':'LIGHT'}).catch(()=>{});else navigator.vibrate?.(ms)}catch{}}
/* D-66 (2 Jan 2027): the owner's soundtrack. Three tracks, each looping, each kept where it was left so a short battle does not always play the same opening:
   title, Watcher and the end of a life: Aurea Nox; the map, towns and pages of a life: The Kingdom's Edge; battles, duels and gates: the Voice remix.
   VOLK are the Menu's three loudness steps (quiet, medium, loud) for both sound and music. */
const MUS={title:'music/aurea-nox.mp3',map:'music/kingdoms-edge.mp3',fight:'music/voice-remix.mp3'},VOLK=[0,.35,.65,1],MUSV=.6,musA={};let musNow='';
const volK=k=>META.set[k]?VOLK[clamp(META.set[k+'v']||(k==='music'?2:3),1,3)]:0;
function musicWant(){if(typeof BT!=='undefined'&&BT.on||typeof SV!=='undefined'&&SV.on)return'fight';return S&&S.p&&S.me&&typeof UI!=='undefined'&&UI.view==='game'?'map':'title'}
function music(on){clearInterval(musicT);musicT=null;if(!on||typeof Audio==='undefined'){for(const k in musA)try{musA[k].pause()}catch{}musNow='';return}
 const step=()=>{if(!META.set.music)return music(0);if(typeof document!=='undefined'&&document.hidden){for(const k in musA)if(!musA[k].paused)musA[k].pause();return}const w=musicWant(),top=MUSV*volK('music');if(w!==musNow){musNow=w;if(!musA[w]){const a=musA[w]=new Audio(MUS[w]);a.loop=true;a.volume=0;a.preload='auto'}}
  for(const k in musA){const a=musA[k],t=k===musNow?top:0;a.volume=clamp(a.volume+clamp(t-a.volume,-.05,.04),0,1);if(k===musNow){if(a.paused)a.play().catch(()=>{})}else if(a.volume<=.001&&!a.paused)a.pause()}};
 step();musicT=setInterval(step,120)}
/* ---------- text ---------- */
const PRON={f:['she','her','her','herself'],m:['he','him','his','himself'],n:['they','them','their','themself']},sub=c=>PRON[c?.sex]||PRON.n;
const KEEPV=/ed$|^(will|would|could|should|can|might|must|did|had|only|finally|never|always|already|just|still|almost|simply|also|then|once|not|took|left|said|went|came|gave|knew|saw|made|kept|told|let|put)$/;
function conj(v){const ir={are:'is',have:'has',do:'does',were:'was'};if(ir[v])return ir[v];if(KEEPV.test(v))return v;return/(ch|sh|s|x|z|o)$/.test(v)?v+'es':/[^aeiou]y$/.test(v)?v.slice(0,-1)+'ies':v+'s'}
function fillRaw(t,w,x={}){const p=sub(w);let s=String(t);
 if(w&&w.sex!=='n')s=s.replace(/\{(T|t)hey\} ([a-z]+)/g,(m,T,v)=>(T==='T'?cap(p[0]):p[0])+' '+conj(v));
 return s.replace(/\{who\}/gi,w?.name||'someone').replace(/\{(they|them|their|themself)\}/gi,(m,k)=>{const r=p[['they','them','their','themself'].indexOf(k.toLowerCase())];return k[0]==='T'?cap(r):r})
  .replace(/\{(\w+)\}/g,(m,k)=>x[k]??m)}
