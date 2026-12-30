"""Generate dark-ground 256px signature icons from ordered painted motif atlases."""
import argparse, hashlib, json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
p=argparse.ArgumentParser()
p.add_argument('sheet',type=Path);p.add_argument('dest',type=Path)
p.add_argument('--cols',type=int,default=3);p.add_argument('--rows',type=int,default=4)
p.add_argument('--ids',nargs='+',required=True);p.add_argument('--colors',nargs='+',required=True)
p.add_argument('--gallery',type=Path,required=True);p.add_argument('--audit',type=Path,required=True)
p.add_argument('--clip-bottom',nargs='*',default=[],help='motif IDs where adjacent-row art intrudes; fade last 12%')
a=p.parse_args()
assert len(a.ids)==a.cols*a.rows==len(a.colors)
sheet=Image.open(a.sheet).convert('RGBA')
a.dest.mkdir(parents=True,exist_ok=True)
audit=[]; icons=[]
for i,name in enumerate(a.ids):
    col,row=i%a.cols,i//a.cols
    bounds=(round(col*sheet.width/a.cols),round(row*sheet.height/a.rows),round((col+1)*sheet.width/a.cols),round((row+1)*sheet.height/a.rows))
    cell=sheet.crop(bounds); z=np.array(cell,dtype=float);h,w=z.shape[:2];y,x=np.indices((h,w))
    edge=np.minimum.reduce([x,y,w-1-x,h-1-y]);fade=np.clip(edge/(min(w,h)*.055),0,1)
    # Fade barely visible broad matte/haze to unify the game background; preserve painted highlights.
    if name in a.clip_bottom:fade*=np.clip((h*.90-y)/(h*.03),0,1)
    al=z[:,:,3]/255
    z[:,:,3]*=fade*np.clip(al/.40,0,1)
    z[z[:,:,3]<2]=0
    im=Image.fromarray(np.uint8(np.clip(z+.5,0,255)));im.thumbnail((238,238),Image.Resampling.LANCZOS)
    color=np.array([int(a.colors[i].lstrip('#')[j:j+2],16) for j in (0,2,4)],dtype=float)
    y,x=np.indices((256,256));radius=np.sqrt(((x-127.5)/160)**2+((y-127.5)/160)**2)
    glow=np.clip(1-radius,0,1)**1.4
    rgb=np.array([11,9,16])[None,None,:]+glow[:,:,None]*(color*.16+np.array([9,7,10]))
    bg=Image.fromarray(np.uint8(np.clip(rgb,0,255))).convert('RGBA')
    base=bg.copy()
    bg.alpha_composite(im,((256-im.width)//2,(256-im.height)//2));bg=bg.convert('RGB')
    # Lift low-contrast motifs, not their dark background, until readable at 40px.
    if float((np.array(bg.resize((40,40),Image.Resampling.LANCZOS)).max(axis=2)>100).mean())<=.045:
        zz=np.array(im,dtype=float);zz[:,:,:3]=255*(zz[:,:,:3]/255)**.67
        im=Image.fromarray(np.uint8(np.clip(zz+.5,0,255)));bg=base
        bg.alpha_composite(im,((256-im.width)//2,(256-im.height)//2));bg=bg.convert('RGB')
    dest=a.dest/f'sig-{name}.png'
    if dest.exists():raise FileExistsError(dest)
    bg.save(dest,optimize=True)
    loaded=Image.open(dest);loaded.load();assert loaded.size==(256,256) and loaded.mode=='RGB'
    digest=hashlib.sha256(dest.read_bytes()).hexdigest();assert digest not in {r['sha256'] for r in audit}
    luminous=np.array(loaded.resize((40,40),Image.Resampling.LANCZOS)).max(axis=2)
    fraction=float((luminous>100).mean());assert fraction>.045, (name,fraction)
    audit.append({'id':name,'file':dest.name,'sha256':digest,'bytes':dest.stat().st_size,'size':[256,256],'bright_fraction_40px':round(fraction,3)})
    icons.append((name,loaded.copy()))
# Runtime-equivalent inspection sizes on the game's dark backing; no labels inside the actual icon.
g=Image.new('RGB',(960,a.rows*132+16),'#171416');d=ImageDraw.Draw(g)
for i,(name,im) in enumerate(icons):
    x=12+(i%a.cols)*316;y=12+(i//a.cols)*132
    d.rectangle((x,y,x+304,y+120),outline='#55463c')
    for s,off in [(80,10),(40,102)]:
        g.paste(im.resize((s,s),Image.Resampling.LANCZOS),(x+off,y+16))
        d.rectangle((x+off,y+16,x+off+s-1,y+15+s),outline='#9d9073')
    d.text((x+152,y+38),name,fill='#f3e7d5')
    d.text((x+152,y+56),'80 / 40 px',fill='#ac9b87')
a.gallery.parent.mkdir(parents=True,exist_ok=True);g.save(a.gallery,quality=92)
a.audit.write_text(json.dumps({'count':len(audit),'dimension_check':True,'all_unique':True,'icons':audit},indent=2)+'\n')
print(f'{len(audit)} exact 256×256 distinct icons; gallery: {a.gallery}')
