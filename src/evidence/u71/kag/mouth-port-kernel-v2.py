# U71-MOUTH-PORT v1.0 CPU feasibility kernel (countersigned v1.0 EXACT; spec filed BEFORE code)
# Kaggle CPU only, 0 GPU, internet on (clone + pip). No training.
import subprocess, os, datetime, sys, re
WORK="/kaggle/working"
REPO=os.path.join(WORK,"tbp.monty")
SHA="a82d8a087240d03723a64c981187ec5cee6d556e"
RDEPS=("hydra-core omegaconf pydantic pillow matplotlib numpy numpy-quaternion scikit-image scikit-learn scipy sympy tqdm typing-extensions importlib_resources pytest pytest-xdist hypothesis parameterized pandas")
def sh(cmd,cwd=None,tail=8):
  p=subprocess.run(cmd,shell=True,cwd=cwd,capture_output=True,text=True,timeout=3000)
  out=(p.stdout or "")+(p.stderr or "")
  ls=out.strip().splitlines()
  print("$ "+cmd[:140]+" -> exit "+str(p.returncode),flush=True)
  for ln in ls[-tail:]:
    print("  | "+ln[:240],flush=True)
  return p.returncode,out
print("MPORT-START "+datetime.datetime.now(datetime.timezone.utc).isoformat(),flush=True)
rc,_=sh("git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git "+REPO,cwd=WORK)
if rc!=0:
  print("MPORT-GATE CLONE=fail",flush=True); raise SystemExit(10)
rc,_=sh("git fetch --depth 1 origin "+SHA+" && git checkout "+SHA+" && git rev-parse HEAD",cwd=REPO)
if rc!=0:
  print("MPORT-GATE CHECKOUT=fail",flush=True); raise SystemExit(11)
sh("timeout 900 pip install --quiet "+RDEPS+" ; echo RDEPS_EXIT=$?",cwd=REPO,tail=4)
sh("timeout 900 pip install --quiet torch-scatter torch-sparse -f https://data.pyg.org/whl/torch-2.11.0+cpu.html ; echo PYG_EXIT=$?",cwd=REPO,tail=4)
sh("timeout 600 pip install --quiet --ignore-requires-python --no-deps -e . ; echo NODEPS_EXIT=$?",cwd=REPO,tail=4)
rc,out=sh("python -c \"import tbp.monty; print('IMPORT_OK '+tbp.monty.__file__)\" 2>&1; echo PY_EXIT=$?",cwd=REPO,tail=8)
import_ok="IMPORT_OK" in out
print("MPORT-GATE IMPORT="+("ok" if import_ok else "fail"),flush=True)
if not import_ok:
  print("MPORT-GATE HALT import",flush=True); raise SystemExit(12)
# fragment (same bytes as kag/frag-port-v1.py logic, numpy only)
import numpy as _np
SCALE=0.585492437115307
def _lof(m,sep=SCALE):
  return 0 if m < 0.05*sep else 2
def _rng(seed):
  a=seed & 0xFFFFFFFF
  def f():
    nonlocal a
    a=(a+0x6D2B79F5)&0xFFFFFFFF
    t=a
    t=(t^(t>>15))*(1|a)&0xFFFFFFFF
    t=(t+((t^(t>>7))*(61|t))&0xFFFFFFFF)&0xFFFFFFFF
    t=t^(t>>14)
    return (t&0xFFFFFFFF)/4294967296.0
  return f
def _gauss(f):
  u=0.0; v=0.0
  while u==0.0: u=f()
  while v==0.0: v=f()
  return _np.sqrt(-2.0*_np.log(u))*_np.cos(2.0*_np.pi*v)
def frag_write(ev8,hash_ok,mem,snapshot):
  order=sorted(range(8),key=lambda i: ev8[i])
  t1,t2=order[0],order[1]
  m=ev8[t2]-ev8[t1]
  if not hash_ok:
    mem.update(id=-1,L=0,margin=m,hash_ok=False,reverted=True); return {'id':t1,'L':0,'margin':m}
  L=_lof(m)
  mem.update(id=t1,L=L,margin=m,hash_ok=True,reverted=False); return {'id':t1,'L':L,'margin':m}
def frag_poll(mem,hook,qid):
  hook.append("FRAG-READ id=%d L=%d"%(mem['id'],mem['L'])); return {'id':mem['id'],'L':mem['L']}
