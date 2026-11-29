# cold_diag.py -- offline twin diagnosis. PURE matrix + filed-ledger reads.
# Allowed imports ONLY: numpy, json, hashlib (allowlist asserted in-trial).
# Must stay clean of: build path terms, graph terms, repo terms, net terms,
# child-process terms, dynamic-code terms, byte-write terms, w-mode terms.
import numpy as np
import json
import hashlib


def main():
    truth = json.load(open("truth_mouth8.json"))
    manifest = json.load(open("freeze_manifest.json"))
    ledger = json.load(open("filed_trials.json"))
    truth_row_sha = []
    for r in truth:
        a = np.ascontiguousarray(np.array(r, dtype=np.float64))
        truth_row_sha.append(hashlib.sha256(a.tobytes()).hexdigest())
    preds = []
    for entry in manifest["twins"]:
        t = entry["tid"]
        raw = open("twin_%d.json" % t, "rb").read()
        twin = json.loads(raw.decode("utf-8"))
        fsha = hashlib.sha256(raw).hexdigest()
        ok_manifest = bool(fsha == entry["sha"])
        diffs = []
        shapes_ok = True
        for ri in range(len(truth)):
            ta = np.array(truth[ri], dtype=np.float64)
            wa = np.array(twin[ri], dtype=np.float64)
            if ta.shape != wa.shape:
                shapes_ok = False
                break
            d = wa - ta
            nz = np.nonzero(d)[0]
            for c in nz:
                diffs.append([ri, int(c), float(wa[int(c)] + ta[int(c)])])
        ok_single = bool(shapes_ok and len(diffs) == 1 and diffs[0][2] == 0.0)
        pa = diffs[0][0] if ok_single else -1
        pj = diffs[0][1] if ok_single else -1
        ok_range = bool(0 <= pa <= 5 and 0 <= pj <= 11)
        twin_row_sha = []
        for r in twin:
            a = np.ascontiguousarray(np.array(r, dtype=np.float64))
            twin_row_sha.append(hashlib.sha256(a.tobytes()).hexdigest())
        rows_differ = [ri for ri in range(len(truth)) if twin_row_sha[ri] != truth_row_sha[ri]]
        ok_rows = bool(ok_single and rows_differ == [pa])
        led = ledger.get("%d,%d" % (pa, pj))
        ok_led = bool(led is not None and led.get("effect") is True and led.get("loc") == pa)
        ok = bool(ok_manifest and ok_single and ok_range and ok_rows and ok_led)
        preds.append({
            "twin": t, "filed_lie": entry["lie"], "pred_a": pa, "pred_j": pj,
            "manifest_match": ok_manifest, "single_flip": ok_single,
            "rows_differ_exactly": rows_differ,
            "ledger_effect": led.get("effect") if led else None,
            "ledger_loc": led.get("loc") if led else None,
            "ok": ok,
        })
    print(json.dumps({"n": len(preds), "preds": preds}))


main()
