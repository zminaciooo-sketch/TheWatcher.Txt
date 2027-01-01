'use strict';
/* ---------- the campaign: places, travelling parties, days ---------- */
const CAMP={seed:0,sites:null,by:{},grid:null,rc:{}},GC=3,GW=Math.ceil(MW/GC),GH=Math.ceil(MH/GC);
const VN1=['Ash','Barrow','Black','Bram','Cold','Crow','Dun','Elder','Fen','Grey','Hart','High','Hollow','Iron','Kings','Long','Marsh','Mill','Moss','Oak','Old','Raven','Red','Salt','Stone','Thorn','Wolf','Wyrm','Amber','Birch','Clay','Dusk'],
 VN2=['brook','bury','combe','dale','fell','field','ford','ham','holt','mere','stead','thorpe','ton','wick','worth','well'];
const regAt=(x,y)=>x<0||y<0||x>=MW||y>=MH?-1:mapData().reg[(y|0)*MW+(x|0)],isLand=(x,y)=>regAt(x,y)>=0,
 dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y),terrMul=(x,y)=>{const g=S.regions[regAt(x,y)];return!g?.6:g.kind==='wood'?.82:g.kind==='peak'?.72:g.kind==='ruin'?.9:1};
function campSites(){if(CAMP.sites&&CAMP.seed===S.seed)return CAMP.sites;const r=mulberry(S.seed^0x51ed3),L=[],names=new Set(),D=mapData();
 const inland=(x,y,g,m)=>[[0,0],[m,0],[-m,0],[0,m],[0,-m]].every(([a,b])=>regAt(x+a,y+b)===g),far=(x,y,d)=>L.every(s=>Math.hypot(s.x-x,s.y-y)>=d);
 const spot=(g,R,md)=>{for(let i=0;i<400;i++){const x=R.cx+(r()-.5)*(40+i*.2),y=R.cy+(r()-.5)*(36+i*.2);if(inland(x,y,g,i<250?4:2)&&far(x,y,i<250?md:md*.6))return[x,y]}return null};
 const vname=()=>{for(let i=0;i<40;i++){const n=VN1[Math.floor(r()*VN1.length)]+VN2[Math.floor(r()*VN2.length)];if(!names.has(n)){names.add(n);return n}}return'Nameless'};
 S.regions.forEach((R,i)=>{let x=R.cx,y=R.cy;if(!inland(x,y,i,3)){const s=spot(i,R,0);if(s)[x,y]=s}L.push({id:'m'+i,reg:i,kind:R.kind==='town'||R.kind==='port'?'town':'castle',n:cap(R.n.replace(/^the /,'')),x,y})});
 S.regions.forEach((R,i)=>{const n=R.kind==='town'||R.kind==='port'||R.kind==='keep'?2:1;for(let k=0;k<n;k++){const s=spot(i,R,13);if(s)L.push({id:'v'+i+'abc'[k],reg:i,kind:'village',n:vname(),x:s[0],y:s[1]})}});
 const order=S.regions.map((R,i)=>i).sort((a,b)=>(S.regions[b].kind==='ruin')-(S.regions[a].kind==='ruin')||a-b);
 for(const i of order){const s=spot(i,S.regions[i],12);if(s){L.push({id:'tower',reg:i,kind:'tower',n:'The Tower of Trials',x:s[0],y:s[1]});break}}
 /* cycle 222 (D-40, D-42): one village beside each heartland castle is a market town: no walls, no garrison, the castle's in war; a trade, a tavern and a market in peace */
 S.regions.forEach((R,i)=>{if(R.kind==='keep'){const v=L.find(x=>x.id==='v'+i+'a');if(v)v.mkt=true}});
 CAMP.sites=L;CAMP.seed=S.seed;CAMP.by={};for(const s of L)CAMP.by[s.id]=s;CAMP.grid=null;CAMP.rc={};if(typeof twnNameMarkets==='function')twnNameMarkets(L);return L}
const site=id=>(campSites(),CAMP.by[id]),mainOf=i=>site('m'+i),siteOwner=s=>S.regions[s.reg].o,siteFac=s=>F(siteOwner(s));
function sst(id){const cp=S.camp,s=site(id);if(!cp.st[id]){const g=S.regions[s.reg];cp.st[id]={gar:s.kind==='village'?0:garAim(s),rec:s.kind==='village'?ri(2,5):0,raid:0,siege:null}}return cp.st[id]}
const garAim=s=>{const g=S.regions[s.reg];return s.kind==='village'||s.kind==='tower'?0:Math.round((g.o?(s.kind==='town'?46:32):18)+(g.fort|0)*14+(g.w||50)/5)},
 garStr=s=>sst(s.id).gar*125*(1+(S.regions[s.reg].fort|0)*.3);
