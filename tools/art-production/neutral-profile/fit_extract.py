"""Extract the seven new neutral-fit drawings from the 2x4 atlas.
Cyan is a temporary cloth marker: split hue-free tint overlay from actual leather,
metal, thread and clasp details. Register to the shared v2 tunic shoulder/collar.
"""
from pathlib import Path
from PIL import Image
import numpy as np
from scipy import ndimage
import sys
sheet=Image.open(sys.argv[1]).convert('RGBA')
base=Path(sys.argv[2]);out=Path(sys.argv[3])/'fit';out.mkdir(parents=True,exist_ok=True)
names=['tunic','cloak','robe','coat','rags','gown','armor']
ref=[]
for sex in 'mf':
 r=Image.open(base/sex/'fit/tunic.png').convert('RGBA');r.alpha_composite(Image.open(base/sex/'fit/tunic.tint.png').convert('RGBA'));ref.append(np.array(r)[:,:,3].astype(float)/255)
# Both existing tunics share the same required neck/shoulder coverage at lower edges.
template=np.maximum(ref[0],ref[1])
Y,X=np.indices((512,512))
for i,name in enumerate(names):
 row,col=divmod(i,2);box=(round(sheet.width*col/2),round(sheet.height*row/4),round(sheet.width*(col+1)/2),round(sheet.height*(row+1)/4));raw=sheet.crop(box)
 q=np.array(raw,dtype=float);al=q[:,:,3]
 lab,n=ndimage.label(al>100);counts=np.bincount(lab.ravel());counts[0]=0
 keep=ndimage.binary_dilation(lab==counts.argmax(),iterations=2);al*=keep
 q[:,:,3]=al;q[al<2]=0
 ys,xs=np.where(al>128);x0=max(0,int(xs.min())-1);x1=min(raw.width,int(xs.max())+2)
 # Crop the centered garment width (the atlas has horizontal gutters).
 crop=Image.fromarray(np.uint8(q)).crop((x0,0,x1,raw.height)).resize((512,167),Image.Resampling.LANCZOS)
 arr=np.zeros((512,512,4),float);arr[345:]=np.array(crop)/255.
 A=arr[:,:,3].copy();new=A>.5
 refmask=template>.5; iou=(refmask&new).sum()/(refmask|new).sum()
 # Extend outer shoulders only to cover bare shoulder plate; preserve collar and interior design.
 # New garments intentionally may have wider shoulders/collar choices.
 w=np.maximum(np.clip((np.abs(X-256)-98)/35,0,1)*np.clip((Y-375)/18,0,1),np.clip((Y-506)/4,0,1))
 env=ndimage.binary_dilation(refmask,iterations=9)
 A*=env;target=A*(1-w)+np.maximum(A,template)*w
 _,near=ndimage.distance_transform_edt(~new,return_indices=True)
 opaque=arr[near[0],near[1],:3];mix=np.clip((target-A)/np.maximum(.001,target),0,1)
 rgb=arr[:,:,:3]*(1-mix[...,None])+opaque*mix[...,None];A=target
 R,G,B=rgb.transpose(2,0,1);chroma=(G+B)/2-R
 k=np.clip((chroma-.035)/.065,0,1);k=k*k*(3-2*k);k=np.where(A>0,k,0)
 lum=.25*R+.55*G+.2*B;valid=(k>.8)&(A>.8)
 if valid.sum()<1000:raise ValueError(f'not enough cyan marked cloth {name}')
 mid=np.percentile(lum[valid],60);gray=np.clip(lum*(.76/max(mid,.08)),0,1)
 At=A*k;Ab=np.divide(A*(1-k),1-At,out=np.zeros_like(A),where=(1-At)>1e-8)
 rgb=np.where((chroma>.03)[...,None],lum[...,None],rgb)
 B0=np.dstack((rgb,Ab));T=np.dstack((np.repeat(gray[...,None],3,axis=2),At))
 for path,img in [(out/(name+'.png'),B0),(out/(name+'.tint.png'),T)]:
  img[img[:,:,3]<2/255]=0;Image.fromarray(np.uint8(np.clip(img*255+.5,0,255))).save(path,optimize=True)
 print(name,'raw IoU',round(float(iou),3),'cyan pixels',int(valid.sum()),'bottom visible',int((A[-1]>.5).sum()))
