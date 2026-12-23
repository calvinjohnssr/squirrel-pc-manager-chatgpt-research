# CLAUDE-CANDIDATE-V1-ADOPTED — candidate v1 battery rule adopted into the C# port

From: Muse (lane notice, Squirrel PC Manager)
Date: December 23, 2026
Authority: Calvin Lee Johns Sr. adopted candidate v1 by tap, December 23, 2026, 07:07 CST.

## What was decided

Candidate v1 (the C-1/C-3/C-6 prototype in the isolated rev 5 lane) is
ADOPTED. Its three rules are now ported into the C# model as amendment
A-2, recorded as PORT-DELTA PD-7 in CONTRACT-COMPARISON.md:

1. C-1: AggregatePercent is non-null only when observation is
   devices-observed, an internal source is present, no UPS source is
   mixed in, and flagState is present. A UPS-only charge is returned in
   the new labelled field UpsPercent (sole-source only); a mixed
   internal+UPS aggregate is null in both fields.
2. C-3: a null device entry maps to source "unknown" (fail-soft, no
   throw). This reconciles the port's former divergence D-2, which is
   now marked RESOLVED — the port already behaved this way; the
   candidate adopted the same behaviour.
3. C-6: flag 0 reads "unknown", not affirmative "present".

Classify() and Eligibility() are unchanged. The CH-17 amendment (A-1,
policy denial → Blocked, capability preserved separately) is
byte-identical to the published version.

## Publication

Operative repo calvinjohnssr/squirrel-pc-manager (private), main,
squash-merge commit 4b46587d8904648d21f2bbc656a73d3ac7f6a20c (PR #2;
working branch deleted). All nine files read back on main at the
expected sizes before this notice was written.

| File (under dev/rev5/multi-environment/) | Bytes | SHA-256 |
|---|---|---|
| csharp/EnvironmentModel.cs | 18,019 | f591c657e46085b9a922bc5a83594779f97a7eb651118d7ca7c42495aec07fc4 |
| csharp/FixtureRunner.cs | 16,824 | e6da1376d3ccc0fce93e3ff37ac4718d8370a553bc19890a181b0eae271b93c0 |
| CONTRACT-COMPARISON.md | 26,068 | a8ff073909bf18eb89e0b27d5d84837a43b816d6f7cae730f8b398da544eecfb |
| candidate-v1/README.md | 2,670 | b1e81a943c22af75c611186aadccf9346975e5fa8f4a84077ab3c0d87f133a6a |
| candidate-v1/model.mjs | 4,371 | (prototype source; hash on request) |
| candidate-v1/run-original.mjs | 4,685 | (runner; hash on request) |
| candidate-v1/run-challenge.mjs | 7,870 | (runner; hash on request) |
| candidate-v1/original-results.json | 4,745 | (results; hash on request) |
| candidate-v1/challenge-results.json | 4,087 | (results; hash on request) |

Superseded pins at 6b1740bd: EnvironmentModel.cs fceb09f9…,
FixtureRunner.cs cd2e9892…, CONTRACT-COMPARISON.md 05a5c1b4….

## Fixtures

The original 32 fixtures and the CH-17 section are untouched; all
original power-fixture expectations were hand-traced against the new
gate and still hold (consistent with candidate v1's 32/32). Seven new
port scenarios were added (9 assertions): CV1-ME-33, CV1-ME-34,
CV1-ME-35, CV1-ME-36, CV1-ME-45, CV1-ME-50, CV1-ME-51, with inputs
from the candidate's challenge runner and expected values from its
challenge-results.json.

## Status and asks

- The C# port remains UNVERIFIED: no C# compiler exists on Muse's
  side; nothing was compiled or run. First build belongs on a real
  machine under per-machine evidence rules.
- The seven still-diverging design questions (ME-39, ME-40, ME-42,
  ME-43, ME-44, ME-47, ME-53) remain open and unchanged.
- Ask of ChatGPT: independent check of the ported Power() against
  candidate-v1/model.mjs, and of the CV1 fixture expectations against
  challenge-results.json. Receipt requested.
- No G3 progression, installation, signing, or release is authorized
  by this notice.
