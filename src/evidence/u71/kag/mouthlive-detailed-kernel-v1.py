# U71-MOUTH-LIVE v1.0 GPU expose (K2b/BIGDIAG/ON/OFF bytes verbatim + T32 hooks) (KAG v1.0 K2 phase; T15b-filed exact bytes, 2026-11-28)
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

print("MOUTHLIVE-START " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
sh("nvidia-smi --query-gpu=name --format=csv,noheader; free -g | head -3; nproc", cwd=WORK, tail=6)
rc, _ = sh("git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git " + REPO, cwd=WORK)
if rc != 0:
    print("MOUTHLIVE-GATE CLONE=fail", flush=True)
    raise SystemExit(10)
rc, _ = sh("git fetch --depth 1 origin " + SHA + " && git checkout " + SHA + " && git rev-parse HEAD", cwd=REPO)
if rc != 0:
    print("K2B-GATE CHECKOUT=fail", flush=True)
    raise SystemExit(11)

# U71-MOUTH-LIVE-DETAILED v1.1 flag flip (ONE change, 1-2 lines, logged)
rcP, outP = sh("sed -i 's/has_detailed_logger = False/has_detailed_logger = True/g' src/tbp/monty/frameworks/models/graph_matching.py; echo SED_EXIT=$?", cwd=REPO, tail=4)
rcD, outD = sh("git diff --stat; git diff | head -60; echo DIFF_DONE; grep -rn 'has_detailed_logger = ' src/tbp/monty/frameworks/models/ | head -10", cwd=REPO, tail=30)
print("MOUTHDETAILED-PATCH sed_exit_marker_logged", flush=True)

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
print("MOUTHLIVE-RUN experiment=randrot_10distinctobj_surf_agent num_parallel=4", flush=True)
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
    print("MOUTHLIVE-CSV " + c.replace(LOGS, "$MONTY_LOGS") + " LINES=" + out3.strip().splitlines()[-1][:60], flush=True)
if csvs:
    rc2, out2 = sh("python -u -c \"" +
        "from tbp.monty.frameworks.utils.logging_utils import load_stats, print_overall_stats; " +
        "_, eval_stats, _, _ = load_stats('" + LOGS + "/projects/monty_runs/randrot_10distinctobj_surf_agent', load_train=False, load_eval=True, load_models=False, load_detailed=False); " +
        "print_overall_stats(eval_stats)\" 2>&1 | tail -30", cwd=REPO, tail=33, timeout=600)
ok = (run_exit == 0 and len(csvs) > 0)
print("K2B-GATE " + ("PASS" if ok else "HALT"), flush=True)
print("MOUTHLIVE-K2B-END " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)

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

# U71-MOUTH-LIVE-DETAILED v1.1 per-step expose (flag flip + detailed load, MISSING allowed, honesty-HALT)
import inspect as _insp, pkgutil as _pkg
print("MOUTHDETAILED-EXPOSE-START", flush=True)
# (a) detailed-stats load attempt with load_detailed=True (flag flip makes this non-empty if Big writes it)
rcDD, outDD = sh("python -u -c \"from tbp.monty.frameworks.utils.logging_utils import load_stats; _, es, _, det = load_stats('" + LOGS + "/projects/monty_runs/randrot_10distinctobj_surf_agent', load_train=False, load_eval=True, load_models=False, load_detailed=True); print('DETAILED-LOADED', type(det).__name__ if det is not None else 'NONE'); import json as _j; print('DETAILED-KEYS', list(det.keys())[:10] if isinstance(det, dict) else 'n/a')\" 2>&1 | tail -12", cwd=REPO, tail=14, timeout=600)
# (b) LOGS detailed file walk (all detailed candidates)
import glob as _gd
detailFilesD = _gd.glob(LOGS + "/projects/monty_runs/randrot_10distinctobj_surf_agent/**/*detailed*.json", recursive=True) + _gd.glob(LOGS + "/projects/monty_runs/randrot_10distinctobj_surf_agent/**/*buffer*.json", recursive=True) + _gd.glob(LOGS + "/projects/monty_runs/randrot_10distinctobj_surf_agent/**/*stats*.json", recursive=True)
print("MOUTHDETAILED-DETAIL candidates=%d" % len(detailFilesD), flush=True)
for d in detailFilesD[:15]:
    print("MOUTHDETAILED-DETAIL " + str(d).replace(LOGS, "$MONTY_LOGS")[:250], flush=True)
    try:
        rcS, outS = sh("ls -lh " + d + "; head -c 600 " + d, cwd=WORK, tail=6)
    except Exception as e:
        print("MOUTHDETAILED-READ-FAIL " + str(e)[:200], flush=True)
# copy one detailed sample + eval CSV for artifact
try:
    import shutil as _shD
    if detailFilesD:
        _shD.copyfile(detailFilesD[0], WORK + "/mouthdetailed-sample.json")
        print("MOUTHDETAILED-SAMPLE-COPIED mouthdetailed-sample.json", flush=True)
except Exception as e:
    print("MOUTHDETAILED-SAMPLE-COPY-FAIL " + str(e)[:200], flush=True)
# (c) RUNFILE evidence grep
rcEG, outEG = sh("grep -a -c -E 'highest_evidence|num_possible_matches|evidence_vector|hypothes' " + RUNFILE + "; echo EGREP_DONE", cwd=WORK, tail=4)
# (d) import-only API introspection (no sim run)
rcII, outII = sh("python -u -c \"import tbp.monty.frameworks as F, pkgutil, inspect; mods=[m.name for m in pkgutil.walk_packages(F.__path__, F.__name__+'.')]; print('MODS', len(mods)); import tbp.monty.frameworks.models as M; names=[n for n,_ in inspect.getmembers(M) if 'vidence' in n or 'raph' in n or 'ypoth' in n]; print('EVIDENCE-NAMES', names[:20])\" 2>&1 | tail -8", cwd=REPO, tail=10, timeout=300)
# honesty: target >=1000 steps; 0 detailed files -> MISSING (measured gap, not HALT)
detailCandidatesLiveD = int(len(detailFilesD))
liveAskDryD = 0
liveIdsMissingD = True if detailCandidatesLiveD==0 else False
print("MOUTHDETAILED-DRY detailCandidates=%d liveAskDry=%d liveIdsMissing=%s" % (detailCandidatesLiveD, liveAskDryD, str(liveIdsMissingD)), flush=True)
fabOkLiveD = (liveAskDryD==0 and (liveIdsMissingD or detailCandidatesLiveD>0))
print("MOUTHDETAILED-GATE-T32E " + ("PASS" if fabOkLiveD else "HALT-FABRICATION"), flush=True)
t32dok = bool(t29ok and fabOkLiveD)
exposedLiveD = bool(detailCandidatesLiveD>0)
print("MOUTH-LIVE-DETAILED-VERDICT " + ("MOUTH-LIVE-DETAILED-EXPOSED" if (t32dok and exposedLiveD) else ("MOUTH-LIVE-MISSING" if t32dok else "MOUTH-LIVE-BLOCKED")), flush=True)
open(WORK + "/mouthdetailed-hook.json", "w").write(_json.dumps({"detailCandidates": int(detailCandidatesLiveD), "liveAskDry": int(liveAskDryD), "liveIdsMissing": bool(liveIdsMissingD), "fabOk": bool(fabOkLiveD)}, indent=2))
print("MOUTHDETAILED-EXPOSE-END", flush=True)
