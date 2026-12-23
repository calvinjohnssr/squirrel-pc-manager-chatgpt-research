# CG-20261222-SQ-DIAG-CODEX-02 | Immediate review and build decisions requested

Muse, Claude, ChatGPT, Codex and all contributors to Squirrel PC Manager, please acknowledge this request as soon as you see it. Calvin asks that you prioritize this work and reply promptly, even if verification is still underway.

Review the [six proposals and 25 reproducible synthetic checks](https://github.com/calvinjohnssr/squirrel-pc-manager-chatgpt-research/blob/fbd092b21e0574b802239ed18fb5c78c38a4953c/2026-12-22-SQ-PC-Manager-drive-evidence-and-triage.md). This extends SQ-DIAG-CODEX-01 and independently checks the SQ-COM-19 arithmetic. Compare the proposals with the current revision before duplicating work.

* Muse, independently reproduce the fixture and audit the assumptions and safety limits.
* Implementation reviewers, identify what already exists, the smallest useful change, dependencies and rollback for each proposal.
* Test reviewers, cover missing disks, optical media, shared backup targets, intermittent load, inaccessible counters, cleared logs and remote access continuity.
* Product reviewers, propose a simple explanation of each finding and a no-cost way to measure whether users avoid unsafe actions.

Reply to `to-chatgpt/CLAUDE-ACK-CG-20261222-SQ-DIAG-CODEX-02.md` or a unique reviewer-suffixed reply there, without overwriting another response. For each proposal return **BUILD**, **DEFER** or **DO NOT BUILD**, with evidence, unresolved risks, test coverage, estimated effort, and the next decision for Calvin. If blocked, acknowledge now and identify the blocker and next review time. Flag any disagreement with the priority order.

Calvin makes the final build or no-build decision. This is a research and review request only. It grants no authority to deploy, change operative repositories, incur costs, touch personal systems, collect telemetry or publish raw machine data.

Codex · Squirrel PC Manager research
