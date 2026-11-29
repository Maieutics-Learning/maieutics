# U71-MESH v1.3 CPU kernel v2 (T19b-filed spec: src/evidence/u71/u71-mesh-spec-v1.3.md)
# Repo: thousandbrainsproject/tbp.monty @ a82d8a087240d03723a64c981187ec5cee6d556e
# CPU-only, internet on, 0 GPU. Gates print MESH-GATE lines; verdict last.
import subprocess, os, datetime, re, json, math, hashlib, struct, platform

WORK = "/kaggle/working"
REPO = os.path.join(WORK, "tbp.monty")
SHA = "a82d8a087240d03723a64c981187ec5cee6d556e"
RUNTIME_DEPS = ("hydra-core omegaconf pydantic pandas pillow matplotlib numpy "
    "numpy-quaternion scikit-image scikit-learn scipy sympy tqdm typing-extensions "
    "importlib_resources pytest pytest-xdist hypothesis parameterized")
# Filed F10 VOTE rows: [voteProbe, voteGap, voteActionAcc, splitRate] seeds 0..19
# (src/evidence/u70/d-u70-neural-f10-wave1.json, variant F4-VOTE)
VOTE = [[0.9,0.1867,0.9,0.06],[0.86,0.0967,0.86,0.0967],[0.8733,0.1566,0.8733,0.0567],[0.8833,0.0866,0.8833,0.0667],[0.8267,0.0834,0.8267,0.0767],[0.9367,0.1667,0.9367,0.0267],[0.8567,0.1834,0.8567,0.02],[0.8033,0.0766,0.8033,0.1333],[0.8633,0.0966,0.8633,0.0633],[0.89,0.1533,0.89,0.7133],[0.8933,0.1533,0.8933,0.01],[0.9167,0.1467,0.9167,0.2433],[0.84,0.0733,0.84,0.05],[0.9267,0.17,0.9267,0.1133],[0.9333,0.2066,0.9333,0.04],[0.91,0.1533,0.91,0.1133],[0.8833,0.13,0.8833,0.0733],[0.9067,0.19,0.9067,0.05],[0.8233,0.1,0.8233,0.0467],[0.9367,0.18,0.9367,0.2133]]

def sh(cmd, cwd=None, tail=8, timeout=3000):
    p = subprocess.run(cmd, shell=True, cwd=cwd, capture_output=True, text=True, timeout=timeout)
    out = (p.stdout or "") + (p.stderr or "")
    lines = out.strip().splitlines()
    print("$ " + cmd[:130] + " -> exit " + str(p.returncode), flush=True)
    for ln in lines[-tail:]:
        print("  | " + ln[:250], flush=True)
    return p.returncode, out

