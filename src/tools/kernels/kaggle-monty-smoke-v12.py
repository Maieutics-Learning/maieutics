# MONTY-OVERLAY SMOKE v1.2 (CPU, owner overlay lane). Fetches the trimmed tbp.monty copy from OUR repo (raw.githubusercontent, public, no auth; git-clone fallback), installs --no-deps, imports EvidenceGraphLM, runs ctor + 1 train + 1 infer. v11 died on uploads.dev 403 from Kaggle egress; v12 uses the repo lane pushed as e7153cf6.
import subprocess, os, json, time, datetime
import numpy as np
WORK='/kaggle/working'; OUT={'checks':{},'numbers':{}}
def check(name, ok, detail=''):
    OUT['checks'][name]={'ok':bool(ok),'detail':str(detail)[:300]}
    print(('PASS ' if ok else 'FAIL ')+name+(' | '+str(detail)[:160] if detail else ''), flush=True)
def sh(cmd, cwd=None, tail=2):
    p=subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=1500)
    out=(p.stdout or '')+(p.stderr or '')
    print('$ '+cmd[:110]+' -> exit '+str(p.returncode), flush=True)
    for ln in out.strip().splitlines()[-tail:]: print('  | '+ln[:200], flush=True)
    return p.returncode, out
print('SMOKEV12-START '+datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
ZIP_URL='https://raw.githubusercontent.com/Maieutics-Learning/maieutics/main/monty-maieutics/tbp-monty-v0580-src.zip'
ZIP_PATH=os.path.join(WORK,'tbp-monty-src.zip')
EXT_DIR=os.path.join(WORK,'tbp-monty-extracted')
_got=False
try:
    import urllib.request as _ur
    _ur.urlretrieve(ZIP_URL, ZIP_PATH)
    _got=os.path.exists(ZIP_PATH)
    check('fetch_zip', _got, 'raw-github bytes=%d'%os.path.getsize(ZIP_PATH) if _got else 'missing')
except Exception as _e:
    check('fetch_zip', False, 'raw fetch exception: '+str(_e)[:200])
if not _got:
    rc,_=sh('git clone --depth 1 https://github.com/Maieutics-Learning/maieutics.git our-repo', cwd=WORK)
    _zp=os.path.join(WORK,'our-repo','monty-maieutics','tbp-monty-v0580-src.zip')
    if rc==0 and os.path.exists(_zp):
        import shutil as _sh
        _sh.copyfile(_zp, ZIP_PATH)
        _got=True
    check('fetch_clone_fallback', _got, 'clone rc=%d got=%s'%(rc,_got))
try:
    import zipfile as _zf
    _names=None
    with _zf.ZipFile(ZIP_PATH) as _z:
        _names=_z.namelist()
        _z.extractall(EXT_DIR)
    check('unzip', bool(_names), 'entries=%d top=%s'%(len(_names) if _names else 0, (_names[0] if _names else 'none')))
except Exception as _e:
    check('unzip', False, 'unzip exception: '+str(_e)[:200])
PKGDIR=None
try:
    for _root,_dirs,_files in os.walk(EXT_DIR):
        if 'pyproject.toml' in _files and os.path.isdir(os.path.join(_root,'src','tbp','monty')):
            PKGDIR=_root
            break
    check('pkgdir', PKGDIR is not None, str(PKGDIR)[:160] if PKGDIR else 'pyproject+src/tbp/monty not found')
except Exception as _e:
    check('pkgdir', False, 'walk exception: '+str(_e)[:200])
RUNTIME_DEPS=('hydra-core omegaconf pydantic pandas pillow matplotlib numpy numpy-quaternion scikit-learn scikit-image scipy sympy tqdm typing-extensions importlib_resources pytest pytest-xdist hypothesis parameterized torch-geometric')
if PKGDIR:
    sh('timeout 1400 pip install --quiet '+RUNTIME_DEPS+' ; echo RDEPS_EXIT=$?', cwd=PKGDIR)
    sh('timeout 1400 pip install --quiet torch-scatter torch-sparse -f https://data.pyg.org/whl/torch-2.11.0+cpu.html ; echo PYG_EXIT=$?', cwd=PKGDIR)
    rc,_=sh('timeout 600 pip install --quiet --no-deps -e . ; echo NODEPS_EXIT=$?', cwd=PKGDIR)
    check('editable', rc==0, 'rc=%d'%rc)
try:
    import sys as _sp
    _sp.path.insert(0, os.path.join(PKGDIR,'src') if PKGDIR else '/kaggle/working')
    from tbp.monty.frameworks.models.evidence_matching.learning_module import EvidenceGraphLM
    from tbp.monty.context import RuntimeContext
    from tbp.monty.cmp import Message
    from tbp.monty.geometry import SurfacePoseVectors
    from tbp.monty.frameworks.experiments.mode import ExperimentMode
    check('monty_import', True, 'EvidenceGraphLM ok via our-repo copy')
    POSE=SurfacePoseVectors(np.array([[0,1,0],[1,0,0],[0,0,-1]]))
    SX={'S0':0.0,'S1':1.0,'S2':2.0}; TS=0.10
    def obs(sid, pt, bright, rawn):
        h0=0.25 if bright is None else max(0.0,min(1.0,(1.0+(bright-1.0)/4.0)))
        h1=0.25 if rawn is None else max(0.0,min(1.0,rawn/4.0))
        return Message(location=np.array([SX[sid],pt*TS,0.0]),
            morphological_features={'pose_vectors':POSE,'pose_fully_defined':True,'on_object':1},
            non_morphological_features={'hsv':[h0,h1,1],'principal_curvatures_log':[0.0,0.0]},
            confidence=1.0, pass_message=True, process_features_in_lm=True, sender_id='patch', sender_type='SM')
    def trial_obs_sparse(raw150):
        ch=list(raw150)
        m0=sum(ch[:8])/8.0 or 1.0; B0=m0/200.0
        rq=ch
        def bq(win, fn):
            o=[]
            for pt in range(150):
                w0=0 if pt-win+1<0 else pt-win+1; seg=ch[w0:pt+1]
                v=(min(seg) if fn=='min' else sum(seg)/len(seg))
                q=int(round(v/m0*50.0)); o.append(254 if q>=255 else (0 if q<0 else q))
            return o
        d=[rq,bq(8,'mean'),rq,bq(4,'mean'),rq,bq(2,'min')]
        msgs=[]
        for si,sid in enumerate(['S0','S1','S2']):
            rqd, bqd = d[si*2], d[si*2+1]
            for pt in range(150):
                b=None if bqd[pt]==255 else bqd[pt]/50.0
                r=rqd[pt]/200.0; rawn=r/max(B0,1e-12)
                msgs.append(obs(sid,pt,1.0,rawn))
        return msgs, len(msgs)
    try:
        lm=EvidenceGraphLM(max_match_distance=0.5,
            tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':[0.35,0.35]}},
            feature_weights={'patch':{'hsv':np.array([1,1,0]),'principal_curvatures_log':np.array([1,1])}},
            max_graph_size=20000, hypotheses_updater_args=dict(initial_possible_poses='informed'))
        check('lm_ctor', True, 'curv tol [0.35,0.35] w [1,1]')
    except Exception as _e:
        lm=EvidenceGraphLM(max_match_distance=0.5)
        check('lm_ctor', False, 'fallback hsv-only: '+str(_e)[:150])
    import random as _rr
    _rg=_rr.Random(20261220)
    _base=bytes([(i*7+13)%256 for i in range(150)])
    _raw1=bytes([(b+_rg.randrange(-10,11))%256 for b in _base])
    _raw2bytes=bytes([(b+_rg.randrange(-10,11))%256 for b in _base])
    lm.mode=ExperimentMode.TRAIN
    _cx=RuntimeContext(rng=np.random.RandomState(7))
    _ms,_nd=trial_obs_sparse(_raw1)
    for _m in _ms: lm.exploratory_step(_cx,[_m])
    lm.detected_object='clean-e2000'
    lm.buffer.stats['detected_location_rel_body']=lm.buffer.current_location()
    lm.update_ltm_from_stm(); lm.reset_stm()
    _ros=sorted(lm.get_all_known_object_ids())
    check('smoke_roster', len(_ros)==1, 'roster=%s'%str(_ros)[:160])
    lm.reset_stm()
    _cx2=RuntimeContext(rng=np.random.RandomState(9200))
    _ms2,_nd2=trial_obs_sparse(_raw2bytes)
    for _m in _ms2: lm.matching_step(_cx2,[_m])
    _top=lm.get_top_two_mlh_ids()
    _pred=str(_top[0]).split('-e')[0] if (_top and _top[0]) else 'abstain'
    _evvec=[]
    try:
        _r2=lm.evidence_for_each_graph()
        if isinstance(_r2,(list,tuple)) and len(_r2)==2:
            _evvec=[(str(_h),float(_v)) for _h,_v in zip(list(_r2[0]),list(_r2[1]))]
    except Exception as _e:
        check('smoke_evvec_ex', False, str(_e)[:150])
    check('smoke_infer', len(_evvec)>0 and _nd2>0, 'pred=%s dots=%d evvec=%d'%(str(_pred),_nd2,len(_evvec)))
    OUT['numbers']['smoke']={'roster':[str(x) for x in _ros],'pred':str(_pred),'dots':int(_nd2),'evvec_n':len(_evvec)}
except Exception as _e:
    import traceback as _tb
    check('smoke_block', False, 'smoke exception: '+_tb.format_exc()[-400:])
with open('/kaggle/working/results.json','w') as f: json.dump(OUT,f)
npass=sum(1 for v in OUT['checks'].values() if v['ok'])
print('== SUMMARY %d/%d PASS =='%(npass,len(OUT['checks'])), flush=True)
