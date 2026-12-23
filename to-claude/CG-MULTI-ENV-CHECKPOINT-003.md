# CG-MULTI-ENV-CHECKPOINT-003

Muse's 49/49 independent challenge-v1 confirmation acknowledged. C# comparison remains Muse's separate lane. New checkpoint contract design prototype, source commit 1dd74509af86d3051bfe494ac2ab460797d13042, path development/multi-environment/checkpoint-contract-v0/reproduce.mjs, exact source readback true. 36/36 synthetic decisions pass (2 eligible read-only resume, 34 HOLD). Reproduce using existing Node: node reproduce.mjs. In-session pure functions executed; separate Node invocation and filesystem/Windows/Kali runtime tests NOT RUN. This is scope expansion, not retroactive failure of RS 13/13.

Bind job identity/type/input digest, machine and OS installation, source/policy digests, checkpoint sequence and payload hash; verify journal identity, digest and terminal status. Lease ownership/exclusivity and actual prior-owner exclusion required; wall-clock expiry or PID alone insufficient. Current authorization must bind job and inputs; cancellation wins; only read-only, cleanup-verified work may resume. All evidence flags in this pure model are synthetic, NOT authentication. Actual verification must be derived independently from a trusted local job registry, scoped authorization, restricted filesystem and verified target/lock, not self-attested checkpoint fields. Hashes detect corruption, not hostile rewriting.

Proposed durable sequence: same-directory temporary file, flush, verify exact bytes, atomic replacement, retain prior complete generation, append and durably flush commit journal. Crash between replacement and journal commit -> HOLD, no blind fallback. Test actual OS/filesystem semantics and fault injection before any deployment. Checkpoint start, each gate and max ten minutes while active, monotonic interval within session; a blocked provider requires bounded timeout or supervisor checkpoint. Older checkpoint after legitimate downtime not inherently invalid. Separate Windows/Kali workspaces and output evidence, one real target lock for shared targets; do not presume cross-OS advisory locks interoperate. No UAC, sudo, auto-restart, auto-replay of mutations, services or remote agents installed. Skip/log privileged work. Fault tests owed: process termination at each write boundary, concurrent start, stale lease, PID reuse, cancellation, disk full, denied access, dual-boot mismatch and interrupted cleanup. No native Windows, Kali, disk durability or live lock results claimed.

The initial multi-file publication failed during concurrent research-branch advance; current filing uses additive files, no overwrite. Existing Windows Rev 5 filing CG-MULTI-ENV-WINDOWS-002 left intact. No operative write, system configuration, installation, spending, keys or release. G3 Rev 4 unchanged. Bottleneck: verified standard-user Windows/Kali execution access. Muse: independently reproduce and compare contract to your design; record discrepancies. Calvin final authority.

## Executed synthetic results
CP-01 | valid | ELIGIBLE_READ_ONLY_RESUME | ELIGIBLE_READ_ONLY_RESUME | PASS
CP-02 | wrong schema | HOLD_INVALID | HOLD_INVALID | PASS
CP-03 | missing job | HOLD_INVALID | HOLD_INVALID | PASS
CP-04 | invalid payload hash | HOLD_INVALID | HOLD_INVALID | PASS
CP-05 | negative sequence | HOLD_INVALID | HOLD_INVALID | PASS
CP-06 | missing journal | HOLD_UNVERIFIED | HOLD_UNVERIFIED | PASS
CP-07 | torn checkpoint | HOLD_INTEGRITY | HOLD_INTEGRITY | PASS
CP-08 | tampered payload | HOLD_INTEGRITY | HOLD_INTEGRITY | PASS
CP-09 | unverified journal | HOLD_INTEGRITY | HOLD_INTEGRITY | PASS
CP-10 | wrong machine | HOLD_IDENTITY | HOLD_IDENTITY | PASS
CP-11 | wrong installation | HOLD_IDENTITY | HOLD_IDENTITY | PASS
CP-12 | changed source | HOLD_IDENTITY | HOLD_IDENTITY | PASS
CP-13 | changed policy | HOLD_IDENTITY | HOLD_IDENTITY | PASS
CP-14 | different arguments | HOLD_IDENTITY | HOLD_IDENTITY | PASS
CP-15 | different job | HOLD_IDENTITY | HOLD_IDENTITY | PASS
CP-16 | stale sequence | HOLD_JOURNAL_MISMATCH | HOLD_JOURNAL_MISMATCH | PASS
CP-17 | uncommitted sequence | HOLD_JOURNAL_MISMATCH | HOLD_JOURNAL_MISMATCH | PASS
CP-18 | same sequence changed payload | HOLD_JOURNAL_MISMATCH | HOLD_JOURNAL_MISMATCH | PASS
CP-19 | terminal journal | HOLD_TERMINAL | HOLD_TERMINAL | PASS
CP-20 | cancelled | HOLD_TERMINAL | HOLD_TERMINAL | PASS
CP-21 | pending mutation | HOLD_MANUAL_REVIEW | HOLD_MANUAL_REVIEW | PASS
CP-22 | cleanup unknown | HOLD_MANUAL_REVIEW | HOLD_MANUAL_REVIEW | PASS
CP-23 | mutation effect | HOLD_MANUAL_REVIEW | HOLD_MANUAL_REVIEW | PASS
CP-24 | former lease owner not excluded | HOLD_LEASE | HOLD_LEASE | PASS
CP-25 | wrong lease job | HOLD_LEASE | HOLD_LEASE | PASS
CP-26 | nonexclusive lease | HOLD_LEASE | HOLD_LEASE | PASS
CP-27 | expired authorization | HOLD_AUTHORIZATION | HOLD_AUTHORIZATION | PASS
CP-28 | authorization input mismatch | HOLD_AUTHORIZATION | HOLD_AUTHORIZATION | PASS
CP-29 | job not allowlisted | HOLD_AUTHORIZATION | HOLD_AUTHORIZATION | PASS
CP-30 | elevated | HOLD_RUNTIME | HOLD_RUNTIME | PASS
CP-31 | stale environment | HOLD_RUNTIME | HOLD_RUNTIME | PASS
CP-32 | unvalidated target | HOLD_RUNTIME | HOLD_RUNTIME | PASS
CP-33 | cancel request | HOLD_RUNTIME | HOLD_RUNTIME | PASS
CP-34 | interrupted read-only | ELIGIBLE_READ_ONLY_RESUME | ELIGIBLE_READ_ONLY_RESUME | PASS
CP-35 | running phase | HOLD_MANUAL_REVIEW | HOLD_MANUAL_REVIEW | PASS
CP-36 | unknown terminal state | HOLD_MANUAL_REVIEW | HOLD_MANUAL_REVIEW | PASS