/* ---------- finding a way over land ---------- */
function campGrid(){if(CAMP.grid)return CAMP.grid;campSites();const g=new Uint8Array(GW*GH);for(let y=0;y<GH;y++)for(let x=0;x<GW;x++){const r=regAt(x*GC+GC/2,y*GC+GC/2);g[y*GW+x]=r<0?0:S.regions[r].kind==='wood'?13:S.regions[r].kind==='peak'?15:10}return CAMP.grid=g}
function los(x0,y0,x1,y1){const d=Math.hypot(x1-x0,y1-y0),n=Math.ceil(d/1.5);for(let i=1;i<n;i++){const t=i/n;if(!isLand(x0+(x1-x0)*t,y0+(y1-y0)*t))return false}return true}
function nearLand(x,y){if(isLand(x,y))return[x,y];for(let r=2;r<60;r+=2)for(let a=0;a<12;a++){const X=x+Math.cos(a*.524)*r,Y=y+Math.sin(a*.524)*r;if(isLand(X,Y))return[X,Y]}return null}
function route(x0,y0,x1,y1){const e=nearLand(x1,y1);if(!e)return null;[x1,y1]=e;if(los(x0,y0,x1,y1))return[[x1,y1]];
 const G=campGrid(),cx=v=>clamp(Math.floor(v/GC),0,GW-1),cy=v=>clamp(Math.floor(v/GC),0,GH-1),s=cy(y0)*GW+cx(x0),t=cy(y1)*GW+cx(x1),N=GW*GH,gs=new Float32Array(N).fill(1e9),from=new Int32Array(N).fill(-1),done=new Uint8Array(N),H=[],
 h=i=>{const dx=Math.abs(i%GW-t%GW),dy=Math.abs((i/GW|0)-(t/GW|0));return 10*(dx+dy)-6*Math.min(dx,dy)},
 push=(i,f)=>{H.push([f,i]);let k=H.length-1;while(k>0){const p=(k-1)>>1;if(H[p][0]<=H[k][0])break;[H[p],H[k]]=[H[k],H[p]];k=p}},
 pop=()=>{const top=H[0],l=H.pop();if(H.length){H[0]=l;let k=0;for(;;){let a=2*k+1,b=a+1,m=k;if(a<H.length&&H[a][0]<H[m][0])m=a;if(b<H.length&&H[b][0]<H[m][0])m=b;if(m===k)break;[H[m],H[k]]=[H[k],H[m]];k=m}}return top};
 gs[s]=0;push(s,h(s));let found=false,guard=0;
 while(H.length&&guard++<40000){const[,i]=pop();if(done[i])continue;done[i]=1;if(i===t){found=true;break}const ix=i%GW,iy=i/GW|0;
  for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){if(!dx&&!dy)continue;const nx=ix+dx,ny=iy+dy;if(nx<0||ny<0||nx>=GW||ny>=GH)continue;const j=ny*GW+nx,c=G[j];if(!c||done[j])continue;if(dx&&dy&&(!G[iy*GW+nx]||!G[ny*GW+ix]))continue;
   const g=gs[i]+c*(dx&&dy?1.414:1);if(g<gs[j]){gs[j]=g;from[j]=i;push(j,g+h(j))}}}
 if(!found)return[[x1,y1]];const P=[];for(let i=t;i!==s&&i>=0;i=from[i])P.push([(i%GW+.5)*GC,((i/GW|0)+.5)*GC]);P.reverse();P.push([x1,y1]);
 const out=[];let ax=x0,ay=y0,k=0;while(k<P.length){let j=P.length-1;while(j>k&&!los(ax,ay,P[j][0],P[j][1]))j--;out.push(P[j]);[ax,ay]=P[j];k=j+1}return out}
function siteRoute(a,b){const k=a.id+'>'+b.id;return(CAMP.rc[k]||(CAMP.rc[k]=route(a.x,a.y,b.x,b.y)||[[b.x,b.y]])).map(p=>[p[0],p[1]])}
/* ---------- parties ---------- */
function mkParty(o){const cp=S.camp,id='p'+(cp.nid++),p=Object.assign({id,k:'bandit',x:0,y:0,path:null,in:null,sg:null,tr:[],name:'',fac:null,lead:null,gold:0,rest:0,goal:null,chase:null,home:null},o);cp.parties[id]=p;return p}
const parties=()=>Object.values(S.camp.parties),pStr=p=>stStr(p.tr)+(p.lead&&C(p.lead)?.alive?power(C(p.lead))*3:0)+(p.k==='cal'?power(C(p.lead))*8:0),
 pName=p=>p.k==='lord'?C(p.lead)?.name||'A lord':p.name,pN=p=>stN(p.tr)+(p.lead?1:0),
 pSpd=p=>Math.max(22,({lord:37,bandit:40,mon:39,caravan:27,cal:16}[p.k]||34)-stN(p.tr)*.1),
 mySpd=()=>{const p=S.p,n=troopN(),cav=p.tr.reduce((s,x)=>s+(TR[x.id].t==='cav'?x.n:0),0);return Math.max(26,46-n*.13+(n?cav/n*7:3))*(p.mor<25?.85:1)*(p.pris.length?.95:1)*(p.vilFast>S.camp.d?1.12:1)};
