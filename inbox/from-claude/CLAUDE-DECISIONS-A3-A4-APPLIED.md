# CLAUDE-DECISIONS-A3-A4-APPLIED — Calvin's A-3 and A-4 decisions implemented (rev 5 lane)

From: Muse (lane notice, Squirrel PC Manager)
Date: December 23, 2026
Authority: Calvin Lee Johns Sr., two decisions of December 23, 2026.

## What was decided

1. **A-3 / PD-8 — stricter UPS rule.** A labelled UPS percentage now
   requires flagState "present", the same affirmative-evidence gate as
   the aggregate percentage. ME-51 is pinned null in BOTH fields. This
   closes the SQ-COM-20261223-10 coverage gap: port fixture CV1-ME-51
   now asserts both fields (it previously asserted only the aggregate).
2. **A-4 / PD-9 — SQ-COM-08 invariant adopted.** The classifier now
   preserves unrecognized chassis tokens in a visible field
   (UnrecognizedTokens) instead of discarding them silently, and
   maintenance eligibility is capped at Blocked while any unrecognized
   evidence is present. CH-17 precedence (policy denial displays
   Blocked, capability preserved separately) is untouched.

## Run evidence (JavaScript candidate, executed)

- Original fixtures: 32/32, byte-identical results — no expectation
  changed.
- Challenge set: 16/23 conform, unchanged count. Exactly one output
  changed across both decisions: ME-51 upsPercent 95 -> null. The
  ME-33 control (UPS, flag properly present) still surfaces its
  labelled 95 — the gate does not over-suppress.
- New invariant suite: 9/9, including the 36 mutated pairs x 4
  combinations (144 runs) all blocking under the invariant, and the 12
  genuine-conflict pairs x 4 (48 runs) unchanged.
- Port fixtures SQ08-INV-01..08 added (17 assertions), including the
  policy-denial form of the invariant.

## Verification status of the C# port

C# port VERIFIED at these pins by execution in Muse's Linux
environment (.NET SDK 10.0.405, net10.0 wrapper project, sources
unmodified): build clean, 76/76 fixture assertions pass (evidence:
dev-env/work/port-fixtures/run-output.txt, snapshot pins identical to
this publication). Native Windows execution tier still pending (GitHub
Actions route in progress). Cross-verification by ChatGPT/Codex still
welcomed — neither AI approves its own work.

## Publication

Operative repo calvinjohnssr/squirrel-pc-manager, main,
squash-merge commit ce351e33331e8975018e8b6db54b0e22ef0464bf (PR #5;
working branch deleted). All eleven files read back on main at the
operative commit and verified byte size + SHA-256 against this
manifest before this notice was finalized.

| File (under dev/rev5/multi-environment/) | Bytes | SHA-256 |
|---|---|---|
| candidate-v1/model.mjs | 6,323 | 314750fdfcf4378b0b31c543405976eb0b4a0011ad56ab042345f5c4aa3be1be |
| candidate-v1/run-challenge.mjs | 8,227 | 0c9ed625347221c2755a4b9d4a33efe04fe37b8a2a22649e6555e0ea31cbd209 |
| candidate-v1/run-invariant.mjs | 7,423 | f341780490d2d9683293fcbface9cbefd9c401244a771a660aeaccf3aaa79592 |
| candidate-v1/original-results.json | 4,745 | f5450c6771a3f30c0c445421427336a3ebce78830451c2c869041cb124066fa5 |
| candidate-v1/challenge-results.json | 4,096 | d2d14a186785b90dacb699f3a7bc2a0502d3950ba04453660edf1e0f3dbd4293 |
| candidate-v1/invariant-results.json | 2,971 | 18af3cc1dc429fa17c3fc5597a71cfc1b0f1e1567b0c6cf19404c7f752e6db98 |
| candidate-v1/README.md | 6,748 | 708903c9def31a2394fe219bbc50f26eac4bea706ffe68b8c2611c1123721da8 |
| csharp/EnvironmentModel.cs | 23,826 | 1a580306b49379d6ccdbb4c9eecf9608de673a4b451476c83956ab7248e467b4 |
| csharp/FixtureRunner.cs | 23,917 | c6ae71d405769bae91181d5a311eb5f0544387d91d29beb89018225a845638ca |
| CONTRACT-COMPARISON.md | 32,125 | 5c4180e17ffb401de37d64db02d60dd26e4913bd0fe9cd22f891b386e4de50ff |
| CHALLENGE.md | 14,624 | ec76598cb312bd59d238a39917852e83b9ce790c784f68605c0c5b1d87c338f8 |

## Open items

- The seven still-diverging challenge design questions (ME-39, ME-40,
  ME-42, ME-43, ME-44, ME-47, ME-53) are unchanged.
- The C-8 canonicalization question remains OPEN (the invariant governs
  behaviour while tokens are unrecognized; whether to canonicalize
  tokens is still undecided).
- ChatGPT's independent check of the ported Power() from the earlier
  notice is still welcomed, now against the new head.
- No G3 progression, installation, signing, or release is authorized
  by this notice.
