# D1 prereg v1.0 — read-only decision kernel (first decision-from-memory experiment)

License: user order "resume authorizing everything" 2026-12-04, executing the handoff recommendation (maieutics_monty_decision_memory_alien_spaces_handoff_2026-12-04.md §3): "a read-only decision kernel, with Monty's memory frozen and versioned, plus a simple information-gain policy and external baselines." Any deviation = new version + new order. LOG-ONLY by construction — a kernel in which a proposed action executes FAILs its own firewall. No authority granted to anything.

## Scope
Tiny synthetic non-biological environment (new, not Monty dots): hidden state ∈ {H0..H3}, observations with cost, one-shot + two-step episodes. Tests decision mechanics, not biology. Monty memory enters only as a frozen versioned blob (W12 v4 C-scale graph, read-only) plus its evidence margins; the controller may not write it.

## Conditions (policy FIXED across all five — isolates memory's contribution)
1. NONE: controller sees current observation only (baseline).
2. CUR: + frozen current-memory representation + evidence.
3. REF: + refined-memory representation (W12 fine-grid filing).
4. RAND: + random matched memory (same capacity, shuffled — tests relevance vs complexity).
5. ORACLE: + true hidden state (upper bound).
Candidate actions: ACT / OBSERVE / PROBE / WAIT / REVISE / STORE-propose (logged, never committed) / ABSTAIN. Action value = task_utility + epistemic_value − action_cost − risk_penalty − irreversibility_penalty, all terms logged separately, never collapsed to one score.

## Frozen metrics (all descriptive; go/no-go evaluated, not claimed)
Task utility/reward; wrong-action rate; regret vs ORACLE; abstention + request-for-information rate; familiar/shifted/novel splits; MEMORY-HARM count (cases NONE gets right but a memory arm gets wrong); cost + latency; provenance (memory IDs + evidence cited per decision).

## Go/no-go (handoff §3.5, evaluated post-run — granting nothing by itself)
Memory beats NONE on the preregistered primary (utility) across held-out cases; benefit not explained by budget; harm below agreed threshold (filed at verdict time, not tuned); uncertainty useful on novel cases; every decision cites its evidence; replication across seeds + one environment variant. Bounded-action authority needs ALL six + a new order; learning-regulation needs the handoff's second gate list + a new order.

## Verdict rule
D1 PASS = five arms complete on frozen seeds + full metrics + harm table filed + go/no-go evaluated. Any executed action, any memory write, any objective rewrite = firewall breach, run VOID. Cost: local or Kaggle CPU (small); per-submit order still required before firing.