function delParty(p){const cp=S.camp;delete cp.parties[p.id];for(const q of parties())if(q.chase===p.id)q.chase=null;if(cp.pp.dest?.k==='party'&&cp.pp.dest.id===p.id){cp.pp.dest=null;cp.pp.path=null}}
const lordSize=(c,f)=>Math.round(12+lands(f)*2.5+Math.min(28,power(c)/30)+(f.leader===c.id?16:0)),lordQ=c=>clamp(.25+power(c)/1600,.25,.8);
function pGo(p,x,y){p.path=route(p.x,p.y,x,y);p.in=null}
function pGoSite(p,s,kind){const here=p.in&&site(p.in);p.path=here?siteRoute(here,s):route(p.x,p.y,s.x,s.y);if(here){p.x=here.x;p.y=here.y}p.in=null;p.goal={k:kind||'visit',s:s.id}}
/* is this party an enemy of the player right now? */
function facHostile(fid){const m=me(),p=S.p;if(!m||!fid)return false;const mf=F(m.fac);if(mf&&mf.id===fid)return false;return(mf&&mf.war===fid)||((p.fh||{})[fid]||0)<=-40}
/* D-52: a fine paid to a banner in wartime buys ten days in which its companies do not run the hero down */const graceOf=fid=>{const g=S.p&&S.p.grace;return!!(fid&&g&&g[fid]>S.camp.d)};
const hostile=p=>p.k==='bandit'||p.k==='mon'||p.k==='cal'||facHostile(p.fac);
function facAt(a,b){return a&&b&&a!==b&&F(a)?.war===b}
/* ---------- starting and repairing the campaign ---------- */
function campInit(){if(S.camp&&S.camp.v===1){campSites();return}regInit();campSites();const m=me(),home=m?mainOf(m.loc):mainOf(0);
 S.camp={v:1,d:0,t:0,nid:1,parties:{},st:{},pp:{x:home.x,y:home.y+2.5,path:null,dest:null,in:null},enc:null,owe:0,wars:{},down:{},tour:null,run:0};
 for(const s of campSites())sst(s.id);ensureLords();for(const p of parties())if(p.k==='lord'&&rnd()<.6){const f=F(p.fac),own=campSites().filter(s=>siteOwner(s)===f.id&&s.kind!=='tower');if(own.length){const s=pick(own);p.in=null;p.x=s.x+ri(-6,6);p.y=s.y+ri(-6,6);if(!isLand(p.x,p.y)){p.x=s.x;p.y=s.y}}}
 for(let i=0;i<9;i++)spawnRover(true);for(let i=0;i<3;i++)spawnCaravan();if(S.p)coInit()}
function campSync(){/* after the world jumps ahead without the map (watcher steps, heirs growing up) */if(!S.camp)return campInit();ensureLords();for(const p of parties())if(p.k==='lord'&&!p.in&&!p.sg){const f=F(p.fac),s=f&&homeSite(f);if(s){p.in=s.id;p.x=s.x;p.y=s.y;p.path=null}}for(const id in S.camp.st)S.camp.st[id].siege=null;for(const p of parties())p.sg=null}
const homeSite=f=>{const l=C(f.leader),own=campSites().filter(s=>s.id[0]==='m'&&siteOwner(s)===f.id);if(!own.length)return null;return own.find(s=>l&&s.reg===l.home)||own[0]};
function ensureLords(){const cp=S.camp,m=me(),want=new Set();
 for(const f of liveFacs()){const L=adults().filter(c=>c.fac===f.id&&c!==m&&!(S.p&&S.p.party.includes(c.id))&&!c.cap).sort((a,z)=>(z.id===f.leader)-(a.id===f.leader)||power(z)-power(a)).slice(0,Math.min(6,2+lands(f)));
  for(const c of L){want.add(c.id);if(parties().some(p=>p.lead===c.id)||(cp.down[c.id]||0)>cp.d)continue;const s=homeSite(f);if(!s)continue;mkParty({k:'lord',lead:c.id,fac:f.id,x:s.x,y:s.y,in:s.id,tr:mkHost(cultOf(f),Math.round(lordSize(c,f)*(.6+rnd()*.4)),lordQ(c)),rest:ri(0,3)})}}
 for(const p of parties())if(p.k==='lord'){const c=C(p.lead);if(!c?.alive||!want.has(c.id)||c.fac!==p.fac)delParty(p)}
 const cal=alive().find(c=>c.cal),cpty=parties().find(p=>p.k==='cal');if(cal&&!cpty){const s=mainOf(cal.loc);mkParty({k:'cal',lead:cal.id,name:cal.name,x:s.x+6,y:s.y+6,tr:mkBand('gate',16,.9)})}else if(cpty&&(!cal||cpty.lead!==cal.id))delParty(cpty)}
