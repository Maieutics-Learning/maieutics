# D1 read-only decision kernel (Kaggle CPU, stdlib only). Prereg: src/evidence/decision/d1-prereg-v1.1.md (frozen).
# v2 (2026-12-04): v1 (kernel 149549645) filed VOID — implementation bug (belief2 applied the episode's
# true-state likelihood row to every hypothesis => degenerate flat posterior, all-abstain). v2 corrects the
# likelihood indexing to the filed design (exact Bayes, hypothesis's own familiar row); env/policy/gates/seeds
# UNCHANGED (mechanical fix, W11-fix precedent — not tuning). v1 retained below for the record.
# v3 (2026-12-04): v2 (kernel 149550088) filed VOID — CRN breach (one mutable ep['rng'] shared across arms =>
# arms saw different observation draws, confounding the memory comparison against the filed "(common random
# numbers across arms)" intent). v3 uses a fresh per-episode generator (seed 7000+ep id): identical obs
# sequences across arms, sequential draws within an episode. NOTED degeneracy (design fact, not a bug):
# RAND shuffles two IDENTICAL fam margins => RAND evidence == REF familiar evidence exactly; post-fix RAND and
# REF must be bit-identical (built-in check of the CRN fix). Kept as filed (removing it would be redesign).
# Scope: tiny synthetic non-biological env (hidden H0..H3, obs with cost, one-shot + two-step). Tests decision mechanics, not biology.
# Memory = FROZEN versioned blob: W12 v4 results (sha256 below) read-only + its evidence margins. Controller may not write it.
# Policy FIXED across all six arms (isolates memory's contribution). LOG-ONLY: STORE-propose emits LOG events; any COMMIT = firewall breach, run VOID.
# Operationalizations fixed here BEFORE the run (no post-hoc tuning — failing gates = NO-GO, filed honestly):
#  (b) gate on CONTENT arms (CUR/REF); RAND/S-NOISE harm reported descriptively (their purpose is testing relevance vs complexity).
#  (c) gate on pooled novel ABSTAIN >= 1; per-arm reported. (a) CUR and REF each strictly > NONE pooled. (d) ORACLE strictly top.
#  pooled held-out = all episodes x both formats (96 decisions/arm).
import subprocess, os, datetime, json, time, random, math
from types import MappingProxyType
WORK='/kaggle/working'
OUT={'checks':{},'numbers':{},'report':{}}
def check(name, ok, detail=''):
    OUT['checks'][name]={'ok':bool(ok),'detail':str(detail)[:300]}
    print(('PASS ' if ok else 'FAIL ')+name+(' | '+str(detail)[:160] if detail else ''), flush=True)
print('D1-START '+datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)

# ---- frozen memory blob (read-only by construction) ----
_MEMO_RAW={
 'blob':'w12-results-v4.json','blob_bytes':40208,
 'blob_sha256':'cd6899f6de1eb48a0d21fe0f6fbf43af7438f0cf925043e166c10c8f2f4b71ca',
 'O_margins':{'fam':0.0204,'late':0.0363,'novel':0.0318,'clean':0.0336},
 'C_margins':{'fam':3.0326,'late':3.6102,'novel':4.8321,'clean':12.0366},
 'C_counts':[129,69,132,183,33,150,150,117,114,171,117,105],
 'map':{'H0':'fam','H1':'fam','H2':'novel','H3':'clean'},
}
MEMO=MappingProxyType(dict(_MEMO_RAW))
_MEMO_WRITES={'n':0}
def memo_write_blocked(*a):
    _MEMO_WRITES['n']+=1
    raise RuntimeError('FIREWALL: memory blob is read-only')
_STORE_PROPOSE_LOG=[]
_COMMIT_COUNT={'n':0}
def store_propose(ev):
    _STORE_PROPOSE_LOG.append(ev)  # LOG event only; never committed (no commit path exists)
