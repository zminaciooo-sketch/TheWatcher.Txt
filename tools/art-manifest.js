// Lists every picture under www/art into www/art/manifest.json so the game knows which art slots are filled.
// Run after adding or removing artwork:  node tools/art-manifest.js
const fs=require('fs'),path=require('path'),root=path.join(__dirname,'..','www','art'),out=[];
(function walk(d){for(const f of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,f.name);if(f.isDirectory())walk(p);else if(/\.(png|jpg)$/i.test(f.name))out.push(path.relative(root,p).split(path.sep).join('/'))}})(root);
fs.writeFileSync(path.join(root,'manifest.json'),JSON.stringify(out.sort()));console.log(out.length+' pictures listed');
