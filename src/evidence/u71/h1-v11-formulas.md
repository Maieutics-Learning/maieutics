# H1 v1.1 — exact substituted arithmetic + frozen C/V designations (mechanical, no Kaggle, no new measurement)

Follows `u71/h1-prereg-v1.md` v1.0 (LICENSED procedure). All values below are exact copies or exact arithmetic on filed artifacts. Nothing tuned, nothing selected by outcome.

## 1. Quoted v1.3 arithmetic (frozen external artifact)

From `u71-wantmouth-live-spec-v1.3.md` S1 (verbatim): C = inband gap[0.05,0.20] AND ent ≥ 1.5, where ent = entropy of softmax(−ev8); M = still margin < 0.585492 AND matches ≥ 2 (within t1+0.10); H = (hash_ok==False OR zero-ev) ? 1 : 0; WANT = (C && M && !H). SEP = 0.585492 is the measured TRUTH separation (min_inter, WANT-1.3 v2 analysis) — maxMargin-independent (verified: it never contained maxMargin).

## 2. Calibration set C (designated, frozen, exact)

C = the 12 filed Q margins, `d-u71-want13-local-audit.json` → qMargins:
[0.0944, 0.0945, 0.0944, 0.0944, 0.0944, 0.0944, 0.0944, 0.0944, 0.0944, 0.0944, 0.0945, 0.0944].
MED = median(C) = 0.0944. MAD = median(|x − MED|) = 0.0000 (values constant to 4dp — recorded, not rounded away).

## 3. Substituted arithmetic (frozen)

Replace the global maxMargin reference in C's inband test with MED:
- C_H1: 0.05×MED ≤ margin ≤ 0.20×MED AND ent ≥ 1.5 (ent per frozen spec, softmax(−ev8)) → **0.00472 ≤ margin ≤ 0.01888 AND ent ≥ 1.5**.
- M unchanged: margin < 0.585492 AND matches ≥ 2 (SEP verified maxMargin-independent).
- H unchanged. WANT_H1 = (C_H1 && M && !H).
- Overlap recheck (handoff §5 form): needs 0.05×MED < SEP → 0.00472 < 0.585492 ✓ SATISFIABLE (vs v1.3-live empty intersection at maxMargin 32.997763); upper edge 0.01888 < SEP ✓.

Recorded consequence (the theory's own falsifiable prediction, not a failure): the substituted band EXCLUDES Q itself (0.0944 > 0.01888). Under the median-anchored reference, Q-like margins are not "struggling" — near-ties are. H1 therefore predicts SILENT on Q-like inputs; the kernel stage files the outcome either way.

## 4. V designations (frozen)

- V_self (exact, in-workspace): re-evaluate the 12 C margins under WANT_H1 (descriptive; expected SILENT per §3 — filed as confirmation or deviation).
- V_shift (exact, in-workspace): the 12 v11-ledger comp gaps (`d-u71-want-ledger-v11.json` → comp[].gap): [0.0309, 0.1753, 0.2313, 0.1411, 0.0045, 0.0296, 0.0983, 0.164, 0.1548, 0.123, 0.0853, 0.1326]. Different-distribution probe by construction; descriptive only.
- V_live (OWED, blocked — see §7 ANNEX for citation and recovery paths): the wantmouth-live per-episode backbone margins. NOT exactly available in-workspace. Joins only via separately licensed recovery. Blocks nothing already designated; forbids live-coverage claims.

## 5. Robustness arms (frozen, concrete)

- Outlier arm: median±3×MAD recount on C. With MAD = 0: 0 points removed, C unchanged — recorded as VACUOUS for this C (robustness load carried by V_shift). No other outlier rule may be substituted.
- No V-point removal anywhere. No threshold tuning on any set. ASK rate never selects anything (nothing left to select — reference and sets are frozen above).

## 6. Kernel stage (licensed, ≤1 CPU kernel, fresh slug)

Evaluate WANT_H1 exactly as §3 on V_self + V_shift with ent computed per frozen spec (ev8 needed for ent: V_self/V_shift margins are gap-only; ent uncomputable from margins alone → file ent as UNCOMPUTABLE-from-filed-margins and evaluate the margin conjunct descriptively, stating the ent gap explicitly; OR compute ent where the source ledger filed it — v11 ledger filed ent≈2.07 per comp entry: use filed ent values verbatim where present).
Descriptive bars: ASK counts + margin positions relative to [0.00472, 0.01888] per set. No gate, no mechanism claim.

Pre-review required on THIS file before the kernel fires (done: single NEEDS-PATCH → guardrail + ANNEX adopted in place, v1.1 review-adopted).

## 7. ANNEX — V_live (owed, blocked, out of execution scope)

V_live = wantmouth-live per-episode backbone margins. NOT exactly available in-workspace: the live ledger was lost to the ListKernelSessionOutput 500-file receipt gap (stated in `d-u71-wantmouth-live-analysis-v10.md` line 11; per-episode re-derivation needs the 1.8 GB detailed sample, Kaggle-side). Recovery paths (each needing its own license + pre-review, none authorized here): (a) re-derivation via frozen spec formulas from filed eval + detailed sample; (b) re-run with raised file cap. Until then, no live-coverage claim of any kind.
