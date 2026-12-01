# F16 A0/F14 replication — correction memo (append-only, 2026-11-30)

Supersedes the replication block at `src/evidence/u70/f16-analysis.json:17-20`:
`"replicationA0vsF14": { "compared": 20, "mismatches": 20 }`.

Ledger-level comparison from filed artifacts is 40/40 EXACT, 0 mismatches on the
semantically correct grain: F16-A0 clean rows (`d-u70-neural-f16-wave1-A0.json`,
180 rows: 9 TRAIN-record rows/seed + 8 flattened EVAL rows/seed keyed by evalKind
train-clean/train-true/held-clean/held-true/unfam x2/zzero/hcut) vs F14 eval rows
(`d-u70-neural-f14-wave1.json`, 40 rows: 2 eval records/seed, train + heldout,
nested `evals` label). Method: match seed s train-clean vs s train and
held-clean vs s heldout on every shared numeric field (probeAcc, gap, ctxAcc,
ECE/MCE, bins, traces, delays, accuracies); skip hash/ms/spec/version/arm/meanEnt;
compare JSON-serialized values. Corroborating gates: A0 spec == F14 (T10a-f),
initLog G4, hash inequality A0-vs-A2. Auditor independently replicated 40/40
with the same grain (2026-11-30).

Probable script cause: grain mismatch — train-record rows matched against
eval-record rows (naive seed-grain probe gives 9 vs 2 rows, 20/20 mismatch,
same shape as the JSON block). Classification: analysis error compounded by
indexing error (RESULTS_INDEX + README repeat the closeout claim while citing
the contradictory JSON block). NOT a provenance problem: weights, configs,
hashes, and all 40 eval rows are consistent. Trust order: filed ledgers >
closeout prose > analysis-JSON block. No recompute needed.
