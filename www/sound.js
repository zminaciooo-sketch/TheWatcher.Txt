'use strict';
/* Dot D-24: CC0 one-shots. The simulator calls cues, never waits for audio.
   No sound selection uses gameplay RNG. Music and old synth fallback stay separate. */
(()=>{
 const groups={
  clash:['sword-1','sword-2'], sword:['sword-1','sword-2'], dagger:['dagger-1','dagger-2'],
  spear:['spear-1','spear-2'], hammer:['hammer-1','hammer-2'], axe:['axe-1','axe-2'],
  'sword-swing':['sword-swing-1','sword-swing-2'],'dagger-swing':['dagger-swing-1'],'spear-swing':['spear-swing-1'],'heavy-swing':['heavy-swing-1'],'axe-swing':['axe-swing-1'],whip:['whip-1'],fan:['fan-1'],bow:['bow-1','bow-2'],crossbow:['crossbow-1'],thrower:['knife-throw-1'],sling:['sling-1'],
  zap:['staff-1','wand-1'],staff:['staff-1'],wand:['wand-1'],thud:['thud-1','thud-2'],maul:['maul-1'],fall:['fall-1','fall-2'],
  fire:['fire-1'],light:['light-1'],wind:['wind-1'],div:['div-1'],ice:['ice-1'],steel:['steel-1'],poison:['poison-1'],chaos:['chaos-1'],ward:['ward-1'],
  'sig-area':['sig-area-1'],'sig-rush':['sig-rush-1'],'sig-pull':['sig-pull-1'],'sig-mend':['sig-mend-1'],
  monster:['monster-1','monster-2'],brute:['brute-1'],shade:['shade-1'],
  step:['step-1','step-2'],'stone-step':['stone-step-1','stone-step-2'],page:['page-1','page-2'],coin:['coin-1','coin-2'],tap:['tap-1','tap-2'],
  latch:['latch-1'],horn:['horn-1'],death:['death-1'],shard:['shard-1','shard-2'],dodge:['spear-swing-1'],sys:['sys-1'],bad:['bad-1'],up:['reward-1'],big:['reward-1'],hit:['maul-1'],hurt:['thud-1','thud-2'],ult:['sig-area-1'],god:['sig-mend-1'],
  'male-hurt':['male-hurt-1','male-hurt-2'],'female-hurt':['female-hurt-1','female-hurt-2'],'male-effort':['male-effort-1','male-effort-2'],'female-effort':['female-effort-1','female-effort-2']
 };
 const weapons={Saber:'sword',Longsword:'sword','Twin Daggers':'dagger','Iron Fan':'fan',Spear:'spear',Glaive:'spear','War Bow':'bow',Staff:'staff','War Hammer':'hammer',Halberd:'spear',Rapier:'spear',Crossbow:'crossbow','Throwing Knives':'thrower',Wand:'wand',Greataxe:'axe','Chain Whip':'whip'};
 const signatures={wall:'area',cross:'area',quake:'area',quake2:'area',rain:'area',mines:'area',volley:'area',cage:'area',spiral:'area',charge3:'rush',blink:'rush',blink2:'rush',pull:'pull',drain:'mend',heart:'mend'};
 const category={syn:'signature',tap:'ui',page:'ui',sys:'ui',bad:'ui',coin:'loot',up:'reward',big:'reward',god:'reward',latch:'loot',horn:'horn',death:'reward',shard:'shard',dodge:'dodge',step:'step','stone-step':'step',monster:'creature',brute:'creature',shade:'creature','male-hurt':'voice','female-hurt':'voice','male-effort':'voice','female-effort':'voice',hurt:'damage',hit:'damage',fall:'impact',thud:'impact',maul:'impact'};
 for(const k of ['fire','light','wind','div','ice','steel','poison','chaos','ward','ult'])category[k]='skill';
 for(const k of ['sig-area','sig-rush','sig-pull','sig-mend'])category[k]='signature';
 const config={horn:[.7,.43,1],shard:[.065,.16,2],dodge:[.25,.22,1],ui:[.045,.24,2],loot:[.09,.34,2],reward:[.22,.38,1],step:[.14,.20,2],creature:[.6,.24,1],voice:[1.2,.27,1],damage:[.18,.40,2],impact:[.095,.27,3],skill:[.17,.40,3],signature:[.35,.46,1],weapon:[.075,.26,4]};
 const all=[...new Set(Object.values(groups).flat())],listed=new Set(),dynamicBy=new Map(),buffers=new Map(),pending=new Map(),failed=new Set(),last=new Map(),counts=new Map(),voices=new Set();
 const stats={played:0,dropped:0,fallback:0,maxVoices:0,per:{},slots:{},takes:{},errors:0,maxDecodes:0};
 let mixer=null,warming=null,decodedBytes=0,decodeCount=0,decoder=null;
 const decodeQueue=[],MAX_DECODED=40*1024*1024;
 const slotAliases={'wpn.inf':'sword','wpn.spr':'spear','wpn.cav':'sword','wpn.arc':'sword','wpn.mag':'sword','wpn.hero':'sword','wpn.bow.shot':'bow','wpn.staff.shot':'staff','beast.hit':'maul','swing':'sword-swing',
  'syn':'sig-area','skill.frost':'ice','skill.storm':'light','skill.heal':'ward','sig.area':'sig-area','sig.rush':'sig-rush','sig.pull':'sig-pull','sig.mend':'sig-mend',
  'town.smith':'hammer','town.herb':'ward','town.book':'page','town.charm':'div','town.grain':'coin','town.salt':'coin','town.loom':'fan',
  'battle.rally':'horn','gate.open':'horn','gate.close':'up','gate.lord':'horn','duel.open':'horn','ui.tap':'tap','ui.page':'page','ui.coin':'coin','ui.good':'up','ui.bad':'bad'};
 const fallbackMap={'wpn.bow':'bow','wpn.staff':'zap','wpn.wand':'zap','wpn':'clash','hit.shield':'thud','hit':'hit','hurt':'hurt','fall':'fall','beast':'maul','skill.fire':'zap','skill.frost':'zap','skill.storm':'zap','skill.heal':'up','skill':'big','sig.mend':'up','sig':'big','syn':'ult','swing':null,'ui.tap':'tap','ui.page':'page','ui.coin':'coin','ui.good':'up','ui.bad':'bad','ui':'tap','battle.rally':'up','gate.open':'horn','gate.close':'god','gate.lord':'big','gate':'sys','duel.open':'horn','duel':'clash','town.smith':'clash','town.herb':'up','town.book':'page','town.charm':'sys','town':'coin','camp':'step','voice':null,'amb':null};
 const parents=n=>{const a=[n];while(n.includes('.')){n=n.slice(0,n.lastIndexOf('.'));a.push(n)}return a};
 const file=id=>/\.(ogg|mp3|wav|m4a)$/i.test(id)?id:id+'.ogg';
 const manifestReady=fetch('snd/manifest.json').then(r=>r.ok?r.json():[]).then(a=>{if(Array.isArray(a))for(const f of a){if(typeof f!=='string'||!/^[a-zA-Z0-9._+/-]+\.(ogg|mp3|wav|m4a)$/i.test(f)||f.includes('..'))continue;listed.add(f);const k=f.replace(/(-\d+)?\.[a-z0-9]+$/i,'');if(!dynamicBy.has(k))dynamicBy.set(k,[]);dynamicBy.get(k).push(f)}for(const ids of dynamicBy.values())ids.sort((a,b)=>a.localeCompare(b,undefined,{numeric:true}))}).catch(()=>{});
 function fallback(n){for(const k of parents(n))if(k in fallbackMap)return fallbackMap[k];return null}
 function resolve(n,alias,catalog=dynamicBy){
  const chain=parents(n);
  if(!alias&&n.startsWith('swing.')){const name=Object.keys(weapons).find(w=>slug(w)===n.slice(6));if(name)alias=gateWeapon(name)}
  if(!alias&&n.startsWith('voice.')){const m=n.match(/^voice\.([mf])\.(hurt|effort)$/);if(m)alias=(m[1]==='m'?'male':'female')+'-'+m[2]}
  if(!alias&&n.startsWith('sig.')){const f=n.split('.')[1];if(groups['sig-'+f])alias='sig-'+f}
  if(!alias){for(const k of chain){if(groups[k]){alias=k;break}if(slotAliases[k]){alias=slotAliases[k];break}if(k.startsWith('skill.')&&groups[k.split('.')[1]]){alias=k.split('.')[1];break}}}
  // A file named for the requested slot (or its documented parent) beats a default alias.
  for(const k of chain){const own=catalog.get(k);if(own?.length)return{group:groups[k]?k:alias||slotAliases[k]||k,ids:own}}
  return alias&&groups[alias]?{group:alias,ids:catalog.get(alias)||groups[alias].map(file)}:null
 }
 const slug=n=>String(n||'').toLowerCase().replace(/[^a-z]+/g,'-');
 function fieldSlot(u,ranged=false){const w=field(u,ranged);if(w==='brute'||w==='monster'||w==='shade')return 'beast.hit.'+w;if(ranged)return (u.type==='mag'?'wpn.staff.shot':'wpn.bow.shot')+(w==='crossbow'||w==='sling'||w==='wand'?'.'+w:'');return (u.hero?'wpn.hero':'wpn.'+u.type)+'.'+w}
 function skillSlot(id){return 'skill.'+skill(id)+'.'+id}
 function sigSlot(id){return 'sig.'+signature(id).slice(4)+'.'+id}
 function voiceSlot(id,action){const v=voice(id,action);return v?'voice.'+(v.startsWith('male')?'m':'f')+'.'+action:null}
 function mix(a){if(mixer)return mixer;const g=a.createGain(),lim=a.createDynamicsCompressor();g.gain.value=.78;lim.threshold.value=-16;lim.knee.value=12;lim.ratio.value=5;lim.attack.value=.003;lim.release.value=.13;g.connect(lim).connect(a.destination);mixer=g;return g}
 function bytes(b){return b.length*b.numberOfChannels*4}
 function cacheBuffer(id,b){while(decodedBytes+bytes(b)>MAX_DECODED&&buffers.size){const [old,v]=buffers.entries().next().value;buffers.delete(old);decodedBytes-=bytes(v)}if(bytes(b)<=MAX_DECODED){buffers.set(id,b);decodedBytes+=bytes(b)}}
 function cached(id){const b=buffers.get(id);if(b){buffers.delete(id);buffers.set(id,b)}return b}
 function decode(a,b){if(!decoder){try{decoder=new(window.OfflineAudioContext||window.webkitOfflineAudioContext)(1,1,32000)}catch{decoder=a}}return decoder.decodeAudioData(b)}
 function pump(){while(decodeCount<4&&decodeQueue.length){const {id,a,done}=decodeQueue.shift();decodeCount++;stats.maxDecodes=Math.max(stats.maxDecodes,decodeCount);
  fetch('snd/'+id).then(r=>{if(!r.ok)throw Error('audio not found');return r.arrayBuffer()}).then(b=>decode(a,b)).then(b=>{cacheBuffer(id,b);done(b)}).catch(()=>{failed.add(id);stats.errors++;done(null)}).finally(()=>{pending.delete(id);decodeCount--;pump()})}}
 function load(id,a,urgent=false){if(buffers.has(id))return Promise.resolve(cached(id));if(pending.has(id))return pending.get(id);if(failed.has(id))return Promise.resolve(null);
  let done;const p=new Promise(r=>done=r);pending.set(id,p);decodeQueue[urgent?'unshift':'push']({id,a,done});pump();return p}
 function warm(){if(!META.set.sfx)return Promise.resolve();const a=ac();if(!a)return Promise.resolve();if(warming)return warming;
  // Limit simultaneous fetch/decode; the tiny pack fits comfortably in decoded memory.
  warming=manifestReady.then(()=>{const list=[...new Set([...all.map(file),...listed])];let idx=0;return Promise.all(Array.from({length:4},async()=>{while(idx<list.length)await load(list[idx++],a)}))});return warming}
 function syncMute(){if(!META.set.sfx){for(const v of voices){try{v.source.stop()}catch{}}voices.clear()}if(mixer)mixer.gain.value=META.set.sfx?.78*(typeof volK==='function'?volK('sfx'):1):0}
 function play(key,opt={}){if(!META.set.sfx)return true;const slot=key,r=resolve(slot,opt.alias);if(!r)return false;const ids=r.ids;key=r.group;const a=ac();if(!a)return false;syncMute();if(!warming)warm();
  const prefix=slot.split('.')[0],c=({syn:'signature',sig:'signature',skill:'skill',voice:'voice',town:'ui',ui:'ui',beast:'creature',gate:'reward',duel:'reward'}[prefix])||category[key]||'weapon',q=config[c],cursor=ids[0],n=counts.get(cursor)||0,id=ids[n%ids.length];
  let actual=id,buf=cached(id);if(!buf){load(id,a,true);actual=ids.find(i=>buffers.has(i))||groups[key]?.map(file).find(i=>buffers.has(i));buf=actual&&cached(actual)}
  if(!buf||a.state!=='running'){stats.fallback++;return false}
  const now=a.currentTime,priority=opt.priority||0;if(now-(last.get(c)??-Infinity)<q[0]&&priority<2){stats.dropped++;return true}
  const same=[...voices].filter(v=>v.cat===c);
  if(voices.size>=12||same.length>=q[2]){const victim=[...voices].find(v=>v.priority<priority&&(same.length<q[2]||v.cat===c));if(!victim){stats.dropped++;return true}voices.delete(victim);try{victim.source.stop()}catch{}}
  const src=a.createBufferSource(),gain=a.createGain();src.buffer=buf;
  // deterministic, subtle variation; no Math.random() anywhere in this subsystem.
  src.playbackRate.value=(opt.rate||1)*[.965,1,1.035,1.015][n%4];gain.gain.value=q[1]*Math.max(0,Math.min(1.6,opt.gain??1));src.connect(gain).connect(mix(a));
  const voice={source:src,cat:c,priority};voices.add(voice);src.onended=()=>{voices.delete(voice);try{src.disconnect();gain.disconnect()}catch{}};
  last.set(c,now);counts.set(cursor,n+1);src.start();stats.played++;stats.takes[actual]=(stats.takes[actual]||0)+1;stats.per[key]=(stats.per[key]||0)+1;stats.slots[slot]=(stats.slots[slot]||0)+1;stats.maxVoices=Math.max(stats.maxVoices,voices.size);return true
 }
 function weapon(name,kind){return weapons[name]||({arc:'sword',line:'spear',shot:'bow',bolt:'staff'}[kind]||'clash')}
 function gateWeapon(name,kind){const w=weapon(name,kind);return ({sword:'sword-swing',dagger:'dagger-swing',spear:'spear-swing',hammer:'heavy-swing',axe:'axe-swing'})[w]||w}
 function field(u,ranged=false){
  if(u.tid==='m4'||u.tid==='sh')return 'shade';if(u.type==='mon'||u.boss)return u.tid==='m5'||u.boss?'brute':'monster';
  if(u.me&&S?.p?.eq?.w){const e=weapon(itemBase(S.p.eq.w));if(ranged?['bow','crossbow','thrower','sling','staff','wand'].includes(e):!['bow','crossbow','thrower','sling','staff','wand'].includes(e))return e}
  if(ranged){if(u.type==='mag')return 'staff';if(u.tid==='h2b')return 'sling';return ['r2b','r3b','r4b','x2'].includes(u.tid)?'crossbow':'bow'}
  if(['h1','h2'].includes(u.tid))return 'dagger';if(u.type==='spr'||['r3c','r4c'].includes(u.tid))return 'spear';return 'sword'
 }
 function skill(id){const k=typeof SK!=='undefined'&&SK[id];if(!k)return 'ult';const el=typeof skElem==='function'?skElem(id):'';return groups[el]?el:['heal','ward','guard','rally','glory','haste'].includes(k.t)?'ward':'steel'}
 function signature(id){const v=typeof SIG!=='undefined'&&SIG[id];return 'sig-'+(v&&signatures[v[2]]||'area')}
 function voice(id,action){const c=typeof C==='function'&&id&&C(id);return c&&['m','f'].includes(c.sex)?(c.sex==='m'?'male':'female')+'-'+action:null}
 // A real user gesture starts decode, not during boot or a muted bot sim.
 for(const ev of ['pointerdown','keydown','touchstart'])document.addEventListener(ev,()=>{if(META.set.sfx)warm()},{passive:true,capture:true});
 document.addEventListener('visibilitychange',()=>{if(document.hidden){for(const v of voices){try{v.source.stop()}catch{}}voices.clear()}});
 window.WWSound={play,warm,syncMute,weapon,gateWeapon,field,fieldSlot,skill,skillSlot,signature,sigSlot,voice,voiceSlot,slug,fallback,resolve,groups,weapons,inspect:()=>({files:new Set([...all.map(file),...listed]).size,ready:buffers.size,pending:pending.size,failed:[...failed],voices:voices.size,...stats,decodedBytes,decodeBudget:MAX_DECODED})};
})();
