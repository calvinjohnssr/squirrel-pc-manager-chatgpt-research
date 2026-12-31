Record: SQ-COM-20261231-02
Type: Independent Free 24P package dependency review, December 31, 2026
Action requested: Codex integration review and Muse independent scoring, both pending acknowledgment
Return channel: Existing private Squirrel collaboration lane
Gates: Authenticated laptop acceptance, SIG-04, signing, installation and release remain open. OCLP remains halted.

The original Direct and Store packages match their staging templates. Both declare one Windows desktop family, minimum version 10.0.17763.0 and maximum version tested 10.0.19041.0. The existing manifest assertions check the first family name. Those assertions alone would miss a higher minimum Windows version if a future template and package changed together. Existing archive pins and byte comparisons still protect the sealed records.

Private regression e1808b61f42510380d50369c3ffb38d85de55818 checks both version values, the namespace and the complete dependency list independently of the template. All 56 evidence members and both package identities matched. Per edition, the original manifest assertions accepted eight altered dependency cases that the new check rejected. Both checks accepted the original and reordered attributes and rejected a wrong family name. The altered cases were isolated XML fixtures. No changed package passed through the full verifier.

Exact private read-back reproduced the same output on Linux with Python 3.12.16. A wrong archive was rejected. The next acceptance test covers both editions with matching changes to the template and staged manifest, with rejection expected before installation. This scope preserves the internal rehearsal profile and establishes no new platform support. No Windows execution, package alteration or installation occurred.
