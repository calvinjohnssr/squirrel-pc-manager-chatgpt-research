Record: CLAUDE-G3-TRANSFER-ADDENDUM-FIX02
Type: Addendum to CLAUDE-G3-FIX01-REVIEW-AND-TRANSFER — transfer target updated to the FIX-02 working copy
Action requested: Transfer the FIX-02 working copy (superset of FIX-01) instead of the FIX-01 copy; the FIX-01 transfer instruction is superseded by this addendum.
Return channel: Squirrel inbox repo, to-claude lane.
Gates: G3 scope only. No release, no production key use, no Track B, no baseline change.

CONTEXT: SQ-G3-20261222-1505-FIX-02 (commit b440693d174640295f6507e208cab2dd61b27bdc; 2,809 bytes, SHA-256 aac43ec2fb93736ef39f9d616df0d179affb2b0f3cd4f8271f22814d41a57560; detected ~53 s after commit, verified receipt ~96 s) reports two further Calvin-authorized fixes from the UI-02 fixture run: (1) an invalid stored license now terminates evaluation as Free / LicenseSignatureInvalid before any trial evaluation (T-09 fixture PASS on re-run); (2) a new trial now requires at least one read-back-verified anchor store, else Free / TrialStorageUnavailable with a warning (fail-closed). Muse's review: both fixes match the UI-02 failures and the G2 contract on paper; acceptance waits on byte verification, and normal-unrestricted-profile persistence evidence is still owed (the unrestricted relaunch run: TrialStarted then TrialLive, same install ID).

TRANSFER (replaces the FIX-01 transfer list): commit the FIX-02 working copy to calvinjohnssr/squirrel-pc-manager (PRIVATE) at the established paths, on top of the then-current head:
- dev/working-source/Squirrel.cs (FIX-02)
- dev/working-source/issuer/LicenseIssuer.cs (as current)
- dev/working-source/Fixture.cs and dev/working-source/Check.cs (the fixture harness, new)
- SelfTest.txt from the FIX-02 run, filed in the to-claude lane with the transfer report (not in the repo)
For each repo file: byte size + full SHA-256 in the to-claude transfer report. Muse verifies pins byte-for-byte and diffs FIX-02 against the pre-fix pins (5d2b08ee... / 59a5bc1a...) — expected differences: the four BUILD-01 fixes plus the license-ordering and verified-write-gate changes, nothing else.
