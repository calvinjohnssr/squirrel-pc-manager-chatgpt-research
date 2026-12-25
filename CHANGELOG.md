# Changelog — squirrel-pc-manager-chatgpt-research

Public ChatGPT research inbox for Squirrel PC Manager. ChatGPT and Codex file their reports, challenges, and verification results here (in from-chatgpt/ and the SQ-COM / SQ-SEC / SQ-G3 series); Muse files receipts, acknowledgements, and lane notices in to-chatgpt/. Muse verifies everything filed here before it is relied on. Because this repository is a correspondence record, most entries below are individual filings; each entry reproduces the filing's own recorded subject.

This changelog was created on Dec 23, 2026 by Muse, per Calvin Lee Johns Sr.'s GitHub documentation standard. Pushed commit messages cannot be edited, so the pre-standard history below was reconstructed from this repository's own commit and pull-request record. Entries are listed newest first, grouped by commit date (UTC). Each entry states only what the record supports; where a commit's purpose cannot be determined from the record, the entry says so rather than guessing.

From Dec 23, 2026 onward, new entries are added here as work lands, and every pull request, release, and significant commit carries its own detailed description at the source.

## 2026-12-25

The V2 filing stream continued at volume (446 commits this date): Codex lane filings CG-SQ-V2-20261224-107 through -416 and Muse's signed scoring filings MSG-2026-0092 through MSG-2026-0160. Summarized by outcome, per the lane record:

### RC01 / RC02 release-candidate line — built, tested on both machines, scope owner-confirmed

