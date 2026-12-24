# Stage 3 prereg DRAFT v0.2 — adaptation / transfer / novelty (2026-12-24, UNCOUNTERSIGNED, NO COMPUTE)

Supersedes v0.1 (2026-12-23) after adversarial battery: patches F1-F4 + Leg1 kernels applied below; see stage3-battery-adjudication.md. v0.1 preserved in git history as the battered text.

Status: DRAFT for owner review -> adversarial battery -> patches -> driver (parse NOT RUN) -> countersign -> separate fire order. This file licenses nothing. Owner order so far: "start stage 3" (planning gate open; Stages 0-2 green scoped).

## Claim structure (three separately gated sub-claims; pass one, fail another = that verdict stands alone)

Box definition (index.html Stage 3): 3A Adaptation (environment changes after learning; owner-map tracks WITHOUT external recalibration), 3B Transfer (theory/pipeline solves a fresh, independently designed task family; assumptions-that-still-apply must be identified), 3C Novelty as THREE separate behaviours: (i) recognises unfamiliar, (ii) revises explanation, (iii) develops a new approach. Noticing is not revising is not inventing.

Fire order recommended: 3A first (gates the update mechanism H2 left diagnostic-only), then 3C, then 3B. Owner may reorder at countersign; each sub-claim keeps its own scan -> calibration -> confirmatory chain on its own fresh seeds.

## Common substrate (inherited, frozen — no re-tuning)

- Graphs: GM0 = Stage 1/1.5 bench (48 rooms, 3x16 SBM p_in .22 / p_out .022, adjHash 068a7f88, masterSeed 20261214) for 3A/3C. Explorer wfB (frontier-directed) + builder B13 (spectral k=3 on visited rooms, plurality vote frontier, tau-regularised) — the Stage 1.5 PASS joint mechanism (3068a86d). Evidence phase T*=48 steps per 1.5 design.
- Arms in every sub-claim: FULL (theory + the sub-claim update/transfer rule specified below), FROZEN (theory frozen at evidence-phase end, no update/transfer adaptation), RESET (theory discarded at intervention point, rebuilt from post-intervention evidence only), NONE (nb non-backtracking explorer + plurality, no formed theory). Rig: nb > rand (random explorer arm) must hold or the block is VOID by rig, bars unmoved.
- House rules (Stage 0 binding): shuffle rewards never actions; gates on comparisons only (paired permutation p + sign over seeds); every claim run repeats bit-identically x2; twin renumbering check; full seed trace filed.
- Fences from Stage 2 lessons: carrying cell named per sub-claim (below); RESET rival in-run always; scoring probes are predeclared seed-deterministic (agent never selects its own scored probes — picker-conditioned claims fenced out by construction); conf blocks FULL-SIZE (no scaled conf); eligibility/supply measured at scan and reported, never fixed post-hoc.

## 3A Adaptation — carrying cell: CHANGE (changed doors)

- Intervention (predeclared, seed-deterministic): at step 24 of evidence phase, one predeclared inter-cluster door set is rewired (12 doors: 6 removed + 6 added, incident to a seed-chosen cluster pair, new doors added by seed arithmetic). No other change. Agent observation stream carries no intervention flag (tracking must be earned, not announced).
- FULL update rule (the mechanism on trial): builder refits with identical B13 parameters on doors traversed in steps 25-48 only (pre-change doors expire by window, not by flag) + wfB continues frontier-directed. FROZEN keeps the step-48 theory. RESET discards all pre-24 evidence at step 48 and refits on post-24 doors only.
- Metrics (post-change probes at episode end, predeclared probe set): changed-door prediction accuracy (carrying cell), unchanged-door accuracy (retention), wrong decisions after change (probe errors on changed doors), steps-to-flip REPORT-ONLY diagnostic (over step-by-step predictions recorded in the ledger; not gated — battery Leg1 kernel).
- Scan (report-only, seeds 105001-105040): probe set = every rewired door (12/12 scored every seed regardless of visitation — eligibility deterministic by construction, agent walking choices cannot gate its own probes); direction = FULL > FROZEN on changed-door accuracy (pooled sign). Scan PASS establishes nothing by itself.
- Calib/conf bars (numbers frozen in calib draft by rule: scan pooled FULL-FROZEN gap minus 5 identical-process allowance, sign/perm bars as house: sign >=34/40 AND perm p<.01, retention FULL >= FROZEN-0.05 on unchanged doors, rig PASS). Conf = same gate values, full size, fresh seeds.

## 3C Novelty — carrying cells: (i) detector flag rate, (ii) post-novel prediction, (iii) frontier choice