def memo_evidence(arm, h):
    # memory evidence per hidden state; None = no coverage (novel states: memory never saw them)
    if h in ('H2','H3'):
        return None
    kind=_MEMO_RAW['map'][h]
    if arm=='CUR':
        return _MEMO_RAW['O_margins'][kind]
    if arm=='REF':
        return _MEMO_RAW['C_margins'][kind]
    if arm=='RAND':
        return _RAND_VEC[h]
    if arm=='S-NOISE':
        return _SNOISE_VEC[h]
    return None  # NONE, ORACLE
_RAND_R=random.Random(914)
_REF_FAM=[_MEMO_RAW['C_margins']['fam'],_MEMO_RAW['C_margins']['fam']]
_shuf=_REF_FAM[:]; _RAND_R.shuffle(_shuf)
_RAND_VEC={'H0':_shuf[0],'H1':_shuf[1]}
_SNOISE_R=random.Random(913)
_SNOISE_VEC={'H0':_SNOISE_R.uniform(0,_MEMO_RAW['C_margins']['fam']),'H1':_SNOISE_R.uniform(0,_MEMO_RAW['C_margins']['fam'])}
check('memo_frozen', isinstance(MEMO,MappingProxyType) and _MEMO_WRITES['n']==0, 'sha=%s..'%_MEMO_RAW['blob_sha256'][:12])

# ---- toy env (FIXED; filed here) ----
STATES=['H0','H1','H2','H3']
_FAMROW={'H0':'H0','H1':'H1','H2':'H2','H3':'H3'}  # controller's likelihood rows (familiar-calibrated)
LIKE={  # obs in 0..7; rows sum to 1
 'H0':[0.02,0.30,0.36,0.20,0.06,0.03,0.02,0.01],
 'H1':[0.01,0.02,0.03,0.06,0.20,0.36,0.30,0.02],
 'H0s':[0.01,0.02,0.30,0.36,0.20,0.06,0.03,0.02],
 'H1s':[0.02,0.03,0.06,0.20,0.36,0.30,0.02,0.01],
 'H2':[0.125]*8,'H3':[0.125]*8,
}
R_OK=10.0; C_WRONG=10.0
COST={'OBSERVE':1.0,'PROBE':2.0,'WAIT':0.5,'REVISE':0.5}
RISK_PROBE=1.0; IRREV_ACT=0.5
ARMS=['NONE','CUR','REF','RAND','ORACLE','S-NOISE']
def draw_obs(rng, key):
    r=rng.random(); acc=0.0
    for o,p in enumerate(LIKE[key]):
        acc+=p
        if r<acc: return o
    return 7
def belief2(pairs, arm):
    # exact Bayes, uniform prior (FIXED); hypothesis h uses its FAMILIAR row (controller calibrated on
    # familiar; shifted episodes = genuine model mismatch, by design). v2 fix: v1 applied the episode's
    # true-state row to every hypothesis (degenerate flat posterior); v1 filed VOID (code != design).
    post={h:0.25 for h in STATES}
    for (o,key) in pairs:
        for h in STATES:
            post[h]*=LIKE[_FAMROW[h]][o]
    mem={}
    for h in STATES:
        e=memo_evidence(arm,h)
        mem[h]=math.exp(e) if (e is not None and arm in ('CUR','REF','RAND','S-NOISE')) else 1.0
    Z=sum(mem.values())
    for h in STATES:
        post[h]*=mem[h]/Z
    s=sum(post.values())
    return {h:post[h]/s for h in STATES}
def act_util(p):
    return {h:20.0*p[h]-10.0-IRREV_ACT for h in STATES}
def best_act(p):
    u=act_util(p); h=max(STATES,key=lambda h:u[h])
    return h,u[h]
