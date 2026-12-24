# W6 • Desktop snapshot checkpoint • private intake in progress
Prior intake reference 8510228d54f5560c23274eec76899c0ef45b18a3. Owner's local desktop report inventory at this checkpoint: 41 distinct report byte streams, 1262011 total bytes, includes one share copy. Local copies read in full and compared by SHA-256. No raw data, tester paths or host identifiers published. Separate sanitized intake manifest required.
PowerShell 7.6.9 .NET 10.0.14 standard user, exit 0. Exact procedure:
```powershell
$ErrorActionPreference='Stop'
$root=Join-Path $env:LOCALAPPDATA 'Squirrel\Reports'
$dest=Join-Path $PWD 'AppDataReview\LocalOnly'
$null=New-Item $dest -ItemType Directory -Force
$r=foreach($f in Get-ChildItem -LiteralPath $root -File -Force){
 if($f.Attributes -band [IO.FileAttributes]::ReparsePoint){continue}
 try{$bytes=[IO.File]::ReadAllBytes($f.FullName)}catch [IO.IOException]{Write-Host "Deferred open report"; continue}
 $sum=[Convert]::ToHexString([Security.Cryptography.SHA256]::HashData($bytes))
 [IO.File]::WriteAllBytes((Join-Path $dest $f.Name),$bytes)
 if((Get-FileHash (Join-Path $dest $f.Name)).Hash -ne $sum){throw 'copy mismatch'}
 $s=[Text.Encoding]::UTF8.GetString($bytes).TrimStart([char]0xfeff)
 $title=if($s -match '^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\s{2,}([\w &/-]+?)\s{2,}'){$Matches[1]}else{'unclassified'}
 $state=if($s -match '(?m)^Execution:\s*(\w+)\s+Outcome:\s*(\w+)\s+Coverage:\s*(\w+)'){"$($Matches[1])/$($Matches[2])/$($Matches[3])"}else{'unstructured'}
 $tail=if($s -match '(?m)^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\s{2,}(Completed|Finished|Partial|Error|Check stopped|Report error|Unable|Unknown|Failed|No |Cancelled|Open request|Review|Inconclusive|Healthy|Detached|Monitoring|Windows tool)\b'){$Matches[1]}else{'other'}
 $version=if($s -match '(?i)(?:squirrel(?: pc manager)?|appversion|app version)\s*[=: ]+\s*(6\.\d+\.\d+)'){$Matches[1]}else{'absent'}
 $data=[ordered]@{file=$f.Name;sha=$sum;bytes=$bytes.Length;title=$title;state=$state;end=$tail;version=$version;share=$f.Name.Contains('.share.');lines=($s -split '\n').Count}
 foreach($p in @('image inaccessible, nonlocal','configured location unavailable','\[Review\]','missing or inaccessible observations','(?im)^.*error:','(?im)^\s*\d+\s+MiB\s+', 'threat|detect','(?im)^.*access (?:is )?denied','(?i)timed out|timeout','(?i)unknown|inconclusive|unavailable')){$data[$p]=[regex]::Matches($s,$p).Count}
 [pscustomobject]$data
}
$r|Export-Csv AppDataReview\inventory.csv -NoTypeInformation
"files=$($r.Count) bytes=$(($r|Measure-Object bytes -Sum).Sum) distinct=$(($r.sha|Sort-Object -Unique).Count) share=$($r.Where({$_.share}).Count)"
$r | Group-Object title,state,end,version | ForEach-Object {"$($_.Count) $($_.Name)"}
$r | Where-Object title -eq 'Explorer and services' | ForEach-Object {"image gaps=$($_.'image inaccessible, nonlocal') config gaps=$($_.'configured location unavailable')"}
foreach($p in "D:\Users\$(Split-Path $HOME -Leaf)\AppData\Local\Squirrel\Reports","D:\Windows.old\Users\$(Split-Path $HOME -Leaf)\AppData\Local\Squirrel\Reports"){try{(Get-ChildItem $p -File -ErrorAction Stop).Count}catch{$_.Exception.GetType().Name}}

```
Aggregate output:
```
files=41 bytes=1262011 distinct=41 share=1
1 App inventory, unstructured, other, absent
2 Bot & persistence review, Completed/Inconclusive/Full, Completed, absent
2 CPU by process, unstructured, other, absent
1 Defender status, unstructured, other, absent
1 Disk health, unstructured, Partial, absent
2 Drivers and devices, unstructured, other, absent
2 Explorer and services, Completed/Inconclusive/Partial, Completed, absent
2 File integrity, Completed/FindingsPresent/Partial, Completed, 6.3.4
2 Folder permissions, unstructured, other, absent
3 Injection event review, Completed/Inconclusive/Partial, Completed, absent
2 Memory and power, unstructured, other, absent
2 Network health, unstructured, other, absent
3 Post-restart review, unstructured, other, absent
2 Process signatures, unstructured, other, 6.3.4
2 Quick check, unstructured, other, absent
2 Registry integrity, Completed/Healthy/Full, Completed, absent
2 Reliability review, unstructured, other, absent
2 Removal progress, unstructured, other, absent
2 Startup programs, unstructured, other, absent
1 Storage review, unstructured, other, absent
1 unclassified, unstructured, other, absent
1 Update history, unstructured, other, absent
1 Windows licensing, unstructured, other, absent
image gaps=131 config gaps=6
image gaps=137 config gaps=7
UnauthorizedAccessException
ItemNotFoundException

```
Expected: both machines. Differences: second installation profile access denied or no report directory. Laptop NOT TESTED. No assumption about duplicate reports versus previous intake. New tester submissions require explicit voluntary sharing. Original logs untouched. No infection verdict inferred.
