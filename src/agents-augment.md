# Agent augment — always read this file first, every session.

> **Always read src/agents-augment.md first, every session.**

This file collects the standing instructions for any AI working in this
repo, extracted verbatim-in-spirit from `src/README.md` (2026-11-18). If
this file and a session's habits conflict, this file wins. If this file
and `src/GAMEPLAN.md` conflict on substance, the gameplan wins and this
file gets amended.

## 1. Orientation (from README l.8-10)

- Step 0 — MANDATORY, every session, before any other reads or work (including status or read-only questions): `read src/tools` (list the folder) + `read src/tools/README.md` (index). A contextless agent that skips this has already failed. State in your first working note which skills are relevant (or "none relevant" with one-line why).
- Start-gate (user-ordered 2026-11-18): Step 0 is BLOCKING. No status answers, no other reads, no work before it. First tool calls every session = list `src/tools` + read `src/tools/README.md`, then first working note states "Step 0 done" + which skills apply. A session that answers before Step 0 logs the miss in CHATLOG the same session.
- Then start here: `src/README.md` (root map), `src/RETIRED.md` (do-not-revisit — check BEFORE proposing anything),
  `src/RESULTS_INDEX.md` (every MEASURED claim → artifact → status), `src/CHATLOG.md` (session log,
  newest last — record, never todo).
- Reusable skills live under `src/tools/` (websearch, rabbithole, memory, fresh-eyes, eval-harness, paper-compile, and more). Forgetting that
  folder exists is a known, repeated failure mode — Step 0 exists because an agent
  given the README alone still used none of the tools and re-proposed a run sweep.
- Helpers need an explicit invocation checklist, not assumed initiative.
- Anti-drift (2026-12-12): newest proposal wins; history is not todo. Before proposing any run, wave, or gameplan revival: read `src/RETIRED.md` in full and name the line that licenses the work. A retired verdict re-opens only with a fresh countersigned mini-prereg. If this file and `src/RETIRED.md` conflict, `src/RETIRED.md` wins on what-not-to-do.
- THE MAIN VISION OF THE PROJECT CURRENTLY IS A SELF-DIRECTED, SELF-LEARNING BRAIN, THAT CAN DIRECT ITS OWN LEARNING WITHOUT HUMAN INTERVENTION.

## 2. Workspace / durability rule (user-set 2026-11-11, from README l.12)

- `scratch/` is a recycling bin, not a sandbox — nothing referenced may
  live there. Assume it can be wiped on reload, compaction, or new chat.
- Run records, review verdicts, working data, evidence, code, docs live
  ONLY under `src/` (evidence under `src/evidence/`).
- Pointers in the paper (`index.html`) and track files (`src/steal/`) aim
  at `src/evidence/`, never at `scratch/`.
- `src/` ships publicly: never put secrets there. Secrets live in the
  vault / with the user, never in chat or files (and PATs never leave the
  browser).

## 3. Memory discipline (from `src/tools/memory/SKILL.md` core)

- Working record: newest timestamped entry wins; keep short, link files.
- Append to `src/CHATLOG.md` once per session (decisions + MEASURED numbers).
- Retractions are struck through, never silently edited; UNKNOWN beats guessing.
- Numbers sacred: quote exactly, with source paths.
- Battery/AI legs: save the FULL raw result object verbatim to its
  evidence file BEFORE extracting/slicing any field (user-ordered
  2026-12-16 after a lost Gemini reply: wrong-field extraction
  discarded an ok:true answer; the API is stateless and in-page
  objects vanish when the eval ends). Extract only from the saved copy.
- After compaction: re-list workspace, re-read working record, reconcile,
  then continue.

## 4. Honesty rules (from README throughout)

- State emulation/compute costs honestly (the kept rule: emulation costs K×
  tokens, true cost K× FLOPs / 1× tokens — never present one as the other).
- Report negative results and scope limits (chance controls, OOD failures,
  capacity ceilings) with the same prominence as positives.
- Scope labels on anything small-scale (bench h48 is not 3.5B).

## 5. Meta
- This file changes by user order or by amending a rule that changed in a
  session (same-session update, with the reason). Stale augments are worse
  than none.
- Pointer discipline: this line also lives in `src/README.md`,
  `src/CHATLOG.md`, `src/gameplan/GAMEPLAN.md`, and the working record, so a future
  session meets it wherever it enters: **Always read src/agents-augment.md
  first, every session.**

## 6. Handoffs (user-ordered 2026-11-18)

Every handoff note this project writes must do two things, no exceptions:
1. Be written AFTER re-reading this file (note any rule used, changed, or
   added this session — the handoff is where drift gets caught).
2. Quote the line verbatim, so the next session meets it even if it reads
   nothing else first:

**Always read src/agents-augment.md first, every session.**

## 7. Build follows test (user-ordered 2026-12-13)

Every test program ships its build steps up front, in the same document, even if
the tests haven't run. Testing without a committed build stage is how instruments
never become systems: you will test and never build. The build stages name WHAT
gets constructed after WHICH gates go green (seats pipeline, allocator,
topic-picker, closed loop, graduation), each with its own mini-prereg +
countersign + fire order. Blocked items lift per stage by license, never by default.

## 8. House methods rules from Stage 0 (user-ordered 2026-12-14, binding on all future preregs)

Provenance: `src/evidence/stage0/stage0-closeout.md` (v1: action-shuffle null
invalid by construction), `src/evidence/stage0/stage0-closeout-v2.md` (v2:
absolute bars miscalibrated, null has a nonzero floor), `src/evidence/stage0/stage0-closeout-v3.md`
(v3: PASS on comparison-only bars). Every future mini-prereg must:
- Shuffle REWARDS (destroy contingency, keep marginals), never just
  behavior/actions — action-shuffle nulls are invalid for off-policy learners.
- Gate on COMPARISONS only (permutation p + sign test over seeds), never
  absolute meter levels; report effect sizes, never gate them.
- File bit-identical reruns + a full seed trace (seed-7-class = the filed per-seed
  trace file, e.g. the seed-7 1000-step trace) with the ledger.

- GEMINI POOL LESSON (2026-12-21, Tier B countersign): when a Gemini model id fails (high-demand/timeout/retired), ALWAYS probe multiple ids before declaring the leg unreachable: try gemini-3.5-flash-lite (needs thinkingBudget>0, e.g. 1024), gemini-flash-latest (pool MODEL_DEFAULT), AND gemini-3.5-flash (non-lite; slow ~50s but live when lite/latest are saturated). Retired ids (2.5-flash/2.5-flash-lite/2.0-flash) error as unavailable-to-new-users — do not retry those. Save every attempt raw verbatim.
