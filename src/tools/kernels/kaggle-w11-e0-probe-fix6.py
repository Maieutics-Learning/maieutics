# W11-E0 fix4: filing + census + infer smoke on upstream-0.58 recipe (CPU).
# Standing: W11 per-submit order 2x; W11's E0 gate, attempt 4.
# Recipe (from tbp.monty 0.58.0 unit tests, fetched 2026-12-04):
#   learn: mode=TRAIN, exploratory_step per obs, detected_object set,
#     rotation identity (N4d fix), anchor, update_ltm_from_stm.
#   infer: matching_step per obs, evidence via evidence_for_each_graph.
# Scale: 1 object x 8 synthetic dots, 1 test x 8 dots. Record-only.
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
import torch
check("e0_torch", True, str(torch.__version__))

rc, _ = run([sys.executable, "-m", "pip", "install", "--quiet",
             "--find-links", "https://data.pyg.org/whl/torch-2.11.0+cpu.html",
             "torch-scatter", "torch-sparse"])
check("e0_pyg_first", rc == 0, "rc=" + str(rc))
if not os.path.isdir("/kaggle/working/tbpm"):
    rc, _ = run(["git", "clone", "--depth", "1", "--branch", "v0.58.0",
                 "https://github.com/thousandbrainsproject/tbp.monty.git",
                 "/kaggle/working/tbpm"])
    check("e0_clone", rc == 0, "rc=" + str(rc))
else:
    check("e0_clone", True, "exists")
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
rc, tail = run([sys.executable, "-m", "pip", "install", "--quiet",
                "--find-links", "https://data.pyg.org/whl/torch-2.11.0+cpu.html"] + deps)
check("e0_runtime_deps", rc == 0, "rc=" + str(rc))

from tbp.monty.cmp import Message
from tbp.monty.context import RuntimeContext
from tbp.monty.frameworks.experiments.mode import ExperimentMode
from tbp.monty.frameworks.models.evidence_matching.learning_module import (
    EvidenceGraphLM,
)
from tbp.monty.geometry import Rotation, SurfacePoseVectors
check("e0_imports", True, "lm+msg+ctx+mode")

try:
    check("e0_modes", True, json.dumps([e.name for e in ExperimentMode]))
except Exception as e:
    check("e0_modes", False, str(e)[:200])

POSE = SurfacePoseVectors(np.array([[0, 1, 0], [1, 0, 0], [0, 0, -1]]))

def make_obs(x, y, hsv):
    return Message(
        location=np.array([x, y, 0.0]),
        morphological_features={"pose_vectors": POSE,
                                "pose_fully_defined": True,
                                "on_object": 1},
        non_morphological_features={"principal_curvatures_log": [0, 0.5],
                                    "hsv": [float(hsv[0]), float(hsv[1]), 1.0]},
        confidence=1.0, pass_message=True, process_features_in_lm=True,
        sender_id="patch", sender_type="SM",
    )

ctx = RuntimeContext(rng=np.random.RandomState(8400))

def build_lm(mgs, nv):
    return EvidenceGraphLM(
        max_match_distance=0.5,
        tolerances={"patch": {"hsv": [0.15, 0.15, 1],
                              "principal_curvatures_log": [1, 1]}},
        feature_weights={"patch": {"hsv": np.array([1, 1, 0])}},
        max_graph_size=mgs, num_model_voxels_per_dim=nv,
        hypotheses_updater_args=dict(initial_possible_poses="informed"),
    )

ARMS = {"A": (32, 50), "B": (32, 200), "C": (32, 500)}
DOTS = [(i % 3, 0.8 + 0.5 * i) for i in range(8)]
census = {}
for arm, (mgs, nv) in ARMS.items():
    try:
        lm = build_lm(mgs, nv)
        lm.mode = ExperimentMode.TRAIN
        for (x, y) in DOTS:
            lm.exploratory_step(ctx, [make_obs(x, y, (0.3, 0.2))])
        lm.detected_object = "obj0"
        lm.detected_rotation_r = Rotation(np.eye(3))
        lm.buffer.stats["detected_location_rel_body"] = (
            lm.buffer.current_location())
        lm.update_ltm_from_stm()
        ids = lm.get_all_known_object_ids()
        # census candidates (record all that work)
        c = {"ids": [str(i) for i in ids]}
        for attr in ("graph_memory",):
            try:
                gm = getattr(lm, attr)
                c["gm_dir"] = [m for m in dir(gm) if not m.startswith("_")][:25]
            except Exception as e:
                c["gm_dir"] = "ERR:" + str(e)[:120]
        try:
            g = lm.graph_memory.get_graph("obj0")
            c["graph_keys"] = list(g.keys())[:10] if hasattr(g, "keys") else str(type(g))
            import torch_geometric.data as tgd
            if isinstance(g, tgd.Data):
                c["num_nodes"] = int(g.num_nodes)
                c["x_shape"] = list(g.x.shape)
        except Exception as e:
            c["graph_err"] = traceback.format_exc()[-250:]
        census[arm] = c
        check("e0_file_" + arm, True, "ids=" + json.dumps(c["ids"]))
    except Exception as e:
        check("e0_file_" + arm, False, traceback.format_exc()[-350:])

