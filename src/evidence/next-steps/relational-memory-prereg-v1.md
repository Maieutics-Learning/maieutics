# Narrow relational-memory prereg v1.0 — LICENSED (user order 2026-12-07 "Licensing all of this")

Why (the deep one): every memory wave to date files the same shape — MECHANISM-WORKS/SIGNAL-ABSENT-or-THIN. CT installs clean roster (null → -241.9) but 1/12 coverage on random-byte cleans (no shared structure to generalize); E3 growth dead; KS K-flat + shuffle null; SC structured-vs-random [+0.55,+0.99] with chess-late frozen 4/12; XF within==cross==12/12 (coverage is a test property, not teaching). Random-byte exemplars are unique noise — exposure can't generalize. The missing test is narrow and relational: do SHARED STRUCTURAL features (not shared bytes) transmit? This prereg proposes exactly that, with observed-vs-inferred separation, held-out new-object prediction, and stale-relation control. No fire under this file — prereg + battery + countersign + kill criteria first, then a separate fire order.

## Design (same harness, one new variable: shared structure)
- Families (synthetic, no chess-window spend, fail-closed disjoint by construction):
  - Teach R: ramp-base family (base `(i*7+13)%256` + U{-10..10}, es2000, K=12) — linear-sweep structure.
  - Teach S: sine-base family (base `127.5+127.5*sin(2πi/50)` + same noise, es2100, K=12) — arcsine extreme-clustering structure.
  - Shared-structure probe family H (HELD-OUT, never taught): fresh exemplars generated from the SAME structural rule as the taught arm but novel bytes (new seed es3000/3100, disjoint windows) — e.g. H-ramp (same linear sweep, fresh noise) vs H-sine. Prediction target is the STRUCTURED kind, not the bytes.
  - Controls (in-kernel, same ctor/seeds/pipeline): WITHHELD (score hidden from readout — readout sees only null), SHUFFLED (true kinds permuted, same qhat+sets), RANDOM-byte (1/12 threshold-noise anchor, 5th-replication expectation), STALE (teach R, then interleave distractor family D before testing H-ramp — does the relation survive interference, cf. N2?).
- Learn: same LM ctor/seeds/pipeline (one variable: train list). Roster must include taught structural ids or run is BLOCKED (learning failed, filed).
- Measure (per arm, same 48 E5 exams + matched inference + Stage-3 sets, recalibrated per arm):
  1. Observed-vs-inferred split: OBSERVED = accuracy on taught exemplars' own windows (memory check); INFERRED = coverage on held-out H same-structure vs H other-structure vs random. Pre-registered margin δ=0.25 (GAMEPLAN Conventions r5): INFERRED-same minus INFERRED-other must exceed 0 with Fisher exact + 95% Newcombe CI excluding 0 AND lower bound > +0.25/2 (narrow-bar for a first relational signal; full δ=0.25 required for a CONFIRM, half-bar = WEAK).
  2. Held-out new-object prediction: per-trial pred kind on H objects never seen in train; file confusion (same-structure vs other vs random vs abstain).
  3. Stale relations: H-ramp coverage with vs without distractor interleave (Newcombe diff; stale survives = CI includes 0 AND both arms above random; stale dies = drop CI excludes 0).
- Verdict rule: RELATIONAL-SIGNAL = (INFERRED-same > INFERRED-other at half-bar AND above random 1/12 anchor AND stale-survives-or-dies-filed). Else SIGNAL-ABSENT (filed with equal prominence). No existence-from-installation: roster-holds ≠ relation-holds.

## Battery (pre-filed kill criteria — any one kills the wave, filed as VOID/FAIL)
- B1 positive control: taught-window OBSERVED must exceed shuffled (else substrate/install broken — VOID, fix install, no inference).
- B2 silence: WITHHELD arm coverage must sit at random level (else readout leaks — VOID).
- B3 dose: 2x exemplars (K=24 pilot arm, same structure) must not UNDERPERFORM K=12 same-structure (else dose-incoherent — FAIL, no relational claim).
- B4 stale-direction: distractor must not IMPROVE H coverage (improvement = protocol bug — VOID).
- Any battery fail → no relational verdict, filed as battery-fail with the failing check.

## Doubt instruments
- Agent expectation (numeric): SIGNAL-ABSENT 0.70 — base rate is null everywhere (E3/KS/SC/XF/A4-A6); shared byte-generation rule is still byte-noise to EvidenceGraphLM (wrap-confounded distances R 265/354/364 vs S 777/790/851 show boundary-density, not learning). Track: 4/5 null predictions right this wave.
- Pre-mortem: strongest — sine/ramp "structure" is invisible after byte-wrap + sparse mapping (both become ~111-dot clouds; H-same vs H-other indistinguishable by construction); most likely — H coverage sits 12/12 on BOTH (XF pattern: threshold coverage, not relation), filing another null-vacuous.
- Nearest-failure: XF within==cross (taught-vs-test distance confounded by wrap; coverage a test property). This design differs by: held-out H never in train, WITHHELD/SHUFFLED arms separate readout artifact from memory, stale-interleave tests persistence (XF had none).

## Firewall / bars / cost
- No ctor/seed/pipeline changes except train list; no decider/sensor/policy changes; traces + tables only. Bar: PASS = roster + filed sets either way. Cost: 1 CPU kernel when fired (timeout 7200, enableInternet true only if repo lane; clone lane otherwise per parity outcome). Claim ceiling: computational demonstration. Blocked-list untouched (no live decider, no sensor→regulation).
- Version-bound: binds v1.0 + CT/XF/SC baselines. New families/code = new version + new order + fresh battery.

Execution: PREREG LICENSED 2026-12-07; FIRE NOT LICENSED (needs battery countersign + post-battery fire order). Fresh-eyes pre-review OWED.
