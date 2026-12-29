/* Actual renderer check, deliberately holds face/eyes/outfit/seed constant. Use front or back mode. */
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../../www'),mode=process.argv[2]||'front',out=process.argv[3]||path.join(__dirname,'batch4-full-hair-'+mode+'-rendered.jpg');
const T={'.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg'};
const server=http.createServer((q,r)=>{const p=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!p.startsWith(root+path.sep)){r.writeHead(403);return r.end()}fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(p)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;try{
 browser=await chromium.launch();const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>ART.list);
 const data=await page.evaluate(async(mode)=>{
  META.set.ill=1;
  let raw;const old=HTMLCanvasElement.prototype.toDataURL;
  HTMLCanvasElement.prototype.toDataURL=function(type,...args){if(type==='image/webp'&&this.width===300&&this.height===350)raw=this.getContext('2d').getImageData(0,0,300,350).data.slice();return old.call(this,type,...args)};
  const cv=document.createElement('canvas'),w=180,h=235;cv.width=(mode==="front"?10:9)*w;cv.height=4*h;const g=cv.getContext('2d');g.fillStyle='#151218';g.fillRect(0,0,cv.width,cv.height);g.font='17px sans-serif';g.textAlign='center';
  const sexes=['m','f'],palettes=[['#ecc3a3','#262329'],['#885331','#dad5cd']];let r=0,rendered=[];
  for(const sex of sexes)for(const [skin,hair] of palettes){
   const slot=mode==='front'?'hf':'hb',wants=mode==='front'?['short','buzz','slick','spiky','sidepart','curtain','fringe','hime','swept','messy']:['long','bob','ponytail','braid','bun','mane','wavy','twin','cascade'];
   let variants=[],i=0;
   for(const shape of wants){
    if(!ART.list.includes('part/v2/'+sex+'/'+slot+'/'+shape+'.png'))continue;
    const c={name:'QA',sex,age:25,alive:true,emo:{},look:{...normLook(null,sex,'sword'),mark:'none',acc:'none',head:'none',beard:'none',ears:'human',eyes:'sharp',brow:'straight',nose:'line',face:'oval',hb:mode==='back'?shape:'none',hf:mode==='front'?shape:'short',fit:'robe',hair,skin,eyeL:'#50758c',eyeR:'#76513a',fitc:'#8a3345',fs:5}};
    PART.cache.clear();let s;for(let k=0;k<200&&!s;k++){s=partFace(c);if(!s)await new Promise(r=>setTimeout(r,25))}
    if(!s)throw Error('Missing exact portrait '+sex+' '+shape);
    const key=[...PART.cache.keys()].at(-1);if(!key.startsWith('v2/'+sex+'/')||!(key.includes(slot+':'+shape+'|')||key.includes(slot+':'+shape+'#')))throw Error('Wrong layer '+key);
    const url=s.match(/data:[^"]+/)[0];variants.push(url);const originalRaw=raw;
    const im=new Image();im.src=url;await im.decode();g.drawImage(im,i*w,r*h,w,210);
    c.look.hair='#a04823';let changed;for(let k=0;k<200&&!changed;k++){changed=partFace(c);if(!changed)await new Promise(r=>setTimeout(r,25))}
    if(!changed)throw Error('No recoloured hair');
    let d=0;for(let k=0;k<raw.length;k++)if(k%4!==3)d+=Math.abs(raw[k]-originalRaw[k]);
    if(d<1000)throw Error('Hair did not recolour: '+sex+'/'+shape);
    g.fillStyle='#f0e2d3';g.fillText(sex.toUpperCase()+' / '+shape,i*w+w/2,r*h+228);rendered.push(sex+'/'+shape+'/'+skin);i++;
   }if(new Set(variants).size!==variants.length)throw Error('Duplicate rendered variants');r++;
  }
  HTMLCanvasElement.prototype.toDataURL=old;return {image:cv.toDataURL('image/jpeg',.92),rendered};
 },mode);
 assert.equal(errors.length,0,errors.join('\n'));assert.equal(data.rendered.length,mode==='front'?40:36);fs.writeFileSync(out,Buffer.from(data.image.split(',')[1],'base64'));console.log('Verified '+data.rendered.length+' exact v2 hair compositions and recolour; '+out);
 }finally{if(browser)await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
