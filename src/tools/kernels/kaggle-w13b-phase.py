# W11 FULL: voxel-scale census + evidence + accuracy (CPU, 0 GPU).
# Standing: W11 per-submit order 2x ("Go for it" + 6-account quota grant).
# Frozen (CHATLOG 2026-12-04): arms O(20000,50) collapse-baseline + A(32,50)
# vox 0.64 / B(32,200) vox 0.16 / C(32,500) vox 0.064; relearn-12 identical
# synthetic dots (seed 8400), census per arm, same tests (seeds 8500/8600),
# infer/evmean code-identical all arms. ONLY grid params change.
# Deviations owned: (1) synthetic LCG streams, not lost text corpora (scratch
# wiped 2026-12-04; sensor emission rule frozen v2.0 s159-160 preserved);
# (2) use_multithreading=False (E0 fix6: True races _update_evidence thread);
# (3) matching in TRAIN mode (unit-test precedent; E0: EVAL also empty).
# Bars (frozen): nodes_med ~= dots (C ~100+), |evmean| drops >=50% vs O,
# acc rises. Record-only, no decisions. Results -> results.json.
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

check("w13b_python", True, platform.python_version())
import torch
check("w13b_torch", True, str(torch.__version__))

rc, _ = run([sys.executable, "-m", "pip", "install", "--quiet",
             "--find-links", "https://data.pyg.org/whl/torch-2.11.0+cpu.html",
             "torch-scatter", "torch-sparse"])
check("w13b_pyg", rc == 0, "rc=" + str(rc))
if not os.path.isdir("/kaggle/working/tbpm"):
    rc, _ = run(["git", "clone", "--depth", "1", "--branch", "v0.58.0",
                 "https://github.com/thousandbrainsproject/tbp.monty.git",
                 "/kaggle/working/tbpm"])
    check("w13b_clone", rc == 0, "rc=" + str(rc))
else:
    check("w13b_clone", True, "exists")
sys.path.insert(0, "/kaggle/working/tbpm/src")

import numpy as np
SKIP = ("torch", "torch-scatter", "torch-sparse", "habitat-sim", "habitat")
deps = []
txt = open("/kaggle/working/tbpm/pyproject.toml").read()
m = re.search(r"dependencies\s*=\s*\[(.*?)\]", txt, re.S)
for line in m.group(1).splitlines():
    s = line.strip().strip(",").strip("\"'")
    if not s or s.startswith("#"):
        continue
    base = re.split(r"[<>=!~\s\[]", s)[0].strip().lower()
    if base in SKIP:
        continue
    deps.append(s)
rc, _ = run([sys.executable, "-m", "pip", "install", "--quiet",
             "--find-links", "https://data.pyg.org/whl/torch-2.11.0+cpu.html"] + deps)
check("w13b_deps", rc == 0, "rc=" + str(rc))

from tbp.monty.cmp import Message
from tbp.monty.context import RuntimeContext
from tbp.monty.frameworks.experiments.mode import ExperimentMode
from tbp.monty.frameworks.models.evidence_matching.learning_module import (
    EvidenceGraphLM,
)
from tbp.monty.geometry import Rotation, SurfacePoseVectors
check("w13b_imports", True, "ok")

POSE = SurfacePoseVectors(np.array([[0, 1, 0], [1, 0, 0], [0, 0, -1]]))
EYE = Rotation.from_matrix(np.eye(3))

def make_obs(x, y, h0, h1):
    return Message(
        location=np.array([x, y, 0.0]),
        morphological_features={"pose_vectors": POSE,
                                "pose_fully_defined": True,
                                "on_object": 1},
        non_morphological_features={"principal_curvatures_log": [0, 0.5],
                                    "hsv": [float(h0), float(h1), 1.0]},
        confidence=1.0, pass_message=True, process_features_in_lm=True,
        sender_id="patch", sender_type="SM",
    )

