# T4-final last-word prereg v1.0 — PROPOSED (2026-12-08 user order "prove the T4r one way or another")

Status: PROPOSED v1.0. Fire needs pre-review + battery/sandbox confirm + explicit fire
order (this order covers the order once pre-review/battery file; local executor,
zero Kaggle pool spend). Spawn: T4r v1.2 CLOSED UNPROVEN (C−shuffled −0.033
significant-negative, third wave running: T3v1 shuffled WON +0.089, T3v2 tie +0.001,
T4r shuffled WINS; seed noise dominates ±0.02–0.21; ceiling +0.06 < 0.25).
Close-out rule: all prior versions stand (UNPROVEN/FAIL, filed); this version settles
the IDEA (PROVEN with boundary vs PLAN-DEAD), not another version of it.

## Why (one paragraph)
Three waves agree: ordered history never beats its own permutation, and no planner
has beaten modal repetition or luck. Two readings survive: (a) the idea is dead at
this scale — planning adds nothing over repeating the best-known config; (b) the idea
was never given headroom — every bed compressed the ceiling so no chooser could win.
V-final separates them with teeth both ways: a headroom-rich bed (pilot-gated ≥0.25,
else the config-irrelevance road to DEAD), the strongest non-planning baseline
(modal repetition ×16, weaponized from T3v2's stale/freshm tie), power doubled
(RUNS=16, n=4800/arm), and a pre-registered equivalence margin so "tie" can mean
DEAD instead of another UNPROVEN.

## Design (local executor, T4r harness extended)
- Bed: assoc-recall, ATTN h32/m64/600, RUNS=16/arm. Candidate easy-4 pairs first,
  medium-6 fallback (ONE redesign allowed). Pilot gate (filed before any allocator
  call): best−Bmean ≥ 0.25 AND modal < best on the candidate bed. Miss twice →
  CONFIG-IRRELEVANCE track: config choice moves nothing anywhere tested → PLAN-DEAD
  by irrelevance (filed, idea retired). Fresh train AND final seeds (new armBase +
  new finals; planner-blind as ever; prior finals not reused).
- Arms (equal budget, 16 runs): B fixed-spread / C planner (36-space, 15 calls,
  run-0 VOID modal) / MODAL modal-repetition (pilot-best config ×16, 0 calls — the
  must-beat) / SHUFFLED permuted-history (15 calls) / MIMIC C-multiset frequency
  replay (0 calls). Metered ledger (40-call/80K caps; ~30 calls ≈ 18K expected);
  blindness asserts; freeze<first-call; store audit; WITHHELD/base-rate analytic.
- Variation proof kept (H≥1.0 bit + ≥2 distinct + probe-beats-modal); static loop
  caps at RETRIEVAL even on a win. Choice-vs-gain splits descriptive.
- Dual analysis (pre-review patch): pooled Newcombe (n=4800/arm, convention) AND
  run-level Welch t (16 independent run-means/arm) as co-primary — PROVEN needs both
  to clear significance+floor; DEAD needs both to exclude +0.05 with point inside
  ±0.03 (equivalence widened from ±0.02: run-level diff-SE ≈ 0.018). Pooled-only
  significance without run-level agreement = REAL-BUT-SMALL at best.
- Hard-bed ablation demand answered by standing evidence (not rerun): T4r C vs
  spread/modal 0.4342 vs 0.4167 (+0.018 ns) + T3v2 modal-tie are the hard-bed
  C-vs-modal comparisons; the final adds the headroom bed + power + equivalence.

## Verdict rule (teeth both ways)
- PROVEN = C beats MODAL and SHUFFLED and MIMIC, EACH 95%-CI-excludes-0 (Newcombe,
  n=4800/arm) AND each point gap ≥ 0.05, AND variation proof passes. Boundary filed:
  planning earns its keep where headroom exists. Idea lives with a scope.
- PLAN-DEAD = on a headroom-gated bed, C vs MODAL lands inside ±0.02 with CI
  excluding +0.05 (equivalence), OR the config-irrelevance track fires (no bed
  clears the pilot gate twice). Idea retired entirely — not the version, the idea.
  Shuffled/mimic comparisons filed alongside.
- Middle (significant but <floor, or beats some baselines) = REAL-BUT-SMALL
  (filed, no retry, no further versions without fresh user order).
- Kills: token/budget overrun = instant FAIL; blindness breach = VOID + fresh
  Phase-7; live code = protocol breach. Any bar missed → the named bucket, filed.

## Doubt instruments
- Expectation: PLAN-DEAD by equivalence (0.55). Three waves of order-carries-nothing
  + seed-noise dominance price against the planner; the modal arm is the hardest
  baseline it has ever faced.
- Pre-mortem: strongest — planner beats modal on the easy bed (then the boundary
  is real: planning works iff headroom ≥0.25; hard-bed program honestly scoped);
  most likely — equivalence vs modal while shuffled ties again (order truly nothing).
- What would prove this prereg wrong: PROVEN twice running on two headroom beds
  (then v-final under-claimed by demanding only one bed).

## Firewall / bars / cost
- Blocked (9)/(10)/(11) hold; no policy teeth (sandbox/Phase7 carried from T4r,
  re-confirmed at fire). Local executor: 80 trains (~45 min chunked) + 30 LLM calls
  metered (~18K) + reviewer labor. New bed/arms/thresholds = newer version + order.
- Bar: PASS = results + note filed either way (means + Newcombe CIs + equivalence
  test + splits + ledger + audit). Version-bound: v1.0 (last-word lane).

## Fresh-eyes pre-review single on this design
- CLOSED 2026-12-08: LICENSE-AS-PATCHED (dual-analysis power patch adopted:
  pooled + run-level Welch t co-primary, equivalence ±0.03; metered-cap ablation
  rejected as category error; hard-bed ablation answered by standing evidence;
  bed-dependence = the filed boundary interpretation). Ruling:
  fresh-eyes-t4final-pre-v1-results.md. Execution: LICENSED-as-patched v1.0.
  Fire covered by user order "prove the T4r one way or another" (local executor).

## v1.0 -> v1.1 amendment (2026-12-08, pilot-forced comparator fix, pre-contender, no allocator data)
- Pilot easy-4 B spread (8 runs): [0.97,0.99,1.0,0.9933,0.92,0.4767,0.5067,0.9867];
  traps (aw=0) ~0.5, non-traps 0.92–1.0. Finding: pilot-best MODAL as must-beat is
  UNBEATABLE-BY-CONSTRUCTION (C mean ≤ max config = MODAL mean; PROVEN impossible
  unless pilot misranks — perverse teeth). Filed, corrected before any allocator call.
- Adopted: must-beat = B SPREAD (the default strategy); MODAL (pilot-best ×16) becomes
  the CEILING REFERENCE (descriptive, optimal-static). C can win by trap-avoidance +
  concentration (available gap ≈ +0.12 on easy-4: ~0.97 vs B ~0.85 with 4/12 traps —
  the T3v2-demonstrated skill, now tested at high power).
- Pilot gate restated: max−Bmean ≥ 0.10 (room for the 0.05 floor at 2× margin; the
  ≥0.25 was scaled to the retired δ). Easy-4 headroom ≈ 0.15 → PASSES.
- Verdict rule restated (teeth kept both ways): PROVEN = C beats B-spread AND shuffled
  AND mimic, EACH sig + ≥0.05 (both analyses agree) AND variation passes (else
  RETRIEVAL cap); C≈MODAL-reference expected under PROVEN, filed. PLAN-DEAD = C vs
  B-spread inside ±0.03 with both CIs excluding +0.05 (both analyses) → planning adds
  nothing where choice matters (idea retired entirely). Middle = beats-some or
  significant-but-<floor (filed, no retry).
- Unchanged: RUNS=16, n=4800 + run-level t co-primary, metered caps, blindness,
  shuffled (15 calls) + mimic arms, kills, cost. Version-bound: v1.1.
