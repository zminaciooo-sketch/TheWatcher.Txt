'use strict';
/* ---------- world state and simulation ---------- */
const MW=360,MH=270;let MAPC=null;
const C=i=>S.chars[i],F=i=>S&&S.facs[i],me=()=>S&&S.me?S.chars[S.me]:null,all=()=>Object.values(S.chars),alive=()=>all().filter(c=>c.alive),adults=()=>alive().filter(c=>c.age>=18&&!c.cal),
year=()=>S.start+Math.floor(S.tick/4),facs=()=>Object.values(S.facs),lands=f=>f?S.regions.filter(r=>r.o===f.id).length:0,liveFacs=()=>facs().filter(f=>lands(f)>0),
place=()=>pick(S.regions).n,kidsOf=c=>all().filter(x=>x.par&&x.par.includes(c.id)),isLeader=c=>facs().some(f=>f.leader===c.id&&lands(f)>0);
/* whose gear: the player's own, or what a companion has been given. Nobody else wears any */
const eqOf=c=>!S||!S.p||!c?null:c.id===S.me?S.p.eq:(S.p.party||[]).includes(c.id)?(c.eq||(c.eq={w:null,a:null,t:null})):null;
const basePower=c=>{const s=c.stats;return s.str+s.agi+s.mag+s.wit*.5+s.luck*.25+(c.sss?10+c.sss.lv*15:RANKB[c.skill?.[1]]||0)};
function power(c){const s=c.stats;let p=s.str+s.agi+s.mag+s.wit*.5+s.luck*.25+(c.sss?10+c.sss.lv*15:RANKB[c.skill?.[1]]||0);
 const e=eqOf(c);if(e){const p0=p;for(const k in e)if(e[k])p+=e[k].pp?p0*e[k].pp:e[k].pw}
 if(S&&S.p&&c.id===S.me){for(const x of S.p.sk)p+=SKR[skOf(x).r]*(1+x.lv*.25)*.5;p+=Math.min(S.p.shades*.4,p*.3)}
 return Math.round(p)}
function noise2(seed){const r=mulberry(seed),g=new Float32Array(256);for(let i=0;i<256;i++)g[i]=r();const h=(x,y)=>g[(x*73+y*151)&255],s=t=>t*t*(3-2*t);
 return(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),xf=s(x-xi),yf=s(y-yi),a=h(xi,yi),b=h(xi+1,yi),c=h(xi,yi+1),d=h(xi+1,yi+1);return a+(b-a)*xf+(c-a)*yf+(a-b-c+d)*xf*yf}}
function mapData(){if(MAPC&&MAPC.seed===S.seed)return MAPC;const n=noise2(S.seed),R=S.regions,reg=new Int8Array(MW*MH),sh=new Uint8Array(MW*MH);
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const dx=(x-MW/2)/(MW/2),dy=(y-MH/2)/(MH/2),e=dx*dx+dy*dy+(n(x/30,y/30)-.5)*.75+(n(x/9+9,y/9)-.5)*.16;sh[y*MW+x]=n(x/14+70,y/14)*255;
  if(e>.8){reg[y*MW+x]=-1;continue}const wx=x+(n(x/12+40,y/12)-.5)*26,wy=y+(n(x/12,y/12+40)-.5)*26;let b=0,bd=1e9;for(let i=0;i<R.length;i++){const d=(R[i].x-wx)**2+(R[i].y-wy)**2;if(d<bd){bd=d;b=i}}reg[y*MW+x]=b}
 return MAPC={seed:S.seed,reg,sh}}
function say(t,i=1,ids=[],k=''){const e={y:year(),s:S.tick%4,t,i,ids:ids.filter(Boolean),k};S.log.push(e);if(S.log.length>600)S.log.splice(0,150);if(i>=3){S.annals.push(e);if(S.annals.length>250)S.annals.shift()}
 for(const id of e.ids){const c=C(id);if(c&&i>1){c.bio.push([e.y,t]);if(c.bio.length>40)c.bio.shift()}}
 if(S.p&&(i>=3||e.ids.includes(S.me)&&i>1))S.p.life.push({y:e.y,s:e.s,t,w:!e.ids.includes(S.me)})}
