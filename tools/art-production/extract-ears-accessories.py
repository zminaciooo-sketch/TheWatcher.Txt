"""Extract and register a six-cell transparent sprite atlas for both portrait templates."""
import argparse
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
p=argparse.ArgumentParser();p.add_argument('sheet',type=Path);p.add_argument('repo',type=Path);a=p.parse_args()
sheet=Image.open(a.sheet).convert('RGBA')
def crop(box, gray=False, lens=False):
    im=sheet.crop(tuple(round(v*(sheet.width if i%2==0 else sheet.height)) for i,v in enumerate(box)))
    z=np.array(im,dtype=float);g=z[:,:,:3]@np.array([.299,.587,.114])
    m=z[:,:,3]>50;labels,n=ndimage.label(m);sizes=np.bincount(labels.ravel());sizes[0]=0
    keep=np.where(sizes>=max(10,sizes.max()*.012))[0]
    z[:,:,3]*=ndimage.binary_dilation(np.isin(labels,keep),iterations=2)
    if lens:
        # Pale desaturated lens paint is intentionally rendered as translucent glass rather than opaque white.
        chroma=z[:,:,:3].max(2)-z[:,:,:3].min(2)
        whiteness=np.clip((g-135)/68,0,1)*np.clip((55-chroma)/33,0,1)
        z[:,:,3]*=(1-.94*whiteness)
    if gray:z[:,:,:3]=g[...,None]
    z[z[:,:,3]<2]=0
    im=Image.fromarray(np.uint8(np.clip(z+.5,0,255)));return im.crop(im.getbbox())
sprites={}
for row,names in enumerate([['elf','beast','earring'],['glasses','eyepatch','monocle']]):
    for col,name in enumerate(names):
        b=(col/3,row/2,(col+1)/3,(row+1)/2)
        if name in ('elf','beast'):
            mid=(b[0]+b[2])/2
            sprites[name]=[crop((b[0],b[1],mid,b[3]),True),crop((mid,b[1],b[2],b[3]),True)]
        else:sprites[name]=crop(b,lens=name in ('glasses','monocle'))
for sex in ('m','f'):
    for name,obj in sprites.items():
        out=Image.new('RGBA',(512,512));slot='ears' if name in ('elf','beast') else 'acc'
        def draw(im,box):
            x,y,w,h=box;out.alpha_composite(im.resize((w,h),Image.Resampling.LANCZOS),(x,y))
        # Anatomical ear roots overlap the existing human ear; both sets share alignment.
        if name=='elf':
            draw(obj[0],(110,181,73,102));draw(obj[1],(330,181,73,102))
        elif name=='beast':
            draw(obj[0],(143,55,85,110));draw(obj[1],(286,55,85,110))
        elif name=='earring':draw(obj,(157,255,15,43))
        elif name=='glasses':draw(obj,(177,193,160,63))
        elif name=='eyepatch':draw(obj,(151,203,177,49))
        elif name=='monocle':draw(obj,(271,195,53,91))
        path=a.repo/f'www/art/part/v2/{sex}/{slot}/{name}.png'
        if path.exists():raise FileExistsError(path)
        path.parent.mkdir(parents=True,exist_ok=True);out.save(path,optimize=True)
        print(sex,name,out.getbbox())
