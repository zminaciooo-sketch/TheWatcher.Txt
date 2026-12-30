from PIL import Image, ImageDraw, ImageFont
import json, numpy as np, hashlib
from pathlib import Path
ROOT=Path(__file__).resolve().parent
OUT=ROOT.parents[2]/'www/art/tree'
OUT.mkdir(parents=True,exist_ok=True)
SOURCES=json.loads((ROOT/'sources.json').read_text())
steps=['t1','t2','t3','t4','t5','s1','s2','u']
names={
'command':['Sergeant','Drillmaster','Paymaster','Standard-bearer','Captain of hundreds','Field surgeon','Iron discipline','Grand Marshal'],
'trade':['Sharp eye','Haggler','Ledger','Caravan friend','Factor','Trusted customer','Silver tongue','Merchant Prince'],
'shadow':['Soft step','Knife work','Liar','Night eyes','Throat-cutter','Quick hands','Light feet','Unseen'],
'crown':["Steward's ear",'Banner','Tax rolls','Levy','Granaries','Presence','Household guard','Sovereign'],
'fellow':['Open hand','Shared fire','Shield-mate','Second wind','Band of five','Good word','Watchful friends','Sworn Company']}
canvas=Image.new('RGB',(960,570),'#171519'); draw=ImageDraw.Draw(canvas); report=[]
Y,X=np.mgrid[:256,:256]; radial=np.sqrt((X-127.5)**2+(Y-127.5)**2)
radialmask=np.clip((122-radial)/20,0,1)
for row,(key,v) in enumerate(SOURCES.items()):
 im=Image.open(ROOT/v['source']).convert('RGB'); w,h=im.size
 for i,step in enumerate(steps):
  col=i%4; r=i//4
  b=(round(col*w/4)+3,round(r*h/2)+3,round((col+1)*w/4)-3,round((r+1)*h/2)-3)
  crop=im.crop(b).resize((202,202),Image.Resampling.LANCZOS)
  arr=np.zeros((256,256,3),float); arr[27:229,27:229]=np.array(crop)
  # Blend the inset's dark edges into an untextured dark ground.
  edge=np.clip(np.minimum.reduce([X-27,228-X,Y-27,228-Y])/10,0,1)
  mask=np.minimum(edge,radialmask)[...,None]
  arr=np.uint8(np.clip(arr*mask+np.array([10,9,13])*(1-mask),0,255))
  icon=Image.fromarray(arr,'RGB'); path=OUT/f'{key}.{step}.png'; icon.save(path,optimize=True)
  metrics=np.asarray(icon); assert icon.size==(256,256)
  assert metrics[radial>123].max()<=13
  thumb=icon.resize((30,30),Image.Resampling.LANCZOS)
  contrast=int(np.asarray(thumb).max())-int(np.asarray(thumb).min())
  assert contrast>=80, (key,step,contrast)
  report.append({'file':path.name,'name':names[key][i],'source':v['source'],'crop':b,'sha256':hashlib.sha256(path.read_bytes()).hexdigest(),'thumbnail_contrast':contrast})
  x=i*120;y=row*114
  draw.ellipse((x+14,y+4,x+83,y+73),fill='#37343d')
  for size,px,py in [(66,x+16,y+6),(30,x+87,y+24)]:
   mask2=Image.new('L',(size,size)); ImageDraw.Draw(mask2).ellipse((0,0,size-1,size-1),fill=255)
   canvas.paste(icon.resize((size,size),Image.Resampling.LANCZOS),(px,py),mask2)
  draw.text((x+6,y+80),f'{key}.{step}',fill='#dcd7d0')
  draw.text((x+6,y+93),names[key][i][:19],fill='#b5aa9a')
assert len(report)==40 and len(set(x['sha256'] for x in report))==40
(ROOT/'qa.json').write_text(json.dumps({'count':len(report),'circle_safe':True,'ordered_slots':report},indent=2)+'\n')
canvas.save(ROOT/'review.jpg',quality=92)
