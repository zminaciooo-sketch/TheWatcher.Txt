// Fast structure check, no browser (about a second). Run before the smoke test:  node tools/code-check.js
// It catches the mistakes several workers on one code base make most easily:
//  1. a script on disk that index.html does not load, or that sw.js does not cache for offline play;
//  2. the same top-level name defined in two files (the later one silently replaces the earlier);
//  3. a file with a syntax error;
//  4. a sound or art manifest that is not valid.
const fs=require('fs'),path=require('path'),cp=require('child_process'),W=path.join(__dirname,'..','www'),bad=[];
const html=fs.readFileSync(W+'/index.html','utf8'),sw=fs.readFileSync(W+'/sw.js','utf8');
const order=[...html.matchAll(/<script src="([^"]+)"/g)].map(m=>m[1]),disk=fs.readdirSync(W).filter(f=>f.endsWith('.js')&&f!=='sw.js');
for(const f of disk)if(!order.includes(f))bad.push(f+' is on disk but index.html does not load it');
for(const f of order){if(!disk.includes(f))bad.push('index.html loads '+f+', which does not exist');if(!sw.includes('"'+f+'"'))bad.push(f+' is not in the offline list in sw.js')}
const SELF=new Set(['combat2d.js','three.min.js']) /* files wrapped in one function: their names are private */,defs={};
for(const f of order){if(SELF.has(f)||!disk.includes(f))continue;try{cp.execFileSync(process.execPath,['--check',path.join(W,f)],{stdio:'pipe'})}catch(e){bad.push(f+' has a syntax error: '+String(e.stderr).split('\n').slice(0,3).join(' '))}
 for(const l of fs.readFileSync(path.join(W,f),'utf8').split('\n')){let m=l.match(/^(?:async )?function\*? ?([A-Za-z_$][\w$]*)/);if(m)(defs[m[1]]=defs[m[1]]||[]).push(f);
  else if(/^(?:const|let|var) /.test(l)){/* every name in a top-level const list: name= at bracket depth 0 */let d=0,q=null,tok='',prev=',';const s=l.replace(/^(?:const|let|var) /,'');
   for(let i=0;i<s.length;i++){const c=s[i];if(q){if(c==='\\')i++;else if(c===q)q=null;continue}if(c==='"'||c==="'"||c==='`'){q=c;continue}if('([{'.includes(c))d++;else if(')]}'.includes(c))d--;
    if(d===0){if(/[\w$]/.test(c)){if(prev===','||tok)tok+=c}else{if(c==='='&&tok&&s[i+1]!=='='&&s[i+1]!=='>'&&prev===',')(defs[tok]=defs[tok]||[]).push(f);if(c===',')prev=',';else if(c!==' ')prev=c;if(c!==' '||tok)tok=''}}}}}}
for(const[n,a]of Object.entries(defs)){const u=[...new Set(a)];if(u.length>1)bad.push(n+' is defined at the top of '+u.join(' and ')+': the later file replaces the earlier');else if(a.length>1)bad.push(n+' is defined '+a.length+' times in '+u[0])}
for(const m of['art/manifest.json','snd/manifest.json'])try{if(!Array.isArray(JSON.parse(fs.readFileSync(path.join(W,m),'utf8'))))bad.push(m+' is not a list')}catch{bad.push(m+' is missing or unreadable')}
if(bad.length){console.log(bad.map(b=>'FAILED: '+b).join('\n'));process.exit(1)}console.log('Structure in order: '+order.length+' scripts, '+Object.keys(defs).length+' top-level names, none defined twice.');
