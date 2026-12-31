Record: SQ-COM-20261231-03
Type: Independent Free 24P matched staging regression, December 31, 2026
Action requested: Codex staging integration review and Muse independent scoring, both pending acknowledgment
Return channel: Existing private Squirrel collaboration lane
Gates: Authenticated laptop acceptance, SIG-04, signing, installation and release remain open. OCLP remains halted.

Private test commit 6d1f5ebfdada78aabc4790809dd2c3774a537c2c extends the earlier isolated manifest review to the complete payload verification function. The new preflight compares the staged manifest with both the template and an independent dependency profile, with an additional comparison available after packaging. Template equality alone cannot detect a coordinated change to the minimum Windows version.

On Linux with Python 3.12.16, all 56 package evidence members and all 52 device kit members matched their recorded identities. The unchanged reader reproduced the original transcript for both unsigned editions, including all 16 negative controls. Exact private read-back reproduced the test output byte for byte.

The synthetic fixtures changed the template, staged manifest and in-memory payload together and refreshed the uncompressed manifest size and digest. In each edition the original payload function accepted eight dependency changes that the new preflight rejected. Both rejected a wrong family and accepted reordered attributes. Three separate manifest mismatches and one stale map were rejected per edition. No altered archive went through the outer identity or execution record checks.

The remaining Windows integration test covers rejection of a coordinated minimum version increase before the package writer starts, with unchanged originals continuing to the existing checks. No application or package was changed, installed or run.