const rel=(a,b)=>a.rel[b.id]||{v:0,t:''};
function bond(a,b,d,t){if(!a||!b||a===b)return;for(const[x,y]of[[a,b],[b,a]]){const r=x.rel[y.id]||(x.rel[y.id]={v:0,t:''});r.v=clamp(r.v+d,-100,100);if(t!==undefined)r.t=t}}
const kin=(a,b)=>rel(a,b).t==='kin',romOK=(a,b)=>a&&b&&a!==b&&a.age>=18&&b.age>=18&&!kin(a,b)&&!a.cal&&!b.cal,
partner=c=>{for(const i in c.rel)if(['lover','spouse'].includes(c.rel[i].t)&&C(i)?.alive)return C(i)},emo=(c,o)=>{for(const k in o)if(k in c.emo)c.emo[k]=clamp(c.emo[k]+o[k],0,100)};
function mk(o={}){const sex=['f','m','n'].includes(o.sex)?o.sex:/* D-56: nobody new is 'they' */pick(['f','m']),id='c'+(S.nid++),cls=CLS[o.cls]?o.cls:o.child?'farmer':pick(Object.keys(CLS).slice(0,11)),base=o.child?ri(3,10):ri(10,34);
 const st={};for(const k in STATS)st[k]=clamp(Math.round(+o.stats?.[k]||base+ri(-6,14)+(o.stats?0:CLS[cls].s[k]||0)),1,99999);
 const em={};for(const k in EMO)em[k]=clamp(+o.emo?.[k]||ri(5,40),0,100);
 let skill,sid=null;if(Array.isArray(o.skill))skill=[String(o.skill[0]).slice(0,40),RANKB[o.skill[1]]?o.skill[1]:'C'];else{sid=SK[o.sid]?o.sid:pick(skPool(pick(['E','D','D','C','C','C','B','B','A'])));skill=[SK[sid].n,SK[sid].r]}
 const age=clamp(Math.round(+o.age)||(o.child?0:ri(18,52)),0,9999);
 const c={id,name:String(o.name||pick(FNC[sex])+' '+(o.ln||pick(LNC))).slice(0,40),sex,age,born:year()-age,alive:true,cls,stats:st,emo:em,look:normLook(o.look,sex,cls),
 traits:(Array.isArray(o.traits)?o.traits:[pick(TRAITS),pick(TRAITS)]).filter((t,i,a)=>TRAITS.includes(t)&&a.indexOf(t)===i),goal:GOALS[o.goal]?o.goal:pick(Object.keys(GOALS)),
 skill,sid,fac:o.fac||null,loc:0,gold:ri(10,120),fame:0,karma:0,hp:100,mhp:100,rel:{},bio:[],titles:[],safe:false,fav:false,par:o.par||null,fate:null,cal:false};
 const own=S.regions.map((r,i)=>r.o===c.fac?i:-1).filter(i=>i>=0);c.loc=own.length&&c.fac?pick(own):ri(0,S.regions.length-1);S.chars[id]=c;return c}
function mkFac(n,color,kind){const id='f'+(S.nid++);S.facs[id]={id,name:String(n).slice(0,40),color:okHex(color)?color:'#e68aa5',kind:String(kind||'faction').slice(0,30),leader:null,gold:200,host:{},war:null};
 for(const g of facs())if(g.id!==id)g.host[id]=S.facs[id].host[g.id]=ri(8,50);return S.facs[id]}
/* D-36: land pays by its importance. Wild land feeds a hero and about ten low soldiers, a keep about twenty, a town about forty; eight mixed lands keep a hundred. Figures per season, set against measured wages and food (cycle 127). */
const landYield=r=>Math.round(r.kind==='town'||r.kind==='port'?450+r.w*6:r.kind==='keep'?250+r.w*4:70+r.w*1.5),landPrice=r=>Math.round(landYield(r)*.4)*10,landsYield=f=>S.regions.filter(r=>r.o===f.id).reduce((s,r)=>s+landYield(r),0),
 landSay=r=>{const y=landYield(r);return y>=560?'keeps a small army of about forty':y>=330?'keeps about twenty soldiers':'feeds you and pays about ten spears'},
 nextLand=near=>{const w=S.regions.filter(r=>!r.o&&!r.hn&&!r.kp);if(!w.length)return null;const a=near?w.filter(r=>r.adj.some(j=>S.regions[j].o===near)):[];return(a.length?a:w).sort((x,y)=>landPrice(x)-landPrice(y))[0]};
