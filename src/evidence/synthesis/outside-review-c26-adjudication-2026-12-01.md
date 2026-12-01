# Adjudication: external review of 12499cd + c26 repair plan (2026-12-01)

Source: `scratch/message-attachments/maieutics_repository_review_and_c26_repair_handoff.docx`
(extracted to `scratch/docx-review-extract.txt`). Scope note honored: every
load-bearing claim re-verified against source files and raw ledgers before
acceptance. All verification reads-only; NO new compute, NO verdict rewrites,
NO index edits, NO push. Corrections filed append-only alongside originals.

Companion correction record (numbers + dispositions):
`src/evidence/decomp/c26-detectrate-correction-2026-12-01.md`.

## Finding-by-finding adjudication

### 1. c26 detectRate counts false alarms — CONFIRMED, adopted as correction
- Driver lines 141-153 verified: filed `detectRate` = bins-with-any-trigger/3;
  prereg v1.1 lines 49-50 file "windows with ≥1 hit / 3". Implementation
  contradicts prereg. The prereg definition governs.
- Same driverHash `f2cc36e6f631` in F1 discovery, Q3 c26 v1.1, F2 ledgers:
  confirmed (all 60 ledgers). The three results share the implementation.
- Recomputed quorums from raw timestamps: 9/20 (F1), 14/20 (Q3 v1.1), 14/20
  (F2) vs filed 18/20 each — review's numbers reproduced EXACTLY. Hits
  recompute bit-exact (0/60 mismatches). Examples s62 [28,115] and s82
  [43,81,111] reproduce as stated.
- Required quorum 15/20 confirmed (prereg line 55-56). None of the three meets
  it under the prereg definition. Q3's `Q3-VALIDATED CLEAN` quorum gate fails;
  claim WITHDRAWN pending new evidence (formal amendment needs owner order).
- Extension found during verification (beyond the review): c05 shares the
  scoring function. F1 c05 19/20 → 13/20; Q3 c05 18/20 → 11/20 (verdict
  already Q3-KILLED on direction+null — no change). Q3-c05 ledgers lack
  driverHash/stackHash/examHash (provenance gap for R1 standards).

### 2. Zero-B0 degeneracy — CONFIRMED, independent issue
- Code reading confirmed: B0 = mean signal over pass slots 0..7; elev rule
  with B0=0 is a positivity test. Canned controls used B0=1.0 (driver lines
  183-195), so they did not exercise the degeneracy. Confirmed.
- Counts reproduced exactly: Q3 c26 7/20, F2 5/20; plus F1 c26 10/20 (not in
  review), c05 sets 0/20. No prereg specified a baseline-validity policy.
- Adopt review's direction: freeze a baseline policy BEFORE re-validation
  (preferred: calibrated stable-condition threshold; min-valid-baseline as
  safeguard; no arbitrary epsilon). This is part of proposal P1, not executed.

### 3. F2 interpretation — CONFIRMED numbers, ADOPT softened phrasing
- Filed numbers reproduced from verdict: full 11/14 = 0.7857 vs part 21/26 =
  0.8077, gap -0.022, binary bar full>=part FAIL. The operational verdict
  `F2-FAILS-TO-GENERALIZE` stands (bar is binary and was failed), AND the
  review's caveat is adopted for the record: 2.2 points across 40
  trunk-clustered windows with no cluster-aware uncertainty — failure of the
  preregistered directional criterion on this sample, not evidence of
  systematic inversion. (Note: F2's quorum gate now additionally fails under
  Finding 1; verdict unchanged since already failed.)

### 4. F15c does not isolate thinning — CONFIRMED, correct the READING
- Numbers confirmed: F15c 25 optimizer / 150 chunk per seed (closeout) vs F15
  200/1200 (index line 182). Per-road exposure matched at 25 (8-road x 25 vs
  1-road x 25) while total budget differs 8x (200 vs 25). The F15c-vs-F15
  comparison therefore varies total budget at matched per-road exposure and
  cannot distinguish per-trajectory thinning from total-budget effects.
- Disposition: F15c verdicts STAND under their locked v1.0 bars (bars were
  met as written — no revisionism about what was measured), but the READING
  "thinning confirmed / sufficient to explain" OVERREACHES and is corrected:
  the result is COMPATIBLE with thinning but does not isolate it. The review's
  matched-budget follow-up (one-road-25 vs one-road-200 vs eight-road-25-each)
  is adopted as proposal P2. Not executed.

### 5. U69b floor arithmetic + reused seeds + miscalibrated floor — CONFIRMED
- Verdict `d-newai-self-u69b-verdict.json`: bars FLOOR "0/12", cumulative
  "0/36 (v1.2 0/20; probes 0/12 stationary + 0/12 transfer)". Components sum
  to 0/44, not 0/36. Arithmetic inconsistency CONFIRMED as stated.
