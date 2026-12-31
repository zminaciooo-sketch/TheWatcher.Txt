"""Rebuild CC0 one-shots from the exact licensed source files (see manifest.json).
Set --source-dir to the directory containing the extracted original archives and
Kenney mirror files; no music is used. Requires numpy, ffmpeg and ffprobe."""
import argparse,hashlib,json,math,subprocess
from pathlib import Path
import numpy as np
P=argparse.ArgumentParser();P.add_argument('--source-dir',type=Path,required=True);P.add_argument('--expand-only',action='store_true');P.add_argument('--settlements-only',action='store_true');P.add_argument('--rally-only',action='store_true');a=P.parse_args()
root=a.source_dir; out=Path(__file__).resolve().parents[2]/'www/snd'
out.mkdir(parents=True,exist_ok=True)
sr=32000
PACK={
 'rpg':('oga-rpg-pack/RPG Sound Pack','artisticdude','https://opengameart.org/content/rpg-sound-pack','https://opengameart.org/sites/default/files/rpg_sound_pack.zip'),
 'battle':('oga-battle/battle_sound_effects','artisticdude','https://opengameart.org/content/battle-sound-effects','https://opengameart.org/sites/default/files/battle_sound_effects_0.zip'),
 'male':('voice-clip-pack-male-adventurer-rpg/RPG Male Adventurer','wolfwoot','https://opengameart.org/content/voice-clip-pack-male-adventurer-rpg','https://opengameart.org/sites/default/files/RPG%20Male%20Adventurer.zip'),
 'female':('female-rpg-voice-starter-pack','cicifyre','https://opengameart.org/content/female-rpg-voice-starter-pack','https://opengameart.org/sites/default/files/RPG%20Voice%20Starter%20Pack.zip'),
}
FS={
 'horn':('adharca','https://freesound.org/people/adharca/sounds/539956/','https://cdn.freesound.org/previews/539/539956_4366671-hq.mp3'),
 'fire':('hnhnh','https://freesound.org/people/hnhnh/sounds/244926/','https://cdn.freesound.org/previews/244/244926_3983630-hq.mp3')}
idx={} if a.rally_only else {s['id']:s for s in json.loads((root/'index.json').read_text())['sounds']}
sources={};cache={}
def load(key):
 if key in cache:return cache[key]
 pack,name=key.split(':',1)
 if pack=='k':
  v=idx[name];assert v['license']=='CC0-1.0';p=root/'kenney'/(name+'.ogg');src={'author':'Kenney','page':v['source'],'download':v['download_url_ogg'],'source_file':v['file_ogg']}
  assert hashlib.sha256(p.read_bytes()).hexdigest()==v['sha256_ogg']
 elif pack=='fs':
  author,page,download=FS[name];p=root/'freesound'/(name+'.mp3');src={'author':author,'page':page,'download':download,'source_file':name+'.mp3 (public HQ preview)'}
 else:
  base,author,page,download=PACK[pack];p=root/base/name
  if not p.exists() and pack=='female':
   hits=list((root/base).rglob(name));assert len(hits)==1,(name,hits);p=hits[0]
  src={'author':author,'page':page,'download':download,'source_file':str(p.relative_to(root))}
 raw=subprocess.check_output(['ffmpeg','-v','error','-i',str(p),'-f','f32le','-ac','1','-ar',str(sr),'-'])
 x=np.frombuffer(raw,dtype='<f4').copy();x-=x.mean()
 assert np.isfinite(x).all() and np.max(np.abs(x))>.005,key
 peak=np.max(np.abs(x));nz=np.flatnonzero(np.abs(x)>max(peak*.018,.001))
 x=x[max(0,nz[0]-int(sr*.012)):min(len(x),nz[-1]+int(sr*.055)+1)]
 x=x/np.max(np.abs(x))
 src.update({'license':'CC0-1.0','sha256':hashlib.sha256(p.read_bytes()).hexdigest()});sources[key]=src;cache[key]=x;return x
