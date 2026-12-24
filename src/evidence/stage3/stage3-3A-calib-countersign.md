# Stage 3A CALIB countersign (2026-12-24)

Owner countersigned in chat (word: "go ahead", in reply to the gated-chain
message naming this countersign + separate fire order as the next steps) on
2026-12-24:

- Calib prereg: src/evidence/stage3/stage3-3A-calib-prereg.md
  sha256 ff984312e033af35ba5d0cdf0340391c2e851d004a7fd9f4b4494ebf6a7802c6 (2710 chars)
  Bars: pooled FULL-FROZEN gap >= +102; sign >= 34/40; exact perm p < .01;
  retention FULL >= FROZEN - 0.05; rig nb > rand.
- Calib driver: src/evidence/stage3/stage3-3A-calib-driver.js
  sha256 68c2efb2bc90276c2c307e20e6445af61c2573238872af28e57119f74badb4bc (38872 chars)
  Parse PASS constructed-only at build; never invoked before this countersign.
- CONFIRMED: fixed scan driver src/evidence/stage3/stage3-3A-driver-v02.js
  sha256 21c9cf82c637e8408f89c3af7fc39855b6ed512388b12239d80f2fe173615f1a
  (D2a door-list crash fix; supersedes the originally countersigned scan
  driver hash 2032d4e8...df8c — see scan closeout disclosure).

Basis: battery R1 COMPLETE 3/3 (Leg1 root recomputation exact; Groq rival
REJECT adjudicated; Gemini-pool rival completed on gemini-3.5-flash after the
owner-ordered all-models check, REJECT adjudicated in addendum; no bars
moved). Scan ledger 4a6118b5 direction held (pooled +107 -> bar 102 by the
predeclared minus-5 rule). Hashes recomputed at countersign time and matched.

Scope: calib x2 bit-identical on seeds 106001-106040 (UNSCORED at
countersign), fired under the same owner go-ahead. PASS (all gates) -> conf
draft same bars fresh seeds 107001-107040 -> battery -> countersign -> fire
x2 = 3A verdict. FAIL -> calib rests at STOP, bars unmoved.
