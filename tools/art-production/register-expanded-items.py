"""Generate wearable layers from Batch 8 inventory source art; no extra generation needed.
Produces only the 42 newly registered files, refuses overwrite unless --replace (local refinement)."""
from PIL import Image,ImageDraw
from scipy import ndimage
import numpy as np
from pathlib import Path
import argparse
p=argparse.ArgumentParser();p.add_argument('repo',type=Path);p.add_argument('--group',choices=['weapons','armour','trinkets'],required=True);p.add_argument('--replace',action='store_true');a=p.parse_args()
root=a.repo;d=root/'tools/art-production'
sets={'weapons':(4,2,['hammer','halberd','rapier','crossbow','knives','wand','greataxe','whip']),
      'armour':(3,2,['gambeson','brigandine','lamellar','pilgrimcoat','hide','duelcoat']),
      'trinkets':(4,2,['brooch','circlet','charm','beads','horn','compass','signet'])}
cols,rows,names=sets[a.group];sheet=Image.open(d/f'batch8-{a.group}-sheet.png').convert('RGBA')
template={'gambeson':'tunic','brigandine':'armor','lamellar':'armor','pilgrimcoat':'robe','hide':'tunic','duelcoat':'cloak'}
def source(i):
    col,row=i%cols,i//cols
    q=np.array(sheet.crop((round(col*sheet.width/cols),round(row*sheet.height/rows),round((col+1)*sheet.width/cols),round((row+1)*sheet.height/rows))),dtype=float)
    lum=q[:,:,:3]@np.array([.299,.587,.114])
    allowed=(q[:,:,3]<100)|((q[:,:,:3].min(2)>210)&(np.ptp(q[:,:,:3],axis=2)<25))
    seed=np.zeros(allowed.shape,bool);seed[0,:]=allowed[0,:];seed[-1,:]=allowed[-1,:];seed[:,0]=allowed[:,0];seed[:,-1]=allowed[:,-1]
    if a.group!='weapons':q[ndimage.binary_propagation(seed,mask=allowed)]=0
    pale=np.clip((lum-185)/50,0,1);strength=np.clip((q[:,:,3]-205)/44,0,1);q[:,:,3]*=1-pale*(1-strength)
    lab,n=ndimage.label(q[:,:,3]>150);sizes=np.bincount(lab.ravel());sizes[0]=0
    keep=np.where(sizes>=max(12,sizes.max()*.009))[0];q[:,:,3]*=ndimage.binary_dilation(np.isin(lab,keep),iterations=2)
    q[:,:,3]=np.clip((q[:,:,3]-8)*255/247,0,255);q[:,:,:3]=255*(q[:,:,:3]/255)**.89;q[q[:,:,3]<2]=0
    im=Image.fromarray(np.uint8(np.clip(q+.5,0,255)));return im.crop(im.getbbox())
def save(out,sex,key,kind):
    f=root/f'www/art/part/v2/{sex}/{kind}/{key}.png'
    if f.exists() and not a.replace:raise FileExistsError(f)
    out.save(f,optimize=True);print(sex,key,out.getbbox())
def scale(im,w=None,h=None):
    if w is None:w=round(im.width*h/im.height)
    if h is None:h=round(im.height*w/im.width)
    return im.resize((w,h),Image.Resampling.LANCZOS)
def cord(out,left,right,bottom,col=(125,92,55,255)):
    S=4;layer=Image.new('RGBA',(512*S,512*S));d=ImageDraw.Draw(layer)
    def quad(a,b,c):return [((1-t)**2*a[0]+2*(1-t)*t*b[0]+t*t*c[0],(1-t)**2*a[1]+2*(1-t)*t*b[1]+t*t*c[1]) for t in np.linspace(0,1,80)]
    ps=quad(left,(left[0]+10,bottom[1]-10),bottom)+quad(bottom,(right[0]-10,bottom[1]-10),right)
    d.line([(round(x*S),round(y*S)) for x,y in ps],fill=(37,26,22,220),width=4*S,joint='curve');d.line([(round(x*S),round((y-1)*S)) for x,y in ps],fill=col,width=2*S,joint='curve')
    out.alpha_composite(layer.resize((512,512),Image.Resampling.LANCZOS))
