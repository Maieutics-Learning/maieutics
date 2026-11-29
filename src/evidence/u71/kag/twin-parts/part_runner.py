# twin runner (outer code, appended to shell): write files, run phases, gate, verdict.
print("TWINT-START " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
with open(os.path.join(WORK, "base_build.py"), "w") as fh:
    fh.write(%%BASE_BUILD%%)
with open(os.path.join(WORK, "freeze.py"), "w") as fh:
    fh.write(%%FREEZE_PY%%)
with open(os.path.join(WORK, "twin_boot.py"), "w") as fh:
    fh.write(%%TWIN_BOOT%%)
with open(os.path.join(WORK, "cold_diag.py"), "w") as fh:
    fh.write(%%COLD_DIAG%%)
with open(os.path.join(WORK, "twin_list.json"), "w") as fh:
    fh.write(%%TWIN_LIST%%)
with open(os.path.join(WORK, "filed_trials.json"), "w") as fh:
    fh.write(%%FILED_TRIALS%%)
phases = {}
t0 = datetime.datetime.now(datetime.timezone.utc).isoformat()
rc, out = sh("python -u " + os.path.join(WORK, "base_build.py") + " 2>&1; echo TWINT_PY_EXIT=$?", cwd=WORK, tail=30, timeout=2400)
phases["base"] = {"start": t0, "end": datetime.datetime.now(datetime.timezone.utc).isoformat(), "rc": rc}
if "BASE-OK wrote truth + inputs" not in out:
    print("TWINT-GATE BASE=halt", flush=True)
    raise SystemExit(20)
t0 = datetime.datetime.now(datetime.timezone.utc).isoformat()
rc, out = sh("python -u " + os.path.join(WORK, "freeze.py") + " 2>&1; echo TWINT_PY_EXIT=$?", cwd=WORK, tail=6, timeout=600)
phases["freeze"] = {"start": t0, "end": datetime.datetime.now(datetime.timezone.utc).isoformat(), "rc": rc}
if "FREEZE n=12" not in out:
    print("TWINT-GATE FREEZE=halt", flush=True)
    raise SystemExit(21)
cdiag = %%COLD_DIAG%%
denylist = ["build_model", "GraphObjectModel", "tbp", "torch", "requests", "urllib", "socket", "subprocess", "exec", "eval", "__import__", ".write", "'w'", '"w"']
hits = [tok for tok in denylist if tok in cdiag]
imports = [ln.strip() for ln in cdiag.splitlines() if ln.strip().startswith("import ")]
allowed = {"import numpy as np", "import json", "import hashlib"}
import_ok = bool(imports) and all(imp in allowed for imp in imports)
phases["cold_iso"] = {"deny_hits": hits, "imports": imports, "import_ok": import_ok}
print("TWINT-GATE COLD-ISO deny_hits=%s import_ok=%s" % (hits, import_ok), flush=True)
if hits or not import_ok:
    print("HALT-COLD-ISO diag module violates isolation", flush=True)
    raise SystemExit(22)
t0 = datetime.datetime.now(datetime.timezone.utc).isoformat()
p = subprocess.run("python -u " + os.path.join(WORK, "cold_diag.py"), shell=True, cwd=WORK, capture_output=True, text=True, timeout=600)
phases["diag"] = {"start": t0, "end": datetime.datetime.now(datetime.timezone.utc).isoformat(), "rc": p.returncode}
try:
    preds_doc = json.loads(p.stdout)
except Exception:
    print("TWINT-GATE DIAG=halt-unparseable", flush=True)
    print(p.stdout[-2000:], flush=True)
    raise SystemExit(23)
with open(os.path.join(WORK, "twin_predictions.json"), "w") as fh:
    fh.write(json.dumps(preds_doc))
pred_sha = hashlib.sha256(json.dumps(preds_doc, sort_keys=True).encode("utf-8")).hexdigest()
phases["diag"]["pred_sha"] = pred_sha
nok = sum(1 for pr in preds_doc["preds"] if pr.get("ok"))
print("TWINT-GATE DIAG ok=%d/12" % nok, flush=True)
if nok != 12:
    for pr in preds_doc["preds"]:
        if not pr.get("ok"):
            print("TWINT-DIAG-FAIL " + json.dumps(pr)[:500], flush=True)
if nok != 12:
    res = {"verdict": "BLOCKED-DIAG", "phases": phases, "preds": preds_doc["preds"]}
    open(os.path.join(WORK, "twin-result.json"), "w").write(json.dumps(res))
    print("TWINT-VERDICT BLOCKED-DIAG", flush=True)
else:
    with open(os.path.join(WORK, "phases.json"), "w") as fh:
        fh.write(json.dumps(phases))
    t0 = datetime.datetime.now(datetime.timezone.utc).isoformat()
    rc, out = sh("python -u " + os.path.join(WORK, "twin_boot.py") + " " + pred_sha + " " + phases["diag"]["end"] + " 2>&1; echo TWINT_PY_EXIT=$?", cwd=WORK, tail=15, timeout=2400)
    phases["boot"] = {"start": t0, "end": datetime.datetime.now(datetime.timezone.utc).isoformat(), "rc": rc}
    rp = os.path.join(WORK, "twin-result.json")
    if not os.path.exists(rp):
        res = {"verdict": "BLOCKED-BOOT", "phases": phases, "note": "twin_boot.py exited without writing twin-result.json"}
        open(rp, "w").write(json.dumps(res))
        print("TWINT-VERDICT BLOCKED-BOOT", flush=True)
    else:
        with open(rp) as fh:
            res = json.load(fh)
        res["phases"] = phases
        with open(rp, "w") as fh:
            fh.write(json.dumps(res))
        okflags = "".join("1" if x.get("ok") else "0" for x in res.get("twins", []))
        print("TWINT-SUMMARY verdict=%s ok=%s orig=%s" % (res.get("verdict"), okflags, res.get("orig_rebuilt_ok")), flush=True)
        print("TWINT-VERDICT " + res.get("verdict", "UNKNOWN"), flush=True)
print("TWINT-END " + datetime.datetime.now(datetime.timezone.utc).isoformat(), flush=True)
