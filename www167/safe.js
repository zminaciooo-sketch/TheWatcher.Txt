/* Save safety (director's branch, Vision item 12).
   The only copy of a life used to be one string in the WebView's localStorage, which is limited to about 5 MB and
   which the system may clear when the device is short of space. This keeps a second copy of every save, and one
   older copy, in IndexedDB on the same device, asks the system to treat the app's storage as persistent, and puts
   the copy back when the first one is missing or cannot be read. Nothing leaves the device.
   Loaded last. It wraps saveGame and readSlot. Stores: database 'ww-safe', store 'kv', keys meta, slot-N, prev-N. */
const SAFE={db:null,ok:false,cache:{},dirty:null,busy:false,prevAt:{},restored:0,ready:null},SAFE_PREV_MS=10*60*1000;
function safeOpen(){return SAFE.ready||(SAFE.ready=new Promise(res=>{try{const q=indexedDB.open('ww-safe',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>{SAFE.db=q.result;SAFE.ok=true;res(true)};q.onerror=q.onblocked=()=>res(false)}catch{res(false)}}))}
function safeGet(k){return new Promise(res=>{try{const q=SAFE.db.transaction('kv').objectStore('kv').get(k);q.onsuccess=()=>res(q.result??null);q.onerror=()=>res(null)}catch{res(null)}})}
function safePut(pairs){return new Promise(res=>{try{const t=SAFE.db.transaction('kv','readwrite'),s=t.objectStore('kv');for(const[k,v]of pairs)s.put(v,k);t.oncomplete=()=>res(true);t.onerror=t.onabort=()=>res(false)}catch{res(false)}})}
/* write the newest state; if a write is under way, the next one takes whatever is newest then */
async function safeFlush(){if(SAFE.busy||!SAFE.dirty||!SAFE.ok)return;SAFE.busy=true;try{while(SAFE.dirty){const{slot,json,meta}=SAFE.dirty;SAFE.dirty=null;const pairs=[['slot-'+slot,json],['meta',meta]],now=Date.now();
   if(SAFE.cache[slot]&&now-(SAFE.prevAt[slot]||0)>SAFE_PREV_MS){pairs.push(['prev-'+slot,SAFE.cache[slot]]);SAFE.prevAt[slot]=now}
   if(await safePut(pairs))SAFE.cache[slot]=json;else break}}finally{SAFE.busy=false}}
{const s0=saveGame;saveGame=function(){s0();if(!S)return;let json;try{json=JSON.stringify(S)}catch{return}SAFE.dirty={slot:META.slot,json,meta:JSON.stringify(META)};safeOpen().then(ok=>{if(ok)safeFlush()});
  if(!SAFE.asked){SAFE.asked=1;try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist().then(v=>{SAFE.persist=!!v},()=>{})}catch{}}};
 const r0=readSlot;readSlot=function(i){const o=r0(i);if(o)return o;for(const j of[SAFE.cache[i],SAFE.prev&&SAFE.prev[i]]){try{const x=j&&JSON.parse(j);if(x&&x.v===2){SAFE.restored++;try{localStorage.setItem(SKEY(i),j)}catch{}return x}}catch{}}return null}}
/* at start: read the copies, and if the first store has lost its record of the saves, put it back */
safeOpen().then(async ok=>{if(!ok)return;SAFE.prev={};for(let i=0;i<META.slots.length;i++){SAFE.cache[i]=await safeGet('slot-'+i);SAFE.prev[i]=await safeGet('prev-'+i)}
 let lost=false;try{lost=!localStorage.getItem(MKEY)}catch{}
 if(lost){const m=await safeGet('meta');try{const o=m&&JSON.parse(m);if(o&&o.v===2&&o.slots.some(Boolean)){Object.assign(META,o,{set:Object.assign(META.set,o.set)});saveMeta();for(let i=0;i<META.slots.length;i++)if(SAFE.cache[i])try{localStorage.setItem(SKEY(i),SAFE.cache[i])}catch{}
    SAFE.restored++;if(typeof applySet==='function')applySet();if(!S&&typeof draw==='function'){draw();if(typeof UI!=='undefined'&&UI.toast)UI.toast('Your saves were put back from the safe copy')}}}catch{}}
 SAFE.loaded=true});