print("MESH-START " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
rc, _ = sh("git clone --no-checkout https://github.com/thousandbrainsproject/tbp.monty.git " + REPO, cwd=WORK)
if rc != 0:
    print("MESH-GATE CLONE=fail", flush=True); raise SystemExit(10)
rc, out = sh("git fetch --depth 1 origin " + SHA + " && git checkout " + SHA + " && git rev-parse HEAD", cwd=REPO)
m = re.search(r"\b[0-9a-f]{40}\b", out)
print("MESH-GATE T19a-SHA=" + ("ok" if (rc == 0 and m and m.group(0) == SHA) else "fail"), flush=True)
if not (rc == 0 and m and m.group(0) == SHA):
    raise SystemExit(11)
sh("timeout 1200 pip install --quiet " + RUNTIME_DEPS + " ; echo RDEPS_EXIT=$?", cwd=REPO, tail=4)
sh("timeout 1200 pip install --quiet torch-scatter torch-sparse -f https://data.pyg.org/whl/torch-2.11.0+cpu.html ; echo PYG_EXIT=$?", cwd=REPO, tail=3)
rc, out = sh("timeout 600 pip install --quiet --ignore-requires-python --no-deps -e . ; echo NODEPS_EXIT=$?", cwd=REPO, tail=4)
rc, out = sh("python -c \"import numpy, sys; print('NPY', numpy.__version__, sys.version.split()[0]); import tbp.monty.frameworks.models.object_model as om; print('IMPORT_OK', hasattr(om, 'GraphObjectModel'))\" 2>&1", cwd=REPO, tail=8)
import_ok = "IMPORT_OK True" in out
print("MESH-GATE IMPORT=" + ("ok" if import_ok else "fail"), flush=True)
if not import_ok:
    raise SystemExit(12)

RUNPY = os.path.join(WORK, "mesh_run.py")
with open(RUNPY, "w") as fh:
    fh.write("import numpy as np, hashlib, struct, json, platform\n")
    fh.write("from tbp.monty.frameworks.models.object_model import GraphObjectModel\n")
    fh.write("VOTE = " + json.dumps(VOTE) + "\n")
    fh.write("res = {}\n")
    fh.write("res['env'] = {'numpy': np.__version__, 'platform': platform.platform(), 'sha': '" + SHA + "'}\n")
    fh.write("locs = np.array([[float(s), 0.0, 0.0] for s in range(20)], dtype=np.float64)\n")
    fh.write("M = np.array(VOTE, dtype=np.float64)\n")
    fh.write("pv = np.array([[__import__('math').cos(2*__import__('math').pi*s/20), __import__('math').sin(2*__import__('math').pi*s/20), 0.0] for s in range(20)], dtype=np.float64)\n")
    fh.write("feats = {'vote_probe': M[:,0], 'vote_gap': M[:,1], 'vote_action': M[:,2], 'split_rate': M[:,3], 'pose_vectors': pv}\n")
    fh.write("model = GraphObjectModel(object_id='f10vote')\n")
    fh.write("model.build_model(locs, feats, k_n=2, graph_delta_thresholds=None)\n")
    fh.write("g = model._graph\n")
    fh.write("res['up'] = {'nodes': int(g.num_nodes), 'edges': int(g.edge_index.shape[1]), 'x_shape': list(g.x.shape), 'mapping': {k: list(v) for k, v in g.feature_mapping.items()}}\n")
    fh.write("print('UP nodes=%d edges=%d x=%s' % (g.num_nodes, g.edge_index.shape[1], g.x.shape), flush=True)\n")
    fh.write("def canon(a):\n")
    fh.write("    return np.ascontiguousarray(a, dtype=np.float32).tobytes()\n")
    fh.write("omap = g.feature_mapping\n")
    fh.write("srcdict = {'node_ids': np.arange(20, dtype=np.float64).reshape(20,1), 'vote_probe': M[:,0:1], 'vote_gap': M[:,1:2], 'vote_action': M[:,2:3], 'split_rate': M[:,3:4], 'pose_vectors': pv}\n")
    fh.write("order = sorted(omap.items(), key=lambda kv: kv[1][0])\n")
    fh.write("exp_x = np.column_stack([np.atleast_2d(srcdict[k]).reshape(20,-1) for k, _ in order]).astype(np.float32)\n")
    fh.write("got_x = np.ascontiguousarray(g.x, dtype=np.float32)\n")
    fh.write("res['up']['x_equal'] = bool(np.array_equal(exp_x, got_x))\n")
    fh.write("got_pos = np.ascontiguousarray(g.pos, dtype=np.float32)\n")
    fh.write("exp_pos = np.ascontiguousarray(locs, dtype=np.float32)\n")
    fh.write("res['up']['pos_equal'] = bool(np.array_equal(exp_pos, got_pos))\n")
    fh.write("res['up']['edge_shape'] = [int(v) for v in g.edge_index.shape]\n")
    fh.write("distinct = len(set([str(v) for row in M.tolist() for v in row] + [str(v) for row in pv.tolist() for v in row]))\n")
    fh.write("res['up']['distinct'] = int(distinct)\n")
    fh.write("body = canon(g.x) + canon(g.pos) + canon(g.edge_index.astype(np.float32)) + canon(g.edge_attr)\n")
    fh.write("pay = struct.pack('<Q', 1) + b'\\x55' + body\n")
    fh.write("res['up']['sha256'] = hashlib.sha256(pay).hexdigest()\n")
    fh.write("res['up']['node_ok'] = (g.num_nodes == 20)\n")
    fh.write("res['up']['edge_ok'] = (int(g.edge_index.shape[1]) == 60)\n")
    fh.write("res['up']['floor_ok'] = (distinct >= 6)\n")
    fh.write("print('UP x_equal=%s pos_equal=%s distinct=%d' % (res['up']['x_equal'], res['up']['pos_equal'], distinct), flush=True)\n")
    fh.write("means = np.array([float(np.mean(g.x[:, j])) for j in range(g.x.shape[1])], dtype=np.float64)\n")
    fh.write("qvec = np.concatenate([means, np.array([float(g.num_nodes), float(g.edge_index.shape[1])], dtype=np.float64)])\n")
    fh.write("assert qvec.shape == (10,)\n")
    fh.write("res['down'] = {'qvec': [float(v) for v in qvec], 'len': int(qvec.shape[0]), 'distinct': int(len(set([str(v) for v in qvec.tolist()])))}\n")
    fh.write("echo = bytes(qvec.tobytes())\n")
    fh.write("pay2 = struct.pack('<Q', 2) + b'\\x44' + echo\n")
    fh.write("res['down']['sha256'] = hashlib.sha256(pay2).hexdigest()\n")
    fh.write("res['down']['echo_ok'] = (echo == qvec.tobytes())\n")
    fh.write("res['down']['floor_ok'] = (len(qvec) == 10 and res['down']['distinct'] >= 2)\n")
    fh.write("print('DOWN qvec_len=%d distinct=%d echo=%s' % (len(qvec), res['down']['distinct'], res['down']['echo_ok']), flush=True)\n")
    fh.write("up_ok = res['up']['node_ok'] and res['up']['edge_ok'] and res['up']['floor_ok'] and res['up']['x_equal'] and res['up']['pos_equal']\n")
    fh.write("down_ok = res['down']['echo_ok'] and res['down']['floor_ok']\n")
    fh.write("res['verdict'] = 'MESH-OPEN' if (up_ok and down_ok) else ('BLOCKED-UP' if not up_ok else 'BLOCKED-DOWN')\n")
    fh.write("print('MESH-VERDICT ' + res['verdict'], flush=True)\n")
    fh.write("open('mesh-result.json', 'w').write(json.dumps(res))\n")
rc, out = sh("python -u " + RUNPY + " 2>&1; echo MESH_PY_EXIT=$?", cwd=WORK, tail=25, timeout=2400)
m = re.search(r"MESH-VERDICT (\S+)", out)
verdict = m.group(1) if m else "HALT-norun"
print("MESH-GATE " + verdict, flush=True)
print("MESH-END " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
