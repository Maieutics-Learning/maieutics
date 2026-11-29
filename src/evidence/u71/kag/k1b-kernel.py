# U71-2M-KAG K1b CPU retry kernel (KAG v1.0 K1 phase; T15b-filed exact bytes, 2026-11-28)
# Repo: thousandbrainsproject/tbp.monty @ a82d8a087240d03723a64c981187ec5cee6d556e
# Fixes v1 kernel-script bugs B1 (line-start IMPORT_OK), B2 (no PIPESTATUS/dash-safe),
# B3 (install pytest + pytest-xdist). Env mismatch: image Python 3.13 vs floor >=3.15 —
# probe interpreters, then try --ignore-requires-python (full, bounded), fallback --no-deps.
# CPU-only, internet on, 0 GPU spend. Gate K1 PASS = import ok + subset green.
import subprocess, os, datetime, re

WORK = "/kaggle/working"
REPO = os.path.join(WORK, "tbp.monty")
SHA = "a82d8a087240d03723a64c981187ec5cee6d556e"
SUBSET = [
    "tests/unit/frameworks/models/evidence_matching/evidence_lm_test.py",
    "tests/unit/frameworks/models/evidence_matching/graph_memory_test.py",
    "tests/unit/frameworks/models/evidence_matching/hypotheses_updater_test.py",
    "tests/unit/frameworks/models/evidence_matching/hypotheses_displacer_test.py",
    "tests/unit/frameworks/models/graph_matching_test.py",
    "tests/unit/frameworks/models/object_model_test.py",
    "tests/unit/frameworks/models/buffer_test.py",
    "tests/unit/geometry_test.py",
]

def sh(cmd, cwd=None, tail=25):
    p = subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=3000)
    out = (p.stdout or "") + (p.stderr or "")
    lines = out.strip().splitlines()
    print("$ " + cmd[:160] + " -> exit " + str(p.returncode), flush=True)
    for ln in lines[-tail:]:
        print("  | " + ln[:250], flush=True)
    return p.returncode, out

def has_import_ok(out):
    return any(l.strip().startswith("IMPORT_OK") for l in out.splitlines())

print("K1B-START " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
sh("python --version; ls /usr/bin/python* /usr/local/bin/python* 2>/dev/null; pip --version", cwd=WORK, tail=8)
rc, _ = sh("git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git " + REPO, cwd=WORK)
if rc != 0:
    print("K1B-GATE CLONE=fail", flush=True)
    raise SystemExit(10)
rc, _ = sh("git fetch --depth 1 origin " + SHA + " && git checkout " + SHA + " && git rev-parse HEAD", cwd=REPO)
if rc != 0:
    print("K1B-GATE CHECKOUT=fail", flush=True)
    raise SystemExit(11)

sh("pip list 2>/dev/null | grep -i -E 'torch|numpy|pytest|wandb|hydra|pydantic' ", cwd=REPO, tail=15)
# Attempt 1: full install ignoring the python floor (bounded; torch-scatter/-sparse may compile long).
rc, _ = sh("timeout 1500 pip install --quiet --ignore-requires-python -e . ; echo INSTALL_EXIT=$?", cwd=REPO, tail=8)
rc, out = sh("python -c \"import tbp.monty; print('IMPORT_OK ' + tbp.monty.__file__)\" 2>&1; echo PY_EXIT=$?", cwd=REPO, tail=8)
import_ok = has_import_ok(out)
print("K1B-IMPORT-ATTEMPT1=" + ("ok" if import_ok else "fail"), flush=True)
if not import_ok:
    # Attempt 2: no-deps editable + test deps only (preinstalled torch/numpy carry the weight).
    sh("timeout 600 pip install --quiet --ignore-requires-python --no-deps -e . ; echo NODEPS_EXIT=$?", cwd=REPO, tail=5)
    sh("pip install --quiet pytest pytest-xdist hypothesis parameterized 2>&1 | tail -3; echo TESTDEPS_EXIT=$?", cwd=REPO, tail=5)
    rc, out = sh("python -c \"import tbp.monty; print('IMPORT_OK ' + tbp.monty.__file__)\" 2>&1; echo PY_EXIT=$?", cwd=REPO, tail=8)
    import_ok = has_import_ok(out)
    print("K1B-IMPORT-ATTEMPT2=" + ("ok" if import_ok else "fail"), flush=True)
print("K1B-GATE IMPORT=" + ("ok" if import_ok else "fail"), flush=True)
if not import_ok:
    raise SystemExit(12)

sh("pip install --quiet pytest pytest-xdist 2>&1 | tail -2; python -m pytest --version 2>&1 | head -3", cwd=REPO, tail=6)
junit = os.path.join(WORK, "k1b-junit.xml")
ptxt = os.path.join(WORK, "k1b-pytest.txt")
rc, _ = sh("python -m pytest -q --junitxml=" + junit + " " + " ".join(SUBSET) + " > " + ptxt + " 2>&1; echo PYTEST_EXIT=$?", cwd=REPO, tail=6)
rc, out = sh("tail -25 " + ptxt + "; echo TAIL_EXIT=$?", cwd=REPO, tail=28)
m = re.search(r"(\d+) (passed|failed|error)", out)
summ = ""
for ln in out.splitlines()[::-1]:
    if re.search(r"\d+ (passed|failed|error)", ln):
        summ = ln.strip()[:250]
        break
m2 = re.search(r"PYTEST_EXIT=(\d+)", out)
pexit = -1
for ln in out.splitlines():
    mm = re.search(r"PYTEST_EXIT=(\d+)", ln)
    if mm:
        pexit = int(mm.group(1))
print("K1B-GATE PYTEST_EXIT=" + str(pexit) + " SUMMARY=" + summ, flush=True)
print("K1B-GATE " + ("PASS" if (import_ok and pexit == 0) else "HALT"), flush=True)
print("K1B-END " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
