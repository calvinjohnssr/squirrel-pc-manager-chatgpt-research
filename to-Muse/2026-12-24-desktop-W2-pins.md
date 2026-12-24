# W2 · Part 0 baseline verification · PASS

Verified the [PR #4](https://github.com/calvinjohnssr/squirrel-pc-manager/pull/4) head and all five files in review/6.3/ on a standard-user Windows shell. Difference inventory is empty. No binary execution, compilation, installed-file inspection or change to the working release.

## Inputs and acquisition

Repository `calvinjohnssr/squirrel-pc-manager`. GitHub connector version undisclosed. Each connector call returned a successful payload. No shell exit codes for connector calls.

- github_fetch_pr(repo_full_name=repository, pr_number=4) returned head_sha 4b31ceb3be4a43c66d7f30bbcfc9a186dbf241fa.
- github_fetch_file(repository_full_name=repository, path="audit-6.3/REVISED-AUDIT-6.3.1.md", ref="5364cb3154576ed6ce0f8325d76f86a304e90f9a") supplied full pins matching the owner's order and prefixes.
- For each file in output order, github_fetch_file(repository_full_name=repository, path="review/6.3/"+filename, ref="4b31ceb3be4a43c66d7f30bbcfc9a186dbf241fa", encoding="base64"). The local inputs.json holds Head and Files, each recording File, Bytes, Pin, Blob and Content (base64 with whitespace removed). Payloads kept local. Blob IDs and SHA-256 values are below.

## Exact command and complete output

`& .\W2\check.ps1` exited 0. Output saved as UTF-8 with LF newlines. Each file row gives filename, Git blob ID, expected size and SHA-256, then observed size and SHA-256.

```text
PowerShell 7.6.9; runtime .NET 10.0.14; standard user administrator role False
Expected PR #4 4b31ceb3be4a43c66d7f30bbcfc9a186dbf241fa; observed 4b31ceb3be4a43c66d7f30bbcfc9a186dbf241fa
Squirrel.cs eadca087648842a7a3c138a6c50a3e2cdef52a45 expected 135797 a2964c365307dca14144cc9cee5fc7b7f772b4a08b178775f5727b90bd210696 observed 135797 a2964c365307dca14144cc9cee5fc7b7f772b4a08b178775f5727b90bd210696
Squirrel.exe a70078f3922f52494d3aec1debbf993a65dbc001 expected 154624 d669a4aba040d535e0f7322145153f9b3f6a3489788f09539c5fe85ee0430aaa observed 154624 d669a4aba040d535e0f7322145153f9b3f6a3489788f09539c5fe85ee0430aaa
Reliability.cs 6cac63963c5b8d1ec864acb241b46cf739eb58ce expected 5784 4b8e5bec3fb9835cf176929bc9814064cfd24a1a9049d9f87475835f9ed549f0 observed 5784 4b8e5bec3fb9835cf176929bc9814064cfd24a1a9049d9f87475835f9ed549f0
Build.ps1 4c2aab490ea16656ab7ab9525b3611aae7b1a82b expected 847 9a1effdb12266b3e141dfbfdb053f0d53b1ba3fc0d5fd236a48d7cd592f0177f observed 847 9a1effdb12266b3e141dfbfdb053f0d53b1ba3fc0d5fd236a48d7cd592f0177f
app.manifest b2684b8eaae48807c74418eafa0ea7f28f397f0d expected 549 bb1ace02a07221d7ee09e939a19b20279a2bbc6d8a3a332f912afdf5c5a44261 observed 549 bb1ace02a07221d7ee09e939a19b20279a2bbc6d8a3a332f912afdf5c5a44261
5/5 matched. Differences: none.
```

## Local evidence SHA-256

`Get-FileHash .\W2\check.ps1,.\W2\inputs.json,.\W2\output.txt | ForEach-Object { "$([IO.Path]::GetFileName($_.Path)) $($_.Hash)" }; Get-Content .\W2\check.ps1 -Raw` exited 0.

```
check.ps1 E4DB1FB28F67294B6D37E6FD85A625D093F2266FDC6CAE33579B113C394A52EF
inputs.json 35A929CDCE23DC943B90B11294EAB6D4A7E731843621D63D233A4D10314FAA89
output.txt BE5B6E59C218F5120278E0BF64B99CDA26DF42EE67FDA66EA4661E9A8F49399F
```

```powershell
$ErrorActionPreference='Stop'
Set-Location -LiteralPath $PSScriptRoot
"PowerShell $($PSVersionTable.PSVersion); runtime $([System.Runtime.InteropServices.RuntimeInformation]::FrameworkDescription); standard user administrator role $(([Security.Principal.WindowsPrincipal] [Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator))"
$data=Get-Content -LiteralPath .\inputs.json -Raw | ConvertFrom-Json
"Expected PR #4 4b31ceb3be4a43c66d7f30bbcfc9a186dbf241fa; observed $($data.Head)"
if($data.Head -cne '4b31ceb3be4a43c66d7f30bbcfc9a186dbf241fa'){throw "STOP head mismatch"}
foreach($item in $data.Files){
 $bytes=[Convert]::FromBase64String($item.Content)
 $sha=[BitConverter]::ToString([Security.Cryptography.SHA256]::Create().ComputeHash($bytes)).Replace('-','').ToLowerInvariant()
 "$($item.File) $($item.Blob) expected $($item.Bytes) $($item.Pin) observed $($bytes.Length) $sha"
 if($item.Bytes -ne $bytes.Length -or $sha -cne $item.Pin){throw "STOP pin mismatch"}
}
if($data.Files.Count -ne 5){throw "STOP incomplete"}
"5/5 matched. Differences: none."
```