function freeRegion(near){const w=S.regions.map((r,i)=>r.o||r.hn||r.kp?-1:i).filter(i=>i>=0);if(!w.length)return-1;if(near){const a=w.filter(i=>S.regions[i].adj.some(j=>S.regions[j].o===near));if(a.length)return pick(a)}return pick(w)}
function newWorld(){const seed=ri(1,2e9),r=mulberry(seed);S={v:2,seed,diff:META.set.diff,start:812,tick:0,nid:1,me:null,p:null,chars:{},facs:{},regions:[],log:[],annals:[],legends:[],packs:[],threat:15,calN:0,top:[],scene:null,over:null,inherit:null};
 const nm=[...REG];for(let i=nm.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[nm[i],nm[j]]=[nm[j],nm[i]]}let k=0;
 for(let row=0;row<4;row++)for(let col=0;col<5;col++){if((row===0||row===3)&&(col===0||col===4))continue;S.regions.push({n:nm[k][0],kind:nm[k][1],x:(.17+col*.165+(r()-.5)*.07)*MW,y:(.2+row*.2+(r()-.5)*.09)*MH,o:null,adj:[]});k++}
 const reg=mapData().reg,sum=S.regions.map(()=>[0,0,0]);
 for(let y=0;y<MH-1;y++)for(let x=0;x<MW-1;x++){const a=reg[y*MW+x];if(a<0)continue;sum[a][0]+=x;sum[a][1]+=y;sum[a][2]++;for(const b of[reg[y*MW+x+1],reg[(y+1)*MW+x]])if(b>=0&&b!==a&&!S.regions[a].adj.includes(b)){S.regions[a].adj.push(b);S.regions[b].adj.push(a)}}
 S.regions.forEach((g,i)=>{if(sum[i][2]){g.cx=sum[i][0]/sum[i][2];g.cy=sum[i][1]/sum[i][2]}else{g.cx=g.x;g.cy=g.y}});
 const caps=typeof castCaps==='function'?castCaps():shuffle(S.regions.map((g,i)=>i)).slice(0,FAC.length);
 FAC.forEach((f,i)=>{const x=mkFac(...f);S.regions[caps[i]].o=x.id;const e=freeRegion(x.id);if(e>=0)S.regions[e].o=x.id});/* D-57: land nobody holds at the world's start is held by the dead (hn). No banner can buy it; the player wins it in its hall. Land left empty later (a revolt, a calamity) is only empty, and can be bought as before. *//* D-57, second kind: every other one is not haunted but kept (kp): its people hold it under an elder and swear to whoever does them one service (kq: food, gate or debt). No banner can buy that either. */{let j=0;for(const r of S.regions)if(!r.o){if(j%2){r.kp=1;r.kq=['gate','food','debt'][(j>>1)%3]}else r.hn=1;j++}}
 if(typeof castSeed==='function')castSeed();else{for(const x of facs()){const l=mk({fac:x.id,age:ri(32,58),cls:x.kind==='kingdom'?'noble':x.kind==='church'?'priest':x.kind==='mage order'?'mage':undefined});for(const s in STATS)l.stats[s]+=ri(18,45);
  l.sid=pick(skPool(pick(['A','S'])));l.skill=[SK[l.sid].n,SK[l.sid].r];l.fame=60;x.leader=l.id;if(x.kind==='kingdom')l.look.head='crown';for(let i=0;i<4;i++){const m=mk({fac:x.id});bond(m,l,ri(-30,50))}}
 for(let i=0;i<7;i++)mk();const a=all();for(let i=0;i<50;i++){const x=pick(a),y=pick(a);if(x!==y)bond(x,y,ri(-55,60))}}
 for(const p of META.packs)applyPack(p);
 say('The world opens its eyes. Five powers share one island, and none of them is content with its share.',3,[],'god')}
function applyPack(p){if(S.packs.some(x=>x.name===p.name))return;const m={};for(const f of p.factions||[]){const x=m[f.name]=mkFac(f.name,f.color,f.kind);let g=freeRegion();if(g<0){const big=liveFacs().sort((a,b)=>lands(b)-lands(a))[0];g=S.regions.findIndex(r=>r.o===big?.id)}if(g>=0)S.regions[g].o=x.id}
 const find=n=>m[n]||facs().find(f=>f.name===n);
 for(const c of p.characters||[]){const f=find(c.faction),x=mk({...c,fac:f?.id});if(f&&(c.leader||!f.leader))f.leader=x.id;const al=alive();for(let i=0;i<3;i++)bond(x,pick(al),ri(-40,50))}
 S.packs.push({name:String(p.name),events:p.events||[]});say('New lands enter the story: '+p.name+'.',3,[],'god')}
function checkPack(p){if(!p||typeof p!=='object'||!p.name)throw'The pack needs a name.';for(const k of['places','factions','characters','events'])if(p[k]&&!Array.isArray(p[k]))throw k+' must be a list.';
 for(const f of p.factions||[])if(!f?.name)throw'Every faction needs a name.';
 for(const e of p.events||[]){if(!e.id||!e.title||!e.text||!Array.isArray(e.choices)||!e.choices.length)throw'Scene "'+(e.id||'?')+'" needs an id, title, text and choices.';for(const c of e.choices){if(!c.t||!c.ok?.text)throw'A choice in "'+e.id+'" needs t and ok.text.';if(c.check&&(!STATS[c.check.stat]||!c.bad?.text))throw'A check in "'+e.id+'" needs a valid stat and a bad outcome.'}}return p}
function kill(c,why,by,force){if(!c?.alive)return false;
 if(c.safe&&!force){say(`${c.name} should have died. Something unseen refused it.`,2,[c.id],'god');c.hp=30;return false}
 if(c.fate&&!force&&rnd()<.7){say(`${c.name} survives what should have been the end. Fate is not finished with ${sub(c)[1]}.`,2,[c.id],'power');return false}
 c.alive=false;c.died=year();c.cause=why;say(`${c.name} is dead at ${c.cal?'the end of its rampage':c.age}: ${why}.`,c.cal||c.fame>50||c.id===S.me?3:2,by?[c.id,by.id]:[c.id],'death');
 for(const i in c.rel){const o=C(i);if(!o?.alive)continue;const r=o.rel[c.id]||{v:0,t:''};if(r.v>40||['kin','lover','spouse'].includes(r.t)){emo(o,{grief:45,joy:-25});if(by&&by!==o){emo(o,{anger:50});bond(o,by,-70);if(o.id!==S.me&&!o.cal)o.goal='revenge'}}}
 if(S.p)S.p.party=S.p.party.filter(i=>i!==c.id);for(const f of facs())if(f.leader===c.id)succeed(f,c);return true}
