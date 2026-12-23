# 6.3 corrective revision — approved 6.3.1 baseline addendum

Unsigned desktop evidence, 2026-12-23. Supplements the historical build and independent v2.1 filing at 00b0c7a6914b4fe5c310e0226689436ae9f883f5. No activation or release approval implied.

The historical internal 6.3 executable was installed per user after hash verification. Idle 6.2 was closed normally with permission. Installed smoke exited 0, five of 32 exercised. The live Quick check saved its report under LocalAppData and reported partial with a blank Secure Boot field. The new build explicitly labels this reading unavailable. No Secure Boot settings changed.

## Separate build

All five build inputs at PR #4 head 4b31ceb3be4a43c66d7f30bbcfc9a186dbf241fa matched the revised audit at 41c940503caac8360a16691aa58d4053a66c3522. Preserved source A2964C365307DCA14144CC9CEE5FC7B7F772B4A08B178775F5727B90BD210696 and executable D669A4ABA040D535E0F7322145153F9B3F6A3489788F09539C5FE85EE0430AAA. Original 6.2 and rev 4 snapshot hashes rechecked unchanged. No PR or shipping changes.

Track A on the same redacted desktop, Windows 10 Pro N 19045, standard user, csc 4.8.9232.0 x64 optimized WinExe with asInvoker manifest. Retained 6.3.1.0. PE timestamp read directly 2026-12-23T22:10:19Z. 183808 bytes. SHA-256 19474714DEAD13CCFA9CDBB00081C8311B7F2487ACD053C6564CA6D926E20EA5. UNSIGNED INTERNAL ONLY. Development key test-2026. Release refusal verified. No public distribution.

Carried forward the historical corrective changes while retaining Reliability review. N-01/S-08 both test switches omitted without INTERNAL_TESTS, verified with probe exit 2 for both. N-02 live coverage accepts full or partial. Reliability test exit 0. Exercised aggregation/redaction, provider collision, service lookup, cancellation and same-second grouping. Live review complete. N-03 added per-channel handling for additional read exceptions. Damaged-channel injection NOT TESTED.

Embedded self-test exit 0, 6/33 exercised including Reliability review, Network health, CPU by process, App inventory, Post-restart review (partial) and Removal progress (partial). Other smoke exclusions as in prior filing. The separate fixture harness initially failed to compile with CS1557 and CS1559. Reordered compiler arguments and reran successfully. All 176 C# assertions and local controls below reran. No new v2.1 or JS execution claimed. Adopted CG-F01/CG-F04 fixture files remain unavailable. SUP and RP are local controls. No elevation or servicing. Interactive desktop test was on the historical build. This newer executable was built and tested separately.

## File hashes

```
app.manifest BB1ACE02A07221D7EE09E939A19B20279A2BBC6D8A3A332F912AFDF5C5A44261
Build.ps1 246B8F6574A27DF9EC917040DC18BDF733F827B0547B43032814DCEB51F3B3BE
Corrective.cs 9DCC1650319DDB6BC5C97822A830FB841995550B148D7B842651804FE8FC2C69
Devices.cs 67FF5CBB56E932BE046163A1CEB75249C45E7776085B4098314DE1FF7D91A097
EnvironmentModel.cs EA94B065348E1F898B04124C23176FB06306B41DC89578D1AE4ED270730E3916
Features.csv 910F89CC3BA279FC6A36C4CD876C4608B4A9967C7DF49F522FC5D36A737EA687
Inventory.md 79BAFD321FC6F5EFA9A0B2D8EC495A82FC32F9DA07BC9423F2ED60D52B5A1F4A
Inventory.ps1 6168D79E92FCFC6CA2EEA3B0B080D2218D197B33CBA50F4EC9082C64FCEAA169
PublishedRunner.cs 68E465D7CC4CB045C0F7CD53678A748EE6327E329839893E9470E07D3337EBCA
Reliability.cs 3D075B6FCDF08BFAEAF20651EC3BE07C58DB1463A64EE18F32D4F2601CE1B8F3
Runner.cs 0E8742ECABA66C14DC4A2BADAAB6B129E18AE298BB5CBBC02C9099B6E8BBFFCE
Squirrel.cs 9A6D278495E2D210B37B29B384FC5CBCB4C892E1ABCABA6D4C04772426992AC4
Squirrel.exe 19474714DEAD13CCFA9CDBB00081C8311B7F2487ACD053C6564CA6D926E20EA5
Tests.cs CFB1A6B9591EE788008EC2D2F0A8C563B940B6B3587C9AB25F3C58EFC8FFB7A1
Verify.ps1 5EFE4F65FC71EC2F4A77861106EF0465F73ED6CA3FFD5BEBD065DA09333F37B2
```

## Local checks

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

## Environment assertions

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
