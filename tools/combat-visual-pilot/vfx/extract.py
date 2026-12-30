"""Nonshipping VFX cutouts, original generated alpha retained above low-opacity matte threshold."""
from PIL import Image,ImageDraw
from scipy import ndimage
import numpy as np
from pathlib import Path
P=Path(__file__).parent
im=Image.open(P/'source.png').convert('RGBA')
keys='slash thrust sparks dust fire ice lightning poison divine chaos wind ward'.split()
atlas=Image.new('RGBA',(1024,768));sizes=[]
for i,key in enumerate(keys):
 j,c=divmod(i,4)
 box=(round(c*im.width/4),round(j*im.height/3),round((c+1)*im.width/4),round((j+1)*im.height/3))
 a=np.array(im.crop(box),dtype=float)
 # Low-alpha matte occupies much of this generated source. Preserve actual high-alpha effects and smoothly
 # suppress residual background. A cell-local feather prevents bleed into adjacent sprites.
 alpha=a[:,:,3]
 high=np.clip((alpha-78)/175,0,1)
 # Dust and wind especially diffuse; constrain low-alpha haze to within 14px of high coverage.
 region=ndimage.binary_dilation(alpha>142,iterations=14);high*=region
 H,W=high.shape;yy,xx=np.mgrid[:H,:W];distance=np.minimum.reduce([xx,yy,W-1-xx,H-1-yy])
 high*=np.clip((distance-2)/18,0,1)
 if key=='poison':
  lab,n=ndimage.label(high>.20);counts=np.bincount(lab.ravel());counts[0]=0;high*=ndimage.binary_dilation(lab==counts.argmax(),iterations=9)
 a[:,:,3]=high*255
 a[a[:,:,3]<2]=0
 out=Image.fromarray(np.uint8(np.clip(a+.5,0,255)))
 bb=out.getbbox();assert bb,key
 out=out.crop(bb);out.thumbnail((232,232),Image.Resampling.LANCZOS)
 frame=Image.new('RGBA',(256,256));frame.alpha_composite(out,((256-out.width)//2,(256-out.height)//2));atlas.alpha_composite(frame,(c*256,j*256))
 assert all(x>0 for x in frame.getbbox()[:2]) and frame.getbbox()[2]<256 and frame.getbbox()[3]<256
 sizes.append((key,int((np.array(frame)[:,:,3]>20).sum())))
atlas.save(P/'vfx-atlas.png',optimize=True)
# Review at sizes on dark arena / shipped grass backdrop, not a fake battle screenshot.
ground=Image.open(P.parents[2]/'www/art/battle/plain.jpg').convert('RGB').resize((960,480))
qa=Image.new('RGB',(960,540),'#231f1a');qa.paste(ground.crop((0,0,960,270)),(0,270));d=ImageDraw.Draw(qa)
for i,key in enumerate(keys):
 j,c=divmod(i,6);sx=i%4*256;sy=i//4*256;fr=atlas.crop((sx,sy,sx+256,sy+256))
 for y0 in (0,270):
  x=160*c;y=y0+130*j;f=fr.resize((96,96),Image.Resampling.LANCZOS);qa.paste(f,(x+8,y+12),f);f2=fr.resize((40,40),Image.Resampling.LANCZOS);qa.paste(f2,(x+112,y+39),f2);d.text((x+10,y+111),key,fill='#fff5df',stroke_width=1,stroke_fill='#1a1614')
qa.save(P/'inspection.jpg',quality=93)
print(sizes)
