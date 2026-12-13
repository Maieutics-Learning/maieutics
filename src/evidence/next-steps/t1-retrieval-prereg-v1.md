# T1 memory-retrieval mini-prereg v1.1 — LICENSED (user order 2026-12-08 "Licensing arc 1"; v1.0 + pre-review P1–P2)

Why (one paragraph): wave-3 files retrieval ON/OFF as the cheapest test of the whole
ecosystem (T1 fail stops T2–T4 spend). External shape: SageAgent memory_module.md
(task/online/long memory, save/retrieve SEPARATE flags, read-only eval mode,
strategy-vs-procedure split, "no benefit first run", silent-skip on no-embedding —
repo NOASSERTION, read-only, zero code). Our T1 tests ONLY the read-only half, keyword
index first (no embeddings, no LLM, no new deps): does a store built from PRIOR filed
runs improve proposal selection on REPEATED tasks at equal budget? Local-only v1.0:
zero Kaggle spend (pool reserved for relational/T3/T4 on their own fire orders).

## Design (local, deterministic, seeded)
- Store (from FILED runs only, paths pinned): xf-v11-results.json (114489B),
  ct-v11-results.json (105952B), sc-v12-results.json (110406B) + e3-v12 / ks-v12 /
  fp results + notes as tagged. Record = {source-run, family/kind tags
  (ramp/sine/chess/wiki/clean/E5-48/XF-72), metric (coverage/qhat/support/distance),
  baseline (random 1/12, shuffled), scope (exam set), failure-mode (null-vacuous/thin/
  flat/dead per notes), confidence (n + CI width)} — prose summaries FORBIDDEN as
  retrieval keys. Index = keyword overlap over tags ONLY; tie-break by seeded RNG
  (seed filed). Auto-writeback OFF (human files store updates, if any).
- Repeated-task queries: E5-48 exam ids + XF family tags (rampTeach12 es2000 /
  sineTeach12 es2100 / E5-48 / rampTest12 es2020 / sineTest12 es2120) — same ids recur
  across filed runs, so the store holds prior rows for the same keywords. Query =
  (family tag + failure slice from the CURRENT run's ledger row); no current-run
  outcome enters the query.
- Retrieval → proposal: top-k store rows by keyword overlap → FIXED proposal templates
  keyed on retrieved rows (re-teach failed pseudo-class band / switch family / hold).
  Temperature N/A (no LLM); every proposal carries its inputs (store paths + row ids).
- Arms (equal budget = same proposal slots, same held-out judging spend):
  A no-memory (fixed schedule, store invisible), B fixed-schedule + logs (logs visible,
  no retrieval call), C retrieval-ON (query → top-k → template proposal).
- Judging (leave-one-run-out over filed runs): store from N−1 filed runs, predict the
  held-out run (best arm / failure slice / hold-vs-act). Trial = one held-out run.
  Metric = selection quality: did the arm pick the held-out winner (or correctly hold
  on nulls)? Report C−B and C−A differences with Fisher exact + 95% Newcombe CI.
- Controls (in-analysis, same code path): WITHHELD (store hidden → must abstain/default;
  else leak — VOID), SHUFFLED (tags permuted, same numbers → ranking must shift, selection
  must NOT improve; improvement = gaming — VOID), stale (oldest-run store must not beat
  fresh-store; beats = recency confound — FILE), null-task (query tags with zero store
  overlap → must HOLD; any action = FAIL).
- Verdict rule: RETRIEVAL-SIGNAL = C > B by margin with 95% CI lower ≥ δ/2 (half-bar
  δ=0.25 for a first local signal; full δ=0.25 required for CONFIRM) AND C > A AND
  WITHHELD-abstain + SHUFFLED-shift-no-gain + null-HOLD all hold. Null-hypothesis
  ladder (fresh-eyes pre-review P1 — no post-hoc bar moves): controls-fail (WITHHELD
  acts / SHUFFLED gains / null acts) = VOID (analysis bug, not a memory verdict);
  controls-hold + CI includes 0 OR CI lower < δ/2 = SIGNAL-ABSENT (filed with equal
  prominence); controls-hold + CI lower ≥ δ/2 = SIGNAL (pilot); controls-hold + CI
  lower ≥ δ twice running (pilot + confirmation) = CONFIRM. Else = INCONCLUSIVE
  (never upgraded). Leakage audit (pre-review P2): query tags (family tag + failure
  slice from the CURRENT run ledger) vs outcome labels (held-out run winner arm) filed
  side-by-side in the note; any shared label beyond the family tag itself = TAUTOLOGY
  flag → that trial re-scored under the cross-family arm only. Cross-family arm Cxf
  (secondary, same budget): retrieval restricted to different-family / same-failure-mode
  rows (generalization test); same-family C tests repeated-task memory (the licensed
  claim), Cxf tests transfer — report both, never average. Else SIGNAL-ABSENT
  (equal prominence). Thin-n flagged: filed runs ≈ 6–8 trials — PILOT ONLY; confirmation
  = fresh runs + frozen protocol (never counted from this pilot).
- Kills (any one files VOID/FAIL, stops T2–T4 spend): ON≈OFF twice (decoration);
  SHUFFLED-gain (leak); first-run/zero-history query tested as anything but VOID
  (cold-start misuse); silent-skip equivalent (disabled-module arm vanishing instead of
  reading as control).

## Doubt instruments
- Agent expectation (numeric): SIGNAL-ABSENT 0.70 — base rate null everywhere
  (E3/KS/SC/XF/A4–A6); keyword overlap on byte-trace family tags is a thin signal;
  leave-one-run-out n≈6–8 is underpowered by construction (pilot). Track: 6/6 null
  predictions right to date across waves.
- Pre-mortem: strongest — store tags (family names) LEAK the answer (predicting
  held-out winner from its own family label = tautology, not memory); most likely —
  C≈B≈A within CI (thin-n, all arms near chance on null-vacuous base). Nearest-failure:
  XF within==cross (coverage = test property, 62/64) — this design differs by judging
  SELECTION (which arm/failure, not coverage level) with SHUFFLED + zero-history arms.
- What would prove this prereg wrong: C-beats-B at FULL δ twice running (pilot +
  confirmation) with SHUFFLED-clean + stale-filed.

## Firewall / bars / cost
- No ctor/seed/pipeline/data changes (reads filed JSONs only); no decider/sensor/policy
  changes; no memory writes (store is a built artifact, human-filed); no pool spend.
  Bar: PASS = results + note filed either way (SIGNAL or SIGNAL-ABSENT). Cost: local
  execute_js only. Claim ceiling: tooling/selection pilot, no learner claim.
  Blocked (9)/(10)/(11) untouched. Version-bound: binds v1.0 + pinned JSONs; new
  families/runs/code = new version + new order.

Execution: PREREG LICENSED 2026-12-08 (local analysis ONLY — no kernel, no pool spend).
RUN of the analysis needs NO separate fire order (zero-spend local); post-review single +
countersign owed at close. Any Kaggle T1-K variant = new version + fresh order.
Fresh-eyes pre-review OWED (filed with license; single run this wave).
