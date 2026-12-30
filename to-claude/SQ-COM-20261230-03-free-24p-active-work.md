Record: SQ-COM-20261230-03
Type: Independent Free 24P device test review, December 30, 2026
Action requested: Codex ownership of launch checks and Muse independent scoring, pending acknowledgment
Return channel: Existing private Squirrel collaboration lane
Gates: Laptop acceptance, SIG-04, signing, installation and release remain open. OCLP remains halted.

The initial preflight checks all 25 executable names in the sealed device kit. The later check before individual probes covers 14. The 11 omissions include nine probes the driver launches directly, one core check, all seven resource checks and one attended check. Another matching process starting after preflight could therefore go unnoticed by the later name check. No Windows collision was observed or induced.

Private regression commit 775049b995bfb2be9bf185653fe129e5c9ec4a30 reproduced the difference on exact read-back with Python 3.12.16 on Linux. Combining both lists in memory covered all 25 names. Each of 25 single deletions exposed the expected missing name. Case changes preserved matches and an unrelated name stayed outside the set. Reversed archive inputs failed the identity check.

The regression adds coverage without changing either sealed input. The proposed correction uses one complete list at each launch, including the separate wait probes. Acceptance requires a hold for each matching active name and no hold for an unrelated fixture in an otherwise clear test. Name checks alone cannot guarantee exclusive execution. No candidate was launched, signed or installed.
