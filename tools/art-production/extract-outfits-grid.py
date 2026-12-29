"""Extract a 2-column 2-row clipped garment atlas, m/f by row, splitting cyan fabric from permanent details.
The v2 tunic provides the collar alignment. All output slots are new; no overwrite."""
from pathlib import Path
import argparse
from PIL import Image
import numpy as np
from scipy import ndimage
parser=argparse.ArgumentParser()
parser.add_argument('sheet',type=Path)
parser.add_argument('repo',type=Path)
parser.add_argument('--names',nargs='+',default=['robe','coat'])
args=parser.parse_args()
sheet=Image.open(args.sheet).convert('RGBA')
for row,sex in enumerate('mf'):
 folder=args.repo/f'www/art/part/v2/{sex}/fit'
 reference=Image.open(folder/'tunic.png').convert('RGBA')
 reference.alpha_composite(Image.open(folder/'tunic.tint.png').convert('RGBA'))
 template=np.array(reference)[:,:,3].astype(float)/255
 for col,name in enumerate(args.names):
  p=folder/f'{name}.png';t=folder/f'{name}.tint.png'
  if p.exists() or t.exists():raise FileExistsError(p)
  box=(round(sheet.width*col/len(args.names)),round(sheet.height*row/2),round(sheet.width*(col+1)/len(args.names)),round(sheet.height*(row+1)/2))
  raw=sheet.crop(box)
  q=np.array(raw,dtype=float)/255
  # The atlas has a pale matte outside the clothes. Remove only the pale-neutral
  # connected background, not the garment's bright interior metallic highlights.
  pale=(q[:,:,:3].min(axis=2)>.78)&(np.ptp(q[:,:,:3],axis=2)<.12)
  allowed=pale|(q[:,:,3]<.18)
  seed=np.zeros(allowed.shape,bool);seed[0,:]=allowed[0,:]
  bg=ndimage.binary_propagation(seed,mask=allowed)
  q[bg]=0
  raw=Image.fromarray(np.uint8(np.clip(q*255+.5,0,255)))
  crop=raw.resize((512,167),Image.Resampling.LANCZOS)
  arr=np.zeros((512,512,4),float);arr[345:]=np.array(crop)/255.
  # Discard generator alpha flecks outside the garment, retaining antialiased edge.
  lab,n=ndimage.label(arr[:,:,3]>.3);counts=np.bincount(lab.ravel());counts[0]=0
  cut=ndimage.binary_dilation(lab==counts.argmax(),iterations=2)
  A=arr[:,:,3]*cut
  # The atlas is designed against the same cropped collar reference; assess geometry,
  # preserve the independently drawn shape and clip any stray protruding pixels.
  ref=template>.5; new=A>.5
  iou=(ref&new).sum()/(ref|new).sum()
  if iou<.82:raise ValueError(f'collar mismatch {sex}/{name} {iou:.3f}')
  # Preserve the detailed illustrated collar. Extend only the outer shoulder edge
  # to the reference's skin coverage, without vertically distorting embroidery or clasps.
  Y,X=np.indices(A.shape)
  w=np.clip((np.abs(X-256)-98)/35,0,1)*np.clip((Y-375)/18,0,1)
  envelope=ndimage.binary_dilation(ref,iterations=5)
  A*=envelope
  target=A*(1-w)+np.maximum(A,template)*w
  _,nearest=ndimage.distance_transform_edt(~new,return_indices=True)
  opaque_rgb=arr[nearest[0],nearest[1],:3]
  mix=np.clip((target-A)/np.maximum(.001,target),0,1)
  rgb=arr[:,:,:3]*(1-mix[...,None])+opaque_rgb*mix[...,None]
  A=target
  R,G,B=rgb.transpose(2,0,1)
  chroma=(G+B)/2-R
  k=np.clip((chroma-.035)/.065,0,1);k=k*k*(3-2*k)
  k=np.where(A>0,k,0)
  # Lightness of the cyan swatch is read into an independent grey cloth layer.
  lum=.25*R+.55*G+.2*B
  valid=(k>.8)&(A>.8)
  if valid.sum()<1000:raise ValueError('not enough marked cloth')
  mid=np.percentile(lum[valid],60)
  gray=np.clip(lum*(.76/max(mid,.08)),0,1)
  At=A*k
  Ab=np.divide(A*(1-k),1-At,out=np.zeros_like(A),where=(1-At)>1e-8)
  # Remove any remaining chromatic guide colour from partially covered base pixels.
  rgb=np.where((chroma>.03)[...,None],lum[...,None],rgb)
  base=np.dstack((rgb,Ab));tint=np.dstack((np.repeat(gray[...,None],3,axis=2),At))
  for path,img in [(p,base),(t,tint)]:
   img[img[:,:,3]<2/255]=0
   Image.fromarray(np.uint8(np.clip(img*255+.5,0,255))).save(path,optimize=True)
  coverage=int(valid.sum());print(sex,name,'template IoU',round(float(iou),3),'cloth',coverage)
