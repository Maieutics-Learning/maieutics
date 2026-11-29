# U71-SELF-1 v1.2 closeout (2026-11-29): SELF-CARRY

- Kernel v4 ref /code/maieuticsai/u71-self-v12-carry-v4 (kernelId 148193119), CPU, 0 GPU. (v3 148193119-submitted-as-v3-title ERRORED at setup: no-internet lane flag missing → DNS fail on clone; resubmitted identical source with enableInternet:true as v4. Filed openly; no science ran on v3.)
- Base reproduced byte-exact: separation 0.585492437115307, truth 12/12 (min margin 0.5708224166169477), commit 2d8d77e7, admission 72/72.
- CARRY: readback+rebuild-stable 84/84 True. SENS: 84/84 True (sentinel (-1,-1) vs computed health all differ). NO-HARM: clean labels 12/12 == [0,0,1,1,2,2,3,3,4,4,5,5] True.
- Levels: clean 12x L=2, lied 72x L=0 (same quantization as v1.1 — the diagnosis stands; sentinel restores satisfiability). Baseline ledger: {kind: sentinel, w12: -1, w13: -1}. No HALT-RANGE (all levels in {0,1,2}).
- Verdict: SELF-CARRY. Same-brain transport proven (readback), channel reaches structure (sens), decision unhijacked (no-harm). Separation remains DISCLOSED rule-measured; sensitivity gate remains priced weak-by-construction (disclosed, battery-accepted).
- Artifacts: kag/self-carry-result-v1.2.json (3202B) + kag/self-carry-health-v1.2.json (1810B) + kag/self-kernel-v3.py (source of v4 run; titles v3/v4 identical source) + u71-self-spec-v1.2.md (filed pre-code).
- Licenses ONLY: SELF-2 act + SELF-TWIN rival proposals (each needs own prereg+battery+countersign). Moves no prior verdict. Quota unchanged 2940.918/108000 (CPU-only).
