"""Reproduce the 40 tree boon assets from lossless approved source sheets."""
from PIL import Image,ImageDraw,ImageFilter,ImageChops
from pathlib import Path
import math,json,hashlib
root=Path(__file__).resolve().parent
out=root.parents[2]/'www/art/tree'
out.mkdir(parents=True,exist_ok=True)
sheets=json.loads((root/'source-layout.json').read_text())
review=Image.new('RGB',(5*112,8*142),(29,27,34)); d=ImageDraw.Draw(review)
qa=[]
mask=Image.new('L',(256,256)); mask.putdata([round(255*max(0,min(1,(126-math.hypot(x-127.5,y-127.5))/18))) for y in range(256) for x in range(256)])
edge=Image.new('L',(206,206));edge.putdata([round(255*min(1,min(x,y,205-x,205-y)/10)) for y in range(206) for x in range(206)])
for i,s in enumerate(sheets):
 im=Image.open(root/s['file']).convert('RGB'); w,h=im.size
 assert hashlib.sha256((root/s['file']).read_bytes()).hexdigest()==s['webp_sha256']
 for r,el in enumerate(s['elements']):
  for c,step in enumerate(s['steps']):
   name=f'{el}.{step}.png'; x0=round(c*w/5);x1=round((c+1)*w/5);y0=round(r*h/2);y1=round((r+1)*h/2)
   cell=im.crop((x0,y0,x1,y1)).resize((206,206),Image.Resampling.LANCZOS)
   canvas=Image.new('RGB',(256,256),(13,11,16));canvas.paste(cell,(25,25),edge)
   canvas=Image.composite(canvas,Image.new('RGB',(256,256),(13,11,16)),mask)
   canvas.save(out/name,optimize=True)
   # review common phone-scale circular clipping alongside magnified icon
   yy=(i*2+r)*142;xx=c*112
   review.paste(canvas.resize((100,100),Image.Resampling.LANCZOS),(xx+6,yy))
   cir=Image.new('L',(32,32));ImageDraw.Draw(cir).ellipse((0,0,31,31),fill=255)
   review.paste(canvas.resize((32,32),Image.Resampling.LANCZOS),(xx+40,yy+104),cir)
   d.text((xx+4,yy+100),step,fill=(220,220,220));d.text((xx+4,yy+115),el,fill=(220,220,220))
   bright=sum(max(p)>100 for p in canvas.getdata())/(256*256)
   assert .035<bright<.65,(name,bright)
   qa.append(dict(file=name,dimensions=list(canvas.size),brightness_fraction=round(bright,4),sha256=hashlib.sha256((out/name).read_bytes()).hexdigest()))
assert len({x['sha256'] for x in qa})==len(qa)==40
review.save(root/'review.jpg',quality=92)
(root/'qa.json').write_text(json.dumps(qa,indent=2)+'\n')
