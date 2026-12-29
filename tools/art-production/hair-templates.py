"""Measure registered hair assets after production: dimensions, alpha, grayscale and distinct silhouette."""
from pathlib import Path
from PIL import Image
import numpy as np
from itertools import combinations
root=Path(__file__).resolve().parents[2]/'www/art/part/v2'
wanted={'m':{'hf':['buzz','slick','spiky','sidepart'],'hb':['bob','ponytail','braid','bun','mane']},'f':{'hf':['fringe','hime','sidepart'],'hb':['bob','ponytail','braid','bun','mane']}}
for sex,groups in wanted.items():
 for typ,names in groups.items():
  masks={}
  for n in names:
   p=root/sex/typ/(n+'.png')
   if not p.exists():continue
   a=np.array(Image.open(p).convert('RGBA'));assert a.shape==(512,512,4),p
   assert np.max(np.ptp(a[:,:,:3],axis=2))==0,p
   opaque=a[:,:,3]>128;assert opaque.sum()>900 and opaque.sum()<512*512*.7,p
   assert a[:,:,3].min()==0,p
   masks[n]=opaque
   print(sex,typ,n,'pixels',int(opaque.sum()),'bbox',Image.open(p).getbbox())
  for n,k in combinations(masks,2):
   a,b=masks[n],masks[k];iou=(a&b).sum()/(a|b).sum()
   print('spatial IoU',sex,typ,n,k,round(float(iou),3))
