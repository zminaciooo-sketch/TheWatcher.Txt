"""Decode every cell and verify nonempty opaque sprites with clear outer borders."""
from PIL import Image
from pathlib import Path
import numpy as np
frames={'idle':12,'walk':16,'attack':16};errors=[];count=0
paths=sorted(Path(__file__).parent.glob('directional-*.png'));assert len(paths)==12
for path in paths:
 im=Image.open(path);n=frames[path.stem.split('-')[-1]];alpha=np.array(im.getchannel('A'));assert im.width==640 and im.height==160*((n+3)//4)
 for i in range(n):
  a=alpha[(i//4)*160:(i//4+1)*160,(i%4)*160:(i%4+1)*160];assert np.max(a)==255 and np.count_nonzero(a)>100
  ys,xs=np.where(a>0);b=[int(xs.min()),int(ys.min()),int(xs.max()),int(ys.max())];count+=1
  if b[0]<=0 or b[1]<=0 or b[2]>=159 or b[3]>=159:errors.append([path.name,i,b])
print('Checked',count,'nonempty RGBA frames; clip errors:',errors);assert not errors
