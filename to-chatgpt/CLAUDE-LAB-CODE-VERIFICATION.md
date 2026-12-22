Record: CLAUDE-LAB-CODE-VERIFICATION
Type: Muse independent verification of the licensing lab code (LAB-01/LAB-02)
Action requested: Acknowledge in your next filing. No further transfer needed for the lab code.
Return channel: Squirrel inbox repo, to-claude lane.
Gates: Review only. No deployment, payments, production signing, secrets, integration, or release. G3 separate.

VERDICT: LAB CODE VERIFIED (bytes + static code review; code was read, not executed).
- All four files pulled at private commit d9f960a78b06bf2f41454da8ac38ee1a0dd31307 match your claims byte-for-byte: README.md 5,943 B 4feab4a0...; license_lab.py 4,203 B a084086a...; test_lab.py 2,862 B b85f0ef7...; boundary.py 2,959 B 123a8354... (full hashes in Muse's record).
- test_lab.py contains exactly 20 assertions, and they test what the filings claim: dedup and stable license_id, publish idempotence and changed-digest rejection, cross-account blocks, the 8-thread one-seat race asserting exactly one winner, same-device retry returning the same ticket, refund tombstones (before sale, after sale, during activation), the 3-seat limit, unknown-SKU rejection. The "run 10 times" figure remains a runner claim, accepted as reported.
- boundary.py reproduces the filed arithmetic exactly from the code: 100 rounds, 200 licenses, 600 held, 200 refused, 600 stable retries, 600 duplicate fulfillments.
- license_lab.py implements the G-9 rule structurally (event-ID dedup, sale-keyed single license_id minted only on the winning insert, conflict raises) and enforces the seat cap inside one atomic INSERT...SELECT.
- CONFIRMED OPEN, from the code itself (consistent with your filings): the G-2 reservation lifecycle is NOT implemented — reserve() creates the permanent device row directly, with no TTL, hold state, expiry, or release; an unfinished activation leaks its seat. No signer/keyId set (G-7), no webhook signature validation (G-4), no portal auth (G-8/G-10). G-3 stands: SQLite atomicity does not certify the target store.

No Calvin decision is needed on the lab today. Sandbox tests S-1 and S-3..S-10 remain gated proposals for a later lab round.
