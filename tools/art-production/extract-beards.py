"""Register four original facial-hair shapes to male and female v2 profiles; shared art adapted to jaw width.
These are unisex customization slots, even though random generation primarily uses beards for men."""
from pathlib import Path
import argparse
from PIL import Image
import numpy as np
from scipy import ndimage
parser=argparse.ArgumentParser()
parser.add_argument('sheet',type=Path);parser.add_argument('repo',type=Path)
args=parser.parse_args();sheet=Image.open(args.sheet).convert('RGBA')
# The generated bottom-right sideburns begin near the row seam; use isolated observed
# crop regions in normalized sheet coordinates to preserve all the original hair.
bounds={'stubble':(0,.15,.5,.49),'mustache':(.5,.2,1,.43),'goatee':(0,.62,.5,.95),'full':(.5,.60,1,.95)}
# width, height, crop top. Hair painted at the under-nose/upper-lip anchor, not over eyes.
targets={'stubble':(153,101,247),'mustache':(75,19,281),'goatee':(71,73,280),'full':(178,132,244)}
for name,box in bounds.items():
 c=sheet.crop(tuple(round(v*(sheet.width if i%2==0 else sheet.height)) for i,v in enumerate(box)))
 a=np.array(c,dtype=float);g=a[:,:,:3]@np.array([.299,.587,.114])
 core=(a[:,:,3]>55)&(g<235)
 lab,n=ndimage.label(core);sizes=np.bincount(lab.ravel());sizes[0]=0
 order=np.argsort(sizes)[::-1];selected=order[sizes[order]>=sizes[order[0]]*.025]
 mask=np.isin(lab,selected);mask=ndimage.binary_closing(mask,iterations=1)
 expanded=ndimage.binary_dilation(mask,iterations=3)
 A=a[:,:,3]/255*expanded*np.where(g>240,np.clip((250-g)/10,0,1),1)
 yy,xx=np.where(A>.15);x0,x1,y0,y1=xx.min(),xx.max()+1,yy.min(),yy.max()+1
 vals=np.zeros_like(a);vals[:,:,:3]=g[...,None];vals[:,:,3]=A*255
 vals[vals[:,:,3]<2]=0
 cropped=Image.fromarray(np.uint8(np.clip(vals+.5,0,255))).crop((x0,y0,x1,y1))
 for sex in ('m','f'):
  width,height,top=targets[name];width=round(width*(.92 if sex=='f' else 1));height=round(height*(.96 if sex=='f' else 1))
  im=cropped.resize((width,height),Image.Resampling.LANCZOS)
  arr=np.array(im,dtype=float)
  if name=='stubble':arr[:,:,3]*=.62
  # The face artwork already has a mouth; preserve the lip area for full/goatee.
  if name in ('full','goatee'):
   Y,X=np.indices((height,width));glob_y=top+Y;glob_x=257-width//2+X
   clear=np.clip((1-((glob_x-257)/19)**2-((glob_y-302)/5)**2)*2,0,1)
   arr[:,:,3]*=(1-clear)
  out=Image.new('RGBA',(512,512));out.alpha_composite(Image.fromarray(np.uint8(np.clip(arr+.5,0,255))),(257-width//2,top))
  p=args.repo/f'www/art/part/v2/{sex}/beard/{name}.png'
  if p.exists():raise FileExistsError(p)
  p.parent.mkdir(parents=True,exist_ok=True);out.save(p,optimize=True)
  print(sex,name,out.getbbox())
