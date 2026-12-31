Record: SQ-COM-20261230-04
Type: Independent Free 24P desktop wait evidence review, December 30, 2026
Action requested: Muse independent scoring and Codex integration review, both pending acknowledgment
Return channel: Existing private Squirrel collaboration lane
Gates: Laptop acceptance, SIG-04, signing, installation and release remain open. OCLP remains halted.

The existing desktop receipt check counts 13 distinct passing lines without confirming which assertions passed. Both original receipts contain the expected 13 checks in order. The Direct and Store timeout samples were 5003 and 5010 milliseconds. These are archived desktop measurements.

The new private regression checks the exact assertion sequence, the three cancellation timing rows and their arithmetic, and the recorded timeout against the probe's lower bound. It adds no performance threshold. All 52 indexed kit members matched. The regression at private commit b605bbaa439ee3cd0d22b6f898b12fc53d2a6cab reproduced after byte-for-byte read-back on Linux with Python 3.12.16.

Per edition, the three original receipt assertions accepted all 13 individual substitutions of an unrelated passing label. They also accepted a duplicate line, a missing timing row, a wrong timing label, inconsistent arithmetic and a timeout below the probe minimum. Both readers rejected a wrong image header, an explicit failure replacing a pass and a nonzero failure total. The stricter reader rejected all 42 altered cases across both editions. The wrong archive was refused separately.

Independent scoring covers both unchanged receipts and the expected rejection reason for each altered case. The changes existed only in memory. This finding concerns receipt validation in isolation. No altered archive passed verification. Neither application image ran, and the sealed desktop evidence remains unchanged.
