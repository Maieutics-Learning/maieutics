# DRAFT (NOT APPLIED, 2026-11-30): F16 correction memo B1 + index patches B2/B3

Status: DRAFT text only. No filed bytes touched. No RESULTS_INDEX edit made.
Apply only on explicit owner order. Pre-countersigning draft per auditor round-2 priority item 3.

## B1 (proposed new file: `src/evidence/u70/f16-analysis-correction.md`)

> # F16 A0/F14 replication — correction memo (append-only, <date>)
>
> Supersedes the replication block at `src/evidence/u70/f16-analysis.json:17-20`:
> `"replicationA0vsF14": { "compared": 20, "mismatches": 20 }`.
>
> Ledger-level comparison from filed artifacts is 40/40 EXACT, 0 mismatches on the
> semantically correct grain: F16-A0 clean rows (`d-u70-neural-f16-wave1-A0.json`,
> 180 rows: 9 TRAIN-record rows/seed + 8 flattened EVAL rows/seed keyed by evalKind
> train-clean/train-true/held-clean/held-true/unfam x2/zzero/hcut) vs F14 eval rows
> (`d-u70-neural-f14-wave1.json`, 40 rows: 2 eval records/seed, train + heldout,
> nested `evals` label). Method: match seed s train-clean vs s train and
> held-clean vs s heldout on every shared numeric field (probeAcc, gap, ctxAcc,
> ECE/MCE, bins, traces, delays, accuracies); skip hash/ms/spec/version/arm/meanEnt;
> compare JSON-serialized values. Corroborating gates: A0 spec == F14 (T10a-f),
> initLog G4, hash inequality A0-vs-A2. Auditor independently replicated 40/40
> with the same grain (2026-11-30).
>
> Probable script cause: grain mismatch — train-record rows matched against
> eval-record rows (naive seed-grain probe gives 9 vs 2 rows, 20/20 mismatch,
> same shape as the JSON block). Classification: analysis error compounded by
> indexing error (RESULTS_INDEX + README repeat the closeout claim while citing
> the contradictory JSON block). NOT a provenance problem: weights, configs,
> hashes, and all 40 eval rows are consistent. Trust order: filed ledgers >
> closeout prose > analysis-JSON block. No recompute needed.

## B2 (proposed RESULTS_INDEX patch — line 143 U65–U69 row; quote, do not apply yet)

Current row (doc-only, now stale):

`| U65–U69 program preregs (doc-only, battery-closed) | 5 preregs STANDS v1.0 ... Compute UNLICENSED: gated on U64-PROCEED (unmet); U66 doubly gated on U65-READY | ... | — (no drivers, no compute) | CONFIRMED (as reviewed design) |`

Replace with two rows (exact text to paste on order):

`| U69-STORE v1.2-arch EXECUTED + U64h-F1 EXECUTED (countersigned runs) | U69 v1.2-arch: INCONCLUSIVE (max arm two <0.45 on 20/20; twos 0.155-0.34; STORE-WORKS two 8/20 + transfer 7/20 vs 15/20 both; routed>=dense+0.03; controls meanGateRoute 0.38, overlapRoute 0.7433; PIN/RULE-ID 20/20; ROUTING-DEAD not reached, floor blocks) / F1-FOUND discovery-only (c05 minS/k1/collapse 19/20 FA 2.85 dir true; c26 marginN/k2/elev 18/20 FA 1.2 dir true; firewall holds — c21/c16/c33/c37/c39 correctly rejected; no validity verdict) | U69: driver + wave0 + 40 trains + 40 evals + 40 transfers + verdict d-newai-self-u69-verdict.json + closeout self-u69-store-closeout.md + prereg v1.2 / F1: driver + wave0 + 800 ledgers + verdict d-newai-self-u64h-f1-verdict.json + closeout self-u64h-f1-closeout.md | respective drivers (frozen between W0 and W1) | CONFIRMED (executed; discovery-only for F1; architectural-tier only for U69) |`

`| U65/U66/U67/U68 preregs (doc-only, battery-closed) | 4 preregs STANDS v1.0 (battery IMPLEMENTABLE; all D rounds vacuous, zero adoptions). Compute UNLICENSED: gated on U64-PROCEED (unmet); U66 doubly gated on U65-READY; U69b/F1-Q3/F2/F3 each need own prereg+battery+countersign | self-u65-detector-prereg.md, self-u66-consumers-prereg.md, self-u67-sticky-prereg.md, self-u68-thermostat-prereg.md + battery fresh-eyes-self-u64-u69-10x-results.md | — (no drivers, no compute) | CONFIRMED (as reviewed design) |`

## B3 (proposed RESULTS_INDEX F16 row patch — do not apply yet)

Retain the 40/40 claim. In the F16 row artifact list, replace the bare
`f16-analysis.json` citation with `f16-analysis-correction.md (supersedes
f16-analysis.json:17-20 analysis-block artifact)`, and append to the finding
cell: `(analysis-block artifact, see correction)`. Ground-truth precedence
(closeouts + ledgers win over record/index) bounds damage until applied, but
the row is a live trap for index-first readers until then.