for i,name in enumerate(names):
 im=source(i)
 if a.group=='weapons':
    if name not in ('knives','whip','crossbow'):
        im=im.rotate(201 if name=='rapier' else 22,resample=Image.Resampling.BICUBIC,expand=True);im=im.crop(im.getbbox())
    for sex in ('m','f'):
        out=Image.new('RGBA',(512,512));delta=0 if sex=='m' else -5
        if name=='knives':spr=scale(im,w=185);pos=(276+delta,277)
        elif name=='whip':spr=scale(im,w=156);pos=(307+delta,303)
        elif name=='crossbow':spr=scale(im,w=175);pos=(302+delta,165)
        elif name=='rapier':spr=scale(im,h=342);pos=(446-spr.width+delta,146)
        elif name=='wand':spr=scale(im,h=230);pos=(446-spr.width+delta,220)
        else:spr=scale(im,h=370);pos=(446-spr.width+delta,94)
        out.alpha_composite(spr,pos);save(out,sex,name,'wpn')
 elif a.group=='armour':
    q=np.asarray(im,dtype=float);yy,xx=np.where(q[:,:,3]>190);q=q[yy.min():yy.max()+1,xx.min():xx.max()+1];H,W=q.shape[:2]
    valid=q[:,:,3]>190;_,idx=ndimage.distance_transform_edt(~valid,return_indices=True)
    fill=q[:,:,:3].copy();fill[~valid]=q[idx[0][~valid],idx[1][~valid],:3]
    ls=[];rs=[]
    for y in range(H):
        yy,xx=np.where(valid[max(0,y-3):min(H,y+4)]);ls.append(xx.min() if len(xx) else W*.4);rs.append(xx.max() if len(xx) else W*.6)
    ls=ndimage.gaussian_filter1d(np.array(ls,dtype=float),2);rs=ndimage.gaussian_filter1d(np.array(rs,dtype=float),2)
    for sex in ('m','f'):
        folder=root/f'www/art/part/v2/{sex}/fit';ref=Image.open(folder/f'{template[name]}.png').convert('RGBA');tint=folder/f'{template[name]}.tint.png'
        if tint.exists():ref.alpha_composite(Image.open(tint).convert('RGBA'))
        A=np.asarray(ref,dtype=float)[:,:,3]/255;top=np.where(A>.1)[0].min();out=np.zeros((512,512,4),dtype=float)
        for y in range(top,512):
            xs=np.where(A[y]>.04)[0]
            if not len(xs):continue
            fraction=(y-top)/(511-top);sy=float(np.interp(fraction,[0,.24,.48,.72,1],[.025,.105,.23,.37,.57])*(H-1))
            l=np.interp(sy,np.arange(H),ls);r=np.interp(sy,np.arange(H),rs)
            t=(np.arange(512)-xs[0])/max(1,xs[-1]-xs[0]);sx=np.clip(l+t*(r-l),0,W-1)
            for c in range(3):out[y,:,c]=ndimage.map_coordinates(fill[:,:,c],[np.full(512,sy),sx],order=1,mode='nearest')
        out[:,:,3]=A*255;out[out[:,:,3]<2]=0;save(Image.fromarray(np.uint8(np.clip(out+.5,0,255))),sex,name,'fit')
 else:
    for sex in ('m','f'):
        out=Image.new('RGBA',(512,512))
        if name=='brooch':spr=scale(im,h=45);pos=(310,394)
        elif name=='circlet':spr=scale(im,w=193);pos=(255-spr.width//2,155)
        elif name=='charm':spr=scale(im,h=65);pos=(257-spr.width//2,401);cord(out,(202,365),(312,365),(257,410))
        elif name=='beads':spr=scale(im,w=105);pos=(257-spr.width//2,382)
        elif name=='horn':spr=scale(im,w=104);pos=(307,405)
        elif name=='compass':spr=scale(im,h=57);pos=(257-spr.width//2,415);cord(out,(202,365),(312,365),(257,423))
        else:spr=scale(im,h=64);pos=(257-spr.width//2,407);cord(out,(202,365),(312,365),(257,415))
        out.alpha_composite(spr,pos);save(out,sex,name,'trk')
