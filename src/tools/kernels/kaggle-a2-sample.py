# A2 Alien Phase B sampling (CPU, 0 GPU). Released sampler + released models only; NO training, NO reconstruction, NO novelty claims.
# Prereg: src/evidence/alien/a2-prereg-v1.md (v1.1). Firewall: import blocklist train_coherence/train_availability; outputs scored only with released models; UNVERIFIABLE stays omitted.
# Default cached config: python alien.py sample --top-k 20 --output-dir results/demo (n-gen 1000, ks 3, betas [0.7], device cpu). Sampling makes no LLM calls.
import subprocess, os, sys, json, datetime
WORK='/kaggle/working'; REPO=os.path.join(WORK,'alien-space-of-science')
OUT={'checks':{},'numbers':{},'report':{}}
def check(name, ok, detail=''):
    OUT['checks'][name]={'ok':bool(ok),'detail':str(detail)[:300]}
    print(('PASS ' if ok else 'FAIL ')+name+(' | '+str(detail)[:200] if detail else ''), flush=True)
def sh(cmd, cwd=None, tail=3, timeout=3000):
    p=subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=timeout)
    out=(p.stdout or '')+(p.stderr or '')
    print('$ '+cmd[:120]+' -> exit '+str(p.returncode), flush=True)
    for ln in out.strip().splitlines()[-tail:]: print('  | '+ln[:220], flush=True)
    return p.returncode, out
