"""Pack eight generated gate props, preserving the original art and transparent gutters."""
from pathlib import Path
from PIL import Image,ImageDraw
from scipy import ndimage
import numpy as np
P=Path(__file__).parent;root=P.parents[2]
src=Image.open(P/'source.png').convert('RGBA');out=Image.new('RGBA',(512,256));qa=Image.new('RGB',(960,160),'#292b2d');d=ImageDraw.Draw(qa)
keys=['chest','opened','rune','altar','xp','xp-big','heart','coin']
for i,key in enumerate(keys):
 row,col=divmod(i,4);b=(round(col*src.width/4),round(row*src.height/2),round((col+1)*src.width/4),round((row+1)*src.height/2));q=np.array(src.crop(b),dtype=float)
 lab,n=ndimage.label(q[:,:,3]>150);sizes=np.bincount(lab.ravel());sizes[0]=0
 keep=np.where(sizes>=max(12,sizes.max()*.015))[0];q[:,:,3]*=ndimage.binary_dilation(np.isin(lab,keep),iterations=2)
 q[:,:,3]=np.clip((q[:,:,3]-8)*255/247,0,255);q[q[:,:,3]<2]=0
 im=Image.fromarray(np.uint8(np.clip(q+.5,0,255)));im=im.crop(im.getbbox());im.thumbnail((116,116),Image.Resampling.LANCZOS)
 frame=Image.new('RGBA',(128,128));frame.alpha_composite(im,((128-im.width)//2,(128-im.height)//2));out.alpha_composite(frame,(col*128,row*128))
 assert frame.getbbox()[0]>0 and frame.getbbox()[2]<128
 f=frame.resize((86,86),Image.Resampling.LANCZOS);x=i*120;qa.paste(f,(x,8),f);f=frame.resize((36,36),Image.Resampling.LANCZOS);qa.paste(f,(x+82,42),f);d.text((x+5,124),key,fill='#eee6d4')
out.save(root/'www/art/combat/gate-props.png',optimize=True);qa.save(P/'inspection.jpg',quality=93)
