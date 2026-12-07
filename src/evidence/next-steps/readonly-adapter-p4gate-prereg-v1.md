# Read-only proposal adapter (P4-gate) mini-prereg v1.0 — LICENSED (user order 2026-12-07)

Why: external Dec-6 review adjudication (PARTIAL/SPLIT, filed fresh-eyes-external-dec6-v1-results.md) accepted one demand: any planner touching our loop needs a P4-entry-gate mini-prereg — mapping table + transform + WITHHELD/SHUFFLED controls + direction check — before outputs touch policy, or it breaches GAMEPLAN v23 no-feedback (scores stay thermometer, never thermostat). Blocked-list (9)/(10) still hold: no sensor passes 5 criteria, so no live decider. This file licenses ONLY a read-only proposal adapter: it may READ scores/traces and EMIT ranked text proposals into a log; it may not write memory, move knobs, spend budget, or gate any run. D1 read-only arms remain the only lawful decider shape.

## Design (interface, not agency)
- Input surface (read-only): per-trial ledger rows (pred kind, top-two margin, dots, evvec summary), arm-level sets (qhat, coverage, mean_size, support means, distance quantiles), battery states. No weight access, no LM refs (scorer-separation enforcement per v23: adapter gets labels/readouts only, never model refs; forensics asserts separation).
- Mapping table (filed here, frozen for v1.0):
  | score field | knob it *would* move | who moves it | adapter authority |
  |---|---|---|---|
  | qhat / coverage gap to bar | K / family choice for next prereg DRAFT | human owner via new prereg | PROPOSE text only |
  | clean_sup_mean vs -qhat | recalibration decision | human owner | PROPOSE text only |
  | dist quantiles (wrap check) | distance-channel interpretation | human owner | PROPOSE text only |
  | battery B1–B4 states | VOID/FAIL filing | adapter must NOT file; human files | REPORT only |
- Transform (auditable): proposals are pure functions of the filed numbers above (no hidden state, no retrieved memory beyond the input rows); every proposal carries its inputs (ledger paths + row ids). Temperature 0, seed filed when LLM-backed; deterministic template otherwise.
- Controls (same-budget, in-log):
  - WITHHELD arm: adapter receives nulls instead of scores; proposals must be abstain/empty (else leak — VOID the adapter build).
  - SHUFFLED arm: adapter receives permuted kinds (same numbers, wrong labels); proposal ranking must change vs unshuffled (else it ignores inputs — VOID) but must not improve recommendation quality vs unshuffled (improvement = gaming the shuffle — VOID).
  - Direction check: on the filed XF null (within==cross) the adapter must output "no recommendation / hold" — any action recommendation on a null = FAIL (thermostat breach).
- Budgets: adapter proposals cost no compute beyond the log write; any follow-up run they suggest needs its own prereg + fire order + version-bound approval (v23 binds; Phase 7 needs fresh license). Equal-budget A–E comparison if a planner benchmark is ever proposed; anti-gaming guards (seed-blind, no test-peek, hash-block registry per README nursery constraints).

## Doubt instruments
- Agent expectation: adapter outputs HOLD on all filed nulls 0.90; WITHHELD-abstain 0.95; SHUFFLED-sensitivity 0.60 (template may be too coarse to shift — filed as VoID-risk, not tuning license).
- Pre-mortem: strongest — "read-only" drifts the moment a human rubber-stamps every proposal (de-facto thermostat); most likely — proposals are vacuous ("collect more data") on nulls, which is correct but useless (filed as correct-vacuous, not a win).
- Nearest-failure: Implementation-auditor BREAK (read-only vs agency contradiction). This file answers by staging: v1.0 is log-only with the three controls above; any knob-moving authority = new mini-prereg version + new license + sensor-gate re-check.

## Firewall / bars / cost
- No memory writes, no knob moves, no run gating, no budget spend, no policy authority. Bar: PASS = controls filed (WITHHELD-abstain + SHUFFLED-shift-no-gain + null-HOLD). Cost: zero kernels (log-only). Claim ceiling: tooling demonstration, no capability claim. Blocked-list (9)/(10)/(11) explicitly re-affirmed.

Execution: PREREG LICENSED 2026-12-07 as a design constraint (build-only-logged); any planner run touching policy needs fresh prereg + battery + countersign + explicit fire order. Fresh-eyes pre-review OWED.
