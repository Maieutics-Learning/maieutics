# Mid-gate 0.25 P0 wrap-filter control — COMPLETE, report-only (2026-12-10, reads-only, zero Kaggle, licenses NOTHING)

Status: P0-COMPLETE as a diagnostic table. NOT a fire license. Fire still needs ALL of: battery-countersign + explicit per-kernel fire order + policy waiver (v1.1 Conflict). Silence = no fire. Version-bound to v1.1; no v1.0 approval covers anything here.

## Order basis
User "Ok, continue" after "NEXT: P0 order or kill" is taken as the one-line P0 reads-only order (v1.1: P0 needs its own one-line order, no battery-countersign, diagnostic not a claim). Scope is strictly filed ledgers below; no new trains, no pool submissions, no kernel builds.

## Inputs (filed, byte-exact)
- src/evidence/next-steps/sinstall-v2-g50-results.json (136108B): gate 0.50, V2-REPRODUCED
- src/evidence/next-steps/sinstall-v2-g10e-results.json (157553B): gate 0.10, V2-FIXED
- src/evidence/next-steps/sinstall-v2-g05i-results.json (163407B): gate 0.05, V2-FIXED-scoped
- src/archive/2026-12-08/evidence/next-steps/sinstall-diagnosis.md (wraps==dots proof, wrap-free U bands = 0 dots)
- Kernel audited (not run): src/tools/kernels/kaggle-sinstall-v2-g05.py (133097B, 1182 lines; wrap test = abs(b[i]-b[i-1])>128; unwrap band 64..192 +-10 wrapfree True; matched band 32..224 +-10 wrapfree True; wrap ramp slope 23, 12/12 windows with >=1 wrap)

## Limitation owned
Filed results contain counts, not per-dot wrap flags. No honest per-dot recomputation of R from filed ledgers alone is possible. This control is therefore a bounds/audit table, not a filtered rerun. A true per-dot filtered rerun would need raw traces + kernel execution (new compute, not licensed here).

## Table (as-filed counts; R = relR resub pred==true /12; S = relS; U = unwrap sine; W = wrap ramp)

| gate | R | S | U_unwrap | W_wrap | U_matched roster | sine_orig roster/resub | rampflat roster/resub | dots pass (s0_sparse_fewer) |
|---|---|---|---|---|---|---|---|---|
| 0.50 (g50) | 11/12 (rep d +0.9167 [0.5533,0.9851] fisher 0; B1 False B2 True) | 0/12 | 0/12 (rec vs S d 0 ns) | 12/12 (die vs R d +0.0833 ns) | False (0 dots x24) | True / 0/12 | True / 0/12 | 121/450 (27%) |
| 0.10 (g10e) | 7/12 (rep d +0.5833 [0.225,0.8067] fisher 0.00229; B1 True B2 False) | 0/12 | 3/12 (rec d +0.25 [-0.0411,0.5323] ns) | 12/12 (die vs R d +0.4167) | True (dots 63..96/window) | True / 0/12 | True / 0/12 | 321/450 (71%) |
| 0.05 (g05i) | 6/12 (rep d +0.5 [0.1544,0.7462] fisher 0.00686; B1 True-floor B2 False) | 0/12 | 0/12 (rec d 0 ns) | 12/12 (die vs R d +0.5) | True (dots 198..234/window) | True / 0/12 | True / 0/12 | 379/450 (84%) |

Filed verdicts: g50 SRES-BATTERY-FAIL (B1 False) / V2-REPRODUCED; g10e SRES-BATTERY-FAIL (B2 False) / V2-FIXED; g05i SRES-BATTERY-FAIL (B2 False) / V2-FIXED-scoped. S stays 0/12 at all gates; W stays 12/12 at all gates.

## Wrap audit
- Wrap-laden by construction: sine_orig (full-range 0..255 + noise; diagnosis: wraps==dots, every dot a %256 wrap at sine minima) rosters True at ALL gates yet resubs 0/12 at ALL gates — installs via wraps, discriminates nothing.
- Wrap-free by construction and filed check: unwrap sine (bytes 54..201 observed, wrapfree True) and matched sine (bytes 22..233 observed, wrapfree True). U_matched goes False/0-dots at 0.50 -> True/dots>0 at 0.10 and 0.05. The fix direction is real for install, with resub 1/12 (g10e) and 0/12 (g05i).
- R teach itself (ramp slope 7, (i*7+13)%256 + noise) wraps by construction, so a strict "strip all wrap dots everywhere" would also eat R dots; P0 as filed strips S/U only, which flatters R, not the reverse.
- Dots flood with permissiveness (27% -> 71% -> 84%) while R falls (11 -> 7 -> 6). R degradation correlates with flooding/over-sensitivity (Gemini 02 mechanism), not with wrap retention.

## Finding (report-only)
- Ordering does NOT invert: as-filed R 11 > 7 > 6 is preserved; no filed evidence supports inversion under S/U-only filtering (filtering moves the effective regime back toward strict, i.e. toward g50-like R-high/U-absent, not toward a both-high regime).
- Joint gate R>=10 + U-install is unsatisfiable across filed points: g50 has R (11/12) without U (roster False, 0 dots); g10e/g05i have U (roster True, dots>0) without R (7/12, 6/12, both VOID under inherited bar). A 0.25 midpoint interpolates this tradeoff; nothing in filed ledgers suggests it satisfies both sides at once.
- Therefore P0 functions as a red light on the joint design, confirming (not overturning) fresh-eyes v2 3x REJECT-as-fire-now + Gemini 02 KILL-as-fire-now + Q3 NOT-WORTH-IT. The false-monotone risk (passing R>=10 via noise/artifacts) stands.
- Per v1.1 inversion clause: ordering did not invert, so 0.25 is NOT withdrawn by that clause alone. But P0 is NOT a green light: fire remains NOT licensed (missing battery-countersign + explicit fire order + waiver, all still required, none present).

## Cost
In-worker reads-only. Zero pool submissions. Zero GPU.

## Next
Await explicit user call: kill order for 0.25, OR battery-countersign + fire order + waiver (all three, in that order), OR push pile on order+PAT. No further compute, no kernel build, no push on this file alone.
