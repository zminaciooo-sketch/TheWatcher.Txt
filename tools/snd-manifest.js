// Lists every sound under www/snd into www/snd/manifest.json so the game knows which sound slots are filled.
// Run after adding or removing a sound:  node tools/snd-manifest.js      (see SOUND.md)
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..','www','snd'),out=[];
(function walk(d){for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name);if(f.isDirectory())walk(p);else if(/\.(ogg|mp3|wav|m4a)$/i.test(f.name))out.push(path.relative(root,p).split(path.sep).join('/'))}})(root);
fs.writeFileSync(path.join(root,'manifest.json'),JSON.stringify(out.sort()));console.log(out.length+' sounds listed');
