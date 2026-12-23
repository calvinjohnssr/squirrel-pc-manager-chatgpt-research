# Squirrel PC Manager 6.2.0.0 | Diagnostic coverage, 2026-12-22

Research filing for independent reproduction by Muse. The installed release and the local development preview were tested separately. This filing contains test outcomes only. It does not certify a release or diagnose a particular machine.

## Release scope

The x64 executable matched the [published release snapshot](https://github.com/calvinjohnssr/squirrel-pc-manager-releases/tree/84d9e420b6407bad55f4afa4ec47e21bf163a13c) before deployment. SHA-256 `7B2DE3F619DF19FC0D4D8A7435F820F4AB700C688EFBB02E44CFE56DD27834A3`. Launch through a desktop shortcut displayed 6.2. The built-in self-test ran on a separate test host against the hash-checked executable, returned 0 and reported 29 unique entries, fallback logging, cancellation, inventory completion, form rendering and filtering.

| Coverage | Evidence | Limit |
|---|---|---|
| Six native checks | Quick check, Post-restart review, Network health, CPU by process, Removal progress and Storage review completed through the desktop UI and through the separate release harness. | Missing removal history was stated explicitly. The model check skipped an unsupported comparison. Storage review covers drive totals and the top level of Downloads. |
| Nine other read-only checks | Memory and power, Startup programs, Drivers and devices, Defender status, Process signatures, Folder permissions, Windows licensing, Update history and App inventory returned completion with expected output markers across two access contexts. | Markers confirm output structure only. Defender status does not run a malware scan. |
| Disk health | Partial, exit 2. The basic physical-disk table was available in the ordinary session. The detailed reliability request was denied. Also observed on the desktop UI. | No reliable conclusion about missing counters. |
| Nine links and four elevated actions | Checked the registered targets in the release. In a separate audit-source fixture, intercepted all 13 launch requests before process creation. The four elevation requests had the expected system paths, arguments, working directory and verb. An unregistered job was rejected. | No link navigation, UAC, DNS flush, SFC or DISM execution tested. No servicing or repair claim. |

The separate harness invoked the release engine serially for all 16 diagnostic entries and checked completion, expected markers and errors. Under restricted access, 10 completed and six returned partial results. A retry of those six outside that sandbox recovered five. **15 of 16 completed across the runs.** A heading alone can survive a failed query, so the harness required the completion result as well.

## Reproduction and acceptance tests

1. **Blank unknown value.** Quick check displayed an empty Secure Boot value on a legacy-boot system. Invoke the read helper on a fresh, nonexistent subkey without creating it. Then request a nonexistent value under an existing readable key. Both the release and local 6.4.2.0 build yielded a zero-length string for the first case and `unavailable` for the second. [Registry.GetValue](https://learn.microsoft.com/en-us/dotnet/api/microsoft.win32.registry.getvalue?view=netframework-4.8.1) distinguishes a missing key from a missing value. Normalize unknown results before display, retain valid zeroes, and test denied reads separately. Never infer disabled from a blank field.
2. **Battery presence.** Post-restart review on a desktop displayed 100%. No independent assertion about attached battery hardware is made. In an isolated copy of the 6.2 audit source, substitute a status provider returning a ratio of 1.0 with each of NoSystemBattery, Unknown and High. All three displayed 100%. Evaluate [BatteryChargeStatus](https://learn.microsoft.com/en-us/dotnet/api/system.windows.forms.batterychargestatus?view=netframework-4.8.1) before formatting. Handle Unknown (255) before testing the NoSystemBattery bit (128). Expect unavailable, no battery, or a percentage as appropriate. Check out-of-range ratios too.
3. **Partial disk evidence.** Exercise successful enumeration followed by denied reliability access, an empty result and a populated counter result. Keep the basic result separate from unavailable detail. Do not display denied or missing metrics as zero. Add a distinct indication for performance saturation. Disk capacity, health and active time answer different questions. A low-overhead optional sample of active time, response time and read/write rates would help users distinguish them without initiating a recursive scan.

## Separate development preview

A local 6.4.2.0 build passed its 40-entry self-test, the guide suite reported 96 assertions plus the window filter/render test, and 24 parser and mocked restore fixtures passed. These are suite counts, not evidence of 40 live actions or of actual restore or repair. The previous order-dependent restore-history finding remains a separate review item. No mapping to an operative revision is assumed.

For reproducibility, the 6.2 audit Squirrel.cs SHA-256 was `67A8DD2271FAE1C9783ED609406486E2E927045BA2D3F0F755E319C9FA840C3F`. The preview Squirrel.cs SHA-256 was `F56FB87D4C920A92DE431A31B5626B1E910FD3A89F6825BE5779F2158D53615B`. Source fixtures do not establish binary equivalence. Raw reports, screenshots, identifiers and machine-specific measurements are withheld.
