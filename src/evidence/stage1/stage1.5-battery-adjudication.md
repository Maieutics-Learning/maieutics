# Stage 1.5 v0.1 battery adjudication — 2026-12-17

Draft under review: `stage1.5-mini-prereg-v0.1-DRAFT.md` as amended with
owner decisions D1 (observed door lists), D2 (D2-relocated builder), D4
(second-graph report-only) frozen in before the legs ran.
Raws (saved verbatim via resultPath BEFORE any extraction, house §3):
`stage1.5-battery-leg1-raw.txt` (3,806 bytes, hash 180514a9),
`stage1.5-battery-leg3rival-raw.txt` (3,966 bytes, hash 34f544a6).
Legs: Leg1 reconstruction + Leg3 rival, both via root.generateText in
fresh contexts with neutral/hostile prompts (single provider — disclosed
limitation; independent-provider legs owed). Leg2 Gemini: quota-owed
(standing since Stage 1; not attempted this round — needs owner waiver
note or completion before countersign closes review). Leg4
OpenRouter/other-provider: not attempted (historically capacity-missing);
owed with Leg2.

## Leg1 (reconstruction) — PASS as reconstruction, PARTIAL as file

Faithful on: H1/H2 claim wording, subject/comparator/rig roles, shuffled/
no-update/rebuild/twin/audit controls, H1 frontier metric + frontier
definition, all bars (perm p<.01, sign ≥16/20), rig/VOID failure rules,
H2-depends-on-rig, PASS authorisations (draft Stage 2 prereg only; B1
gated), limitations incl. supplied-builder honesty. Output truncated
mid-D2 in open decisions (generation cap, known pattern) — everything
before the truncation is exact; truncation disclosed, leg repeated not
needed for adjudication.

## Leg3 rival — 6 findings adjudicated

1. **Leakage via observed door lists / spectral needs global graph (MAJOR)
   — PARTIALLY ADOPTED (A1).** The union of door lists of entered rooms
   IS the mouse's evidence by design (Stage 1 mouse sees neighbours when
   choosing); computing spectral grouping on that observed subgraph
   mouse-side is the disclosed "assisted internal formation", not leakage.
   REJECTED as a fatal/leakage claim. ADOPTED tightening in v0.2 §3:
   builder input is exactly the sparse observed-edge structure of E,
   rooms = visited + frontier-as-observed-IDs only, no assumed unobserved
   rooms/edges; E3 audit asserts no input beyond E.
2. **Undefined frontier prediction rule (found by adjudicator, Leg1-rival
   adjacent) — ADOPTED (A2).** v0.1 said "a prediction rule derived from
   R" — a driver-writer would have guessed. v0.2 §5 E1 freezes the
   plurality rule + discovery-order tie-break.
3. **Degenerate frontier sets (MAJOR) — ADOPTED IN CALIBRATED FORM (A3).**
   v0.1 already required a pre-countersign calibration gate (§5 E1.3) but
   no convention for a degenerate WAVE seed. Rival's "discard seed" fix
   REJECTED (breaks fixed 20-seed paired design; post-hoc seed discard is
   exactly the silent hole Stage 1 v4 warned against). Adopted instead:
   wave seeds fixed; empty/single-class probe ⇒ diff defined 0, counts as
   non-win (ties=failures); calibration reports degeneracy rate on
   401–420 and can justify a pre-countersign T* amendment.
4. **E2 surprise selection underspecified (MINOR) — ADOPTED (A4).** v0.2
   freezes: most-observed-doors among mispredicted frontier rooms, ties by
   earliest discovery order (never node index — twin invariance), no
   misprediction ⇒ seed diff defined 0/non-win and counted, forced
   traversal counted (+25 moves total with the +24 budget).
5. **H2 single-subtraction metric (MAJOR) — ADOPTED (A5).** v0.2 splits
   H2 into G1 targeted-gain gate (perm+sign) AND G2 unaffected
   non-degradation gate (calibration band); Δ−Δ demoted report-only.
6. **Rig-fail loophole for H2 (MINOR) — ADOPTED (A6).** v0.2 states
   explicitly: any E1 rig FAIL voids the ENTIRE trial including E2
   (E2 filed report-only, no H2 verdict).
7. **Discovered-count confound (MAJOR) — PARTIALLY ADOPTED report-only
   (A7).** REJECTED as a replacement for the primary comparison: Stage 1
   gated coverage (quantity) is itself part of nav's mechanism, and the
   claim already names balanced coverage. ADOPTED a report-only
   size-matched decomposition arm (nav E truncated to nb's visited count,
   first-k discovery order) in E3 — prices the confound without letting
   it gate or rescue H1.

Adjudicator's own additions: A8 second-graph stats never pooled into
gated perm/sign (v0.2 §1); k=3 supplied-by-design disclosed (§4).

## Outcome

v0.2 = v0.1 + A1–A8, filed as `stage1.5-mini-prereg-v0.2-DRAFT.md`,
countersign-ready pending: (a) owner confirms D3 bars + D5 (update
budget/selection as amended) at countersign; (b) arm-blind calibration
(401–420) run under its own order to set the shuffled band, H2 G2 band,
and degeneracy report — calibration is pre-countersign work, not firing;
(c) Gemini/other-provider legs completed or explicitly waived by owner.
No compute was licensed or run by this battery (two generateText calls
for review only). Stage 1.5 remains PROPOSAL/not run; Stage 2/B1 gated.
