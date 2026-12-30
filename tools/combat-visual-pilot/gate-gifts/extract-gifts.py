"""Six original gate-card icons from one 3×2 source atlas. Reuse 13 existing skill assets in code."""
from pathlib import Path
from PIL import Image,ImageDraw
P=Path(__file__).parent
source=Image.open(P/'gift-source.png').convert('RGB');w,h=source.size
assert w%3==0 and h%2==0 and w//3==h//2
out=P.parents[2]/'www/art/gate';out.mkdir(parents=True,exist_ok=True)
keys=['gift-magnet','gift-multi','gift-vigor','pair-wheel','pair-winter','pair-bulwark']
gallery=Image.new('RGB',(480,330),'#171411');d=ImageDraw.Draw(gallery)
for i,key in enumerate(keys):
 c=i%3;r=i//3;cell=source.crop((c*w//3,r*h//2,(c+1)*w//3,(r+1)*h//2));im=cell.resize((256,256),Image.Resampling.LANCZOS);im.save(out/(key+'.png'),optimize=True)
 thumb=im.resize((128,128),Image.Resampling.LANCZOS);gallery.paste(thumb,(c*160+16,r*165+5));d.text((c*160+8,r*165+140),key,fill='#ead8b8')
gallery.save(P/'gift-qa.jpg',quality=93)
print('6 256px RGB icons written; original source unchanged')
