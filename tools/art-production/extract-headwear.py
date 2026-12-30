"""Register transparent accessory and headwear atlases to unchanged v2 head anchors."""
from PIL import Image
import numpy as np
from scipy import ndimage
import argparse
from pathlib import Path
p=argparse.ArgumentParser();p.add_argument('sheet',type=Path);p.add_argument('repo',type=Path);p.add_argument('--batch',choices=['a','b'],default='a');a=p.parse_args()
sheet=Image.open(a.sheet).convert('RGBA')
# Bounds observed on the two generated 3×2 sheets; avoid neighbouring objects.
batch_a={'circlet':((0,.03,.333,.48),(154,140,206,62)),
'headband':((.333,.03,.67,.48),(153,143,218,101)),
'hairpin':((.68,0,1,.49),(300,70,105,98)),
'hat':((0,.51,.333,1),(137,54,240,153)),
'mask':((.34,.51,.66,1),(169,245,176,112)),
'blindfold':((.67,.52,1,1),(171,201,171,47))}
batch_b={'crown':((0,0,.333,.48),(147,24,220,137)),
'horns':((.333,0,.666,.48),(123,23,268,129)),
'demonhorns':((.667,0,1,.49),(119,0,276,169)),
'halo':((0,.51,.333,1),(141,8,232,72)),
'hood':((.34,.49,.665,1),(76,20,360,374))}
for name,(box,placement) in (batch_a if a.batch=='a' else batch_b).items():
    im=sheet.crop(tuple(round(v*(sheet.width if i%2==0 else sheet.height)) for i,v in enumerate(box)))
    z=np.array(im,dtype=float);alpha=z[:,:,3]
    # Remove detached speckles/colour-fringe from generated transparent object matte.
    core=alpha>155;lab,n=ndimage.label(core);sizes=np.bincount(lab.ravel());sizes[0]=0
    idx=np.where(sizes>=max(18,sizes.max()*.012))[0]
    m=ndimage.binary_dilation(np.isin(lab,idx),iterations=2)
    z[:,:,3]=np.where(m,np.clip((alpha-12)*255/243,0,255),0)
    z[z[:,:,3]<2]=0
    im=Image.fromarray(np.uint8(np.clip(z+.5,0,255)));im=im.crop(im.getbbox())
    x,y,w,h=placement
    for sex in ('m','f'):
        out=Image.new('RGBA',(512,512));slot='acc' if name in ('mask','blindfold') else 'head'
        out.alpha_composite(im.resize((w,h),Image.Resampling.LANCZOS),(x,y))
        path=a.repo/f'www/art/part/v2/{sex}/{slot}/{name}.png'
        if path.exists():raise FileExistsError(path)
        path.parent.mkdir(parents=True,exist_ok=True);out.save(path,optimize=True)
        print(sex,name,out.getbbox())