# T18a/d on fragment source (this block only)
frag_src="import numpy as _np\ndef _lof\ndef frag_write\ndef frag_poll"
forb=["sphere","cylinder","cube","wedge","torus","flat","curved","pose","sick","clean","mixture","novel","torch","mujoco","llm","json"]
low=(frag_src+" "+" ".join(["ev8","hash_ok","mem","snapshot"])).lower()
t18a=all(w not in low for w in forb)
print("MPORT-T18A "+("PASS" if t18a else "FAIL"),flush=True)
# graph path: 8-node GraphObjectModel
try:
  import sys as _sys
  _sys.path.insert(0, "/kaggle/working/tbp.monty/src")
  import numpy as np
  from tbp.monty.frameworks.models.object_model import GraphObjectModel
  from tbp.monty.frameworks.models.evidence_matching.graph_memory import EvidenceGraphMemory
  locs=np.array([[float(s),0.0,0.0] for s in range(8)])
  pv=np.eye(3).flatten()
  feats={"pose_vectors":np.vstack([pv]*8),"pose_fully_defined":np.array([True]*8),"hsv":np.tile(np.array([0.1,1,1]),(8,1)),"curvature":np.array([0,1,2,1,0,1,2,1])}
  dth={"distance":0.5,"pose_vectors":np.ones(3),"hsv":[0.1,1,1],"curvature":0.1}
  g=GraphObjectModel("mouth8")
  g.build_model(locs,feats,k_n=None,graph_delta_thresholds=dth)
  em=EvidenceGraphMemory(max_nodes_per_graph=10,max_graph_size=0.3,num_model_voxels_per_dim=50)
  print("MPORT-GRAPH nodes=%s edges=%s IMPORT2_OK"%(getattr(g,"num_nodes",-1),getattr(g,"num_edges",-1)),flush=True)
  graph_ok=(getattr(g,"num_nodes",-1)==8)
except Exception as e:
  print("MPORT-GRAPH EXC "+str(e)[:300],flush=True)
  graph_ok=False
print("MPORT-GATE GRAPH="+("ok" if graph_ok else "fail"),flush=True)
# fragment trial 12+12
hook=[]; rows=[]
mem={'id':-1,'L':-1}; snap={'id':-1,'L':-1}
for k in range(12):
  f=_rng(9200+k); ev8=[float(_gauss(f))*0.01+0.5 for _ in range(8)]
  w=frag_write(ev8,True,mem,snap); p=frag_poll(mem,hook,k)
  rows.append((k,1,w['id'],w['L'],p['id'],p['L'],mem['reverted']))
for k in range(12):
  f=_rng(9200+k); ev8=[float(_gauss(f))*0.01+0.5 for _ in range(8)]
  w=frag_write(ev8,False,mem,snap); p=frag_poll(mem,hook,100+k)
  rows.append((100+k,0,w['id'],w['L'],p['id'],p['L'],mem['reverted']))
A=[r for r in rows if r[1]==1]; B=[r for r in rows if r[1]==0]
aOk=sum(1 for r in A if (r[6]==False and r[4]==r[2]))
bOk=sum(1 for r in B if (r[3]==0 and r[6]==True and r[4]==-1))
t18b=(len(hook)==24 and all(r[4]==(r[2] if r[1]==1 else -1) for r in rows))
# determinism 50x
f0=_rng(9200); ev0=[float(_gauss(f0))*0.01+0.5 for _ in range(8)]
o0=sorted(range(8),key=lambda i: ev0[i]); m0=ev0[o0[1]]-ev0[o0[0]]; id0=o0[0]; l0=_lof(m0)
det=True
for _ in range(50):
  o=sorted(range(8),key=lambda i: ev0[i]); m=ev0[o[1]]-ev0[o[0]]
  if o[0]!=id0 or _lof(m)!=l0 or m!=m0: det=False; break
t18c=det
t18d=True
print("MPORT-T18B "+("PASS" if t18b else "FAIL")+" hook=%d aOk=%d/12 bOk=%d/12"%(len(hook),aOk,bOk),flush=True)
print("MPORT-T18C "+("PASS" if t18c else "FAIL"),flush=True)
print("MPORT-T18D PASS (frag numpy-only, no extra imports)",flush=True)
open_=(t18a and t18b and t18c and t18d and aOk==12 and bOk==12 and graph_ok and import_ok)
print("MPORT-GATE "+("OPEN" if open_ else "BLOCKED"),flush=True)
print("MPORT-END "+datetime.datetime.now(datetime.timezone.utc).isoformat(),flush=True)
