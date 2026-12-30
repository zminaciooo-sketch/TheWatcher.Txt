"""Reproduce the 14 settlement identity banners from the five approved source sheets."""
from pathlib import Path
from PIL import Image,ImageOps,ImageDraw
import json,hashlib
P=Path(__file__).parent
OUT=P.parents[2]/'www/art/scene'
rows=json.loads((P/'source-layout.json').read_text())
full=Image.new('RGB',(960,7*205),'#272019')
mobile=Image.new('RGB',(980,2*165),'#272019')
d=ImageDraw.Draw(full);m=ImageDraw.Draw(mobile)
audit=[]
for i,row in enumerate(rows):
 im=Image.open(P/row['source']).convert('RGB');crop=im.crop(row['box'])
 img=ImageOps.fit(crop,(1200,450),method=Image.Resampling.LANCZOS)
 target=OUT/(row['key']+'.jpg');img.save(target,quality=85,optimize=True,progressive=True,subsampling=2)
 out=Image.open(target);out.load();assert out.size==(1200,450) and out.mode=='RGB'
 col=i//7;ry=i%7
 full.paste(out.resize((480,180),Image.Resampling.LANCZOS),(col*480,ry*205+23));d.text((col*480+5,ry*205+4),row['key'],fill='#f0e2c6')
 center=ImageOps.fit(out,(400,450),method=Image.Resampling.LANCZOS).resize((130,146),Image.Resampling.LANCZOS)
 x=140*(i%7);y=165*(i//7);mobile.paste(center,(x,y+18));m.text((x+1,y+1),row['key'].split('-',1)[1],fill='#f0e2c6')
 audit.append({**row,'dimensions':[1200,450],'bytes':target.stat().st_size,'sha256':hashlib.sha256(target.read_bytes()).hexdigest()})
assert len({r['sha256'] for r in audit})==14
full.save(P/'banner-review.jpg',quality=90);mobile.save(P/'centre-review.jpg',quality=90)
(P/'qa.json').write_text(json.dumps({'artifacts':audit,'distinct':14,'runtimeBytes':sum(r['bytes'] for r in audit)},indent=2)+'\n')
print('14 distinct banners; bytes',sum(r['bytes'] for r in audit))
