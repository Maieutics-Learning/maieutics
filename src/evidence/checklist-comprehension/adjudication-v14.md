# Adjudication — outside-comprehension battery on the Full Gameplan Checklist (v1.2 → v1.3 → v1.4)

Rule: reviewers got ONLY index.html bytes (or a strict subset of them). No architecture doc, no gameplan, no chat history. Owner adjudicates every point: ACCEPT (patch) / REJECT (reason) / PARTIAL. Tech spans, gates, and the 26 boxes never changed — wording only.

## Round 1 (v1.2) — 3 fresh-eyes via generateText (full file) + 1 second-model track (openai-fast; full file exceeded the 16k free-tier limit, so halves: steps 1-14 and 15-26)

- SENSE: 5/5 MOSTLY-CLEAR (3 generateText + 2 openai-fast halves). Zero CONFUSING. All reviewers reproduced the checklist's intent: gated proof sequence from rulebook → eye → time → memory → navigation → closed loop → diploma.
- EXPLAIN: 26/26 steps explained by every reviewer; one real inversion caught — R1-undergrad #17 read static-symmetry backwards ("recognize different patterns are the same" instead of "same-shape must never count as discovery"). No other step was misread.
- Convergent opaques (flagged by ≥2 reviewers, patched in v1.3): key-name labels (s0-augment, sprobe, mdp/TD, theta(λ), static-symmetry, grace, race, seats, procedures→lookup→transport, ZK-transfer, δ/ledger in the step-26 mega-gate), L0 vs L3/L4 floors, twin/shuffle recipe location, trajectory-entropy formula location, coverage/clustering scoring location, Quality/Budget marks, X-wave value, transport/breeding mechanism detail.
- Honest note: several second-model-track demands (exact formulas, scoring measures, cutoffs) live outside the file BY DESIGN (per-wave prereg / v2.5). Ruling: PARTIAL — do not invent numbers in a checklist; point at where each number lives. That pointer strategy is the v1.3 patch.
- Model-family honesty: no Gemini model was reachable. The free keyless Pollinations tier exposes only `openai-fast` and caps prompts at ~16k chars (full file ≈ 31.8k). The "gemini" request name 404'd into a 413 path; halves ran on `openai-fast`. If the owner wants a true Gemini leg, it needs an API key (https://enter.pollinations.ai) — the battery prompt halves are saved and reusable.

## Patch v1.2 → v1.3 (21 ELI5-only edits, verified live 26 boxes / 28 eli / 5 tables / toggles / 0-26 progress)

ACCEPTED: label decodes (augment = agent-instructions file; S = sensory; MDP/TD/bare-loop in plain words; theta/λ/theory; static-symmetry = same shape different meaning + promotion = advancement; grace X lives in prereg; wave = one batch of computer work; crossing = moving work across a boundary; ZK = zero-knowledge; δ = smallest win that counts; ledger = receipt book; seats/proposer→grader→picker kept + gated handover kept). Sharpened step 17 to "same-shape must never count as a discovery" (fixes the R1 inversion). Added honest pointers (exact formula/cutoff/quota/mark lives in v2.5 or that wave's prereg) for: trajectory-entropy, vocab dictionary format, theta formula, distance cutoff, coverage/clustering scoring, transport/breeding mechanism, mutation quota, Quality/Budget marks, δ value, twin/shuffle recipes. L0/L3/L4 decoded as floors with jobs-named-in-v2.5 pointer; silence-box honestly notes the file does not list column jobs.
REJECTED (reason recorded): renaming data-k keys to plain words (would wipe saved checkbox progress in browsers; labels are decoded in prose instead); expanding step 26 into sub-boxes (structural change, out of scope for a wording battery); adding formulas/cutoffs into the file (would fabricate authority the checklist does not have).

## Round 2 (v1.3) — same battery, new stateless reviewers

- SENSE: 4/4 MOSTLY-CLEAR (3 generateText full-file + openai-fast B-half steps 15-26; A-half 413'd on length, retested below). Zero CONFUSING.
- EXPLAIN: 26/26 correct across all reviewers. Round-1 inversion FIXED (R1 #17 now correct). R3 cites exact doc versions; B-half echoes prereg pointers verbatim ("scores defined in that wave's preregistration", "preregistered grace period").
- Opaque convergence: R2 list shrank 12 → 5 items. Residue is now (a) key-name prefixes, (b) numbers outside the file by design (now pointered), (c) step-26 compression (unanimous HARDEST — structural, wording cannot fix compression).
- Two NEW cheap catches → v1.4 micro-patch: phase prefixes never decoded ("S0/P0/P1… are phase numbers in build order") and null-sequence unit ("a sequence = one blank run").
- Round-2b A-half retest (split 1-8 / 9-14 to fit 16k): both status 200, MOSTLY-CLEAR. A1 notes "the explicit pointers to where exact formulas or recipes live make some omissions deliberate rather than accidental" — the pointer strategy registered with the second model family too.

## Patch v1.3 → v1.4 (2 ELI5 clauses, verified live: badge v1.4, both clauses present, 26 boxes, toggles)

## Stop decision

Two full rounds done ("a couple of times" satisfied). Adoption rate fell (21 edits → 2 clauses); remaining flags are structural (step-26 compression), key-name labels (renaming wipes saved progress), or by-design external numbers (now pointered). No third round — diminishing returns. Residuals recorded above, not patched.

## Files

- Raw round 1: src/evidence/checklist-comprehension/round1-v12-results.md
- Round 1b second-model halves: src/evidence/checklist-comprehension/round1b-gemini-v12-results.md
- Raw round 2: src/evidence/checklist-comprehension/round2-v13-results.md
- Round 2b second-model: src/evidence/checklist-comprehension/round2b-v13-second-model.md (incl. A-half retests)
- This adjudication: src/evidence/checklist-comprehension/adjudication-v14.md
- Measured live checks: v1.3 (26 boxes, 28 eli, 5 tables, badge v1.3, toggles true, 0/26); v1.4 (26 boxes, badge v1.4, phaseDecode true, seqDecode true).