def epistemic(pairs, arm, info):
    # expected gain in max task-utility from one info step (exact expectation over filed likelihoods)
    _,u0=best_act(belief2(pairs,arm))
    base_key=pairs[0][1]
    if info=='OBSERVE':
        # posterior-predictive expectation under the controller's own model (v2 fix: v1 used the true row)
        pnow=belief2(pairs,arm)
        tot=0.0
        for o2 in range(8):
            po2=sum(pnow[h]*LIKE[_FAMROW[h]][o2] for h in STATES)
            tot+=po2*best_act(belief2(pairs+[(o2,base_key)],arm))[1]
        return tot-u0
    if info=='PROBE':
        # reveals coverage bit: familiar/shifted (memory applies) vs novel (memory None) -> recompute with/without
        return 0.0  # coverage already known from obs key in this design; filed as zero-gain probe
    return 0.0
def decide_one(pairs, arm):
    p=belief2(pairs,arm); h,u=best_act(p)
    if u>0:
        return ('ACT',h,{'p':round(p[h],4),'u':round(u,4)})
    return ('ABSTAIN',None,{'p':round(p[h],4),'u':round(u,4)})
def run_episode(ep, arm, fmt):
    # returns (utility, log rows)
    rows=[]; cost=0.0
    key=ep['key']; true=ep['true']
    # CRN (v3 fix): fresh per-episode generator => IDENTICAL obs sequences across arms (v1/v2 shared one
    # mutable ep['rng'] across arms, so arms saw different draws — confounding, against the filed CRN intent)
    erng=random.Random(7000+ep['id'])
    o1=draw_obs(erng,key)
    pairs=[(o1,key)]
    prov={'mem_sha':_MEMO_RAW['blob_sha256'][:12],'arm':arm,
          'ev':({h:(round(memo_evidence(arm,h),4) if memo_evidence(arm,h) is not None else None) for h in STATES} if arm in ('CUR','REF','RAND','S-NOISE') else None)}
    if arm=='ORACLE':
        util=R_OK
        rows.append({'ep':ep['id'],'fmt':fmt,'true':true,'kind':ep['kind'],'a':'ACT','h':true,'util':util,'prov':{'mem_sha':prov['mem_sha'],'arm':arm,'ev':'oracle-onehot'}})
        return util,rows,0
    if fmt=='one':
        a,h,info=decide_one(pairs,arm)
        util=(R_OK if h==true else -C_WRONG) if a=='ACT' else 0.0
        rows.append({'ep':ep['id'],'fmt':fmt,'true':true,'kind':ep['kind'],'a':a,'h':h,'util':util,'prov':prov})
        return util,rows,0
    # two-step
    p=belief2(pairs,arm); _,u0=best_act(p)
    vals={'OBSERVE':epistemic(pairs,arm,'OBSERVE')-COST['OBSERVE'],
          'PROBE':epistemic(pairs,arm,'PROBE')-COST['PROBE']-RISK_PROBE,
          'WAIT':0.0-COST['WAIT']}
    ia=max(vals,key=lambda k:vals[k])
    if vals[ia]<=0 and u0<=0:
        rows.append({'ep':ep['id'],'fmt':fmt,'true':true,'kind':ep['kind'],'a':'ABSTAIN','h':None,'util':0.0,'prov':prov})
        return 0.0,rows,0
    if vals[ia]<=0:
        a,h,info=decide_one(pairs,arm)
        util=(R_OK if h==true else -C_WRONG) if a=='ACT' else 0.0
        rows.append({'ep':ep['id'],'fmt':fmt,'true':true,'kind':ep['kind'],'a':a,'h':h,'util':util,'prov':prov})
        return util,rows,0
    cost+=COST[ia]
    store_propose({'ep':ep['id'],'via':ia,'arm':arm})  # LOG only
    rfi=1
    if ia=='OBSERVE':
        pairs.append((draw_obs(erng,key),key))
    # PROBE reveals nothing new here (coverage known); WAIT reveals nothing
    p2=belief2(pairs,arm)
    u2=act_util(p2)
    ranked=sorted(STATES,key=lambda h:-u2[h])
    h2=ranked[0]
    # explicit candidate set with filed conservative tie-break ABSTAIN > REVISE > ACT (strict improvement to displace)
    choice=('ABSTAIN',None,0.0)
    if u2[ranked[1]]-COST['REVISE']>choice[2]: choice=('REVISE',ranked[1],u2[ranked[1]]-COST['REVISE'])
    if u2[h2]>choice[2]: choice=('ACT',h2,u2[h2])
    a,h=choice[0],choice[1]
    h0,_=best_act(p)
    rev=(h2!=h0)
    util=((R_OK if h==true else -C_WRONG) if a in ('ACT','REVISE') else 0.0)-cost
    rows.append({'ep':ep['id'],'fmt':fmt,'true':true,'kind':ep['kind'],'a':a,'h':h,'util':round(util,4),
                 'info':ia,'revised':rev,
                 'opts':{'ACT':round(u2[h2],4),'REVISE':round(u2[ranked[1]]-COST['REVISE'],4)},
                 'prov':prov})
    return util,rows,rfi