# infer smoke on arm A only (if filing worked)
if "A" in census and "graph_err" not in census["A"]:
    try:
        lm = build_lm(32, 50)
        lm.mode = ExperimentMode.TRAIN
        for (x, y) in DOTS:
            lm.exploratory_step(ctx, [make_obs(x, y, (0.3, 0.2))])
        lm.detected_object = "obj0"
        lm.detected_rotation_r = Rotation(np.eye(3))
        lm.buffer.stats["detected_location_rel_body"] = (
            lm.buffer.current_location())
        lm.update_ltm_from_stm()
        lm.mode = ExperimentMode.EVAL if hasattr(ExperimentMode, "EVAL") else ExperimentMode.TEST if hasattr(ExperimentMode, "TEST") else ExperimentMode.TRAIN
        check("e0_infer_mode", True, str(lm.mode))
        for (x, y) in DOTS:
            lm.add_lm_processing_to_buffer_stats(lm_processed=True)
            lm.matching_step(ctx, [make_obs(x + 0.05, y, (0.31, 0.21))])
        ids, ev = lm.evidence_for_each_graph()
        check("e0_evidence", True, "ids=" + json.dumps([str(i) for i in ids]) +
              " ev=" + json.dumps([float(v) for v in np.ravel(ev)][:8]))
        mlh = lm._calculate_most_likely_hypothesis()
        check("e0_mlh", True, json.dumps(str(mlh))[:300])
    except Exception as e:
        check("e0_infer", False, traceback.format_exc()[-350:])

passed = sum(1 for c in CHECKS if c["ok"])
out = {"checks": CHECKS, "passed": passed, "total": len(CHECKS),
       "census": census}
with open("/kaggle/working/results.json", "w") as f:
    json.dump(out, f)
print("SUMMARY passed=" + str(passed) + "/" + str(len(CHECKS)))
for c in CHECKS:
    print(("PASS " if c["ok"] else "FAIL ") + c["name"] +
          (" :: " + c["detail"] if c["detail"] else ""))
ARMS = {"A": (32, 50), "B": (32, 200), "C": (32, 500)}
DOTS = [(i % 3, 0.8 + 0.5 * i) for i in range(8)]
NODEC = {}
for arm, (mgs, nv) in ARMS.items():
    try:
        lm = build_lm(mgs, nv)
        lm.mode = ExperimentMode.TRAIN
        for (x, y) in DOTS:
            lm.exploratory_step(ctx, [make_obs(x, y, (0.3, 0.2))])
        lm.detected_object = "obj0"
        lm.detected_rotation_r = Rotation.from_matrix(np.eye(3))
        lm.buffer.stats["detected_location_rel_body"] = (
            lm.buffer.current_location())
        lm.update_ltm_from_stm()
        ids = lm.get_all_known_object_ids()
        n = {"ids": [str(i) for i in ids]}
        try:
            n["num_nodes"] = int(lm.graph_memory.get_num_nodes_in_graph("obj0"))
        except Exception as e:
            n["num_nodes_err"] = str(e)[:150]
        try:
            nids = lm.graph_memory.get_graph_node_ids("obj0")
            n["node_ids_len"] = len(nids)
        except Exception as e:
            n["node_ids_err"] = str(e)[:150]
        try:
            locs = lm.graph_memory.get_locations_in_graph("obj0")
            n["locs_shape"] = [int(v) for v in np.shape(locs)]
        except Exception as e:
            n["locs_err"] = str(e)[:150]
        NODEC[arm] = n
        check("e0_nodes_" + arm, "num_nodes" in n, json.dumps(n)[:300])
    except Exception as e:
        check("e0_nodes_" + arm, False, traceback.format_exc()[-300:])

# infer mode comparison on fresh arm-A LM, identical obs
for mname in ("TRAIN", "EVAL"):
    try:
        lm = build_lm(32, 50)
        lm.mode = ExperimentMode.TRAIN
        for (x, y) in DOTS:
            lm.exploratory_step(ctx, [make_obs(x, y, (0.3, 0.2))])
        lm.detected_object = "obj0"
        lm.detected_rotation_r = Rotation.from_matrix(np.eye(3))
        lm.buffer.stats["detected_location_rel_body"] = (
            lm.buffer.current_location())
        lm.update_ltm_from_stm()
        lm.mode = ExperimentMode.TRAIN if mname == "TRAIN" else ExperimentMode.EVAL
        for (x, y) in DOTS:
            lm.add_lm_processing_to_buffer_stats(lm_processed=True)
            lm.matching_step(ctx, [make_obs(x, y, (0.3, 0.2))])
        ids2, ev = lm.evidence_for_each_graph()
        evlist = [float(v) for v in np.ravel(ev)][:8]
        check("e0_infer_" + mname, True, "nids=" + str(len(ids2)) +
              " ev=" + json.dumps(evlist))
    except Exception as e:
        check("e0_infer_" + mname, False, traceback.format_exc()[-350:])

passed = sum(1 for c in CHECKS if c["ok"])
out = {"checks": CHECKS, "passed": passed, "total": len(CHECKS),
       "nodes": NODEC}
with open("/kaggle/working/results.json", "w") as f:
    json.dump(out, f)
print("SUMMARY passed=" + str(passed) + "/" + str(len(CHECKS)))
for c in CHECKS:
    print(("PASS " if c["ok"] else "FAIL ") + c["name"] +
          (" :: " + c["detail"] if c["detail"] else ""))
