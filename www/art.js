'use strict';
/* ---------- optional artwork ----------
 Every picture in the game has a drawn-in-code fallback. Drop a file with the right name into www/art/ and it is used instead.
 Scenes and backgrounds are .jpg, icons and figures are .png (transparent). ART.md lists every slot. */
const ART={img:{},st:{},list:null,wait:{}};
const artExt=k=>/^(scene|battle|title)\/|^map\/ground/.test(k)?'.jpg':'.png';
function artImg(key,ready){const s=ART.st[key];if(s===2)return ART.img[key];if(s===1){if(ready)(ART.wait[key]||(ART.wait[key]=[])).push(ready);return null}if(s)return null;if(ART.list&&!ART.list.includes(key+artExt(key))){ART.st[key]=3;return null}
 ART.st[key]=1;if(ready)(ART.wait[key]||(ART.wait[key]=[])).push(ready);const i=new Image();i.onload=()=>{ART.st[key]=2;ART.img[key]=i;for(const f of ART.wait[key]||[])f(i);delete ART.wait[key];if(typeof MV!=='undefined')MV.dirty=true;clearTimeout(ART.t);ART.t=setTimeout(()=>{if(typeof draw==='function'&&typeof BT!=='undefined'&&!BT.on)draw()},120)};i.onerror=()=>{ART.st[key]=3;delete ART.wait[key]};i.src='art/'+key+artExt(key);return null}
const artUrl=key=>artImg(key)?'art/'+key+artExt(key):'';
try{fetch('art/manifest.json').then(r=>r.ok?r.json():null).then(j=>{if(Array.isArray(j))ART.list=j}).catch(()=>{})}catch{}
