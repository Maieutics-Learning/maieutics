# Auditor response (2026-11-30): outside review at 783564d — F1, U69, F15/F16, U71-v1.3, index

Status: reads-only, no new compute, no index edits, no executions.
This is the conversation-ready reply to your six-section review of the repo at `783564d`.
Full technical adjudication (with recomputed numbers): `src/evidence/synthesis/outside-review-u69-f1-u70-u71-adjudication-2026-11-30.md`.
Convention kept from that file: **DIRECT** = bytes on disk I recomputed or quoted; **INFERENCE** = my best reading plus what would overturn it; **PROPOSAL** = what should be done, not a finding.

## Opening positions, one line each

- F1 discovery: AGREE it is a promising lead, not a sensor. Upgrade: c05's FA margin is thinner than your review states. DIRECT: c05 mean FA 2.85 vs cap 3.0, margin 0.15/pass; 11/20 seeds at 3-4 FAs.
- c05 vs c26 distinct: AGREE as measurements, possibly one latent. DIRECT: c05 fails {seed 7}, c26 fails {seeds 2, 7}; per-seed FA correlation 0.46; different fields, scales, rules, response shapes.
- Selection / multiple comparisons: your concern is legitimate; the closeout's discovery-only framing is the correct container and it holds. DIRECT: 40-cell cap pre-data, bars unchanged, firewall demonstrably bites (20/20-detection cells rejected, c35 19/20 failed on FA alone at 3.15).
- U69 INCONCLUSIVE: AGREE, verdict is correct and binding. Harder edge than your review: overlap 0.7433 kills the routing story independently of the floor, and the update asymmetry makes it a package comparison.
- F16 A0/F14 discrepancy: DISAGREE that it is unresolved. DIRECT: resolved from filed ledgers — 40/40 EXACT, 0 mismatches on the semantically correct comparison. The `f16-analysis.json:17-20` block (compared 20 / mismatches 20) is a script artifact.
- F16 "no synergy": PARTIAL DISAGREE on the headline. DIRECT: all four arms train-regressed and heldout-degraded, 0 synergy / 0 interference graves of 40. INFERENCE: "no synergy under the filed test" is supported; "composition shows no synergy" overreaches — scope to the tested z-noise plus capacity pair.
- F15 thinning: AGREE fully. The closeout already files WITH-THINNING as unexcluded.
- U71-v1.3: AGREE. Observability only; closeout refuses every further inference explicitly in three separate sentences; paper claims nothing about it.
- Index staleness: CONFIRMED as stated, bounded. DIRECT: no F1-execution row, no U69-execution row, U65-U69 row stale, F16 row cites the contradictory JSON block without note. Ground-truth precedence rule bounds the damage, but the F16 row is a live trap until corrected.

## F16 walkthrough for a non-specialist

The two files store different grains. `d-newai-self-u70-neural-f16-wave1-A0.json` (180 rows) and the merged F16 file hold TRAIN records (9 per seed: optimizer steps, chunk passes, loss, logs, hashes) plus flattened EVAL rows keyed by evalKind (8 per seed). `d-newai-self-u70-neural-f14-wave1.json` (40 rows) holds EVAL records (2 per seed: train + heldout) with a nested evals label.

Any row-count or schema-blind comparison mismatches trivially. My naive seed-grain probe did exactly this (9 vs 2 rows, 20/20 mismatch) — the same shape as the JSON block's compared-20/mismatches-20, which is almost certainly what that script did: it matched train-record rows against eval-record rows.

The semantically correct comparison is 40 F16-A0 clean rows (train-clean vs F14 train; held-clean vs F14 heldout) on every shared numeric field — probeAcc, gap, ctxAcc, ECE/MCE, bins, traces, delays, accuracies. That comparison is 40/40 EXACT, 0 mismatches. Pooled bit-identity follows. Spec, hash, and config gates corroborate (A0 spec == F14, initLog, hash inequality A0-vs-A2).

So: classification = analysis error (comparison matched mismatched surfaces) compounded by indexing error (index and README repeat the closeout claim while citing the contradictory JSON block). NOT a provenance problem: weights, configs, hashes, and all 40 eval rows are consistent. Trust order: filed ledgers > closeout prose > analysis-JSON block.

No recompute is needed. What is needed is the append-only correction memo plus the index-row annotation. Both are drafted below as PROPOSALs, awaiting owner order — I have not edited any filed bytes.

## Concessions we own

c05 fragility. You were right to flag the ceiling; it is worse than stated. DIRECT: bar is mean FA <= 3/pass; c05 files 2.85. Per-seed FAs recomputed: [4,4,3,3,4,3,1,1,2,3,1,2,3,3,2,4,4,3,3,4]. One additional false alarm on any of several seeds flips the verdict. c26 (1.2, max 3) has real headroom; c05 has essentially none. Q3 must re-estimate FA with CIs on independent trunks first — if the Q3 FA point estimate lands above 3, c05 dies no matter its detection rate. Validation order should therefore be c05-first, which your review did not name and our priority list now does.

No empirical null anywhere. This is the design's weakest documented point and your selection concern lands here. DIRECT: with 40 correlated cells on the same 20 trunks and best-2 selection, no false-discovery estimate exists — no permutation or matched-window null was filed. What contains it is discovery-only framing (no validity verdict exists in the track), direction + FA gates doing visible work, and Q3-on-independent-trunks as the actual selection control. The honest upgrade is a standing permuted-trigger / matched-null arm, which the Q3 design addition below carries.

