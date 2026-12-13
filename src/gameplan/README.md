# gameplan/ — ARCHIVED 2026-12-12 (user-ordered 2026-11-18 layout kept)

- `GAMEPLAN.md` — retired stub. v23 (COUNTERSIGNED FROZEN 2026-11-17) archived
  2026-12-12 to `archive/v23-frozen-2026-11-17.md`. No standing plan.
  Rules still in force: no compute on uncountersigned text. New compute needs
  a fresh countersigned plan.
- `archive/` — everything else. All SUPERSEDED, none binding (v23 added 2026-12-12):
  - `v23-frozen-2026-11-17.md` — v23 paper-track P1–P6 + v24 draft header (UNCOUNTERSIGNED), archived per 2026-12-12 order. Record only; zero new spend.
  - `v22-frozen-2026-11-15.md` — v22 paper-first plan (Phases 1–3) + Detour D1
    (DRAFT, uncountersigned) + Detour D2 (SUPERSEDED). Record only; zero spend.
  - `v04-gameplan-archive.md` — v4, moved verbatim (old path
    `src/GAMEPLAN_ARCHIVE.md` deleted after byte-verify).
  - `scratch-drafts/` — `next-gameplan-2026-11-16.md` +
    `borrow-gameplan-subplan-2026-11-16.md`, promoted byte-verbatim from
    private scratch (provenance headers inside; scratch originals deleted).
    Borrow-gameplan full prose also lives in the 2026-11-16 CHATLOG entry.
- Snapshots moved 2026-12-12 to `src/gameplan/archive/snapshots-2026-11/` (9 files, byte-verified; redirect in `src/gameplan-snapshots/README.md`). Pre-move
  snapshot `2026-11-18-pre-gameplan-folder.md` (79682B, byte-identical to the
  old `src/GAMEPLAN.md`).
- Stale-path notes: version-pinned fleet drivers
  (`src/tools/fresh-eyes/gameplan-v*-fleet.js`) read `src/GAMEPLAN.md` by
  path — they now get the stub; their premises (v7–v10) are frozen records,
  rerun only against `archive/` text if ever needed. CHATLOG history keeps old
  paths verbatim (append-only rule); live pointers were updated 2026-11-18
  (`src/README.md`, `src/agents-augment.md`, `src/meta/root-README.md`,
  `src/docs/TESTING_PROTOCOL.md`, `src/tools/d1a-smoke.js`).
