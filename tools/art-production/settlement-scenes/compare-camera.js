/* Compare the existing 3D camera check on unchanged director main and on the settlement batch.
   No battle code is changed here. A baseline server uses git show only for changed web files. */
'use strict';
const fs=require('fs'),path=require('path'),http=require('http'),cp=require('child_process'),{chromium}=require('playwright');
const root=path.join(__dirname,'../../../www'),repo=path.dirname(root),base=process.env.BASELINE||'8683a7c54b551d0b351c5d43bdb3cae0f6bebcef';
const types={'.js':'text/javascript','.html':'text/html','.json':'application/json','.png':'image/png','.jpg':'image/jpeg','.woff2':'font/woff2'};
const changed=cp.execFileSync('git',['diff','--name-only',base,'--','www'],{cwd:repo,encoding:'utf8'}).trim().split('\n').filter(Boolean);
const old=new Map();for(const f of changed)try{old.set(f,cp.execFileSync('git',['show',base+':'+f],{cwd:repo,maxBuffer:40*1024*1024,stdio:['ignore','pipe','ignore']}))}catch{old.set(f,null)}
const server=http.createServer((q,r)=>{const u=new URL(q.url,'http://localhost'),isBase=u.pathname.startsWith('/base/'),route=u.pathname.replace(/^\/(base|new)\//,'/'),f=path.resolve(root,'.'+decodeURIComponent(route.replace(/\/$/,'/index.html'))),rel=path.relative(repo,f).replaceAll(path.sep,'/');if(!f.startsWith(root+path.sep)){r.writeHead(404);return r.end()}
 const b=isBase&&old.has(rel)?old.get(rel):fs.existsSync(f)&&fs.statSync(f).isFile()?fs.readFileSync(f):null;if(!b){r.writeHead(404);return r.end()}r.writeHead(200,{'Content-Type':types[path.extname(f)]||'application/octet-stream'});r.end(b)});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));const browser=await chromium.launch({executablePath:process.env.CHROMIUM||'/tmp/chromium',args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
try{const results=[];for(const mode of ['base','new']){const c=await browser.newContext({viewport:{width:800,height:360}}),page=await c.newPage();await page.goto('http://127.0.0.1:'+server.address().port+'/'+mode+'/');await page.waitForTimeout(500);for(const[a,x]of [['sheet','new'],['born'],['begin']]){await page.evaluate(([a,x])=>[...document.querySelectorAll('[data-a="'+a+'"]')].find(e=>x===undefined||e.dataset.x===String(x)).click(),[a,x]);await page.waitForTimeout(150)}
const row=await page.evaluate(async()=>{MV.run=false;UI.sheets=[];for(const k of ['result','scene','boon','cpick','battle'])S.p[k]=null;BT.no3d=false;
 btOpen({title:'Camera check',A:{name:'Ours',troops:[['c2',10],['c1',6],['c2b',8],['c3c',6],['a2b',3]],heroes:[],color:'#3fb8ae'},B:{name:'Theirs',troops:[['c3',8],['c1',8],['c3b',6],['c4c',5]],heroes:[bossUnit('Ogre',200,1)],color:'#d9503e'},terrain:'hill',siege:null,done(){}});
 const shot=()=>{const t=BT.three;if(!t)return{three:false};const v=new t.T.Vector3(),a=BT.U.map(u=>{v.set((u.x-FW/2)/B3K,.5,(u.y-FH/2)/B3K).project(t.cam);return [v.x,v.y]});return{three:true,side:BT.side,all:a.every(v=>Math.abs(v[0])<1&&Math.abs(v[1])<1),maxX:Math.max(...a.map(v=>Math.abs(v[0]))),maxY:Math.max(...a.map(v=>Math.abs(v[1]))),zoom:BT.cam.zoom,viewport:[BT.vw,BT.vh]}};await new Promise(r=>setTimeout(r,1200));const at1200=shot();await new Promise(r=>setTimeout(r,2800));return{at1200,at4000:shot()}});
 results.push({mode,...row});await c.close()}
 const out={base,results};console.log(JSON.stringify(out,null,2));fs.writeFileSync(path.join(__dirname,'camera-compare.json'),JSON.stringify(out,null,2)+'\n');
}finally{await browser.close();server.close()}})().catch(e=>{console.error(e);process.exit(1)});
