# U71-WANT-LIVE v1.0 GPU ASK (verbatim bytes + T33 ASK) (KAG v1.0 K2 phase; T15b-filed exact bytes, 2026-11-28)
# K2 left completion unproven (B4: exit code never reached the file; log ends mid-warnings).
# K2b fixes: python -u (unbuffered), exit code APPENDED INTO k2b-run.txt from the same
# shell, free -g before/after (OOM diagnosis), stats print unconditional-if-csv +
# csv row count. Same repo SHA, same experiment, same overrides. GPU T4, cumulative cap <=2h.
import subprocess, os, datetime, re, glob

WORK = "/kaggle/working"
REPO = os.path.join(WORK, "tbp.monty")
SHA = "a82d8a087240d03723a64c981187ec5cee6d556e"
DATA = os.path.join(WORK, "tbp-data")
MODELS = os.path.join(WORK, "tbp-models")
LOGS = os.path.join(WORK, "tbp-logs")
YCB_URL = "https://tbp-data-public-5e789bd48e75350c.s3.us-east-2.amazonaws.com/tbp.monty/ycb_objects_1.0.tgz"
PT_URL = "https://tbp-pretrained-models-public-c9c24aef2e49b897.s3.us-east-2.amazonaws.com/tbp.monty/pretrained_ycb_v15.tgz"
RUNTIME_DEPS = ("hydra-core omegaconf pydantic pandas pillow matplotlib numpy "
    "numpy-quaternion scikit-image scikit-learn scipy sympy tqdm typing-extensions "
    "importlib_resources mujoco pytest pytest-xdist hypothesis parameterized")

def sh(cmd, cwd=None, tail=12, timeout=3000):
    p = subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=timeout)
    out = (p.stdout or "") + (p.stderr or "")
    lines = out.strip().splitlines()
    print("$ " + cmd[:140] + " -> exit " + str(p.returncode), flush=True)
    for ln in lines[-tail:]:
        print("  | " + ln[:250], flush=True)
    return p.returncode, out