function succeed(f,old){if(!lands(f)){f.leader=null;return}const m=adults().filter(x=>x.fac===f.id&&x.id!==old?.id),heir=old&&f.kind==='kingdom'?m.filter(x=>x.par?.includes(old.id)).sort((a,b)=>b.age-a.age)[0]:null,
 n=heir||m.sort((a,b)=>power(b)+b.fame-power(a)-a.fame)[0];
 if(n){f.leader=n.id;n.fame+=15;say(heir?`${n.name} inherits the ${f.name} from ${sub(n)[2]} parent.`:`${n.name} now leads the ${f.name}.`,2,[n.id],'power')}
 else{const x=mk({fac:f.id,age:ri(25,45)});for(const k in STATS)x.stats[k]+=ri(5,25);f.leader=x.id;say(`An unknown named ${x.name} picks up the ${f.name}'s fallen banner.`,2,[x.id],'power')}}
function duel(a,b,why){if(b.id===S.me){if(S.p&&!S.p.queue.some(q=>q.id==='rival'))S.p.queue.push({id:'rival',at:S.tick+1,who:a.id});return}if(a.id===S.me)return;
 const pa=power(a)**2*(a.fate?2:1),pb=power(b)**2*(b.fate?2:1),w=rnd()<pa/(pa+pb)?a:b,l=w===a?b:a;w.fame+=6;w.stats[pick(['str','agi','mag'])]+=2;
 if(rnd()<(l.cal?.9:w.traits.includes('Cruel')||w.goal==='revenge'?.55:.12))kill(l,`killed by ${w.name} ${why}`,w);else{l.stats.str+=1;emo(l,{anger:20,pride:-15});bond(a,b,-15);say(`${w.name} defeats ${l.name} ${why} and lets ${sub(l)[1]} live.`,1,[w.id,l.id],'war')}}
function child(a,b){const s=b.sex==='n'?a:b,c=mk({child:1,ln:s.name.split(' ').slice(-1)[0],fac:a.fac,par:[a.id,b.id]}),L=c.look,pa=pick([a,b]).look,pb=pick([a,b]).look;
 L.hair=pick([a,b]).look.hair;L.eyeL=L.eyeR=pick([a.look.eyeL,b.look.eyeR]);L.skin=mix(a.look.skin,b.look.skin,rnd());L.face=pa.face;L.eyes=pb.eyes;L.ears=pick([a,b]).look.ears;L.fit='tunic';L.beard='none';{const x=bod(a),y=bod(b),z=bod(c);for(const[k]of BSL)z[k]=clamp(Math.round((x[k]+y[k])/2+ri(-12,12)),0,100);if(c.sex==='f'){z.che=clamp(z.che+15,0,100)}else if(c.sex==='m')z.che=clamp(z.che-15,0,100);z.extra=pick([x.extra,y.extra])}
 for(const k in STATS)c.stats[k]=clamp(Math.round((a.stats[k]+b.stats[k])/9)+ri(0,6),2,60);c.loc=a.loc;
 for(const o of[a,b]){for(const i in o.rel)if(o.rel[i].t==='kin'&&C(i))bond(c,C(i),30,'kin');bond(c,o,75,'kin')}say(`${c.name} is born to ${a.name} and ${b.name}.`,2,[c.id,a.id,b.id],'birth');return c}
const FLAV={power:['{n} trains until the practice yard empties.','{n} spends a season under a waterfall and comes back quieter.','{n} breaks three training blades in a month.','{n} challenges the tide at {p} and loses, daily, on purpose.','{n} is seen running the walls of {p} before dawn with a boulder.','{n} sits unmoving through a storm at {p}. Nobody knows why it helped.'],
 wealth:['{n} corners the salt trade in {p} for a season.','{n} opens a shop in {p}.','{n} wins a caravan at cards.','{n} buys a failing inn at {p} and renames it after a rival.','{n} lends money to three captains and sleeps very well.','{n} sells the same map of {p} to four treasure hunters.'],
 knowledge:['{n} is seen reading in the ruins near {p}.','{n} trades a year of life for one page of a book.','{n} argues with a ghost at {p} about grammar, and wins.','{n} maps a gate at {p} from the inside and publishes it.','{n} stops speaking for a season to hear something better.'],
 faith:['{n} leads a vigil in {p}.','{n} washes the feet of pilgrims in {p}.','{n} walks barefoot from {p} to the sea and back.','{n} blesses the wells at {p}. The water does taste better.','{n} fasts until a stranger at {p} forgives a debt.'],
 peace:['{n} settles a feud in {p} over tea.','{n} talks two drunk captains out of a duel.','{n} returns a stolen banner to {p} and asks nothing.','{n} gets two rival smiths at {p} to share a forge.','{n} hosts a dinner at {p} where sworn enemies must pass the salt.','{n} carries letters between two houses too proud to write.']};
