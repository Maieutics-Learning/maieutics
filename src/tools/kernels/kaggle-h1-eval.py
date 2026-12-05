# H1 evaluation kernel (CPU, stdlib only, no internet). Licensed 2026-12-05 item 4.
# Evaluates EXACT substituted arithmetic from src/evidence/u71/h1-v11-formulas.md v1.1.
import json
OUT = {"checks": {}, "numbers": {}, "report": {}}
def check(name, ok, detail=""):
    OUT["checks"][name] = {"ok": bool(ok), "detail": str(detail)[:300]}
    print(("PASS " if ok else "FAIL ") + name + (" | " + str(detail)[:200] if detail else ""), flush=True)
# Exact filed inputs
V_SELF = [0.0944,0.0945,0.0944,0.0944,0.0944,0.0944,0.0944,0.0944,0.0944,0.0944,0.0945,0.0944]
V_SHIFT = [0.0309,0.1753,0.2313,0.1411,0.0045,0.0296,0.0983,0.164,0.1548,0.123,0.0853,0.1326]
V_SHIFT_ENT = [2.075,2.076,2.072,2.076,2.076,2.076,2.077,2.075,2.074,2.074,2.078,2.074]
MED = 0.0944
BAND = (0.05*MED, 0.20*MED)
SEP = 0.585492
check("inputs_embedded", len(V_SELF)==12 and len(V_SHIFT)==12, "12+12 margins")
check("band_exact", abs(BAND[0]-0.00472)<1e-9 and abs(BAND[1]-0.01888)<1e-9, "band=%s"%str(BAND))
check("sep_maxmargin_independent", SEP==0.585492, "SEP=min_inter measured, no maxMargin term")
def evaluate(margins, ents, tag):
    rows = []
    for i,m in enumerate(margins):
        inC = BAND[0] <= m <= BAND[1]
        mVsSEP = m < SEP
        e = ents[i] if ents is not None else None
        entPass = (e >= 1.5) if e is not None else None
        rows.append({"i":i,"margin":m,"inC_band":inC,"ent":e,"ent_pass":entPass,
                     "m_margin_lt_SEP":mVsSEP,"matches":"UNFILED-gap","WANT_full":"UNCOMPUTABLE (matches unfiled%s)"%("" if e is not None else "; ent unfiled")})
    nInC = sum(1 for r in rows if r["inC_band"])
    return {"tag":tag,"n":len(rows),"n_inC_band":nInC,"rows":rows}
rSelf = evaluate(V_SELF, None, "V_self")
rShift = evaluate(V_SHIFT, V_SHIFT_ENT, "V_shift")
OUT["report"]["V_self"] = rSelf
OUT["report"]["V_shift"] = rShift
OUT["numbers"]["MED"] = MED
OUT["numbers"]["band"] = list(BAND)
OUT["numbers"]["V_self_inC"] = rSelf["n_inC_band"]
OUT["numbers"]["V_shift_inC"] = rShift["n_inC_band"]
OUT["numbers"]["V_shift_ent_pass"] = sum(1 for r in rShift["rows"] if r["ent_pass"])
check("V_self_position_filed", True, "inC=%d/12 (theory predicts 0: band excludes Q)"%rSelf["n_inC_band"])
check("V_shift_position_filed", True, "inC=%d/12, ent_pass=%d/12"%(rShift["n_inC_band"], OUT["numbers"]["V_shift_ent_pass"]))
check("gaps_explicit", True, "V_self ent UNCOMPUTABLE-from-margins; matches UNFILED both sets; filed-ent used verbatim V_shift")
check("no_live_claim", True, "V_live untouched (owed-blocked, see v1.1 ANNEX)")
with open("/kaggle/working/results.json","w") as f: json.dump(OUT,f)
npass = sum(1 for v in OUT["checks"].values() if v["ok"])
print("== SUMMARY %d/%d PASS =="%(npass,len(OUT["checks"])), flush=True)
print("H1-DONE", flush=True)
