# U71-VH prereg PROPOSAL v1.0 (NOT licensed — needs battery + re-close + fresh countersign)

Track: F10 vote on held-out (+ unfamiliar descriptive). Base: filed F10 members
(bases 90000/94000/98000, F5-lineage) + filed vote ledger. Zero retrains.

## Diagnosis
F10's rescue (vote 0.8832/20-20, 8/8 graves un-graved) is proven only on
training-distribution seeds. The vote's whole mechanism — cancelling
uncorrelated member errors — assumes members stay better-than-chance and
diverse off-distribution. On held-out, single models lose ~0.096 probe and the
gap collapses; if all three members fail the same way off-seed, the vote blesses
the shared blindness 3–0 with no warning light (disagreement already proven not
to flag graves). Unknown: rescue or mirage.

## Change (eval-only, each gated)
- **R0 replication gate (HALT):** re-eval 3 members on 20 train seeds; require
  bit-identity vs filed F10 ledger (0 mismatches) + config/weight hashes match.
  Fail = HALT (weights or harness drifted; nothing further interpretable).
- **H1 held vote (20 seeds s+20, F13-exact path):** 60 member evals + 20 vote
  evals. Locked verdicts on the vote, frozen bars verbatim: VOTE-GENERALIZES
  (probe>=0.70 + gap>=0.05 + ctx>=0.85, all three) else VOTE-DEGRADES.
  Member-held numbers filed descriptively (rescue-shape on held graves: which of
  the 8 train-graves stay un-graved off-seed, named seeds).
- **H2 unfamiliar descriptive:** vote + members on unfamiliar-dwell splits
  (reuse FULL v1.1 oracle, no recompute). No verdicts, no bars; one plotted
  dissociation (vote vs graph-stub 0.6755 vs GRU, all descriptive).
- **Unit tests T16 (NEW, per-phase HALT):** T16a vote-identity (vote recompute
  from member outputs matches filed vote exactly on train); T16b seed-disjointness
  (held set == s+20, grep-proof, no overlap with member training pools);
  T16c no-retrain proof (training entry points unreachable in eval driver —
  grep for train-call absence); T16d valid-cal on held (F12-verbatim ECE/MCE +
  calTrace). Fail = HALT.

## Design (80 + unfamiliar evals, 0 retrains)
Single eval driver, F13-exact held path, U71 freeze bars verbatim, valid ECE
from F12. Quota: ~80 train-replication + 80 held + unfamiliar rows, all
read-only. Firewall: absolute bars only; train-vs-held and vote-vs-member
deltas descriptive with CIs; F10 train verdict immutable.

## Outcomes (FIREWALL)
- VOTE-GENERALIZES or VOTE-DEGRADES (held, locked). H2 shapes descriptive.
- License chain: GENERALIZES licenses distillation-interest (track 3 input);
  DEGRADES constrains it (distill-on-what?). Neither moves F10/B-COMB/FULL/KAG.
- KAG numbers never enter; unfamiliar oracle reused read-only.

## Provenance
New files: VH driver-eval diff + gates + ledger + analysis + closeout under
`src/evidence/u71/`. No training-code edits. Nothing else.

Next (nothing licensed): VH battery → countersign (covers 0-retrain eval wave
only) → execute → closeout → feeds PORT/DISTILL scoping. NO compute until
countersign.