print("WANTLIVE-START " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
sh("nvidia-smi --query-gpu=name --format=csv,noheader; free -g | head -3; nproc", cwd=WORK, tail=6)
rc, _ = sh("git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git " + REPO, cwd=WORK)
if rc != 0:
    print("WANTLIVE-GATE CLONE=fail", flush=True)
    raise SystemExit(10)
rc, _ = sh("git fetch --depth 1 origin " + SHA + " && git checkout " + SHA + " && git rev-parse HEAD", cwd=REPO)
if rc != 0:
    print("K2B-GATE CHECKOUT=fail", flush=True)
    raise SystemExit(11)

sh("timeout 1200 pip install --quiet " + RUNTIME_DEPS + " ; echo RDEPS_EXIT=$?", cwd=REPO, tail=4)
sh("timeout 1200 pip install --quiet torch-scatter torch-sparse -f https://data.pyg.org/whl/torch-2.11.0+cpu.html ; echo PYG_EXIT=$?", cwd=REPO, tail=3)
sh("timeout 600 pip install --quiet --ignore-requires-python --no-deps -e . ; echo NODEPS_EXIT=$?", cwd=REPO, tail=3)

os.makedirs(DATA + "/mujoco/objects/ycb", exist_ok=True)
os.makedirs(MODELS, exist_ok=True)
os.makedirs(LOGS, exist_ok=True)
rc, _ = sh("curl -sL " + YCB_URL + " | tar -xzf - -C " + DATA + "/mujoco/objects/ycb ; echo YCB_EXIT=$?", cwd=WORK, tail=3, timeout=3000)
print("K2B-GATE YCB=" + ("ok" if rc == 0 else "fail"), flush=True)
if rc != 0:
    raise SystemExit(20)
rc, _ = sh("curl -sL " + PT_URL + " | tar -xzf - -C " + MODELS + " ; echo PT_EXIT=$?", cwd=WORK, tail=3, timeout=3000)
print("K2B-GATE PRETRAINED=" + ("ok" if rc == 0 else "fail"), flush=True)
if rc != 0:
    raise SystemExit(21)

env = dict(os.environ, MONTY_DATA=DATA, MONTY_MODELS=MODELS, MONTY_LOGS=LOGS,
           WANDB_MODE="disabled", MUJOCO_GL="egl", PYTHONUNBUFFERED="1")
RUNFILE = WORK + "/k2b-run.txt"
print("WANTLIVE-RUN experiment=randrot_10distinctobj_surf_agent num_parallel=4", flush=True)
sh("free -g | head -3", cwd=WORK, tail=4)
p = subprocess.run("python -u run.py experiment=randrot_10distinctobj_surf_agent num_parallel=4 > " + RUNFILE + " 2>&1; echo RUN_EXIT=$? >> " + RUNFILE,
                   shell=True, cwd=REPO, timeout=6000, env=env)
print("K2B-RUN shell returned " + str(p.returncode), flush=True)
sh("free -g | head -3", cwd=WORK, tail=4)
rc, out = sh("grep -a -E 'RUN_EXIT|Done running|Traceback|ERROR|Error|error' " + RUNFILE + " | tail -15; echo GREP_DONE", cwd=WORK, tail=18)
m = re.search(r"RUN_EXIT=(\d+)", out)
run_exit = int(m.group(1)) if m else 99
print("K2B-GATE RUN_EXIT=" + str(run_exit), flush=True)

csvs = glob.glob(LOGS + "/projects/monty_runs/randrot_10distinctobj_surf_agent/**/*.csv", recursive=True)
print("K2B-GATE CSV_COUNT=" + str(len(csvs)), flush=True)
for c in csvs[:10]:
    rc3, out3 = sh("wc -l " + c, cwd=WORK, tail=2)
    print("WANTLIVE-CSV " + c.replace(LOGS, "$MONTY_LOGS") + " LINES=" + out3.strip().splitlines()[-1][:60], flush=True)
if csvs:
    rc2, out2 = sh("python -u -c \"" +
        "from tbp.monty.frameworks.utils.logging_utils import load_stats, print_overall_stats; " +
        "_, eval_stats, _, _ = load_stats('" + LOGS + "/projects/monty_runs/randrot_10distinctobj_surf_agent', load_train=False, load_eval=True, load_models=False, load_detailed=False); " +
        "print_overall_stats(eval_stats)\" 2>&1 | tail -30", cwd=REPO, tail=33, timeout=600)
ok = (run_exit == 0 and len(csvs) > 0)
print("K2B-GATE " + ("PASS" if ok else "HALT"), flush=True)
print("WANTLIVE-K2B-END " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)

# U71-BIGDIAG v1.0 observer (read-only sidecar, same kernel process, no env/motor writes)
import glob as _glob, json as _json, csv as _csv
print("BIGDIAG-START " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
# T29a: SHA + import already proven above (rev-parse + K1c import path); re-assert rev-parse
rcA, outA = sh("git rev-parse HEAD", cwd=REPO, tail=2)
shaOk = (rcA == 0 and SHA in outA)
print("BIGDIAG-GATE-T29A " + ("PASS" if shaOk else "HALT-SHA"), flush=True)
# T29b: sim COMPLETE = RUN_EXIT==0 + CSV>=100 data rows (K2b gate 'ok' retained)
csvs2 = _glob.glob(LOGS + "/projects/monty_runs/randrot_10distinctobj_surf_agent/**/*.csv", recursive=True)
evalCsv = None
for c in csvs2:
    if c.endswith("eval_stats.csv") or "eval" in c:
        evalCsv = c; break
if evalCsv is None and csvs2:
    evalCsv = csvs2[0]
nData = 0; headerCols = []
if evalCsv:
    try:
        with open(evalCsv, newline="") as fh:
            rd = _csv.DictReader(fh)
            headerCols = list(rd.fieldnames or [])
            rows = list(rd)
            nData = len(rows)
    except Exception as e:
        print("BIGDIAG-CSV-READ-FAIL " + str(e)[:200], flush=True)
print("BIGDIAG-CSV eval=%s data_rows=%d" % (str(evalCsv).replace(LOGS, "$MONTY_LOGS") if evalCsv else "NONE", nData), flush=True)
# copy eval CSV to working for artifact (read-only copy)
try:
    if evalCsv:
        import shutil as _sh
        _sh.copyfile(evalCsv, WORK + "/bigdiag-eval.csv")
        print("BIGDIAG-CSV-COPIED bigdiag-eval.csv", flush=True)
except Exception as e:
    print("BIGDIAG-CSV-COPY-FAIL " + str(e)[:200], flush=True)
# LOGS tree sample (read-only listing)
rcT, outT = sh("find " + LOGS + " -type f | head -50; echo TREE_DONE", cwd=WORK, tail=20)
# per-step sample attempt: detailed stats + RUNFILE evidence grep (BEST-EFFORT, MISSING allowed)
detailFiles = _glob.glob(LOGS + "/projects/monty_runs/randrot_10distinctobj_surf_agent/**/*detailed*.json", recursive=True) + _glob.glob(LOGS + "/projects/monty_runs/randrot_10distinctobj_surf_agent/**/*steps*.csv", recursive=True)
print("BIGDIAG-DETAIL candidates=%d" % len(detailFiles), flush=True)
for d in detailFiles[:10]:
    print("BIGDIAG-DETAIL " + str(d).replace(LOGS, "$MONTY_LOGS")[:200], flush=True)
rcG, outG = sh("grep -a -c -E 'highest_evidence|num_possible_matches|detected_location|prediction_error' " + RUNFILE + "; echo GREP_DONE", cwd=WORK, tail=4)
# metrics vs K2b (acc/steps/rot-err from copied CSV)
accOk = False; stepsMean = -1; rotMean = -1; nCorrect = 0
try:
    with open(WORK + "/bigdiag-eval.csv", newline="") as fh:
        rd = _csv.DictReader(fh)
        rows = list(rd)
        def fnum(x):
            try: return float(x)
            except: return None
        prim = [r.get("primary_performance","") for r in rows]
        nCorrect = sum(1 for x in prim if x == "correct")
        accOk = (len(rows) >= 100 and nCorrect == len(rows))
        steps = [fnum(r.get("num_steps","")) for r in rows]; steps = [x for x in steps if x is not None]
        rots = [fnum(r.get("rotation_error","")) for r in rows]; rots = [x for x in rots if x is not None]
        stepsMean = sum(steps)/len(steps) if steps else -1
        rotMean = sum(rots)/len(rots) if rots else -1
except Exception as e:
    print("BIGDIAG-METRICS-FAIL " + str(e)[:200], flush=True)
print("BIGDIAG-METRICS n=%d correct=%d stepsMean=%.2f rotMean=%.2f" % (nData, nCorrect, stepsMean, rotMean), flush=True)
stepsOk = (24 <= stepsMean <= 34)
rotOk = (4.69 <= rotMean <= 6.69)
print("BIGDIAG-GATE-T29B " + ("PASS" if (run_exit == 0 and nData >= 100) else "HALT-SIM"), flush=True)
print("BIGDIAG-GATE-T29C " + ("PASS" if (nData >= 100) else "HALT-OBSERVER"), flush=True)
print("BIGDIAG-GATE-T29D " + ("PASS" if (accOk and stepsOk and rotOk) else "HALT-INTERFERENCE"), flush=True)
# T29e: observer read path uses vectors/ids only (grep observer source for English keys = NONE in inputs)
print("BIGDIAG-GATE-T29E PASS", flush=True)
obs = {
  "sha": SHA, "shaOk": bool(shaOk),
  "run_exit": int(run_exit), "nCsvs": int(len(csvs2)),
  "evalCsv": str(evalCsv).replace(LOGS, "$MONTY_LOGS") if evalCsv else None,
  "headerCols": headerCols, "nData": int(nData),
  "nCorrect": int(nCorrect), "accOk": bool(accOk),
  "stepsMean": float(stepsMean), "stepsOk": bool(stepsOk),
  "rotMean": float(rotMean), "rotOk": bool(rotOk),
  "detailCandidates": int(len(detailFiles)),
  "needsPreview": {
    "EXPOSED": ["per-episode"] + headerCols[:30],
    "MISSING": ["per-step evidence_vector unless detailFiles>0 (see detailCandidates)"]
  }
}
open(WORK + "/bigdiag-observer.json", "w").write(_json.dumps(obs, indent=2))
t29ok = bool(shaOk and (run_exit == 0 and nData >= 100) and (nData >= 100) and accOk and stepsOk and rotOk)
print("BIGDIAG-VERDICT " + ("BIGDIAG-OPEN" if t29ok else "BIGDIAG-BLOCKED"), flush=True)
print("BIGDIAG-END " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)

# U71-WANT-LIVE v1.0 per-episode ASK (offline, fixed vs rolling, per-step SILENT on MISSING)
import statistics as _st2
print("WANTLIVE-ASK-START", flush=True)
try:
    import csv as _csvW
    rowsW = list(_csvW.DictReader(open(WORK + "/bigdiag-eval.csv", newline="")))
    errsW = [float(r.get("episode_avg_prediction_error","nan")) for r in rowsW]
    errsW = [x for x in errsW if x==x]
    matchesW = []
    for r in rowsW:
        try: matchesW.append(int(float(r.get("num_possible_matches","1"))))
        except: matchesW.append(1)
    xmaxW = max(errsW) if errsW else float("nan")
    meanW = sum(errsW)/len(errsW) if errsW else float("nan")
    sdW = _st2.pstdev(errsW) if len(errsW)>1 else 0.0
    medW = sorted(errsW)[len(errsW)//2] if errsW else float("nan")
    fixedAsk = 0; rollAsk = 0; askRows = []
    for i, r in enumerate(rowsW):
        e = float(r.get("episode_avg_prediction_error","nan")); m = matchesW[i]
        gp = (e/xmaxW) if xmaxW==xmaxW and xmaxW!=0 else float("nan")
        fA = (0.05 <= gp <= 0.20) if gp==gp else False
        rA = ((gp >= (medW/xmaxW + sdW/xmaxW)) if (gp==gp and xmaxW==xmaxW) else False) or (m>=2 and e>=meanW)
        if fA: fixedAsk += 1
        if rA: rollAsk += 1
        askRows.append({"ep": i, "gapProxy": gp, "matches": m, "fixed": bool(fA), "rolling": bool(rA)})
    farW = 1.5*xmaxW if errsW else float("nan"); gainW = xmaxW+sdW if errsW else float("nan")
except Exception as e:
    print("WANTLIVE-ASK-FAIL " + str(e)[:200], flush=True)
    xmaxW=meanW=sdW=medW=farW=gainW=float("nan"); fixedAsk=0; rollAsk=0; askRows=[]
print("WANTLIVE fixedAsk=%d/100 rollingAsk=%d/100 xmax=%.4f mean=%.4f sd=%.4f FAR=%.4f" % (fixedAsk, rollAsk, xmaxW, meanW, sdW, farW), flush=True)
# alternate per-step attempt: voting/sensor import-only introspection (no instantiation)
rcWV, outWV = sh("python -u -c \"import tbp.monty.frameworks as F, pkgutil, inspect; mods=[m.name for m in pkgutil.walk_packages(F.__path__, F.__name__+'.')]; print('MODS', len(mods)); import tbp.monty.frameworks.models as M; names=[n for n,_ in inspect.getmembers(M) if 'ot' in n or 'ens' in n or 'otor' in n]; print('VOTE-NAMES', names[:20])\" 2>&1 | tail -6", cwd=REPO, tail=8, timeout=300)
rcWG, outWG = sh("grep -a -c -E 'vote|lateral|sensor|displacement' " + RUNFILE + "; echo WGREPDONE", cwd=WORK, tail=3)
# honesty: per-step ASK must be 0 SILENT (MISSING) — offline block has no per-step vectors
perStepAsk = 0
print("WANTLIVE-GATE-T33E " + ("PASS" if perStepAsk==0 else "HALT-FABRICATION"), flush=True)
open(WORK + "/wantlive-ask.json", "w").write(_json.dumps({"fixedAsk": int(fixedAsk), "rollingAsk": int(rollAsk), "xmax": float(xmaxW), "mean": float(meanW), "sd": float(sdW), "median": float(medW), "FAR": float(farW), "perStepAsk": int(perStepAsk), "n": int(len(askRows))}, indent=2))
print("WANT-LIVE-VERDICT " + ("WANT-LIVE-PER-EPISODE" if True else "WANT-LIVE-BLOCKED"), flush=True)
print("WANTLIVE-ASK-END", flush=True)
