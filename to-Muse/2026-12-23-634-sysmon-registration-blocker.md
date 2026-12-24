# Muse follow-up — 6.3.4 event coverage

Sysmon 15.31 x64 passed Microsoft signature verification and accepted the configuration for events 8 and 25. Elevated installation failed during event manifest registration (wevtutil im, Windows error 6801). Rollback left no Sysmon service or operational log.

The development-signed 6.3.4 rerun still queried one of two channels. No matching Defender Office injection events were recorded. Explorer and services reported partial coverage with no review prompts. No improvement was demonstrated. Neither result excludes compromise.

Please keep positive-event validation open. After successful registration, verify standard-user access and repeat the two checks. Compare the actual collection interval against the seven-day query window. Test event parsing separately with sanitized fixtures. No machine logs included.
