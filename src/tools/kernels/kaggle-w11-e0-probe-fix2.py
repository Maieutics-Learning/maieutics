# W11-E0 probe fix2: clone+editable recipe (K1c precedent), tbp.monty 0.58.0 CPU.
# Standing: W11 per-submit order 2x; this is W11's E0 gate, attempt 2.
# Fix vs v1: v1 `pip install tbp.monty==0.58.0` builds torch-sparse from source
# (known killer, K1b/Option-A precedent). fix2: pre-install torch-scatter/sparse
# via PyG wheels FIRST, then clone v0.58.0 + editable --no-deps (no dep build),
# then runtime deps parsed from pyproject (skip torch*/scatter/sparse).
# Record-only, never crash. Results -> results.json.
import json
import os
import platform
import re
import subprocess
import sys
import traceback

CHECKS = []

def check(name, ok, detail=""):
    CHECKS.append({"name": name, "ok": bool(ok), "detail": str(detail)[:400]})

def run(cmd, timeout=590):
    try:
        p = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
        tail = (p.stdout or "")[-400:] + " ||| " + (p.stderr or "")[-400:]
        return p.returncode, tail
    except Exception as e:
        return -1, "run-exc: " + str(e)[:300]

check("e0_python", True, platform.python_version())
try:
    import torch
    check("e0_torch", True, str(torch.__version__) + " cuda=" + str(torch.cuda.is_available()))
except Exception as e:
    check("e0_torch", False, str(e)[:200])

# 1. PyG wheels FIRST (working binaries, no source build)
rc, tail = run([sys.executable, "-m", "pip", "install", "--quiet",
                "--find-links", "https://data.pyg.org/whl/torch-2.11.0+cpu.html",
                "torch-scatter", "torch-sparse"])
check("e0_pyg_first", rc == 0, "rc=" + str(rc) + " " + tail[-250:])

# 2. clone v0.58.0
if not os.path.isdir("/kaggle/working/tbpm"):
    rc, tail = run(["git", "clone", "--depth", "1", "--branch", "v0.58.0",
                    "https://github.com/thousandbrainsproject/tbp.monty.git",
                    "/kaggle/working/tbpm"])
    check("e0_clone", rc == 0, "rc=" + str(rc) + " " + tail[-250:])
else:
    check("e0_clone", True, "exists")
rc, tail = run(["git", "-C", "/kaggle/working/tbpm", "rev-parse", "HEAD"])
check("e0_checkout", rc == 0 and tail.startswith("11cc035"),
      tail[-120:])

# 3. runtime deps from pyproject (skip torch/scatter/sparse/habitat)
deps = []
try:
    txt = open("/kaggle/working/tbpm/pyproject.toml").read()
    m = re.search(r"dependencies\s*=\s*\[(.*?)\]", txt, re.S)
    if m:
        for line in m.group(1).splitlines():
            line = line.strip().strip(",").strip("\"'")
            if not line or line.startswith("#"):
                continue
            low = line.lower()
            if low.startswith(("torch", "habitat")):
                continue
            deps.append(line)
    check("e0_pyproject_parse", bool(deps), str(len(deps)) + " deps")
except Exception as e:
    check("e0_pyproject_parse", False, str(e)[:200])
if deps:
    rc, tail = run([sys.executable, "-m", "pip", "install", "--quiet"] + deps)
    check("e0_runtime_deps", rc == 0, "rc=" + str(rc) + " " + tail[-250:])
    try:
        import torch_geometric
        check("e0_tg_import", True, str(torch_geometric.__version__))
    except Exception as e:
        check("e0_tg_import", False, str(e)[:200])

# 4. editable --no-deps (never builds torch-sparse)
rc, tail = run([sys.executable, "-m", "pip", "install", "--quiet", "--no-deps",
                "-e", "/kaggle/working/tbpm"])
check("e0_editable", rc == 0, "rc=" + str(rc) + " " + tail[-250:])

# 5. import + signature
try:
    from tbp.monty.frameworks.models.evidence_matching.learning_module import (
        EvidenceGraphLM,
    )
    check("e0_import_lm", True, "EvidenceGraphLM")
except Exception as e:
    check("e0_import_lm", False, traceback.format_exc()[-350:])
    EvidenceGraphLM = None

import inspect
if EvidenceGraphLM is not None:
    try:
        sig = inspect.signature(EvidenceGraphLM.__init__)
        names = list(sig.parameters.keys())
        check("e0_sig_grid_params",
              "max_graph_size" in names and "num_model_voxels_per_dim" in names,
              "nparams=" + str(len(names)))
        req = [k for k, v in sig.parameters.items()
               if v.default is inspect._empty and k != "self"]
        check("e0_sig_required", True, json.dumps(req[:24]))
    except Exception as e:
        check("e0_sig_grid_params", False, traceback.format_exc()[-300:])
else:
    check("e0_sig_grid_params", False, "no LM import")

# 6. instantiate 3 arms
ARMS = {"A": (32, 50), "B": (32, 200), "C": (32, 500)}
INST = {}
if EvidenceGraphLM is not None:
    for arm, (mgs, nv) in ARMS.items():
        try:
            lm = EvidenceGraphLM(max_graph_size=mgs,
                                 num_model_voxels_per_dim=nv)
            INST[arm] = lm
            got_mgs = getattr(lm, "max_graph_size", None)
            check("e0_inst_" + arm, True,
                  "mgs=" + str(mgs) + " nv=" + str(nv) +
                  " echo_mgs=" + str(got_mgs))
        except Exception as e:
            check("e0_inst_" + arm, False, traceback.format_exc()[-350:])

# 7. filing-path discovery
if INST:
    lm0 = next(iter(INST.values()))
    meths = [m for m in dir(lm0) if not m.startswith("__")]
    ltm = [m for m in meths
           if re.search("ltm|learn|memory|file|stm", m, re.I)]
    check("e0_methods_filing", True, json.dumps(ltm[:30]))
    try:
        from tbp.monty.geometry import Rotation
        import numpy as np
        lm0.detected_rotation_r = Rotation(np.eye(3))
        check("e0_rotation_identity_set", True, "identity set ok")
    except Exception as e:
        check("e0_rotation_identity_set", False, traceback.format_exc()[-300:])
else:
    check("e0_methods_filing", False, "no instances")

passed = sum(1 for c in CHECKS if c["ok"])
out = {"checks": CHECKS, "passed": passed, "total": len(CHECKS),
       "arms": list(INST.keys())}
with open("/kaggle/working/results.json", "w") as f:
    json.dump(out, f)
print("SUMMARY passed=" + str(passed) + "/" + str(len(CHECKS)) +
      " arms=" + json.dumps(list(INST.keys())))
for c in CHECKS:
    print(("PASS " if c["ok"] else "FAIL ") + c["name"] +
          (" :: " + c["detail"] if c["detail"] else ""))