function spawnRover(start){const cp=S.camp,pp=cp.pp,T=S.p?S.p.tier:1+Math.min(3,Math.floor(cp.d/200)),mon=rnd()<clamp(.12+S.threat/160,.12,.6);
 for(let i=0;i<30;i++){const g=ri(0,S.regions.length-1),R=S.regions[g],x=R.cx+ri(-22,22),y=R.cy+ri(-20,20);if(regAt(x,y)!==g||(S.me&&Math.hypot(x-pp.x,y-pp.y)<(start?34:70))||campSites().some(s=>Math.hypot(s.x-x,s.y-y)<7))continue;
  const kind=mon?'gate':R.kind==='wood'?'forest':R.kind==='peak'?'peak':R.kind==='port'?'sea':rnd()<.5?'looter':pick(['forest','peak','sea']),q=clamp((T-1)*.22+rnd()*.3+(start?0:cp.d/900),0,1),mine=S.p&&S.p.tr?stN(S.p.tr):0,big=!start&&!mon&&mine>=12&&rnd()<.4,n=Math.min(90,Math.round((kind==='looter'?3:4)+rnd()*5+(T-1)*5+q*6+(big?mine*(.45+rnd()*.6):0)));/* some bands are raised to the size of your own company, so there is always a fight worth the name */
  return mkParty({k:mon?'mon':'bandit',name:{gate:'Gate-spawn',forest:'Forest Bandits',peak:'Mountain Reavers',sea:'Sea Raiders',looter:'Looters'}[kind],bk:kind,x,y,home:[x,y],tr:mkBand(kind,n,q),gold:Math.round(n*(6+q*20)*(mon?.5:1))})}}
function spawnCaravan(){const T=campSites().filter(s=>s.kind==='town'&&siteOwner(s));if(T.length<1)return;const a=pick(T),f=siteFac(a);return mkParty({k:'caravan',name:`Caravan of the ${f.name}`,fac:f.id,x:a.x,y:a.y,in:a.id,rest:ri(0,2),tr:mkHost(cultOf(f),ri(8,14),.45),gold:ri(140,380)})}
/* ---------- what each kind of party does with a day ---------- */
function nearFoe(p,r){let best=null,bd=r;for(const q of parties()){if(q===p||q.in||!pvp(p,q))continue;const d=dist(p,q);if(d<bd){bd=d;best=q}}return best}
function pvp(a,b){if(a.k==='caravan'&&b.k==='caravan')return false;const wild=x=>x.k==='bandit'||x.k==='mon'||x.k==='cal';if(wild(a)&&wild(b))return false;if(wild(a)||wild(b))return true;return facAt(a.fac,b.fac)}
function flee(p,from){const f=F(p.fac),s=f&&campSites().filter(s=>s.id[0]==='m'&&siteOwner(s)===f.id).sort((a,b)=>dist(a,p)-dist(b,p))[0];if(s)return pGoSite(p,s,'visit');const a=Math.atan2(p.y-from.y,p.x-from.x);pGo(p,p.x+Math.cos(a)*40,p.y+Math.sin(a)*40)}
function warTarget(f,e){const cp=S.camp,w=cp.wars[f.id]||(cp.wars[f.id]={});const ok=w.tgt&&siteOwner(site(w.tgt))===e.id&&w.until>cp.d;if(ok)return site(w.tgt);
 const mine=S.regions.map((r,i)=>r.o===f.id?i:-1).filter(i=>i>=0),theirs=S.regions.map((r,i)=>r.o===e.id?i:-1).filter(i=>i>=0),adj=theirs.filter(i=>S.regions[i].adj.some(j=>mine.includes(j))),L=(adj.length?adj:theirs).map(mainOf).sort((a,b)=>garStr(a)-garStr(b));
 if(!L.length)return null;w.tgt=L[0].id;w.until=cp.d+30;return L[0]}
