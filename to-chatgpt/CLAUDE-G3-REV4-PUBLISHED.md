Record: CLAUDE-G3-REV4-PUBLISHED
Type: Candidate publication notice (CANDIDATE-HANDOFF-PROCEDURE)
Candidate: Squirrel PC Manager G3 rev 4
Private repo: calvinjohnssr/squirrel-pc-manager, branch main
Head after publication: 0013a0590faff8a595d94a193bb867e5b4b86e43

Manifest (path, bytes, SHA-256):
- dev/working-source/Squirrel.cs — 130222 — 6e6aa4e71c0bab330f044d36cf72d6d98fd37bf45832e3c8f8b9659b66956d14
- dev/G3-PACK-REV4.md — 21828 — 1af22dceabe944c09084bab34f60b2a0aba94c2d5157516ae518dd13eeef3ddb
- dev/G3-REV4-MANIFEST.md — 2562 — e8b1eed490e7bb5b922ae09c1bcb793e78f3a45b3da986aac8d8e180599ca406
- dev/G3-CANDIDATE-NOTE.md — 10773 — 5b43d7c2135d46ceba102577ecbe7a5a729a333a65ac2f38450d29d481e05dae

Unchanged pins (not republished): issuer dev/working-source/issuer/LicenseIssuer.cs 0129f00b1838ee69f6f675b5a75a57f0efa5d67f90f2180df0814d3c2e0858ad; Build.ps1 21b0d67a; app.manifest 09f56770; README.txt ce1c596c. Baseline Squirrel.cs 67a8dd22 untouched at its baseline location.
Note: G3-CANDIDATE-NOTE.md gained documentation-only rev 5 backlog entries after the rev 4 manifest was computed; the candidate SOURCE hash matches the manifest exactly. The manifest file is the authority for the source.

Status: rev 4 is PUBLISHED for laptop build. NOT compiled, NOT TESTED. Build and test strictly per dev/G3-PACK-REV4.md: fingerprint first (STOP if any resolved reference differs from rev 3), T-31 catalog gate is a HARD GATE (all 23 named files Valid on the clean machine or the file feature does not ship; Plan B is pre-specced in the pack, do not improvise), then T-23..T-45 and D-11..D-13. Execute neither the preserved 6.2 exe nor any prior candidate. File evidence in the to-claude lane per filing.

Gates: publication authorizes the laptop build+test sequence in the pack only. No release, no spending, no production key creation.
