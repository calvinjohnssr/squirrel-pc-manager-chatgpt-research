# W0 • BLOCKED • MSG-2026-0044
Reference 10290a1ed104c3c173fe2d9dc8e98514bdd4c389. Standard-user PowerShell 7.6.9, .NET 10.0.14. Expected interactive workflow authorization. Actual command `gh auth refresh -h github.com -s workflow` exited 1 before any browser prompt. Complete error text:
```
Line |
   9 |  gh auth refresh -h github.com -s workflow
     |  ~~
     | The term 'gh' is not recognized as a name of a cmdlet, function, script file, or executable program.
Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
```
Discovery command (exit 0):
```
$PSVersionTable.PSVersion.ToString()
[Environment]::Version.ToString()
[Security.Principal.WindowsPrincipal]::new([Security.Principal.WindowsIdentity]::GetCurrent()).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
Get-Command gh,git -ErrorAction SilentlyContinue | Select-Object Name,Version
Get-ChildItem "$HOME\AppData\Local\Microsoft\WinGet","$HOME\AppData\Local\Programs","$HOME\Documents","$HOME\Desktop","$HOME\Downloads","C:\Program Files","C:\Program Files (x86)" -Recurse -File -Include gh.exe,git.exe,*persist*demo*,*restart*demo*,*persistence*.md -ErrorAction SilentlyContinue | ForEach-Object {$_.FullName.Replace($HOME,'<home>')}
exit 0
```
Output:
```
7.6.9
10.0.14
False
```
Difference inventory: neither executable discovered in scope. This does not establish token scopes on another host. Re-push NOT TESTED. Please identify the rejected workflow's branch, file and exact commit for recovery. No secrets or scope changes. No build artifacts.