function act(c){const A=adults().filter(x=>x!==c),o=pick(A);if(!o)return;const foes=A.filter(x=>rel(c,x).v<-30&&!kin(c,x)),g=c.goal,fl=k=>{if(rnd()<.07)say(pick(FLAV[k]).replace('{n}',c.name).replace('{p}',place()),1,[c.id])};
 if(c.emo.anger>75&&foes.length&&rnd()<.3)c.goal='revenge';if(rnd()<.06)c.loc=pick(S.regions[c.loc].adj.length?S.regions[c.loc].adj:[c.loc]);
 if(g==='power'){const b=rankI(power(c));if(rnd()<.1){if(rnd()<.1&&!c.fate){kill(c,`did not come back from a gate near ${S.regions[c.loc].n}`);return}for(const k of['str','agi','mag'])c.stats[k]+=ri(1,4);c.gold+=ri(20,80);c.fame+=2;if(rnd()<.3)say(`${c.name} clears a gate near ${S.regions[c.loc].n}.`,1,[c.id],'power')}
  else if(rnd()<.8){const k=pick(['str','agi','mag']);c.stats[k]+=ri(1,3)+Math.round(c.stats[k]*.04);fl('power')}else duel(c,o,'in a duel over reputation');
  if(c.alive&&rankI(power(c))>b&&b>=4)say(`${c.name} breaks through to rank ${rank(power(c))}.`,2,[c.id],'power')}
 else if(g==='wealth'){c.gold+=ri(10,50);fl('wealth');if(rnd()<.2&&o.id!==S.me){const n=Math.min(o.gold,40);o.gold-=n;c.gold+=n;bond(c,o,-25);say(`${c.name} cheats ${o.name} out of a season's earnings.`,1,[c.id,o.id])}}
 else if(g==='love'){const p=partner(c);if(p&&p.id!==S.me){bond(c,p,8);const r=rel(c,p);if(r.t==='lover'&&r.v>70&&rnd()<.4){bond(c,p,10,'spouse');say(`${c.name} and ${p.name} are married in ${S.regions[c.loc].n}.`,2,[c.id,p.id],'love')}
   else if(r.t==='spouse'&&c.age<48&&p.age<48&&alive().length<62&&rnd()<.18)child(c,p);else if(rnd()<.05){bond(c,p,-70,'');emo(p,{grief:35,anger:35});c.goal=pick(['power','wealth','throne']);say(`${c.name} leaves ${p.name} without a letter.`,2,[c.id,p.id],'love')}}
  else if(!p){const q=pick(A.filter(x=>romOK(c,x)&&!partner(x)&&x.id!==S.me&&rel(c,x).v>-10));if(q){bond(c,q,ri(8,22));if(rel(c,q).v>50){bond(c,q,10,'lover');emo(c,{joy:30,love:30});emo(q,{joy:30,love:30});say(`${c.name} and ${q.name} stop pretending they are only friends.`,2,[c.id,q.id],'love')}}}}
 else if(g==='revenge'){const t=foes.sort((a,b)=>rel(c,a).v-rel(c,b).v)[0];if(!t){c.goal='power';return}if(power(c)>power(t)*.8&&rnd()<.4){duel(c,t,'to settle an old score');emo(c,{anger:-50})}else c.stats[pick(['str','agi','mag'])]+=ri(1,3)}
 else if(g==='throne'){const f=F(c.fac);if(!f||!lands(f)){const nf=pick(liveFacs());if(nf){c.fac=nf.id;say(`${c.name} joins the ${nf.name}, smiling.`,1,[c.id])}}
  else if(f.leader!==c.id){c.stats.wit+=1;const l=C(f.leader);if(l&&rnd()<.09+(power(c)>power(l)?.1:0)){if(l.id===S.me){const sp=C(f.off?.spy);if(sp?.alive&&sp.fac===f.id&&rnd()<.65){say(`${sp.name}, spymaster to ${l.name}, quietly ends a plot by ${c.name}.`,2,[sp.id,c.id],'power');c.fac=null;bond(c,l,-40)}else if(S.p&&!S.p.queue.some(q=>q.id==='coup'))S.p.queue.push({id:'coup',at:S.tick+1,who:c.id})}
   else if(rnd()<.5){f.leader=c.id;c.fame+=20;bond(c,l,-60);emo(l,{anger:50});say(`${c.name} takes the ${f.name} from ${l.name} in a single night.`,3,[c.id,l.id],'power');if(rnd()<.35)kill(l,`murdered in the coup of ${year()}`,c)}
   else{say(`${c.name}'s plot against ${l.name} is discovered.`,2,[c.id,l.id],'power');if(rnd()<.4)kill(c,'executed for treason',l);else{c.fac=null;bond(c,l,-50)}}}}
  else{const e=pick(liveFacs().filter(x=>x!==f));if(e)f.host[e.id]=e.host[f.id]=clamp((f.host[e.id]||20)+ri(3,10),0,100)}}
 else if(g==='knowledge'){c.stats.mag+=ri(1,3);c.stats.wit+=1;fl('knowledge');if(rnd()<.07){c.stats.mag+=12;S.threat+=3;say(`${c.name} opens something in ${place()} that was closed for good reason.`,2,[c.id],'power')}}
 else if(g==='peace'){bond(c,o,8);fl('peace');const f=F(c.fac);if(f)for(const k in f.host){f.host[k]=clamp(f.host[k]-2,0,100);if(F(k))F(k).host[f.id]=f.host[k]}}
 else{c.fame+=1;S.threat-=.6;fl('faith')}
 if(rnd()<.025&&c.goal!=='revenge')c.goal=pick(Object.keys(GOALS));if(rnd()<.35)bond(c,o,c.traits.includes('Cruel')?ri(-14,4):c.traits.includes('Kind')?ri(-2,12):ri(-8,8))}
