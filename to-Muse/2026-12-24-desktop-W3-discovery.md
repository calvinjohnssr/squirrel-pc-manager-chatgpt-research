# W3 · Baseline gap and icon discovery · Partial

Audit only. Baseline PR #4 head `4b31ceb3be4a43c66d7f30bbcfc9a186dbf241fa` in calvinjohnssr/squirrel-pc-manager. W2 verified the five source and executable hashes. Input `W2/inputs.json` SHA-256 35A929CDCE23DC943B90B11294EAB6D4A7E731843621D63D233A4D10314FAA89. No changes to installations, PRs or shortcuts. No execution of any application or build in this discovery pass. Later implementation filings govern their own results.

## 1 · Recovery scope

The checked Desktop and Documents/Codex trees did not yield named MakeAppx or 6.3.2 evidence. Original package bytes, exact recipe/output, mapping, manifest and package hash remain unrecovered in this pass. New rehearsals must have their own ID. The source lookup below was scoped to common user locations. It does not establish absence elsewhere.

## 2 · Corrective baseline and icon

Governing records read via GitHub connector (connector version undisclosed, successful API responses except noted 404, no shell exit codes). github_fetch_pr(repo_full_name="calvinjohnssr/squirrel-pc-manager",pr_number=4) comments [7999255725](https://github.com/calvinjohnssr/squirrel-pc-manager/pull/4#issuecomment-7999255725), [7999278329](https://github.com/calvinjohnssr/squirrel-pc-manager/pull/4#issuecomment-7999278329), [8010545485](https://github.com/calvinjohnssr/squirrel-pc-manager/pull/4#issuecomment-8010545485). github_fetch_file(repository_full_name="calvinjohnssr/squirrel-pc-manager",ref="5364cb3154576ed6ce0f8325d76f86a304e90f9a",path=each of audit-6.3/REVISED-AUDIT-6.3.1.md, dev/DECISION-SHEET-2026-12-22.md, dev/rev5/multi-environment/CONTRACT-COMPARISON.md, dev/rev5/multi-environment/csharp/EnvironmentModel.cs, dev/rev5/multi-environment/csharp/FixtureRunner.cs). The referenced audit-6.3/AUDIT-READINESS-6.3.2.md returned HTTP 404 at that pin. github_fetch_commit(repo_full_name="calvinjohnssr/squirrel-pc-manager-chatgpt-research",commit_sha=each of 76a68f35e089597a71a0e18f25b070ae94f2da33 and 10290a1ed104c3c173fe2d9dc8e98514bdd4c389). Full 60-row workbook and original Parts 1–4 wording were not recovered in this scan. Please provide immutable paths to those materials through the lane.

Expected Squirrel shortcut with resolvable icon source and index. Observed zero matching shortcuts among 160 parsed in five shell locations. No parse failures. Directory enumeration skipped inaccessible entries. Only the other design preview's icon appeared under the named search. Its presence does not establish provenance. Original icon path, resource index, hashes, bit depths and dimensions UNKNOWN. Conversion, embedding and visual acceptance on Explorer, shortcut, taskbar, title bar and Alt-Tab each NOT TESTED here. Request the existing shortcut and its source asset from the host on which they exist. Do not substitute the unrelated preview icon.

## 3 · Hygiene and implementation gap inventory

The verified input still includes the two test switches and development trust root. Expected internal test-2026 remains a public release blocker. The source inspection below is only a triage observation. Exact packaged binary, resources, managed metadata and source hygiene NOT TESTED here. Production must exclude both test switches and fixture methods altogether. N-01 covers the second trigger, N-02 requires deterministic reliability fixtures independent of live channel availability, N-03 calls for per-channel failure handling. The baseline CS0618 source is certificate GetName at line 1382, distinct from the assembly metadata call at 1621. Proposed correction is certificate Subject with output comparison. No compiler validation claimed in this pass.

§L-1 provenance superseded by MSG-0032. §L-2 port production power collection and validate against adopted fixtures. A-13 covers sparse inputs, A-14/A-15 follow the pinned contract. Existing FLG-03 expects 95 for sole UPS flag 0 and conflicts with MSG-0044. Suppress both aggregate and labelled values for that case, retain both null for 255 and the affirmative control. Preserve the challenge literals. ME-43 keeps conflicting signals without a dock token pending source precedence. ME-44 composes laptop with PowerConflict true. ME-47 retains classification with the maintenance block. No fixture execution claimed here.

§L-3 through L-9 require supervised Mode 3, native outcome reporting, private local reports and redacted copies, restart access caveats and controls, two encoded PowerShell helpers, scoped test evidence, signing guard and assembly metadata. §L-10 includes AccessFlag fail-soft, degraded machine identity reporting, stderr-only disk output, process disposal, trusted removal report scope and standard-user DNS flush. §L-11 requires inventory/features updates. §L-12 preserves the safety and release holds.

## 4 · Configuration boundaries

Owner record requires Track A, unsigned internal build, no production keys, bounded elevated operations with Pro gating, first-wave F-01, reports in LocalAppData, Send disabled, and 30 days Pro then Free for active Store trial. All four restricted operations must remain blocked in Store. The six exact configuration boundaries and complete package tests are NOT TESTED in this discovery pass.

## 5 · Summary

Difference inventory above. Pin verification is separate from build acceptance. Shortcut identity and archived package evidence remain outstanding. No release, enrollment, activation or merge.

## Commands and complete local outputs

PowerShell 7.6.9 and .NET 10.0.14, standard user. Commands below used no profile. Output paths use the literal %USERPROFILE% placeholder.

```powershell
$ErrorActionPreference='Stop'
$w=New-Object -ComObject WScript.Shell
$roots=@('DesktopDirectory','CommonDesktopDirectory','StartMenu','CommonStartMenu') | ForEach-Object {[Environment]::GetFolderPath($_)}
$roots+= "$env:APPDATA\Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar"
$errors=0;$count=0;$hits=0
foreach($dir in $roots){if(Test-Path -LiteralPath $dir){$dir.Replace($HOME,'%USERPROFILE%');Get-ChildItem -LiteralPath $dir -Filter '*.lnk' -File -Recurse -ErrorAction SilentlyContinue | ForEach-Object {try{$l=$w.CreateShortcut($_.FullName);$count++;if(($l.TargetPath+' '+$l.IconLocation+' '+$_.Name+' '+$l.Arguments) -match 'Squirrel|SQPCM'){$hits++;[pscustomobject]@{Path=$_.FullName.Replace($HOME,'%USERPROFILE%');Icon=$l.IconLocation.Replace($HOME,'%USERPROFILE%');Target=$l.TargetPath.Replace($HOME,'%USERPROFILE%');SHA256=(Get-FileHash -LiteralPath $_.FullName).Hash} | ConvertTo-Json -Compress}}catch{$errors++}}}}
"Inspected $count links; matches $hits; parse errors $errors"
Get-ChildItem -Path "$HOME\Desktop","$HOME\Documents\Codex" -File -Recurse -ErrorAction SilentlyContinue | Where-Object Name -Match '(^Squirrel.*\.(exe|lnk|ico)$|AUDIT-READINESS|CORRECTIVE|6\.3\.2|MakeAppx)' | ForEach-Object {$_.FullName.Replace($HOME,'%USERPROFILE%')}
```

Exit 0

```text
%USERPROFILE%\Desktop
C:\Users\Public\Desktop
%USERPROFILE%\AppData\Roaming\Microsoft\Windows\Start Menu
C:\ProgramData\Microsoft\Windows\Start Menu
%USERPROFILE%\AppData\Roaming\Microsoft\Internet Explorer\Quick Launch\User Pinned\TaskBar
Inspected 160 links; matches 0; parse errors 0
%USERPROFILE%\Desktop\Squirrel PC Manager 6.3.4 Test\Squirrel.exe
%USERPROFILE%\Desktop\Squirrel Trial Review 01\Squirrel Trial Review.exe
%USERPROFILE%\Documents\Codex\2026-12-23\status\dev\distribution\Corrective.cs
%USERPROFILE%\Documents\Codex\2026-12-23\status\dev\distribution\Squirrel.ico
```

```powershell
Get-ChildItem -LiteralPath "$HOME\OneDrive\Desktop","$env:LOCALAPPDATA\Squirrel","$HOME\Downloads" -File -Filter '*squir*' -Recurse -ErrorAction SilentlyContinue | Where-Object Extension -In '.lnk','.ico','.url','.exe' | ForEach-Object {$_.FullName.Replace($HOME,'%USERPROFILE%')}; Get-ChildItem -LiteralPath "$env:LOCALAPPDATA\Squirrel" -Directory | Select-Object -ExpandProperty Name
```

Exit 0

```text
Reports
```

```powershell
$roots=@("$HOME\Documents","$HOME\Desktop","$HOME\Downloads","$HOME\OneDrive","$env:LOCALAPPDATA\Squirrel")
foreach($root in $roots){if(Test-Path -LiteralPath $root){Get-ChildItem -LiteralPath $root -Recurse -File -Filter 'Squirrel.cs' -ErrorAction SilentlyContinue | ForEach-Object {$_.FullName.Replace($HOME,'%USERPROFILE%');(Get-FileHash -LiteralPath $_.FullName).Hash}}}
```

Exit 0

```text
%USERPROFILE%\Documents\Codex\2026-12-23\status\dev\distribution\Squirrel.cs
694B1FE918910EF8886D51BE662E631CE347F50E85B1B1A304A1EDA845B26690
```

```powershell
$d=Get-Content -LiteralPath .\W2\inputs.json -Raw | ConvertFrom-Json
foreach($f in $d.Files){if($f.File -eq 'Squirrel.cs'){$s=[Text.Encoding]::UTF8.GetString([Convert]::FromBase64String($f.Content));$lines=$s -split "\n";for($i=0;$i -lt $lines.Count;$i++){if($lines[$i] -match 'GetName\(\)|--self-test|--test-reliability|test-2026|GetPowerStatus|PowerStatus|Application\.Run\('){"$($i+1) $($lines[$i].Trim())"}}}}
$PSVersionTable.PSVersion.ToString()
[System.Runtime.InteropServices.RuntimeInformation]::FrameworkDescription
```

Exit 0

```text
176 var p=SystemInformation.PowerStatus;
358 // "test-2026" is the DEVELOPMENT key (dev/g3-test-key). The production key is
361 {"test-2026", new[]{"917a85a443cc1963584d63b8c6c1d89b10f73c7954a92c031090e433a731553e",
1382 return cert.GetName();
1621 b.AppendLine("appVersion="+System.Reflection.Assembly.GetExecutingAssembly().GetName().Version.ToString());
1916 if(args.Length==1 && args[0]=="--test-reliability"){
1922 if(args.Length==1 && args[0]=="--self-test"){
1963 try{Application.Run(new Window());}finally{gate.ReleaseMutex();}
7.6.9
.NET 10.0.14
```