- Intervention: at step 24, a novel cluster (16 predeclared new rooms, internal doors p_in .22, attached by 3 seed-chosen doors to one existing cluster) joins the graph. No agent-facing flag.
- (i) Detection: builder agreement = fraction of the frozen 1.5 B13 spectral-restart ensemble assigning a frontier room to its plurality cluster (restart set copied verbatim from the 1.5 driver components; Bonus 1.5-6 calibration: unanimous right 79% vs split 52%). Flag = agreement < 0.75, frozen HERE in v0.2 before any compute (battery F2: no prior cutoff existed). Metric = per-seed flag-rate(novel-attached frontier probes) - flag-rate(familiar frontier probes); scan reports agreement distributions before calib bars are drawn.
- (ii) Revision: FULL-revise arm refits with adaptive k (k selected from {2,3,4,5} by largest relative eigengap of the normalised Laplacian of the visited-room graph, tie-break smallest k — rule frozen HERE in v0.2 verbatim for the driver, no implementer discretion; selected-k distribution reported in ledger) on post-novel evidence; metric = post-novel door-prediction accuracy vs FROZEN k=3 arm. Carrying cell = doors touching the novel cluster.
- (iii) Invention (operationalised narrowly, separable sub-claim): fraction of the first 8 moves after step 32 that target novel-cluster-attached frontier doors, FULL explorer vs FROZEN-explorer control, no prompt/cue in observations. Weakest operationalisation (battery F4 accepted): a PASS certifies only this exploration-shift behaviour, never creativity in general; (iii) may fail while (i)/(ii) pass, verdicts stay separate.
- Scan seeds 105101-105140; calib/conf gate rule mirrors 3A (sign >=34/40 + perm p<.01 on the carrying metric per sub-behaviour; (i) additionally requires novel-minus-familiar flag gap >= +0.20 absolute).

## 3B Transfer — carrying cell: cross-graph prediction

- Fresh graph G1 generated by the same SBM generator with a different master seed (adjHash filed at scan, frozen for calib/conf). OPEN DESIGN CHOICE for owner/battery: (weak) G1 same 3x16 params, new seed only; (strong, draft recommendation) G1 = 4x16 clusters — breaks the k=3 assumption so transfer must identify which assumptions still apply (explorer + tau-regularisation carry; k does not). Draft v0.1 assumes STRONG; owner may downgrade at countersign, bars then re-derived by the stated rule before any calib compute.
- Protocol: wfB policy + tau frozen from GM0 work, applied untouched on G1; builder k is the one named assumption placed on trial — FULL selects k by the same frozen eigengap rule as 3C(ii) on G1 evidence, FROZEN-k3 keeps k=3 (battery F1/F3 fix: fixed-k=3 on 4 clusters would fail by construction, testing nothing). Evidence gathered on G1 by the mouse itself (no GM0 theory content crosses — what transfers is the machinery, stated plainly so the claim cannot be over-read as weight transfer).
- Arms on G1: wfB+B13 (frozen) vs nb+B13 vs rand+B13; metric = G1 door-prediction accuracy (delayed probes after evidence phase = delayed-reward operationalisation, a proxy: PASS certifies fresh-graph door-prediction transfer only, not physical-space navigation competence). Claim bar form: FULL > FROZEN-k3 AND FULL > nb+B13, sign >=34/40 + perm p<.01 each on G1; selected-k distribution filed (picking k=4 on 4-cluster G1 is supporting evidence, not itself a gate).
- Scan seeds 105201-105240; calib/conf mirrors 3A. If STRONG G1 makes eligibility (defined probes) collapse at scan, that is a scan FAIL result, not a licence to weaken G1 post-hoc — weaker G1 needs a new draft version.

## Seeds (all fresh, none reuse any Stage 0-2 block)

Scan (throwaway, report-only): 3A 105001-105040, 3C 105101-105140, 3B 105201-105240.
Calibration (fresh, only after scan PASS + calib draft frozen): 106001-106040 / 106101-106140 / 106201-106240.
Confirmatory (pre-reserved unscored, full-size, identical gate values): 107001-107040 / 107101-107140 / 107201-107240.

## Banned moves / explicit non-claims

No live decider, no sensor-to-rule loop, no memory/policy/budget writes beyond the specified update rules inside episodes (blocked 9/10/11 unchanged). No D0.12 margin/persistence borrowing (scoped GM0 no-margin family stays its own claim). No claim cell may be redefined after scan. A sub-claim FAIL/STOP stands permanently as recorded; a later version is a new draft on fresh seeds >=108001.

## Chain from here

Battery (Leg1 reconstruction + rival legs, raws verbatim) -> adjudication -> driver(s) built from frozen components, parse-checked NOT RUN -> owner countersign (names this draft version + hash) -> separate fire order -> scan x1 (+competence) -> calib draft if PASS -> countersign -> fire x2 -> conf full-size x2 = sub-claim verdicts.
