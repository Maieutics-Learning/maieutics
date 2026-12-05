# W11-E0 probe: grid params + filing API discovery, tbp.monty 0.58.0 (CPU, 0 GPU).
# Standing: W11 per-submit order 2x ("Go for it" + quota grant); this kernel is
# W11's E0 gate (param verification + filing smoke). Single submit, ~2-3 min CPU.
# Method: submit-only via window.__pool.jobs.kaggle, then poll status loop.
# Every step try/except, record-only; never crash. Results -> results.json.
import json
import platform
import subprocess
import sys
import traceback

CHECKS = []

def check(name, ok, detail=""):
    CHECKS.append({"name": name, "ok": bool(ok), "detail": str(detail)[:400]})

def run(cmd, timeout=590):
    try:
        p = subprocess.run(cmd, capture_output=True, text=True, timeout=timeout)
        tail = (p.stdout or "")[-600:] + " ||| " + (p.stderr or "")[-600:]
        return p.returncode, tail
    except Exception as e:
        return -1, "run-exc: " + str(e)[:300]

# ---- E0 env ----
check("e0_python", True, platform.python_version())
try:
    import torch
    check("e0_torch", True, str(torch.__version__) + " cuda=" + str(torch.cuda.is_available()))
except Exception as e:
    check("e0_torch", False, str(e)[:200])

# ---- pip install (idempotent if preinstalled) ----
rc, tail = run([sys.executable, "-m", "pip", "install", "--quiet",
                "tbp.monty==0.58.0"])
check("e0_pip_monty", rc == 0, "rc=" + str(rc) + " " + tail[-300:])
rc2, tail2 = run([sys.executable, "-m", "pip", "install", "--quiet",
                  "--find-links", "https://data.pyg.org/whl/torch-2.11.0+cpu.html",
                  "torch-scatter", "torch-sparse"])
check("e0_pip_pygscatter", rc2 == 0, "rc=" + str(rc2) + " " + tail2[-300:])

# ---- import ----
try:
    from tbp.monty.frameworks.models.evidence_matching.learning_module import (
        EvidenceGraphLM,
    )
    check("e0_import_lm", True, "EvidenceGraphLM")
except Exception as e:
    check("e0_import_lm", False, traceback.format_exc()[-350:])
    EvidenceGraphLM = None

try:
    from tbp.monty.frameworks.models.object_model import GridObjectModel
    check("e0_import_grid", True, "GridObjectModel")
except Exception as e:
    try:
        from tbp.monty.frameworks.models.object_model import GraphObjectModel
        GridObjectModel = GraphObjectModel
        check("e0_import_grid", True, "GraphObjectModel(as Grid)")
    except Exception as e2:
        check("e0_import_grid", False, str(e2)[:200])
        GridObjectModel = None

# ---- signature: grid params present? ----
import inspect
if EvidenceGraphLM is not None:
    try:
        sig = inspect.signature(EvidenceGraphLM.__init__)
        names = list(sig.parameters.keys())
        has_mgs = "max_graph_size" in names
        has_nv = "num_model_voxels_per_dim" in names
        check("e0_sig_grid_params", has_mgs and has_nv,
              "has(max_graph_size)=" + str(has_mgs) +
              " has(num_model_voxels_per_dim)=" + str(has_nv) +
              " nparams=" + str(len(names)))
        defs = {}
        for k, v in sig.parameters.items():
            if k in ("max_graph_size", "num_model_voxels_per_dim",
                     "max_match_distance"):
                d = v.default
                defs[k] = (None if d is inspect._empty else d)
        check("e0_sig_defaults", True, json.dumps(defs))
        req = [k for k, v in sig.parameters.items()
               if v.default is inspect._empty and k != "self"]
        check("e0_sig_required", True, json.dumps(req[:20]))
    except Exception as e:
        check("e0_sig_grid_params", False, traceback.format_exc()[-300:])
else:
    check("e0_sig_grid_params", False, "no LM import")

if GridObjectModel is not None:
    try:
        sig2 = inspect.signature(GridObjectModel.__init__)
        names2 = list(sig2.parameters.keys())
        check("e0_grid_sig", True, json.dumps(names2[:12]))
    except Exception as e:
        check("e0_grid_sig", False, str(e)[:200])

# ---- instantiate 3 arms (may need more args; record error if so) ----
ARMS = {"A": (32, 50), "B": (32, 200), "C": (32, 500)}
INST = {}
if EvidenceGraphLM is not None:
    for arm, (mgs, nv) in ARMS.items():
        try:
            lm = EvidenceGraphLM(max_graph_size=mgs,
                                 num_model_voxels_per_dim=nv)
            INST[arm] = lm
            check("e0_inst_" + arm, True,
                  "mgs=" + str(mgs) + " nv=" + str(nv))
        except Exception as e:
            check("e0_inst_" + arm, False,
                  traceback.format_exc()[-350:])
else:
    check("e0_inst_skip", False, "no LM import")

# ---- method discovery: filing path ----
import re
if INST:
    lm0 = next(iter(INST.values()))
    meths = [m for m in dir(lm0) if not m.startswith("__")]
    ltm = [m for m in meths if re.search("ltm|learn|memory|file|stm", m, re.I)]
    check("e0_methods_filing", True, json.dumps(ltm[:30]))
    has_rot = hasattr(lm0, "detected_rotation_r")
    check("e0_has_detected_rotation", True, "has=" + str(has_rot))
    try:
        from tbp.monty.geometry import Rotation
        import numpy as np
        eye = Rotation(np.eye(3))
        lm0.detected_rotation_r = eye
        check("e0_rotation_identity_set", True, "identity set ok")
    except Exception as e:
        check("e0_rotation_identity_set", False,
              traceback.format_exc()[-300:])
else:
    check("e0_methods_filing", False, "no instances")

# ---- summary ----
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
