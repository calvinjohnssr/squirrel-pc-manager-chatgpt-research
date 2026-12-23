# Squirrel PC Manager — 6.3 corrective revision and independent execution

Unsigned internal evidence filing for Muse, 2026-12-23. This supersedes the desktop mismatch and restart holds for the historical build. Windows hostname and account are withheld from the public copy. No code, keys, local transcripts, user paths or binaries are attached.

## Part 1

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
notes: Prior session report recovered with permission. Full restart NOT DEMONSTRATED and explicitly waived. Four lines matched. Demo file unchanged.
```

## Part 2 — provenance and disposition

The desktop owner authorized retrieval of the historical audited source after the PR head mismatch. The separate revised audit at 41c940503caac8360a16691aa58d4053a66c3522 subsequently accepted 6.3.1. This historical build contains no 6.3.1 reliability delta. Do not confuse this build with a corrective pass on that newer pair.

- L-1 DONE to available evidence. Fetched review/6.3 from 7df3af417a095fe1492abac24dffc0f5cb2a5133. Source 133640 bytes / 1941 lines, SHA-256 C9C50043EE22F71AA0CBE54CD45FC7650D3A99102F117C3DFF19E8EDB497770A. Executable 144384 bytes, SHA-256 6902FE0A41AD4B1039761C3348ABD8401E0288C5A01F621EEBDEE633530C93E5. PE timestamp read directly 2026-12-23T15:37:18Z. Original machine and exact compiler not established. Historical recipe specifies Framework64 csc. Both files preserved outside the work tree before editing.
- New PE timestamp read directly 2026-12-23T21:59:24Z (15:59:24 CST). Local standard-user Windows build 19045, Framework64 v4.0.30319 Microsoft Visual C# compiler 4.8.9232.0, WinExe, x64, optimize+, app.manifest asInvoker, UTF-8. Exit 0. 173568 bytes. SHA-256 230D21937DBCCEA1225ABB809FE72A4B04DD5D0F3C6F0C4ED7AA789B278718DB. Authenticode NotSigned. INTERNAL ONLY. Do not publicly distribute.
- Preserved current 6.3.1 folder separately. Source A2964C365307DCA14144CC9CEE5FC7B7F772B4A08B178775F5727B90BD210696 and executable D669A4ABA040D535E0F7322145153F9B3F6A3489788F09539C5FE85EE0430AAA. Verified copied files against originals.
- Before and after hashes on read-only snapshots of operative source/Squirrel.cs 67A8DD2271FAE1C9783ED609406486E2E927045BA2D3F0F755E319C9FA840C3F and dev/working-source/Squirrel.cs 6E6AA4E71C0BAB330F044D36CF72D6D98FD37BF45832E3C8F8B9659B66956D14 were identical. No shipping file changed.
- L-2 DONE in code. Production PostBoot uses GetSystemPowerStatus and battery interface queries, WMI chassis evidence and published EnvironmentModel.Compose. The adapted C# runner calls Engine.RenderPower for direct power cases, asserts visible fields, and retains model checks for classification and composition. 176/176 assertions including nine on six named CV1 cases. The operative FLG-02/03 fixtures display a percentage at flag zero with sole direct evidence. A-13 gaps are unreadable. Native desktop observed no system battery. No physical UPS test.
- L-3 and M-5/M-8 implemented in first wave. Three elevated tools require Pro access. Worker monitors every 150 ms, five-minute restore limit and 30-minute servicing limit. PID, timeout, exit, close and detachment are reported. No servicing child termination. 14/14 local SUP checks below. These are independently written tests. CG-F01-01 through CG-F01-14 NOT TESTED as adopted fixtures. Only the register reference was located. No elevation requested.
- L-4 DONE. ReadStatus tracks native outcomes. Both all-unavailable and partial controls passed. Live postboot and removal reads reported partial.
- L-5/M-7 implemented. Full reports in %LocalAppData%/Squirrel/Reports, RecoveryReports sibling fallback. Reports dialog describes contents and offers redaction. Bot, Registry and Storage were run. Known Run-path, IPv4, IPv6 and tail markers were injected into the in-memory report, without editing the registry. Five local-present/share-absent checks passed and were independently rechecked on disk. A live seeded Run value and established test endpoint were NOT TESTED.
- L-6 DONE within disclosed scope. User/common exact-name Startup shortcuts only. Both outcomes printed. RDP policy precedence with listener caveat, companion value presence and ForceAutoLogon, LSA unknown, no password data read. Pending rename name presence and fast startup, servicing false-positive warning. No policy changes or reboot.
- L-7 DONE. Both helpers use UTF-16LE EncodedCommand. All 32 jobs plus quoted Unicode control round-trip. Initial smoke failed App inventory at exit 0 because progress-only CLIXML appeared on stderr. Text output and progress suppression fixed it. Errors remain visible.
- L-8 DONE. Embedded smoke exit 0 on rerun. Exercised Post-restart review (partial), Network health, CPU by process, Removal progress (partial), App inventory. Form/filter, logging, cancellation, payload, identity storage and unconfigured send checks ran. No blanket verdict. Unexercised in this smoke: Quick check, Network settings, Network DNS repair, Storage review, Memory and power, Startup programs, Drivers and devices, Disk health, Defender status, Process signatures, Registry integrity, File integrity, Bot & persistence review, Folder permissions, Windows licensing, Update history, Verify system files, Check Windows image, Repair system files, Windows Security, Installed apps, Startup settings, Windows Update, Optional drivers, HP BIOS support, Activation, Storage settings. Separate harness coverage below.
- L-9/M-1/M-2/M-3 DONE. Development trust root test-2026 only. Unconfigured build warns UNSIGNED. Release refusal observed. Optional current-user signing checks status and fails closed. No configured signing tested, no certificates or production keys issued. Track A retained. Company, product, description, copyright and file metadata added. Version 6.3.0.0 retained. Proposal 6.3.2 avoids collision with the existing 6.3.1 review and denotes repairs, subject to owner approval and baseline reconciliation.
- L-10 DONE in source. AccessFlag fails soft. Machine identity loss surfaced in result and warning. Exit-zero disk warnings differentiated. Mode 2 handles disposed. Only owned reports folder searched for delimited removal tails. DNS flush uses a standard process. Real registry failures, degraded identity, DNS flushing and settings launches NOT TESTED.
- L-11 DONE. Inventory.md and Features.csv regenerated from this build, 32 jobs.
- L-12 observed. No shipping changes, product publication, merges, diagnostics relay, weakening, automatic deletion or restart. Only the requested redacted research report is public.
- M-4 unchanged trial policy. TrialLive and 3/3 storage mirrors observed. Days-left label retained with normal case. No clock manipulation or expiry simulation.
- D-05/S-06 implemented. Async payload building, per-dialog Defender task, fixed coverage reason codes, fail-loud audit. Synthetic path and IPv4 regression passed. Dialog responsiveness under prolonged stalls NOT TESTED.
- F-04 implemented against available register requirements. Restore point creation and independent matching description and new sequence required before repair. Failure, disabled/unavailable, low space and skipped creation refuse repair. Seven local RP controls below exercise simulated preflight returns and routing. No live checkpoint or repair. CG-F04-01 through CG-F04-19 NOT TESTED. dev/F04-RESTORE-POINT-FIXTURE-SPEC.md and dev/TEST-COMPARISON-F01-F04.md were unavailable on main. Supply adopted files for exact verification.
- T-31 first run 16/23. Native catalog hash context, Unicode marshalling and catalog trust structure corrected following Microsoft's WINTRUST_CATALOG_INFO and CryptCATAdminCalcHashFromFileHandle2 contracts. Final named set 23/23 including seven catalog signatures. Independent Windows signature check for notepad.exe returned Valid/Catalog. No independent clean-machine attestation.
- Local SUP first run failed 11–13 because initial window setup consumed the short stand-in lifetime. Next run failed 14 under the nine-second observation limit. Started the child after form setup and allowed 30 seconds to observe natural completion. Final run recorded exit 0. No real elevated child tested.

### Internal handoff file SHA-256

The portable archive uses a relative published runner path in Verify.ps1. Original workspace Verify.ps1 hash 4FE7171D4DE159C9FE36748C2C65EEF9CF6E52C8D645BECA277BCF57A0E780D8. Historical archive E408436CC7E3DBFF37DD0CF0C1F61137E7BA6E781EE487B5A53A361CDC1FB7A5.

```
Corrective.cs 9DCC1650319DDB6BC5C97822A830FB841995550B148D7B842651804FE8FC2C69
Devices.cs 67FF5CBB56E932BE046163A1CEB75249C45E7776085B4098314DE1FF7D91A097
EnvironmentModel.cs EA94B065348E1F898B04124C23176FB06306B41DC89578D1AE4ED270730E3916
PublishedRunner.cs 68E465D7CC4CB045C0F7CD53678A748EE6327E329839893E9470E07D3337EBCA
Runner.cs 8DCF4233AA9EF6440461006FDACD573468184B1C2F7EB870A955E840881298F5
Squirrel.cs FEE92AEE66A9DBCFF01C173FFCA284B1E135BA91B1CAD63B7D09BADF1AA8C5D0
Tests.cs CFB1A6B9591EE788008EC2D2F0A8C563B940B6B3587C9AB25F3C58EFC8FFB7A1
Build.ps1 262AB99255C4265227144599C783DF4ACB454B51E622905426A21BDF014CBC07
Inventory.ps1 FE001D02908D092D5A8FFF53CE2094E0713838B0A5581B8D806461CD33BA491C
Verify.ps1 0687B2BE203AB831F9F9E99938973CE294198E0976B65BA95CB47D2020E6AFC2
app.manifest 6796194A882B7E772EF2C9266CB9F7F7D6FB3AB9C222F04E7662DF36726B3CDD
Squirrel.exe 230D21937DBCCEA1225ABB809FE72A4B04DD5D0F3C6F0C4ED7AA789B278718DB
Features.csv F4E769C74CCC45FC8C06D9A256EE2A6A23040226E369AB3EFFE2AB792AFEC6B0
Inventory.md 4CE6259301CC2E8D64F6EBDAB2B90EB9140FD3D4D061FF3C56D1B5EBBFE844B7
```

### Local controls and named signatures

```
PASS SUP-01 all elevated jobs gated
PASS SUP-02 free refusal
PASS SUP-03 pro normal exit
PASS SUP-04 launch PID logged
PASS SUP-05 exit visible
PASS SUP-06 nonzero exit
PASS SUP-07 timeout
PASS SUP-08 survives timeout
PASS SUP-09 unknown outcome logged
PASS SUP-10 window closed
PASS SUP-11 cancellation bounded
PASS SUP-12 child still running
PASS SUP-13 detached state
Child completed: True exit 0
PASS SUP-14 natural child completion
PASS RP-01 low space refusal
PASS RP-exit-21 verified order/refusal
PASS RP-exit-22 verified order/refusal
PASS RP-exit-23 verified order/refusal
PASS RP-exit-9 verified order/refusal
PASS RP-exit-0 verified order/refusal
PASS RP-07 persistent classification
PASS DNS unelevated
PASS disk stderr
PASS native all failed
PASS native partial
EncodedCommand round trips verified for all jobs and quoted Unicode control
Local report input Bot & persistence review Completed
Local report input Registry integrity Completed
Local report input Storage review Readings collected
PASS F08-1 injected local present and share absent
PASS F08-2 injected local present and share absent
PASS F08-3 injected local present and share absent
PASS F08-4 injected local present and share absent
PASS F08-5 injected local present and share absent
PASS S06 reason mapped
PASS T31 smss.exe ValidEmbedded 
PASS T31 csrss.exe ValidEmbedded 
PASS T31 wininit.exe ValidEmbedded 
PASS T31 winlogon.exe ValidCatalog 
PASS T31 userinit.exe ValidCatalog 
PASS T31 lsass.exe ValidEmbedded 
PASS T31 services.exe ValidEmbedded 
PASS T31 svchost.exe ValidEmbedded 
PASS T31 spoolsv.exe ValidCatalog 
PASS T31 dllhost.exe ValidEmbedded 
PASS T31 rundll32.exe ValidCatalog 
PASS T31 conhost.exe ValidCatalog 
PASS T31 notepad.exe ValidCatalog 
PASS T31 wuaueng.dll ValidCatalog 
PASS T31 ntdll.dll ValidEmbedded 
PASS T31 kernel32.dll ValidEmbedded 
PASS T31 kernelbase.dll ValidEmbedded 
PASS T31 user32.dll ValidEmbedded 
PASS T31 advapi32.dll ValidEmbedded 
PASS T31 sechost.dll ValidEmbedded 
PASS T31 rpcrt4.dll ValidEmbedded 
PASS T31 msvcrt.dll ValidEmbedded 
PASS T31 explorer.exe ValidEmbedded
```

### Published C# cases, adapted power entry point

```
PASS ME-01 — laptop (expected laptop, actual laptop)
PASS ME-02 — desktop (expected desktop, actual desktop)
PASS ME-03 — server OS on portable hardware (expected server, actual server)
PASS ME-04 — DC distinguished (expected domain-controller, actual domain-controller)
PASS ME-05 — no chassis evidence (expected unknown, actual unknown)
PASS ME-06 — conflicting chassis (expected conflicting, actual conflicting)
PASS ME-07 — hypervisor not guest proof (expected unknown, actual unknown)
PASS ME-08 — known guest (expected guest, actual guest)
PASS ME-10 — batteryless laptop remains portable (expected laptop, actual laptop)
PASS ME-09 — desktop absence (expected absent, actual absent)
PASS ME-11 — desktop UPS (expected [ups], actual [ups])
PASS ME-12 — multiple sources (expected [internal, ups], actual [internal, ups])
PASS ME-13 — unknown battery type (expected [unknown], actual [unknown])
PASS ME-14 — 255 flag unknown (expected unknown, actual unknown)
PASS ME-15 — 255 percent not rendered (expected null, actual null)
PASS ME-16 — zero valid percentage (expected 0, actual 0)
PASS ME-17 — API failure ignores outputs (expected null, actual null)
PASS ME-18 — failed enumeration (expected unavailable, actual unavailable)
PASS ME-19 — empty vs unknown (expected absence-unconfirmed, actual absence-unconfirmed)
PASS ME-20 — provider conflict (expected conflicting, actual conflicting)
PASS ME-21 — other direction conflict (expected conflicting, actual conflicting)
PASS ME-30 — invalid percent rejected (expected null, actual null)
PASS ME-31 — partial enumeration not absence (expected unavailable, actual unavailable)
PASS ME-22 — server maintenance restricted (expected blocked, actual blocked)
PASS ME-23 — DC maintenance restricted (expected blocked, actual blocked)
PASS ME-24 — unknown capability (expected unknown, actual unknown)
PASS ME-25 — unsupported capability (expected unsupported, actual unsupported)
PASS ME-26 — read-only server diagnostic (expected read-only-eligible, actual read-only-eligible)
PASS ME-27 — client maintenance still approval gated (expected requires-separate-action-approval, actual requires-separate-action-approval)
PASS ME-28 — guest maintenance blocked (expected blocked, actual blocked)
PASS ME-29 — unknown operation fails closed (expected blocked, actual blocked)
PASS ME-32 — headless client restricted (expected blocked, actual blocked)
PASS CH17-01/status — policy denial, supported capability, server diagnostic — operative status (expected blocked, actual blocked)
PASS CH17-01/capability — policy denial, supported capability, server diagnostic — capability preserved (expected supported, actual supported)
PASS CH17-02/status — policy denial, unsupported capability, server diagnostic — operative status (expected blocked, actual blocked)
PASS CH17-02/capability — policy denial, unsupported capability, server diagnostic — capability preserved (expected unsupported, actual unsupported)
PASS CH17-03/status — policy denial, unknown capability, server maintenance (the CH-17 shape) — operative status (expected blocked, actual blocked)
PASS CH17-03/capability — policy denial, unknown capability, server maintenance (the CH-17 shape) — capability preserved (expected unknown, actual unknown)
PASS CH17-04/status — policy denial, supported capability, otherwise-eligible client maintenance — operative status (expected blocked, actual blocked)
PASS CH17-04/capability — policy denial, supported capability, otherwise-eligible client maintenance — capability preserved (expected supported, actual supported)
PASS CH17-05/status — policy denial, unknown capability, client diagnostic — operative status (expected blocked, actual blocked)
PASS CH17-05/capability — policy denial, unknown capability, client diagnostic — capability preserved (expected unknown, actual unknown)
PASS CH17-06/status — policy denial, unsupported capability, client maintenance — operative status (expected blocked, actual blocked)
PASS CH17-06/capability — policy denial, unsupported capability, client maintenance — capability preserved (expected unsupported, actual unsupported)
PASS CH17-CTL1/status — control, no policy denial (explicit), unknown capability, server maintenance — operative status (expected unknown, actual unknown)
PASS CH17-CTL1/capability — control, no policy denial (explicit), unknown capability, server maintenance — capability preserved (expected unknown, actual unknown)
PASS CH17-CTL2/status — control, no context at all, unknown capability, client diagnostic — operative status (expected unknown, actual unknown)
PASS CH17-CTL2/capability — control, no context at all, unknown capability, client diagnostic — capability preserved (expected unknown, actual unknown)
PASS CV1-ME-33/aggregate — UPS-only aggregatePercent suppressed (expected null, actual null)
PASS CV1-ME-33/ups — UPS-only charge labelled as UpsPercent (expected 95, actual 95)
PASS CV1-ME-34 — failed enumeration must not surface a percent (expected null, actual null)
PASS CV1-ME-35 — absence-unconfirmed must not surface a percent (expected null, actual null)
PASS CV1-ME-36 — flag 0 is present (documented middle state, A-5/PD-10) (expected present, actual present)
PASS CV1-ME-45 — null device entry does not throw (expected [unknown], actual [unknown])
PASS CV1-ME-50/aggregate — internal+UPS mixed aggregate not surfaced as plain percent (expected null, actual null)
PASS CV1-ME-50/ups — internal+UPS mixed aggregate not attributed to the UPS either (expected null, actual null)
PASS CV1-ME-51/aggregate — UPS device with unknown flag does not surface aggregate percent (expected null, actual null)
PASS CV1-ME-51/ups — UPS device with unknown flag does not surface UpsPercent either (A-3) (expected null, actual null)
PASS SQ08-INV-01/tokens — discarded contradictory label is preserved (expected [RACK], actual [RACK])
PASS SQ08-INV-01/chassis — surviving label still reported (expected desktop, actual desktop)
PASS SQ08-INV-01/maintenance — unresolved evidence caps maintenance at blocked (expected blocked, actual blocked)
PASS SQ08-INV-07/tokens — space-padded contradictory label is preserved (expected [ PORTABLE ], actual [ PORTABLE ])
PASS SQ08-INV-07/maintenance — spaced discarded label also caps maintenance (expected blocked, actual blocked)
PASS SQ08-INV-02/tokens — recognized pair records no unrecognized tokens (expected [], actual [])
PASS SQ08-INV-02/chassis — recognized pair still reads conflicting (expected conflicting, actual conflicting)
PASS SQ08-INV-02/maintenance — genuine conflict blocked as before (expected blocked, actual blocked)
PASS SQ08-INV-03/tokens — single unrecognized token preserved (expected [RACK], actual [RACK])
PASS SQ08-INV-03/chassis — single unrecognized token leaves chassis unknown (expected unknown, actual unknown)
PASS SQ08-INV-03/maintenance — single unrecognized token blocks maintenance (expected blocked, actual blocked)
PASS SQ08-INV-04/gui — headless evidence still reported alongside the token (expected unavailable, actual unavailable)
PASS SQ08-INV-04/maintenance — independent block undisturbed by the invariant (expected blocked, actual blocked)
PASS SQ08-INV-05/tokens — clean evidence records no unrecognized tokens (expected [], actual [])
PASS SQ08-INV-05/maintenance — approval path still reachable on clean evidence (expected requires-separate-action-approval, actual requires-separate-action-approval)
PASS SQ08-INV-06/diagnostic — diagnostic unaffected by unrecognized tokens (expected read-only-eligible, actual read-only-eligible)
PASS SQ08-INV-08/status — policy denial plus unrecognized token, otherwise-eligible client maintenance — operative status (expected blocked, actual blocked)
PASS SQ08-INV-08/capability — policy denial plus unrecognized token, otherwise-eligible client maintenance — capability preserved (expected supported, actual supported)
PASS FLG-01 — flag 0 reads present (PD-10) (expected present, actual present)
PASS FLG-02 — flag 0 + sole internal surfaces the aggregate (expected 50, actual 50)
PASS FLG-03 — flag 0 + sole UPS surfaces the labelled UpsPercent (A-3 gate, flag now present) (expected 95, actual 95)
PASS FLG-04 — flag 0 + sole UPS keeps the aggregate null (expected null, actual null)
PASS FLG-05a — flag 0 + mixed internal+UPS: aggregate still suppressed (expected null, actual null)
PASS FLG-05b — flag 0 + mixed internal+UPS: labelled field still suppressed (expected null, actual null)
PASS FLG-06a — flag 0 + empty enumeration reads conflicting (present flag, no devices) (expected conflicting, actual conflicting)
PASS FLG-06b — flag 0 + empty enumeration surfaces no aggregate (expected null, actual null)
PASS FLG-U16a — flag 16 (undocumented bits only) reads unknown (PD-11) (expected unknown, actual unknown)
PASS FLG-U16b — flag 16 + sole internal surfaces no aggregate (PD-11) (expected null, actual null)
PASS FLG-U16c — flag 16 + sole UPS surfaces no labelled percent (PD-11) (expected null, actual null)
PASS FLG-U32a — flag 32 (undocumented bits only) reads unknown (PD-11) (expected unknown, actual unknown)
PASS FLG-U32b — flag 32 + sole internal surfaces no aggregate (PD-11) (expected null, actual null)
PASS FLG-U32c — flag 32 + sole UPS surfaces no labelled percent (PD-11) (expected null, actual null)
PASS FLG-U48a — flag 48 (undocumented bits only) reads unknown (PD-11) (expected unknown, actual unknown)
PASS FLG-U48b — flag 48 + sole internal surfaces no aggregate (PD-11) (expected null, actual null)
PASS FLG-U48c — flag 48 + sole UPS surfaces no labelled percent (PD-11) (expected null, actual null)
PASS FLG-U64a — flag 64 (undocumented bits only) reads unknown (PD-11) (expected unknown, actual unknown)
PASS FLG-U64b — flag 64 + sole internal surfaces no aggregate (PD-11) (expected null, actual null)
PASS FLG-U64c — flag 64 + sole UPS surfaces no labelled percent (PD-11) (expected null, actual null)
PASS FLG-U80a — flag 80 (undocumented bits only) reads unknown (PD-11) (expected unknown, actual unknown)
PASS FLG-U80b — flag 80 + sole internal surfaces no aggregate (PD-11) (expected null, actual null)
PASS FLG-U80c — flag 80 + sole UPS surfaces no labelled percent (PD-11) (expected null, actual null)
PASS FLG-U96a — flag 96 (undocumented bits only) reads unknown (PD-11) (expected unknown, actual unknown)
PASS FLG-U96b — flag 96 + sole internal surfaces no aggregate (PD-11) (expected null, actual null)
PASS FLG-U96c — flag 96 + sole UPS surfaces no labelled percent (PD-11) (expected null, actual null)
PASS FLG-U112a — flag 112 (undocumented bits only) reads unknown (PD-11) (expected unknown, actual unknown)
PASS FLG-U112b — flag 112 + sole internal surfaces no aggregate (PD-11) (expected null, actual null)
PASS FLG-U112c — flag 112 + sole UPS surfaces no labelled percent (PD-11) (expected null, actual null)
PASS FLG-CTL1 — flag 17 (16|1 documented high) + sole internal surfaces the aggregate (expected 95, actual 95)
PASS FLG-CTL2 — flag 24 (16|8 documented charging) + sole UPS surfaces the labelled percent (expected 95, actual 95)
PASS FLG-CTL3 — flag 136 (128|8) still reads absent — the 128 bit dominates as before (expected absent, actual absent)
PASS SQ12-01a — internal + null entry maps the paired source to unknown (C-3) (expected [internal, unknown], actual [internal, unknown])
PASS SQ12-01b — internal + unreadable paired entry withholds the aggregate (PD-12) (expected null, actual null)
PASS SQ12-02 — control: internal + other (known source) still surfaces the aggregate (expected 90, actual 90)
PASS SQ12-03 — control: internal + internal still surfaces the aggregate (expected 90, actual 90)
PASS SQ12-04 — control: single unknown source was already null (unchanged) (expected null, actual null)
PASS SQ12-05 — internal + unrecognized-kind entry withholds the aggregate (PD-12) (expected null, actual null)
PASS SQ12-06 — control: labelled UPS path unaffected — sole UPS still surfaces UpsPercent (expected 95, actual 95)
PASS CLS-01a — client on rack chassis classifies as client-rack (PD-13) (expected client-rack, actual client-rack)
PASS CLS-01b — client-rack keeps the chassis value rack (expected rack, actual rack)
PASS CLS-02 — client on 'other' chassis classifies as client-other (PD-14) (expected client-other, actual client-other)
PASS CLS-03 — fence: client-rack maintenance stays blocked (label carries no eligibility consequence) (expected blocked, actual blocked)
PASS CLS-04 — fence: client-other maintenance stays blocked (expected blocked, actual blocked)
PASS CLS-05a — client-rack with an unrecognized token still classifies by its recognized label (expected client-rack, actual client-rack)
PASS CLS-05b — the unrecognized token is still preserved (A-4 invariant untouched) (expected [RACK], actual [RACK])
PASS CLS-05c — and maintenance is still capped at blocked while it is present (A-4) (expected blocked, actual blocked)
PASS CLS-06 — control: server OS on rack chassis is still server (ME-55 shape) (expected server, actual server)
PASS DOCK-01a — portable + docking: chassis is portable (the dock token does not vote) (expected portable, actual portable)
PASS DOCK-01b — portable + docking classifies cleanly as laptop (expected laptop, actual laptop)
PASS DOCK-01c — portable + docking records no unrecognized tokens (docking is recognized) (expected [], actual [])
PASS DOCK-02a — docking alone: chassis unknown (a dock is not a chassis) (expected unknown, actual unknown)
PASS DOCK-02b — docking alone: profile unknown (expected unknown, actual unknown)
PASS DOCK-02c — docking alone records no unrecognized tokens (expected [], actual [])
PASS DOCK-03a — portable + docking + unrecognized token: the token is still preserved (A-4) (expected [RACK], actual [RACK])
PASS DOCK-03b — portable + docking + unrecognized token: classification is still laptop (expected laptop, actual laptop)
PASS DOCK-03c — and maintenance still caps at blocked while the token is present (A-4 in full effect) (expected blocked, actual blocked)
PASS DOCK-04 — control (undocked, unchanged): portable + desktop with no dock token still reads conflicting — precedence is DEFERRED (expected conflicting, actual conflicting)
PASS DOCK-05 — control: desktop + docking still classifies as desktop (expected desktop, actual desktop)
PASS CMP-01a — ME-44 shape composes with PowerConflict true (PD-16) (expected True, actual True)
PASS CMP-01b — ME-44 shape: classification is still laptop — no reclassification (expected laptop, actual laptop)
PASS CMP-01c — ME-44 shape: power output is the pre-change output (FlagState absent) (expected absent, actual absent)
PASS CMP-02a — ME-10 control: batteryless laptop profile unchanged (laptop) (expected laptop, actual laptop)
PASS CMP-02b — ME-10 control: the annotation is present on the batteryless laptop (evidence, not a verdict) (expected True, actual True)
PASS CMP-02c — ME-10 control: the annotation does not leak into eligibility (approval path still reachable) (expected requires-separate-action-approval, actual requires-separate-action-approval)
PASS CMP-03a — agreeing inputs: portable + healthy battery carries no annotation (expected False, actual False)
PASS CMP-03b — agreeing inputs: the aggregate is the pre-change output (95) (expected 95, actual 95)
PASS CMP-04 — desktop + NoSystemBattery carries no annotation (a server/desktop profile never claims portable) (expected False, actual False)
PASS CMP-05 — portable + absent flag + an internal source observed carries no annotation (the internal source negates the conflict) (expected False, actual False)
PASS GUI-01 — headless server + GUI-requiring diagnostic is blocked (PD-18) (expected blocked, actual blocked)
PASS GUI-02 — headless server + non-GUI diagnostic stays read-only-eligible (unchanged) (expected read-only-eligible, actual read-only-eligible)
PASS GUI-03 — GUI-present server + GUI-requiring diagnostic stays read-only-eligible (unchanged) (expected read-only-eligible, actual read-only-eligible)
PASS GUI-04 — ME-41 policy: unknown profile + non-GUI diagnostic is read-only-eligible (diagnostics are profile-agnostic) (expected read-only-eligible, actual read-only-eligible)
PASS GUI-05 — headless client desktop + GUI-requiring diagnostic is blocked (the gate is profile-agnostic too) (expected blocked, actual blocked)
PASS GUI-06 — no GUI evidence + GUI-requiring diagnostic is blocked (ME-48 treatment of missing evidence) (expected blocked, actual blocked)
PASS GUI-07 — control: legacy string capability on a headless server is unchanged (RequiresGui defaults false) (expected read-only-eligible, actual read-only-eligible)
PASS PT-01 — productType 0 resolves to role unknown (integer boundary) (expected unknown, actual unknown)
PASS PT-02 — productType 4 resolves to role unknown (integer boundary) (expected unknown, actual unknown)
PASS PT-03 — productType -1 resolves to role unknown (integer boundary) (expected unknown, actual unknown)
PASS PT-04 — absent productType resolves to role unknown (integer boundary) (expected unknown, actual unknown)
PASS GAP-01a — gap as null entry [portable, null]: preserved as an unreadable observation (PD-20) (expected [], actual [])
PASS GAP-01b — gap as null entry [portable, null]: present-token classification unchanged (still laptop) (expected laptop, actual laptop)
PASS GAP-01c — gap as null entry [portable, null] + otherwise eligible: maintenance blocked (SQ-COM-17 approval shape) (expected blocked, actual blocked)
PASS GAP-02a — gap as null entry [null, portable]: preserved as an unreadable observation (expected [], actual [])
PASS GAP-02b — gap as null entry [null, portable] + otherwise eligible: maintenance blocked (approval shape, gap first) (expected blocked, actual blocked)
PASS GAP-03a — gap as null entry [desktop, null] + otherwise eligible: maintenance blocked (approval shape) (expected blocked, actual blocked)
PASS GAP-03b — gap as null entry [null, desktop] + otherwise eligible: maintenance blocked (approval shape) (expected blocked, actual blocked)
PASS GAP-04a — middle gap [portable, null, docking]: chassis still portable (docking does not vote, the gap does not vote) (expected portable, actual portable)
PASS GAP-04b — middle gap [portable, null, docking]: the gap is preserved (expected [], actual [])
PASS GAP-05a — multiple gaps [null, portable, null]: gaps dedupe to a single unreadable observation (expected [], actual [])
PASS GAP-05b — multiple gaps + otherwise eligible: maintenance blocked (expected blocked, actual blocked)
PASS GAP-06a — all gaps [null, null]: chassis unknown (no present token votes) (expected unknown, actual unknown)
PASS GAP-06b — all gaps [null, null]: the gap is preserved (expected [], actual [])
PASS GAP-08a — gap + unrecognized token [portable, null, RACK]: both preserved, first-seen order (expected [, RACK], actual [, RACK])
PASS GAP-08b — gap + unrecognized token + otherwise eligible: maintenance blocked (expected blocked, actual blocked)
PASS GAP-09 — diagnostic scope: a gap does not gate diagnostics (the A-4 cap is maintenance-only, unchanged) (expected read-only-eligible, actual read-only-eligible)
PASS GAP-10a — dense control: explicit null [portable, null] preserved exactly as before A-13 (expected [], actual [])
PASS GAP-10b — dense control: explicit null + otherwise eligible blocks, exactly as before (expected blocked, actual blocked)
PASS GAP-11b — dense control: clean [portable, docking] still records no unrecognized tokens (expected [], actual [])
PASS GAP-11c — dense control: clean eligible input still reaches requires-separate-action-approval (expected requires-separate-action-approval, actual requires-separate-action-approval)
----
176/176 passed
```

### Candidate JavaScript checks

109/109 adoption cases. Original challenge 20/23 conform, ME-43, ME-44 and ME-47 diverge from the old challenge as recorded below. The adopted model handles conflicting chassis evidence, the separate composition annotation and unrecognized-token retention.

```
FLG-01 PASS
FLG-02 PASS
FLG-03 PASS
FLG-04 PASS
FLG-05a PASS
FLG-05b PASS
FLG-06a PASS
FLG-06b PASS
FLG-U16a PASS
FLG-U16b PASS
FLG-U16c PASS
FLG-U32a PASS
FLG-U32b PASS
FLG-U32c PASS
FLG-U48a PASS
FLG-U48b PASS
FLG-U48c PASS
FLG-U64a PASS
FLG-U64b PASS
FLG-U64c PASS
FLG-U80a PASS
FLG-U80b PASS
FLG-U80c PASS
FLG-U96a PASS
FLG-U96b PASS
FLG-U96c PASS
FLG-U112a PASS
FLG-U112b PASS
FLG-U112c PASS
FLG-CTL1 PASS
FLG-CTL2 PASS
FLG-CTL3 PASS
SQ12-01a PASS
SQ12-01b PASS
SQ12-02 PASS
SQ12-03 PASS
SQ12-04 PASS
SQ12-05 PASS
SQ12-06 PASS
CLS-01a PASS
CLS-01b PASS
CLS-02 PASS
CLS-03 PASS
CLS-04 PASS
CLS-05a PASS
CLS-05b PASS
CLS-05c PASS
CLS-06 PASS
DOCK-01a PASS
DOCK-01b PASS
DOCK-01c PASS
DOCK-02a PASS
DOCK-02b PASS
DOCK-02c PASS
DOCK-03a PASS
DOCK-03b PASS
DOCK-03c PASS
DOCK-04 PASS
DOCK-05 PASS
CMP-01a PASS
CMP-01b PASS
CMP-01c PASS
CMP-02a PASS
CMP-02b PASS
CMP-02c PASS
CMP-03a PASS
CMP-03b PASS
CMP-04 PASS
CMP-05 PASS
GUI-01 PASS
GUI-02 PASS
GUI-03 PASS
GUI-04 PASS
GUI-05 PASS
GUI-06 PASS
GUI-07 PASS
PT-01 PASS
PT-02 PASS
PT-03 PASS
PT-04 PASS
PT-05 PASS
PT-06 PASS
PT-07 PASS
PT-08 PASS
PT-09 PASS
GAP-01a PASS
GAP-01b PASS
GAP-01c PASS
GAP-02a PASS
GAP-02b PASS
GAP-03a PASS
GAP-03b PASS
GAP-04a PASS
GAP-04b PASS
GAP-05a PASS
GAP-05b PASS
GAP-06a PASS
GAP-06b PASS
GAP-07a PASS
GAP-07b PASS
GAP-07c PASS
GAP-08a PASS
GAP-08b PASS
GAP-09 PASS
GAP-10a PASS
GAP-10b PASS
GAP-11a PASS
GAP-11b PASS
GAP-11c PASS
ME-33 CONFORMS
ME-34 CONFORMS
ME-35 CONFORMS
ME-36 CONFORMS
ME-37 CONFORMS
ME-38 CONFORMS
ME-39 CONFORMS
ME-40 CONFORMS
ME-41 CONFORMS
ME-42 CONFORMS
ME-43 DIVERGES expected laptop observed unknown
ME-44 DIVERGES expected laptop-with-power-conflict observed laptop
ME-45 CONFORMS
ME-46 CONFORMS
ME-47 DIVERGES expected conflicting observed portable
ME-48 CONFORMS
ME-49 CONFORMS
ME-50 CONFORMS
ME-51 CONFORMS
ME-52 CONFORMS
ME-53 CONFORMS
ME-54 CONFORMS
ME-55 CONFORMS
```

## Part 3 — v2.1 independent execution

INDEPENDENT EXECUTION: 53/53 reproduced (observed outcomes in the labelled Windows adaptation only). Unmodified runner 0/53 completed. No claim of identical historical inputs. No activation, key enrollment, approval or operational signing.

Windows 10 Pro N 22H2 build 19045, Python 3.12.14 standard library, OpenSSL 3.5.10 1 Dec 2026, deterministic receipt clock 2026-12-23T19:45:00Z. Scratch directory outside Git. Older local OpenSSL binaries and a WindowsApps alias did not meet prerequisites. Used bundled Python and process-only PATH with portable conda-forge win-64 OpenSSL 3.5.10 package SHA-256 9573F874B2873E225E42FFF83AFA3C37DADAB6D4CDF7B511385DBCAEF3248D61, matched against distributor metadata. Extracted the executable and runtime DLLs without installation. openssl.exe SHA-256 E223ABDA056E580A07CC6B12FA3A6875B19775234643815C6E6FEFEF93E675AA. No pip.

### Pinned inputs at 0eed902f18d6511cd604462e8a0310c6822a0458

Fetched as binary and checked Git blob identities. Original inputs preserved separately from generated results.

```
R22-PROTOCOL-v2.1-DRAFT.md 81D4F090137709FF28523AE7DE5499C57EAA4AF4BC3C438080513AF75A5C0ECF
results-run1-failed-fixture.json 3ABEE6BAB1AE3CC8614835740C6C8F05A3752C2FD3F67F00F2B37416B42BFFB5
RESULTS-run1-failed-fixture.md 855646DF3400CE83936A9A0E147006C231D3BBE98795602A887CD790004D1794
results.json 8E2830320E0E7DBA9728C97E3D3FF4E56379F2E54044FFCE710F7FC5C9739F99
RESULTS.md DE3B4FBE50C2EC444EBE516E7B3DDF808EBDD90C85B30A09671C6C2E3B140306
T-MIG-4-receipt-record.json EB32B8F7DEA093F46104777C1572F67CF12B27AEADB4A08CE147BDD7DE851BEC
DESIGN-NOTES.md 91FD7DDED1E4C8DBCA09F5F6BB14BFAC3F188F41403BA69D39C583732BDAEE4F
run-battery.py CDA90860E2F4B0D9BB4E59A7B46E1369EA9B265DA0489868C06770FDD5F71A68
sign21.py 23C6DDAA7940439AB0D11415DFC140D68186C67B0D7DC28B67251E7134AC622E
v21lib.py 4EBACD33C3DC4DDD310F62B8F1052421C8E5658CA405B41EA250955279A8026D
dev/tools/sign-filing D8E62D671FCD2C9BBCB0E96E5240443AACD1CB685CDF5E5A1C2209AB08E9F922
```

### Environment and fixture differences

1. Restricted the runner home to a clean scratch directory. The unmodified runner stopped during setup at line 61 with FileNotFoundError: [Errno 2] No such file or directory: '[scratch]/original-run/workspace/squirrel-pc-manager\\dev/KEY-REGISTRY.md'. It also requires comms/CLAUDE-WRP2-ADOPTION-NOTICE.local.md and dev/tools/sign-filing beyond the listed inputs. The order prohibited pointing at real keys or registries.
2. Used the pinned v2.0 helper and a disposable additional identity, a synthetic prose-only registry and a synthetic explicitly test-only env1 filing for MSG-2026-0022. No genuine filing or operational identity was used. The runner calls sys.executable in place of python3 for two helper invocations. This run stopped at v21lib.py line 256 with `v21lib.FilingError: malformed header line: '\r'`.
3. Labelled Windows LF run forced LF only for fixture text writes. Patched runner 0DC74B515E142243918B3194741BD20A9108D92D2448E810A296E9193748C36F. Verifier v21lib.py unchanged. All 53 tests executed. Same expected, observed, ID, variant and verdict in all 53 comparisons. Output results.json SHA-256 EF1DC340A27FEECD2D10C295101F8A38CC3C00268D0A76AF2195CA60D97FA0DE. The 14 substitute rows below depend directly on the synthetic inputs. Descriptions are the original runner labels, including the word genuine. Exact historical evidence for these 14 is NOT TESTED. The remaining 39 use the battery-generated cases with the disposable registry context.
4. Run-1 interpretation AGREE for CG-01(a) and (d) on synthetic controls. Deliberately targeting an absent signed_at literal produced unchanged bytes in both cases, each verified (env1), matching Muse run 1. With the actual fixture timestamp, (a) gave env1-post-cutoff and (d) bad. This reproduces the fixture defect mechanism without a verifier change. The original local message and exact run-1 script were unavailable.

|Test|Variant|Expected|Observed|Result|Comparison|Fixture|
|---|---|---|---|---|---|---|
|S-1|positive env2 control (P-2)|verified|verified|PASS|AGREE|generated|
|T-ENV-1|block signed_at modified|bad|bad|PASS|AGREE|generated|
|T-ENV-2|block on different-msg_id filing|bad|bad|PASS|AGREE|generated|
|T-ENV-3|header msg_id altered|bad|bad|PASS|AGREE|generated|
|T-ENV-3|header from altered|bad|bad|PASS|AGREE|generated|
|T-ENV-3|header to altered|bad|bad|PASS|AGREE|generated|
|T-ENV-3|header intent altered|bad|bad|PASS|AGREE|generated|
|T-ENV-3|header correlation_id altered|bad|bad|PASS|AGREE|generated|
|T-ENV-4|duplicate block signed_at|bad|bad|PASS|AGREE|generated|
|T-ENV-4|duplicate block signer|bad|bad|PASS|AGREE|generated|
|T-ENV-4|duplicate block key_fingerprint|bad|bad|PASS|AGREE|generated|
|T-ENV-4|duplicate header intent|bad|bad|PASS|AGREE|generated|
|T-ENV-5|plain text after END|bad|bad|PASS|AGREE|generated|
|T-ENV-5|field-like lines after END|bad|bad|PASS|AGREE|generated|
|T-ENV-6|body byte changed|bad|bad|PASS|AGREE|generated|
|T-ENV-7|(a) CRLF block|bad|bad|PASS|AGREE|generated|
|T-ENV-7|(b) non-canonical timestamp|bad|bad|PASS|AGREE|generated|
|T-ENV-7|(c) two terminal LFs|bad|bad|PASS|AGREE|generated|
|T-ENV-7|(d) field-like body text is content|verified|verified|PASS|AGREE|generated|
|T-ENV-8|(a) signed_at 8 days before receipt|bad|bad|PASS|AGREE|generated|
|T-ENV-8|(b) signed_at 2 hours after receipt|bad|bad|PASS|AGREE|generated|
|S-2|validly signed out-of-window control (P-2)|crypto_valid=True, classification=bad|crypto_valid=True, classification=bad|PASS|AGREE|generated|
|T-REG-1|registry fingerprint field altered, PEM intact|bad|bad|PASS|AGREE|generated|
|T-REG-2|signer fingerprint named in Revocations|bad|bad|PASS|AGREE|generated|
|T-REG-3|machine-block status revoked|bad|bad|PASS|AGREE|generated|
|T-REG-4|machine-block status pending|bad|bad|PASS|AGREE|generated|
|T-REG-5|unregistered key claiming signer alice-test|bad|bad|PASS|AGREE|generated|
|T-REG-5|unregistered signer name|bad|bad|PASS|AGREE|generated|
|T-REG-6|positive control: transcribed claude entry verifies MSG-2026-0022|verified (env1)|verified (env1)|PASS|AGREE|substitute|
|T-REG-7|owner_confirmed false, status active|bad|bad|PASS|AGREE|generated|
|T-REG-8|duplicate (signer, key_id) block|registry INVALID; no filing verified|bad (registry_valid=False)|PASS|AGREE|generated|
|T-REG-9|prose-only status (the live registry format)|registry INVALID for verification; no filing verified|bad (registry_valid=False)|PASS|AGREE|substitute|
|T-AUTH-1|unsigned DISPUTED then unsigned CONFIRMED on a gated item|both ADVISORY; gate unchanged|ADVISORY/ADVISORY; gate=closed|PASS|AGREE|generated|
|T-DSP-1|bad-signature DISPUTED|quarantined; counter 0; no dispatch|counted=False count=0 quarantined=True dispatched=0|PASS|AGREE|generated|
|T-DSP-2|unknown-sender DISPUTED|quarantined; counter 0|counted=False count=0 quarantined=True|PASS|AGREE|generated|
|T-DSP-3|same attributable msg_id filed twice|counter advances by exactly 1|count=1 duplicate=True|PASS|AGREE|generated|
|T-DSP-4|two distinct attributable rounds (verified + known-unsigned with attribution)|escalation fires exactly at round 2|round1 esc=False; round2 count=2 esc=True|PASS|AGREE|generated|
|T-DSP-5|known-unsigned DISPUTED, no attribution record|advisory; counter 0; NOT quarantined|counted=False count=0 quarantined=False|PASS|AGREE|generated|
|T-MIG-1|genuine pinned env1 filing|verified (env1)|verified (env1)|PASS|AGREE|substitute|
|T-MIG-2|valid env1 filing, unpinned, post-cutoff|env1-post-cutoff|env1-post-cutoff|PASS|AGREE|generated|
|T-MIG-3|R22/2.1 header carrying an env1 block|bad|bad|PASS|AGREE|generated|
|T-MIG-4|revocation changes current_trust, not history|receipt stands (verified/active); new report body_valid=True, current_trust=revoked|receipt=verified/active; new body_valid=True current_trust=revoked; receipt file unchanged=True|PASS|AGREE|generated|
|T-MIG-5|three attributes stated separately|env1 metadata_valid='not authenticated'; env2 attributes present and distinct|env1 mv='not authenticated'; env2 bv/mv/ct=True/True/active|PASS|AGREE|substitute|
|CG-01(a) rerun|signed_at modified in block|NOT verified (was: verified under v2.0 tool)|env1-post-cutoff|PASS|AGREE|substitute|
|CG-01(b) rerun|block msg_id replaced|NOT verified (was: verified under v2.0 tool)|env1-post-cutoff|PASS|AGREE|substitute|
|CG-01(c) rerun|signer changed to chatgpt|NOT verified (was: verified under v2.0 tool)|env1-post-cutoff|PASS|AGREE|substitute|
|CG-01(c) rerun|signer changed to unknown name|NOT verified (was: verified under v2.0 tool)|env1-post-cutoff|PASS|AGREE|substitute|
|CG-01(d) rerun|duplicate signed_at in block|NOT verified (was: verified under v2.0 tool)|bad|PASS|AGREE|substitute|
|CG-01(e) rerun|trailing content after END|NOT verified (was: verified under v2.0 tool)|bad|PASS|AGREE|substitute|
|CG-02 R1 rerun|registry fingerprint field altered|bad|bad|PASS|AGREE|substitute|
|CG-02 R2 rerun|claude fingerprint in Revocations|bad|bad|PASS|AGREE|substitute|
|CG-02 R3 rerun|claude status revoked|bad|bad|PASS|AGREE|substitute|
|CG-02 R4 rerun|claude status pending|bad|bad|PASS|AGREE|substitute|

## Remaining limits

Fixture IDs absent from execution, smoke scope, lack of physical or elevated operations and substitute battery rows are called out above. No full product, release, v2.1 activation or production-signing verdict is implied. Local handoff and backups are retained on the owner's desktop. No raw desktop reports were included.