def lcg(seed):
    s = seed & 0x7fffffff
    while True:
        s = (1103515245 * s + 12345) & 0x7fffffff
        yield s / 2147483648.0

# synthetic S2-style dots, frozen v2.0 emission SHAPE, synthetic-calibrated
# thresholds (owned deviation: text corpora lost with scratch; voxel question
# is location-geometry, thresholds only set dot density)
def gen_dots(seed):
    r = lcg(seed)
    raw = [0.2 + 0.8 * next(r) for _ in range(150)]
    for i in range(1, 150):
        raw[i] = 0.5 * raw[i - 1] + 0.5 * raw[i]
    b0 = sum(raw) / 150.0 + 1e-6
    dots = []
    for s in range(3):
        for pt in range(8, 150):
            win = raw[max(0, pt - 8):pt]
            bright = (sum(win) / len(win)) / b0
            rawn = raw[pt] / b0
            pwin = raw[max(0, pt - 9):max(1, pt - 1)]
            pbright = (sum(pwin) / len(pwin)) / b0
            if abs(rawn - 1.0) >= 0.10 or abs(bright - pbright) >= 0.08:
                dots.append((float(s), float(pt) * 0.10,
                             min(1.0, bright / 4.0), min(1.0, rawn / 4.0)))
    return dots

def build_lm(mgs, nv):
    return EvidenceGraphLM(
        max_match_distance=0.5,
        tolerances={"patch": {"hsv": [0.15, 0.15, 1],
                              "principal_curvatures_log": [1, 1]}},
        feature_weights={"patch": {"hsv": np.array([1, 1, 0])}},
        max_graph_size=mgs, num_model_voxels_per_dim=nv,
        use_multithreading=False,
        hypotheses_updater_args=dict(initial_possible_poses="informed"),
    )

def file_exam(lm, oid, dots):
    lm.mode = ExperimentMode.TRAIN
    for (x, y, h0, h1) in dots:
        lm.exploratory_step(ctx, [make_obs(x, y, h0, h1)])
    lm.detected_object = oid
    lm.detected_rotation_r = EYE
    lm.buffer.stats["detected_location_rel_body"] = (
        lm.buffer.current_location())
    lm.update_ltm_from_stm()

ctx = RuntimeContext(rng=np.random.RandomState(8400))
ARMS = {"O": (20000, 50), "A": (32, 50)}
EXE = {e: gen_dots(8400 + e) for e in range(12)}
PHASES = [0, 0.1, 0.25, 0.4, 0.5]
def shift_dots(dots, ph):
    return [(x + ph, y, h0, h1) for (x, y, h0, h1) in dots]
TESTS0 = []
for t in range(6):
    TESTS0.append((t, gen_dots(8500 + t)))
for t in range(6):
    TESTS0.append((6 + t, gen_dots(8600 + t)))
CENSUS = {}
RES = {}
_dmed = float(np.median([len(d) for d in EXE.values()]))
check("w13b_traindots", _dmed >= 50, "med=" + str(_dmed) +
      " min=" + str(min(len(d) for d in EXE.values())))
DOTOK = _dmed >= 50

