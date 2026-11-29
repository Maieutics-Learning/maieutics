# twin_boot.py tail: fidelity, ordering, oid proof, boot/handshake/revert, verdict.
import datetime
exp_sha = sys.argv[1]
diag_end = sys.argv[2]
boot_start = datetime.datetime.now(datetime.timezone.utc).isoformat()


def mouth_graph_oid(Wm, oid):
    feats = {}
    for j in range(12):
        feats["w%d" % j] = np.ascontiguousarray(Wm[:, j], dtype=np.float64)
    feats["bias"] = np.ascontiguousarray(b8, dtype=np.float64)
    feats["pose_vectors"] = pv8
    model = GraphObjectModel(object_id=oid)
    model.build_model(np.ascontiguousarray(locs8, dtype=np.float64), feats, k_n=2, graph_delta_thresholds=None)
    return model._graph


base = json.load(open("base_inputs.json"))
preds_doc = json.load(open("twin_predictions.json"))
if not all(p["ok"] for p in preds_doc["preds"]):
    print("BLOCKED-DIAG predictions not all ok", flush=True)
    raise SystemExit(31)
pred_sha = hashlib.sha256(json.dumps(preds_doc, sort_keys=True).encode("utf-8")).hexdigest()
if pred_sha != exp_sha:
    print("HALT-PRED tamper: predictions changed after diag phase", flush=True)
    raise SystemExit(34)
if not (diag_end < boot_start):
    print("HALT-ORDER diag_end not before boot_start", flush=True)
    raise SystemExit(35)
W = np.array(base["W6"], dtype=np.float64)
SPAREB = [np.array(s, dtype=np.float64) for s in base["SPARE"]]
mouth8 = np.array([W[r] for r in range(6)] + SPAREB, dtype=np.float64)
gM = mouth_graph(mouth8)
if graph_hash(gM) != FILED_FULL:
    print("HALT-BASE mouthT drift", flush=True)
    raise SystemExit(93)
gT0 = mouth_graph_oid(mouth8, "twinT0")
oid_ok = bool(graph_hash(gT0) == FILED_FULL)
print("OID-PROOF twinT0==commit %s" % oid_ok, flush=True)
if not oid_ok:
    print("HALT-BASE oid affects graph hash", flush=True)
    raise SystemExit(93)
heq_filed = {c: np.array(v, dtype=np.float64) for c, v in base["heQ"].items()}
res = {"phases": json.load(open("phases.json")), "boot_start": boot_start, "pred_sha": pred_sha, "oid_proof": oid_ok, "twins": []}
hand_ok = True
for t, lie in enumerate(TWIN_LIST):
    a, j = lie
    Wm = W.copy()
    Wm[a, j] = -Wm[a, j]
    Wm8 = np.array([Wm[r] for r in range(6)] + SPAREB, dtype=np.float64)
    gt = mouth_graph_oid(Wm8, "twinT%d" % t)
    omt = gt.feature_mapping
    full_t = graph_hash(gt)
    rows_t = [row_hash(gt, i, omt) for i in range(8)]
    h1 = bool(full_t != FILED_FULL)
    h2 = bool(rows_t[a] != FILED_ROWS[a] and all(rows_t[i] == FILED_ROWS[i] for i in range(8) if i != a))
    touch_ok = True
    maxdiff = 0.0
    for c in range(NCLS):
        for k in range(2):
            locs, feats = patterns(c, 2000 + c * 10 + k)
            q, nn, ne = build_q(locs, feats, "touchT%d_%d_%d" % (t, c, k))
            ref = heq_filed[str(c)][k]
            d = float(np.max(np.abs(q - ref)))
            maxdiff = max(maxdiff, d)
            if d != 0.0:
                touch_ok = False
    labs = []
    for c in range(NCLS):
        for q in heq_filed[str(c)]:
            qq = Em.dot(np.concatenate([q[:17], q[17:]])) + ev
            labs.append(int(np.argmin([float(np.linalg.norm(qq - Wm[r])) for r in range(6)])))
    h3 = bool(labs != CLEAN_LABELS)
    Wm8r = np.array([W[r] for r in range(6)] + SPAREB, dtype=np.float64)
    gr = mouth_graph_oid(Wm8r, "twinT%d" % t)
    omr = gr.feature_mapping
    full_r = graph_hash(gr)
    rows_r = [row_hash(gr, i, omr) for i in range(8)]
    labs_r = []
    for c in range(NCLS):
        for q in heq_filed[str(c)]:
            qq = Em.dot(np.concatenate([q[:17], q[17:]])) + ev
            labs_r.append(int(np.argmin([float(np.linalg.norm(qq - W[r])) for r in range(6)])))
    h4 = bool(full_r == FILED_FULL and rows_r == FILED_ROWS and labs_r == CLEAN_LABELS)
    ok = bool(h1 and h2 and h3 and h4 and touch_ok)
    if not ok:
        hand_ok = False
    res["twins"].append({"twin": t, "lie": [a, j], "h1_full_differs": h1, "h2_row_exactly": h2, "h3_effect": h3, "h4_revert_hash": h4, "touch_ok": touch_ok, "touch_maxdiff": maxdiff, "revert_full": full_r[:16], "ok": ok})
    print("TWIN-HAND t=%d lie=(%d,%d) h1=%s h2=%s h3=%s h4=%s touch=%s" % (t, a, j, h1, h2, h3, h4, touch_ok), flush=True)
gF = mouth_graph(mouth8)
orig_ok = bool(graph_hash(gF) == FILED_FULL)
res["orig_rebuilt_ok"] = orig_ok
if not hand_ok:
    first = [x for x in res["twins"] if not x["ok"]][0]
    res["verdict"] = "BLOCKED-HAND"
    res["first_failure"] = first
    print("TWINT-VERDICT BLOCKED-HAND first_fail_t=%d" % first["twin"], flush=True)
elif not orig_ok:
    res["verdict"] = "BLOCKED-HAND"
    res["first_failure"] = {"stage": "orig_rebuilt"}
    print("TWINT-VERDICT BLOCKED-HAND orig_rebuilt", flush=True)
else:
    res["verdict"] = "TWIN-TALK"
    print("TWINT-VERDICT TWIN-TALK", flush=True)
open("twin-result.json", "w").write(json.dumps(res))
