'use strict';
// Native renderer and actual landscape screen for D-30/D-31.
const fs=require('fs'),path=require('path'),http=require('http'),assert=require('assert'),{chromium}=require('playwright');
const root=path.join(__dirname,'../../../www'),types={'.js':'text/javascript','.html':'text/html','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const server=http.createServer((q,r)=>{const f=path.resolve(root,'.'+decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(root+path.sep)||!fs.existsSync(f)||!fs.statSync(f).isFile()){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(r)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/usr/bin/chromium',args:['--no-sandbox','--disable-dev-shm-usage']});const page=await browser.newPage({viewport:{width:800,height:360}}),errors=[];page.on('pageerror',e=>errors.push(e.message));
try{await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>ART.list&&A.quick);
await page.evaluate(()=>A.quick());await page.waitForFunction(()=>S&&S.p&&document.querySelector('#mapcv'));
const expected=await page.evaluate(()=>{MV.run=false;MV.wait=false;META.set.tips=0;if($('tip'))$('tip').hidden=true;UI.sheets=[];for(const k of ['result','scene','boon','cpick','battle'])S.p[k]=null;S.camp.enc=null;const nodes=Object.values(TNODE).filter(n=>n.kind!=='sk');for(const n of nodes)artImg('tree/'+n.id);for(const n of Object.values(TNODE).filter(n=>n.kind==='sk'))artImg('skill/'+n.opts[0]);return{boons:nodes.map(n=>[n.id,!!n.way]),skills:Object.values(TNODE).filter(n=>n.kind==='sk').map(n=>n.id)};});
assert.equal(expected.boons.length,80);assert.equal(expected.skills.length,24);
await page.waitForFunction(()=>Object.values(TNODE).every(n=>ART.st[n.kind==='sk'?'skill/'+n.opts[0]:'tree/'+n.id]===2),null,{timeout:30000});await page.waitForTimeout(300);
const svgProof=await page.evaluate(()=>{const parse=s=>new DOMParser().parseFromString(s,'image/svg+xml');const t=treeSt(),before=JSON.stringify(S),out={};for(const way of [0,1]){TV.way=way;const d=parse(treeSvg(null)),nodes=[...d.querySelectorAll('g[data-a="tnode"]')];out[way]=nodes.filter(n=>TNODE[n.getAttribute('data-x')]).map(n=>[n.getAttribute('data-x'),n.querySelector('image')?.getAttribute('href')||null]);}const stable=JSON.stringify(S)===before;const key='tree/fire.t1',im=ART.img[key];delete ART.img[key];ART.st[key]=3;TV.way=0;const f=parse(treeSvg(null)).querySelector('[data-x="fire.t1"]');const fallback=!f.querySelector('image')&&f.querySelector('text').textContent==='+';ART.img[key]=im;ART.st[key]=2;const restored=!!parse(treeSvg(null)).querySelector('[data-x="fire.t1"] image');return{out,stable,fallback,restored};});
assert(svgProof.stable&&svgProof.fallback&&svgProof.restored);
assert.equal(svgProof.out[0].length,64);assert.equal(svgProof.out[1].length,40);
for(const [id,way] of expected.boons){const row=svgProof.out[way?1:0].find(x=>x[0]===id);assert(row?.[1]==='art/tree/'+id+'.png',JSON.stringify(row));}
for(const id of expected.skills){const row=svgProof.out[0].find(x=>x[0]===id);assert(row?.[1]?.startsWith('art/skill/'))}
for(const [way,id] of [[0,'fire.t1'],[1,'command.t1']]){
 await page.evaluate(({way,id})=>{TV.way=way;TV.zoom=0;UI.sheets=[{k:'tree',sel:id}];draw()},{way,id});
 await page.waitForTimeout(300);const ui=await page.evaluate(id=>({svg:!!document.querySelector('#treebox svg'),loaded:document.querySelector('[data-x="'+id+'"] image')?.getAttribute('href'),selection:document.querySelector('.tside')?.textContent,preview:document.querySelector('.tside .tico')?.style.backgroundImage}),id);assert(ui.svg&&ui.loaded&&ui.selection&&ui.preview?.includes("tree/"+id+".png"));
 await page.screenshot({path:path.join(__dirname,way?'ways-native.jpg':'elements-native.jpg'),type:'jpeg',quality:90});
}
const actual=await page.evaluate(()=>{const t=treeSt(),id='command.t1',old=treeSpent(),pt=treePts(),limit=partyCap();treeTake(id);return{can:pt>0,got:treeHas(id),spent:treeSpent()-old,slot:TNODE[id].cost,limitBefore:limit,limitAfter:partyCap()}});
assert(actual.can&&actual.got&&actual.spent===actual.slot);
assert.deepEqual(errors,[]);fs.writeFileSync(path.join(__dirname,'proof.json'),JSON.stringify({expected,svgProof,actual,errors},null,2)+'\n');console.log('PASS 80 new boons, 24 existing skills, both diagrams and fallback, actual first Command unlock; no errors');
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
