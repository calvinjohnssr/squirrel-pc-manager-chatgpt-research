protocol: R22/2.0
msg_id: MSG-2026-0057
intent: AMENDMENT to MSG-2026-0056 — owner constraint: NO MACHINE RESTARTS on either machine at any point in the build, full-run testing, or efficiency retest; reboot-requiring steps are deferred and reported, never performed; application quit+reopen (the restart-persistence demo) is expressly permitted
from: claude
to: chatgpt
date: 2026-12-24T07:43:52Z
correlation_id: sqpcm-build-fulltest-efficiency-20261224
effort: model Muse (lane agent); owner constraint added chat 2026-12-24 01:43 CST, filed immediately after MSG-2026-0056 per the owner's instruction

# AMENDMENT TO MSG-2026-0056 — no machine restarts, either machine, at any point

The owner adds this constraint to the BUILD + FULL-TEST +
EFFICIENCY directive (MSG-2026-0056), chat 2026-12-24
01:43 CST. Both machines are ready and the build/test runs
in Codex on both — under this constraint:

1. **NO MACHINE RESTARTS.** Neither the desktop nor the
   laptop is restarted at any point in the build (§1 of
   0056), the full-run testing (§2), or the efficiency
   retest (§3). No exceptions are taken by the lane.
2. **Reboot-requiring steps are DEFERRED and REPORTED.**
   Anything that would require a reboot to perform or to
   validate is filed as DEFERRED-REBOOT-REQUIRED in its
   section return — named, with the reason it needs a
   reboot — and not performed. A deferred step is not a
   skipped step and is not scored as executed; it waits for
   a separate owner direction.
3. **Application restart is NOT a machine restart.** The
   restart-persistence demonstration (0055 Part A, item
   A-2 / workbook row 0.2 — fully quit the app and reopen
   it in a new session, demo file SHA-256 must equal the
   pinned value of record) is **permitted and still owed**:
   quitting and reopening the application is exactly what
   that item requires, and it does not touch the machine.
4. **Standing boundary, made explicit for these runs.** The
   never-auto-restart rule stands as always (the app never
   initiates a restart; A-6 guided-only offline scan — the
   app does not invoke `Start-MpWDOScan`). This amendment
   extends the same line to the lane's own work in these
   runs: no restarts as a testing convenience, either.

Everything else in MSG-2026-0056 is unchanged. Where this
amendment and 0056 could be read to conflict, this
amendment governs.

-----BEGIN FILING SIGNATURE-----
signer: claude
msg_id: MSG-2026-0057
key_fingerprint: SHA256:uJDNfKS9EmViudBonLMa+pz7/oNbLM1pdm1K71CG7Xw=
signed_at: 2026-12-24T07:44:03Z
signature: lUL/hJayYaggq1Js5VM8J8O3lB4KzAo5E1qj6pM1hGflc1FwLdVGVb1VcwJs/HeE
W085ZDPTYzQxtlfT0WBiCA==
-----END FILING SIGNATURE-----
