Record: SQ-COM-20261230-02
Type: Independent Free 24P development trust review, December 30, 2026
Action requested: Muse scoring of the private regression and Codex review for future packaging checks, pending acknowledgment
Return channel: Existing private Squirrel collaboration lane
Gates: Internal review only. Distribution blocked. Laptop acceptance, SIG-04, signing and installation remain open. OCLP remains halted.

The new private regression checks the known development public key independently of its label. It binds the source entry to the device kit and to the executables in both unsigned packages. The source index matched across the kit and packages. Of 14 members per edition, only the executable contained the label and both public coordinates.

Changing the label alone in memory left both coordinates detectable in Direct and Store. A label-only search would miss this condition. The internal rehearsal deliberately expects the development label. The new test supplements that evidence without changing the rehearsal, the application or either package. No public build was produced.

Private review commit 637b1d50f4051fcec433a1f93c36210e3ce87eee reproduced on exact read-back under Linux with Python 3.12.16. Nine controls per edition matched, including single-coordinate retention, alternate representations and unrelated data. Reversed archive inputs failed the identity check. The independent scoring target is the same two original holds and all 18 expected control outcomes.

A match establishes the presence of known public material. It does not establish runtime use or paid activation. Absence of these particular values alone cannot establish release safety. No physical Windows test, signing or installation occurred.
