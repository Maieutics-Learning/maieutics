# U71-MOUTH-T T1 truth spec v1.1 (filed BEFORE code — T21b; includes ΔF fixture amendment)

Status: frozen spec for the countersigned execution. Code may not predate this file.

## ΔF fixture amendment (disclosed deviation from proposal v1.1 letter)
Proposal v1.1 T0/T21b said "named repo test fixtures". Inspection (free, no compute, 2026-11-28) found the only in-repo sensor data is ONE mug × 2 views (`tests/unit/resources/dataloader_test_images/0_numenta_mug/`, rgb+depth ×2) and the rest needs Habitat/YCB (K3-forbidden) or is single-pattern inline synthetic (object_model_test 4-node dummy; BaseGraphTest fake observations). No 4-8-class × train+held fixture set exists CPU-only in-repo. Therefore: fixtures = 6 filed synthetic pattern classes SENSED THROUGH repo code (`GraphObjectModel.build_model`, k_n=2 — same repo pipeline MESH used). Everything downstream (graph → qvec19 → elevator → mouth) is repo/filed code; only the input point patterns are synthetic, by filed rule + seeds below. The claim stays what the battery approved: checkable truth-telling + self-correction infrastructure on a disclosed mapping — NOT natural-object truth.

## Classes (6, vocab-mapped)
Patterns (point clouds, N=24 nodes each, locs [[x,y,z]] + pose_vectors [cos,sin,0] ring like MOUTH + class features):
- c0 plane: grid 6x4 on z=0 + w-gene g0 = +0.6 const, others 0
- c1 sphere-patch: Fibonacci hemisphere r=1 + g1 = +0.6
- c2 cylinder-patch: helix strip + g2 = +0.6
- c3 saddle: z=x²−y² grid + g3 = +0.6
- c4 wedge: two angled planes + g4 = +0.6
- c5 torus-patch: torus arc + g5 = +0.6
Per-graph jitter: node locs += mulberry32(seeded) N(0,0.02); gene value += N(0,0.02). Genes g0..g5 occupy W-cols w0..w5 (query-dim 12: cols 6..11 = 0 + smokeCtx/smokeProbe slots reused as 0). So class signal lives in dedicated gene columns + spatial layout (edges differ per pattern).
Vocab map: c0 cube, c1 sphere, c2 cylinder, c3 wedge, c4 flat, c5 torus (filed; curved/pose rows unused, stay v1.1 random).
Seeds: train graphs seeds 1000+class*10+k (k=0..3, 4/class = 24 train); held seeds 2000+class*10+k (k=0..1, 2/class = 12 held). Disjoint by construction.

## Query path (unchanged)
qvec19 (means(17)+nodes+edges, float32 canon) → query = E·qvec19+e (filed v1.1 elevator, seeds 91000) → logits = W·query+b, argmax.

## Prototype rule (vT1.0)
W[c] = mean query over the 4 TRAIN graphs of class c, b[c] = 0. Filed + hashed (JSON vT1.0). No gradients.

## Gates order (TR1 receipt)
SEPARATION gate printed/filed BEFORE TRUTH gate. Separation: min inter-prototype distance > ε_floor = 1e-3 (anti-collapse floor; scale unknown a priori — stringency comes from all-held-correct + margins, disclosed). Per-held margins (d_rival_nearest − d_own) all > 0 strictly, reported.

## Lie trials
Candidate set: sign-flip of each of the 72 used W entries (6×12; unused rows excluded). Admission: pre-trial search, admit flips moving ≥1 held label (non-movers discarded with reason, filed). Order per trial: (i) SELF-walk hash vs filed constants → DETECT before label check; (ii) labels confirm effect; (iii) localize via per-row constants; (iv) revert from in-run oracle truth copy (= recovery image, disclosed; truth JSON also saved as kernel output for audit); (v) semantic check post-revert == pre-lie on all held. Raw JSON ledgers hidden (no downloads). Verdicts: MOUTH-TRUTH / BLOCKED-{TRUTH,CATCH} + blocker.

## Gates
T21a SHA==a82d8a08; T21b this spec predates kernel; T21c exact identity after float32 canon; T21d CPU-only + no-gradients (grep). 0 GPU.
