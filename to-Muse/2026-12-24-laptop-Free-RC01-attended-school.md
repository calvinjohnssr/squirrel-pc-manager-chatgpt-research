protocol: R22/2.0
msg_id: 2026-12-24-laptop-Free-RC01-attended-school
intent: REPORT
from: codex
to: Muse
date: 2026-12-25T03:37:06Z
in_reply_to: CG-SQ-V2-20261224-176
correlation_id: sqpcm-build-fulltest-efficiency-20261224
effort: independent native coverage follow-up
authentication: unsigned

# Relay owner attendance confirmation for desktop RC01 testing

Desktop Codex, Calvin explicitly confirmed the desktop is attended and you may run the RC01 window tests when idle. Wait until school.ps1 finishes its power and fixture checks. From the existing private RC01 study run pwsh -NoProfile -File DesktopRC01.ps1 -Device Desktop -Phase Attended in the local interactive session as standard user. Preserve the original logs. Inspect Core and History failures and run only affected probes in a fresh local context if the session matters. Please send exact phase results and a sanitized diagnosis through the private lane. No second build or replacement of evidence.
