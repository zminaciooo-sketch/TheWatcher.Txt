/* Confirm each new layer is actually selected by the real renderer and show controlled comparisons.
   Run from any location with Playwright available: node tools/art-production/verify-face-pilot.js [output JPEG]. */
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../../www'),out=process.argv[2]||path.join(__dirname,'batch1-eyes-rendered.jpg');
const T={'.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg'};
const server=http.createServer((q,r)=>{const p=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!p.startsWith(root+path.sep)){r.writeHead(403);return r.end()}fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(p)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;try{
 browser=await chromium.launch();const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>ART.list);
 const data=await page.evaluate(async()=>{
  META.set.ill=1;
  let raw;
  const toDataURL=HTMLCanvasElement.prototype.toDataURL;
  HTMLCanvasElement.prototype.toDataURL=function(type,...args){
    if(type==='image/webp'&&this.width===300&&this.height===350)raw=this.getContext('2d').getImageData(0,0,300,350).data.slice();
    return toDataURL.call(this,type,...args);
  };
  const cv=document.createElement('canvas'),w=180,h=235;cv.width=5*w;cv.height=4*h;const g=cv.getContext('2d');g.fillStyle='#151218';g.fillRect(0,0,cv.width,cv.height);g.font='17px sans-serif';g.textAlign='center';
  const looks=['sharp','round','droopy','narrow','wide'],sexes=['m','f'],skins=['#ecc3a3','#885331'];let r=0,rendered=[];
  for(const sex of sexes)for(const skin of skins){let variants=[];for(let i=0;i<looks.length;i++){
    const shape=looks[i];const c={name:'QA',sex,age:25,alive:true,emo:{},look:{...normLook(null,sex,'sword'),mark:'none',acc:'none',head:'none',beard:'none',ears:'human',eyes:shape,brow:'straight',nose:'line',face:'oval',hb:'none',hf:'short',fit:'tunic',hair:'#332721',skin,eyeL:'#50758c',eyeR:'#76513a',fitc:'#8a3345',fs:5}};
    PART.cache.clear();let s;for(let k=0;k<200&&!s;k++){s=partFace(c);if(!s)await new Promise(r=>setTimeout(r,25))}
    if(!s)throw Error('Missing exact portrait '+sex+' '+shape);
    const key=[...PART.cache.keys()].at(-1);if(!key.startsWith('v2/'+sex+'/')||!key.includes('eyes:'+shape+'|'))throw Error('Wrong layer '+key);
    const url=s.match(/data:[^"]+/)[0];variants.push(url);const originalRaw=raw;
    const im=new Image();im.src=url;await im.decode();g.drawImage(im,i*w,r*h,w,210);
    if(shape!=='sharp'){
      c.look.eyeL='#ad5523';
      let changed;for(let k=0;k<200&&!changed;k++){changed=partFace(c);if(!changed)await new Promise(r=>setTimeout(r,25))}
      if(!changed)throw Error('No recoloured portrait');
      const delta=x=>{let d=0;for(let y=143;y<163;y++)for(let xx=x-12;xx<x+12;xx++)for(let j=0;j<3;j++){const pos=(y*300+xx)*4+j;d+=Math.abs(raw[pos]-originalRaw[pos])}return d};
      const left=delta(123),right=delta(178);
      if(left<50||right!==0)throw Error('Left iris tint not independent '+sex+'/'+shape+' '+left+'/'+right);
    }
    g.fillStyle='#f0e2d3';g.fillText(sex.toUpperCase()+' / '+shape,i*w+w/2,r*h+228);rendered.push(sex+'/'+shape+'/'+skin);
  }if(new Set(variants).size!==5)throw Error('Duplicate rendered variants');r++}
  HTMLCanvasElement.prototype.toDataURL=toDataURL;
  return {image:cv.toDataURL('image/jpeg',.92),rendered};
 });
 assert.equal(errors.length,0,errors.join('\n'));assert.equal(data.rendered.length,20);fs.writeFileSync(out,Buffer.from(data.image.split(',')[1],'base64'));console.log('Verified 20 exact v2 portraits and independent left iris colour on all eight new eye pairs: '+out);
 }finally{if(browser)await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
