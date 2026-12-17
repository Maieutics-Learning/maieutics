# Cheese pilot v9c rereq — battery adjudication (2026-12-17)

Raw: `cheese-v9c-battery-raw.md` (verbatim before extraction, §3).
Legs: generateText PARTIAL, Groq rival contained-in-design,
Gemini TRANSPORT-MISSING quota OWED.

## Leg 1 rulings
- F1 age definition: PARTIAL — rereq §2 says "age = test steps
  since last occupied" (per candidate ROOM, v9a form; the v9a
  driver filed exactly this). Reviewer read "tile". Clarified in
  rereq patch for implementer-proofing. The 50-step window is
  inherited v9a form, frozen, not tuned here — disclosed.
- F2 diag-identity mechanism: PARTIAL — agreed worth stating:
  the check is computed in-ledger after the run (like v9a
  identities), never used to select seeds or correct fields.
  Clarified in rereq patch.
- F3 readings discriminate (tdPureAnti vs tdShuffleAnti):
  AGREED, confirmatory.
- F4 tie-breaking unspecified for weighted argmax arms:
  SUSTAINED spec hole. Patch: argmax ties by discovery order
  then room id for all TD arms (the v9b pickTD convention);
  goal-tile ties lowest tile id (already in rereq).
- F5 anti-scale plausibility (fieldSD may under/over-shoot):
  REJECT as spec change — that uncertainty IS the experiment;
  pre-written readings cover the failure branch. Amplitude
  formula is frozen either way.

## Leg 3 ruling
- Rival "anti-penalty alone drives navigation": CONTAINED —
  tdPure (no anti) vs tdPureAnti isolates the penalty;
  tdPureAnti vs tdShuffleAnti isolates GVF content with the
  penalty held fixed. AGREED with reviewer's containment verdict.

## Patch applied (rereq §2 additions, pre-driver, pre-run)
Tie-breaking rule for all TD argmax arms; age defined per
candidate room; TD-diag identity check defined as post-run
in-ledger verification, never selection. No other change.

## Score
1 spec patch (clarifications only, no design change). Gemini leg
owed (quota). Rereq proceeds to driver under the owner's
2026-12-17 clean-run order; battery licenses nothing.