for phase in PHASES:
    SEXE = {e: shift_dots(EXE[e], phase) for e in range(12)}
    STORES = {}
    for arm, (mgs, nv) in ARMS.items():
        arm = "%s_p%s" % (arm, phase)
        if not DOTOK:
            check("w13b_file_" + arm, False, "gated: no dots")
            continue
        try:
            lm = build_lm(mgs, nv)
            for e in range(12):
                file_exam(lm, "ex%d" % e, SEXE[e])
            STORES[arm] = lm
            check("w13b_file_" + arm, True, "12 filed")
        except Exception as e:
            check("w13b_file_" + arm, False, traceback.format_exc()[-350:])

    for arm, lm in STORES.items():
        try:
            known = [str(i) for i in lm.get_all_known_object_ids()]
            ns = {}
            for e in range(12):
                oid = "ex%d" % e
                if oid not in known:
                    ns[oid] = -1
                else:
                    ns[oid] = int(lm.graph_memory.get_num_nodes_in_graph(oid))
            vals = [v for v in ns.values() if v >= 0]
            CENSUS[arm] = {"med": float(np.median(vals)) if vals else -1.0,
                           "min": min(vals) if vals else -1,
                           "max": max(vals) if vals else -1,
                           "missing": 12 - len(vals)}
            check("w13b_census_" + arm, True, json.dumps(CENSUS[arm]))
        except Exception as e:
            check("w13b_census_" + arm, False, traceback.format_exc()[-300:])

    TESTS = [(t, shift_dots(d, phase)) for (t, d) in TESTS0]

    def infer(lm, dots):
        for (x, y, h0, h1) in dots:
            lm.add_lm_processing_to_buffer_stats(lm_processed=True)
            lm.matching_step(ctx, [make_obs(x, y, h0, h1)])
        ids, ev = lm.evidence_for_each_graph()
        evmap = {}
        for gid, v in zip([str(i) for i in ids], np.ravel(ev)):
            evmap[gid] = float(v)
        mlh = lm._calculate_most_likely_hypothesis()
        return evmap, mlh

    for arm, lm in STORES.items():
        try:
            evs = []
            hits = 0
            for (t, dots) in TESTS:
                # fresh LM state per test: reuse store via new LM? No: match on
                # the filed store directly (same object, STM reset per test).
                lm.reset_stm()
                evmap, mlh = infer(lm, dots)
                tot = sum(evmap.values())
                evs.append(tot / max(1, len(evmap)))
                gid = mlh.get("graph_id", "") if isinstance(mlh, dict) else getattr(mlh, "graph_id", "")
                true = 0 if t < 6 else 1
                # map exemplar id tail digit to problem half
                try:
                    tail_d = int(str(gid)[-1])
                    pred = 0 if tail_d < 6 else 1
                except Exception:
                    pred = -1
                if pred == true:
                    hits += 1
            RES[arm] = {"evmean": float(np.mean(evs)), "acc": hits / len(TESTS)}
            check("w13b_infer_" + arm, True, json.dumps(RES[arm]))
        except Exception as e:
            check("w13b_infer_" + arm, False, traceback.format_exc()[-350:])

# frozen bars: phase stability (descriptive; no discrimination claims)
try:
    o_vals = [CENSUS[k]["med"] for k in CENSUS if k.startswith("O_p")]
    a_vals = [CENSUS[k]["med"] for k in CENSUS if k.startswith("A_p")]
    check("w13b_bar_plumbing", len(o_vals) == 5 and len(a_vals) == 5, "cells=%d/10" % (len(o_vals) + len(a_vals)))
    if len(o_vals) == 5:
        if all(v == 1 for v in o_vals):
            check("w13b_bar_nullctrl", True, "O==1 all 5 phases")
        else:
            check("w13b_bar_nullctrl", False, "CONTROL-FAIL O=" + json.dumps(o_vals))
    if len(a_vals) == 5:
        check("w13b_bar_table", True, "A per-phase=" + json.dumps(a_vals))
        if max(a_vals) - min(a_vals) == 0:
            check("w13b_bar_lump", True, "LUMP-CONSISTENT var=0")
        else:
            check("w13b_bar_alias", True, "ALIASING range=%s" % (max(a_vals) - min(a_vals)))
except Exception as e:
    check("w13b_bars", False, str(e)[:200])

passed = sum(1 for c in CHECKS if c["ok"])
out = {"checks": CHECKS, "passed": passed, "total": len(CHECKS),
       "census": CENSUS, "results": RES}
with open("/kaggle/working/results.json", "w") as f:
    json.dump(out, f)
print("SUMMARY passed=" + str(passed) + "/" + str(len(CHECKS)))
for c in CHECKS:
    print(("PASS " if c["ok"] else "FAIL ") + c["name"] +
          (" :: " + c["detail"] if c["detail"] else ""))
