"""Rebuild seven item icons from the two approved source sheets."""
from PIL import Image,ImageDraw
from pathlib import Path
import numpy as np
from scipy.ndimage import label
import json, hashlib
P=Path(__file__).resolve().parent
DEST=P.parents[2]/'www/art/item'; DEST.mkdir(parents=True,exist_ok=True)
layout=[['ironware','cloth','charms','grain'],['herbs','salt','books',None]]
qa=[]
for sheet,names in enumerate(layout,1):
    im=Image.open(P/f'sheet-{sheet}.webp').convert('RGBA')
    w,h=im.size
    for i,name in enumerate(names):
        if not name: continue
        row,col=divmod(i,2); box=(col*w//2,row*h//2,(col+1)*w//2,(row+1)*h//2)
        pic=im.crop(box); a=np.array(pic)
        # Discard alpha flecks in the gutter, preserve intentional isolated details (e.g. salt crystals).
        labels,count=label(a[:,:,3]>8); counts=np.bincount(labels.ravel()); keep=counts>=32; keep[0]=False
        a[:,:,3]=np.where(keep[labels],a[:,:,3],0)
        a[a[:,:,3]==0]=0
        pic=Image.fromarray(a,'RGBA'); b=pic.getbbox(); assert b and b[0]>0 and b[1]>0 and b[2]<pic.width and b[3]<pic.height,(name,b)
        pic=pic.crop(b); pic.thumbnail((228,228),Image.Resampling.LANCZOS)
        out=Image.new('RGBA',(256,256)); out.alpha_composite(pic,((256-pic.width)//2,(256-pic.height)//2))
        dest=DEST/f'good-{name}.png';out.save(dest,optimize=True)
        bbox=out.getbbox(); coverage=float((np.array(out)[:,:,3]>128).mean())
        assert out.size==(256,256) and bbox and min(bbox[0],bbox[1],256-bbox[2],256-bbox[3])>=10
        assert .28<coverage<.8,(name,coverage)
        qa.append(dict(id=name,source=f'sheet-{sheet}.webp',source_crop=box,content_bbox=b,output=dest.name,size=out.size,alpha_bbox=bbox,opaque_fraction=round(coverage,4),sha256=hashlib.sha256(dest.read_bytes()).hexdigest()))
review=Image.new('RGB',(7*144,210),'#201913'); draw=ImageDraw.Draw(review)
for i,q in enumerate(qa):
    pic=Image.open(DEST/q['output']); pic=pic.resize((128,128),Image.Resampling.LANCZOS)
    x=i*144+8;review.paste(pic,(x,8),pic);draw.text((x,141),q['id'],fill='white')
    pic=Image.open(DEST/q['output']).resize((32,32),Image.Resampling.LANCZOS)
    review.paste(pic,(x+48,165),pic)
review.save(P/'review.jpg',quality=95)
(P/'qa.json').write_text(json.dumps(qa,indent=2)+'\n')
print(f'{len(qa)} icons, {sum((DEST/q["output"]).stat().st_size for q in qa)} bytes')
