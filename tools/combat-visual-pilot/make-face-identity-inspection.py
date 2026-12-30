#!/usr/bin/env python3
"""Enlarged crops from actual gate screenshots; head-only pixel comparison."""
from pathlib import Path
import json
from PIL import Image,ImageDraw
import numpy as np
R=Path(__file__).parent; P=R/'face-proof-crops'; result={}
groups={'face':['oval','sharp','round','square','long'],'eyes':['sharp','round','droopy','narrow','wide'],'brow':['straight','arched','thick','thin','slashed'],'mark':['none','scar','cheekscar','freckles','mole','tattoo','warpaint','rune','blush'],'beard':['none','stubble','mustache','goatee','full'],'ears':['human','elf','beast']}
for view in ['front','rear']:
 for group,ids in groups.items():
  b=np.asarray(Image.open(P/f'{view}-{group}-{ids[0]}.png').convert('RGB')).astype('int16'); result[view+'-'+group]={}
  for id in ids:
   a=np.asarray(Image.open(P/f'{view}-{group}-{id}.png').convert('RGB')).astype('int16');d=np.max(abs(a-b),axis=2)
   h=int((d[15:46,25:55]>6).sum()); body=int((d[46:80,25:55]>6).sum());peak=int(d[15:46,25:55].max());result[view+'-'+group][id]={'headPixelsChanged':h,'headPeakDelta':peak,'bodyPixelsChanged':body}
   expected=id!=ids[0] and (view=='front' or group=='ears')
   assert bool(h)==expected,(view,group,id,h); assert body==0,(view,group,id,body)
(R/'face-identity-pixel-qa.json').write_text(json.dumps(result,indent=2)+'\n')
for title,fields in [('facial-geometry',['face','eyes','brow']),('marks',['mark']),('beard-and-ears',['beard','ears'])]:
 entries=[(group,id) for group in fields for id in groups[group]]; cols=min(9,len(entries)); rows=(len(entries)+cols-1)//cols; w,h=110,144; out=Image.new('RGB',(w*cols,h*rows*2),'#252120');d=ImageDraw.Draw(out)
 for side,view in enumerate(['front','rear']):
  for i,(group,id) in enumerate(entries):
   im=Image.open(P/f'{view}-{group}-{id}.png').convert('RGB').crop((20,4,68,60)).resize((100,116),Image.Resampling.NEAREST);x=i%cols*w;y=(side*rows+i//cols)*h;out.paste(im,(x,y+5));d.text((x+1,y+124),id+' / '+view,fill='white')
 out.save(R/('gate-face-identity-'+title+'.jpg'),quality=93)
