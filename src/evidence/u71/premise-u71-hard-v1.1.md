# Premise — U71-HARD (v1.1, NOT licensed; supersedes v1.0 HALTED)

Status: v1.1 DRAFT (within-run split-half calibration; formulas unchanged from
v1.0). v1.0 HALTED before W0: its W0 assumed 100 filed v1.3 margins — only the
maxMargin scalar is filed (receipt gap owned, CHATLOG 2026-11-30). Depends on:
WANTMOUTH-LIVE v1.3 OPEN + walkthrough-v2 + H1 v1.0 battery record (formulas
stood; resourcing failed). No compute yet.

## Project (2-3 lines)
Same band fix (median-anchored, exact formula), new calibration source: the H1
run calibrates on ITSELF — eps 0–49 silent calibration (record margins only),
freeze m_med/SEP_H in-run, eps 50–99 held-out with frozen H1 bands. Held-out
episodes are unseen at freeze: no peeking, one GPU run, no filed vector needed.

## Terms (v1.1 frozen proposal summary)
- Calibration distribution = the run's own eps 0–49 margins (designated,
  frozen in-run after ep 49). m_med = median of the 50 (mean of 25th/26th order
  statistics). Assert m_med > 0 in-run else CALIB-DEGENERATE HALT.
- Formulas UNCHANGED v1.0: SEP_H = m_med; C_H iff 0.5·m_med ≤ margin ≤
  2.0·m_med AND ent ≥ 1.5; still_H iff margin < SEP_H; M_H iff still_H AND
  matches ≥ 2; H/B1/T36 frozen v1.3. Satisfiable by construction iff m_med > 0.
- Calibration eps SILENT (reason CALIB, no ASK) to avoid confusion with
  held-out rates. Ledger must contain the 50-margin vector + m_med AND print
  them to stdout (single-line JSON — survives the 500-file cap via log-tail).
- W0 (CPU, zero quota): code audit (freeze-point: no held-out read before
  freeze; bands sourced ONLY from calibration vector) + canned-vector
  determinism + byte-diff vs v1.3. No filed-row recompute (nothing filed).
- ONE GPU trial only (T4, cap ≤2h, verbatim experiment + H1 backbone block).

## Scope agreement
- No dynamic baseline (H2), no entropy-sharpness change, no new episodes (H3),
  no steering/hands. Rates descriptive (held-out ASK only; calibration silent
  by design). Target held-out ASK band (0,30] descriptive check, never a bar.
  One-shot: m_med frozen in-run, never refit.

## Verified claims (numbers sacred, carried)
- v1.3: maxMargin 32.997763, ASK 0/100 FORCED, SEP 0.585492437115307.
- Receipt gap (owned): per-episode margin vector NOT in workspace; Kaggle-side
  detail output not retrievable with current keys (403 kernels.get denied).
  v1.0 HALTED with zero GPU spent.

## Done / Next
Done: this premise + hard proposal v1.1. Next: delta-battery (calibration
resourcing only; formulas already stood 10/10) → countersign exact v1.1 →
spec v1.1 (BEFORE code) → W0 code audit → ONE GPU build → closeout. NO compute
until countersign. NO PUSH without order + PAT.

## The ask
Hammer the calibration resourcing ONLY (split-half validity: is held-out
genuinely unseen at freeze? does the freeze-point audit close the peeking
hole? is one-run calibration+held-out ceteris paribus sound?). Formulas are
out of scope (stood 10/10). Verdict (STANDS / NEEDS-PATCH) + hardest remaining
peeking-hole falsifier. <=150 words, numbered. No ELI5.
