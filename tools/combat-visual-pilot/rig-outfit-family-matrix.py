"""Bake only missing named-character body-kit variants, retaining exact native family poses.
Existing generic blue and red bodies are never replaced. Reuses all approved source parts and
robe construction; no distinct new illustrations, only deterministic pose re-composition.
"""
from pathlib import Path
import importlib.util,sys
from PIL import Image,ImageDraw
P=Path(__file__).parent;ART=P.parent.parent/'www/art';OUT=ART/'combat'
def imp(name):
 spec=importlib.util.spec_from_file_location(name,P/f'rig-{name}.py');m=importlib.util.module_from_spec(spec);spec.loader.exec_module(m);return m
L=imp('kit-levy');H=imp('directional');R=imp('ranged');M=imp('melee-families');N=imp('line-families');S=imp('special-families');RO=imp('outfit-robe');I=imp('identity-masks');I.CLOTH.add('robeSkirt')
# Base source body type; native pose and actual weapon art remain those of the original family module.
F={}
for w in ('bow','crossbow','staff','wand'):F['ranged-'+w]=(R.D,R.pose,w,'light')
for w in ('dagger','axe','hammer'):F['melee-'+w]=(M.D if w=='dagger' else M.H,M.pose,w,'light' if w=='dagger' else 'heavy')
for w in ('rapier','halberd','glaive'):F['line-'+w]=(N.D if w=='rapier' else N.H,N.pose,w,'light' if w=='rapier' else 'heavy')
for w in ('fan','whip','knives'):F[('ranged-' if w=='knives' else 'melee-')+w]=(S.D,S.pose,w,'light')
ALL=[(family,kit) for family,(_,_,_,base) in F.items() for kit in ('light','heavy','robe') if kit!=base and not(kit=='robe' and family=='ranged-staff')]
assert len(ALL)==25
BODY=('head','torso','cape','arm1','fore1','arm2','fore2','thigh1','shin1','thigh2','shin2','helmet','shield','sash')
realDraw=ImageDraw.Draw

def swap_body(D,kit):
 src=H if kit=='heavy' else L.D
 for v in ('front','rear'):
  for n in BODY:
   if n in src.PART[v] and n in src.ANCHORS[v]:D.PART[v][n]=src.PART[v][n];D.ANCHORS[v][n]=src.ANCHORS[v][n]
 if kit=='robe':RO.install(D)

def render(name,pose,w,mask=False):
 for view in ('front','rear'):
  out=Image.new('RGB' if mask else 'RGBA',(384,1056));k=0
  for action,n in [('idle',12),('walk',16),('attack',16)]:
   for i in range(n):
    frame=pose(i/(n-1 if action=='attack' else n),action,view,'red',w)
    if mask:
     black=Image.new('RGBA',frame.size,(0,0,0,255));black.alpha_composite(frame);frame=black.convert('RGB')
    frame=frame.resize((96,96),Image.Resampling.LANCZOS)
    if not mask:
     a=frame.getchannel('A');a.paste(0,(0,0,96,1));a.paste(0,(0,95,96,96));a.paste(0,(0,0,1,96));a.paste(0,(95,0,96,96));frame.putalpha(a)
    out.paste(frame,(k%4*96,k//4*96));k+=1
  out.save(OUT/(f'identity-{name}-{view}.png' if mask else f'{name}-{view}-red.png'),optimize=True)

def bake(family,kit):
 D,pose,w,_=F[family];name=kit+'-'+family
 oldPart={v:dict(D.PART[v]) for v in ('front','rear')};oldAnch={v:dict(D.ANCHORS[v]) for v in ('front','rear')};oldPiece=D.piece;oldTint=D.tint
 try:
  swap_body(D,kit);render(name,pose,w);I.attach(D);ImageDraw.Draw=I.BlackDraw;render(name,pose,w,True);print(name,flush=True)
 finally:
  ImageDraw.Draw=realDraw;D.piece=oldPiece;D.tint=oldTint;D.PART=oldPart;D.ANCHORS=oldAnch
if __name__=='__main__':
 # Optional independent partition for parallel builds; default rebuilds all 25.
 if len(sys.argv)>1:
  part,total=map(int,sys.argv[1:3]);todo=ALL[part::total]
 else:todo=ALL
 for family,kit in todo:bake(family,kit)
