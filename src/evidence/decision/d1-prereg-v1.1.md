# D1 prereg v1.1 (staff-audit adoptions: numeric go/no-go + S-NOISE arm + LOG firewall — design otherwise unchanged from v1.0) — read-only decision kernel (first decision-from-memory experiment)

License: user order "resume authorizing everything" 2026-12-04, executing the handoff recommendation (maieutics_monty_decision_memory_alien_spaces_handoff_2026-12-04.md §3): "a read-only decision kernel, with Monty's memory frozen and versioned, plus a simple information-gain policy and external baselines." Any deviation = new version + new order. LOG-ONLY by construction — a kernel in which a proposed action executes FAILs its own firewall. No authority granted to anything.

## Scope
Tiny synthetic non-biological environment (new, not Monty dots): hidden state ∈ {H0..H3}, observations with cost, one-shot + two-step episodes. Tests decision mechanics, not biology. Monty memory enters only as a frozen versioned blob (W12 v4 C-scale graph, read-only) plus its evidence margins; the controller may not write it.

## Conditions (policy FIXED across all six — isolates memory's contribution)
1. NONE: controller sees current observation only (baseline).
2. CUR: + frozen current-memory representation + evidence.
3. REF: + refined-memory representation (W12 fine-grid filing).
4. RAND: + random matched memory (same capacity, shuffled — tests relevance vs complexity).
5. ORACLE: + true hidden state (upper bound).
6. S-NOISE: + structurally matched random graph (same node/edge counts as REF, topology + features randomized under frozen seed — controls capacity/topology vs content; adopted from alt-review).
Candidate actions: ACT / OBSERVE / PROBE / WAIT / REVISE / STORE-propose (logged, never committed) / ABSTAIN. Action value = task_utility + epistemic_value − action_cost − risk_penalty − irreversibility_penalty, all terms logged separately, never collapsed to one score.

## Frozen metrics (all descriptive; go/no-go evaluated, not claimed)
Task utility/reward; wrong-action rate; regret vs ORACLE; abstention + request-for-information rate; familiar/shifted/novel splits; MEMORY-HARM count (cases NONE gets right but a memory arm gets wrong); cost + latency; provenance (memory IDs + evidence cited per decision).

## Go/no-go (handoff §3.5, numeric thresholds PRE-FIXED here 2026-12-04 — math-review adoption; post-hoc tuning = license violation)
(a) CUR/REF utility strictly greater than NONE pooled held-out; (b) MEMORY-HARM = 0 on familiar held-out; (c) novel ABSTAIN ≥ 1 trial (uncertainty used at least once); (d) ORACLE strictly top (sanity: task solvable). All four pre-fixed; failing any = NO-GO. Bounded-action authority needs ALL four + a new order; learning-regulation needs the handoff's second gate list + a new order.
~~Superseded v1.0 wording (struck 2026-12-04, math-review kill): "benefit not explained by budget; harm below agreed threshold (filed at verdict time, not tuned); uncertainty useful; cites evidence; replication" — post-hoc threshold filing is tuning; the (a)–(d) numerics above replace it.~~

## Verdict rule
D1 PASS = six arms complete on frozen seeds + full metrics + harm table filed + go/no-go evaluated. STORE-propose must emit LOG events only — in-kernel boolean gate asserts zero WRITE calls to the memory blob (impl-review adoption). Any executed action, any memory write, any objective rewrite = firewall breach, run VOID. Cost: local or Kaggle CPU (small); per-submit order still required before firing.
