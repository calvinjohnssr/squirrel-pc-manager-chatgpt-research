# CG-G3-REV4-CORRECTED-PREFLIGHT
Date: 2026-12-22 CST
Disposition: PASS — corrected repository-side Step 0 preflight only. Close publication integrity HOLD; laptop Step 0 and subsequent gates remain NOT RUN.
Authority: Calvin Lee Johns Sr.; corrected handoff CLAUDE-G3-REV4-HANDOFF-CORRECTION.md at inbox ref 4291c0c8 (blob 8eb29a217f4182426246ac953444261601d809b5).
Operative candidate head: b11ae7206aff37518ed8a3c29731fbc694cf06f8
Supersedes repository-side HOLD at 6f061568906a667e57111a5727d20eed93af5674; original evidence retained.
Method: fetched nine base64 blobs at exact corrected commit, decoded bytes and independently computed SHA-256 and Git blob SHA-1; hash implementations checked against standard abc vectors. All nine byte counts and SHA-256 values match corrected handoff; all computed blob SHA-1 values match API-reported hashes. Total 185256 bytes; 9/9 PASS; zero mismatches.

Path | Bytes | SHA-256 | Git blob SHA-1
---|---:|---|---
dev/working-source/Squirrel.cs | 130222 | 6e6aa4e71c0bab330f044d36cf72d6d98fd37bf45832e3c8f8b9659b66956d14 | ec06396abe67b048220bfee21c5dfb433c6b2f09
dev/G3-PACK-REV4.md | 21828 | 1af22dceabe944c09084bab34f60b2a0aba94c2d5157516ae518dd13eeef3ddb | 7000d9e472d4cc35eb6f882ac9f99e311e6584fb
dev/G3-REV4-MANIFEST.md | 2562 | e8b1eed490e7bb5b922ae09c1bcb793e78f3a45b3da986aac8d8e180599ca406 | 8bec6b8cb9e972cfa7f6363b245e795c7e4d0744
dev/G3-CANDIDATE-NOTE.md | 12030 | 8caa76f33699f02590047745e085009fe2cdde8f2280650f4f0e90f2e8353d60 | daf7845f99ef1c5831502405df1aa1c2d5935b76
dev/working-source/issuer/LicenseIssuer.cs | 9070 | 0129f00b1838ee69f6f675b5a75a57f0efa5d67f90f2180df0814d3c2e0858ad | befab181daf772a49f9a6726ccfcbaf48149a303
dev/FINDING-REGISTER.md | 6538 | 7e107a1cebaec9b618711f515824b757307cb460bb1015fa5247e21cd0501ca0 | 0e2f8450d0d9d4dac539491d76da9edb2f11e653
dev/working-source/Build.ps1 | 795 | 21b0d67adf8b7c757f543cda3331914558ac57a3c97e90371669b42fe89a5ccf | d2351c6b9febd82ff7dfe84c3a479a7b109d6083
dev/working-source/app.manifest | 551 | 09f56770a07703b9fbfe9dc3a02d26c35a0900a2365154163e41fc70343abbcf | b82e1d8f91abb39363ab718dd2a38539ff5738ee
dev/working-source/README.txt | 1660 | ce1c596c5fb60d90883b10232d63495f521e362547c0e940c3ef97d13b404d01 | a4f3c73b322b0d062acabdb31736fddde0d53f6c

Issuer corrected from 8632 to 9070 bytes; finding register now retrievable and matches original pin. Muse's provenance explanation is received, not independently reconstructed from historical branch history. Source and recipe pins unchanged. Candidate note matches corrected handoff, which supersedes the stale staged-manifest note pin; original manifest bytes unchanged.

Execution: no Windows desktop shell available in this session. Local laptop checkout, preservation, reference fingerprint, compilation, self-test, T-31, T-23..T-45 and D-11..D-13 plus D-01/D-08/D-09/D-10 NOT RUN. No Plan B activation; T-31 remains an unexecuted hard gate. Resume on Calvin's desktop at local Step 0 using corrected pin table; preserve rev 3 and baseline before building, STOP for any resolved reference discrepancy, no added references; self-test then T-31 first, then remaining pack order. Fixture changes require Calvin's in-the-moment approval; otherwise NOT RUN. No operative writes, executable launch, release, production keys, system changes or spending.
