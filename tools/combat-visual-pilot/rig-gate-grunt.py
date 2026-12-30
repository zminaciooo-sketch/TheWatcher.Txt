"""Experimental, unregistered gate grunt rig (two directions, one creature).
The 4x4 source has both views. Full limb segments articulated around hips/shoulders for an inexpensive mob gait.
"""
from pathlib import Path
from PIL import Image,ImageDraw
from scipy.ndimage import label,binary_dilation
import numpy as np
import math
P=Path(__file__).parent
N=320;C=160;COLS=4
src=Image.open(P/'gate-grunt-source.png').convert('RGBA')
names=['ref','head','torso','arm_near','arm_far','leg_near','leg_far','cloth'];parts={}
for n in range(16):
 view='front' if n<8 else 'rear';row,col=divmod(n,4)
 cell=src.crop((round(col*src.width/4),round(row*src.height/4),round((col+1)*src.width/4),round((row+1)*src.height/4)))
 pix=np.array(cell);a=pix[:,:,3];lab,_=label(a>64);counts=np.bincount(lab.ravel());counts[0]=0
 pix[:,:,3]=np.where(binary_dilation(lab==counts.argmax(),iterations=2),a,0)
 parts[view,names[n%8]]=Image.fromarray(pix)
anchors={
 'front':{'head':((109,234),(168,74)),'torso':((208,45),(148,228)),'arm_near':((111,43),(229,264)),'arm_far':((94,42),(207,263)),'leg_near':((127,38),(156,270)),'leg_far':((119,35),(155,263)),'cloth':((159,58),(154,264))},
 'rear':{'head':((110,236),(166,71)),'torso':((199,50),(145,227)),'arm_near':((116,42),(222,262)),'arm_far':((102,42),(211,265)),'leg_near':((126,43),(151,267)),'leg_far':((131,40),(160,264)),'cloth':((157,59),(161,266))}
}
def piece(im,view,key,A,B):
 p,q=anchors[view][key];u=complex(q[0]-p[0],q[1]-p[1]);v=complex(B[0]-A[0],B[1]-A[1]);m=v/u;inv=1/m;z=-(complex(*A)-m*complex(*p))*inv
 im.alpha_composite(parts[view,key].transform((N,N),Image.Transform.AFFINE,(inv.real,-inv.imag,z.real,inv.imag,inv.real,z.imag),resample=Image.Resampling.BICUBIC))
def pose(t,action,view):
 a=2*math.pi*t;w=math.sin(a);walk=action=='walk';attack=action=='attack'
 # Forward lean, claw reach and uneven stride distinguish grunt from ordinary knight.
 bob=2.8*math.cos(2*a) if walk else 1.8*math.sin(a);reach=math.sin(math.pi*t)**2 if attack else 0
 B=lambda x,y:(x+11*reach,y+bob-4*reach)
 im=Image.new('RGBA',(N,N));d=lambda k,A,Z:piece(im,view,k,A,Z)
 d('leg_far',B(163,163),(179-w*(13 if walk else 0),228-max(-w,0)*(7 if walk else 0)))
 d('arm_far',B(125,110),B(99+(-w*9 if walk else 0)+32*reach,196-26*reach))
 d('leg_near',B(137,160),(128+w*(13 if walk else 0),235-max(w,0)*(8 if walk else 0)))
 d('torso',B(173,92),B(143,171));d('cloth',B(143,155),B(147+w*2,209))
 d('head',B(170,108),B(184,52))
 d('arm_near',B(172,113),B(195+(w*9 if walk else 0)+49*reach,204-57*reach))
 return im
def main():
 contact=Image.new('RGB',(960,440),'#352f29');draw=ImageDraw.Draw(contact)
 for row,view in enumerate(('front','rear')):
  for col,(action,t) in enumerate([('idle',0),('walk',.3),('attack',.5)]):
   f=pose(t,action,view).resize((210,210),Image.Resampling.LANCZOS);x=col*320+55;y=row*220+10
   contact.paste(f,(x,y),f);draw.text((col*320+10,row*220+6),view.upper()+' / GRUNT '+action.upper(),fill='#f0e2c2')
 contact.save(P/'gate-grunt-inspection.jpg',quality=92)
 count=0
 for view in ('front','rear'):
  for action,n in [('idle',8),('walk',12),('attack',12)]:
   out=Image.new('RGBA',(COLS*C,math.ceil(n/COLS)*C))
   for i in range(n):
    f=pose(i/(n-1 if action=='attack' else n),action,view).resize((C,C),Image.Resampling.LANCZOS)
    ys,xs=np.where(np.array(f.getchannel('A'))>0);assert min(xs)>0 and max(xs)<159 and min(ys)>0 and max(ys)<159,(view,action,i)
    out.alpha_composite(f,((i%COLS)*C,(i//COLS)*C));count+=1
   out.save(P/f'grunt-{view}-{action}.png',optimize=True)
 print(count,'grunt frames, atlas borders clear')
if __name__=='__main__':main()