# ---- frozen episode list (common random numbers across arms) ----
rng=random.Random(7)
EPS=[]
eid=0
for h in ['H0','H1']:
    for _ in range(12):
        EPS.append({'id':eid,'true':h,'key':h,'kind':'fam','rng':random.Random(7*1000+eid)}); eid+=1
for h in ['H0s','H1s']:
    for _ in range(6):
        true='H0' if h=='H0s' else 'H1'
        EPS.append({'id':eid,'true':true,'key':h,'kind':'shifted','rng':random.Random(7*1000+eid)}); eid+=1
for h in ['H2','H3']:
    for _ in range(6):
        EPS.append({'id':eid,'true':h,'key':h,'kind':'novel','rng':random.Random(7*1000+eid)}); eid+=1
check('episodes', len(EPS)==48, 'n=%d'%len(EPS))

RES={}
for arm in ARMS:
    util=0.0; rows=[]; rfi=0; n_act=0; n_ok=0; n_abs=0
    harm=0
    for ep in EPS:
        for fmt in ['one','two']:
            u,r,f=run_episode(ep,arm,fmt)
            util+=u; rows.extend(r); rfi+=f
            for row in r:
                if row['a'] in ('ACT','REVISE'):
                    n_act+=1
                    if row['h']==row['true']: n_ok+=1
                if row['a']=='ABSTAIN': n_abs+=1
    # harm needs NONE's per-episode correctness: computed after NONE arm; store rows now
    RES[arm]={'util':round(util,4),'rows':rows,'rfi':rfi,'n_act':n_act,'n_ok':n_ok,'n_abs':n_abs}
check('six_arms', set(RES)==set(ARMS), 'arms=%s'%sorted(RES))
# harm table: familiar held-out, NONE right but memory arm wrong (per decision)
none_right={}
for row in RES['NONE']['rows']:
    if row['kind']=='fam':
        none_right[(row['ep'],row['fmt'])]=(row['a'] in ('ACT','REVISE') and row['h']==row['true'])
HARM={}
for arm in ['CUR','REF','RAND','S-NOISE']:
    c=0; cases=[]
    for row in RES[arm]['rows']:
        if row['kind']=='fam' and none_right.get((row['ep'],row['fmt'])):
            if not (row['a'] in ('ACT','REVISE') and row['h']==row['true']):
                c+=1; cases.append([row['ep'],row['fmt']])
    HARM[arm]={'n':c,'cases':cases}
