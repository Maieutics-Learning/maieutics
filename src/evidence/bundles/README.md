# Bundles — consolidated evidence store (2026-12-03)

17 directories (~9855 files, ~814MB) consolidated into 15 JSON files after the src
file count hit the 10000 cap. No content was deleted without a byte-verified copy:
every entry was round-tripped byte-for-byte (text as UTF-8 string `t`, non-UTF8
as base64 `b`) before the originals were removed by the owner in the editor panel.

## Contents (p = path relative to src/evidence/)
- groupA.json — 369 entries: reviews(41) + p2(8) + conversations(72) +
  paper-rep(21) + addenda(3) + docs(3) + pool(2) + fusion1-fresh800(3) +
  synthesis(167) + steal(49). 20.4MB.
- groupB-small.json — 2073 entries: rabbithole(447) + u70(432) + u71(1194). 18.5MB.
- groupB-mid.json — 380 entries: p3(239) + gseries-v2(141). 93.6MB.
- p4-0.json (278) + p4-1.json (173) — p4, split for the 100MB/file cap.
- decomp-0..8.json — 6582 entries: decomp trunks + notes (R1 trunk store s120-139
  used by the mix-and-match sweeps; regenerable via retrain+re-exam if ever lost).
- reviews-0.json — 41 entries: REDUNDANT dupe of the reviews section of groupA.json
  (left from proving the pipeline; remove whenever file deletion works again).

## Restore one file, or a whole bundle (run in execute_js)
```
const sh = JSON.parse(await fs.readTextFile('src/evidence/bundles/decomp-0.json'));
for (const e of sh.files) {
  const p = 'src/evidence/' + e.p;
  if (e.t !== undefined) await fs.writeTextFile(p, e.t);
  else await fs.writeFile(p, Uint8Array.from(atob(e.b), c => c.charCodeAt(0)));
}
```
Format: {"group"|"dir":..., "files":[{"p":..., "t"|"b":...}]} (+ "manifest" on merged ones).

## Kept live (never bundled)
Root-level durable records: bigmonty-port-gameplan-v1.md, fivecond-v2-freeze.md,
fivecond-v1/v2-record.md, fivecond-v2.6-decision-record.md, architecture map,
nursery-rows, README; d1a/tutor.json; src/tools/colab-studio (source).
