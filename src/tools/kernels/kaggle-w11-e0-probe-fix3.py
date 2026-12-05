# W11-E0 probe fix3: same-process import (sys.path) + torch-geometric kept.
# Standing: W11 per-submit order 2x; W11's E0 gate, attempt 3.
# Fixes vs fix2 (8/12): (1) editable .pth needs interpreter restart, so insert
# /kaggle/working/tbpm/src into sys.path in-process; (2) dep-skip `torch*`
# wrongly skipped torch-geometric (pure python) — skip only exact
# torch/torch-scatter/torch-sparse/habitat, keep the rest incl torch-geometric;
# add PyG wheel index to the deps install for any compiled stragglers.
# Record-only. Results -> results.json.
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

rc, tail = run([sys.executable, "-m", "pip", "install", "--quiet",
                "--find-links", "https://data.pyg.org/whl/torch-2.11.0+cpu.html",
                "torch-scatter", "torch-sparse"])
check("e0_pyg_first", rc == 0, "rc=" + str(rc))

if not os.path.isdir("/kaggle/working/tbpm"):
    rc, tail = run(["git", "clone", "--depth", "1", "--branch", "v0.58.0",
                    "https://github.com/thousandbrainsproject/tbp.monty.git",
                    "/kaggle/working/tbpm"])
    check("e0_clone", rc == 0, "rc=" + str(rc))
else:
    check("e0_clone", True, "exists")
rc, tail = run(["git", "-C", "/kaggle/working/tbpm", "rev-parse", "HEAD"])
check("e0_checkout", rc == 0 and tail.startswith("11cc035"), tail[-80:])

# same-process import path (editable .pth needs a restart; sys.path does not)
sys.path.insert(0, "/kaggle/working/tbpm/src")
check("e0_syspath", "/kaggle/working/tbpm/src" in sys.path, "src inserted")

SKIP = ("torch", "torch-scatter", "torch-sparse", "habitat-sim", "habitat")
deps = []
try:
    txt = open("/kaggle/working/tbpm/pyproject.toml").read()
    m = re.search(r"dependencies\s*=\s*\[(.*?)\]", txt, re.S)
    if m:
        for line in m.group(1).splitlines():
            s = line.strip().strip(",").strip("\"'")
            if not s or s.startswith("#"):
                continue
            base = re.split(r"[<>=!~\s\[]", s)[0].strip().lower()
            if base in SKIP:
                continue
            deps.append(s)
    check("e0_pyproject_parse", bool(deps), json.dumps(deps)[:380])
except Exception as e:
    check("e0_pyproject_parse", False, str(e)[:200])
if deps:
    rc, tail = run([sys.executable, "-m", "pip", "install", "--quiet",
                    "--find-links", "https://data.pyg.org/whl/torch-2.11.0+cpu.html"] + deps)
    check("e0_runtime_deps", rc == 0, "rc=" + str(rc) + " " + tail[-250:])
    for mod in ("torch_geometric", "tbp"):
        try:
            __import__(mod)
            check("e0_has_" + mod, True, "import ok")
        except Exception as e:
            check("e0_has_" + mod, False, str(e)[:200])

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

ARMS = {"A": (32, 50), "B": (32, 200), "C": (32, 500)}
INST = {}
if EvidenceGraphLM is not None:
    for arm, (mgs, nv) in ARMS.items():
        try:
            lm = EvidenceGraphLM(max_graph_size=mgs,
                                 num_model_voxels_per_dim=nv)
            INST[arm] = lm
            check("e0_inst_" + arm, True,
                  "mgs=" + str(mgs) + " nv=" + str(nv) +
                  " echo=" + str(getattr(lm, "max_graph_size", None)))
        except Exception as e:
            check("e0_inst_" + arm, False, traceback.format_exc()[-350:])

if INST:
    lm0 = next(iter(INST.values()))
    meths = [m for m in dir(lm0) if not m.startswith("__")]
    ltm = [m for m in meths if re.search("ltm|learn|memory|file|stm", m, re.I)]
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
