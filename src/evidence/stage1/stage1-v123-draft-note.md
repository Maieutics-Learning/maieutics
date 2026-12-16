# Stage 1 v1.2.3 draft note (2026-12-16)

Owner order: multi-horizon measurement — "see how it does with less
time than it needs, see how it does when everyone has ample time".

## Drafted (supersedes v1.2.2 draft; v1.2.1 countersigned-unfired)
- Spec: `stage1-mini-prereg-v1.2.3.md` = v1.2.2 byte-identical except
  item 11 + gate-inputs/fire-template updates. Licenses NOTHING.
- Item 11 sweep (REPORT-ONLY, gate-invisible): arms walked once to
  T_MAX=768; metrics on prefixes at H={12,24,48,96,192,768} (starved /
  gated T* / ample / past median rand cover 564.5). Per-horizon:
  coverage + ARI means, nav>nb & nav>rand signs, exact paired-perm p
  (cov + ARI nav-vs-nb), G and twin signs. Pre-written reading rule:
  advantage across horizons => T* choice not load-bearing; only at T*
  => claim stays horizon-scoped, reported as-is. 768 ties = anticipated
  saturation signature.
- Driver: `stage1-driver-v1.2.3.js` (17168B DRAFT, parse-checked via
  AsyncFunction ctor, NOT run). Gated rows/traces/hash read the
  T*=48 prefix of the 768 walk (bit-identical: step-indexed RNG);
  sensitivity in `sensitivity_reportOnly` (gateInvisible:true);
  output `stage1-wave1-v123.json`.

## Review
- generateText single-check: PASS — endorses nav-calibration, item-11
  gate-invisible labeling ("preventing longer-walk results leaking
  into the T* verdict"), label-free LPA tie, SBM spec, rig/twin.
  Cheapest next named by reviewer = run the sweep itself.
- Gemini leg still owed (429 quota throughout 2026-12-16; earlier
  addenda in `stage1-v121-battery-adjudication.md`).

## Next
Owner countersign v1.2.3 -> freeze driver -> explicit fire order ->
wave ledger with gated verdict @T*=48 + full horizon curve.
Stage 2/B1 remain gated on Stage 1 PASS.