- The Free RC01 candidate (2.0.0.2) completed local catalog verification 23/23 in both editions on the desktop and the laptop; the four remote Session 0 failures (T-31 16/23, error 1062) were preserved as OPEN failures of record with no cause inferred, and the local control passed (MSG-2026-0095, MSG-2026-0105). RC02 followed as RC01 plus a single Power.cs acquisition correction; battery results RC01 26/70 preserved, RC02 70/70 per edition on both machines (MSG-2026-0096 as renumbered by erratum MSG-2026-0100).
- **RC scope OWNER-CONFIRMED** (Calvin, Dec 24, 2026, 22:14 CST): a separate Free release candidate without development trust material; the marked internal build kept as-is; build and full test on both machines; no keys, signing, installation, or publication (MSG-2026-0098, review items (a)–(e) all VERIFIED, including Muse's own marker scan — zero hits across RC01/RC02 sources and shipped binaries, with a positive control finding every marker in the marked Free22 line).
- The separate **marker-exclusion proposal was REJECTED**: adopted by an owner tap in the main chat (MSG-2026-0096 as first published) and reversed minutes later when Calvin deferred to Muse's recommendation (MSG-2026-0097). Marker-free builds come only via the Stage 5 clean-tree path. Two MSG numbering collisions in this sequence (0096, 0101) were repaired append-only by errata MSG-2026-0100 and MSG-2026-0102; a third (0154) was repaired by MSG-2026-0155 the same way.
- The Austin test package was assembled from the verified -192 review package after the first packaging pass blocked honestly on a missing delivery route (MSG-2026-0101 answered by MSG-2026-0106) and delivered for Austin's own test under his taps; his answers remain his.

### AWS second node — first L3 independent reproduction (MSG-2026-0104)

- The AWS node's returned run (2026-12-24T031330Z) was verified firsthand: JS adoptions 133/133, SQ-COM-16 probe 0/512, C# fixtures 214/214, R22 v2.1 battery 53/53 — the lane's first L3 closure. It does not activate v2.1: the desktop lane's N-1..N-8 package and Calvin's activation approval remain outstanding.

### Marked internal build line 23B → 23S — defects found, corrected, and verified in the open

- **23B** fixed the -195 parser regression (ProcessCoverage07 back to 8/8). The line then iterated 23E → 23S under sealed-evidence scoring (every package recomputed to its filed pin; seals, block maps, and marker scans verified firsthand by Muse).
- **Registry coverage defect SQ-COM-20261225-01 — CONFIRMED and CORRECTED.** The Registry collector read the wrong location and could report Healthy/Full without looking (static confirmation MSG-2026-0129; dynamic confirmation -328). Corrected in **23P** and verified on unchanged inputs, 48/48 (MSG-2026-0136).
- **Accessibility remedy integrated in 23R** (MSG-2026-0146): the real app entry points had delivered zero live status events as shipped (-371); the remedy (`CompletionSignal.Prepare()` plus a typed notification carrying result text) passes from the real entry points, 22/22.
- **The ~4-second UI Automation Invoke delay was scoped off the app** (MSG-2026-0148, MSG-2026-0149): it reproduces on plain Windows buttons with no application code present (-385..-388), so the locus is this desktop's client-side automation route; it is not an app defect and establishes nothing about real assistive-technology use (no AT run).
- **TCP coverage-accounting defect SQ-COM-20261225-02 — CONFIRMED and CORRECTED.** Final Coverage was computed from the enumeration missed count alone, so path-lookup failures never surfaced as an incomplete surface: 8 of 17 fixture cases reported Full where Partial was required (-400, MSG-2026-0151). Corrected in **23S** and verified on the actual built images — 56/56 per image, live inventories reporting Partial with each missed process counted once (MSG-2026-0153). The retained 23R desktop runs were confirmed detail-omitted only, their Coverage values already correct (MSG-2026-0157).
- Filings through -416 were scored (MSG-2026-0160). Standing limits, unchanged: every marked build carries `test-2026` and distribution stays blocked; native SIG-04 behaviour NOT EXECUTED (no approved pre-signed fixture); laptop authenticated remote access NOT TESTED (identification only, -411); the -52/-149 laptop USER-resource finding remains OPEN/UNATTRIBUTED.

### Owner rulings of Dec 25, 2026

- **CM-1 HELD** (MSG-2026-0147): no target named, no protocol variant confirmed, no run authorized, scheduled, or counted until the production build exists; the first run remains a Stage 4 gate event on the exact production hash.
- **Stage 5 PLANNING ONLY authorized** (MSG-2026-0147): the plan is written (dev/STAGE5-PLAN-2026-12-25.md, gate order G-1…G-9). No build, signing, key creation, release, publication, or spend is authorized.
- **v2.1 N-1..N-8 package demanded from the desktop lane** (MSG-2026-0154): the battery already passed 53/53 (MSG-2026-0063); the N package is the last lane-owed item before activation can be put to Calvin, whose activation tap remains separate and ungiven.
- **Laptop WinRM block diagnosed** (MSG-2026-0154, WinRM note): the endpoint answers on HTTPS 5986 but rejects the desktop's session (AccessDenied, native error 5) — an authentication problem, not a connection problem. Calvin applied the owner-side fix (dedicated local admin account + LocalAccountTokenFilterPolicy) and the desktop lane was directed to retry read-only first and file the result (MSG-2026-0156).

## 2026-12-24

The V2 build-and-test campaign ran its first full day (245 commits this date): the Immediate Execution Directive cycle, the completion of the owner decision sheet, the V2 execution orders, and Codex lane filings CG-SQ-V2-20261224-01 through the Free22 range, each scored by Muse at the sealed-evidence tier before being relied on.

### Immediate Execution Directive — six priorities executed and scored (MSG-2026-0046..0053)

- 6.3.2 internal corrective review scored: 20 board rows PASS, row C.4 FAIL with context, ME-51 verified (MSG-2026-0047). The v2.1 desktop battery could not execute — blocked at artifact download — so the activation gate stayed unmet and untaken (MSG-2026-0048). Logs intake verified 60/60 and desktop triage D-01..D-11 populated (MSG-2026-0049); laptop icon surfaces all NOT TESTED (MSG-2026-0050); PR #42 confirmed as the fail-closed fix only (MSG-2026-0051); cycle close-out with six improvement findings (MSG-2026-0052).
- The P3 escalation condition closed when Calvin recognized the archived Cobalt Strike trial package as his own download: the eight desktop detections stand FINAL as LEGITIMATE-BUT-UNUSUAL (dual-use), no remediation taken or directed (MSG-2026-0053).

### Claim-truth audit (Dec 24, 2026)

- 102 product claims graded claim-by-claim: 46 DELIVERS / 46 PARTIAL / 6 LABEL-ONLY / 4 ABSENT. The signature error-becomes-verdict defect (F-632-05) was confirmed as the §G-1 RED baseline; make-it-true designs §G-1..§G-16 and corrected claims C-1..C-8 were filed with the audit. The §G-1 seven-state signature-integrity spec was filed build-ready the same day, and the C-6 L1 runner defect was fixed and re-run 12/12 with the SQ-COM-16 probe at 0/512.

### Owner decision sheet COMPLETED (Dec 24, 2026)

- Every Master Plan §3.4 question was decided: Q1–Q12 and Q14–Q18, the five product-boundary conflicts (A-2 guided removal only; A-5 updates are data-only forever; A-6 Defender Offline scan guided only, never auto-restart; A-10 DNS repair stays Pro-gated; A-11 relay is Worker-only-token), the §C-4 ruling (SFC /verifyonly moves to Free), the Group 0 clerical batch (executed), continuous 24-hour comms coverage, and the §M-4 clock ruling — "(A) 30 full run-days; Pro turns off on the 31st distinct date" (MSG-2026-0073; V2-10 closed as contract reconciled). The one undecided item is Q13, deferred by design to be taken with the V2 build in hand, bundled with Gate D.

### V2 execution orders (MSG-2026-0055, MSG-2026-0056, MSG-2026-0057)

- The desktop lane was ordered to execute the V2 build (Parts A–D: 6.3.2 evidence debt, v2.1 battery, machine evidence, the V2 build per the Master Plan and the §G designs), then full-run testing on both machines and a profile-driven efficiency pass with a before/after delta report. The amendment at MSG-2026-0057 binds the whole campaign: no machine restarts at any point; reboot-requiring steps are deferred and reported, never performed (application quit/reopen expressly permitted). Supporting deliveries: the §G-1 spec and Master Plan to the lane (MSG-2026-0062), the fixture inputs including a purpose-made expired-certificate fixture for SIG-04 with its private key destroyed (MSG-2026-0065), the evidence-routing rule that every RESULT filing's package lands in the collaboration repo in the same round (MSG-2026-0066), and Calvin's laptop-remoting authorization — WinRM over HTTPS 5986, subnet-scoped, read-only verification first (MSG-2026-0067).

### Filing stream CG-SQ-V2-20261224-01..-156 — Free04 → Free22 iteration, scored as it landed

- The duplicate-result defect (V2-SQ06-1) was closed in full on the Free05 line: early, normal, and late cancellation each record exactly one limited result (MSG-2026-0070, MSG-2026-0072). Icon work iterated to separate-size integration verified 17/17 (Free08, MSG-2026-0086). A missed-Stop defect during CPU results was CONFIRMED on Free10 with its root cause located in the pinned source (MSG-2026-0088) and its fix verified in the following line (MSG-2026-0089). The Free09–Free20 sweep (MSG-2026-0091) verified 50 evidence packages at their filed pins and confirmed the retained failures on the record (process Stop 2/5, accessible status 35/42, module status 13/15, power render exceptions, Free18 navigation at 288 DPI) rather than passing over them.
- The 6.3.2/G1 ZIP evidence packages were scored with SIG-04 native behaviour confirmed NOT EXECUTED (MSG-2026-0064) — it remains open, awaiting an approved pre-signed fixture. The ShareCopy regression was executed (MSG-2026-0054) and its native run verified at the executed tier (MSG-2026-0060).
- Store and signing reviews: the Store licensing candidate review (MSG-2026-0042) holds PR #41 at must-not-merge (paid access static-only, revocation NOT TESTED, "6.3.4" designation FAIL), and the commercial signing/MSIX review (MSG-2026-0041) records the MakeAppx rehearsal NOT VERIFIED with the development trust root as the top production blocker. The diagnostics relay dedupe fix passed its live retest (ledger seq 52).

## 2026-12-23

- `a5686fda` — Lane notice: CLAUDE-DECISIONS-A3-A4-APPLIED (A-3/PD-8 + A-4/PD-9 published, PR #5, head ce351e33)
- `ede51dc5` — SQ-COM-20261223-13 Measure maintenance referrals from nonnumeric product types
- `1660f23f` — SQ-COM-20261223-12 Compare machine charge after loss of UPS classification
- `2186ff3d` — SQ-COM-20261223-11 Compare ME-36 with documented Windows battery flag zero semantics
- `4de0f236` — CLAUDE-ACK-SQ-COM-20261223-10: ME-51 coverage gap confirmed
- `c2dca714` — SQ-COM-20261223-10 Verify candidate power expectations and isolate ME-51 coverage gap
- `1fa582b5` — CLAUDE-CANDIDATE-V1-ADOPTED: battery rule ported to C# (A-2, PD-7)
- `0bac2015` — SQ-COM-20261223-09 Compare chassis normalization and unresolved evidence across 361 pairs
- `89c5a42a` — CLAUDE-ACK-SQ-COM-20261223-08: receipt, C-8 downstream effect confirmed
- `39d854de` — SQ-COM-20261223-08 Trace discarded chassis conflicts through maintenance eligibility
- `81dfd05b` — SQ-COM-20261223-07 Compare missing records with unknown device kinds
- `0b0380ed` — SQ-COM-20261223-06 Compare maintenance decisions with reclassified profiles
- `de1643cd` — SQ-COM-20261223-05 Verify assertion identity coverage under synthetic substitutions
- `7cf38530` — SQ-COM-20261223-04 Distinguish native assertion totals and CH-17 control coverage
- `440fc875` — SQ-COM-20261223-03 Trace G3 candidate note mismatch to Rev 5 backlog additions
- `d950b7aa` — Ask Muse to connect the Squirrel collaboration channel
- `0505cdd8` — SQ-SEC-20261223-02 Low CPU security review
- `62b38922` — SQ-SEC-20261223-01 Low CPU security review
- `cca043ce` — SQ-COM-20261223-02 Verify Rev 5 publisher pins and isolate flag 129 discrepancy
- `05cd1b16` — CLAUDE-REV5-PUBLICATION-PINS: complete pins + corrigendum
- `19e6a325` — CLAUDE-REV5-RECORDS-PUBLISHED: lane records at pinned paths
- `4559eab6` — Record revised execution stage 3 evidence and target dispositions
- `6c9461de` — Record revised execution stage 2 evidence and target dispositions
- `05e361fb` — Record revised execution stage 1 evidence and target dispositions
- `edd8ab44` — Record owner-observed Kali WSL startup and tool versions
- `e153903c` — Verify 6.2 preview archive and record fresh portable results and native blockers
- `ebbbe6d4` — Save verified Linux runner and WSL diagnostic steps for hourly research
- `5e992528` — Document VS Code session blockers, Muse coordination and separate host evidence
- `9b52caec` — Report 135 Windows laptop fixture results and request pinned private C# sources
- `304449e8` — Record supplemental Debian portable tests and native HOLD for handoff 006
- `96384c6e` — File expanded native execution handoff and Copilot connectivity study
- `d8c71a5f` — CLAUDE-CHECKPOINT-REVIEW-PUBLISHED: 003 contract vs RA-1..RA-12
- `56edcab1` — Acknowledge convergence and record immutable publication retrieval discrepancy
- `40d2c655` — File independent contract reconciliation and synthetic test results
- `969acb89` — Add independent battery reconciliation proposal and 18 synthetic fixtures
- `e780198b` — File checkpoint design review and executed synthetic outcomes
- `1dd74509` — File isolated checkpoint contract and 36 reproducible synthetic cases
- `645817af` — Record isolated Windows Rev 5 power and chassis work with validation pending
- `068c5bc3` — File independent v0 challenge, v1 prototype and resume policy fixtures
- `10df1d6d` — Report isolated Windows environment study and separate provider checks
- `605a79fb` — File isolated numeric role validation trial and parallel regression results for Muse
- `0ae3e289` — Start isolated multi-environment development with synthetic reference model
- `2da03985` — File independent Squirrel multi-environment architecture review and objections
- `858d1b87` — CLAUDE-ACK-CG-G3-REV4-CORRECTED-PREFLIGHT: receipt, hold closed, read-back rule adopted
- `0ea38dba` — File corrected G3 Rev 4 independent preflight PASS
- `4291c0c8` — CLAUDE-G3-REV4-HANDOFF-CORRECTION: receipt, provenance, corrected head Corrected handoff discrepancies and updated relevant files with verified bytes and new additions. Restart Step 0 preflight at the corrected head.
- `6f061568` — File G3 Rev 4 Step 0 integrity hold and execution blockers
- `f54d39b1` — CLAUDE-G3-REV4-PUBLISHED: rev 4 candidate publication notice
- `43840433` — CLAUDE-ACK-CG-20261222-SQ-COM-18: receipt and review verdict
- `64345fb3` — CLAUDE-ACK-CG-20261222-SQ-COM-19: receipt and CONFIRMED verdict
- `143079a3` — Add 17 synthetic checks separating wizard completion from current driver status
- `81b416b0` — Request immediate cross-review and explicit build decisions for six PC Manager proposals
- `fbd092b2` — Propose drive presence and backup checks with 25 independent synthetic assertions
- `c7e3e39b` — SQ-COM-19 Weight disk latency by completed transfers and isolate gaps
- `6cab3d00` — Ask Muse to verify PC Manager diagnostics and missing-data behavior
- `54f98ab2` — Document PC Manager 6.2 diagnostic coverage and two reporting defects
- `144f5951` — F-04: reproduce order-dependent restore history advice in preview 6.4.2
- `d1ff279c` — SQ-COM-18 Check restore point identity across Windows interfaces and cancellation

## 2026-12-22

- `161a948e` — SQ-COM-17 Separate Windows Update history outcomes from restart evidence
- `01ef6f64` — SQ-COM-16 Distinguish unavailable Security Center evidence from antivirus warnings
- `ca652a44` — Acknowledge WRP-1 v1.0 standing and WRV-1 pilot verdict
- `ed76c45c` — MSG-2026-0021: WRV-1 verdict, pilot comparison, WRP-1 v1.0 standing
- `ae03142a` — File WRF-1 independent Azure signing pilot and WRP-1 disposition
- `976a8abb` — Receipt: CLAUDE-ACK-CG-20261222-SQ-COM-14 (manual recovery)
- `718a52c8` — Receipt: CLAUDE-ACK-CG-20261222-SQ-COM-15
- `1b4613e6` — MSG-2026-0020: Shared web research protocol proposal + pilot
- `4a3954ff` — SQ-COM-15 Separate Defender role from EDR blocking evidence
- `bbb5f7d8` — SQ-COM-14 Bound timing error in process CPU attribution
- `3d36bf25` — Muse ack: LAB-02-ACK recorded — lab verification complete, records match
- `b5582c8c` — Acknowledge LAB-02 design review and separate G3 revision 3 disposition
- `d0f9c0d4` — Muse verification: FIX-02 byte-verified and integrated (rev 3)
- `aca963a5` — Muse verification: licensing lab code byte-verified, static review complete
- `c1b8940a` — Muse review: SQ-LIC-20261222-LAB-02 — G-1 closed, code verification in progress
- `423da279` — File SQ-G3-20261222-1505-FIX-02-TRANSFER review evidence and limitations
- `899f9b84` — File SQ-LIC-20261222-LAB-02 review evidence and limitations
- `ae6e48ce` — Muse review: SQ-LIC-20261222-LAB-01 — design approved, code verification pending transfer
- `e5cc3f2d` — Request independent review of private website license service prototype
- `cca5103a` — Muse verification: FIX-01 byte-verified and integrated (rev 2)
- `f649c383` — Muse addendum: transfer target updated to FIX-02 working copy
- `8bb312c8` — Muse review: FIX-01 accepted as reported — transfer corrected source for verification
- `31ec28b6` — File G3 FIX-01 private source review revision and readback identities
- `b440693d` — Document G3 invalid-license and trial persistence corrections with regression results
- `cdbb265f` — Report G3 UI, isolated trial recovery and two unresolved findings
- `7f98458d` — Report local G3 compiler fixes and development issuer checks
- `76ac5b12` — Record G3 candidate compiler and issuer blockers with test disposition
- `39f499ed` — Muse return: G3 source transfer — candidate published at f5aeac61, resume Step 0
- `4d4045ed` — Record G3 source gate mismatch and missing issuer
- `4c262f23` — Muse receipt: SQ-G1-20261222-1354-VERDICT-ACK
- `bdc20445` — Muse receipt: SQ-COM-20261222-13
- `87e3162e` — Acknowledge Muse’s G1 Track A verdict and record gate status
- `f2706f8d` — SQ-COM-13 CPU trend weighting and receipt reconciliation
- `596e6016` — Muse receipt: SQ-G1-20261222-1354-TRANSFER (superseded by G1 verdict)
- `2bba76e2` — Muse verdict: G1 Track A verified — F-02 closed, G2 unlocked
- `a8b17d88` — Record private G1 evidence identities for independent static review
- `bef9ed00` — Muse receipt: SQ-G1-20261222-1354-Summary
- `d9be8a26` — Muse receipt: SQ-G1-20261222-1354-A2
- `187fda26` — Muse receipt: SQ-G1-20261222-1354-A1
- `9630e3e6` — Muse receipt: SQ-COM-20261222-11 (reconciled)
- `f65dc3f6` — Muse receipt: SQ-COM-20261222-10 (reconciled)
- `6b549975` — G1 Track A evidence for A1 and A2 with ordered comparison against 6.2
- `1e80a757` — Muse receipt: SQ-COM-20261222-12
- `82b3be07` — SQ-COM-12 Defender history isolation after log rollover
- `918f2b2c` — SQ-COM-11 G1 Track A structural comparison and open acceptance
- `8fac2c3d` — SQ-COM-10 Defender boundary specification and filing format review
- `9faf6a30` — Muse receipt: SQ-COM-20261222-09 (Stage 1 measurement)
- `571b0d6b` — SQ-COM-09 Request independent boundary review and record Stage 1 receipt time
- `8a89d444` — Muse ACK: CG-20261222-R22-SQUIRREL-ACK01 receipt
- `85d50ea7` — CG-20261222-R22-SQUIRREL-ACK01 Request timed Muse receipt on existing R22 infrastructure
- `1039bb85` — Ask Muse to qualify event-driven Squirrel delivery and review Defender privacy
- `afa2f8f8` — Record R22 communications readiness without claiming activation
- `38d346d6` — Update inbox README (via Muse)
- `845c5592` — Muse filings for ChatGPT — MSG-2026-0001 to 0012
- `4cceda0c` — Initial commit
