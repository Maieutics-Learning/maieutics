# F2M STAGE 1 synthetic-scope (CPU, 0 GPU). Prereg src/evidence/fivecond-hookup/f2m-prereg-v1.3.md (LICENSED, single).
# Design (filed pre-run): owned synthetic fivecond diets (switch x2.5 step 20-79 / blip mirror 25-32 / stale
# whole-exam mirror / clean), B0 = per-sensor clean-stream mean slots 8-149. LEARN COMMON to all arms
# (sparse raw-fixed, W12 regime — isolates channel contribution at readout); INFER per-channel:
# M1 dense-bright-only (dials ON + raw flat 0.25) / M2 raw-fixed dense (dials nulled) / M3 sparse (W12 regime).
# Grid fixed (32,200). E1 = 30 exemplars + familiar 45 + clean 15, descriptive only. Novel NOT run (s11).
# Fresh-eyes W12 single: REJECT-as-verdict adjudicated (3 reviewer errors logged); 0 halts stand. src/evidence/w12-voxels/fresh-eyes-w12-v1-single.md
# Monty v24-null-selfmon (CPU). Dials OFF+kept (null-T+null-B, raw-only); touch-while-learning + per-step self-monitoring streams (record-only, no re-vote).
# Monty v23-ingest-text (CPU). Real text as memories: chess-PGN + wiki-body exemplars, calibrated Dial-T/Dial-B while ingesting, familiar + late + novel + clean tests, forced dense look-back on doubt (margin<0.05).
# Monty v2.1-shape M3b S2+TS0.10 (CPU). Per-trial exemplars + problem-vote. Dial-T threshold c + Dial-B gain g on ALL sensors (defaults c=1,g=1 reproduce v1.9 bit-exact).
# Input: analog traces only (raw/bright compact). Binary firing vectors/tables FORBIDDEN (not embedded).
# Mapping v2.0 (freeze s14): bright_T=1+(bright-1)/c (null-T->1.0 flat); h0=clip((1+(bright_T-1)*g)/4) (null-B->0.25 flat); h1=clip((raw/B0)/4) unchanged. Emit iff |d(bright_T)|>=0.50 or |d(rawn)|>=0.50, pt>=8. Defaults c=1,g=1 reproduce v1.9.
# hsv=[clip(bright/4,0,1), clip((raw/B0)/4,0,1), 1] (bright None (pt<8) -> 0.25; raw=rq/200, B0 per sensor/trial); curv [0,0].
# Learn 30 exemplars (switch-e0..9, blip-e0..9, stale-e0..9, one Message per sample, 450 obs each).
# Inference matches all exemplars; top-1 exemplar -> problem vote. Report per-class acc, abstention, confusion.
import subprocess, os, datetime, re, json, time
import numpy as np
WORK='/kaggle/working'; REPO=os.path.join(WORK,'tbp.monty'); TAG='v0.58.0'
RUNTIME_DEPS=('hydra-core omegaconf pydantic pandas pillow matplotlib numpy numpy-quaternion scikit-learn scikit-image scipy sympy tqdm typing-extensions importlib_resources pytest pytest-xdist hypothesis parameterized torch-geometric')
OUT={'checks':{},'numbers':{},'report':{}}
def check(name, ok, detail=''):
    OUT['checks'][name]={'ok':bool(ok),'detail':str(detail)[:300]}
    print(('PASS ' if ok else 'FAIL ')+name+(' | '+str(detail)[:160] if detail else ''), flush=True)
def sh(cmd, cwd=None, tail=2):
    p=subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=3000)
    out=(p.stdout or '')+(p.stderr or '')
    print('$ '+cmd[:110]+' -> exit '+str(p.returncode), flush=True)
    for ln in out.strip().splitlines()[-tail:]: print('  | '+ln[:200], flush=True)
    return p.returncode, out
