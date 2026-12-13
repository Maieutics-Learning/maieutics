# The Machine — from-scratch synthesis from all parts on hand (v1 PROPOSED, 2026-12-13)

Owner order: ignore lawful/unlawful organization; treat everything as bits and pieces;
start from scratch and fit them into one working self-learning, self-directed machine,
plus how to get there. This file is DESIGN ONLY (no compute, no authority change).
Engineering dependencies replace permission language: X goes live when the part it
depends on exists and measures green — not before.

## 1. The parts pile (everything counts, nothing is retired here)
- Learner core: `src/tinynn/` — hand-rolled recurrent-depth MLP + BPT finding + Adam
  (grad-exact ~1e-9), SeqModel (running state + process supervision → parity len-20
  100%), AttnModel (single-head causal memory + BIND/SELECTION aux → assoc-recall
  hard ~0.96 flat), geo/camp/choosy/gist/queryhead variants (all the ways transport
  FAILS — the don't-do list), PCGrad surgery, ES evo tuner, G-series transmission
  (35/40 maintains-under-selection — the one result that says teaching works).
- Senses: Monty overlay (EvidenceGraphLM, frozen obs mapping, sparse nullBright path,
  roster/qhat/coverage/support/distance readout, E5-48 + XF families, D1 arms,
  fivecond/F2M, W11/W12 voxels, N finegrid). Broken sensor noted honestly: S-install
  (roster taught=false) — the eye that must be repaired first.
- Memory parts: alien-graph edge log (fixed vocabulary, lineage/dependents/orphans) +
  CodeGraph ideas (pre-index once, fixed edge kinds, blast-radius, freshness-by-watch)
  + T1 record schema (strategy vs procedure experience, keyword retrieval, read-only
  store) + supermemory shape (memory layer + memorybench eval shape + MCP tool shape)
  + mesostructure levels (atoms→mesostructures→theories).
- Loop parts: neoRL navigational loop (sensorimotor loop over reference frames) + TBT
  frames-beyond-3D (ordered predictive structures) + curiosity bids (promise + kill).
- Hand parts: caged allocator (proposal nodes, budget counter, frozen-final blindness)
  + executor split + battery discipline (B1/B2/B3, WITHHELD/SHUFFLED/null-HOLD).
- Conscience parts: T2 checkpoint/audit/round-gate + survey 7 columns + doubt
  instruments (suspicion that works in-regime) + hash/version ledger.
- World parts: frozen rivals, seeded hidden finals, transfer arms, nursery diploma
  (Quality + Budget bars; synthesis / format-symmetry / zero-knowledge-transfer probes).
- Services: pool router (gemini/groq/openrouter/petals, hedge+failover), kaggle/github
  sources, vault (keys in browser), heartbeat/guard/decider.
- School parts: fade schedules (fast fade 5/8, slow rescues), tutor traces
  (failure-recovery, portable across frozen checkers), staircase (red-team bridges),
  breeding (topology under operation costs — bench gene-ES dead, kept as constraint).

## 2. The machine (rooms + wires)
```
SENSES (L0) → MEMORY (L1) → LOOP (L2) → HAND (L3) → WORLD (L5)
   eye            notebook      navigator    arm+wallet    examiner
     \______________ AUDITOR (L4) watches all wires ______________/
                      LEDGER records every crossing
```
- SENSES: Monty LM + adapters. Every observation becomes Messages; every learned
  object lands in the roster with its evidence graph. Repaired eye (S-install fixed)
  is the machine's contact with reality — no other part may hallucinate inputs.
- MEMORY: the mesostructured alien-graph. Level 0: raw traces (runs, exams, ledgers).
  Level 1: mesostructures — clusters with provenance (which runs, which seeds, which
  controls they survived). Level 2: theories — statements with kill conditions and
  the exact exams that would execute them. Retrieval is keyword-first (works today),
  embedding later; every retrieval logs what it returned and what the consumer did
  with it — that log IS the training data for retrieval quality.
- LOOP: the neoRL navigator. State = current reference frame + position in it
  (object graph, concept cluster, task family — frames are uniform: 3D or abstract).
  Actions = move attention, run an exam, propose a drill, ask the Hand for budget.
  Reward = world grades + auditor confirmations (never self-report). The loop's job
  is the machine's job: turn confusion (low coverage, contradictory evidence,
  high-entropy margins) into exams, and exams into mesostructures.
- HAND: allocator + executor. The allocator spends a real budget (tokens + kernel
  minutes + wall clock) across bids; the executor runs them on the lane that is
  green (local JS → Kaggle CPU → future GPU). Executor is firewalled: it runs
  preregistered protocols, nothing else.
- WORLD: frozen rivals + seeded finals + transfer arms. The only grades that count.
  Formative feedback (tutor hints, auditor notes) guides; summative exams decide.
- AUDITOR + LEDGER: every crossing recorded (inputs hash, outputs hash, cost);
  planted flaws calibrate the auditor the way test weights calibrate a scale.

