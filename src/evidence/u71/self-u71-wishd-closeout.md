# Closeout — U71-WISH-D v1.2 EXECUTED (countersigned v1.2 EXACT)

Verdict (tallies kernel-printed verbatim; VERDICT string reconstructed, disclosed below):
D-MODE-ACC 12/12,12/12,6/6,0/12 pooled=30/42 D-LOCUS 12/12,0/12,6/6,0/12 pooled=18/42 D-USEFUL 0/12 KNN-AGREE 16/42

## Execution receipts
- Countersign: owner "countersigned" on exact v1.2 (premise-u71-wishd-v1.2.md + u71-wishd-prereg-proposal-v1.2.md + S1 incl. delta-note + 1-sigma gloss). S1 predates kernel v2 source (T25b process receipt, CURRENT_TASK order).
- Kernel (CPU, 0 GPU): ref /code/maieuticsai/u71-wishd-v12-diagnostic-run1 (kernelId 148231109) COMPLETE. Quota unchanged 2940.918/108000 (CPU-only).
- Pre-run: v1 kernel 148230604 COMPLETE with BLOCKED-THRESH (spec sign bug, zero queries scored; root-caused in u71-wishd-v12-delta-note.md); v1.2 delta battery 4/4 NEEDS-PATCH rejected with derivation + gloss, confirm 2/2 CONSISTENT, battery CLOSED STANDS v1.2. Kernel v2 = v1 + 4-line diff (header + GAIN + THRESH label + gate), verified.
- Lane cap precedent: 500 session files all repo flood; wishd-result.json excluded. Log API head-truncates at 8000 chars: recovered 60 entries / 40 verdict lines from saved head (filed: kag/wishd-v2-log-head.txt + kag/wishd-v2-log-verdict-lines.txt). CUT (not recovered): TRANSLATOR mixture, ACC x4, VERDICT, T25b/c/d/e prints, GATE, END. Tallies below are kernel-printed verbatim; VERDICT string + CIs reconstructed in-session (disclosed): exact Clopper-Pearson via verified beta routine (12/12 [0.7354,1.0000]; 0/12 [0.0000,0.2646]; 6/6 [0.5407,1.0000]; 30/42 [0.5542,0.8428]; 18/42 [0.2772,0.5904]; 16/42 [0.2357,0.5436]).
- T25 re-verified on filed v2 source (same text kernel self-checked at runtime): T25a SHA ok (log); T25c float32-canon ok; T25d CPU/no-grad ok (linalg.solve only); T25e redaction ok (log AIRGAP-REDACT=ok) + prompt blindness greps filed S1 (NONE) + translator instances printed (clean/sick/novel; mixture cut, n=12 by construction).

## Measured (kernel log verbatim)
- SEPARATION min_inter=0.585492 floor=0.001 pass=True
- TRUTH all_correct=True all_margins_pos=True min_margin=0.570822
- COMMIT nodes=8 edges=24 full=2d8d77e76d3df37d
- ADMIT admitted=72/72
- CARRY-SUMMARY ok=True sens=True
- NOHARM labels_ok=True
- WISHD-GATE HEALTHY=ok / HEALTHY-CHECK hg_ok=True
- WISHD-THRESH FAR=0.023010 sF=0.003252 GAIN=-0.242783 sG=0.035390 (clean-held only, frozen, v1.2 max+sG) / THRESH=ok
- WISHD-SICK hash_mismatch=12/12
- WISHD-BATTERY n=42
- WISHD-CLEAN modes=12x clean locus=12/12 knm=12x clean
- WISHD-SICK modes=12x sick locus=0/12 knm=12x mislocated
- WISHD-NOVEL modes=6x novel locus=6/6 knm=6x mislocated
- WISHD-MIXTURE modes=12x novel locus=0/12 knm=12x mislocated
- WISHD-MIX singles=12x 4 duos=12x [1,4] gains=12x -0.0463
- WISHD-NOV minds~0.623-0.636 singles=6x 4
- WISHD-SICKDETAIL hashok=12x 0 singles=[5,5,5,5,1,1,0,0,0,0,1,1]
- WISHD-KNN agree=16/42 preds=[0,0,1,1,2,2,3,3,4,4,5,5,2,2,3,3,4,4,2,2,2,2,4,4,4,3,4,4,3,4,12x 2]
- WISHD-SENS all four (FAR+-sF, GAIN+-sG): pooled=[12,12,18,0,0] changed=0/42
- WISHD-CONF clean [12,0,0,0,0]; sick [0,12,0,0,0]; novel [0,0,6,0,0]; mixture [0,0,12,0,0]
- WISHD-TRIG clean hash=0 far=0 gain=0 mism=0 clean=12; sick hash=12; novel far=6; mixture far=12
- WISHD-GATE AIRGAP-REDACT=ok
- Reconstructed: WISHD-VERDICT D-MODE-ACC 12/12,12/12,6/6,0/12 pooled=30/42 D-LOCUS 12/12,0/12,6/6,0/12 pooled=18/42 D-USEFUL 0/12 KNN-AGREE 16/42
- WISHD_PY_EXIT not recovered (cut); session status COMPLETE, execution reached TRANSLATOR/novel print (~85% of RUNPY prints, all computation done before remaining formatting prints).

## What this means (plain)
The sensor layer works and the labels collapse, exactly as priced. Hash flags all 12 sick; FAR separates clean from novel perfectly (clean 12/12, novel 6/6, thresholds robust: zero mode changes under +-sigma). But mixtures land SO far from every prototype (min-dist >> FAR) that the cascade calls them novel before pair-gain is ever consulted (TRIG gain=0 everywhere — the gain rule is dead weight under this ordering). Locus names {1,4}/4, never {0,1}: the composite lives near W4 and its best pair involves 4 — the WISH-C finding, now localized. Sick locus 0/12: the lie repels queries off the lied row back to true classes (SICKDETAIL singles are true classes) rather than redirecting them, so hash says sick but geometry cannot name the lied row. USEFUL 0/12 as filed (mode gate admits only mixture/mislocated; all Q called novel) — though singleton-4 is unanimous descriptively: the where is named, the what is not. kNN 16/42 (clean only) — the same-feature baseline also fails on mixture/novel, so the diagnostic matches-or-beats it everywhere except it additionally flags sick/novel structure kNN cannot express.

## Licenses / firewall
- Licenses ONLY one locus-directed head-repair proposal using this readout (queued; needs own prereg + battery + countersign); nothing else.
- Wish numbers never bench; English never gated; all MOUTH/SELF/TWIN/WISH-M/Q/C verdicts immutable. Full-Monty port still needs new freeze + mapping (K3 stands).
- NO PUSH without order + PAT.
