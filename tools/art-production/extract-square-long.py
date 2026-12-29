"""Crop and register the pilot's 2x2 generated face plate sheet against the shipped v2 templates.
This fits newly painted facial planes to the fixed upper head/ear/shoulder geometry.
The original faces are not modified; this only creates new slots."""
import argparse
from pathlib import Path
from PIL import Image
import numpy as np
from scipy.ndimage import map_coordinates, gaussian_filter
parser=argparse.ArgumentParser()
parser.add_argument('sheet',type=Path)
parser.add_argument('repo',type=Path)
args=parser.parse_args()
sheet=Image.open(args.sheet).convert('RGBA')
assert sheet.width==sheet.height and sheet.width%2==0
cell=sheet.width//2
X,Y=np.meshgrid(np.arange(512),np.arange(512))
def smooth(x):
 x=np.clip(x,0,1); return x*x*(3-2*x)
for row,sex in enumerate(['m','f']):
 refpath=args.repo/f'www/art/part/v2/{sex}/face/oval.png'
 ref=np.array(Image.open(refpath).convert('RGBA')).astype(float)
 scale=cell/627
 for col,shape in enumerate(['square','long']):
  dest=refpath.with_name(shape+'.png')
  if dest.exists(): raise FileExistsError(dest)
  crop=np.array(sheet.crop((cell*col,cell*row,cell*(col+1),cell*(row+1)))).astype(float)
  # Register the newly painted eyes-socket, nose, mouth and chin to the approved layout.
  ya=[0,80,224,277,299,345,400,511]
  yb=[0,58 if sex=='m' else 62,241 if sex=='m' else 239,307 if sex=='m' else 303,336 if sex=='m' else 333,390 if shape=='square' else 396,471,626]
  sy=np.interp(Y,ya,yb)*scale
  sx=(313+(X-257)*(270/210 if sex=='m' else 265/200))*scale
  mapped=np.stack([map_coordinates(crop[:,:,i],[sy,sx],order=1,mode='constant',cval=0) for i in range(4)],axis=-1)
  # Never copy alpha specks or change the template's ears, neck or shoulders.
  # Feather new face paint into the base anatomy; new art is only the facial region.
  vertical=smooth((Y-160)/35)*smooth((385-Y)/33)
  inner= smooth((X-(176 if sex=='m' else 181))/13)*smooth(((337 if sex=='m' else 333)-X)/13)
  widen=smooth((Y-270)/25)*smooth((360-Y)/15)
  mask=vertical*(inner+(1-inner)*widen)*smooth((mapped[:,:,3]-150)/85)
  # Restrict blending to the actual skin silhouette, not the transparent margins.
  mask*=smooth((ref[:,:,3]-10)/100)
  gray=np.dot(mapped[:,:,:3],[.299,.587,.114])
  out=ref.copy()
  out[:,:,:3]=ref[:,:,:3]*(1-mask[...,None])+gray[...,None]*mask[...,None]
  out=np.uint8(np.clip(out+.5,0,255))
  Image.fromarray(out).save(dest,optimize=True)
  print(dest, 'alpha exact',np.array_equal(out[:,:,3],ref[:,:,3]),'new painted coverage',round(np.mean(mask>.5)*100,1))
