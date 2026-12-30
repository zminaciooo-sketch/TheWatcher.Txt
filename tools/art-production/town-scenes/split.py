"""Reproduce the seven cycle-31 town scene banners from two source atlases."""
from pathlib import Path
import hashlib,json
from PIL import Image,ImageDraw,ImageOps
P=Path(__file__).parent
ROOT=P.parent.parent.parent
OUT=ROOT/'www/art/scene';OUT.mkdir(parents=True,exist_ok=True)
spec=json.loads((P/'source-layout.json').read_text())
full=Image.new('RGB',(800,len(spec['panels'])*215),'#272019')
mobile=Image.new('RGB',(520,len(spec['panels'])*164),'#272019')
draw=ImageDraw.Draw(full);dm=ImageDraw.Draw(mobile)
audit=[]
for index,entry in enumerate(spec['panels']):
    im=Image.open(P/entry['source']).convert('RGB')
    box=entry['box']
    crop=im.crop(tuple(box))
    # Preserve geometry; trim only extra height/width to target ratio.
    jpg=ImageOps.fit(crop,(1200,450),method=Image.Resampling.LANCZOS)
    path=OUT/f"town-{entry['trade']}.jpg"
    jpg.save(path,quality=85,optimize=True,progressive=True,subsampling=2)
    with Image.open(path) as r:
        r.load();assert r.mode=='RGB' and r.size==(1200,450)
        sm=r.resize((480,180),Image.Resampling.LANCZOS)
        full.paste(sm,(0,index*215+25));draw.text((0,index*215+6),entry['trade'].upper(),fill='#e8dbc4')
        mob=ImageOps.fit(r,(400,450),method=Image.Resampling.LANCZOS).resize((130,146),Image.Resampling.LANCZOS)
        mobile.paste(mob,(0,index*164+16));dm.text((147,index*164+20),entry['trade'].upper(),fill='#e8dbc4')
    audit.append({'slot':f"scene/town-{entry['trade']}",'source':entry['source'],'crop':box,'sourceCropSize':list(crop.size),'dimensions':[1200,450],'bytes':path.stat().st_size,'sha256':hashlib.sha256(path.read_bytes()).hexdigest()})
assert len(set(x['sha256'] for x in audit))==7
full=full.crop((0,0,500,full.height));full.save(P/'banner-review.jpg',quality=92)
mobile=mobile.crop((0,0,260,mobile.height));mobile.save(P/'centre-third-review.jpg',quality=92)
(P/'qa.json').write_text(json.dumps({'artifacts':audit,'distinct':7,'runtimeTest':'not performed in staged artwork-only directory','validation':'RGB JPEG decoding, dimensions, crop and center-third visual review'},indent=2)+'\n')
print(json.dumps(audit,indent=2))
