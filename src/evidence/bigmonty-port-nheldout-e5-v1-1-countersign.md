# E5 v1.1 pre-countersign (single, 2026-12-06): LICENSE, 1 adoption

Challenge: clean random windows could overlap known blobs, breaking disjointness.
Adjudication — LICENSE with the caveat adopted as a build constraint: in-kernel `e5_clean_disjoint` check asserts all 12 clean windows are absent byte-wise from all three blobs (fail-closed); clean seed fixed as Random(20260606). Window plan and es bases verified disjoint by construction (new Chennai bytes idx 0–29, new 600–900 es series). Status: LICENSED + pre-countersigned; kernel built byte-exact (sha `151bc7cd…`, round-trip verified) and fired.
