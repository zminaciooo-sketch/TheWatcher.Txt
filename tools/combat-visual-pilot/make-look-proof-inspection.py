"""Build visual contact sheets and compare actual stationary game capture pixels.
Run prove-identity-looks.js first. Crops are unaltered actual-game screenshots enlarged only for inspection.
"""
from pathlib import Path
from PIL import Image,ImageDraw
import numpy as np,json,itertools
p=Path(__file__).parent;z=p/'look-proof-crops';styles=['none','bob','long','wavy','ponytail','twin','braid','bun','mane','cascade'];out=Image.new('RGB',(len(styles)*126,315),'#322e29');g=ImageDraw.Draw(out);d={};pairwise={}
for row,view in enumerate(['front','rear']):
 frames={h:Image.open(z/f'{view}-{h}.png').convert('RGB') for h in styles};orig=np.array(frames['none']).astype(int)
 for i,h in enumerate(styles):
  src=frames[h];g.text((i*126+5,row*155+4),view+' '+h,fill='white');out.paste(src.resize((126,143),Image.Resampling.NEAREST),(i*126,row*155+18));d[f'{view}-{h}']=int(np.sum(np.max(np.abs(np.array(src).astype(int)-orig),axis=2)>12))
 pmin=min(int(np.sum(np.max(np.abs(np.array(frames[a]).astype(int)-np.array(frames[b]).astype(int)),axis=2)>12)) for a,b in itertools.combinations(styles,2));assert pmin>4;pairwise[view]=pmin
out.save(p/'gate-hairstyle-variants-inspection.jpg',quality=95)
out=Image.new('RGB',(504,310),'#322e29');g=ImageDraw.Draw(out);body=[]
for i,h in enumerate(['slight','towering']):
 src=Image.open(z/f'body-{h}.png').convert('RGB');body.append(np.array(src).astype(int));out.paste(src.resize((252,285),Image.Resampling.NEAREST),(i*252,25));g.text((i*252+7,6),h,fill='white')
out.save(p/'gate-body-proportions-inspection.jpg',quality=95)
bodyDiff=int(np.sum(np.max(np.abs(body[0]-body[1]),axis=2)>12));assert bodyDiff>4
assert all(v>=4 for k,v in d.items() if not k.endswith('none'));result={'different_pixels_vs_none':d,'minimum_pairwise_style_difference':pairwise,'body_difference':bodyDiff};print(result);(p/'identity-looks-pixel-qa.json').write_text(json.dumps(result,indent=2)+'\n')
