#!/usr/bin/env python3
"""Run after prove-front-identity.js. Inspect real-game screenshots, not mock-ups."""
from pathlib import Path
import json
from PIL import Image,ImageDraw
import numpy as np
R=Path(__file__).parent; P=R/'front-proof-crops'; result={}
styles=['bald','buzz','short','slick','curtain','fringe','messy','sidepart','swept','spiky','hime']
acc=['none','glasses','monocle','eyepatch','blindfold','mask','earring']
head=['none','circlet','crown','horns','demonhorns','halo','hood','hat','headband','hairpin']
for view in ['front','rear']:
 for group,ids in [('hf',styles),('acc',acc),('head',head)]:
  baseline=view+('-short' if group=='hf' else '-'+group+'-none')+'.png'
  b=np.asarray(Image.open(P/baseline).convert('RGB')).astype('int16'); result[view+'-'+group]={}
  for id in ids:
   name=view+('-' if group=='hf' else '-'+group+'-')+id+'.png'; a=np.asarray(Image.open(P/name).convert('RGB')).astype('int16');d=np.max(abs(a-b),axis=2)
   h=int((d[15:46,25:55]>6).sum()); body=int((d[46:80,25:55]>6).sum());result[view+'-'+group][id]={'headPixelsChanged':h,'bodyPixelsChanged':body}
   # Unchanged lower body/weapon crop; invisible rear front-only accessories and front circlet.
   expected=id not in ['short','none'] and not (view=='rear' and (group=='acc' or group=='head' and id=='circlet'))
   assert bool(h)==expected,(view,group,id,h); assert body==0,(view,group,id,body)
(R/'front-identity-pixel-qa.json').write_text(json.dumps(result,indent=2)+'\n')
for title,group,ids in [('fringes','hf',styles),('accessories','acc',acc),('headwear','head',head)]:
 w,h=110,144; out=Image.new('RGB',(w*len(ids),h*2),'#252120');d=ImageDraw.Draw(out)
 for row,view in enumerate(['front','rear']):
  for i,id in enumerate(ids):
   f=P/(view+('-' if group=='hf' else '-'+group+'-')+id+'.png');im=Image.open(f).convert('RGB').crop((20,4,68,60)).resize((100,116),Image.Resampling.NEAREST);x=i*w;y=row*h;out.paste(im,(x,y+5));d.text((x+1,y+124),id+' / '+view,fill='white')
 out.save(R/('gate-front-identity-'+title+'.jpg'),quality=93)