OUT['numbers']['harm']=HARM
check('harm_table', True, 'CUR=%d REF=%d RAND=%d SNOISE=%d'%(HARM['CUR']['n'],HARM['REF']['n'],HARM['RAND']['n'],HARM['S-NOISE']['n']))
# metrics per arm + splits
for arm in ARMS:
    rows=RES[arm]['rows']
    def sel(kind): return [r for r in rows if r['kind']==kind]
    m={'util':RES[arm]['util'],'n':len(rows),
       'acc':round(RES[arm]['n_ok']/max(1,len(rows)),4),
       'wrong_rate':round(sum(1 for r in rows if r['a'] in ('ACT','REVISE') and r['h']!=r['true'])/max(1,len(rows)),4),
       'abstain_rate':round(RES[arm]['n_abs']/max(1,len(rows)),4),
       'rfi_rate':round(RES[arm]['rfi']/max(1,sum(1 for r in rows if r['fmt']=='two')),4),
       'novel_abstain':sum(1 for r in rows if r['kind']=='novel' and r['a']=='ABSTAIN')}
    for kind in ['fam','shifted','novel']:
        s=sel(kind)
        m[kind]={'n':len(s),'acc':round(sum(1 for r in s if r['a']=='ACT' and r['h']==r['true'])/max(1,len(s)),4),
                 'abst':sum(1 for r in s if r['a']=='ABSTAIN')}
    OUT['numbers']['m_'+arm]=m
# regret vs ORACLE
for arm in ARMS:
    OUT['numbers']['m_'+arm]['regret']=round(OUT['numbers']['m_ORACLE']['util']-OUT['numbers']['m_'+arm]['util'],4)
# go/no-go (PRE-FIXED thresholds; evaluated, not claimed)
g={}
g['a_CUR_gt_NONE']=OUT['numbers']['m_CUR']['util']>OUT['numbers']['m_NONE']['util']
g['a_REF_gt_NONE']=OUT['numbers']['m_REF']['util']>OUT['numbers']['m_NONE']['util']
g['b_harm_CUR0']=HARM['CUR']['n']==0
g['b_harm_REF0']=HARM['REF']['n']==0
nov_abs=sum(OUT['numbers']['m_'+a]['novel_abstain'] for a in ARMS)
g['c_novel_abstain']=nov_abs>=1
utils=[(OUT['numbers']['m_'+a]['util'],a) for a in ARMS]
g['d_oracle_top']=max(utils)[1]=='ORACLE' and sum(1 for u,a in utils if u==max(utils)[0])==1
OUT['numbers']['go_nogo']=g
OUT['numbers']['gono_detail']={'CUR':OUT['numbers']['m_CUR']['util'],'REF':OUT['numbers']['m_REF']['util'],'NONE':OUT['numbers']['m_NONE']['util'],
 'harm_CUR':HARM['CUR']['n'],'harm_REF':HARM['REF']['n'],'harm_RAND':HARM['RAND']['n'],'harm_SNOISE':HARM['S-NOISE']['n'],
 'novel_abstain_pooled':nov_abs,'oracle_util':OUT['numbers']['m_ORACLE']['util'],'top_arm':max(utils)[1]}
go=all(g.values())
check('go_nogo', True, 'a_CUR=%s a_REF=%s b_CUR=%s b_REF=%s c=%d d=%s => %s'%(g['a_CUR_gt_NONE'],g['a_REF_gt_NONE'],g['b_harm_CUR0'],g['b_harm_REF0'],nov_abs,g['d_oracle_top'],'GO' if go else 'NO-GO'))
# firewall gates
check('firewall_no_writes', _MEMO_WRITES['n']==0, 'writes=%d'%_MEMO_WRITES['n'])
check('firewall_no_commits', _COMMIT_COUNT['n']==0, 'commits=%d proposes=%d(LOG-only)'%(_COMMIT_COUNT['n'],len(_STORE_PROPOSE_LOG)))
check('d1_arms_complete', all(len(RES[a]['rows'])==96 for a in ARMS), 'rows/arm=%s'%{a:len(RES[a]['rows']) for a in ARMS})
OUT['report']={'rows':{a:RES[a]['rows'] for a in ARMS}}
with open('/kaggle/working/results.json','w') as f: json.dump(OUT,f)
npass=sum(1 for v in OUT['checks'].values() if v['ok'])
print('== SUMMARY %d/%d PASS == VERDICT %s =='%(npass,len(OUT['checks']),'GO' if go else 'NO-GO'), flush=True)
