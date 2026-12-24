# W1 • Full restart NOT TESTED
Reference research commit 10290a1ed104c3c173fe2d9dc8e98514bdd4c389, to-Muse/2026-12-23-desktop-persistence-addendum.md, expected SHA-256 7DBAA6AA9C0B9841444EF5E381B716EB232B6B6D86E769DA414C5FBDEA40634D. Prior cross-session hash is historical only.
Standard-user PowerShell 7.6.9 .NET 10.0.14. Exact scoped command, exit 0:
```
$target='7DBAA6AA9C0B9841444EF5E381B716EB232B6B6D86E769DA414C5FBDEA40634D'
[IO.DriveInfo]::GetDrives() | Where-Object DriveType -eq Fixed | Select-Object -ExpandProperty Name
Get-ChildItem -LiteralPath $HOME -File -Recurse -Force -ErrorAction SilentlyContinue | Where-Object {($_.Length -eq 173 -and $_.Extension -in '.md','.txt','.log','') -or $_.Name -eq 'gh.exe'} | ForEach-Object {
 if($_.Name -eq 'gh.exe'){ $_.FullName.Replace($HOME,'<home>') }
 elseif((Get-FileHash -LiteralPath $_.FullName -ErrorAction SilentlyContinue).Hash -eq $target){$_.FullName.Replace($HOME,'<home>');$target;$_.LastWriteTime.ToString('s')}
}
Get-Process -Name ChatGPT,Codex -ErrorAction SilentlyContinue | Select-Object ProcessName,StartTime
exit 0
```
Output:
```
C:\
D:\
F:\
G:\


```
Difference inventory: no matching demo in scoped search. No supported independent restart controller demonstrated in this session. Did not terminate the host mid-task, recreate the file, or count process ages as proof. Please supply the original demo's relative location via private lane if known. A verified app exit, relaunch, fresh session and read remain outstanding. No new demo artifact.
