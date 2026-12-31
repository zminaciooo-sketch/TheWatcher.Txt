"""Register the five newly painted neutral head plates to the existing v2 geometry.
Source: single 3x2 true-alpha sprite atlas. The neutral head is a separate drawing,
while x/y registration follows the common v2 anchor contract. No v1 layers used.
"""
from pathlib import Path
from PIL import Image
import numpy as np
from scipy import ndimage
import sys
src=Image.open(sys.argv[1]).convert('RGBA')
base=Path(sys.argv[2]); out=Path(sys.argv[3])
assert src.size==(1536,1024)
names=['oval','sharp','round','square','long']
X,Y=np.meshgrid(np.arange(512),np.arange(512))
def profile(a):
    rows=[]
    for y in range(len(a)):
        v=np.flatnonzero(a[y]>120)
        rows.append((float(v[0]),float(v[-1])) if len(v)>1 else (np.nan,np.nan))
    rows=np.array(rows)
    for k in range(2):
        ok=np.isfinite(rows[:,k]);rows[:,k]=np.interp(np.arange(len(a)),np.flatnonzero(ok),rows[ok,k])
    return rows
# Common anatomical envelope, not a copy of the face painting.
m=np.array(Image.open(base/'m/face/oval.png').convert('RGBA'));f=np.array(Image.open(base/'f/face/oval.png').convert('RGBA'))
ref=(profile(m[:,:,3])+profile(f[:,:,3]))*.5
# prevent a flat profile above the skull: source alpha preserves cutout boundary.
for i,name in enumerate(names):
  row,col=divmod(i,3);a=np.array(src.crop((col*512,row*512,(col+1)*512,(row+1)*512))).astype(float)
  # Register manually reviewed pixel landmarks. Top/bottom rows differ slightly.
  dst_y=np.array([0,80,224,277,299,345,400,480,511])
  src_y=np.array([0,67,217,273,299,350,400,480,509] if row==0 else [0,57,208,266,292,344,400,480,511])
  sy=np.interp(np.arange(512),dst_y,src_y)
  pf=profile(a[:,:,3]);pr=np.stack([np.interp(sy,np.arange(512),pf[:,k]) for k in range(2)],axis=1)
  # Same head and shoulders silhouette as the existing family, prevent accidentally
  # extending background. Preserve slight source jaw width identity inside the
  # shared envelope, where the profile transitions into the neck.
  wr=ref[:,1]-ref[:,0]+1;ws=pr[:,1]-pr[:,0]+1
  ratio=np.clip(ws/np.maximum(wr,1),.68,1.4)
  ratio=ndimage.gaussian_filter1d(ratio,2.4)
  src_c=(pr[:,0]+pr[:,1])/2;dst_c=(ref[:,0]+ref[:,1])/2
  sx=src_c[:,None]+(X-dst_c[:,None])*ratio[:,None]
  sy2=np.broadcast_to(sy[:,None],X.shape)
  a[a[:,:,3]<4]=0
  alpha=ndimage.map_coordinates(a[:,:,3],[sy2,sx],order=1,mode='constant',cval=0)
  gray=np.dot(a[:,:,:3],[.299,.587,.114])
  pre=ndimage.map_coordinates(gray*a[:,:,3]/255,[sy2,sx],order=1,mode='constant',cval=0)
  gray=np.divide(pre*255,alpha,out=np.zeros_like(alpha),where=alpha>0.1)
  # remove faint alpha residues safely, keep antialias edge.
  alpha=np.clip((alpha-3)*255/249,0,255)
  A=np.dstack([gray,gray,gray,alpha]);A[A[:,:,3]<2]=0
  p=out/'face'/f'{name}.png';p.parent.mkdir(parents=True,exist_ok=True)
  Image.fromarray(np.uint8(np.clip(A+.5,0,255))).save(p,optimize=True)
  print(name,p,Image.fromarray(np.uint8(alpha)).getbbox(),np.percentile(gray[alpha>200],[3,60,98]))
