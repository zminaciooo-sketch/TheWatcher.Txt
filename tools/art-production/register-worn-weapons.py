"""Reuse original full weapon silhouettes, registered behind v2 shoulders, both body templates."""
from PIL import Image
from scipy import ndimage
import numpy as np
from pathlib import Path
import argparse
p=argparse.ArgumentParser();p.add_argument('repo',type=Path);p.add_argument('--group',choices=['base','relic'],required=True);a=p.parse_args()
root=a.repo;d=root/'tools/art-production'
names={'base':['saber','spear','longsword','daggers','bow','staff','glaive','fan'],'relic':['oathkeeper','windreaver','heartstring','stairbrand','gatefang','worldsedge','skysplitter','prayerspear']}[a.group]
sheet=Image.open(d/('batch6-weapons-sheet.png' if a.group=='base' else 'batch6-relic-weapons-sheet.png')).convert('RGBA')
swords={'saber','longsword','oathkeeper','windreaver','worldsedge','skysplitter'}
for i,name in enumerate(names):
    col,row=i%4,i//4
    box=(round(col*sheet.width/4),round(row*sheet.height/2),round((col+1)*sheet.width/4),round((row+1)*sheet.height/2))
    q=np.array(sheet.crop(box),dtype=float)
    lab,n=ndimage.label(q[:,:,3]>150);sizes=np.bincount(lab.ravel());sizes[0]=0
    keep=np.where(sizes>=max(12,sizes.max()*.009))[0]
    q[:,:,3]*=ndimage.binary_dilation(np.isin(lab,keep),iterations=2)
    q[:,:,3]=np.clip((q[:,:,3]-8)*255/247,0,255);q[:,:,:3]=255*(q[:,:,:3]/255)**.84;q[q[:,:,3]<2]=0
    im=Image.fromarray(np.uint8(np.clip(q+.5,0,255)));im=im.crop(im.getbbox())
    if name not in ('daggers','fan'):
        im=im.rotate(197 if name in swords else 22,resample=Image.Resampling.BICUBIC,expand=True);im=im.crop(im.getbbox())
    for sex in ('m','f'):
        out=Image.new('RGBA',(512,512));delta=0 if sex=='m' else -5
        if name=='daggers':
            w=194;h=round(im.height*w/im.width);pos=(284+delta,240)
        elif name=='fan':
            w=138;h=round(im.height*w/im.width);pos=(340+delta,298)
        else:
            h=342 if name in swords else 370
            w=round(im.width*h/im.height)
            pos=(446-w+delta,150 if name in swords else 94)
        out.alpha_composite(im.resize((w,h),Image.Resampling.LANCZOS),pos)
        path=root/f'www/art/part/v2/{sex}/wpn/{name}.png'
        if path.exists():raise FileExistsError(path)
        path.parent.mkdir(parents=True,exist_ok=True);out.save(path,optimize=True)
        print(sex,name,out.getbbox())