print('V17-START '+datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
import sys as _s; print('sys_python='+_s.version.split()[0], flush=True)
rc,_=sh('git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git '+REPO, cwd=WORK)
check('clone', rc==0, 'rc=%d'%rc)
if rc==0:
    rc,_=sh('git fetch --depth 1 origin tag '+TAG+' && git checkout '+TAG, cwd=REPO)
    check('checkout', rc==0, 'rc=%d'%rc)
if OUT['checks'].get('checkout',{}).get('ok'):
    sh('timeout 1500 pip install --quiet '+RUNTIME_DEPS+' ; echo RDEPS_EXIT=$?', cwd=REPO)
    sh('timeout 1500 pip install --quiet torch-scatter torch-sparse -f https://data.pyg.org/whl/torch-2.11.0+cpu.html ; echo PYG_EXIT=$?', cwd=REPO)
    rc,_=sh('timeout 600 pip install --quiet --no-deps -e . ; echo NODEPS_EXIT=$?', cwd=REPO)
    check('editable', rc==0, 'rc=%d'%rc)
print('== data (embedded compact) ==', flush=True)
try:
    def _lcg(s):
        while True:
            s = (1103515245*s+12345) & 0x7fffffff
            yield s/2147483648.0
    def _base(seed):
        g=_lcg(seed); raw=[0.2+0.8*next(g) for _ in range(150)]
        for i in range(1,150): raw[i]=0.5*raw[i-1]+0.5*raw[i]
        return raw
    def _diet(raw, kind):
        r=list(raw)
        if kind=='switch':
            for pt in range(20,80): r[pt]=min(1.27, r[pt]*2.5)
        elif kind=='blip':
            mu=sum(r[20:40])/20.0
            for pt in range(25,33): r[pt]=max(0.05, min(1.27, 2*mu-r[pt]))
        elif kind=='stale':
            mu=sum(r)/150.0
            for pt in range(150): r[pt]=max(0.05, min(1.27, 2*mu-r[pt]))
        return r
    def _bq(ch, m0, win, fn):
        o=[]
        for pt in range(150):
            w0=0 if pt-win+1<0 else pt-win+1; seg=ch[w0:pt+1]
            v=(min(seg) if fn=='min' else sum(seg)/len(seg))
            q=int(round(v/m0*50.0)); o.append(254 if q>=255 else (0 if q<0 else q))
        return o
    def _mk(seed, tag, es, kind):
        raws=[_diet(_base(seed*3+si), kind) for si in range(3)]
        B0=[sum(r[8:150])/142.0 for r in [_base(seed*3+si) for si in range(3)]]
        d=[]
        for si,(w,fn) in enumerate([(8,'mean'),(4,'mean'),(2,'min')]):
            rq=[int(round(min(v,1.27)*200.0)) for v in raws[si]]
            m0=sum(rq[:8])/8.0 or 1.0
            d+=[rq,_bq(rq,m0,w,fn)]
        return {'p':tag,'es':es,'pos':1,'b':B0,'d':d}
    ds={'freeze':'f2m-v13-synthetic','knob':'owned-synthetic-diets','sensors':['S0:w8mean','S1:w4mean','S2:w2min'],'trials':[]}
    for i in range(10): ds['trials'].append(_mk(8400+i,'switch',i,'switch'))
    for i in range(10): ds['trials'].append(_mk(8500+i,'blip',100+i,'blip'))
    for i in range(10): ds['trials'].append(_mk(8600+i,'stale',200+i,'stale'))
    for i in range(15): ds['trials'].append(_mk(8700+i,'switch',1000+i,'switch'))
    for i in range(15): ds['trials'].append(_mk(8700+15+i,'blip',1100+i,'blip'))
    for i in range(15): ds['trials'].append(_mk(8700+30+i,'stale',1200+i,'stale'))
    for i in range(15): ds['trials'].append(_mk(8800+i,'clean',2000+i,'clean'))
    check('dataset_load', len(ds['trials'])==90, 'trials=%d switch=%d blip=%d stale=%d clean=%d'%(len(ds['trials']),sum(1 for t in ds['trials'] if t['p']=='switch'),sum(1 for t in ds['trials'] if t['p']=='blip'),sum(1 for t in ds['trials'] if t['p']=='stale'),sum(1 for t in ds['trials'] if t['p']=='clean')))
except Exception as e:
    check('dataset_load', False, e); ds=None
if ds and OUT['checks']['dataset_load']['ok']:
    import sys as _sp; _sp.path.insert(0, '/kaggle/working/tbp.monty/src')
    from tbp.monty.frameworks.models.evidence_matching.learning_module import EvidenceGraphLM
    from tbp.monty.context import RuntimeContext
    from tbp.monty.cmp import Message
    from tbp.monty.geometry import SurfacePoseVectors
    check('monty_import', True, 'EvidenceGraphLM ok')
    POSE=SurfacePoseVectors(np.array([[0,1,0],[1,0,0],[0,0,-1]]))
    SX={'S0':0.0,'S1':1.0,'S2':2.0}; TS=0.10
    DIALS={'S0':{'c':1.0,'g':1.0},'S1':{'c':1.0,'g':1.0},'S2':{'c':1.0,'g':1.0}}
    def obs(sid, pt, bright, rawn, g=1.0, c=1.0, curv=None):
        if bright is None or g is None or c is None:
            h0 = 0.25
        else:
            bt = 1.0+(bright-1.0)/c
            h0 = max(0.0, min(1.0, (1.0+(bt-1.0)*g)/4.0))
        h1 = 0.25 if rawn is None else max(0.0, min(1.0, rawn/4.0))
        return Message(location=np.array([SX[sid], pt*TS, 0.0]),
            morphological_features={'pose_vectors':POSE,'pose_fully_defined':True,'on_object':1},
            non_morphological_features={'hsv':[h0,h1,1],'principal_curvatures_log':curv if curv is not None else [0.0,0.0]},
            confidence=1.0, pass_message=True, process_features_in_lm=True, sender_id='patch', sender_type='SM')
    def trial_obs(t):
        obs_list=[]
        B = t.get('b', [1.0,1.0,1.0])
        for si, sid in enumerate(['S0','S1','S2']):
            rq, bq = t['d'][si*2], t['d'][si*2+1]
            B0 = B[si] if B[si] else 1.0
            for pt in range(150):
                b = None if bq[pt]==255 else bq[pt]/50.0
                r = rq[pt]/200.0
                rawn = r/max(B0,1e-12)
                obs_list.append(obs(sid, pt, b, rawn))
        return obs_list
    def trial_obs_sparse(t, nullBright=False, nullThresh=False, dials=None):
        obs_list=[]; dots=0
        B = t.get('b', [1.0,1.0,1.0])
        D = dials or DIALS
        for si, sid in enumerate(['S0','S1','S2']):
            rq, bq = t['d'][si*2], t['d'][si*2+1]
            B0 = B[si] if B[si] else 1.0
            g = None if nullBright else D[sid]['g']; c = None if (nullBright or nullThresh) else D[sid]['c']
            prev_bt = 1.0; prev_rn = (rq[0]/200.0)/max(B0,1e-12)
            for pt in range(150):
                if bq[pt]==255: b=None; bt=1.0
                else: b=bq[pt]/50.0; bt=1.0 if (g is None or c is None) else 1.0+(b-1.0)/c
                if nullBright or nullThresh: b=1.0; bt=1.0
                r = rq[pt]/200.0; rn = r/max(B0,1e-12)
                if pt>=8 and (abs(bt-prev_bt)>=0.50 or abs(rn-prev_rn)>=0.50):
                    dbt=bt-prev_bt; drn=rn-prev_rn
                    cv=[max(-1.0,min(1.0,drn)), max(-1.0,min(1.0,dbt))]
                    obs_list.append(obs(sid, pt, b, rn, g, c, cv)); dots+=1
                prev_bt=bt; prev_rn=rn
        return obs_list, dots
    def trial_obs_nullbright(t):
        # synthetic null control: force bright flat 1.0, keep raw
        obs_list=[]
        B = t.get('b', [1.0,1.0,1.0])
        for si, sid in enumerate(['S0','S1','S2']):
            rq = t['d'][si*2]
            B0 = B[si] if B[si] else 1.0
            for pt in range(150):
                r = rq[pt]/200.0
                rawn = r/max(B0,1e-12)
                obs_list.append(obs(sid, pt, 1.0, rawn))
        return obs_list
    def trial_obs_dense(t, dials=None, nullBright=False, nullThresh=False):
        obs_list=[]; dots=0
        B=t.get('b',[1.0,1.0,1.0]); D=dials or DIALS
        for si,sid in enumerate(['S0','S1','S2']):
            rq,bq=t['d'][si*2],t['d'][si*2+1]; B0=B[si] if B[si] else 1.0
            g=None if nullBright else D[sid]['g']; c=None if (nullBright or nullThresh) else D[sid]['c']
            prev_bt=1.0; prev_rn=(rq[0]/200.0)/max(B0,1e-12)
            for pt in range(150):
                if bq[pt]==255: b=None; bt=1.0
                else: b=bq[pt]/50.0; bt=1.0 if (g is None or c is None) else 1.0+(b-1.0)/c
                if nullBright or nullThresh: b=1.0; bt=1.0
                r=rq[pt]/200.0; rn=r/max(B0,1e-12)
                if pt>=8 and (abs(bt-prev_bt)>=0.25 or abs(rn-prev_rn)>=0.25):
                    cv=[max(-1.0,min(1.0,rn-prev_rn)),max(-1.0,min(1.0,bt-prev_bt))]
                    obs_list.append(obs(sid,pt,b,rn,g,c,cv)); dots+=1
                prev_bt,prev_rn=bt,rn
        return obs_list,dots
    def _margin():
        try:
            r=lm.evidence_for_each_graph()
            if isinstance(r,(list,tuple)) and len(r)==2:
                ev=list(r[1])
                if len(ev)>=2:
                    evs=sorted([float(v) for v in ev],reverse=True); return round(evs[0]-evs[1],4)
        except Exception:
            pass
        return None
    def infer(t, seed, dense=False):
        try:
            lm.reset_stm()
            ctx=RuntimeContext(rng=np.random.RandomState(seed))
            ms, nd = trial_obs_dense(t, nullBright=True, nullThresh=True) if dense else trial_obs_sparse(t, nullBright=True, nullThresh=True)
            stream=[]
            for si2, m in enumerate(ms):
                lm.matching_step(ctx, [m])
                if si2%5==0 or si2==len(ms)-1:
                    _tp=lm.get_top_two_mlh_ids()
                    _tl=str(_tp[0]) if (_tp and _tp[0]) else None
                    stream.append([_tl,_margin()])
            mg=_margin()
            top=lm.get_top_two_mlh_ids()
            if not top or not top[0]: return {'pred':'abstain','dots':nd,'margin':mg,'stream':stream}
            eid=str(top[0]); prob=eid.split('-e')[0]
            return {'pred':prob,'eid':eid,'top':str(top)[:400],'dots':nd,'margin':mg,'stream':stream}
        except Exception as e:
            return {'pred':'error','note':str(e)[:150],'dots':-1,'margin':None}
    ex_ids=[]
    from tbp.monty.frameworks.experiments.mode import ExperimentMode as _SExpMode
    from tbp.monty.geometry import Rotation as _SRot
    import copy as _cpy
    DIALS_ON={'S0':{'c':1.0,'g':1.0},'S1':{'c':1.0,'g':1.0},'S2':{'c':1.0,'g':1.0}}
    _SID=_SRot.from_matrix(np.eye(3))
    def file_exam_n4d(lm, t, seed0, tag):
        lm.mode=_SExpMode.TRAIN
        cx=RuntimeContext(rng=np.random.RandomState(seed0))
        ms, nd = trial_obs_sparse(t, nullBright=True, nullThresh=True)
        for m in ms: lm.exploratory_step(cx, [m])
        lm.detected_object=tag
        lm.buffer.stats['detected_location_rel_body']=lm.buffer.current_location()
        lm.buffer.stats['detected_location_on_model']=lm.buffer.current_location()
        lm.detected_rotation_r=_SID
        lm.update_ltm_from_stm(); lm.reset_stm()
        return nd
    def flat_trial(t):
        d2=[]
        for si in range(3):
            q=int(round(t['b'][si]*200.0))
            d2+= [[q]*150, list(t['d'][si*2+1])]
        return {'p':t['p'],'es':t['es'],'pos':t['pos'],'b':list(t['b']),'d':d2}
    def infer1(t, seed, obsfn):
        try:
            lm.reset_stm()
            ctx=RuntimeContext(rng=np.random.RandomState(seed))
            ms, nd = obsfn(t)
            stream=[]
            for si2, m in enumerate(ms):
                lm.matching_step(ctx, [m])
                if si2%5==0 or si2==len(ms)-1:
                    _tp=lm.get_top_two_mlh_ids()
                    _tl=str(_tp[0]) if (_tp and _tp[0]) else None
                    stream.append([_tl,_margin()])
            mg=_margin()
            top=lm.get_top_two_mlh_ids()
            if not top or not top[0]: return {'pred':'abstain','dots':nd,'margin':mg,'stream':stream}
            eid=str(top[0]); prob=eid.split('-e')[0]
            return {'pred':prob,'eid':eid,'top':str(top)[:400],'dots':nd,'margin':mg,'stream':stream}
        except Exception as e:
            return {'pred':'error','note':str(e)[:150],'dots':-1,'margin':None}
    train=[t for t in ds['trials'] if t['es']<1000]
    check('train_split', len(train)==30, 'n=%d'%len(train))
    tests=[t for t in ds['trials'] if t['es']>=1000]
    check('test_split', len(tests)==60, 'n=%d (45 familiar + 15 clean)'%len(tests))
    fam=[t for t in tests if t['p']!='clean']; clean=[t for t in tests if t['p']=='clean']
    try:
        _t0=train[0]
        _mD,_dD=trial_obs_dense(_t0, dials=DIALS_ON)
        import statistics as _se0
        _h0=[m.non_morphological_features['hsv'][0] for m in _mD]
        check('e0_bright_varies', _se0.pstdev(_h0)>0.01, 'sd=%.4f'%_se0.pstdev(_h0))
        _mS,_dS=trial_obs_sparse(_t0, nullBright=True, nullThresh=True)
        _hS=[m.non_morphological_features['hsv'][0] for m in _mS]
        check('e0_nullT_flat', _se0.pstdev(_hS)<1e-9 if len(_hS)>1 else True, 'M2/M3 bright flat')
        _mN,_dN=trial_obs_sparse(_t0, nullBright=True)
        check('e0_gain_moves_h0', abs(sum(_h0)/max(1,len(_h0))-sum(_hS)/max(1,len(_hS)))>1e-6, 'dials-ON vs nulled')
        _op={};
        for _t in train+tests:
            _B=_t['b']
            for _si in range(3):
                _rn=[(v/200.0)/max(_B[_si],1e-12) for v in _t['d'][_si*2]]
                _k=_t['p']; _op.setdefault(_k,[]).extend(_rn)
        import statistics as _se1
        _opf={k: round(sum(1 for v in vv if v>=2.0)/max(1,len(vv)),4) for k,vv in _op.items()}
        _opc={k: round(sum(1 for v in vv if v<=0.5)/max(1,len(vv)),4) for k,vv in _op.items()}
        OUT['numbers']['op_elev_frac']=_opf; OUT['numbers']['op_collapse_frac']=_opc
        check('e0_op_point', True, 'elev_frac=%s collapse_frac=%s'%(_opf,_opc))
    except Exception as e:
        check('e0_battery', False, 'E0 exception: '+str(e)[:200])
    S1={}; _LMS={}
    ARMS1=[('M2-raw-fixed','raw-fixed'),('M1-dense-bright','dense-bright'),('M3-sparse','sparse')]
    import resource as _rsrc
    def _rss():
        import os as _os1
        try: return round(_rsrc.getrusage(_rsrc.RUSAGE_SELF).ru_maxrss/1024.0,1)
        except Exception: return -1.0
    for ai,(ATAG,AKIND) in enumerate(ARMS1):
        NB={}
        try:
            import traceback as _tb1
            lm=EvidenceGraphLM(max_match_distance=0.5,tolerances={'patch':{'hsv':[0.15,0.15,1],'principal_curvatures_log':[0.35,0.35]}},feature_weights={'patch':{'hsv':np.array([1,1,0]),'principal_curvatures_log':np.array([1,1])}},max_graph_size=32,num_model_voxels_per_dim=200,use_multithreading=False,hypotheses_updater_args=dict(initial_possible_poses='informed'))
            check(ATAG+'_lm_shape_weights', True, 'grid 32/200 fixed; channel varies')
            tL=time.time()
            for li, t in enumerate(sorted(train, key=lambda x:x['es'])):
                file_exam_n4d(lm, t, 5101+ai, '%s-e%d'%(t['p'], li%10))
                if li%5==0 or li==len(train)-1:
                    print('RSS learn %s %d/%d MB=%s'%(ATAG,li,len(train),_rss()), flush=True)
            NB['learn_sec']=round(time.time()-tL,1)
            _IDS=sorted(lm.get_all_known_object_ids())
            check(ATAG+'_roster', len(_IDS)==30, ','.join(_IDS)[:200])
            NB['roster']=_IDS
            _res=[]; _t1=time.time()
            for i, t in enumerate(sorted(tests, key=lambda x:x['es'])):
                if AKIND=='dense-bright': d=infer1(t, 6100+ai*100+i, lambda _t: trial_obs_dense(flat_trial(_t), dials=DIALS_ON))
                elif AKIND=='raw-fixed': d=infer(t, 6100+ai*100+i, True)
                else: d=infer(t, 6100+ai*100+i)
                d['true']=t['p']; d['es']=t['es']
                d['pred_final']=d['pred']
                _res.append(d)
                if (i+1)%10==0 or (i+1)==len(tests):
                    print('RSS infer %s %d/%d MB=%s'%(ATAG,i+1,len(tests),_rss()), flush=True)
            NB['match_sec_total']=round(time.time()-_t1,1)
            for _k in ['switch','blip','stale','clean']:
                _s=[d for d in _res if d['true']==_k]
                NB['acc_'+_k]=round(sum(1 for d in _s if d.get('pred_final')==_k)/max(1,len(_s)),4)
            NB['abstain']=round(sum(1 for d in _res if d.get('pred_final')=='abstain')/max(1,len(_res)),4)
            from collections import Counter as _C1
            NB['confusion']=dict(_C1((d['true'],str(d.get('pred_final'))) for d in _res))
            _mm={};
            for d in _res:
                if d.get('margin') is not None: _mm.setdefault(d['true'],[]).append(d['margin'])
            import statistics as _sx1
            NB['margin_med']={k:round(float(_sx1.median(v)),4) for k,v in _mm.items()}
            _NC1={};
            for _eid in _IDS:
                try: _NC1[str(_eid)]=int(lm.graph_memory.get_num_nodes_in_graph(_eid))
                except Exception:
                    try: _NC1[str(_eid)]=len(list(lm.graph_memory.get_graph_node_ids(_eid)))
                    except Exception as _e2: _NC1[str(_eid)]='err:'+str(_e2)[:60]
            NB['census']=_NC1
            import statistics as _sc1
            _NV1=[v for v in _NC1.values() if isinstance(v,int)]
            check(ATAG+'_census', len(_NV1)==30, 'med=%s'% (float(_sc1.median(_NV1)) if _NV1 else None))
            NB['routes']=[{'es':d['es'],'true':d['true'],'pred':d.get('pred_final'),'margin':d.get('margin'),'dots':d.get('dots')} for d in _res]
            check(ATAG+'_e1_complete', len(_res)==60, 'n=%d'%len(_res))
            S1[ATAG]={'numbers':_cpy.deepcopy(NB)}
            _LMS[ATAG]=True
            import gc as _gc1; del lm; _gc1.collect()
        except Exception as _e:
            check(ATAG+'_block', False, 'S1 exception: '+_tb1.format_exc()[-400:])
    OUT['S1']={t:{'numbers':S1[t]['numbers']} for t in S1}
    check('s1_arms', set(S1)==set(a for a,_ in ARMS1), 'arms=%s'%sorted(S1))
with open('/kaggle/working/results.json','w') as f: json.dump(OUT,f)
npass=sum(1 for v in OUT['checks'].values() if v['ok'])
print('== SUMMARY %d/%d PASS =='%(npass,len(OUT['checks'])), flush=True)

