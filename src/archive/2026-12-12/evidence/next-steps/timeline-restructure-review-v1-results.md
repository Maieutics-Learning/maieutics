# Timeline restructure review v1 — 3x fresh-eyes + 2x gemini (2026-12-12)

Premise artifact: `src/TIMELINE.md` v1.0 DRAFT (6 eras, anchors, registry) + ordering question.
Round output: patch list (applied → TIMELINE v1.1), not a mood. This battery licenses nothing.

## Raw replies (verbatim)

### FE1 stale-hunter
1. **Masquerading:** `gameplan v23` is listed as CURRENT LAW in the Registry, but the Timeline E1 explicitly states it is FROZEN (11-10->11-17). In a 683-file repo, a frozen v23 from November cannot govern December current-state without explicit carry-over; it is effectively superseded by the "Dec-4 full-run descriptive" and "Dec-5 blocked list."
2. **Incorrectly Superseded:** `src/CURRENT_TASK.md` is marked SUPERSEDED. If the system is "self-directed" (Anchor 1), the current task file is a load-bearing state-tracker. Marking it superseded while "Monty 5 items" remain OPEN is a logical contradiction.
3. **Missing Load-Bearing Doc:** The "blocked list 8/9/10/11" (E2) is critical for preventing regression, yet only `blocked-list` (singular/generic) appears in the Registry. The specific constraints of the Dec-5 block are not explicitly anchored as current law.

### FE2 ordering-logic
1. **Dependency Validation**: The prerequisite chain is logically sound. A "nursery" (teaching loop) requires an objective function and state-retention to iterate; without memory (state) and decision-making (policy), a loop is just random noise. It cannot self-boot.
2. **Input Impact**: "The entire internet" as input breaks the order. Uncurated data introduces catastrophic noise and adversarial gradients. Without a pre-existing decision-making filter (curation), the nursery will optimize for noise, leading to divergence.
3. **Verdict**: Order is valid but fragile. Memory → Decision → Nursery.
4. **Killer Experiment**: Zero-shot policy distillation from a frozen, random-weight memory bank into a nursery loop. If the loop converges to a non-random policy without an active decider, the dependency is fake. Cost: <$10 in compute.

### FE3 consistency-audit
1. **Contradiction (a):** E4 labeled "ALL CLOSED" but E5 "DECISION OWED" and E6 "CURRENT END" maintain active dependencies (Monty, sensor-path, ladder). "ALL CLOSED" is a false assertion.
2. **Dependency Conflict (b):** E4 claims "ALL CLOSED" while E5/E6 list open tasks (Monty, P3 hold, ladder fail).
3. **Status Conflict (c):** E4 lists T3 FAIL and T4 middle, yet claims "ALL CLOSED". If T4 is "middle", it is not closed.
4. **Supersede Paradox:** E3 doctrine superseded 12-12, but E3 occurred 12-06. Superseding a past era's doctrine in a future era (E6) is standard, but labeling E3 "MIXED" while the supersede date is 12-12 creates a logic gap for the 12-07 to 12-11 window.
5. **Unsupported (d):** "ghost diagnosed" (E4) and "Monty 5 items" (OPEN) lack referential data or versioning.

### GE1 reorg plan
### 1. FAITHFUL SUMMARY
*   Introduces a `TIMELINE.md` "spine" to categorize files into dated eras (E0–E6).
*   Establishes a status registry to explicitly mark files as CURRENT LAW, CLOSED, or SUPERSEDED.
*   Re-sequences program execution order based on prerequisites (Memory → Decision → Nursery).
*   Avoids physical file moves to prevent breaking existing pointers.
### 2. HARDEST HOLE
The plan relies on manual metadata management (`TIMELINE.md`) to solve a systemic documentation rot problem; without automated enforcement or a CI check to ensure the registry matches actual file usage, the "spine" will become as outdated as the docs it tries to categorize.
### 3. BORROW VS REJECT
**Borrow:** The status registry (CURRENT LAW vs. SUPERSEDED) to prune cognitive load.
**Reject:** Program re-sequencing via a doc-change; execution order should be in code, not a reorganization plan.
### 4. VERDICT
ADOPT-WITH-PATCHES — categorization solves the "old-docs" crisis, but requires a programmatic way to link statuses to the filesystem.

### GE2 scope + input decisions
### 1. FAITHFUL SUMMARY
* **Decision A (Scope):** Deliver a full self-directed system, not just the "nursery" scaffolding. *Rationale:* Prevents scope drift toward partial milestones and missing prerequisites.
* **Decision B (Input):** Use the open internet over curated data. *Rationale:* Curated sets smuggle human bias; autonomous selection is a core requirement.
### 2. HARDEST HOLE
The system cannot autonomously select from the open world if it cannot pass its own sensors (9/10 blocked), creating a deadlock where the "load-bearing capability" is required but functionally absent.
### 3. BORROW VS REJECT
**Borrow:** The uncompromising scope of Decision A. **Reject:** Decision B's immediate application until the decider sensor failure is resolved.
### 4. VERDICT
ADOPT-WITH-PATCHES — scope correct, but input strategy is a death trap without a functioning decider.

## Adjudication (owner of verdicts: agent session 2026-12-12)

- FE1-1 REJECT (reviewer error): FROZEN = countersigned standing law, not stale; Dec-4/Dec-5 ran UNDER v23. Adopted the clarification sentence into TIMELINE instead.
- FE1-2 REJECT (reviewer error): confused `src/CURRENT_TASK.md` (RETIRED 2026-11-16, says so on its own line 1) with `scratch/CURRENT_TASK.md` (live record). Timeline already distinguishes; no change.
- FE1-3 REJECT (excerpt artifact): full registry names (8)/(9)/(10)/(11) explicitly. No change.
- FE2 order VALIDATED (dependency real). Internet-fragility ADOPTED → terminal-regime patch (internet = gated transfer test, seeded bootstrap = scaffolding). Killer experiment ADOPTED as PROPOSED design input (needs mini-prereg, zero authority).
- FE3-1/2/3 ADOPTED → E4 relabeled "ERA VERDICTS ALL CLOSED (era-closed ≠ program-closed)"; MIDDLE noted terminal. FE3-4 ADOPTED → doctrine window 12-06→12-12 stated. FE3-5 ADOPTED → artifact pointers added.
- GE1 ADOPT-WITH-PATCHES → hygiene rule adopted (same-session status updates + census re-run procedure + enforcement in fire-request checklists). "Order in code" PARTIAL: order is scheduling law and lives in queue docs; enforcement already lives in battery/fire gates.
- GE2 ADOPT-WITH-PATCHES → deadlock resolved by the same terminal-regime patch (Decision B stands as destination regime, not day-one regime).

## Patches applied (→ TIMELINE v1.1)
v1.1 header; FROZEN-means-law note; terminal-regime internet patch; killer experiment; E3 window; E4 relabel + MIDDLE-terminal + diagnosis pointer; Monty pointer; memory-review pointers; hygiene section. Banners: `src/README.md` v5 section + `src/meta/root-README.md` marked SUPERSEDED (record kept).