def resample(x,rate):return np.interp(np.arange(int(len(x)/rate))*rate,np.arange(len(x)),x).astype(np.float32)
# layer = source, amplitude, start seconds, playback rate, reverse
def L(key,g=1,t=0,p=1,r=False):return [key,g,t,p,r]
def R(name):return 'rpg:'+name+'.wav'
def B(name):return 'battle:'+name+'.wav'
def K(name):return 'k:'+name
def M(name):return 'male:'+name+'.wav'
def F(name):return 'female:'+name
D={}
def add(name,*layers):D[name]=layers
# Per-weapon foils and impact variants. No recordings of actual violence.
add('sword-1',L(B('swish_2'),.85),L(K('impact-sounds_impactMetal_medium_001'),.8,.075))
add('sword-2',L(B('swish_3'),.85),L(K('impact-sounds_impactMetal_light_000'),.8,.075))
add('dagger-1',L(R('battle/swing2'),.8,0,1.3),L(K('rpg-audio_knifeSlice'),.9,.04,1.12))
add('dagger-2',L(B('swish_4'),.8,0,1.3),L(K('rpg-audio_knifeSlice2'),.85,.04,1.17))
add('spear-1',L(B('swish_3'),1,0,1.18),L(K('impact-sounds_impactWood_medium_001'),.7,.07,1.15))
add('spear-2',L(R('battle/swing3'),1,0,1.1),L(K('impact-sounds_impactMetal_light_000'),.58,.075))
add('hammer-1',L(B('swish_2'),.5,0,.68),L(K('impact-sounds_impactMetal_heavy_002'),.9,.10,.75),L(K('impact-sounds_impactPunch_heavy_001'),.7,.095,.8))
add('hammer-2',L(R('battle/swing'),.45,0,.8),L(K('impact-sounds_impactWood_heavy_000'),1,.09,.75))
add('axe-1',L(B('swish_4'),.8,0,.78),L(K('rpg-audio_chop'),1,.09,.85))
add('axe-2',L(R('battle/swing3'),.7,0,.78),L(K('impact-sounds_impactPlate_medium_000'),1,.11))
add('whip-1',L(B('swish_4'),1,0,1.25),L(R('battle/sword-unsheathe2'),.65,.03,1.35))
add('fan-1',L(R('battle/swing2'),1,0,1.24),L(K('rpg-audio_cloth1'),.5,.04,1.2))
# Gate attack cues are swing-only; impact plays on actual successful damage.
add('sword-swing-1',L(B('swish_2'),1))
add('sword-swing-2',L(B('swish_3'),1))
add('dagger-swing-1',L(R('battle/swing2'),1,0,1.3))
add('spear-swing-1',L(R('battle/swing3'),1,0,1.1))
add('heavy-swing-1',L(B('swish_2'),1,0,.68))
add('axe-swing-1',L(B('swish_4'),1,0,.78))
add('bow-1',L(B('Bow'),1))
add('bow-2',L(B('Bow'),1,0,.9))
add('crossbow-1',L(K('rpg-audio_metalLatch'),.7),L(B('Bow'),1,.035,1.16))
add('knife-throw-1',L(R('battle/swing3'),.95,0,1.5),L(K('rpg-audio_drawKnife1'),.4,.02,1.45))
add('sling-1',L(B('swish_3'),1,0,1.12),L(K('impact-sounds_impactWood_medium_001'),.5,.06,1.45))
add('staff-1',L(R('battle/magic1'),1,0,.83))
add('wand-1',L(R('battle/spell'),1,0,1.15))
add('thud-1',L(K('impact-sounds_impactPunch_heavy_001'),1,0,.85))
add('thud-2',L(K('impact-sounds_impactSoft_heavy_001'),1,0,.8))
add('maul-1',L(K('impact-sounds_impactPunch_medium_002'),1,0,.8))
add('fall-1',L(K('impact-sounds_impactSoft_medium_002'),1,0,.9))
add('fall-2',L(K('impact-sounds_impactSoft_heavy_001'),1,0,.94))
# Eight spell families, physical texture and fantasy short one-shots.
add('fire-1',L('fs:fire',.95,0,1.3),L(R('battle/magic1'),.25,.04,.85),L(K('impact-sounds_impactPunch_heavy_001'),.25,.11,.85))
add('light-1',L(K('digital-audio_zap1'),.65,0,1.18),L(K('impact-sounds_impactGlass_medium_001'),.85,.02,1.1))
add('wind-1',L(B('swish_2'),.75,0,.75),L(B('swish_4'),.8,.14,.95))
add('div-1',L(K('impact-sounds_impactBell_heavy_001'),.9,0,1.05),L(R('battle/spell'),.35,.04,.82))
add('ice-1',L(K('impact-sounds_impactGlass_light_000'),.9,0,.8),L(K('impact-sounds_impactGlass_medium_001'),.8,.067,1.1),L(R('battle/spell'),.25,.04,1.25))
add('steel-1',L(R('battle/sword-unsheathe3'),.65),L(K('impact-sounds_impactMetal_heavy_002'),1,.12))
add('poison-1',L(R('inventory/bubble'),.95,0,.75),L(R('inventory/bubble2'),.85,.10,.9),L(R('battle/magic1'),.30,.04,.75))
add('chaos-1',L(R('battle/magic1'),.75,0,.65,True),L(R('NPC/shade/shade3'),.65,.17,.82))
add('ward-1',L(R('battle/spell'),.55,0,.85),L(K('impact-sounds_impactBell_heavy_001'),.8,.03,1.35))
add('sig-area-1',L(K('impact-sounds_impactWood_heavy_000'),.9,.14,.7),L(R('battle/magic1'),.75,0,.75,True))
add('sig-rush-1',L(B('swish_2'),1,0,.6),L(K('impact-sounds_impactMetal_heavy_002'),.7,.14,.8))
add('sig-pull-1',L(R('NPC/shade/shade3'),.7,0,.7,True),L(R('battle/spell'),.5,.10,.67))
add('sig-mend-1',L(R('battle/spell'),.65),L(K('impact-sounds_impactBell_heavy_001'),.5,.12,.8))
# Creatures, footsteps, and physical UI feedback.
add('monster-1',L(R('NPC/gutteral beast/mnstr2'),1,0,1.03))
add('monster-2',L(R('NPC/gutteral beast/mnstr6'),1,0,.96))
add('brute-1',L(R('NPC/ogre/ogre2'),1,0,.88))
add('shade-1',L(R('NPC/shade/shade4'),1,0,.9))
add('step-1',L(K('impact-sounds_footstep_grass_001'),1))
add('step-2',L(K('impact-sounds_footstep_grass_003'),1))
add('stone-step-1',L(K('impact-sounds_footstep_concrete_001'),1))
add('stone-step-2',L(K('impact-sounds_footstep_concrete_003'),1))
add('page-1',L(K('rpg-audio_bookFlip1'),1))
add('page-2',L(K('rpg-audio_bookFlip2'),1))
add('coin-1',L(K('rpg-audio_handleCoins'),1))
add('coin-2',L(K('rpg-audio_handleCoins2'),1))
add('tap-1',L(K('interface-sounds_click_001'),1))
add('tap-2',L(K('interface-sounds_click_003'),1))
add('latch-1',L(K('rpg-audio_metalLatch'),1),L(K('rpg-audio_doorOpen_1'),.6,.06))
add('sys-1',L(K('interface-sounds_confirmation_001'),1))
add('bad-1',L(K('interface-sounds_error_003'),1))
add('death-1',L(K('impact-sounds_impactSoft_heavy_001'),.8,0,.7),L(K('impact-sounds_impactBell_heavy_001'),.6,.09,.65))
add('horn-1',L('fs:horn',1))
add('shard-1',L(K('interface-sounds_pluck_001'),1,0,1.25))
add('shard-2',L(K('interface-sounds_glass_002'),.9,0,1.28))
add('reward-1',L(K('impact-sounds_impactBell_heavy_001'),.82,0,1.35),L(K('interface-sounds_confirmation_001'),.4,.08))
add('male-hurt-1',L(M('hurt0'),1))
add('male-hurt-2',L(M('hurt3'),1))
add('male-effort-1',L(M('attack1'),1))
add('male-effort-2',L(M('attack3'),1))
# Non-verbal character voice, three timbres from the female source.
add('female-hurt-1',L(F('RPG Voice Starter Pack/Type 1/damaged1.wav'),1))
add('female-hurt-2',L(F('RPG Voice Starter Pack/Type 2/damaged2.wav'),1))
add('female-effort-1',L(F('RPG Voice Starter Pack/Type 1/attack1.wav'),1))
add('female-effort-2',L(F('RPG Voice Starter Pack/Type 3/attack2.wav'),1))
from expansion import expand
old_names=set(D)
expand(D,L,R,B,K,M,F)
from settlements import settlements
prior_names=set(D)
settlements(D,L,R,B,K)
settlement_names=set(D)-prior_names
from rally import rally
prior_rally=set(D)
rally(D,L,R)
rally_names=set(D)-prior_rally
previous=json.loads((out/'provenance.json').read_text()) if a.expand_only or a.settlements_only or a.rally_only else {'sources':{},'clips':{}}
manifest=dict(previous['clips'])
for name,layers in D.items():
 if a.rally_only and name not in rally_names:continue
 if a.settlements_only and name not in settlement_names:continue
 if a.expand_only and (name in old_names or name in settlement_names or name in rally_names):continue
 samples=[]
 for key,g,t,p,rev in layers:
  x=resample(load(key),p);x=x[::-1].copy() if rev else x
  x=x[:int(sr*(2.45 if name=='horn-1' else 1.35))]
  fade=min(int(sr*.012),len(x)//4)
  if fade:x[:fade]*=np.linspace(0,1,fade);x[-fade:]*=np.linspace(1,0,fade)
  samples.append((int(t*sr),g*x))
 length=min(int(sr*(2.5 if name=='horn-1' else 1.6)),max(t+len(x) for t,x in samples));mix=np.zeros(length,np.float32)
 for t,x in samples:
  n=min(len(x),length-t)
  if n>0:mix[t:t+n]+=x[:n]
 mix*=.68/max(.001,np.max(np.abs(mix))); fade=min(int(sr*(.32 if name=='horn-1' else .17 if name=='fire-1' else .018)),len(mix)//4);mix[-fade:]*=np.linspace(1,0,fade)
 target=out/(name+'.ogg')
 subprocess.run(['ffmpeg','-y','-v','error','-f','f32le','-ar',str(sr),'-ac','1','-i','-','-c:a','libvorbis','-q:a','3',*(['-fflags','+bitexact'] if name in rally_names else []),str(target)],input=mix.tobytes(),check=True)
 manifest[name]={'file':target.name,'duration':round(length/sr,3),'bytes':target.stat().st_size,'sha256':hashlib.sha256(target.read_bytes()).hexdigest(),'layers':layers}
for key,value in sources.items():
 if key in previous['sources']:assert value['sha256']==previous['sources'][key]['sha256'],key
sources={**previous['sources'],**sources}
(out/'provenance.json').write_text(json.dumps({'version':1,'license':'CC0-1.0','sources':sources,'clips':manifest},indent=2)+'\n')
print(f'{len(manifest)} files, {sum(x["bytes"] for x in manifest.values())} bytes; {len(sources)} licensed inputs')