function aiDay(p){const cp=S.camp,pp=cp.pp,M=S.me&&!pp.in&&!cp.enc;
 if(p.k==='lord'){const f=F(p.fac),c=C(p.lead);if(!f||!c?.alive)return delParty(p);const g=regAt(p.x,p.y);if(g>=0)c.loc=g;const want=lordSize(c,f);
  if(p.in){if(stN(p.tr)<want)for(const x of mkHost(cultOf(f),Math.min(3,want-stN(p.tr)),lordQ(c)))stAdd(p.tr,x.id,x.n);for(const x of p.tr)x.w=0}
  if(p.sg)return;if(p.rest>0){p.rest--;return}
  const foe=p.in?null:nearFoe(p,30),ps=pStr(p);
  if(M&&hostile(p)&&!graceOf(p.fac)&&!p.in&&dist(p,pp)<32&&visibleToFoe(p)){const fr=fightRate(p);if(fr<.87){p.chase='me';p.goal=null;return}if(fr>1.3&&dist(p,pp)<20&&!(p.fb&&p.hunt>cp.d)/* D-55: the first band comes on whatever the odds */){p.chase=null;return flee(p,pp)}}
  if(p.chase==='me'&&(!M||(dist(p,pp)>44&&!(p.hunt>cp.d))||!hostile(p)))p.chase=null;
  if(foe&&p.chase!=='me'){const fs=pStr(foe);if(ps>fs*1.15){p.chase=foe.id;return}if(fs>ps*1.3){p.chase=null;return flee(p,foe)}}
  if(p.chase)return;const e=F(f.war);
  if(e&&lands(e)&&stN(p.tr)>=want*.55){const t=warTarget(f,e);if(t&&p.goal?.s!==t.id)return pGoSite(p,t,'siege');if(t)return}
  if(p.goal?.k==='siege')p.goal=null;
  if(!p.path||!p.path.length){if(stN(p.tr)<want*.55){const s=homeSite(f);if(s&&p.in!==s.id)return pGoSite(p,s,'visit');return}const own=campSites().filter(s=>siteOwner(s)===f.id&&s.kind!=='tower'&&s.id!==p.in);if(own.length)pGoSite(p,pick(own),'visit')}}
 else if(p.k==='bandit'||p.k==='mon'){if(!p.tr.length)return delParty(p);const ps=pStr(p);
  if(M&&dist(p,pp)<30&&visibleToFoe(p)){const fr=fightRate(p);if(fr<.92){p.chase='me';return}if(fr>1.4&&dist(p,pp)<18&&p.k==='bandit'){p.chase=null;return flee(p,pp)}}
  if(p.chase==='me'&&(!M||dist(p,pp)>40))p.chase=null;if(p.chase)return;
  if(!p.path||!p.path.length){const[hx,hy]=p.home||[p.x,p.y],x=hx+ri(-30,30),y=hy+ri(-26,26);if(isLand(x,y))pGo(p,x,y)}}
 else if(p.k==='caravan'){if(p.rest>0){p.rest--;return}if(p.in){const T=campSites().filter(s=>s.kind==='town'&&s.id!==p.in&&!facAt(p.fac,siteOwner(s)));if(!T.length)return;const g=S.regions[site(p.in).reg];g.w=clamp(g.w+1,5,100);if(p.robbed){p.robbed=0;p.gold=Math.max(p.gold||0,60)}/* a caravan emptied by night (DT13-04) leaves its next town with a new strongbox */pGoSite(p,pick(T),'visit')}}
 else if(p.k==='cal'){const c=C(p.lead);if(!c?.alive)return delParty(p);const s=mainOf(c.loc);if(dist(p,s)>10&&(!p.path||!p.path.length))pGo(p,s.x+ri(-6,6),s.y+ri(-6,6));if(M&&dist(p,pp)<26)p.chase='me';else p.chase=null}}
const visibleToFoe=p=>!(S.p&&hasCls('shadow')&&rnd()<.35*clsK());
function arrive(p){const g=p.goal;p.path=null;if(!g)return;const s=site(g.s);if(!s){p.goal=null;return}
 if(g.k==='siege'){const f=F(p.fac),own=siteOwner(s);if(f&&own&&f.war===own){p.sg=s.id;const st=sst(s.id);if(!st.siege)st.siege={fac:f.id,d:0};if(st.siege.fac===f.id){if(st.siege.d===0)say(`The ${f.name} lays siege to ${s.n}.`,2,[p.lead],'war')}else p.sg=null}else p.goal=null;return}
 if(p.fac&&siteOwner(s)&&facAt(p.fac,siteOwner(s))){p.goal=null;return}p.in=s.id;p.x=s.x;p.y=s.y;p.rest=ri(1,3);p.goal=null}
/* a clash the player is not part of */
function clash(a,b){const A=pStr(a),B=pStr(b),w=rnd()<A**1.5/(A**1.5+B**1.5)?a:b,l=w===a?b:a;stLose(w.tr,clamp(.12*pStr(l)/Math.max(1,pStr(w)),.03,.3));
 if(l.k==='lord'){const c=C(l.lead),wc=C(w.lead);if(w.k==='lord'&&c&&wc)say(`${wc.name} routs the company of ${c.name} near ${S.regions[Math.max(0,regAt(l.x,l.y))].n}.`,1,[wc.id,c.id],'war');if(c&&rnd()<.06)kill(c,`fell in battle against ${pName(w)}`,wc||null);lordDown(l,8)}
 else{if(w.k==='lord'&&C(w.lead))C(w.lead).fame+=1;if(l.k==='caravan'&&l.fac&&F(l.fac))F(l.fac).gold=Math.max(0,F(l.fac).gold-30);delParty(l)}}
