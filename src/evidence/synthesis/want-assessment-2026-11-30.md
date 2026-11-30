# WANT assessment — full thoughts (2026-11-30, for the outside auditor)

Status: pre-prereg assessment. No numbers below are new measurements except the
ASK-region sweep (pure arithmetic on the frozen v1.3 rule, filed 2026-11-30,
reproducible in one worker eval). All run claims cite their ledgers. This doc is
the starting map; the complete reasoning lives in `src/CHATLOG.md` (entry
"2026-11-30 WANT thoughts — FULL LOG"), which carries full content per the
durable-log rule. Frozen science: `premise-u71-wantmouth-live-v1.3.md`,
`u71-wantmouth-live-prereg-proposal-v1.3.md`, `u71-wantmouth-live-spec-v1.3.md`,
walkthrough `u71-wantmouth-live-walkthrough-v2.md`, closeout
`self-u71-wantmouth-live-closeout.md` — all under `src/evidence/u71/`.

## 1. What WANT is (frozen, v1.3)

Per-episode: ev8 = first 8 hypothesis evidences, frozen `(graph_id str, mlh_id int)`
order. SEP = 0.585492437115307. C = (0.05 <= margin/maxMargin <= 0.20 AND ent >=
1.5 nats). still = (margin < SEP). M = (still AND matches >= 2, matches = evidences
within t1+0.10). H = zero-ev veto (all |ev| < 1e-9). WANT = C AND M AND NOT H.
B1 hard-gate order: MISSING -> silent; compute C/M/H; H -> silent (priority);
WANT -> ASK else silent. C1: sequential, fresh mem per episode, hook appended same
iteration, no file read in poll. T36a-f gate honesty/hook/det/hand/order, never rate.

## 2. What the live run proved (kernel 148486398, COMPLETE, +1613.993s)

The wire is honest: 100/100 hook==mem, det 2x exact, 0 bypass, hand 0-exec, ASK
0/100 descriptive. The rule held under scale shock instead of cooking an ASK.
Receipt gap owned: bulk ledger/hook files sit beyond the 500-file session-output
cap — verdict rests on stdout gate lines + filed observer/eval/hook/quota/log-tail
receipts, NOT on re-auditable bulk files. Do not let anyone "repair" this by
inventing rows.

## 3. The unsatisfiability finding (new, arithmetic, needs auditor pressure)

Sweep: at live maxMargin = 32.997763, C needs margin in [1.6499, 6.5996] while M
needs margin < 0.5855 — EMPTY intersection, 0/3015 grid hits for any ent/matches.
Critical value: maxMargin < SEP/0.05 = 11.7098 for ASK to exist at all (opens at
mm=10 with 24/3015, mm=1 with 400/3015). ASK 0/100 was FORCED, not unlucky.
Consequence: harder episodes alone cannot fix it (harder plausibly raises
maxMargin). HARD requires a spec change: H1 Big-calibrated bands (quantile-anchored,
keeps global feelCtx), H2 rolling normalization (local baseline, weaker
cross-run comparability), H3 ambiguity episodes (necessary but insufficient without
a band fix). Author's lean: H1 first (median/p90-anchored, not single-max — one
outlier episode currently sets the scale for all 100), H2 fallback, H3 bundled.
Offline hard-unit test first (CPU, filed receipts): classify all 100 silent rows
by killing gate bit (expect ~100% C-death, 0% M-alone), then re-enumerate under
H1/H2 candidates to pre-register a non-vacuous, non-trivial descriptive ASK band
(target in (0,30], never a bar).

## 4. Awareness (gates A1-A3 + B, no runs yet)

Literal askability is impossible (no language/tool-index/conversation). Testable
equivalents: A1 reconstruction (fresh reader rebuilds WANT from receipts+spec,
byte-match), A2 purpose (reader states mouth-vs-hands purpose without the intro),
A3 counterfactual (reader predicts flips under a stated band change), B use-test
(triage-on-ASK beats random/always-silent/shuffled nulls, pre-registered bar+CI).
All designed offline on filed receipts; B evaluated on the HARD ledger (no extra
GPU). What would change my mind: a reader passing A1-A3 onynet the receipts would
upgrade legibility from hypothesis to fact; a B win with CIs clear of nulls would
make "knows what it is for" behavioral, not analogical.

## 5. INNATE (A/B/C) and why C breaks learning

A in-process observer (same read-only queries inside the loop; smallest break),
B policy-gated closed loop (WANT steers sensing; own prereg; quota/creep risks),
C graph self-model (mouth reports on a model of the hypothesis graph; most
invasive). C breaks learning three ways: (1) reference frame — self-state is
time-varying/agent-centric, violating the object-centric frame; (2) feedback —
WANT-from-evidence re-added as evidence is hearing yourself think; (3) pretrained
invalidation — YCB models assume stable evidence semantics. Sequence: HARD +
awareness first; then A; B/C only with fresh preregs. Closed-loop steering and
hands actuation stay separately licensed, later — and steering a never-firing
gate is vacuous, another reason HARD comes first.

## 6. Compute stance (6 keys)

6 x 108000 GPU-s/wk = 648000s (~180h); one T4 trial ~1600s (~0.45h) -> ~400
trials/wk headroom. Discipline unchanged: one licensed build at a time,
CPU-first (CPU kernels are zero-quota), free quota reads only, never parallelize
GPU across keys without explicit license. Vault currently EMPTY (user-reloaded
then wiped on a misread go-ahead, owned in CHATLOG; keys live with the user) —
re-paste one key at the next licensed run; boxes UI restores from
`scratch/kag-{section,wiring}.html` recipe.

## 7. Open questions for the auditor (explicit)

1. Band semantics: global maxMargin (fragile to one outlier) vs rolling/quantile —
   which preserves "honest" while allowing non-vacuous ASK?
2. Rate descriptiveness: is a descriptive-rate regime (bars never on rate) the
   right shape for HARD, or does HARD need a rate bar with a pre-registered
   band-freeze to avoid cooking?
3. Receipt gap: any API-legit path to recover sub-500-file receipts (chunked
   outputs, smaller files), or is stdout+filed-sample the permanent ceiling?
4. Awareness bars: are A1-A3 too easy (legibility of a simple rule proves
   little) — what would a HARD awareness bar look like?
5. INNATE sequencing: is A-observer worth doing at all, or does it buy nothing
   over the sidecar?
6. Anything in sections 3-5 that is wrong on the mechanism — red-team it.

## 8. Pre-commitments (binding)

No GPU without premise+proposal+battery+countersign-exact+spec. No push without
explicit owner order + PAT (this push was explicitly ordered 2026-11-30). No key
material in chat/files/repo — vault only. Closed-loop steering stays OUT until
its own prereg is licensed.
