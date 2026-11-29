# U71-2M-KAG K1 CPU kernel (KAG v1.0, frozen 2026-11-28; T15b-filed exact bytes)
# Repo: thousandbrainsproject/tbp.monty @ a82d8a087240d03723a64c981187ec5cee6d556e (main, 2026-11-25)
# Gate K1 PASS = import ok + no-simulator unit tests green (evidence/graph/hierarchy subset).
# CPU-only kernel, internet on, 0 GPU spend. Repo-native entry points only (pytest on tests/).
import subprocess, sys, os, datetime, re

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

def sh(cmd, cwd=None, tail=30):
    p = subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=3000)
    out = (p.stdout or "") + (p.stderr or "")
    lines = out.strip().splitlines()
    print("$ " + cmd + " -> exit " + str(p.returncode), flush=True)
    for ln in lines[-tail:]:
        print("  | " + ln[:300], flush=True)
    return p.returncode, out

print("K1-START " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
print("K1-SHA " + SHA, flush=True)

rc, _ = sh("git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git " + REPO, cwd=WORK)
if rc != 0:
    print("K1-GATE IMPORT=fail CLONE=fail", flush=True)
    raise SystemExit(10)
rc, _ = sh("git fetch --depth 1 origin " + SHA + " && git checkout " + SHA + " && git rev-parse HEAD", cwd=REPO)
if rc != 0:
    print("K1-GATE IMPORT=fail CHECKOUT=fail", flush=True)
    raise SystemExit(11)

rc, _ = sh("pip install --quiet -e . 2>&1 | tail -5; echo PIP_EXIT=$?", cwd=REPO)
rc2, out2 = sh("pip show tbp-monty 2>/dev/null | head -6; python -c \"import tbp.monty; print('IMPORT_OK', tbp.monty.__file__)\"", cwd=REPO)
import_ok = ("IMPORT_OK" in out2)
print("K1-GATE IMPORT=" + ("ok" if import_ok else "fail"), flush=True)
if not import_ok:
    raise SystemExit(12)

junit = os.path.join(WORK, "k1-junit.xml")
pytest_txt = os.path.join(WORK, "k1-pytest.txt")
cmd = "python -m pytest -q --junitxml=" + junit + " " + " ".join(SUBSET) + " 2>&1 | tee " + pytest_txt + "; echo PYTEST_EXIT=${PIPESTATUS[0]}"
rc, out = sh(cmd, cwd=REPO, tail=40)
m = re.search(r"PYTEST_EXIT=(\d+)", out)
pexit = int(m.group(1)) if m else 99
summ = ""
for ln in out.strip().splitlines()[::-1]:
    if re.search(r"\d+ (passed|failed|error)", ln):
        summ = ln.strip()[:300]
        break
print("K1-GATE PYTEST_EXIT=" + str(pexit) + " SUMMARY=" + summ, flush=True)
print("K1-GATE " + ("PASS" if (import_ok and pexit == 0) else "HALT"), flush=True)
print("K1-END " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
