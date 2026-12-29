"""Segment near-white atlas mattes and register isolated grayscale hairstyles to v2 head landmarks.
Never alters existing hair. Source atlas is retained outside www. Use front/back mode."""
import argparse
from pathlib import Path
from PIL import Image
import numpy as np
from scipy import ndimage
parser=argparse.ArgumentParser()
parser.add_argument('sheet',type=Path);parser.add_argument('repo',type=Path)
parser.add_argument('--mode',choices=['front','back'],required=True)
args=parser.parse_args()
sheet=Image.open(args.sheet).convert('RGBA')
segs={'front':[['buzz','slick','spiky','sidepart'],['fringe','hime','sidepart','swept']],
      'back':[['bob','ponytail','braid','bun','mane']]*2}
# Registration uses hairline aperture and varying outer bounds, not normalization to one silhouette.
# Values: target width, top y, horizontal center (all in the original 512 px template).
front={
 'm':{'buzz':(232,63,257),'slick':(250,44,257),'spiky':(304,8,257),'sidepart':(270,43,257)},
 'f':{'fringe':(265,45,257),'hime':(264,43,257),'sidepart':(289,41,257),'swept':(275,34,257)}}
def foreground(cell):
 arr=np.array(cell,dtype=float);g=np.dot(arr[:,:,:3],[.299,.587,.114])
 # White/light-grey matte can carry high alpha in generated sheets. The dark connected
 # hair outline is reliable; fill internal highlights, not the open face cavity.
 core=g<226
 core=ndimage.binary_closing(core,iterations=1)
 lab,n=ndimage.label(core);sizes=np.bincount(lab.ravel());sizes[0]=0
 if sizes.max()<800:raise ValueError('hair component too small')
 largest=lab==sizes.argmax()
 filled=ndimage.binary_fill_holes(largest)
 near=ndimage.binary_dilation(filled,iterations=2)
 a=np.where(filled,1,np.clip((245-g)/35,0,1))*near
 # Dark connected strands exactly; antialias only the outside edge.
 a*=np.where(arr[:,:,3]>50,1,arr[:,:,3]/50)
 return g,a
def put(g,a,cx,cy,scale_x,scale_y,tx,ty):
 X,Y=np.meshgrid(np.arange(512),np.arange(512));sx=(X-tx)/scale_x+cx;sy=(Y-ty)/scale_y+cy
 alpha=ndimage.map_coordinates(a,[sy,sx],order=1,mode='constant',cval=0)
 pre=ndimage.map_coordinates(g*a,[sy,sx],order=1,mode='constant',cval=0)
 val=np.divide(pre,alpha,out=np.zeros_like(alpha),where=alpha>.002)
 return val,alpha
for row,sex in enumerate('mf'):
 names=segs[args.mode][row];n=len(names)
 folder=args.repo/f'www/art/part/v2/{sex}/{"hf" if args.mode=="front" else "hb"}'
 for col,name in enumerate(names):
  dest=folder/(name+'.png')
  if dest.exists():raise FileExistsError(dest)
  box=(round(sheet.width*col/n),round(sheet.height*row/2),round(sheet.width*(col+1)/n),round(sheet.height*(row+1)/2))
  c=sheet.crop(box);g,a=foreground(c)
  ys,xs=np.where(a>.5);x0,x1,y0,y1=xs.min(),xs.max(),ys.min(),ys.max()
  if args.mode=='front':
   width,top,center=front[sex][name]
   scale=width/(x1-x0+1)
   val,A=put(g,a,(x0+x1)/2,y0,scale,scale,center,top)
  else:
   # The opening at the eye/upper cheek level aligns the rear hair with the head;
   # the asymmetry of a ponytail or braid must not move this center.
   cy=int(c.height*.40);mid=c.width//2
   hit=np.flatnonzero(a[cy]>.5);left=hit[hit<mid];right=hit[hit>mid]
   if len(left) and len(right):
    il,ir=left.max(),right.min()
    if ir-il<35:il,ir=mid-65,mid+65
   else:il,ir=mid-65,mid+65
   center=(il+ir)/2;gap=ir-il
   scale=np.clip(151/gap,.90,1.18)
   val,A=put(g,a,center,cy,scale,scale,257,205)
   X,Y=np.meshgrid(np.arange(512),np.arange(512))
   # The front layer owns the crown. For rear styles retain the visible flanks near
   # the ears, fade the top cap, and retain the high side bun as a distinct feature.
   fade=np.clip((Y-115)/57,0,1);fade=fade*fade*(3-2*fade)
   if name=='bun':
    side=np.clip((X-305)/20,0,1);fade=np.maximum(fade,side)
   A*=fade
  out=np.zeros((512,512,4),np.uint8)
  out[:,:,:3]=np.uint8(np.clip(val+.5,0,255))[...,None]
  out[:,:,3]=np.uint8(np.clip(A*255+.5,0,255))
  out[out[:,:,3]<2]=0
  i=Image.fromarray(out)
  if not i.getbbox():raise ValueError('empty layer')
  i.save(dest,optimize=True)
  print(sex,args.mode,name,'source bbox',(x0,y0,x1,y1),'out',i.getbbox())
