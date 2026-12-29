/* Renders portrait galleries with the game's own code, for judging the art: node tools/portrait-gallery.js [output folder]
   portrait-colours.jpg    the same face in every skin tone and hair colour
   portrait-people.jpg     random characters as the "everyone" setting shows them
   portrait-features.jpg   one look, many people: only their own features differ */
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const W=path.join(__dirname,'../www'),out=process.argv[2]||__dirname,T={'.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css'};
const srv=http.createServer((q,r)=>{const f=path.join(W,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!f.startsWith(W+path.sep)){r.writeHead(403);return r.end()}fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(f)]||'application/octet-stream'});r.end(e?'':d)})});
srv.listen(0,'127.0.0.1',async()=>{const b=await chromium.launch();try{const p=await b.newPage();await p.addInitScript(()=>{let sd=7;Math.random=()=>{sd=(sd*16807)%2147483647;return sd/2147483647}});   // same people every run
 p.on('pageerror',e=>{console.log('page error',e.message);process.exitCode=1});p.on('console',m=>{if(m.type()==='warning')console.log(m.text())});
 await p.goto(`http://127.0.0.1:${srv.address().port}/`);await p.waitForFunction(()=>ART.list);
 const shots=await p.evaluate(async()=>{META.set.ill=2;
  const base=(sex,o)=>({name:'x',sex,age:25,alive:true,emo:{},look:{...normLook(null,sex,'sword'),mark:'none',acc:'none',head:'none',beard:'none',ears:'human',eyes:'sharp',brow:'straight',nose:'line',face:'oval',hb:'long',hf:sex==='m'?'swept':'curtain',fit:'tunic',fs:5,...o}});
  const one=async c=>{for(let i=0;i<200;i++){const s=partFace(c);if(s)return s.match(/data:[^"]+/)[0];await new Promise(r=>setTimeout(r,25))}throw Error('no portrait')};
  const sheet=async(cs,cols)=>{const w=180,h=210,cv=document.createElement('canvas');cv.width=cols*w;cv.height=Math.ceil(cs.length/cols)*h;const g=cv.getContext('2d');
   for(let i=0;i<cs.length;i++){const im=new Image();im.src=await one(cs[i]);await im.decode();g.drawImage(im,i%cols*w,(i/cols|0)*h,w,h)}return cv.toDataURL('image/jpeg',.9)};
  const colours=[...SKINC.map((skin,i)=>base(i%2?'f':'m',{skin,hair:HAIRC[(i*5)%18]})),...HAIRC.map((hair,i)=>base(i%2?'f':'m',{hair,skin:SKINC[i%8],eyeL:EYEC[i%10],eyeR:EYEC[i%10]}))];
  const people=Array.from({length:32},(_,i)=>{const sex=i%2?'f':'m',cls=pick(Object.keys(CLS));return{name:'p'+i,sex,age:ri(18,70),alive:true,emo:{},look:randomLook(sex,cls)}});
  const same=['m','f'].flatMap(sex=>Array.from({length:16},(_,i)=>base(sex,{fs:i*7919+1,hb:'none',hf:'short',skin:'#ecc3a3',hair:'#4a3426',eyeL:'#4b9be0',eyeR:'#4b9be0'})));
  const r={'portrait-colours':await sheet(colours,6),'portrait-people':await sheet(people,8),'portrait-features':await sheet(same,8)};
  PART.cache.clear();const t=performance.now();for(const c of people)partFace(c);r.ms=(performance.now()-t)/people.length;return r});
 for(const k in shots)if(k!=='ms')fs.writeFileSync(path.join(out,k+'.jpg'),Buffer.from(shots[k].split(',')[1],'base64'));console.log(`galleries written to ${out}; ${shots.ms.toFixed(1)} ms a portrait on this machine`)}finally{await b.close();srv.close()}});