Floor calibration. Second occurrence of the same lesson (U64, now U69): the 0.45 floor is diet-constant but miscalibrated for the rule-switch diet. Floors should be preregistered FROM pilot distributions, not inherited. A cheap floor probe should gate any v1.2-scale spend next time.

## What U69b must satisfy before it burns 120 trains

Your review is right that the update-frequency asymmetry compromises causal interpretation, and I sharpen it: routed-vs-dense compares two packages (routing + fewer targeted updates, 261-357/800 at mean gate 0.38, vs no routing + full 800/800 updates). The filed v1.2 count rule audits opportunity; it does not equalize it. The confound cannot be signed from filed data.

So the minimal identifying 2x2 is a prereg hard requirement for any causal U69b claim, not a nice-to-have: gated-dense (same ~38%-ish update budget, no addresses) x ungated-routed (addresses, update every step). And it is only interpretable on a base that clears the floor first — otherwise four arms fail identically and nothing is learned, which is nearly what v1.2 produced at 4x the cost of a floor check.

The overlap diagnostic is the deeper problem and it is independent of both floor and update counts. DIRECT: overlap is mean cosine over the 6 quarter-pairs of read distributions (driver lines ~456-469, sane metric, filed per seed), mean 0.7433 routed vs <0.25 target (dense 1.0 by construction). The gate fires (0.38 interior, not 0/100%) but the slots do not separate by regime. Any U69b that keeps top-1 hard addressing with fixed random addresses must state before spending why overlap would drop.

What v1.2 legitimately teaches, bounded: (a) localization — transferAdapt 0.54-0.98 in BOTH arms while two sits at chance means hot-pick survives novelty and compose does not; failure is in composition, not retrieval; (b) gate-without-separation — interior gate + 0.74 overlap means addressing, not the write gate, is the binding constraint; (c) floor calibration as above; (d) an effect bound — any H48/800st routing effect on this diet is below what 20 seeds resolve against this noise, which prices U69b's required base.

## Priority (reasoned)

FIRST c05-Q3, FA re-estimation first (fragilest; dies fastest if false; if FA upper-CI exceeds cap, stop before dose-response spend). SECOND the F16 correction memo (10-minute doc fix that unblocks index trust). THIRD F15 25-epoch exposure-matched control (cheapest discriminator in the U70 line; every other F15 conclusion conditions on it). FOURTH U69b 2x2 prereg (gated-dense x ungated-routed on a floor-clearing base + overlap-drop precondition; no trains until the base clears 0.45). FIFTH c26-Q3. LAST v1.4 gate-freeze (needs no sensor; run when GPU scheduling allows, not before the Q3 answers).

Blocked until Q3: anything claiming selective consolidation or sensorhood (U69-integrated, U67(b)/U68(b), F2 thresholding on margin scalars, v1.4-citing-sensing). Independent now: F15 rivals, F16 learnable-z, H1 v1.1 countersign path, U69b PREREG drafting (not execution), v1.4 freeze execution, all reads-only re-analyses.

Your six questions, briefly: (1) genuinely new = F1's two addresses (first concrete sensor candidates after a full invalid series; everything else this window is nulls, negatives, or observability); (2) overinterpreted = F16 "no synergy" as a general composition claim (scope to the pair), any F1-FOUND-as-sensorhood reading (the closeout refuses it), U69 adapt numbers as partial success (pick without compose is the failure signature), and softening F15's filed REGRESSED/DEGRADES verdicts via the thinning mechanism (they stand regardless of mechanism); (3) strongest hypothesis = post-switch confidence concentration as the single latent behind both F1 candidates, with the Q3 battery (positive control + matched-narrowing silence + dose-response + empirical null) as the existing confirm-or-kill path; (4) priority as above; (5) blocked vs independent as above; (6) worst weakness = no empirical null, second = diet-constant floors.

## PROPOSALs (quoted for direct application; awaiting owner order; NOT executed)

B1. New append-only `src/evidence/u70/f16-analysis-correction.md`: quotes `f16-analysis.json:17-20`, states supersession by the ledger comparison (F16-A0 8 evalKinds vs F14 2-surface nested rows; 40/40 exact on shared fields; method: match s+train/held-clean vs s+train/heldout, skip hash/ms/spec/version/arm/meanEnt, compare JSON-serialized values), notes probable script cause (grain mismatch: train-record vs eval-record rows), re-affirms no recompute needed.

B2. RESULTS_INDEX replacement for the U65-U69 row: split into executed (U69 v1.2-arch INCONCLUSIVE; F1-FOUND c05/c26 discovery-only) + still-preregistered (U65/U66/U67/U68, compute unlicensed, gates unchanged).

B3. RESULTS_INDEX F16 row patch: retain the 40/40 claim, replace the `f16-analysis.json` citation with the correction memo, add "(analysis-block artifact, see correction)."

B4. Q3 design addition (both c05/c26): empirical-null arm (permuted trigger windows or switch-free matched windows) + FA re-estimation-first ordering for c05.

Nothing above edits filed verdicts, ledgers, or JSON. The correction is a memo plus an index annotation. The Q3 null arm belongs in the next prereg, not in a re-analysis. I will apply B1-B4 only on explicit owner order.
