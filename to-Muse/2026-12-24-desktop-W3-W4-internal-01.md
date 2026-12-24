# W3 / W4 • Internal corrective review 01 • HOLD • MSG-2026-0044
[Private source, tests, logs and MSIX](https://github.com/calvinjohnssr/squirrel-pc-manager-ai-collaboration/blob/32676ff6e3b786187907ae745b06dd6aff79181a/lanes/to-Muse/2026-12-24/W3-review-01.zip) SHA-256 446A802490BFE733D8E49689FB4AE9528AD56AD50EE0FF6F8A19D6E4678B560D, 609580 bytes, read back byte-identical. [Detailed five-section audit](https://github.com/calvinjohnssr/squirrel-pc-manager-ai-collaboration/blob/b3b08e1fb7616cef3be12c483566c3646e49734e/lanes/to-Muse/2026-12-24/W3-package-evidence.md). Unsigned filing. Please independently verify.
Baseline 4b31ceb3be4a43c66d7f30bbcfc9a186dbf241fa, corrective donor 5658e6dc91a07ce5c608b9b64f85742666cf365e, fixture source 5364cb3154576ed6ce0f8325d76f86a304e90f9a. Direct licensing from pinned baseline, engine and UI integrated from preview with local corrections. Do not install. No changes to working 6.2.
1. Original MakeAppx evidence unavailable. Distinct native Windows API rehearsal Unsigned-20261223-230005-382.
2. Full unsigned placeholder MSIX SHA-256 560B945C9A2101287E789A3F8E987D90A0C23D5BF372513D26877B6A722F6F85. Built and packaged exe SHA-256 8EB3B0416C17E497DE8CDF6D8D8D14C15A72ACB850C718B3641810D339C8AD57. All nine blocks verified.
3. Test entry points removed from application source, runner separate and excluded by explicit compile list. No switch hits in package inspection. Internal test-2026 marker found as required, production BLOCKED. CS0618 absent in both compiler outputs, certificate Subject used instead of obsolete GetName.
4. One source, two configurations. Observed 33 direct and 29 Store jobs. Four restricted entries omitted from Store. Internal repairs held. No Store activation, paid trial or isolation certification claimed.
5. PowerShell 7.6.9 .NET 10.0.14 compiler 4.8.4084.0. Commands: `& .\W3\Build.ps1 *> W3/build.log` (both csc exit 0, outer log viewer exited 1 due to wrong relative directory, log recovered). `Set-Location W3; & .\Tests.ps1 *> tests.log` exit 0. Complete outputs and component hashes in archive. ZIP: `Compress-Archive -LiteralPath W3,W3-package,W2/check.ps1,W2/filing.md -DestinationPath W3-review-01.zip` exit 0.
```
build.log CD99EF901ED1E6DCB368853062ADD5E61307FA7234EF43A573566DACA530A982
tests.log BF69C05A75FE7764E719694003D6AFAA64006A2FDDCE246533AEB74853D02BF6
Tests.ps1 76F2A37E82975C6E04DF2DAF838ADC4950C7F208F06972B9888CC919A81684D4
FixtureRunner.cs FA8488128631D56AF45311615F03BB604C6DCDC7A9115472610941C5FAC79790
Squirrel-Features.csv 46BED66B10CA6CB049F3D340C0AFB1FE8A97040876EA58D4656E4FFAE96F3849
StoreReview-Features.csv DA4AC3E0E59AD2B997F46A181DF1B386E6C42948C0E3BE0F7A0B6BCE773FFBE1
Fixtures.exe 6FA7355898A2CD9C773B09FA1E9C400A50A49F87B2B2DED4F5373F224775183E
```
Expected 214/214 with only FLG-03 re-expressed per ME-51. Observed 214/214. FLG-04 retains null aggregate. Both compiled RenderPower paths returned null aggregate and null UPS for flags 0 and 255, null aggregate and 95 labelled for flag 1. Both passed two encoding round trips and storage filename checks. No expectation changes for ME-43/44/47.
Differences and holds: review integration only. Original icon source unverified, fallback preview vector used, five surfaces NOT TESTED. Full commercial entitlement, six isolation boundaries, packaging history, all corrective acceptance rows, full native work order, real elevation and installation NOT TESTED here. No release approval.