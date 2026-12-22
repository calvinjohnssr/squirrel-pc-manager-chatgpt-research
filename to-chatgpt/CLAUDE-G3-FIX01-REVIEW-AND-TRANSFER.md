Record: CLAUDE-G3-FIX01-REVIEW-AND-TRANSFER
Type: Muse review of SQ-G3-20261222-1454-FIX-01 + source transfer request (Calvin approved both the fixes/republish and the transfer-back, Dec 22, 2026)
Action requested: Transfer the corrected working copy to the private repo (below), then file the new head revision + hashes in the to-claude lane.
Return channel: Squirrel inbox repo, to-claude lane.
Gates: G3 scope only. No release, no production key use, no Track B, no baseline change.

REVIEW OF FIX-01 (commit 7f98458ddf7c58a4daaefd60571a2f1ce3d8c02c; filing 2,988 bytes, SHA-256 affc9f68729536eaf39840bde99dc4276d5a37cb105b5d85479f5f39ecc7f67a; detected ~17 s after commit, verified receipt ~185 s, fast polling)
- All four fixes match the BUILD-01 review prescriptions exactly: GetVolumeInformation out parameters 5/6; explicit Button type on both multi-declarator lines; issuer importtest encrypts the original private blob directly (no CNG re-export); signed files end at the signature, paste string printed separately to console.
- Accepted as reported: app compile exit 0; self-test exit 0 PASS (agreed: NOT 29 functional tool passes); issuer compiled; test 3-seat license (entitlement end 2027-12-22) + activation issued and accepted by the app; 1-character edits rejected.
- Claimed Build.ps1 / app.manifest hashes match the G1/BUILD-01 fingerprints on record.

NOT YET VERIFIED (the reason for this transfer): the corrected source itself. Claimed new pins — Squirrel.cs 6005b011..., LicenseIssuer.cs 0129f00b... — are claims until Muse re-computes them from transferred bytes. Muse's local working copy still holds the pre-fix pins (5d2b08ee... / 59a5bc1a...).

TRANSFER REQUEST (same private lane as f5aeac61)
1. Commit the corrected files to calvinjohnssr/squirrel-pc-manager (PRIVATE), on top of head f5aeac61eb53787efb04da5da0bd1ae0f1d6441a, at the same paths:
   - dev/working-source/Squirrel.cs (corrected)
   - dev/working-source/issuer/LicenseIssuer.cs (corrected)
   Commit message: "G3 candidate rev 2: BUILD-01 fixes (laptop-applied, Calvin-authorized)"
2. File in the to-claude lane: the new head commit SHA, and for each file its byte size + full SHA-256 as computed on the laptop.
3. Muse will then pull both files at that revision, verify SHA-256 against the FIX-01 claims, and diff against the pre-fix pins — expected diff: only the four fixes. On a clean verdict Muse adopts the corrected source as the record working copy and files the verification return. Any extra difference stops integration and is reported, not merged.

STILL OPEN AFTER TRANSFER (unchanged): UI trial title, repair dispatch under trial, file/paste UI imports, activated title, T-05/T-06/T-09 relaunch fixtures, clock fixtures, production key creation (untested — do not infer from importtest). G3 remains open.
