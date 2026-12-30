"""Generate four exactly periodic compact environmental tiles from one original atlas."""
from PIL import Image,ImageOps,ImageDraw
from pathlib import Path
import numpy as np
P=Path(__file__).parent;root=P.parents[2]
src=Image.open(P/'source.png').convert('RGB');qa=Image.new('RGB',(800,580));d=ImageDraw.Draw(qa)
for i,name in enumerate(['beast','wraith','wyrm','demon']):
 y,x=divmod(i,2);b=(round(x*src.width/2)+3,round(y*src.height/2)+3,round((x+1)*src.width/2)-3,round((y+1)*src.height/2)-3);im=src.crop(b).resize((256,256),Image.Resampling.LANCZOS)
 out=Image.new('RGB',(512,512));out.paste(im,(0,0));out.paste(ImageOps.mirror(im),(256,0));out.paste(ImageOps.flip(im),(0,256));out.paste(ImageOps.flip(ImageOps.mirror(im)),(256,256))
 a=np.array(out);assert (a[0]==a[-1]).all() and (a[:,0]==a[:,-1]).all()
 out.save(root/'www/art/combat'/f'gate-floor-{name}.png',optimize=True)
 q=out.resize((400,280));qa.paste(q,(400*x,290*y));d.text((400*x+8,290*y+8),name,fill='#fff5d5',stroke_width=2,stroke_fill='#0e1010')
qa.save(P/'inspection.jpg',quality=92);print('Four 512px mirrored periodic tiles; opposite edges exact.')