/* D-41 (owner, 31 Dec 2026): "If someone loses a war, they can be sued for territory or money, one war shouldn't mean destruction."
   A war ends when one holding changes hands: the loser sues, and a truce holds between the two for TRUCE seasons.
   A banner down to its last land buys peace with gold instead of losing it, twice; only the third such defeat can end it. */
const TRUCE=4;
function truceOn(a,b){return!!(a&&b&&a.truce&&a.truce[b.id]>S.tick)}
function lastStand(l){return!!l&&lands(l)===1&&(l.sued||0)<2}
function terms(w,l,land){if(!w||!l||w===l)return;if(l.war===w.id||w.war===l.id){w.war=null;l.war=null}const u=S.tick+TRUCE;(w.truce=w.truce||{})[l.id]=u;(l.truce=l.truce||{})[w.id]=u;w.host[l.id]=l.host[w.id]=25;
 let g=0;if(land)say(`The ${l.name} yields ${land} to the ${w.name}. A year's truce.`,3,[w.leader,l.leader],'war');
 else{g=Math.min(l.gold,Math.max(60,Math.round(l.gold*.5)));l.gold-=g;w.gold+=g;l.sued=(l.sued||0)+1;say(`The ${l.name} buys a year's peace from the ${w.name}${g?`: ${g} gold`:''}.`,3,[w.leader,l.leader],'war')}
 /* cycle 220: a hero sworn to either banner is told on a card, once, when nothing else is on screen (shown by peaceCard) */
 const h=S.p&&typeof me==='function'&&me();if(h&&h.alive&&(h.fac===l.id||h.fac===w.id))S.p.peace={won:h.fac===w.id,w:w.name,l:l.name,land:land||'',g,u}}
