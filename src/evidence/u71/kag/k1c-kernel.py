# U71-2M-KAG K1c CPU retry kernel (KAG v1.0 K1 phase; T15b-filed exact bytes, 2026-11-28)
# Repo: thousandbrainsproject/tbp.monty @ a82d8a087240d03723a64c981187ec5cee6d556e
# K1b left: --no-deps editable ok, but 8/8 collection ERROR on missing hydra.
# K1c: install runtime deps EXCEPT torch family (image torch 2.11.0+cpu reused),
# torch-scatter/sparse from the PyG wheel index for torch-2.11.0+cpu; if those fail,
# run the subset anyway and let collection errors name the next missing piece.
# CPU-only, internet on, 0 GPU. Gate K1 PASS = import ok + subset green.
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
RUNTIME_DEPS = ("hydra-core omegaconf pydantic pandas pillow matplotlib numpy "
    "numpy-quaternion scikit-image scikit-learn scipy sympy tqdm typing-extensions "
    "importlib_resources pytest pytest-xdist hypothesis parameterized")

def sh(cmd, cwd=None, tail=20):
    p = subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=3000)
    out = (p.stdout or "") + (p.stderr or "")
    lines = out.strip().splitlines()
    print("$ " + cmd[:150] + " -> exit " + str(p.returncode), flush=True)
    for ln in lines[-tail:]:
        print("  | " + ln[:250], flush=True)
    return p.returncode, out

def has_import_ok(out):
    return any(l.strip().startswith("IMPORT_OK") for l in out.splitlines())

print("K1C-START " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
rc, _ = sh("git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git " + REPO, cwd=WORK)
if rc != 0:
    print("K1C-GATE CLONE=fail", flush=True)
    raise SystemExit(10)
rc, _ = sh("git fetch --depth 1 origin " + SHA + " && git checkout " + SHA + " && git rev-parse HEAD", cwd=REPO)
if rc != 0:
    print("K1C-GATE CHECKOUT=fail", flush=True)
    raise SystemExit(11)

sh("timeout 900 pip install --quiet " + RUNTIME_DEPS + " ; echo RDEPS_EXIT=$?", cwd=REPO, tail=6)
sh("timeout 900 pip install --quiet torch-scatter torch-sparse -f https://data.pyg.org/whl/torch-2.11.0+cpu.html ; echo PYG_EXIT=$?", cwd=REPO, tail=6)
sh("timeout 600 pip install --quiet --ignore-requires-python --no-deps -e . ; echo NODEPS_EXIT=$?", cwd=REPO, tail=4)
rc, out = sh("python -c \"import torch; print('TORCH', torch.__version__); import tbp.monty; print('IMPORT_OK ' + tbp.monty.__file__)\" 2>&1; echo PY_EXIT=$?", cwd=REPO, tail=10)
import_ok = has_import_ok(out)
print("K1C-GATE IMPORT=" + ("ok" if import_ok else "fail"), flush=True)
if not import_ok:
    raise SystemExit(12)

junit = os.path.join(WORK, "k1c-junit.xml")
rc, out = sh("python -m pytest -q --junitxml=" + junit + " " + " ".join(SUBSET) + " 2>&1; echo PYTEST_EXIT=$?", cwd=REPO, tail=30)
pexit = -1
summ = ""
for ln in out.splitlines():
    mm = re.search(r"PYTEST_EXIT=(\d+)", ln)
    if mm:
        pexit = int(mm.group(1))
for ln in out.splitlines()[::-1]:
    if re.search(r"\d+ (passed|failed|error)", ln):
        summ = ln.strip()[:250]
        break
print("K1C-GATE PYTEST_EXIT=" + str(pexit) + " SUMMARY=" + summ, flush=True)
print("K1C-GATE " + ("PASS" if (import_ok and pexit == 0) else "HALT"), flush=True)
print("K1C-END " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