function lordDown(p,days){const cp=S.camp;if(p.lead)cp.down[p.lead]=cp.d+days;if(p.sg){p.sg=null}delParty(p)}
/* ---------- sieges ---------- */
function capture(s,f,by){const g=S.regions[s.reg],old=F(g.o),st=sst(s.id);/* D-41: a banner's last land is bought off, not taken, the first two times */if(old&&old!==f&&lastStand(old)){st.siege=null;for(const p of parties())if(p.sg===s.id){p.sg=null;p.goal=null;p.rest=2}terms(f,old,null);return false}g.o=f.id;g.w=clamp((g.w||50)-10,5,100);g.lord=null;st.siege=null;st.gar=Math.round(garAim(s)*.4);
 for(const p of parties()){if(p.sg===s.id){p.sg=null;p.goal=null;p.rest=2}if(p.in&&site(p.in).reg===s.reg&&old&&p.fac===old.id){p.in=null;p.rest=0;flee(p,s)}}
 say(`The ${f.name} takes ${g.n}${old?` from the ${old.name}`:''}.`,3,[by||f.leader],'war');
 if(old&&old!==f&&lands(old)&&old.war===f.id)terms(f,old,g.n);
 if(old&&!lands(old)){const e=F(old.war);if(e)e.war=null;old.war=null;say(`The ${old.name} is broken. Its banners are burned in ${g.n}.`,3,[f.leader],'war');const mine=oathMine(old);for(const c of alive())if(c.fac===old.id)c.fac=rnd()<.5&&c.id!==S.me?f.id:null;if(mine)oathBroken(old,f,g.n);old.leader=null;ensureLords()}}
/* the hero's sworn banner has lost its last land: say so, and standing does not carry to the next (cycles 167, 170). Called from capture and from sim.js worldTick */
function oathMine(old){return!!(S.p&&S.me&&C(S.me)&&C(S.me).fac===old.id)}
function oathBroken(old,f,at){const s0=S.p.stand||0;S.p.stand=0;S.p.brokeFac={n:old.name,by:f.name,at,stand:s0};if(typeof note==='function')note(`The ${old.name} is broken at ${at}, and your oath with it. You are sworn to no one${s0?' (standing '+s0+' to 0)':''}. The ${f.name} holds the field.`,'bad')}
function siteDay(s){const cp=S.camp,st=sst(s.id),g=S.regions[s.reg];
 if(s.kind==='village'){if(st.raid>0)st.raid--;else if(cp.d%2===0&&st.rec<3+Math.round((g.w||50)/14))st.rec++;return}if(s.kind==='tower')return;
 if(!st.siege){const aim=garAim(s);if(st.gar<aim)st.gar+=Math.max(1,Math.round(aim*.03));return}
 const sg=st.siege,own=siteOwner(s),att=parties().filter(p=>p.sg===s.id),fa=F(sg.fac);
 if(sg.me)return;if(!att.length||!fa||!own||fa.war!==own){st.siege=null;for(const p of att){p.sg=null;p.goal=null}return}
 sg.d++;if(sg.d<2+(g.fort|0))return;
 const m=me(),inside=m&&cp.pp.in===s.id&&(m.fac===own);if(inside){cp.enc={k:'defend',site:s.id};return}
 const A=att.reduce((x,p)=>x+pStr(p),0),D=garStr(s)+parties().filter(p=>p.in===s.id&&p.fac===own).reduce((x,p)=>x+pStr(p)*1.2,0);
 if(rnd()<A**1.6/(A**1.6+D**1.6)){for(const p of att)stLose(p.tr,.25);capture(s,fa,att[0].lead)}
 else{say(`The ${F(own).name} holds ${s.n} against the ${fa.name}.`,2,[F(own).leader],'war');st.siege=null;st.gar=Math.max(6,Math.round(st.gar*.7));for(const p of att){stLose(p.tr,.4);p.sg=null;p.goal=null;const h=homeSite(fa);if(h)pGoSite(p,h,'visit');if(cp.wars[fa.id])cp.wars[fa.id].tgt=null}}}
/* a company with nothing its own size to fight is a parade. Once a week, if you lead twelve or more and no band on the map is at least
   half your size, one of the bands out of your sight gathers others to it and becomes a warband of about your strength */
