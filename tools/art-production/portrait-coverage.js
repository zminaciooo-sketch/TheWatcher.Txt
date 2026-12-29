/* Deterministic simulated random-look coverage under the exact v2 renderer policy.
   Optional masks and named cast presets are not counted as mandatory; this is a synthetic sample, not player telemetry. */
const http=require('http'),fs=require('fs'),path=require('path'),{chromium}=require('playwright');
const root=path.resolve(__dirname,'../../www'),out=process.argv[2]||path.join(__dirname,'portrait-coverage.json');
const T={'.js':'text/javascript','.html':'text/html','.json':'application/json','.css':'text/css'};
const server=http.createServer((q,r)=>{const p=path.join(root,decodeURIComponent(q.url.split('?')[0]).replace(/\/$/,'/index.html'));if(!p.startsWith(root+path.sep)){r.writeHead(403);return r.end()}fs.readFile(p,(e,d)=>{r.writeHead(e?404:200,{'content-type':T[path.extname(p)]||'application/octet-stream'});r.end(e?'':d)})});
(async()=>{await new Promise(r=>server.listen(0,'127.0.0.1',r));let browser;try{
 browser=await chromium.launch();const page=await browser.newPage();await page.goto('http://127.0.0.1:'+server.address().port+'/');await page.waitForFunction(()=>ART.list);
 const data=await page.evaluate(()=>{
  let seed=81231;Math.random=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
  META.set.ill=1;const list=ART.list.slice(),n=5000,rows=[];
  for(let i=0;i<n;i++){let sex=i%2?'f':'m',L=randomLook(sex,pick(Object.keys(CLS)));
   rows.push({sex,want:{hb:L.hf==='bald'?'none':L.hb,face:L.face,ears:L.ears,fit:L.fit,mark:L.mark,nose:L.nose,lips:'neutral',eyes:L.eyes,brow:L.brow,beard:L.beard,hf:L.hf,acc:L.acc,head:L.head},seed:partSeed({look:L,name:'p'+i})})}
  const run=()=>{let exactV2=0,v1Fallback=0,missing={};for(const row of rows){let p='v2/'+row.sex+'/';
   if(partChoose(row.want,row.seed,p))exactV2++;else if(partChoose(row.want,row.seed,''))v1Fallback++;
   for(const t of PART_ORDER){if(PART_GEAR.includes(t)||PART_NONE[t]===row.want[t])continue;
    if(!partHas(t,row.want[t],0,p)){const k='part/'+p+t+'/'+row.want[t]+'.png';missing[k]=(missing[k]||0)+1;}}
   }return{exactV2,v1Fallback,missing:Object.entries(missing).sort((a,b)=>b[1]-a[1])}};
  const current=run();
  const added=f=>/^part\/v2\/[mf]\/(hf\/messy|hb\/(wavy|twin|cascade))\.png$/.test(f)||/^part\/v2\/m\/hf\/(curtain|fringe|hime)\.png$/.test(f)||/^part\/v2\/f\/hf\/(buzz|slick|spiky)\.png$/.test(f);
  ART.list=list.filter(f=>!added(f));const before=run();ART.list=list;
  return {sample:n,exact_v2:current.exactV2,v1_fallback:current.v1Fallback,before_remaining_hair_exact_v2:before.exactV2,missing:current.missing};
 });fs.writeFileSync(out,JSON.stringify(data,null,2)+'\n');console.log(JSON.stringify({n:data.sample,exactV2:data.exact_v2,before:data.before_remaining_hair_exact_v2,v1Fallback:data.v1_fallback,topMissing:data.missing.slice(0,12)}));
 }finally{if(browser)await browser.close();server.close()}})().catch(e=>{console.error(e);process.exitCode=1});