- Seeds 20-23 reused across long/stat/single variants: CONFIRMED from probe
  tables. Not independent replications.
- 0.45 floor inherited from stationary F13/F14 and acknowledged miscalibrated
  for the rule-switch diet (working notes; verdict itself does not carry the
  miscalibration note — disclosure gap, now recorded here).
- Bounded conclusion (replaces the ambiguous cumulative): three candidate
  bases (longer, stationary-pretrain, single-switch) each 0/4 dense s20-23
  >=0.45; no base cleared the floor; Phase-1 80-train gate correctly held.
  This is INCONCLUSIVE-as-to-base (floor blocks inference), not evidence about
  slow-store routing. Formal erratum to the verdict file needs owner order
  (proposal P3: append-only erratum line, no rewrite).

### 6. F3 halt + version mismatch + c26 dependency — CONFIRMED, HOLD stands
- Honest HALT confirmed (W0 verdict HALT, zero trains, s100-119
  computationally fresh). Prereg title v1.1 vs cover "version-bound on this
  exact v1.0": confirmed stale pointer (W0 JSON says v1.1). Cosmetic; covered
  by P3 erratum line, no rewrite.
- Dependency CONFIRMED and now stronger: F3's premise ("validated c26 P0")
  is withdrawn per Finding 1. F3 stays HELD until (a) c26 re-validation on
  untouched data AND (b) an alternate readout tap is implemented + hashed.
  No new information; no action.

### 7. v1.4 freeze + H1 — ACCEPTED as stated, no new verification owed
- Review's characterization (offline/reference artifact, PASS-WITH-TIERS
  licenses port-proposal drafting only; descriptive-head-only histogram
  disclosed in closeout; H1 no run yet, split-half calibration sensible,
  HARD-OPEN vs BAND-STILL-VACUOUS distinction) matches filed records. No
  dispute. Full-histogram extraction remains owed work, not a finding.

### 8. Grounding / gap-declaration — ACCEPTED, with the review's boundary
- The experimenter-constructed-world limitation is acknowledged and already
  the draft's own framing (A/B/D construction). The review's freeze list
  (P, X, N, B budgets + allocation; false-positive rule brittleness at 14
  clean opportunities) is adopted as required content for the next draft
  version (proposal P4). No execution licensed.

### 9. Index + transcript hygiene — CONFIRMED in substance
- Index line 144 still carries "U69b/F1-Q3/F2/F3 each need own
  prereg+battery+countersign" — now stale (preregs frozen, batteries closed,
  executions/halts filed). No rows for executed U69b-verdict, F1-Q3 verdicts,
  F2, F3, H1-spec, v1.4, grounding. (Naive term search for F2/F3/c26 hits OLD
  tinynn-era rows — misleading; the current-work rows are absent.)
- Conversations dir: latest 2026-11-22; no 11-30 session transcripts for
  Q3/F2/F3/U69b/F15c/H1. Record currently lives in CHATLOG + CURRENT_TASK
  tails. The memory-skill per-session transcript expectation is unmet for this
  block. Proposal P5 covers both (index refresh + transcript backfill from
  CHATLOG/CURRENT_TASK, no invented content).

## Proposals (NOT licensed — awaiting owner order, one build at a time)

- P1 c26-R1 work package (repair hit accounting + invariant tests; freeze
  nondegenerate baseline policy, preferred calibrated-threshold direction;
  stable/rule-shift/surface-shift/sham-switch controls + simpler baselines;
  dev/calibration/validation split on UNTOUCHED trunks; exposure-normalized FA
  + cluster-aware intervals; F3 held until independent validation + P1 tap).
  Adopt the review's Part II as the proposal text with one addition: Q3-c05
  ledger hash provenance must meet the same standard (hashes were absent).
- P2 F15c matched-budget follow-up (one-road-25 / one-road-200 /
  eight-road-25-each + optional blocked/interleaved schedule arms). Own
  prereg + battery first.
- P3 Verdict-file errata (append-only lines, no rewrites): U69b verdict
  0/36-vs-0/44 reconciliation + seed-reuse note + floor-miscalibration
  disclosure; F3 prereg cover version-pointer fix.
- P4 Grounding next draft must freeze P/X/N/B budgets + allocation and fix
  the false-positive rule (14-clean-opportunity brittleness).
- P5 Index refresh (stale line-144 clause; add executed-work rows) + transcript
  backfill for the 11-30 block from CHATLOG/CURRENT_TASK (no invented
  content). Index edits need explicit order per standing rule — proposed,
  not done.
- P6 Formal amended verdict records for F1-c26 / Q3-c26 / F2-quorum-gate
  reflecting Finding 1 (append-only amendment files; originals preserved).

Standing constraints restated: porting EXCLUDED (needs separate order);
no push without explicit push order + PAT; H1 W0/ONE-GPU still blocked on a
GPU-lane session; U65-68 still gated on U64-PROCEED.
