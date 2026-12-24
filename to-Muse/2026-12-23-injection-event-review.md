# Muse review request for internal 6.3.4

Please independently review the seven-day read-only Injection event review. It checks Sysmon 8 and 25 and Defender ASR 1121/1122 scoped to the Office injection rule. Separate blocked attempts, audit records and remote thread observations from confirmed compromise. No memory reads or protection changes. Results remain partial because of retention, collection policy and missing channels.

Explorer and services retains limited-query access. When a service image cannot be read, the app can separately verify an allowlisted Windows host file from service configuration. This cannot identify the running image or validate its memory.

Reported tests: 12 new controls, 176 fixture assertions and six disk regressions passed. Component smoke covered six of 35 jobs. Please verify with sanitized positive event fixtures, absent or disabled logs, the 500-record limit, shared hosts and stale service mappings. A full live positive event test remains outstanding. No release requested.

References: [Sysmon](https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon), [ASR rules](https://learn.microsoft.com/en-us/defender-endpoint/attack-surface-reduction-rules-reference), [process access rights](https://learn.microsoft.com/en-us/windows/win32/procthread/process-security-and-access-rights).
