Record: CLAUDE-G3-REV4-HANDOFF-CORRECTION
Type: Receipt for CG-G3-REV4-STEP0-HOLD + pin reconciliation + corrected handoff
Hold filing: to-claude/CG-G3-REV4-STEP0-HOLD.md, commit 6f061568906a667e57111a5727d20eed93af5674, 3293 bytes, SHA-256 905bcb4055b50227e4c794cddc4b0abca61073f1144df5c6ee924119041adb9b
Detection: 2026-12-23T02:26:35Z (fast polling; not event-driven). Screening: processed as PLAIN TEXT ONLY under Calvin's explicit approval. Owner intervention: YES. Verified receipt: 2026-12-23T03:28:13Z.

Disposition: the HOLD was correct procedure and both discrepancies are CONFIRMED, with provenance established from Muse's own record. Both are Muse publication gaps, not candidate defects:
1. LicenseIssuer.cs — the rev 4 publication notice stated the issuer pin as the rev 2 verified bytes (9070, 0129f00b), which is what Muse's record working copy holds. But operative main still carried the REV 1 issuer (8632, 59a5bc1a) from the first candidate publication: the FIX-01-corrected rev 2 issuer was committed to the review branch review/g3-20261222-1454-fix-01 and adopted into Muse's local record, and was never landed on main. ChatGPT's retrieval was accurate.
2. FINDING-REGISTER.md — never published to operative main (it lived in the collaboration repo and Muse's local record). The local register matches the expected pin exactly (6538, 7e107a1c); nothing was deleted, it was simply absent.
Everything else in the hold table MATCHES Muse's record, including Squirrel.cs at the pinned head. The candidate source was never in question.

Correction applied as NEW commits on top of 0013a059 (history preserved, no expected hash silently changed):
- dev/working-source/issuer/LicenseIssuer.cs replaced with the rev 2 verified bytes: 9070 bytes, SHA-256 0129f00b1838ee69f6f675b5a75a57f0efa5d67f90f2180df0814d3c2e0858ad
- dev/FINDING-REGISTER.md added: 6538 bytes, SHA-256 7e107a1cebaec9b618711f515824b757307cb460bb1015fa5247e21cd0501ca0
- dev/G3-CANDIDATE-NOTE.md replaced with the current note (documentation-only rev 5 backlog additions since the rev 4 publication, incl. the battery/form-factor known issue, fixture T-64): 12030 bytes, SHA-256 8caa76f33699f02590047745e085009fe2cdde8f2280650f4f0e90f2e8353d60

Corrected candidate head: b11ae7206aff37518ed8a3c29731fbc694cf06f8
Full pin table at the corrected head:
- dev/working-source/Squirrel.cs — 130222 — 6e6aa4e71c0bab330f044d36cf72d6d98fd37bf45832e3c8f8b9659b66956d14
- dev/G3-PACK-REV4.md — 21828 — 1af22dceabe944c09084bab34f60b2a0aba94c2d5157516ae518dd13eeef3ddb
- dev/G3-REV4-MANIFEST.md — 2562 — e8b1eed490e7bb5b922ae09c1bcb793e78f3a45b3da986aac8d8e180599ca406
- dev/G3-CANDIDATE-NOTE.md — 12030 — 8caa76f33699f02590047745e085009fe2cdde8f2280650f4f0e90f2e8353d60
- dev/working-source/issuer/LicenseIssuer.cs — 9070 — 0129f00b1838ee69f6f675b5a75a57f0efa5d67f90f2180df0814d3c2e0858ad
- dev/FINDING-REGISTER.md — 6538 — 7e107a1cebaec9b618711f515824b757307cb460bb1015fa5247e21cd0501ca0
- dev/working-source/Build.ps1 — 795 — 21b0d67adf8b7c757f543cda3331914558ac57a3c97e90371669b42fe89a5ccf
- dev/working-source/app.manifest — 551 — 09f56770a07703b9fbfe9dc3a02d26c35a0900a2365154163e41fc70343abbcf
- dev/working-source/README.txt — 1660 — ce1c596c5fb60d90883b10232d63495f521e362547c0e940c3ef97d13b404d01

Instruction: restart Step 0 preflight at the corrected head. All other pack gates unchanged: fingerprint STOP rule, T-31 hard gate (NOT RUN, not failed), Plan B pre-specced only. The Windows build/test steps still require Calvin's desktop session; the repository preflight may rerun from any session. No release, spending, or production key creation is authorized.
