# F2M prereg v1.2 — fivecond reconstruction + Monty hookup (AMENDED scope; supersedes v1.1 Stage 0)

License: user order "resume authorizing everything" 2026-12-04, amended 2026-12-04 after driver-recoverability assessment (owner). v1.1 Stage 1 / E0-E1 / gates / hash-gate / order-invariance all stand unchanged; only Stage 0 is rescoped below. Any deviation = new version + new order. Novel gated per freeze s11.

## Why amended (filed, not hidden)
The 2026-12-02 battery drivers + session log + matrices lived in scratch/ and are wiped. Durable survivors: freeze v1.0–v2.0 (structure, semantics, gates, stats), fivecond-v2-record.md, fivecond-v2.6-decision-record.md (ebases, H-map, decision numbers), arch-map v0.1 (P1–P7 semantics, C1–C4 MEASURED). Lost: exact base-stream RNG (R1 trunk generator), driver code, per-trial matrices, dead-cell LIST, 12-exam demo JSON. Exact bit-reproduction is therefore impossible — v1.2 redefines Stage 0 as reconstruction-with-parity-validation, explicitly versioned as reconstruction, never claimed bit-identical to lost v2.

## Stage 0 — reconstruction (local JS, no Kaggle)
- Rebuild trial generator + sensor cells from the frozen structural spec, every choice filed as RECONSTRUCTION: eseeds (5000–5099 switch ×2 paired arms; 6000–6099 blip; 7000–7099 stale; 8000–8099 clean; 9000–9599 H1–H6 per H-map), ebases (switch 54500, else 54600), trunks (s=120+(e%20)), diets by shape (switch-arm vs stable-arm; w1 tt25-32 complement-pair blip; whole-exam complement stale; H variants per H-map), 176 cells (34 s2f × {elev,collapse} × k1/k2 + 10 sib × {elev,collapse} × k1/k2; v2Canned gate; failures DROPPED + filed), semantics per arch-map P5 (bright = elev mean/B0, collapse B0/mean, baseline 1.0, threshold 2.0; raw = comp value; B0 = pass-slot mean; BURN 8, REFR 20, CAP 6), stream RNG explicitly chosen + seeded + filed (reconstruction choice, not recovery claim).
- Parity bar (all survivors, statistical): union-OR fires 1.0 pos / 1.0 clean; champion gaps within ±0.02 (switch +0.36/+0.32/+0.26, blip +0.28/+0.15, stale +0.37/+0.33/+0.25); dead COUNT 27 + named wave-1 zeros flatN/rankTopS/entS all zero (LIST-identity clause STRUCK — list lost to wipe, filed); decision-test shape reference (Bpos=Bneg=1.0 always-respond; C blind) reproduced qualitatively. Order-invariance (v1.1) + hash gate (v1.1) stand.
- Promote to src/evidence/fivecond-v2/ (matrix.json, snapshot2.json, traces/, generator + seeds + version file) — reconstruction labeled v2-regen throughout. If parity FAILS: file the delta exactly, HALT Stage 1 on that code path, diagnose (no silent tuning to pass).
- H4–H6 collection may ride along if cheap (recipes frozen in freeze s6).

## Stage 1 — hookup kernel (Kaggle CPU; unchanged from v1.1)
v1.6 trace-to-Message + v1.9 raw-channel fix + v2.0 two-dial defaults (c=1,g=1); _n4d_learn filing; v1.7 teaching protocol (per-trial exemplar objects, binary tables forbidden). E0 gates (parity, gain/thresh moves, null-B/T, anti-firing-table, per-dot dump) then E1 = 30 exemplars + familiar 45 + clean 15, arms dense-bright-only vs raw-fixed vs sparse (M1/M2), descriptive only. Novel (incl. H1–H6) NOT run — gated per s11 on familiar pass + separate order.

## Frozen bars
Stage 0 PASS = parity within tolerance + durable promotion with hashes + version file. Stage 1 PASS = E0 all green + E1 descriptive table (per-class acc, abstain, census, confusion; familiar-collapse = HALT novel per s11). No discrimination claims, no "general" language, no bit-identity claims about lost v2.
Cost: local regen (chunked, 30-min cap per piece) + one Kaggle CPU kernel (E1 match ≈ v1.7 3461s precedent); per-submit order still required before firing.
