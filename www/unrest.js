'use strict';
/* ---------- strain: the bigger a realm grows, the harder it is to hold ----------
   Checked once a season. A realm holding a third of the island starts to lose its poorest, least walled
   province to revolt, and one holding nearly half finds the other realms united against it.
   This applies to the player's realm as much as any other. Walls (fort 2 or more) keep a province quiet. */
const strainLim=()=>Math.max(4,Math.ceil(S.regions.length*.34)),coalLim=()=>Math.max(5,Math.ceil(S.regions.length*.45));
function strainOf(f){return lands(f)-strainLim()+1}
function revolt(g,f){const m=me();g.o=null;g.lord=null;g.un=0;g.w=clamp((g.w||50)-6,5,100);
 for(const s of campSites())if(s.reg===S.regions.indexOf(g)){const st=sst(s.id);st.siege=null;st.gar=Math.max(st.gar|0,garAim(s))}
 say(`${cap(g.n)} rises against the ${f.name} and shuts its gates. The realm had grown too wide to hold.`,3,[f.leader],'war');
 if(m&&f.leader===m.id){note(`${g.n} revolted. Your realm is stretched too thin.`,'bad');UI.toast(`${g.n} has revolted`)}}
function strainSeason(){if(!S||!S.regions||!S.camp)return;const m=me(),hot=new Set();
 for(const f of liveFacs()){const over=strainOf(f);if(over<=0)continue;const lead=C(f.leader),cap=lead?lead.loc:-1,
   L=S.regions.filter((g,i)=>g.o===f.id&&i!==cap&&(g.fort|0)<2);if(!L.length)continue;
  L.sort((a,b)=>((a.w||50)+(a.fort|0)*25-(a.un|0)*40)-((b.w||50)+(b.fort|0)*25-(b.un|0)*40));const g=L[0];hot.add(g);g.un=(g.un|0)+1;
  if(g.un===1){say(`Unrest in ${g.n}. The ${f.name} holds more land than it can watch.`,2,[f.leader],'war');
   if(m&&f.leader===m.id){note(`Unrest in ${g.n}. Raise its walls, or hold less land, or it will revolt.`,'bad');UI.toast(`Unrest in ${g.n}`)}}
  else if(rnd()<.35+over*.15)revolt(g,f)}
 for(const g of S.regions)if(!hot.has(g)&&g.un>0)g.un--;
 /* the island unites against a realm that holds nearly half of it */
 const top=liveFacs().sort((a,b)=>lands(b)-lands(a))[0],cp=S.camp;
 if(top&&lands(top)>=coalLim()){const rest=liveFacs().filter(f=>f!==top&&C(f.leader)?.alive);
  for(const f of rest){const e=F(f.war);if(e&&e!==top){f.war=e.war=null;f.host[e.id]=e.host[f.id]=10}}
  if(!top.war&&rest.length){const foe=rest.sort((a,b)=>lands(b)-lands(a))[0];if(war(foe,top)&&cp.coal!==top.id)say(`The lesser realms set their quarrels aside. None of them will live long beside the ${top.name}.`,3,[foe.leader,top.leader],'war')}
  cp.coal=top.id}else cp.coal=null}
{const d0=campDaily;campDaily=function(){d0();if(S.camp.d%DAYS===0)try{strainSeason()}catch(e){console.warn(e)}}}
