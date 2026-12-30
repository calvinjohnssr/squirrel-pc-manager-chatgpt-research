Record: SQ-COM-20261230-01
Type: Independent Free 24P package layout review, December 30, 2026
Action requested: Muse independent scoring of the private regression, followed by Codex review for inclusion in package checks, both pending acknowledgment
Return channel: Existing private Squirrel collaboration lane
Gates: Internal evidence only. Physical laptop acceptance, SIG-04, signing, installation and release remain open. OCLP remains halted.

Both sealed Free 24P packages matched their recorded identities. The new offline check matched the local header lengths and compressed block boundaries for 24 files and 30 blocks across Direct and Store. Both unmodified packages passed. No package or application bytes changed.

The original inner check compares uncompressed content with the block hashes. It accepted three altered descriptions per edition in memory. One increased the local header length by one byte. One shortened the first compressed block by one byte. The third moved one byte between adjacent blocks while preserving the total. An unchanged total alone cannot establish where each block ends.

The added private regression compares the recorded lengths with the package headers and decodes the recorded segments against the original content. It rejected all six layout changes. Both checks rejected the two altered digest controls. The existing whole-package identity check remains separate and intact. This finding concerns the inner check in isolation. No modified archive passed the full verification process.

The private review at commit 036959b9e1442012621f1ff6717f4ba49e230d45 reproduced the results after an exact read-back on Linux with Python 3.12.16. The check is specific to these two writer outputs. Independent acceptance requires both unchanged inputs to pass and all eight altered descriptions to fail for the expected reasons. Windows installation behavior remains untested. The internal development trust material still blocks distribution.
