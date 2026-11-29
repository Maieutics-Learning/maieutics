# U71-TWIN-1 kernel v1 (twin spec v1.2 exact; freeze/cold-diag/boot/handshake/revert; no bar moves)
# Repo: thousandbrainsproject/tbp.monty @ a82d8a087240d03723a64c981187ec5cee6d556e
# CPU-only, internet on, 0 GPU. T21 gates print SELFT-GATE lines; verdict last.
import subprocess, os, datetime, re, json, math, hashlib, struct, platform

WORK = "/kaggle/working"
REPO = os.path.join(WORK, "tbp.monty")
SHA = "a82d8a087240d03723a64c981187ec5cee6d556e"
RUNTIME_DEPS = ("hydra-core omegaconf pydantic pandas pillow matplotlib numpy "
    "numpy-quaternion scikit-image scikit-learn scipy sympy tqdm typing-extensions "
    "importlib_resources pytest pytest-xdist hypothesis parameterized")

def sh(cmd, cwd=None, tail=8, timeout=3000):
    p = subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=timeout)
    out = (p.stdout or "") + (p.stderr or "")
    lines = out.strip().splitlines()
    print("$ " + cmd[:130] + " -> exit " + str(p.returncode), flush=True)
    for ln in lines[-tail:]:
        print("  | " + ln[:250], flush=True)
    return p.returncode, out

print("SELFT-START " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
rc, _ = sh("git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git " + REPO, cwd=WORK)
if rc != 0: print("SELFT-GATE CLONE=fail", flush=True); raise SystemExit(10)
rc, out = sh("git fetch --depth 1 origin " + SHA + " && git checkout " + SHA + " && git rev-parse HEAD", cwd=REPO)
m = re.search(r"\b[0-9a-f]{40}\b", out)
print("SELFT-GATE S3a-SHA=" + ("ok" if (rc == 0 and m and m.group(0) == SHA) else "fail"), flush=True)
if not (rc == 0 and m and m.group(0) == SHA): raise SystemExit(11)
sh("timeout 1200 pip install --quiet " + RUNTIME_DEPS + " ; echo RDEPS_EXIT=$?", cwd=REPO, tail=4)
sh("timeout 1200 pip install --quiet torch-scatter torch-sparse -f https://data.pyg.org/whl/torch-2.11.0+cpu.html ; echo PYG_EXIT=$?", cwd=REPO, tail=3)
rc, out = sh("timeout 600 pip install --quiet --ignore-requires-python --no-deps -e . ; echo NODEPS_EXIT=$?", cwd=REPO, tail=4)
rc, out = sh("python -c \"import numpy, sys; print(\'NPY\', numpy.__version__, sys.version.split()[0]); import tbp.monty.frameworks.models.object_model as om; print(\'IMPORT_OK\', hasattr(om, \'GraphObjectModel\'))\" 2>&1", cwd=REPO, tail=8)
import_ok = "IMPORT_OK True" in out
print("SELFT-GATE IMPORT=" + ("ok" if import_ok else "fail"), flush=True)
if not import_ok: raise SystemExit(12)