function peaceCard(){const p=S.p,k=p&&p.peace;if(!k||busy()||UI.sheets.length||(S.camp&&S.camp.enc))return false;delete p.peace;/* DT7-01, -02: who gives, who gets, and that the hero's own purse is not touched */const what=k.land?`the ${k.l} yields ${k.land} to the ${k.w}`:k.g?`the ${k.l} pays ${k.g} gold from its treasury to the ${k.w}'s (your own purse is not touched)`:'nothing is paid, for there is nothing left to pay with',u=(k.u||S.tick+TRUCE)-1,till=` (until ${['spring','summer','autumn','winter'][((u%4)+4)%4]} ${S.start+Math.floor(u/4)})`;res(k.won?'Your banner has its terms':'Your banner asks for terms',k.won?`The war with the ${k.l} is over. They would not fight on: ${what}, and a truce is sworn for a year${till}. Nobody under your banner may march on them until it runs out.`:`The war with the ${k.w} is over, and it was not won. ${what[0].toUpperCase()+what.slice(1)}, and a truce is sworn for a year${till}. The banner still stands, and so does your oath to it.`,'A year of truce');return true}
function war(a,b){if(!a||!b||a===b||a.war||b.war)return false;if(truceOn(a,b))return false;a.war=b.id;b.war=a.id;say(`War. The ${a.name} marches on the ${b.name}.`,3,[a.leader,b.leader],'war');return true}
const fpow=f=>adults().filter(c=>c.fac===f.id).reduce((s,c)=>s+power(c),0)+lands(f)*60+f.gold*.2+(f.army||0)*4*(1+(C(f.off?.marshal)?.alive?Math.min(1,power(C(f.off.marshal))/600):0));
function take(w,l){if(lastStand(l))return terms(w,l,null);const R=S.regions,mine=R.map((r,i)=>r.o===l.id?i:-1).filter(i=>i>=0),adj=mine.filter(i=>R[i].adj.some(j=>R[j].o===w.id)),g=pick(adj.length?adj:mine);if(g===undefined)return;R[g].o=w.id;say(`The ${w.name} takes ${R[g].n} from the ${l.name}.`,1,[],'war');if(lands(l)&&l.war===w.id)terms(w,l,R[g].n)}
function worldTick(){S.tick++;const sn=S.tick%4,R=S.regions;
 if(!sn)for(const c of alive()){c.age++;if(c.age===18&&!c.cal&&c.id!==S.me){for(const k in STATS)c.stats[k]+=ri(5,20);c.cls=pick(Object.keys(CLS).slice(0,11));for(const k in CLS[c.cls].s)c.stats[k]+=CLS[c.cls].s[k];c.look.fit=CLS[c.cls].fit;c.goal=pick(Object.keys(GOALS));say(`${c.name} comes of age and leaves home to ${GOALS[c.goal].toLowerCase()}.`,1,[c.id])}
  if(c.id!==S.me&&!c.cal&&c.age>62+c.stats.mag/8+rankI(power(c))*6&&rnd()<.13)kill(c,'old age, in the end',null,true)}
 if(!sn&&alive().length<70)for(const c of adults()){const q=partner(c);if(q&&c.id<q.id&&c.id!==S.me&&q.id!==S.me&&rel(c,q).t==='spouse'&&c.age<46&&q.age<46&&rnd()<.13)child(c,q)}
 const pty=S.p?S.p.party:[];
 for(const c of adults()){for(const k in c.emo)c.emo[k]=Math.round(c.emo[k]+(20-c.emo[k])*.07);if(c.id===S.me||!c.alive)continue;c.hp=clamp(c.hp+15,0,c.mhp);
  if(c.fate){if(power(c)<2200)for(const k of['str','agi','mag'])c.stats[k]+=ri(2,5);if(c.fate==='villain'&&rnd()<.12){const v=pick(adults().filter(x=>x!==c&&x.id!==S.me&&power(x)<power(c)));if(v){S.threat+=2;kill(v,`cut down by ${c.name}, who is becoming something terrible`,c)}}}
  if(c.alive&&!pty.includes(c.id)&&rnd()<.5)act(c)}
 const fs=liveFacs();
 for(const f of fs){f.gold+=lands(f)*8;if(!f.leader||!C(f.leader)?.alive)succeed(f);
  if(!f.war){const e=fs.find(x=>x!==f&&!x.war&&lands(x)&&(f.host[x.id]||0)>78);if(e&&rnd()<.5)war(f,e);else{const x=pick(fs);if(x!==f)f.host[x.id]=x.host[f.id]=clamp((f.host[x.id]||20)+ri(-3,4),0,100)}
   if(f.gold>400&&rnd()<.1){const g=freeRegion(f.id);if(g>=0&&R[g].adj.some(j=>R[j].o===f.id)){f.gold-=300;R[g].o=f.id;say(`The ${f.name} raises its banner over ${R[g].n}.`,1,[],'war')}}}
  else if(f.id<f.war||!F(f.war)){const e=F(f.war);if(!e||!lands(e)){f.war=null;if(e)e.war=null;continue}if(S.mapWar){if(rnd()<.1){f.war=e.war=null;f.host[e.id]=e.host[f.id]=25;say(`The ${f.name} and the ${e.name} sign an exhausted peace.`,2,[],'war')}continue}const a=fpow(f)**1.5,b=fpow(e)**1.5,w=rnd()<a/(a+b)?f:e,l=w===f?e:f;w.gold+=20;l.gold=Math.max(0,l.gold-40);
   const v=pick(adults().filter(c=>c.fac===l.id&&c.id!==S.me));if(v&&rnd()<.3)kill(v,`fell in battle against the ${w.name}`);
   if(rnd()<.4)take(w,l);
   if(!lands(l)){f.war=e.war=null;const at=place(),mine=typeof oathMine==='function'&&oathMine(l);say(`The ${l.name} is broken. Its banners are burned in ${at}.`,3,[w.leader],'war');for(const c of alive())if(c.fac===l.id)c.fac=rnd()<.5&&c.id!==S.me?w.id:null;if(mine)oathBroken(l,w,at);l.leader=null}
   else if(rnd()<.14){f.war=e.war=null;f.host[e.id]=e.host[f.id]=25;say(`The ${f.name} and the ${e.name} sign an exhausted peace.`,2,[],'war')}}}
 for(const f of fs)if(lands(f)>=8&&f.leader!==S.me&&rnd()<(lands(f)-6)*.012){const reb=adults().filter(c=>c.fac===f.id&&c.id!==f.leader&&c.id!==S.me).sort((a,b)=>power(b)-power(a))[0]||mk({age:30}),old=facs().find(x=>!lands(x)&&x!==f),n=old||mkFac('Free '+pick(LN)+' League','#c9a27a','rebel league'),mine=R.filter(r=>r.o===f.id);
  mine.slice(0,Math.floor(mine.length/2)).forEach(r=>r.o=n.id);n.gold=150;n.war=null;f.host[n.id]=n.host[f.id]=70;reb.fac=n.id;n.leader=reb.id;for(const c of adults())if(c.fac===f.id&&c.id!==f.leader&&c.id!==S.me&&rnd()<.45)c.fac=n.id;
  say(`The ${f.name} has grown too large to hold. ${reb.name} raises the ${n.name} ${old?'again':'for the first time'}.`,3,[reb.id],'war')}
 const cal=alive().find(c=>c.cal);
 if(cal){if(rnd()<.5)cal.loc=pick(R[cal.loc].adj.length?R[cal.loc].adj:[cal.loc]);const g=R[cal.loc];
  if(rnd()<.25){const v=pick(adults().filter(c=>c.id!==S.me&&!(S.p&&S.p.party.includes(c.id))));if(v)kill(v,`lost to ${cal.name} at ${g.n}`,cal)}else if(g.o&&rnd()<.4){say(`${cal.name} lays waste to ${g.n}. The ${F(g.o).name} abandons it.`,2,[cal.id],'war');g.o=null}else say(`${cal.name} moves through ${g.n}. Nothing there needs a map anymore.`,1,[cal.id]);
  if(rnd()<.2){const h=adults().filter(c=>c.id!==S.me).sort((a,b)=>(b.fate==='hero')-(a.fate==='hero')||power(b)-power(a)).slice(0,4),p=h.reduce((s,c)=>s+power(c)*(c.fate==='hero'?2:1),0)*.55;
   if(h.length&&rnd()<p/(p+power(cal)*1.6)){h[0].fame+=80;h[0].titles.push('Calamity\'s End');kill(cal,`brought down by ${h[0].name} and ${h.length-1} others`,h[0],true)}else if(h.length)kill(pick(h),`died facing ${cal.name}`,cal)}}
 else{S.threat+=rnd()*2.2;if(S.threat>=100)spawnCal()}
 S.threat=clamp(S.threat,0,100);
 if(adults().length<32){const c=mk({fac:rnd()<.5?pick(fs)?.id:null});if(rnd()<.12){for(const k in STATS)c.stats[k]+=ri(20,45);c.sid=pick(skPool('S'));c.skill=[SK[c.sid].n,'S'];say(`A prodigy named ${c.name} appears in ${R[c.loc].n}.`,2,[c.id],'power')}else say(`${c.name} arrives in ${R[c.loc].n} with one bag and a plan.`,1,[c.id])}
 if(!sn){const top=adults().sort((a,b)=>power(b)-power(a)).slice(0,10).map(c=>c.id),old=S.top||[];if(top[0]&&top[0]!==old[0]&&old.length){const c=C(top[0]);say(`${c.name} is now called the strongest under heaven.`,3,[c.id],'power');if(!c.titles.includes('Strongest Under Heaven'))c.titles.push('Strongest Under Heaven')}
  else{const n=top.find(i=>!old.includes(i));if(n&&old.length)say(`${C(n).name} enters the Heavenly Ten at seat ${top.indexOf(n)+1}.`,2,[n],'power')}S.top=top}
 const keep=new Set([...(S.p?S.p.queue.map(q=>q.who):[])]);for(const c of all())if(!c.alive&&!c.fav&&c.died<year()-60&&c.fame<60&&!keep.has(c.id)&&!kidsOf(c).some(k=>k.alive)){delete S.chars[c.id];for(const o of all())delete o.rel[c.id]}}