function warband(){const cp=S.camp,p=S.p;if(!p||!S.me||cp.d%7!==3)return null;const mine=stN(p.tr);if(mine<12)return null;const B=parties().filter(q=>q.k==='bandit');const ms=myFight();if(B.some(q=>pFight(q)>=ms*.5))return null;
 const q=pick(B.filter(q=>Math.hypot(q.x-cp.pp.x,q.y-cp.pp.y)>45));if(!q)return null;const want=ms*(.7+rnd()*.3),qq=clamp((p.tier-1)*.22+rnd()*.3,0,1);let g=0;
 while(pFight(q)<want&&stN(q.tr)<90&&g++<60)for(const x of mkBand(q.bk||'forest',3,qq))stAdd(q.tr,x.id,x.n);q.war=1;q.name=String(q.name).replace(/ warband$/,'')+' warband';q.gold=Math.round(stN(q.tr)*(10+qq*20));
 if(typeof UI!=='undefined')UI.toast(`A warband is gathering: ${stN(q.tr)} strong`);if(typeof note==='function')note(`Word on the road: the ${q.name.toLowerCase()} are gathering, ${stN(q.tr)} strong.`,'bad');return q}
/* ---------- time ---------- */
/* Rules other files add to the passing of a day. They run after campDay0, in the order registered (which is load order).
   Add one with dayRule(function myName(){...}); do not wrap campDaily. A rule that throws is logged and the rest still run */
const DAY_RULES=[];function dayRule(f){DAY_RULES.push(f)}
function campDaily(){campDay0();for(const f of DAY_RULES)try{f()}catch(e){console.warn('day rule '+f.name,e)}}
function campDay0(){const cp=S.camp;cp.d++;ensureLords();
 const R=parties().filter(p=>p.k==='bandit'||p.k==='mon').length;if(R<8+Math.round(S.threat/20)&&rnd()<.5)spawnRover();if(parties().filter(p=>p.k==='caravan').length<3&&rnd()<.3)spawnCaravan();warband();
 for(const p of parties())if(cp.parties[p.id])aiDay(p);
 const L=parties().filter(p=>!p.in);for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j];if(cp.parties[a.id]&&cp.parties[b.id]&&!a.sg&&!b.sg&&dist(a,b)<5&&pvp(a,b)&&a.chase!=='me'&&b.chase!=='me')clash(a,b)}
 for(const s of campSites())siteDay(s);
 if(!cp.tour&&cp.d%9===0&&rnd()<.4){const T=campSites().filter(s=>s.kind==='town'&&siteOwner(s));if(T.length){const s=pick(T);cp.tour={site:s.id,until:cp.d+12};say(`Heralds cry a tournament at ${s.n}. Twelve days, and any blade may enter.`,2,[],'power')}}else if(cp.tour&&cp.tour.until<cp.d)cp.tour=null;
 if(S.me&&S.p){const m=me(),g=regAt(cp.pp.x,cp.pp.y);if(g>=0)m.loc=g;m.hp=Math.min(m.mhp,m.hp+Math.ceil(m.mhp*.02));/* DT11-10: the company's lines are written down after the season has turned (they carried the old season's name on day 1), and wages paid in full are not something that went wrong */var coLines=coDay();if(S.p.jail>0){S.p.jail--;if(!S.p.jail)freed()}}
 if(cp.d%DAYS===0){S.mapWar=1;try{if(S.me)season();else{worldTick();crossMaybe(1)}}finally{S.mapWar=0}stirWar();ensureLords()}if(typeof coLines!=='undefined'&&coLines&&S.p)for(const t of coLines)note(t,/^You pay the company \d+ gold in wages\.$/.test(t)?'':'bad')}
