"""Reuse approved unisex front hairstyles across the two slightly different v2 skull widths.
No duplicate generation: a shared original design, fitted to the second body set.
"""
from pathlib import Path
import argparse
from PIL import Image
import numpy as np
from scipy import ndimage
parser=argparse.ArgumentParser();parser.add_argument('repo',type=Path);args=parser.parse_args()
root=args.repo/'www/art/part/v2'
X,Y=np.meshgrid(np.arange(512),np.arange(512))
for src,dst,names in [('f','m',['curtain','fringe','hime']),('m','f',['buzz','slick','spiky'])]:
 for name in names:
  original=root/src/'hf'/(name+'.png');dest=root/dst/'hf'/(name+'.png')
  if dest.exists():raise FileExistsError(dest)
  a=np.array(Image.open(original).convert('RGBA'),dtype=float)
  # Male reference skull is slightly wider than female; y anchors are shared.
  factor=1.045 if dst=='m' else .957
  sx=(X-257)/factor+257
  A=ndimage.map_coordinates(a[:,:,3]/255,[Y,sx],order=1,mode='constant',cval=0)
  V=ndimage.map_coordinates(a[:,:,0]*a[:,:,3]/255,[Y,sx],order=1,mode='constant',cval=0)
  val=np.divide(V,A,out=np.zeros_like(A),where=A>.002)
  out=np.zeros((512,512,4),np.uint8);out[:,:,:3]=np.uint8(np.clip(val+.5,0,255))[...,None];out[:,:,3]=np.uint8(np.clip(A*255+.5,0,255));out[out[:,:,3]<2]=0
  Image.fromarray(out).save(dest,optimize=True)
  print(src,'to',dst,name,Image.open(dest).getbbox())
