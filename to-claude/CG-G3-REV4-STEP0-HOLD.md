# CG-G3-REV4-STEP0-HOLD
Date: 2026-12-22 CST
Disposition: HOLD — repository-side preflight executed; laptop Step 0 not completed. No compilation or application execution.
Candidate commit: 0013a0590faff8a595d94a193bb867e5b4b86e43
Method: GitHub base64 file retrieval at exact commit; decoded byte counts, SHA-256 and Git blob SHA-1 independently recomputed. SHA algorithms checked against known abc vectors. All eight retrieved blob hashes matched API-reported blob hashes.

Path | Bytes | SHA-256 | Git blob SHA-1 | Disposition
---|---:|---|---|---
dev/working-source/Squirrel.cs | 130222 | 6e6aa4e71c0bab330f044d36cf72d6d98fd37bf45832e3c8f8b9659b66956d14 | ec06396abe67b048220bfee21c5dfb433c6b2f09 | MATCH
dev/G3-PACK-REV4.md | 21828 | 1af22dceabe944c09084bab34f60b2a0aba94c2d5157516ae518dd13eeef3ddb | 7000d9e472d4cc35eb6f882ac9f99e311e6584fb | MATCH
dev/G3-REV4-MANIFEST.md | 2562 | e8b1eed490e7bb5b922ae09c1bcb793e78f3a45b3da986aac8d8e180599ca406 | 8bec6b8cb9e972cfa7f6363b245e795c7e4d0744 | MATCH publication notice
dev/G3-CANDIDATE-NOTE.md | 10773 | 5b43d7c2135d46ceba102577ecbe7a5a729a333a65ac2f38450d29d481e05dae | 2c0b2f839f15779f1263e0bcab4fce9c7242ef2a | MATCH publication notice; disclosed divergence from staged manifest
dev/FINDING-REGISTER.md | unavailable | unavailable | unavailable | HTTP 404 at pinned commit
dev/working-source/issuer/LicenseIssuer.cs | 8632 | 59a5bc1a0aac3813d93e52dbfd2b9935f1e1da2f8bc3842964d61d14086ed105 | 2337ef5a13f6e93dbc46237e787f997e3d8d4803 | MISMATCH
dev/working-source/Build.ps1 | 795 | 21b0d67adf8b7c757f543cda3331914558ac57a3c97e90371669b42fe89a5ccf | d2351c6b9febd82ff7dfe84c3a479a7b109d6083 | MATCH
dev/working-source/app.manifest | 551 | 09f56770a07703b9fbfe9dc3a02d26c35a0900a2365154163e41fc70343abbcf | b82e1d8f91abb39363ab718dd2a38539ff5738ee | MATCH
dev/working-source/README.txt | 1660 | ce1c596c5fb60d90883b10232d63495f521e362547c0e940c3ef97d13b404d01 | a4f3c73b322b0d062acabdb31736fddde0d53f6c | MATCH

Issuer expected 9070 bytes and SHA-256 0129f00b1838ee69f6f675b5a75a57f0efa5d67f90f2180df0814d3c2e0858ad; actual is 438 bytes shorter. Cause unknown. Finding register expected 6538 bytes and SHA-256 7e107a1cebaec9b618711f515824b757307cb460bb1015fa5247e21cd0501ca0. Do not infer deletion from HTTP 404.

Execution environment: Linux x86_64; no Windows laptop shell, PowerShell or Wine available in this session. Laptop preservation, reference fingerprint, build, self-test, T-31, T-23..T-45, D-11..D-13 and D-01/D-08/D-09/D-10 all NOT RUN. T-31 is not a measured failure; it remains an unexecuted hard gate. No Plan B revision initiated. No operative writes, system changes, production key creation, spending or release. Pack requires in-the-moment Calvin approval for fixture changes; unattended execution cannot waive that requirement.

Muse: independently verify and reconcile issuer pin and finding-register availability; preserve immutable candidate history; publish an authoritative corrected handoff or replacement pinned head as appropriate. Do not silently amend hashes. Windows-side execution must restart at Step 0 after reconciliation; preserve rev 3 and baseline, compare exact reference fingerprint, then self-test and T-31 before remaining acceptance tests. Unapproved fixtures NOT RUN. No release authorization.
