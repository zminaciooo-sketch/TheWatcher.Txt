"""Extract a four-column three-row isolated brow/nostril atlas. Fit to v2 anchors.
Source shapes are retained; only grayscale eyebrow layers recolour; nose opacity follows reference."""
from pathlib import Path
import argparse
from PIL import Image
import numpy as np
from scipy import ndimage
parser=argparse.ArgumentParser()
parser.add_argument('sheet',type=Path);parser.add_argument('repo',type=Path)
args=parser.parse_args();sheet=Image.open(args.sheet).convert('RGBA')
def crop_grid(col,row):
 return sheet.crop((round(sheet.width*col/4),round(sheet.height*row/3),round(sheet.width*(col+1)/4),round(sheet.height*(row+1)/3)))
def extract(im,mode):
 a=np.array(im,dtype=float);g=a[:,:,:3]@np.array([.299,.587,.114])
 # Real alpha plus shadow/gray paint. Remove light matte fringe and tiny isolated flecks.
 fg=(a[:,:,3]>110)&(g<225)
 lab,n=ndimage.label(fg);sizes=np.bincount(lab.ravel());sizes[0]=0
 if sizes.max()<50:raise ValueError('missing feature')
 comp=lab==sizes.argmax();comp=ndimage.binary_fill_holes(ndimage.binary_closing(comp,iterations=1))
 m=np.where(comp,1,np.clip((240-g)/40,0,1))*ndimage.binary_dilation(comp,iterations=2)
 m*=a[:,:,3]/255
 yy,xx=np.where(m>.25);x0,x1,y0,y1=xx.min(),xx.max()+1,yy.min(),yy.max()+1
 if mode=='brow':rgb=np.repeat(g[...,None],3,axis=2)
 else:rgb=a[:,:,:3]
 r=np.dstack((rgb,m*255));r[r[:,:,3]<1]=0
 return Image.fromarray(np.uint8(np.clip(r+.5,0,255))).crop((x0,y0,x1,y1))
for row,sex in enumerate('mf'):
 for col,shape in enumerate(['arched','thick','thin','slashed']):
  p=args.repo/f'www/art/part/v2/{sex}/brow/{shape}.png'
  if p.exists():raise FileExistsError(p)
  c=crop_grid(col,row);w,h=c.size
  out=Image.new('RGBA',(512,512));width=46 if sex=='f' else 48
  heights={'arched':13,'thick':13 if sex=='f' else 16,'thin':7,'slashed':12}
  for side,x in [(0,217),(1,297)]:
   b=extract(c.crop((side*w//2,0,(side+1)*w//2,h)),'brow')
   b=b.resize((width,heights[shape]),Image.Resampling.LANCZOS)
   out.alpha_composite(b,(x-width//2,208-b.height//2))
  if shape=='slashed':
   # Reinforce the atlas's actual shaved slit through the left image-side brow.
   # The opening must remain legible after the engine downsamples to phone size.
   a=np.array(out);Y,X=np.indices((512,512));cut=(np.abs(X-(207+.35*(Y-202)))<1.6)&(Y>=198)&(Y<=218)
   a[cut]=0;out=Image.fromarray(a)
  out.save(p,optimize=True)
  print(sex,'brow',shape,out.getbbox())
for col,(sex,shape) in enumerate([('m','button'),('m','hook'),('f','button'),('f','hook')]):
 p=args.repo/f'www/art/part/v2/{sex}/nose/{shape}.png'
 if p.exists():raise FileExistsError(p)
 b=extract(crop_grid(col,2),'nose')
 w=(24 if shape=='hook' else 21) if sex=='m' else (22 if shape=='hook' else 19)
 h=9 if shape=='hook' else 7
 b=b.resize((w,h),Image.Resampling.LANCZOS)
 # The plate already shades the nasal bridge. Add only its small underside cue.
 a=np.array(b);ref=np.array(Image.open(p.with_name('line.png')))
 ra=ref[:,:,3];op=np.percentile(ra[ra>0],95)
 a[:,:,3]=np.uint8(np.clip(a[:,:,3].astype(float)*(op/255)*.78,0,255))
 b=Image.fromarray(a)
 out=Image.new('RGBA',(512,512));out.alpha_composite(b,(257-w//2,277-h//2));out.save(p,optimize=True)
 print(sex,'nose',shape,out.getbbox(),'alpha max',a[:,:,3].max())
