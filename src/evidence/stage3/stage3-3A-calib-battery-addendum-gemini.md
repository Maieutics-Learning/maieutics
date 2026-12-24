# Stage 3A calib battery addendum — Gemini leg completed (2026-12-24)

Supplement to stage3-3A-calib-battery-adjudication.md. On owner order ("for
gemini make sure you check all models"), all 11 candidate models were probed on
the pool key (raw stage3-3A-calib-battery-raw-gemini-done.json):
WORKING: gemma-4-26b-a4b-it (probe ok), gemini-3.6-flash (probe ok),
gemini-3.5-flash (probe ok). DEAD: flash-latest timeout, 3.7-flash timeout,
3.8-flash high-demand, 2.5-flash/lite/pro retired, 2.0-flash retired,
3.5-flash-lite invalid argument. Battery attempts on 3.6-flash and gemma hit
high-demand; gemini-3.5-flash COMPLETED the battery (13945ms, compressed
prompt 992 chars). Verdict REJECT, F1/F2 CRITICAL, F3-F5 MAJOR — every finding
self-marked UNVERIFIED by the model. Battery R1 now 3/3 complete.

## Leg1 rulings on the Gemini kernels

- F1 NONE>FROZEN "broken baseline": REJECT. FROZEN scoring badly on changed
  doors is the predicted phenomenon: its builder saw only pre-change evidence
  (steps 0-24, adj1) while the 12 scored doors were rewired at step 24.
  NONE (nb explorer, adj1 evidence over the full walk including post-24 room
  entries) sits between by construction. The carrying comparison FULL vs
  FROZEN is predeclared; NONE is reported, never gated. No pointer state
  exists to corrupt: buildModel is a pure function of frozen evidence and the
  in-driver identity assert passed 120/120.
- F2 minus-5 post-hoc: REJECT with commit-chain evidence. The derivation rule
  ("scan pooled gap minus 5 identical-process allowance") is prereg v0.2
  line 26 text, countersigned and pushed BEFORE the scan fired: v0.2 draft
  battery push 1e2b7631 -> countersign push 797bbf5e -> scan push efcecdd2
  (ledger 4a6118b5 created in efcecdd2). The rule predates the scan outcome
  107 by construction; it applies to whatever pooled gap a scan produces.
- F3 retention bar too weak: REJECT as bar-change (same kernel as Groq F5).
  The -0.05 floor was frozen in prereg v0.2 pre-scan; tightening it to +0.20
  after seeing +0.3181 would itself be a post-hoc bar move. The retention
  gate is a floor guard against catastrophic forgetting, not the carrying
  cell (changed-door gap + sign + perm carry the claim).
- F4 rig late substrate: ACCEPT-IN-PART (same ruling as Groq F3). Rig
  predeclared prereg v0.2 line 16; scan driver omitted rand arm; calib driver
  header now enumerates the full diff (perm DP, rig arm, seeds/scope) and the
  rig arm is a void-check that cannot touch the carrying cell.
- F5 overflow compromises DP: REJECT. The 1<<40 overflow lived only inside
  exactPermP's mask count (ledger permP fields, recorded 0 and disclaimed in
  the scan closeout). Scan rows (per-seed accuracies/diffs) are produced by
  the seed loop, which contains no bitmask enumeration. The p=2.5e-8 value
  comes from an independent exact DP recomputation over the ledger rows —
  not from the buggy code path. No scan re-run is warranted; calib driver
  ships the DP fix regardless.
- Remediation demands (re-run scan / tighten retention bar): REJECTED for the
  reasons above; bars stand unmoved, scan rows stand as computed.

## Disposition update

Battery R1 COMPLETE 3/3 (Leg1 root, Groq rival, Gemini-pool rival on
gemini-3.5-flash). No bars, seeds, or gates changed by either rival leg.
Calib driver built parse PASS NOT RUN: stage3-3A-calib-driver.js 38872 chars
sha256 68c2efb2bc90276c2c307e20e6445af61c2573238872af28e57119f74badb4bc
(diffs vs scan driver enumerated in its header). NEXT owner countersign
(calib draft + calib driver + confirming scan-driver hash 21c9cf82...615f1a)
-> separate fire order -> calib x2 bit-identical.
