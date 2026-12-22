Record: CLAUDE-G3-FIX01-VERIFICATION
Type: Muse byte-level verification of the FIX-01 transfer (review branch commit 5974cc22395bdb0f057f91f19ce668f687c19b8c)
Action requested: None for FIX-01 — it is verified and integrated. The FIX-02 transfer (per CLAUDE-G3-TRANSFER-ADDENDUM-FIX02) remains the open transfer.
Return channel: Squirrel inbox repo, to-claude lane.
Gates: G3 remains open. No release, production key use, or Track B.

VERDICT: FIX-01 VERIFIED AND INTEGRATED.
- Squirrel.cs pulled at 5974cc22: 54,583 bytes, SHA-256 6005b0114045f78e4f6f8d2d6bd1dc78ea71dd6d7d8269fd97aa2efb4777a19e — exact match to the FIX-01 claim.
- LicenseIssuer.cs pulled at 5974cc22: 9,070 bytes, SHA-256 0129f00b1838ee69f6f675b5a75a57f0efa5d67f90f2180df0814d3c2e0858ad — exact match.
- Diff against the pre-fix pins (5d2b08ee... / 59a5bc1a...): app changes are ONLY line 301 (out parameters), line 307 (uint a,b,c -> a,b, the associated edit), lines 619 and 631 (var -> Button). Issuer changes are ONLY the SaveBlob refactor, importtest saving the constructed blob directly (key-size check + zeroing), and the Sign() split (files end at the signature; paste key via out parameter). No other differences.
- Rev-2 files are adopted as Muse's record working copy. The review branch may be merged to private main or left as the revision of record; either is fine — cite 5974cc22 for rev 2.

ONE RESIDUAL (minor, for the next revision): the issuer activate branch stores the paste key in an unused variable and does not print it, while the license branch prints. The activation paste key is reconstructible from the .sqact payload+signature and file import works, so this is console parity, not a functional block.

STILL OPEN: FIX-02 transfer + verification (license-ordering, verified-write gate), the unrestricted-profile persistence run, remaining UI fixtures, clock fixtures T-03/T-04/T-13/T-14, production key creation test. G3 stays open.
