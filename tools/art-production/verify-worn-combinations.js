/* Integration QA: real equipped triples in a new game, not a mock rendering. */
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../../www'),out=process.argv[2]||path.join(__dirname,'batch7-all-gear-combinations.jpg');
const T={'.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg'};
const server=http.createServer((q,r)=>{const p=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!p.startsWith(root+path.sep)){r.writeHead(403);return r.end()}fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(p)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;try{
 browser=await chromium.launch();const page=await browser.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));page.on('dialog',d=>d.accept());await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>ART.list);
 await page.locator('[data-a=sheet][data-x=new]').first().click();await page.locator('[data-a=born]').first().click();await page.locator('[data-a=begin]').first().click();await page.waitForFunction(()=>S&&S.p&&S.me);
 const data=await page.evaluate(async()=>{
  META.set.ill=1;
  const sets=[['saber','leathers','ring'],['spear','chainmail','amulet'],['longsword','scale','talisman'],['staff','battlerobe','bracer'],['glaive','plate','earring'],['fan','wrap','seal'],['windreaver','ashenmantle','kingsseal'],['oathkeeper','wardenplate','wardeneye'],['heartstring','hollowshroud','lanternheart'],['gatefang','deeproad','calamityheart'],['prayerspear','firstsilence','emptythrone']];
  const make=(id,slot)=>RELIC[id]?mkRelic(id):{k:'eq',b:Object.keys(ITEMK).find(k=>ITEMK[k]===id),n:id,r:0,slot,pw:0,pp:0,v:0};
  const cv=document.createElement('canvas'),w=172,h=235;cv.width=sets.length*w;cv.height=4*h;const g=cv.getContext('2d');g.fillStyle='#151218';g.fillRect(0,0,cv.width,cv.height);g.font='13px sans-serif';g.textAlign='center';
  let row=0,count=0,seen=new Set();const original=S.p.eq;
  try{for(const sex of ['m','f'])for(const [skin,hair,hf,hb] of [['#ecc3a3','#262329','short','none'],['#885331','#dad5cd','short','long']]){
    let col=0;for(const [wpn,fit,trk] of sets){
    S.p.eq={w:make(wpn,'w'),a:make(fit,'a'),t:make(trk,'t')};
    const c={...clone(me()),name:'QA',sex,age:25,alive:true,cal:false,emo:{},look:{...normLook(null,sex,'sword'),mark:'none',acc:'none',head:'none',beard:'none',ears:'human',eyes:'sharp',brow:'straight',nose:'line',face:'oval',hb,hf,fit:'tunic',hair,skin,eyeL:'#50758c',eyeR:'#76513a',fitc:'#8a3345',fs:5}};
    PART.cache.clear();let s;for(let k=0;k<200&&!s;k++){s=partFace(c);if(!s)await new Promise(r=>setTimeout(r,25))}
    if(!s)throw Error('Missing exact portrait '+sex+' '+fit);
    const key=[...PART.cache.keys()].at(-1);for(const [t,n] of [['wpn',wpn],['fit',fit],['trk',trk]])if(!key.startsWith('v2/'+sex+'/')||!key.includes(t+':'+n+'|'))throw Error('Wrong equipped layer '+key);
    const url=s.match(/data:[^"]+/)[0];if(seen.has(url))throw Error('Duplicate full gear render');seen.add(url);
    const im=new Image();im.src=url;await im.decode();g.drawImage(im,col*w,row*h,w,200);g.fillStyle='#f0e2d3';g.fillText(sex.toUpperCase()+' / '+fit,col*w+w/2,row*h+215);g.fillText(wpn+' + '+trk,col*w+w/2,row*h+229);col++;count++;
   }row++;
  }}finally{S.p.eq=original}
  return {image:cv.toDataURL('image/jpeg',.92),count};
 });
 assert.equal(errors.length,0,errors.join('\n'));assert.equal(data.count,44);fs.writeFileSync(out,Buffer.from(data.image.split(',')[1],'base64'));console.log('Verified '+data.count+' actual exact simultaneous three-piece gear renders; '+out);
 }finally{if(browser)await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