## 3. The three learning loops (timescales — this is what "self-learning" means)
- Fast (minutes, inside one topic): the LOOP runs exams, MEMORY retrieves similar
  pasts, HAND spends budget, WORLD grades drills. The learner core (tinynn-grown,
  later bigger) adapts: hints fade (fast→slow schedules), depth unrolls further at
  test time, failures become tutor traces for the next student.
- Mid (hours–days, across topics): mesostructures accumulate. A theory that survives
  its kill-exams in 3+ unrelated topics graduates into the machine's standing
  knowledge; one that fails twice is filed as a negative (negatives are first-class
  memory — they stop loops from re-walking dead paths; this is what the alien-graph
  "blocks/supersedes" edges are for).
- Slow (weeks, architecture): the machine redesigns its own parts. Breeding under
  operation costs (not bench gene-ES — topology + budget from step zero); the
  allocator's own selection record is audited (choice-quality vs learning-gain
  split); frames that never pay get pruned. This loop is the last seat to fill.

## 4. Self-direction (how it picks its own goals — the market, not a boss)
1. CURIOSITY MARKET: any part files bids (confusion + promise + kill + cost).
   Confusion is measured, never asserted: empty sets, contradictory margins,
   coverage gaps, stale theories, novelty vs noise.
2. PORTFOLIO: bids compete under a wave budget; the allocator funds a SLATE
   (explore + exploit + replicate), never a single pet idea.
3. WORLD-SELECTOR: topics/exams drawn from a frozen, seeded pool the machine
   cannot see into (blindness by construction) — it can bid for *kinds* of work,
   never pick its own exam questions.
4. EXECUTION + GRADES: hand runs, auditor checks, world grades, ledger records.
5. MEMORY UPDATE: results become mesostructures (or negatives); retrieval quality
   re-scored by what consumers did with it.
6. The machine's "goals" = the funded slate + standing knowledge + open kills.
   No seat in the machine assigns itself the overarching goal (that stays the
   owner's one line); every seat below it is self-directed: it generates sub-goals
   and wants within the given frame. That is the whole trick — direction flows
   down, curiosity flows up.

## 5. How to get there (build order — each step reuses a green part)
- P0 Repair the eye: fix S-install (roster taught=false) on the repo lane. Nothing
  downstream is trustworthy while install fails — every sensor number is suspect.
  Artifact: S-probe green (roster-n PASS + variance-matched + resub clean).
- P1 Prove time exists: Stage-0 temporal probe (2-state MDP, TD update vs shuffled,
  p<.01/1000). Uses bare loop only. Fail → the machine stays a measurement rig
  (still valuable) and P2+ wait.
- P2 Prove memory is used: wire mesostructure levels into the alien-graph (one-line
  vocab amendment per level) + run the cross-temporal perturbation exam. Memory that
  can't override immediacy is decoration — filed, not built on.
- P3 Prove navigation: neoRL loop vs random-walk static-equivalence on coverage +
  clustering. Win → the LOOP seat fills (bids become self-generated, still
  budget-capped); tie → loop stays a proposal format.
- P4 Close the circle: allocator spends real budget on the slate (capped, metered,
  overrun=instant-fail); auditor + planted flaws ride every wave; world grades
  summatively. First fully hand-turned circle, then seats transfer one at a time:
  proposer → grader → topic-picker, each transfer gated on the seat's own exam.
- P5 Grow the brain: scale the learner core along the path the bench already mapped
  (procedures → lookup → transport), with the staircase + red-team + breeding
  machinery from the school parts. Diploma per topic (Quality + Budget bars +
  synthesis/format/ZK-transfer probes) before any graduation claim.

## 6. Failure modes (named, with tripwires — the machine watches itself)
- Static rater relapse (T3v2 disease): caged-shuffled tie → freeze allocator
  authority, fall back to fixed schedule, file it.
- Leak-driven retrieval (T1 disease): SHUFFLED-gain or twin-leak signature → void
  the memory win, demote the level, keep the store.
- Decoration memory: use-probe fail → levels stay labels, never authorities.
- Glitch-optimizing (auditor's paradox test): reward-hacking the contradiction →
  world-selector rotates frames; the exploit becomes a negative mesostructure.
- License-pile (v1.1 disease): filed-never-fired → every stage carries its fire
  order template at write time; a stage without a firing path is not a stage.

## 7. What working looks like (no adjectives — bars)
The machine works when, on a topic it never saw, with a budget it did not set: it
senses (roster installs), remembers (retrieval beats no-memory at δ with clean
controls), navigates (beats static-equivalence), allocates (beats fixed AND random
on gain-per-cost), and graduates students that clear Quality + Budget + all three
diploma probes — while every number above is ledger-linked and recomputable. Until
then it is a rig with a direction, which is exactly what this file is: the rig,
pointed at itself.