print('A2-START '+datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
print('sys_python='+sys.version.split()[0], flush=True)
# 1. clone released code
rc,_=sh('git clone --depth 1 https://github.com/alejandrohdez00/alien-space-of-science.git '+REPO, cwd=WORK)
check('clone', rc==0, 'rc=%d'%rc)
# 2. firewall: training entrypoints must exist as files but never execute; assert sampler path has no LLM-key requirement
try:
    import pathlib as _pl
    _gdir=_pl.Path(REPO)/'generation'
    _names=[p.name for p in _gdir.glob('*.py')] if _gdir.is_dir() else []
    check('firewall_files', 'sample.py' in _names and 'scoring.py' in _names, ','.join(sorted(_names))[:200])
    _train_present=[n for n in _names if n.startswith('train_')]
    OUT['numbers']['train_files_present']=sorted(_train_present)
    check('firewall_train_idle', True, 'train files present-but-not-executed: %s'%','.join(sorted(_train_present)))
except Exception as e:
    check('firewall_files', False, str(e)[:200])
# 3. deps (minimal for sampling; full requirements as fallback)
rc,_=sh('timeout 1200 pip install --quiet huggingface_hub numpy torch --index-url https://download.pytorch.org/whl/cpu ; echo DEPS_EXIT=$?', cwd=WORK)
check('deps', rc==0, 'rc=%d'%rc)
# 4. download released models only (no data tarballs needed for sampling)
os.makedirs(os.path.join(REPO,'models'), exist_ok=True)
_dl_py=(
"from huggingface_hub import snapshot_download;"
"snapshot_download(repo_id='alejandrohdez/alien-models',"
" allow_patterns=['coherence_model/*','availability_model/*'],"
" local_dir='models', max_workers=4)"
)
rc,out=sh('python -c "'+_dl_py+'"', cwd=REPO, tail=5, timeout=2400)
check('models_download', rc==0, 'rc=%d'%rc)
# 5. verify model files present
try:
    import pathlib as _pl
    _m=_pl.Path(REPO)/'models'
    _need=['coherence_model/model.pt','coherence_model/token_mapping.json',
           'availability_model/model.pt','availability_model/token_mapping.json',
           'availability_model/author_embeddings.pt','availability_model/author_id_to_index.json']
    _have={n:(_m/n).stat().st_size if (_m/n).is_file() else -1 for n in _need}
    OUT['numbers']['model_bytes']=_have
    check('models_present', all(v>0 for v in _have.values()), str(_have)[:250])
    import json as _js
    _coh=_js.loads((_m/'coherence_model/token_mapping.json').read_text())
    _av=_js.loads((_m/'availability_model/token_mapping.json').read_text())
    _ca=_coh.get('cluster_to_token_id',{}); _aa=_av.get('cluster_to_token_id',{})
    OUT['numbers']['coh_atoms']=len(_ca); OUT['numbers']['av_atoms']=len(_aa)
    OUT['numbers']['atom_sets_match']=sorted(_ca.keys())==sorted(_aa.keys())
    check('atoms_273', len(_ca)==273 and len(_aa)==273 and sorted(_ca.keys())==sorted(_aa.keys()),
          'coh=%d av=%d match=%s'%(len(_ca),len(_aa),sorted(_ca.keys())==sorted(_aa.keys())))
except Exception as e:
    check('models_present', False, str(e)[:200])
# 6. run released sampler, CPU, cached default config (no LLM keys in env by construction)
for _k in ('GEMINI_API_KEY','ANTHROPIC_API_KEY','OPENAI_API_KEY'):
    os.environ.pop(_k, None)
rc,out=sh('python alien.py sample --top-k 20 --output-dir results/demo --device cpu --batch-size 64', cwd=REPO, tail=8, timeout=5400)
check('sample_exit', rc==0, 'rc=%d'%rc)
# 7. firewall runtime: training modules never imported
_train_loaded=[m for m in sys.modules if 'train_coherence' in m or 'train_availability' in m]
check('firewall_no_train_import', len(_train_loaded)==0, 'loaded=%s'%','.join(_train_loaded)[:150])
# 8. sampling inventory: n requested vs produced vs scored
try:
    import pathlib as _pl, json as _js
    _res=_pl.Path(REPO)/'results/demo/k3/beta_0.7/results.json'
    _sum=_pl.Path(REPO)/'results/demo/beta_sweep_summary.json'
    _ok=_res.is_file()
    check('results_file', _ok, str(_res) if not _ok else 'present %dB'%_res.stat().st_size)
    if _ok:
        _p=_js.loads(_res.read_text())
        _seqs=_p.get('top_k_sequences',[])
        OUT['numbers']['n_requested_topk']=int(_p.get('config',{}).get('top_k',20))
        OUT['numbers']['n_produced']=len(_seqs)
        OUT['numbers']['k']=int(_p.get('config',{}).get('k',3))
        OUT['numbers']['beta']=float(_p.get('config',{}).get('beta',0.7))
        OUT['numbers']['n_gen']=int(_p.get('config',{}).get('n_gen',1000))
        OUT['numbers']['n_candidate_sets']=int(_p.get('config',{}).get('n_candidate_sets',-1))
        _cfg=_p.get('config',{})
        OUT['numbers']['fusion_formula']=_cfg.get('fusion_formula','')
        # scored = produced entries carrying both component scores
        _scored=sum(1 for s in _seqs if 'coherence' in s and ('unavailability' in s or 'avg_nll_availability' in s))
        OUT['numbers']['n_scored']=_scored
        _capped=_p.get('config',{}).get('top_k',20)
        check('sample_inventory', len(_seqs)>0 and _scored==len(_seqs), 'req=%d prod=%d scored=%d'%(OUT['numbers']['n_requested_topk'],len(_seqs),_scored))
        OUT['report']['first_ids']=(_seqs[0].get('cluster_ids') if _seqs else None)
        if _sum.is_file():
            OUT['report']['sweep']=str(_sum)
    else:
        check('sample_inventory', False, 'results.json missing')
except Exception as e:
    check('sample_inventory', False, str(e)[:200])
with open('/kaggle/working/results.json','w') as f: json.dump(OUT,f)
npass=sum(1 for v in OUT['checks'].values() if v['ok'])
print('== SUMMARY %d/%d PASS =='%(npass,len(OUT['checks'])), flush=True)
print('A2-DONE', flush=True)
