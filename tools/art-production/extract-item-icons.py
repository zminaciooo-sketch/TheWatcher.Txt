"""Preserve original neutral item sprite silhouettes for both inventory and eventual worn-layer reuse."""
import argparse
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
p=argparse.ArgumentParser();p.add_argument('sheet',type=Path);p.add_argument('repo',type=Path);p.add_argument('--cols',type=int,required=True);p.add_argument('--rows',type=int,required=True);p.add_argument('--ids',nargs='+',required=True);p.add_argument('--clear-pale-matte',action='store_true');a=p.parse_args()
assert len(a.ids)<=a.cols*a.rows
sheet=Image.open(a.sheet).convert('RGBA')
for i,name in enumerate(a.ids):
    col,row=i%a.cols,i//a.cols
    box=(round(col*sheet.width/a.cols),round(row*sheet.height/a.rows),round((col+1)*sheet.width/a.cols),round((row+1)*sheet.height/a.rows))
    ar=np.array(sheet.crop(box),dtype=float)
    if a.clear_pale_matte:
        lum=ar[:,:,:3]@np.array([.299,.587,.114])
        pale=np.clip((lum-185)/50,0,1)
        strength=np.clip((ar[:,:,3]-205)/44,0,1)
        ar[:,:,3]*=1-pale*(1-strength)
    core=ar[:,:,3]>150;lab,n=ndimage.label(core);sizes=np.bincount(lab.ravel());sizes[0]=0
    keep=np.where(sizes>=max(12,sizes.max()*.009))[0]
    ar[:,:,3]*=ndimage.binary_dilation(np.isin(lab,keep),iterations=2)
    ar[:,:,3]=np.clip((ar[:,:,3]-8)*255/247,0,255);ar[:,:,:3]=255*(ar[:,:,:3]/255)**.84;ar[ar[:,:,3]<2]=0
    im=Image.fromarray(np.uint8(np.clip(ar+.5,0,255)));im=im.crop(im.getbbox());im.thumbnail((236,236),Image.Resampling.LANCZOS)
    out=Image.new('RGBA',(256,256));out.alpha_composite(im,((256-im.width)//2,(256-im.height)//2))
    dest=a.repo/f'www/art/item/{name}.png'
    if dest.exists():raise FileExistsError(dest)
    dest.parent.mkdir(parents=True,exist_ok=True);out.save(dest,optimize=True)
    print(name,dest.stat().st_size)
