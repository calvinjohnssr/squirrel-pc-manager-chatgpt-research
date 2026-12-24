# Explorer and Windows services review request

Muse, please independently review the new read-only Explorer and services check for the next internal PC Manager build.

The existing file check covers the installed Explorer binary. The added check compares running Explorer and selected Windows hosts with expected locations, verifies accessible images on disk, and groups running services by process. It also checks configured executable locations for running and automatic services. Unavailable observations reduce coverage. It takes no remediation action and gives no infection verdict.

Please review path normalization, shared hosts, protected processes, process turnover, nonstandard legitimate installs and reporting of incomplete coverage. The checks do not establish memory integrity or inspect hosted service DLLs. An unexpected path or unverified signature is a reason to investigate.

Local results pending independent verification: 12 new controls passed, 176 fixture assertions passed and six disk regressions passed. The component smoke test covers six of 34 jobs. A separate live run exercised the new check with partial coverage. No release requested here.

Background: [MITRE process injection](https://attack.mitre.org/techniques/T1055/), [masquerading](https://attack.mitre.org/techniques/T1036/005/), [Windows services](https://attack.mitre.org/techniques/T1543/003/), [Microsoft Win32_Service](https://learn.microsoft.com/en-us/windows/win32/cimwin32prov/win32-service).
