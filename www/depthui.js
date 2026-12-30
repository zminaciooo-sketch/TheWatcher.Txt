'use strict';
SH.court=function(){const f=myFac(),m=me(),p=S.p;if(!f)return['Court','<p>You lead no faction.</p>'];f.army|=0;f.edicts=f.edicts||[];f.off=f.off||{};
 const mem=adults().filter(c=>c.fac===f.id&&c!==m).sort((a,z)=>power(z)-power(a)),e=F(f.war),base=lands(f)*(12+p.tier*6),st=officer(f,'steward'),E=k=>f.edicts.includes(k),
 mult=1+(E('markets')?.5:0)-(E('mercy')?.2:0)+(hasCls('sovereign')?clsK():0)+(st?clamp(st.stats.wit/400,0,.5):0)+wayK('inc'),cost=Math.round(100*GM[p.tier-1]**.5);
 return['Court of the '+f.name,`<p>${lands(f)} land${lands(f)===1?'':'s'}, ${mem.length} sworn members. Income about <strong>${Math.round(base*mult)} gold</strong> a season, less ${Math.round(f.army*.5)} for the army.</p>
 <h3>Army <small>${f.army} soldiers, strength ${num(armyPw(f))}</small></h3><p class="dim">Soldiers fight your wars whether or not you are there. A strong marshal can double their worth.</p>
 <div class="row">${b(`Recruit ten<small>${cost} gold</small>`,'court','recruit','',m.gold<cost?'disabled':'')}${b(e?`Send the army at the ${esc(e.name)}<small>One action. Their strength: ${num(fpow(e)*.3)}</small>`:'Send the army<small>You are at peace</small>','court','send','bad',e&&p.acts>0&&f.army>=10&&!busy()?'':'disabled')}</div>
 <h3>Edicts <small>${f.edicts.length} of 2</small></h3>${Object.entries(EDICTS).map(([k,[n,d]])=>b(`${n}<small>${d}</small>`,'court','edict:'+k,'choice'+(E(k)?' on':''))).join('')}
 <h3>Offices</h3>${mem.length?Object.entries(OFFICES).map(([k,[n,d]])=>`<label for="off-${k}">${n}: ${d}</label><select id="off-${k}" data-off="${k}"><option value="">Nobody</option>${mem.slice(0,20).map(c=>`<option value="${c.id}" ${f.off[k]===c.id?'selected':''}>${esc(c.name)}, ${k==='steward'?'wit '+c.stats.wit:'power '+power(c)}</option>`).join('')}</select>`).join(''):'<p class="dim">Nobody has sworn to you yet. Recruit people from their pages.</p>'}
 <h3>Your people</h3>${mem.slice(0,8).map(c=>person(c)).join('')||'<p class="dim">An empty hall.</p>'}`]};
Object.assign(A,{class(id){pickClass(id);draw()},trib(){UI.sheets=[];if(!busy()){S.p.tribSkip=0;S.p.scene={gen:'trib'}}draw()},court(x){const[a,v]=x.split(':');courtAct(a,v);if(S.p.result)draw();else keepSheet()}});
document.addEventListener('change',e=>{const k=e.target.dataset.off,f=S&&S.me&&myFac();if(k&&f){f.off=f.off||{};f.off[k]=e.target.value||null;keepSheet()}});
