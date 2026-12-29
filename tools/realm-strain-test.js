const vm=require('vm'),fs=require('fs'),path=require('path'),assert=require('assert');
const root=path.join(__dirname,'..','www');let seed=1;const math=Object.create(Math);math.random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296};
const ctx=vm.createContext({console,Math:math,SH:{},A:{},UI:{toast(){},auto:null},stopAuto(){},clearInterval(){},setTimeout(){},clearTimeout(){}});
const run=s=>vm.runInContext(s,ctx);
for(const f of ['core','data','portrait','sim','events','player','depth','troops','camp','realm','unrest'])run(fs.readFileSync(path.join(root,f+'.js'),'utf8'));
const setup=`newWorld();var top=liveFacs()[0];var others=liveFacs().slice(1);S.regions.forEach((g,i)=>{g.o=i<9?top.id:others[(i-9)%others.length].id;g.fort=0;g.w=20+i;g.un=0});C(top.leader).loc=0;campInit();`;
const stats=[];for(let i=1;i<=12;i++){seed=i*173;run(setup);const res=run(`var track=[lands(top)];for(let j=0;j<16;j++){strainSeason();track.push(lands(top))}({track,threshold:strainLim(),coal:coalLim(),logs:S.log.filter(e=>/rises against/.test(e.t)).length})`);assert(res.track[1]===9);assert(res.track[16]===5);stats.push(res.track)}
console.log('12 isolated 16-season runs, starting 9/16, ending',stats.map(x=>x[16]),'; sample',stats[0].join('→'));
seed=199;run(setup);console.log('coalition:',run(`war(others[0],others[1]);strainSeason();({top:top.id,coal:S.camp.coal,opponents:others.filter(f=>f.war===top.id).length,otherWars:others.filter(f=>f.war&&f.war!==top.id).length})`));
seed=201;run(setup);assert(run(`S.regions.filter(g=>g.o===top.id).forEach(g=>g.fort=2);for(let i=0;i<32;i++)strainSeason();lands(top)===9&&S.regions.every(g=>!g.un)`));console.log('wall protection: 9/16 after 32 seasons');
seed=202;run(setup);assert(run(`S.me=top.leader;for(let i=0;i<16;i++)strainSeason();lands(top)===5`));console.log('player realm: 9→5');
const full=[];for(let i=1;i<=8;i++){seed=i*281;run(setup);try{const result=run(`var counts=[lands(top)];for(let d=0;d<28*16;d++){campStep(1);S.scene=null;if((d+1)%28===0)counts.push(lands(top))}({counts,day:S.camp.d,logs:S.log.filter(e=>/rises against/.test(e.t)).length})`);full.push(result);console.log('full run',i,JSON.stringify(result));}catch(e){throw e}}
assert.equal(full.length,8);console.log('full runs complete:',full.length)
