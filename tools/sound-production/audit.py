"""Decode the shipped sample pack; verify integrity, mono rate, level and duration."""
import json,subprocess,numpy as np,hashlib
from pathlib import Path
out=Path(__file__).resolve().parents[2]/'www/snd'
m=json.loads((out/'provenance.json').read_text())
assert set(json.loads((out/'manifest.json').read_text()))=={v['file'] for v in m['clips'].values()}
assert len({json.dumps(v['layers']) for v in m['clips'].values()})==len(m['clips'])
assert all(s['license']=='CC0-1.0' for s in m['sources'].values())
rows=[]
for id,c in m['clips'].items():
 p=out/c['file'];assert hashlib.sha256(p.read_bytes()).hexdigest()==c['sha256']
 metadata=json.loads(subprocess.check_output(['ffprobe','-v','error','-show_streams','-of','json',str(p)]))['streams'][0]
 assert metadata['sample_rate']=='32000' and metadata['channels']==1
 x=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-i',str(p),'-f','f32le','-ac','1','-ar','32000','-']),dtype='<f4')
 peak=float(np.max(np.abs(x)));rms=float(np.sqrt(np.mean(x*x)));seconds=len(x)/32000
 assert .01<rms and peak<.99 and np.isfinite(x).all() and seconds<=2.5
 rows.append({'clip':id,'peak':round(peak,3),'rms':round(rms,3),'decoded_seconds':round(seconds,3)})
(Path(__file__).parent/'level-audit.json').write_text(json.dumps(rows,indent=2)+'\n')
print(f'{len(rows)} clips verified; peak {min(x["peak"] for x in rows):.3f}–{max(x["peak"] for x in rows):.3f}; RMS {min(x["rms"] for x in rows):.3f}–{max(x["rms"] for x in rows):.3f}')
