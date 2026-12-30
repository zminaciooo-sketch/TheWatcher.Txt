"""Fit original inventory armour paintings to the v2 bust envelope, preserving material and collar openness."""
from PIL import Image
from scipy import ndimage
import numpy as np
from pathlib import Path
import argparse
p=argparse.ArgumentParser();p.add_argument('repo',type=Path);p.add_argument('--group',choices=['base','relic'],required=True);a=p.parse_args()
root=a.repo;d=root/'tools/art-production'
base=['leathers','chainmail','scale','battlerobe','plate','wrap','ring','amulet','talisman','bracer','earring','seal']
relic=['ashenmantle','wardenplate','hollowshroud','deeproad','firstsilence','kingsseal','wardeneye','lanternheart','laststair','calamityheart','emptythrone']
keys=base if a.group=='base' else relic
names=base[:6] if a.group=='base' else relic[:5]
template={'leathers':'tunic','chainmail':'armor','scale':'armor','battlerobe':'robe','plate':'armor','wrap':'cloak','ashenmantle':'robe','wardenplate':'armor','hollowshroud':'cloak','deeproad':'armor','firstsilence':'robe'}
sheet=Image.open(d/('batch6-armour-trinkets-sheet.png' if a.group=='base' else 'batch6-relic-armour-trinkets-sheet.png')).convert('RGBA')
for name in names:
 i=keys.index(name);col,row=i%3,i//3
 q=np.array(sheet.crop((round(col*sheet.width/3),round(row*sheet.height/4),round((col+1)*sheet.width/3),round((row+1)*sheet.height/4))),dtype=float)
 lum=q[:,:,:3]@np.array([.299,.587,.114])
 allowed=(q[:,:,3]<100)|((q[:,:,:3].min(2)>200)&(np.ptp(q[:,:,:3],axis=2)<30))
 seed=np.zeros(allowed.shape,bool);seed[0,:]=allowed[0,:];seed[-1,:]=allowed[-1,:];seed[:,0]=allowed[:,0];seed[:,-1]=allowed[:,-1]
 bg=ndimage.binary_propagation(seed,mask=allowed);q[bg]=0
 pale=np.clip((lum-185)/50,0,1);strength=np.clip((q[:,:,3]-205)/44,0,1);q[:,:,3]*=1-pale*(1-strength)
 lab,n=ndimage.label(q[:,:,3]>150);sizes=np.bincount(lab.ravel());sizes[0]=0
 keep=np.where(sizes>=max(12,sizes.max()*.009))[0];q[:,:,3]*=ndimage.binary_dilation(np.isin(lab,keep),iterations=2)
 q[:,:,3]=np.clip((q[:,:,3]-8)*255/247,0,255);q[:,:,:3]=255*(q[:,:,:3]/255)**.90;q[q[:,:,3]<2]=0
 im=Image.fromarray(np.uint8(np.clip(q+.5,0,255)));q=np.asarray(im,dtype=float);yy,xx=np.where(q[:,:,3]>190);q=q[yy.min():yy.max()+1,xx.min():xx.max()+1];H,W=q.shape[:2]
 # Extend only local painted pixels into fringe to avoid matte or exposed skin seams.
 valid=q[:,:,3]>190;_,idx=ndimage.distance_transform_edt(~valid,return_indices=True)
 fill=q[:,:,:3].copy();fill[~valid]=q[idx[0][~valid],idx[1][~valid],:3]
 # Robust silhouette extents: use per-row boundaries averaged over a narrow strip.
 ls=[];rs=[]
 for y in range(H):
    yy,xx=np.where(valid[max(0,y-3):min(H,y+4)])
    ls.append(xx.min() if len(xx) else W*.4);rs.append(xx.max() if len(xx) else W*.6)
 ls=ndimage.gaussian_filter1d(np.array(ls,dtype=float),2);rs=ndimage.gaussian_filter1d(np.array(rs,dtype=float),2)
 for sex in ('m','f'):
    folder=root/f'www/art/part/v2/{sex}/fit';ref=Image.open(folder/f'{template[name]}.png').convert('RGBA')
    tint=folder/f'{template[name]}.tint.png'
    if tint.exists():ref.alpha_composite(Image.open(tint).convert('RGBA'))
    A=np.asarray(ref,dtype=float)[:,:,3]/255;top=np.where(A>.1)[0].min()
    out=np.zeros((512,512,4),dtype=float)
    # Map source upper torso (not waist) to the fixed portrait crop, per-row width follows actual collar/shoulders.
    for y in range(top,512):
        xs=np.where(A[y]>.04)[0]
        if not len(xs):continue
        fraction=(y-top)/(511-top)
        sy=float(np.interp(fraction,[0,.24,.48,.72,1],[.025,.105,.23,.37,.57])*(H-1))
        l=np.interp(sy,np.arange(H),ls);r=np.interp(sy,np.arange(H),rs)
        t=(np.arange(512)-xs[0])/max(1,xs[-1]-xs[0]);sx=np.clip(l+t*(r-l),0,W-1)
        for c in range(3):out[y,:,c]=ndimage.map_coordinates(fill[:,:,c],[np.full(512,sy),sx],order=1,mode='nearest')
    out[:,:,3]=A*255
    out[out[:,:,3]<2]=0
    path=folder/f'{name}.png'
    if path.exists():raise FileExistsError(path)
    Image.fromarray(np.uint8(np.clip(out+.5,0,255))).save(path,optimize=True)
    print(sex,name,top,'source',W,H,'coverage',round(float((A>.5).sum())/512**2,3))
