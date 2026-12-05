# A2 RECONSTRUCTION (CPU, 0 GPU). Released reconstruct CLI on filed top-3 triplets; NO training/sampling.
# Prereg: src/evidence/alien/a2-recon-prereg-v1.md (v1.1). Keys INJECTED at submit (vault->worker->private-env).
import subprocess, os, sys, json, base64, datetime
WORK='/kaggle/working'; REPO=os.path.join(WORK,'alien-space-of-science')
OUT={'checks':{},'numbers':{},'report':{}}
def check(name, ok, detail=''):
    OUT['checks'][name]={'ok':bool(ok),'detail':str(detail)[:300]}
    print(('PASS ' if ok else 'FAIL ')+name+(' | '+str(detail)[:200] if detail else ''), flush=True)
def sh(cmd, cwd=None, tail=3, timeout=3000):
    p=subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=timeout)
    out=(p.stdout or '')+(p.stderr or '')
    print('$ '+cmd[:130]+' -> exit '+str(p.returncode), flush=True)
    for ln in out.strip().splitlines()[-tail:]: print('  | '+ln[:220], flush=True)
    return p.returncode, out
print('A2R-START '+datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
os.environ['GEMINI_API_KEY']='__GEMINI_KEY__'
os.environ['GROQ_API_KEY']='__GROQ_KEY__'
rc,_=sh('git clone --depth 1 https://github.com/alejandrohdez00/alien-space-of-science.git '+REPO, cwd=WORK)
check('clone', rc==0, 'rc=%d'%rc)
rc,_=sh('timeout 900 pip install --quiet litellm backoff numpy huggingface_hub aiohttp ; echo MINI_EXIT=$?', cwd=WORK)
check('deps_mini', rc==0, 'rc=%d'%rc)
rc,out=sh('python -c "import generation.reconstruct_cli; print(\'cli-import-ok\')"', cwd=REPO, tail=4)
if rc!=0:
    rc,_=sh('timeout 1500 pip install --quiet -r requirements.txt ; echo FULL_EXIT=$?', cwd=REPO)
    check('deps_full', rc==0, 'rc=%d'%rc)
    rc,out=sh('python -c "import generation.reconstruct_cli; print(\'cli-import-ok\')"', cwd=REPO, tail=4)
check('cli_import', rc==0 and 'cli-import-ok' in out, 'rc=%d'%rc)
rc,out=sh('python -c "from huggingface_hub import snapshot_download; snapshot_download(repo_id=\'alejandrohdez/alien-data\', repo_type=\'dataset\', allow_patterns=[\'papers.tar.gz\'], local_dir=\'downloads\', max_workers=4)"', cwd=REPO, tail=4, timeout=2400)
check('papers_download', rc==0, 'rc=%d'%rc)
rc,_=sh('tar -xzf downloads/papers.tar.gz papers/clusters_80.json && ls -l papers/clusters_80.json', cwd=REPO)
check('clusters_extract', rc==0, 'rc=%d'%rc)
os.makedirs(os.path.join(REPO,'input'), exist_ok=True)
with open(os.path.join(REPO,'input','results.json'),'wb') as f: f.write(base64.b64decode('__RESULTS_B64__'))
check('results_embedded', os.path.getsize(os.path.join(REPO,'input','results.json'))>1000, 'bytes=%d'%os.path.getsize(os.path.join(REPO,'input','results.json')))
_train_loaded=[m for m in sys.modules if 'train_coherence' in m or 'train_availability' in m]
check('firewall_no_train_import', len(_train_loaded)==0, 'loaded=%s'%','.join(_train_loaded)[:150])
def _runRecon(_model,_out,_usage,_cache):
    os.makedirs(os.path.join(REPO,_out), exist_ok=True)
    os.makedirs(os.path.join(REPO,_cache), exist_ok=True)
    _safe=_out.replace('/','_')
    _log=os.path.join(WORK,'a2r-'+_safe+'-cli.log')
    _cmd=('python alien.py reconstruct --method inference --results input/results.json --clusters papers/clusters_80.json --top-k 3 --reconstruct-top-k 3 --reconstruction-model %s --max-concurrent 1 --usage-log %s --cache-dir %s --output-dir %s > %s 2>&1; echo RECON_EXIT=$?; tail -25 %s'%(_model,_usage,_cache,_out,_log,_log))
    return sh(_cmd, cwd=REPO, tail=30, timeout=3600)
def _successes(_out):
    import pathlib as _pl, glob as _gb
    _hits=sorted(_gb.glob(os.path.join(REPO,_out,'**','metadata.json'), recursive=True))
    _tot=0; _det=[]
    for _h in _hits:
        try:
            _m=json.loads(open(_h).read())
            _rows=_m if isinstance(_m,list) else _m.get('samples',_m.get('results',[]))
            for _r in _rows:
                if isinstance(_r,dict) and _r.get('success'): _tot+=1
                elif isinstance(_r,dict): _det.append(str(_r.get('error'))[:200])
        except Exception as _e: _det.append('meta-parse: '+str(_e)[:150])
    return _tot, _det[:3]
rc,_=sh('echo "provider probe" && python -c "import litellm; print(hasattr(litellm, \'completion\'))"', cwd=REPO)
rc,out=_runRecon('gemini/gemini-3.8-flash','reconstructions/flash','usage_flash.jsonl','reconstructions/cache-flash')
_ns,_det=_successes('reconstructions/flash')
OUT['numbers']['flash_successes']=_ns; OUT['report']['flash_errors']=_det
OUT['numbers']['flash_model']='gemini/gemini-3.8-flash'
check('flash_run', _ns==3, 'successes=%s err=%s'%(_ns,str(_det)[:180]))
if _ns!=3:
    _cands=['meta-llama/llama-4-maverick-17b-128e-instruct','moonshotai/kimi-k2-instruct','openai/gpt-oss-120b','llama-3.3-70b-versatile','llama-3.1-8b-instant']
    _ns2=0; _meta2=[]; _gmodel=''
    for _cand in _cands:
        _gmodel=_cand
        OUT['numbers']['groq_model_try']=_gmodel
        import shutil as _sh
        _sh.rmtree(os.path.join(REPO,'reconstructions/groq'), ignore_errors=True)
        rc,out=_runRecon('groq/'+_gmodel,'reconstructions/groq','usage_groq.jsonl','reconstructions/cache-groq')
        _ns2,_meta2=_successes('reconstructions/groq')
        OUT['numbers']['groq_successes']=_ns2
        OUT['report']['groq_try_'+_gmodel.replace('/','_')]=str(_meta2)[:200]
        if _ns2==3: break
    OUT['numbers']['groq_model']=_gmodel
    check('groq_fallback', _ns2==3, 'model=%s successes=%s'%(_gmodel,_ns2))
else:
    check('groq_fallback', True, 'not needed (flash 3/3)')
import pathlib as _pl2
_mds=sorted([str(p.relative_to(REPO)) for p in (_pl2.Path(REPO)/'reconstructions').rglob('*.md')]) if (_pl2.Path(REPO)/'reconstructions').is_dir() else []
OUT['report']['proposals']=_mds
OUT['numbers']['n_proposals']=len(_mds)
check('proposals_filed', len(_mds)>=3, '%d md files'%len(_mds))
with open('/kaggle/working/results.json','w') as f: json.dump(OUT,f)
npass=sum(1 for v in OUT['checks'].values() if v['ok'])
print('== SUMMARY %d/%d PASS =='%(npass,len(OUT['checks'])), flush=True)
print('A2R-DONE', flush=True)
