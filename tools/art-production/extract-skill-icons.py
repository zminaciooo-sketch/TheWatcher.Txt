"""Extract skill sprite atlases to exact 256×256 game icons on unified dark grounds."""
import argparse
from pathlib import Path
import numpy as np
from PIL import Image
p=argparse.ArgumentParser();p.add_argument('sheet',type=Path);p.add_argument('repo',type=Path);p.add_argument('--cols',type=int,default=3);p.add_argument('--rows',type=int,default=4);p.add_argument('--ids',nargs='+',required=True);p.add_argument('--colors',nargs='+',required=True,help='one hex RGB for each row');p.add_argument('--clear-pale-matte',action='store_true');a=p.parse_args()
assert len(a.ids)==a.cols*a.rows and len(a.colors)==a.rows
sheet=Image.open(a.sheet).convert('RGBA')
for i,name in enumerate(a.ids):
    col,row=i%a.cols,i//a.cols
    bounds=(round(col*sheet.width/a.cols),round(row*sheet.height/a.rows),round((col+1)*sheet.width/a.cols),round((row+1)*sheet.height/a.rows))
    cell=sheet.crop(bounds)
    z=np.array(cell,dtype=float);h,w=z.shape[:2];y,x=np.indices((h,w))
    # Smooth boundaries prevent any crossing glow from creating sharp seams.
    edge=np.minimum.reduce([x,y,w-1-x,h-1-y]);fade=np.clip(edge/(min(w,h)*.035),0,1)
    z[:,:,3]*=fade
    if a.clear_pale_matte:
        lum=z[:,:,:3]@np.array([.299,.587,.114])
        pale=np.clip((lum-185)/50,0,1)
        strength=np.clip((z[:,:,3]-205)/44,0,1)
        z[:,:,3]*=1-pale*(1-strength)
    z[z[:,:,3]<2]=0
    im=Image.fromarray(np.uint8(np.clip(z+.5,0,255)));im.thumbnail((238,238),Image.Resampling.LANCZOS)
    color=np.array([int(a.colors[row].lstrip('#')[j:j+2],16) for j in (0,2,4)],dtype=float)
    y,x=np.indices((256,256));radius=np.sqrt(((x-127.5)/160)**2+((y-127.5)/160)**2)
    glow=np.clip(1-radius,0,1)**1.4
    rgb=np.array([11,9,16])[None,None,:]+glow[:,:,None]*(color*.16+np.array([9,7,10]))
    bg=Image.fromarray(np.uint8(np.clip(rgb,0,255))).convert('RGBA');bg.alpha_composite(im,((256-im.width)//2,(256-im.height)//2))
    dest=a.repo/f'www/art/skill/{name}.png'
    if dest.exists():raise FileExistsError(dest)
    dest.parent.mkdir(parents=True,exist_ok=True);bg.convert('RGB').save(dest,optimize=True)
    print(name,dest.stat().st_size)
