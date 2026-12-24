# Stage 3A countersign (2026-12-24)

Owner countersigned in chat (word: "countersigned") on 2026-12-24:

- Prereg draft: src/evidence/stage3/stage3-prereg-v0.2-DRAFT.md
  sha256 c238f87a8a52547795561e1ba3af07095efac02157fc312284d8afdf0589d33f (9259 chars)
- 3A driver: src/evidence/stage3/stage3-3A-driver-v02.js
  sha256 2032d4e8794b276128f051accfe2edce906d511c1579fd22d62a8651b045df8c (36074 chars)

Basis: battery round 1 complete 3/3 (root reconstruction leg; Groq rival REJECT findings
F1-F4 accepted and patched into v0.2; Gemini-pool leg completed via the gemma-4-26b
ladder run, F1-F4 verified fixed on v0.2, internal verdict FAITHFUL; formal-list
truncation documented in the addendum). Driver parse-verified (AsyncFunction compile
PASS, constructed only, never invoked). Frozen components embedded verbatim; documented
diffs D1-D5 in the driver header. Draft and driver hashes recomputed at countersign
time and match the values named here.

Scope of this countersign: the 3A scan FIRST (seeds 105001-105040, UNSCORED at
countersign). 3C and 3B drivers are later versions, each with its own countersign.
A WEAK downgrade of 3B would need a new draft version (FULL vs FROZEN-k3 degeneracy)
and is not covered here.

Countersign is NOT a fire order. No compute has run under this countersign. A separate
explicit fire order from the owner is required before the 3A scan runs.
