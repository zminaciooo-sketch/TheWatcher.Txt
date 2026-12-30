// How long one frame of the gate arena takes with a full crowd, on a processor slowed to stand in for a phone.
//   node tools/arena-speed.js 4      (how many times slower than this machine; 4 to 6 is a mid-range phone)
// Prints the middle, 95th-percentile and worst time in milliseconds for the step and for the drawing, over 900 frames
// with 230 enemies alive. A frame has 16.7 ms at 60 a second.
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const R=path.join(__dirname,'..'),RATE=+process.argv[2]||4;
const s=http.createServer((q,r)=>{const f=path.join(R,'www',decodeURI(q.url.split('?')[0]).replace(/\/$/,'/index.html'));fs.readFile(f,(e,d)=>{r.writeHead(e?404:200,{'content-type':f.endsWith('.js')?'text/javascript':f.endsWith('.html')?'text/html':'application/octet-stream'});r.end(e?'':d)})}).listen(0,async()=>{
const b=await chromium.launch(),p=await b.newPage({viewport:{width:800,height:360}});p.on('pageerror',e=>console.log('ERR',e.message));await p.goto('http://localhost:'+s.address().port+'/');await p.waitForTimeout(500);
await p.evaluate(()=>{A.quick();A.choose(0);A.gate(0)});await p.waitForTimeout(400);const c=await p.context().newCDPSession(p);await c.send('Emulation.setCPUThrottlingRate',{rate:RATE});
const r=await p.evaluate(async()=>{cancelAnimationFrame(SV.raf);SV.bot=true;for(let i=0;i<40;i++)svStep(1/30);SV.E.length=0;for(const R of[120,200,280,360])svRing('grunt',40,R);svRing('fast',40,320);svRing('brute',30,240);for(const e of SV.E)e.hp=e.mhp=1e12;
 SV.up={orbit:4,storm:4,nova:4,multi:3};SV.phase='run';SV.bossAt=SV.len=1e9;SV.P.mhp=SV.P.hp=1e9;const st=[],dr=[];for(let i=0;i<900;i++){if(SV.phase==='pick')svTake(SV.picks[0]);const t=performance.now();svStep(1/60);const a=performance.now();svDraw();dr.push(performance.now()-a);st.push(a-t);if(i%30===29)await new Promise(r=>requestAnimationFrame(r))}
 const f=a=>{a.sort((x,y)=>x-y);return`middle ${a[450].toFixed(1)}  95th ${a[855].toFixed(1)}  worst ${a[899].toFixed(1)}`};return{n:SV.E.length,step:f(st),draw:f(dr)}});
console.log(`${r.n} enemies, processor slowed ${RATE} times\n step  ${r.step}\n draw  ${r.draw}`);await b.close();s.close()})
