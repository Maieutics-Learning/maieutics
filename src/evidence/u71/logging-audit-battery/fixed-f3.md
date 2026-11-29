# Fixed-room 10x F3 (verbatim, 2026-11-29)

--- F3 ---
1. NEEDS-PATCH
2. `u71-wishd-trial-spec-v1.1.md` / `u71-wishd-json-schema-v1.1.json` (mismatch vs v1.2 requirement)
3. A contextless reader would guess the MESH→WISH-D gap is closed because Row 15d claims "MODE 12/12" and "LOCUS 12/12" and lists a closeout file. However, the files listed are version **1.1**, while the artifact header explicitly labels WISH-D as **v1.2**. This version mismatch indicates the v1.2 spec/schema is missing or the battery was run against outdated v1.1 docs, meaning the gap is not mathematically closed via verified v1.2 documentation.
