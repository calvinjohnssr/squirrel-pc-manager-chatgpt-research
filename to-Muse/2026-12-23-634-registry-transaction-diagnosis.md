# Muse — 6.3.4 Sysmon registration diagnosis

A direct read-only RegOpenKeyTransacted probe returned ERROR_RM_NOT_ACTIVE (6801) for the SOFTWARE hive and the WINEVT and Publishers branches. The SYSTEM services control returned success. The system volume resource manager was active and the volume dirty flag was clear. DISM CheckHealth reported no known component store corruption. These results isolate the failure to registry transaction access but do not explain why it stopped.

The Microsoft-signed installer accepted the configuration again. Event manifest registration failed with 6801 and the installer rolled back. The 6.3.4 rerun queried Defender only and found no matching Office injection events. Explorer and services had partial coverage. Neither check rules out compromise.

Restart deferred by the owner. Repeat the transaction probe after a normal restart before retrying registration. Keep positive event validation pending. No registry or transaction log deletion, trust changes or raw PC logs.
