# Round A — step listing (index.html v1.5 frozen) — 2026-12-13

Premise artifact: `frozen-index-v15.html` (52,949 B, byte-identical to index.html at battery start).
Canonical: 35 data-k boxes (s0×3, p0×3, p1×2, p2×6, p3×6, p4×3, p5×3, st×4, b×5) + 7 roles + 14 section headings.
Method: 5 chunks (lines 1-82 / 83-130 / 131-147 / 148-177 / 178-341; 9.7k / 11.2k / 6.6k / 13.0k / 12.4k chars — generateText free-tier ~16k cap) × 2 generateText reviewers each (second reviewer also asked for checbox-less steps) + 2 gemini full-file reads (flash-latest, gemma-4-26b-a4b-it). All calls stateless, zero context.

## Coverage (deterministic union over all 12 reads): 35/35 codes present, 7/7 roles present, no code appearing only once.

## Raw replies

### Chunk 1 (header/vault/big picture), reviewer A
1. Section: Keys — vault, this browser only (never shipped)
2. Section: Plain-English big picture (read this first)

### Chunk 1, reviewer B (extra: flag checkbox-less steps)
1. Section: Keys — vault, this browser only (never shipped)
2. Section: Plain-English big picture (read this first)
3. Required step/gate without checkbox: S0 (rulebook read, version-bound countersign, prereg template ready)
4. Required step/gate without checkbox: P0 (10,000 blank runs, zero bids)
5. Required step/gate without checkbox: P1 (n=1000, p<.01 vs shuffled; frozen-weight divergence p<.05)
6. Required step/gate without checkbox: P2 (N>10 variants; 1,000-file read err<0.01; 50 inverted pairs; 3-topic distance)
7. Required step/gate without checkbox: P3 (100 rooms coverage; 100 world-changes, kill-rate <5%; 3-peat rule)
8. Required step/gate without checkbox: P4 (capped metered spend; auditor + planted flaws)
9. Required step/gate without checkbox: P5 (Quality + Budget + 3 probes per subject)
NOTE (adjudication): items 3-9 extrapolate codes not present in chunk 1 (inferred from the big-picture tech map line). Reviewer overreach, harmless — all paraphrases accurate.

### Chunk 2 (roles + stages + builds), reviewer A
1. Seven-role map — who does what (org chart, zero authority today)
2. 1 · Curiosity bids (suggests topics, decides nothing)
3. 2 · Portfolio manages (turns suggestions into tries)
4. 3 · Budget allocates (decides where the next coin goes)
5. 4 · Honesty audits (the independent checker)
6. 5 · Fast choice arbitrates (drill A or B next — never topics)
7. 6 · Work happens (Monty + decider — the hands)
8. 7 · Truth grades (the world — the exam board)
9. Gameplan stages — the tests before anything gets built (cheapest first)
10. st0: Confirm basic learning from waiting in simple environments
11. st1: Verify navigation beats random movement on fixed graphs
12. st2: Ensure memory overrides immediate gains for long-term structure
13. st3: Validate non-stationary mapping, cross-domain transfer, and novelty loops
14. Program order + doubt (read before firing anything)
15. Build stages — what gets built after the gates go green (always ship these with the tests)
16. b1: Create sequential handover pipeline with logged transitions
17. b2: Implement sandboxed, ledgered budget allocator beating random baselines
18. b3: Establish proposal scoring and license seat for topic selection
19. b4: Integrate execution hands with an artifact-only audit system
20. b5: Execute final diploma tests against frozen rival systems

### Chunk 2, reviewer B — same 20 items (section/role/code wording variant; st0 "Minimal 2-state MDP temporal probe", b-codes identical).

### Chunk 3 (S0/P0/P1), reviewers A+B — all 8 codes (s0-augment, s0-countersign, s0-prereg, p0-sprobe, p0-zero, p0-health, p1-mdp, p1-div) with accurate paraphrases. B: "p0-zero: Confirm total silence during 10,000 blank input sequences."

### Chunk 4 (P2–P5), reviewers A+B — all 17 codes with accurate paraphrases (see scratch/roundA-chunks45.json).

### Chunk 5 (ledger + run log + scripts), reviewers A+B — 7 headings (ledger, 5 tables, run log); B correctly notes "No checkboxes were found in the provided HTML content."

### Gemini flash-latest full-file (200 STOP 45.7s, 65 items: 14 sections + 7 roles + 35 boxes + 9 subheads) — all 35 codes present, paraphrases accurate.

### Gemma full-file (200, MAX_TOKENS, 33.3s) — all 14 h2 headings, all 7 roles, all 35 codes grouped by section with self-verified count 4+5+3+3+2+6+6+3+3 = 35. Scaffolding preamble leaked into output (reviewer noted its own checklist — harmless).

## Verdict
Round A: COMPLETE. Every gated step, role, and section in v1.5 was found by ≥2 independent reads. No missing steps. Proceed to Round B (gap review vs gameplan source).
