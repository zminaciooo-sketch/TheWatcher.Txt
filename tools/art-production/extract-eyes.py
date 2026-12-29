"""Extract and register two-row, four-column eye sprite sheets.
Use cyan guide irises to separate tint layer; transform each eye to the actual v2 pupil anchor.
No existing slots overwritten. Validate and visually inspect every resulting pair."""
import argparse
from pathlib import Path
from PIL import Image
import numpy as np
from scipy import ndimage
parser=argparse.ArgumentParser()
parser.add_argument('sheet',type=Path)
parser.add_argument('repo',type=Path)
args=parser.parse_args()
sheet=Image.open(args.sheet).convert('RGBA')
shapes=['round','droopy','narrow','wide']
def component_at(a,x,y):
 lab,n=ndimage.label(a>100)
 yy,xx=np.indices(a.shape)
 ds=(xx-x)**2+(yy-y)**2
 ids=np.unique(lab[lab>0])
 if not ids.size:raise ValueError('empty eye')
 rank=[(float(ds[lab==i].min()),-int((lab==i).sum()),i) for i in ids]
 i=min(rank)[2]
 # keep nearby antialiased edge but discard all isolated flecks.
 return ndimage.binary_dilation(lab==i,iterations=2)
def isolate(im):
 a=np.array(im,dtype=float);rgb=a[:,:,:3];al=a[:,:,3]
 R,G,B=rgb.transpose(2,0,1)
 cy=(G+B)/2-R
 turquoise=(cy>23)&(G>70)&(B>60)&(al>100)
 if turquoise.sum()<15:raise ValueError('No usable cyan iris guide')
 ys,xs=np.where(turquoise)
 cx=(np.percentile(xs,5)+np.percentile(xs,95))/2
 yc=(np.percentile(ys,5)+np.percentile(ys,95))/2
 mask=component_at(al,cx,yc)
 al=al*mask
 yy,xx=np.indices(al.shape)
 # Iris includes pupil and glint, not just cyan chroma: infer an iris ellipse from guide pixels,
 # fill internal holes and clip to the painted eye opening.
 ci=turquoise&mask;ys,xs=np.where(ci)
 bx=xs.max()-xs.min()+1;by=ys.max()-ys.min()+1
 if bx<4 or by<3:raise ValueError('guide iris too small')
 # Find per-row visible iris extents; bridge dark pupil/white glint inside the iris.
 iris=np.zeros(al.shape,bool)
 for y in range(int(ys.min()),int(ys.max())+1):
  xx0=np.flatnonzero(ci[y])
  if xx0.size:
   iris[y,xx0.min():xx0.max()+1]=True
 iris=ndimage.binary_fill_holes(ndimage.binary_closing(iris,iterations=1))
 iris|=ci;iris&=mask
 # Chroma removal from iris; retain non-iris eyelid/white linework uncoloured.
 gray=np.clip(R*.25+G*.55+B*.20,0,255)
 tint=np.zeros_like(a);tint[:,:,:3]=gray[...,None];tint[:,:,3]=al*iris
 base=a.copy();base[:,:,3]=al*(~iris);base[:,:,0:3]=rgb
 yv,xv=np.where(al>100)
 # Normalize eye width around pupil without forcing eye height; the generator's aperture shape carries through.
 width=xv.max()-xv.min()+1
 if width<12:raise ValueError('eye too small')
 return base,tint,(cx,yc,width,bx,by)
def transform(a,coords,anchor):
 cx,cy,width,bx,by=coords
 scale=48./width
 # transform output 512 coordinates into the source cell coordinates
 # premultiply RGB for antialiasing while keeping transparency around all features.
 X,Y=np.meshgrid(np.arange(512),np.arange(512))
 sx=(X-anchor[0])/scale+cx
 sy=(Y-anchor[1])/scale+cy
 alpha=ndimage.map_coordinates(a[:,:,3],[sy,sx],order=1,mode='constant',cval=0)
 out=np.zeros((512,512,4),float);out[:,:,3]=alpha
 for k in range(3):
  pre=ndimage.map_coordinates(a[:,:,k]*a[:,:,3]/255,[sy,sx],order=1,mode='constant',cval=0)
  out[:,:,k]=np.divide(pre*255,alpha,out=np.zeros_like(alpha),where=alpha>0.1)
 out[out[:,:,3]<2]=0
 return Image.fromarray(np.uint8(np.clip(out+.5,0,255)))
def main():
 for row,sex in enumerate('mf'):
  for col,shape in enumerate(shapes):
   box=(round(sheet.width*col/4),round(sheet.height*row/2),round(sheet.width*(col+1)/4),round(sheet.height*(row+1)/2))
   cell=sheet.crop(box)
   left=cell.crop((0,0,cell.width//2,cell.height));right=cell.crop((cell.width//2,0,cell.width,cell.height))
   d=args.repo/f'www/art/part/v2/{sex}/eyes';p=d/f'{shape}.png';t=d/f'{shape}.tint.png'
   if p.exists() or t.exists():raise FileExistsError(f'{p} or tint already exists')
   canv=[Image.new('RGBA',(512,512)),Image.new('RGBA',(512,512))]
   stats=[]
   for eye,anchor in [(left,(217,224)),(right,(297,224))]:
    base,tint,coord=isolate(eye);stats.append(coord)
    canv[0].alpha_composite(transform(base,coord,anchor))
    canv[1].alpha_composite(transform(tint,coord,anchor))
   b,ti=canv
   # Resampling blends the marker across the alpha boundary. Transfer any residual
   # chromatic guide pixels into the grayscale tint, so the chosen eye colour is
   # the only visible iris hue. Preserve coverage by alpha-compositing the moved
   # fringe over the tint and zeroing the corresponding base samples.
   b0=np.array(b,dtype=float);t0=np.array(ti,dtype=float)
   R,G,B=b0[:,:,:3].transpose(2,0,1)
   marked=((G+B)/2-R>12)&(b0[:,:,3]>0)
   fringe=np.zeros_like(b0)
   fringe[:,:,:3]=(R*.25+G*.55+B*.2)[...,None]
   fringe[:,:,3]=b0[:,:,3]*marked
   ti.alpha_composite(Image.fromarray(np.uint8(np.clip(fringe+.5,0,255))))
   b0[marked]=0
   b=Image.fromarray(np.uint8(b0))
   if not b.getbbox() or not ti.getbbox():raise ValueError('empty result')
   # All artwork must lie inside the portrait eye strip, never outside the face.
   for name,i in [(str(p),b),(str(t),ti)]:
    x0,y0,x1,y1=i.getbbox()
    if not (175<=x0<220 and 295<x1<=340 and 193<=y0<224<y1<=255):raise ValueError(f'anchor envelope {name} {i.getbbox()}')
   b.save(p,optimize=True);ti.save(t,optimize=True)
   print(sex,shape,b.getbbox(),ti.getbbox(),stats)
if __name__=='__main__':main()
