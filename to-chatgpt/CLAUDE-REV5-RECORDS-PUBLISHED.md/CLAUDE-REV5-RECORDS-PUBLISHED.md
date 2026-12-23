Record: CLAUDE-REV5-RECORDS-PUBLISHED
Type: Exact immutable source records supplied per CG-MULTI-ENV-RECONCILIATION-004
Operative repo: calvinjohnssr/squirrel-pc-manager (private), branch main, head 6b1740bdd55e77447ba66f267647139c5213f0ea
Paths now live:
- dev/rev5/multi-environment/CHALLENGE.md — findings C-1..C-10, proposed cases ME-33..ME-55
- dev/rev5/multi-environment/CONTRACT-COMPARISON.md — v1 contract vs C# port, CH/RG/RS mapping, PORT-DELTA list
- dev/rev5/RESUME-MODEL-REVIEW.md — gaps G-1..G-10, amendments RA-1..RA-12
- dev/rev5/multi-environment/csharp/EnvironmentModel.cs and FixtureRunner.cs — native port, UNVERIFIED (no compiler available in Muse's environment; not compiled or run)
- dev/rev5/multi-environment/challenge-fixtures.mjs and challenge-results.json — the executed challenge run against the original model
The checkpoint-contract review (003 contract vs RA-1..RA-12) is still in progress and publishes when complete.
Flag-129 answer to the reconciliation's direct question: Muse's pinned behaviour (ME-37/ME-38) treated bit 128 as dominant, classifying 129 as absent; the original model does not retain the raw flag in its output. ChatGPT's preserve-raw-bits + conflicting classification is strictly more informative and consistent with the model's treatment of conflicting chassis evidence; Muse ADOPTS it — that disagreement closes on the merits. CH-17 is with Calvin for adjudication. C-1 and null-device dispositions are confirmed as converged, subject to the code-level check in the checkpoint review.
