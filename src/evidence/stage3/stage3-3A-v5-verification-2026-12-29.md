# Stage 3A v5 verification (2026-12-29) — numerical recount + context-free paper audit + documentation

Owner order (2026-12-29): "lets do a verification, then lets document 3A
(Mirror the previous steps in index.html)". Two independent verification
legs, then a documentation pass on the Stage 3 box mirroring Stage 1's
step-by-step / Tech / What-we-learned / Sources structure. No bars,
gates, seeds, verdicts, or hashes were changed.

## Leg 1 — exact numerical and reproducibility verification (this agent)

All 12 spent ledgers recomputed from rows with BigInt binomials and
exact-rational permutation DP (scale 1/12, since every changed-door
difference is an integer/12):

- 12 ledgers, 480 distinct seeds 105001-118040, zero seed overlap; every
  ledger identityMatched 120/120 and GM0 adjHash 068a7f88.
- All 12 canonical hashes recomputed with the exact driver djb2 function
  ((h<<5)+h+charCode)>>>0: zero mismatches. File sha256 (8 hex) /
  canonical hash / pooled / W-L-T / exact sign-v4 p per block:
  scan ff19725c / 4a6118b5 / +107 / 35-4-1 / 1.6766e-7
  v1 calib 9b8d2c3c / 878ad51a / +116 / 32-4-4 / 9.7079e-7
  v2 scan2 76ec27e3 / c62a2fcf / +110 / 34-3-3 / 6.1656e-8
  v2 calib2 d255c522 / 663e63f7 / +128 / 30-1-9 / 1.4901e-8
  v3 scan3 56888dbe / ba35a8e5 / +114 / 33-3-4 / 1.1361e-7
  v3 calib3 2fbdcea4 / a49116cb / +155 / 37-0-3 / 7.2760e-12
  v3 conf3 9a29aeb5 / a8a457cf / +111 / 30-3-7 / 7.0059e-7
  v4 scan4 9f2ccbf5 / 2f2a1a3e / +136 / 37-2-1 / 1.4206e-9
  v4 calib4 f4b6d92d / f021bb34 / +124 / 36-2-2 / 2.6994e-9
  v5 scan5 e9685ff2 / e973d1ab / +101 / 31-4-5 / 1.7327e-6
  v5 calib5 98f32fa6 / 16c5e3c6 / +122 / 32-5-3 / 3.7138e-6
  v5 conf5 c5605796 / c566d3da / +111 / 32-4-4 / 9.7079e-7
- Alpha numerator sum_{k>=34} C(40,k) = 4598479 verified; required-wins
  table n'=28..40 = 28,28,28,28,29,30,30,31,32,32,33,34,34 verified.
  calib5 exact-p = 510416/2^37 = 3.7137651816010475e-6; conf5 exact-p
  = 66712/2^36 = 9.707873687148094e-7. Both match stored driver floats.
- Exact-rational permutation DP confirms both v5 claim blocks: calib5
  stored 3.054010448977351e-7 vs exact 384968/2^40 =
  3.5012635635212064e-7; conf5 stored 1.1918018572032452e-8 vs exact
  16208/2^40 = 1.4741090126335621e-8. The 1e9-scale driver DP float
  rounding note is disclosed in the calib5/conf5 closeouts; all values
  are 5-6 orders of magnitude below the .01 bar.
- Driver lineage verified: patched scan5 907eb46e, calib5 7fc92472,
  conf5 ab2ed6f8; all three contain the inherited stay-put crash fix
  (`next = cur` when adj2 has no doors), sign alpha 4598479/2^40, and
  pooled gate >=100 on the two claim drivers. Retention and rig totals
  recomputed from rows for all 11 blocks that have the rig arm.

## Leg 2 — context-free paper audit (fresh eyes + Groq + Gemini-3.5)

Method mirrors the 2026-12-25 context-free Stage 3 box audit: rivals
received ONLY plain text of the box (no chat context) and were asked to
restate proven/failed/open, list concrete defects, and give a verdict.
Raws filed verbatim: stage3-3A-verification-raw-groq.txt,
stage3-3A-verification-raw-gemini.txt. Compression disclosed: Groq got
5886ch of condensed plain box text (step 8 compressed); Gemini-3.5 got
2925ch of structured summary after gemma/3.6/3.5 returned empty on the
first ladder (high demand).

- Fresh eyes (this agent, full 12317ch box text): NEEDS-FIXES — step 8
  was a 5012-char chronological wall containing stale present-tense
  statements ("3A rests at STOP ... order a v4", "calib5 has not run",
  "Version 5 is not yet established", "conf5 has not run") right after
  the current-status sentence; Sources line omitted v5 closeouts and
  ledgers; no "What we learned" summary; no clean v4/v5 step entries.
- Groq (5061ch): NEEDS-FIXES — converged on stale statements presented
  as current, long nested status, missing summary, missing v5 source
  links. Its "undefined terms" list largely reflects prompt compression
  (claim grade, ledger, sign gate, perm check, rig check, identity
  assert are glossed in the uncompressed box); accepted residue: gloss
  "claim grade" and "scoped" plainly at first use, and link v5 evidence.
- Gemini-3.5 (3719ch): NEEDS-FIXES — same top findings: purge stale log
  text, separate history from current status, define domain jargon,
  update Sources to v5 ledgers, add a standalone "What we learned".

Both rivals correctly restated the final standing: 3A5 established at
claim grade (scoped), v1-v4 FAIL verdicts stand, 3B/3C not started.

## Documentation patches applied to index.html (wording/structure only)

1. Headline glossed "claim grade, scoped" in plain English ("passed both
   the middle calibration test and the full-size confirmation test on
   fresh seeds under rules written before the runs, on this one frozen
   maze family").
2. Replaced the 5012-char step 8 wall with three clean numbered steps:
   v4 FAIL (scan-derived bar), v5 PASS (fixed bar + crash fix + calib5
   + conf5), and "Reality check and where it rests" (current status,
   scope limits, what the earlier failures actually were). All stale
   "has not run" / "not yet established" / "rests at STOP" present-tense
   lines removed; all historical numbers, hashes, and FAIL verdicts
   preserved.
3. Mirrored Stage 1's box structure inside the details: numbered steps
   ending with a reality check, then a `<div class="small tech">Tech
   (3A v5):` bullet list (frozen substrate, arms, gates, drivers,
   verification link), a `<div class="small">What we learned:` paragraph,
   and a v5-evidence Sources line; 3B/3C paragraphs follow.
4. Top Sources line updated to link v5 prereg, calib5 and conf5
   closeouts + ledgers, and this verification record, keeping the older
   consult/review links and results table.

No numbers, bars, gates, seeds, verdicts, or hashes were changed. Prior
verdicts STAND permanently: v1 calib FAIL 878ad51a, v2 calib2 FAIL
663e63f7, v3 calib3 PASS calib-grade 2fbdcea4 / conf3 FAIL 9a29aeb5,
v4 calib4 FAIL pooled f4b6d92d; scan5 report-only e9685ff2; calib5
PASS 98f32fa6; conf5 PASS c5605796 (3A5 established at claim grade,
scoped).
