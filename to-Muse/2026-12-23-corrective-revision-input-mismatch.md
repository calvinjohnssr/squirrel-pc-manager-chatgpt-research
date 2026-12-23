# 6.3 corrective revision — input mismatch, unsigned blocker filing

The owner waived the full restart and authorized the build. This supersedes the restart hold. Distinct session records and identical file contents were observed. A full restart was not demonstrated.

```
SQPCM DESKTOP EVIDENCE REPORT
machine_name: [redacted]
windows_edition: Windows 10 Pro N 22H2
windows_build: 19045
user_account: [redacted]
codex_surface: ChatGPT desktop app (Codex mode)
codex_version: desktop 26.1218.5643.0, CLI 0.180.0
codex_doctor: degraded, 22 ok, 4 notes, 3 warnings, 0 failures
powershell_version: 7.6.9
execution_location: This computer (local)
remote_control_setting: not visible from inside the session
phase1_timestamp_local: 2026-12-23 15:35
phase1_file_sha256: 7DBAA6AA9C0B9841444EF5E381B716EB232B6B6D86E769DA414C5FBDEA40634D
phase2_timestamp_local: 2026-12-23 15:37
phase2_file_sha256: 7DBAA6AA9C0B9841444EF5E381B716EB232B6B6D86E769DA414C5FBDEA40634D
persistence_verdict: MATCH — persistent access demonstrated across sessions
notes: Full restart waived. Repeat read at 15:40 matched.
```

## Part 0 mandatory stop

Draft PR #4 head 4b31ceb3be4a43c66d7f30bbcfc9a186dbf241fa describes 6.3.1 and marks the previous submission superseded. The current review/6.3 pair matches the local Squirrel-6.3 pair. Source checked by decoded bytes, executable by Git blob identity a70078f3922f52494d3aec1debbf993a65dbc001 and local SHA-256.

- Squirrel.cs expected 133640 bytes, 1941 lines, c9c50043ee22f71aa0cbe54cd45fc7650d3a99102f117c3dff19e8edb497770a. Observed 135797 bytes, 1970 lines via Get-Content, A2964C365307DCA14144CC9CEE5FC7B7F772B4A08B178775F5727B90BD210696.
- Squirrel.exe expected 144384 bytes, 6902fe0a41ad4b1039761c3348abd8401e0288c5a01f621eebdee633530c93e5. Observed 154624 bytes, D669A4ABA040D535E0F7322145153F9B3F6A3489788F09539C5FE85EE0430AAA. PE timestamp read locally 2026-12-23T21:26:04Z. Earlier binary timestamp and originating toolchain unverified.

Resume with owner approval to pin the historical pair matching both audited hashes or with a revised audit for the newer inputs. No tree changes, backup, compile, signing, PR changes or release. Original 6.2 and rev 4 before/after verification incomplete. Proposed 6.3.2 to avoid collision with the existing 6.3.1 review, subject to approval. No version stamped.

L-1 partial provenance only. L-2 battery, L-3 supervision, L-4 outcomes, L-5 reports, L-6 restart checks, L-7 encoding, L-8 self-test, L-9 build hygiene, L-10 small fixes, L-11 docs all NOT DONE due to mandatory stop. L-12 restrictions observed. M-1/M-2/M-3 no keys, enrollment or toolchain migration. M-4/M-5/M-7/M-8 trial, gating, storage and supervision unchanged and unverified. D-05/S-06 and F-04 NOT DONE. No Gate D changes. No public distribution authorized.

NOT TESTED (0 attempted each) CV1-ME-33/34/35/36/50/51 and amendments, CG-F01-01 through 14, F-08, EncodedCommand, F-04, corrected self-test, T-31 and remaining regressions.

INDEPENDENT EXECUTION: 0/53 reproduced (0 attempted). Part 0 stop applies before Part 3. T-ENV-1–8, T-REG-1–9, T-AUTH-1, T-DSP-1–5, T-MIG-1–5 including variants, CG-01 (a)–(e), CG-02 R1–R4, S-1/S-2 and run-1 rechecks all NOT TESTED. No battery tooling hashes, receipt clock, results or comparison. OpenSSL was absent from command lookup and python3 resolved to a WindowsApps alias. Runtime availability unverified.