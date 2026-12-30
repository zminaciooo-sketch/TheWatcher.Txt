/* Actual gearLook() + partFace() with real equipment in a new game; controlled no-gear comparisons. */
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../../www'),mode=process.argv[2],out=process.argv[3],ids=process.argv.slice(4);
const T={'.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg'};
const server=http.createServer((q,r)=>{const p=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!p.startsWith(root+path.sep)){r.writeHead(403);return r.end()}fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(p)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;try{
 browser=await chromium.launch();const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());
 await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>ART.list);
 for(const a of ['sheet','born','begin']){if(a==='sheet')await page.locator('[data-a=sheet][data-x=new]').first().click();else await page.locator('[data-a='+a+']').first().click();await page.waitForTimeout(100)}
 await page.waitForFunction(()=>S&&S.p&&S.me);
 const data=await page.evaluate(async({mode,ids})=>{
  META.set.ill=1;let raw;const old=HTMLCanvasElement.prototype.toDataURL;
  HTMLCanvasElement.prototype.toDataURL=function(type,...args){if(type==='image/webp'&&this.width===300&&this.height===350)raw=this.getContext('2d').getImageData(0,0,300,350).data.slice();return old.call(this,type,...args)};
  const cv=document.createElement('canvas'),w=170,h=226;cv.width=(ids.length+1)*w;cv.height=4*h;const g=cv.getContext('2d');g.fillStyle='#151218';g.fillRect(0,0,cv.width,cv.height);g.font='15px sans-serif';g.textAlign='center';
  const sexes=['m','f'],palettes=[['#ecc3a3','#262329','short','none'],['#885331','#dad5cd','short','long']];let r=0,rendered=[],deltas=[];
  const slot={wpn:'w',fit:'a',trk:'t'}[mode],original=S.p.eq;
  try{for(const sex of sexes)for(const [skin,hair,hf,hb] of palettes){
   let variants=[],i=0,baseRaw;
   for(const id of ['none',...ids]){
    const c={...clone(me()),name:'QA',sex,age:25,alive:true,cal:false,emo:{},look:{...normLook(null,sex,'sword'),mark:'none',acc:'none',head:'none',beard:'none',ears:'human',eyes:'sharp',brow:'straight',nose:'line',face:'oval',hb,hf,fit:'tunic',hair,skin,eyeL:'#50758c',eyeR:'#76513a',fitc:'#8a3345',fs:5}};
    S.p.eq={w:null,a:null,t:null};
    if(id!=='none'){const base=Object.keys(ITEMK).find(k=>ITEMK[k]===id);const it=RELIC[id]?mkRelic(id):{k:'eq',b:base,n:base,r:0,slot,pw:0,pp:0,v:0};S.p.eq[slot]=it;
      if(!ART.list.includes('part/v2/'+sex+'/'+mode+'/'+id+'.png'))throw Error('Missing layer '+id);
      const G=gearLook(c),keyName={wpn:'wpn',fit:'fitKeys',trk:'trk'}[mode];if(G[keyName][0]!==id)throw Error('Incorrect actual equipped key '+id);}
    PART.cache.clear();let s;for(let k=0;k<200&&!s;k++){s=partFace(c);if(!s)await new Promise(r=>setTimeout(r,25))}
    if(!s)throw Error('Missing exact portrait '+sex+' '+id);
    const key=[...PART.cache.keys()].at(-1);if(!key.startsWith('v2/'+sex+'/')||(id!=='none'&&!(key.includes(mode+':'+id+'|')||key.includes(mode+':'+id+'#'))))throw Error('Wrong equipped layer '+key);
    if(id==='none')baseRaw=raw;else{let d=0;for(let k=0;k<raw.length;k++)if(k%4!==3)d+=Math.abs(raw[k]-baseRaw[k]);if(d<1500)throw Error('Worn layer invisible '+sex+'/'+id+' delta '+d);deltas.push([sex,id,d])}
    const url=s.match(/data:[^"]+/)[0];variants.push(url);const im=new Image();im.src=url;await im.decode();g.drawImage(im,i*w,r*h,w,198);
    g.fillStyle='#f0e2d3';g.fillText(sex.toUpperCase()+' / '+id,i*w+w/2,r*h+215);rendered.push(sex+'/'+id+'/'+skin);i++;
   }if(new Set(variants).size!==variants.length)throw Error('Duplicate rendered variants');r++;
  }}finally{S.p.eq=original;HTMLCanvasElement.prototype.toDataURL=old;}
  return {image:cv.toDataURL('image/jpeg',.92),rendered,deltas};
 },{mode,ids});
 assert.equal(errors.length,0,errors.join('\n'));fs.writeFileSync(out,Buffer.from(data.image.split(',')[1],'base64'));assert.equal(data.rendered.length,4*(ids.length+1));console.log('Verified '+data.rendered.length+' actual v2 equipped portraits; smallest pixel deltas '+JSON.stringify(data.deltas.sort((a,b)=>a[2]-b[2]).slice(0,5))+'; '+out);
 }finally{if(browser)await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
