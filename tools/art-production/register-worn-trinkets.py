"""Re-register original trinkets as visible portrait accessories. Hands/belt are off canvas."""
from PIL import Image,ImageDraw
from scipy import ndimage
import numpy as np
from pathlib import Path
import argparse
p=argparse.ArgumentParser();p.add_argument('repo',type=Path);p.add_argument('--group',choices=['base','relic'],required=True);a=p.parse_args()
root=a.repo;d=root/'tools/art-production'
base=['leathers','chainmail','scale','battlerobe','plate','wrap','ring','amulet','talisman','bracer','earring','seal']
relic=['ashenmantle','wardenplate','hollowshroud','deeproad','firstsilence','kingsseal','wardeneye','lanternheart','laststair','calamityheart','emptythrone']
keys=base if a.group=='base' else relic
names=['ring','amulet','talisman','bracer','earring','seal'] if a.group=='base' else ['kingsseal','wardeneye','lanternheart','laststair','calamityheart','emptythrone']
sheet=Image.open(d/('batch6-armour-trinkets-sheet.png' if a.group=='base' else 'batch6-relic-armour-trinkets-sheet.png')).convert('RGBA')
def sprite(name):
 i=keys.index(name);col,row=i%3,i//3
 q=np.array(sheet.crop((round(col*sheet.width/3),round(row*sheet.height/4),round((col+1)*sheet.width/3),round((row+1)*sheet.height/4))),dtype=float)
 lum=q[:,:,:3]@np.array([.299,.587,.114]);pale=np.clip((lum-185)/50,0,1);strength=np.clip((q[:,:,3]-205)/44,0,1);q[:,:,3]*=1-pale*(1-strength)
 lab,n=ndimage.label(q[:,:,3]>150);sizes=np.bincount(lab.ravel());sizes[0]=0
 keep=np.where(sizes>=max(12,sizes.max()*.009))[0];q[:,:,3]*=ndimage.binary_dilation(np.isin(lab,keep),iterations=2)
 q[:,:,3]=np.clip((q[:,:,3]-8)*255/247,0,255);q[:,:,:3]=255*(q[:,:,:3]/255)**.84;q[q[:,:,3]<2]=0
 im=Image.fromarray(np.uint8(np.clip(q+.5,0,255)));return im.crop(im.getbbox())
def cord(out,left,right,bottom,col=(125,92,55,255)):
    # Draw smooth, subtle leather cord from neck sides to item top, not floating.
    S=4;layer=Image.new('RGBA',(512*S,512*S));d=ImageDraw.Draw(layer)
    def quad(a,b,c):
        return [((1-t)**2*a[0]+2*(1-t)*t*b[0]+t*t*c[0],(1-t)**2*a[1]+2*(1-t)*t*b[1]+t*t*c[1]) for t in np.linspace(0,1,80)]
    ps=quad(left,(left[0]+10,bottom[1]-10),bottom)+quad(bottom,(right[0]-10,bottom[1]-10),right)
    d.line([(round(x*S),round(y*S)) for x,y in ps],fill=(37,26,22,220),width=4*S,joint='curve')
    d.line([(round(x*S),round((y-1)*S)) for x,y in ps],fill=col,width=2*S,joint='curve')
    out.alpha_composite(layer.resize((512,512),Image.Resampling.LANCZOS))
for name in names:
 im=sprite(name)
 for sex in ('m','f'):
    out=Image.new('RGBA',(512,512));delta=0 if sex=='m' else 3
    if name in ('earring','laststair'):
        h=48 if name=='earring' else 54;w=round(im.width*h/im.height);x=163-w//2+delta;y=257
    elif name in ('amulet','lanternheart','calamityheart'):
        w=116;h=round(im.height*w/im.width);x=257-w//2;y=365
        # The crystal and integral chain are both reused; cap excessive vertical height at the portrait edge.
        if y+h>500:h=500-y;w=round(im.width*h/im.height);x=257-w//2
    elif name=='ring':
        w=42;h=round(im.height*w/im.width);x=257-w//2;y=422;cord(out,(202,365),(312,365),(257,427))
    elif name=='bracer':
        im2=im.rotate(-28,Image.Resampling.BICUBIC,expand=True);im2=im2.crop(im2.getbbox());w=48;h=round(im2.height*w/im2.width);x=322;y=421
        out.alpha_composite(im2.resize((w,h),Image.Resampling.LANCZOS),(x,y))
        path=root/f'www/art/part/v2/{sex}/trk/{name}.png'
        if path.exists():raise FileExistsError(path)
        path.parent.mkdir(parents=True,exist_ok=True);out.save(path,optimize=True);continue
    elif name in ('talisman','wardeneye'):
        h=84;w=round(im.width*h/im.height);x=257-w//2;y=402;cord(out,(202,365),(312,365),(257,409))
    else: # Seal carried on a neck loop, not an impossible hand-layer.
        h=59;w=round(im.width*h/im.height);x=257-w//2;y=421;cord(out,(202,365),(312,365),(257,429))
    out.alpha_composite(im.resize((w,h),Image.Resampling.LANCZOS),(x,y))
    path=root/f'www/art/part/v2/{sex}/trk/{name}.png'
    if path.exists():raise FileExistsError(path)
    path.parent.mkdir(parents=True,exist_ok=True);out.save(path,optimize=True)
    print(sex,name,out.getbbox())
