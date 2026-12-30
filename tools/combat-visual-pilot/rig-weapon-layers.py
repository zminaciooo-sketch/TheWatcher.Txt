"""Reusable weaponless body + foreground alpha + native grip/tip coordinates for exact item art.
Three sword/polearm native families, all three current body kits; no per-relic atlas duplication.
Existing approved source art/poses remain unchanged. Output metadata is embedded into combat2d.js.
"""
from pathlib import Path
import importlib.util,json,math,sys
from PIL import Image,ImageDraw
import numpy as np
P=Path(__file__).parent;ART=P.parent.parent/'www/art';OUT=ART/'combat'
def imp(name):
 spec=importlib.util.spec_from_file_location(name,P/f'rig-{name}.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
D=imp('directional');L=imp('kit-levy');W=imp('weapon-family');RO=imp('outfit-robe');MAT=imp('outfit-family-matrix');I=imp('identity-masks');I.CLOTH.add('robeSkirt')
# Exact existing item icon coordinates, hand/shaft grip and distal tip in the original 256px illustrations.
ITEMS={'saber':['sword',45,211,235,12],'longsword':['sword',42,214,238,11],'oathkeeper':['sword',47,213,239,11],'windreaver':['sword',47,214,242,11],
 'worldsedge':['sword',40,211,239,12],'skysplitter':['sword',43,217,243,11],
 'spear':['spear',110,148,234,11],'gatefang':['spear',109,145,245,11],'prayerspear':['spear',110,145,245,11],
 'glaive':['glaive',101,166,235,11],'stairbrand':['glaive',102,160,243,10],
 'bow':['bow',109,129,236,10,19,245],'heartstring':['bow',105,134,235,12,17,245]}
F=[('directional','sword',D,D.pose,True),('levy-sword','sword',L.D,lambda *a:L.pose(*a,'sword'),True),('robe-sword','sword',RO.L.D,RO.F['robe-sword'],False),
 ('spear','spear',W.D,W.pose,True),('levy-spear','spear',L.W.D,lambda *a:L.pose(*a,'spear'),True),('robe-spear','spear',RO.L.W.D,RO.F['robe-spear'],False)]
# Glaive native motion uses heavy module; all kits share the exact same weapon part and view anchors.
G=imp('line-families');F.append(('line-glaive','glaive',G.H,lambda *a:G.pose(*a,'glaive'),False))
G2=imp('line-families');MAT.swap_body(G2.H,'light');F.append(('light-line-glaive','glaive',G2.H,lambda *a:G2.pose(*a,'glaive'),False))
G3=imp('line-families');MAT.swap_body(G3.H,'robe');F.append(('robe-line-glaive','glaive',G3.H,lambda *a:G3.pose(*a,'glaive'),False))
B=imp('ranged');F.append(('ranged-bow','bow',B.D,lambda *a:B.pose(*a,'bow'),False))
B2=imp('ranged');MAT.swap_body(B2.D,'heavy');F.append(('heavy-ranged-bow','bow',B2.D,lambda *a:B2.pose(*a,'bow'),False))
B3=imp('ranged');MAT.swap_body(B3.D,'robe');F.append(('robe-ranged-bow','bow',B3.D,lambda *a:B3.pose(*a,'bow'),False))

def sample(D,pose,w,view,action,t,mask=False):
 old=D.piece;oldDraw=ImageDraw.Draw;fg=Image.new('RGBA',(D.N,D.N));anchors=[];after=False;body=None
 def piece(im,v,name,x,y,palette=None):
  nonlocal after,body
  body=im
  if name==w:
   assert not anchors,(w,view,action,t);anchors.extend([round(z*96/D.N,4) for z in (*x,*y)]);after=True;return
  old(im,v,name,x,y,palette)
  if after and not mask:old(fg,v,name,x,y,palette)
 # Bowstring/arrow are direct draw calls after the actual bow part. Preserve them in the
 # weaponless body and in the foreground coverage, so replacement bow cannot erase them.
 class PairDraw:
  def __init__(self,a,b):self.a=a;self.b=b
  def __getattr__(self,n):
   def call(*args,**kw):
    out=getattr(self.a,n)(*args,**kw);getattr(self.b,n)(*args,**kw);return out
   return call
 def directDraw(im,*args,**kw):
  if mask:return I.BlackDraw(im,*args,**kw)
  draw=oldDraw(im,*args,**kw)
  return PairDraw(draw,oldDraw(fg,*args,**kw)) if after and im is body else draw
 D.piece=piece
 if w=='bow':ImageDraw.Draw=directDraw
 try:frame=pose(t,action,view,'red')
 finally:D.piece=old;ImageDraw.Draw=oldDraw
 assert anchors,(w,view,action,t)
 return frame,fg,anchors

def down(frame,two):
 if two:frame=frame.resize((160,160),Image.Resampling.LANCZOS)
 return frame.resize((96,96),Image.Resampling.LANCZOS)
def gutter(im):
 a=im.getchannel('A');a.paste(0,(0,0,96,1));a.paste(0,(0,95,96,96));a.paste(0,(0,0,1,96));a.paste(0,(95,0,96,96));im.putalpha(a);return im

def render(name,w,D,pose,two,mask=False):
 metadata={}
 for view in ('front','rear'):
  atlas=Image.new('RGB' if mask else 'RGBA',(384,1056));occlusion=Image.new('RGBA',(384,1056));k=0;metadata[view]=[]
  for action,n in [('idle',12),('walk',16),('attack',16)]:
   for i in range(n):
    frame,fg,at=sample(D,pose,w,view,action,i/(n-1 if action=='attack' else n),mask)
    metadata[view].append(at);x,y=k%4*96,k//4*96
    if mask:
     black=Image.new('RGBA',frame.size,(0,0,0,255));black.alpha_composite(frame);frame=down(black.convert('RGB'),two)
    else:
     frame=gutter(down(frame,two));fa=down(fg,two).getchannel('A');fg=Image.new('RGBA',(96,96),(0,0,0,0));fg.putalpha(fa);fg=gutter(fg);occlusion.paste(fg,(x,y))
    atlas.paste(frame,(x,y));k+=1
  atlas.save(OUT/(f'identity-no-weapon-{name}-{view}.png' if mask else f'no-weapon-{name}-{view}-red.png'),optimize=True)
  if not mask and w!='sword':occlusion.save(OUT/f'weapon-foreground-{name}-{view}.png',optimize=True)
 return metadata
if __name__=='__main__':
 anchors={}
 subset=sys.argv[1:]
 if subset and (P/'weapon-layer-layout.json').exists():anchors=json.loads((P/'weapon-layer-layout.json').read_text())['positions']
 for name,w,D,pose,two in F:
  if subset and w not in subset:continue
  at=render(name,w,D,pose,two);assert w not in anchors or anchors[w]==at,(w,name);anchors[w]=at
  original=D.tint;I.attach(D);mt=render(name,w,D,pose,two,True);assert mt==at;D.tint=original
  print(name,flush=True)
 meta={'items':ITEMS,'positions':anchors}
 (P/'weapon-layer-layout.json').write_text(json.dumps(meta,separators=(',',':'))+'\n')
 print('Shared pose metadata and weaponless layers ready.')
