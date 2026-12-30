/* Actual game skIcon() integration: wait for artUrl, inspect 40px and 80px game rendering. */
const http=require('http'),fs=require('fs'),path=require('path'),assert=require('assert'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../../www'),out=process.argv[2],ids=process.argv.slice(3);
const T={'.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css','.png':'image/png','.jpg':'image/jpeg'};
const server=http.createServer((q,r)=>{const p=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!p.startsWith(root+path.sep)){r.writeHead(403);return r.end()}fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(p)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;try{
 browser=await chromium.launch();const page=await browser.newPage({viewport:{width:920,height:Math.ceil(ids.length/3)*130+80}});const errors=[];page.on('pageerror',e=>errors.push(e.message));
 await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>ART.list);
 const data=await page.evaluate(async(ids)=>{
  for(const id of ids){if(!(Object.values(ITEMK).includes(id)||RELIC[id])||!ART.list.includes('item/'+id+'.png'))throw Error('Missing registered skill '+id);for(let n=0;n<100;n++){if(artUrl('item/'+id))break;await new Promise(r=>setTimeout(r,25))}
   const im=ART.img['item/'+id];if(!im||im.naturalWidth!==256||im.naturalHeight!==256)throw Error('Icon size/load '+id)}
  const grid=document.createElement('div');grid.id='itemqa';grid.style='position:fixed;inset:0;z-index:999999;background:#171416;color:#f3e7d5;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:24px;align-content:start;font:15px sans-serif';document.body.appendChild(grid);
  const seen=new Set();
  for(const id of ids){const base=Object.keys(ITEMK).find(k=>ITEMK[k]===id);const it=RELIC[id]?mkRelic(id):{k:'eq',b:base,n:base,r:0,slot:Object.keys(ITEMK).indexOf(base)<8?'w':Object.keys(ITEMK).indexOf(base)<14?'a':'t'};const card=document.createElement('div');card.style='display:flex;align-items:center;gap:7px;min-height:110px;border:1px solid #55463c;padding:8px;box-sizing:border-box';card.innerHTML=itemIcon(it,80)+itemIcon({...it,r:it.rid?it.r:3},40)+'<span>'+id+'</span>';grid.appendChild(card);
   const icons=card.querySelectorAll('.tico');if(icons.length!==2||!Array.from(icons).every(i=>i.style.backgroundImage.includes('item/'+id+'.png')&&!i.querySelector('svg')))throw Error('Fallback shown '+id);
   const im=ART.img['item/'+id],c=document.createElement('canvas');c.width=c.height=64;c.getContext('2d').drawImage(im,0,0,64,64);const h=c.toDataURL();if(seen.has(h))throw Error('Duplicated icon '+id);seen.add(h)}
  return seen.size;
 },ids);
 assert.equal(data,ids.length);assert.equal(errors.length,0,errors.join('\n'));await page.locator('#itemqa').screenshot({path:out,type:'jpeg',quality:92});console.log('Verified '+data+' actual item icons (256px loads, 40px and 80px rendered); '+out);
 }finally{if(browser)await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
