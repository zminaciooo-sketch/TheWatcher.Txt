"""Original, reusable layered face marks. Supersampled vector painting preserves subtle alpha over any skin."""
from PIL import Image,ImageDraw,ImageFilter
from pathlib import Path
import math,random,sys
root=Path(sys.argv[1]); S=4; SIZE=512
def blank():return Image.new('RGBA',(SIZE*S,SIZE*S))
def points(seq):return [(round(x*S),round(y*S)) for x,y in seq]
def line(d,seq,fill,width):d.line(points(seq),fill=fill,width=max(1,round(width*S)),joint='curve')
def ellipse(d,box,fill):d.ellipse(tuple(round(v*S) for v in box),fill=fill)
def poly(d,seq,fill):d.polygon(points(seq),fill=fill)
for name in ['scar','cheekscar','freckles','mole','tattoo','warpaint','rune','blush']:
    im=blank();d=ImageDraw.Draw(im)
    if name in ('scar','cheekscar'):
        pts=[(300,192),(303,207),(307,224),(313,245),(318,260)] if name=='scar' else [(189,264),(201,274),(213,279),(222,288)]
        line(d,pts,(125,57,51,150),5)
        line(d,pts,(177,92,81,210),2.5)
        line(d,[(x+1.6,y-1) for x,y in pts],(255,217,185,140),1.2)
        for i in [1,2,3]:
            if i>=len(pts)-1:continue
            x,y=pts[i];line(d,[(x-3,y+1),(x+3,y-2)],(97,48,42,110),1.2)
    elif name=='freckles':
        rng=random.Random(437)
        for cx in (206,308):
            for i in range(23):
                x=rng.gauss(cx,12);y=rng.gauss(259,7)
                if abs(x-cx)>25 or not 245<y<281:continue
                r=rng.uniform(.8,2.0);ellipse(d,(x-r,y-r,x+r,y+r),(106,53,35,rng.randint(75,150)))
        for x,y in [(247,248),(260,250),(264,258)]:
            ellipse(d,(x-1.1,y-1.1,x+1.1,y+1.1),(117,63,38,95))
    elif name=='mole':
        ellipse(d,(301,287,307,293),(55,32,31,190));ellipse(d,(303,288,306,291),(43,27,25,220))
    elif name=='tattoo':
        # Stylized asymmetric three-point ink sigil under the eye.
        poly(d,[(191,248),(204,260),(215,248),(209,269),(204,279),(198,269)],(39,54,76,210))
        poly(d,[(202,263),(204,266),(206,263),(204,271)],(144,160,169,150))
        for x,y in [(190,254),(218,254)]:ellipse(d,(x-1.8,y-1.8,x+1.8,y+1.8),(39,54,76,200))
    elif name=='warpaint':
        for cx in (206,308):
            poly(d,[(cx-25,250),(cx+24,254),(cx+21,265),(cx+16,267),(cx-23,262)],(132,27,38,198))
            poly(d,[(cx-16,272),(cx+18,275),(cx+16,281),(cx-13,278)],(97,23,33,158))
            line(d,[(cx-20,252),(cx+14,256)],(201,66,61,125),1.7)
    elif name=='rune':
        line(d,[(257,168),(266,181),(257,195),(248,181),(257,168)],(89,48,86,180),3.7)
        line(d,[(257,168),(266,181),(257,195),(248,181),(257,168)],(218,160,109,220),1.5)
        ellipse(d,(254,178,260,184),(243,198,120,225))
    elif name=='blush':
        for cx in (208,306):
            ellipse(d,(cx-23,250,cx+23,272),(222,78,100,106))
        im=im.filter(ImageFilter.GaussianBlur(5*S))
    im=im.resize((SIZE,SIZE),Image.Resampling.LANCZOS)
    for sex in ('m','f'):
        path=root/f'www/art/part/v2/{sex}/mark/{name}.png'
        if path.exists():raise FileExistsError(path)
        path.parent.mkdir(parents=True,exist_ok=True);im.save(path,optimize=True)
