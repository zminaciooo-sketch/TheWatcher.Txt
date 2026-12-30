/* Verify every registered SIG ID through game's actual asset loader; optional overlay directory
   with batch-a ... batch-e for testing before integration. No gameplay or UI modification. */
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{chromium}=require('playwright');
const root=path.resolve(process.argv[2]||path.join(__dirname,'../../../www')),out=process.argv[3],overlay=process.argv[4]&&path.resolve(process.argv[4]);
const map=new Map();
if(overlay)for(const d of fs.readdirSync(overlay).filter(n=>/^batch-[a-e]$/.test(n))){
 const dir=path.join(overlay,d,'www/art/skill');
 for(const f of fs.readdirSync(dir).filter(n=>/^sig-.*\.png$/.test(n)))map.set('skill/'+f,path.join(dir,f));
}
const T={'.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg'};
const server=http.createServer((q,r)=>{
 const u=decodeURIComponent(q.url.split('?')[0]).replace(/^\//,'').replace(/\/$/,'/index.html')||'index.html';
 const p=path.join(root,u);if(!p.startsWith(root+path.sep)){r.writeHead(403);return r.end()}
 if(u==='art/manifest.json'&&overlay){const m=JSON.parse(fs.readFileSync(p));r.writeHead(200,{'content-type':'application/json'});return r.end(JSON.stringify([...new Set([...m,...map.keys()])]))}
 const f=u.startsWith('art/')&&map.get(u.slice(4))||p;fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)})
});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;try{
 const executablePath=process.env.CHROMIUM||undefined;
 browser=await chromium.launch({executablePath,args:['--no-sandbox','--disable-dev-shm-usage']});
 const page=await browser.newPage({viewport:{width:960,height:2500}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>ART.list);
 const data=await page.evaluate(async()=>{
  const keys=Object.keys(SIG),seen=new Set();for(const id of keys){const k='skill/sig-'+id;
  if(!ART.list.includes(k+'.png'))throw Error('Missing registered '+k);
  for(let n=0;n<100;n++){if(artUrl(k))break;await new Promise(r=>setTimeout(r,25))}
  const im=ART.img[k];if(!im||im.naturalWidth!==256||im.naturalHeight!==256)throw Error('Icon size/load '+id);
  const c=document.createElement('canvas');c.width=c.height=64;c.getContext('2d').drawImage(im,0,0,64,64);const h=c.toDataURL();if(seen.has(h))throw Error('Duplicate '+id);seen.add(h)}
  const grid=document.createElement('div');grid.id='sigqa';grid.style='position:fixed;inset:0;z-index:999999;background:#171416;color:#f3e7d5;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:24px;align-content:start;font:15px sans-serif';document.body.appendChild(grid);
  for(const id of keys){
    const card=document.createElement('div');card.style='display:flex;align-items:center;gap:7px;min-height:110px;border:1px solid #55463c;padding:8px;box-sizing:border-box';grid.appendChild(card);
    for(const s of [80,40]){const im=document.createElement('img');im.src=artUrl('skill/sig-'+id);im.width=im.height=s;im.style='border:1px solid #9d9073';card.appendChild(im)}
    const lab=document.createElement('span');lab.textContent=id;card.appendChild(lab)
  }
  return seen.size
 });assert.equal(data,54);assert.equal(errors.length,0,errors.join('\n'));
 await page.evaluate(()=>{document.querySelector('[data-a="sheet"][data-x="new"]').click()});await page.waitForTimeout(100);
 await page.evaluate(()=>document.querySelector('[data-a="born"]').click());await page.waitForTimeout(100);
 await page.evaluate(()=>document.querySelector('[data-a="begin"]').click());await page.waitForTimeout(200);
 const live=await page.evaluate(()=>{
  const people=Object.values(S.chars).filter(c=>c!==me()&&c.age>=16&&c.alive);const samples=[people.find(c=>c.cid&&SIG_CAST.includes(c.cid)),people.find(c=>!c.cid)].filter(Boolean);
  return samples.map(c=>{const id=sigOfChar(c),html=SH.char({id:c.id})[1];return {id,name:c.name,rendered:html.includes('skill/sig-'+id+'.png')}})
 });assert(live.length>0&&live.every(x=>x.rendered));console.log(JSON.stringify({actualCharacterPages:live}));
if(out)await page.locator('#sigqa').screenshot({path:out,type:'jpeg',quality:92});
 console.log(JSON.stringify({registered:data,successfulLoads:data,uniqueAt64px:data,all256:true,pageErrors:errors,display:'size-equivalent QA grid; actual character-page icon validation in verify-signature-pages.js'}));
 }finally{if(browser)await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