function spawnCal(){if(alive().some(c=>c.cal))return null;S.threat=10;S.calN++;const top=Math.max(...adults().map(power),200),c=mk({name:pick(CALN)+(S.calN>CALN.length?' Reborn':''),sex:'n',age:999,skill:['World Ending','S']}),k=top*1.15/3.75;
 for(const s in STATS)c.stats[s]=Math.round(k);c.cal=true;c.fac=null;c.traits=['Cruel'];say(`The sky splits over ${S.regions[c.loc].n}. ${c.name} has come.`,3,[c.id],'war');return c}
/* a save from the first version of the game */
function fromV1(o){newWorld();S.chars={};S.facs={};S.log=[];S.annals=[];S.nid=Math.max(o.nid||1,S.nid)+1;S.start=o.start;S.tick=o.tick;S.threat=o.threat||10;S.calN=o.calN||0;const order=[];
 for(const f of Object.values(o.facs)){S.facs[f.id]={id:f.id,name:f.name,color:f.color,kind:f.kind,leader:f.leader,gold:f.gold||0,host:f.host||{},war:f.war||null};for(let i=0;i<(f.lands||0);i++)order.push(f.id)}
 S.regions.forEach((r,i)=>r.o=order[i%Math.max(order.length,1)]||null);
 for(const c of Object.values(o.chars)){const x=S.chars[c.id]={...c,look:normLook(c.look,c.sex),cls:'sword',loc:ri(0,S.regions.length-1),titles:[],born:year()-c.age,cal:!!c.calamity,par:null,mhp:100,fate:null,sid:null};delete x.calamity}
 S.log=(o.log||[]).map(l=>({...l,k:''}));S.legends=o.legends||[];
 if(o.me&&S.chars[o.me]){const c=S.chars[o.me];become(c,c.sss?.kind||'debt');S.p.tier=o.tier||1;S.p.gods=o.gods||0;S.p.slain=o.slain||0}}