/* the island is rarely at peace for long */
function stirWar(){const fs=liveFacs().filter(f=>lands(f)&&C(f.leader)?.alive),m=me();if(fs.filter(f=>f.war).length>=2||rnd()>.4)return;let best=null,bs=-1;for(const f of fs)for(const e of fs){if(f.id>=e.id||f.war||e.war)continue;if(m&&S.camp.d<60&&(f.leader===m.id||e.leader===m.id))continue;const adj=S.regions.some(r=>r.o===f.id&&r.adj.some(j=>S.regions[j].o===e.id)),s=(f.host[e.id]||20)+(adj?40:0)+rnd()*30;if(s>bs){bs=s;best=[f,e]}}if(best&&bs>55)war(best[0],best[1])}
function crossMaybe(n){if(!S.scene&&rnd()<(n===1?.22:n===4?.6:.9)){const i=ri(0,CROSS.length-1),p=CROSS[i].f();if(p&&p[0]&&p[1]){S.scene={cross:i,a:p[0].id,b:p[1].id};stopAuto()}}}
/* advance the map by dt days. Returns true if something stopped the clock */
function campStep(dt){const cp=S.camp,pp=cp.pp,M=!!S.me;let stop=false;
 const walk=(o,spd)=>{let left=spd*dt*terrMul(o.x,o.y);while(left>0&&o.path&&o.path.length){const[tx,ty]=o.path[0],d=Math.hypot(tx-o.x,ty-o.y);if(d<=left){o.x=tx;o.y=ty;left-=d;o.path.shift()}else{o.x+=(tx-o.x)/d*left;o.y+=(ty-o.y)/d*left;left=0}}return!o.path||!o.path.length};
 if(M&&!pp.in&&pp.path){if(pp.dest?.k==='party'){const q=cp.parties[pp.dest.id];if(!q||q.in){pp.dest=null;pp.path=null}else if(!pp.path.length||Math.hypot(pp.path.at(-1)[0]-q.x,pp.path.at(-1)[1]-q.y)>4)pp.path=los(pp.x,pp.y,q.x,q.y)?[[q.x,q.y]]:route(pp.x,pp.y,q.x,q.y)}
  if(pp.path&&walk(pp,mySpd())){pp.path=null;if(pp.dest?.k==='site'){pp.in=pp.dest.id;cp.arr=1;stop=true}else if(pp.dest?.k==='gate'){cp.arr=2;stop=true}if(pp.dest?.k!=='party')pp.dest=pp.dest?.k==='gate'?pp.dest:null}}
 for(const p of parties()){if(p.in||p.sg)continue;
  if(p.chase){const q=p.chase==='me'?(M&&!pp.in?pp:null):cp.parties[p.chase];if(!q||q.in){p.chase=null;p.path=null}else p.path=los(p.x,p.y,q.x,q.y)?[[q.x,q.y]]:(p.path&&p.path.length?p.path:route(p.x,p.y,q.x,q.y))}
  if(p.path&&p.path.length){if(walk(p,pSpd(p)*(p.chase?1.06:1))&&!p.chase)arrive(p)}}
 cp.t+=dt;while(cp.t>=cp.d+1&&!cp.enc){campDaily();if(S.p&&(S.p.scene||S.p.result||S.p.boon||S.p.cpick||S.p.evolve)||S.over||S.scene)stop=true}
 if(M&&S.me&&!pp.in&&!cp.enc&&!(S.p.jail>0)){for(const p of parties()){if(p.in)continue;const d=dist(p,pp);if(d<3.2&&!(p.cool>cp.t&&pp.dest?.id!==p.id)&&((hostile(p)&&(p.chase==='me'||pp.dest?.id===p.id))||(pp.dest?.k==='party'&&pp.dest.id===p.id))){cp.enc={k:'party',id:p.id,caught:p.chase==='me'&&pp.dest?.id!==p.id};pp.path=null;pp.dest=null;p.path=null;stop=true;break}}}
 if(cp.enc)stop=true;return stop}
/* where the player can go */
function goPoint(x,y){const pp=S.camp.pp;if(S.p.jail>0)return;const e=nearLand(x,y);if(!e)return;const from=pp.in?site(pp.in):pp;if(pp.in){pp.x=from.x;pp.y=from.y+2.5;pp.in=null}pp.path=route(pp.x,pp.y,e[0],e[1]);pp.dest={k:'pt'}}
function goSite(id){const pp=S.camp.pp,s=site(id);if(!s||S.p.jail>0)return;if(pp.in===id){S.camp.arr=1;return}if(pp.in){const h=site(pp.in);pp.x=h.x;pp.y=h.y;pp.in=null}pp.path=route(pp.x,pp.y,s.x,s.y);pp.dest={k:'site',id}}
function goParty(id){const pp=S.camp.pp,q=S.camp.parties[id];if(!q||S.p.jail>0)return;if(pp.in){const h=site(pp.in);pp.x=h.x;pp.y=h.y;pp.in=null}pp.path=[[q.x,q.y]];pp.dest={k:'party',id}}
function goGate(i){const pp=S.camp.pp,g=S.p.gates[i];if(!g||S.p.jail>0)return;if(pp.in){const h=site(pp.in);pp.x=h.x;pp.y=h.y;pp.in=null}pp.path=route(pp.x,pp.y,g.x,g.y);pp.dest={k:'gate',gx:g.x,gy:g.y}}
const sightR=()=>62+(S.p&&hasCls('shadow')?14:0),canSee=p=>!S.me||S.camp.pp.dest?.id===p.id||dist(p,S.camp.pp)<sightR()||p.k==='cal';
/* gates are places on the map now */
function gatePlace(g){if(g.x!==undefined)return;const R=S.regions[g.reg];for(let i=0;i<60;i++){const x=R.cx+ri(-20,20),y=R.cy+ri(-18,18);if(regAt(x,y)===g.reg&&campSites().every(s=>Math.hypot(s.x-x,s.y-y)>6)){g.x=x;g.y=y;return}}g.x=R.cx+3;g.y=R.cy+3}
{const g0=genGates;genGates=function(){g0();if(S.camp)for(const g of S.p.gates)gatePlace(g)}}
