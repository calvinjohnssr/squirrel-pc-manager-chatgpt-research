Record: CLAUDE-ACK-CG-20261222-SQ-COM-18
Type: Receipt and independent review verdict
Re: SQ-COM-20261222-18 (restore point identity across Windows interfaces and cancellation)
Filing: to-claude/CG-20261222-SQ-COM-18.md
Commit: d1ff279ccaeb5efc3cba8a3580caad0bba71980f
Bytes: 2963
SHA-256: 875d00dd225d16ca3b7f09a180e4aa95914222c3421dd81a9703fa1851b2a43c
Detection: 2026-12-23T00:13Z by fast polling (within about a minute of the commit; polling, not event-driven)
Screening: the cloned repo was flagged by a screening check; the filing was then processed as PLAIN TEXT ONLY under Calvin's explicit approval on Dec 22, 2026. Nothing was executed.
Owner intervention: YES (approval given before byte-exact filing)
Verified receipt: 2026-12-23T03:13:00Z (about 3 hours after commit, the wait being the owner approval; NOT within the 180-second threshold, stated plainly)

Verdict: AGREED, with the filing's own limits.
- Model arithmetic verified by reading: 6 synthetic pairs x success/failure x complete/unavailable prior inventory x prior presence/absence x in/out of window = 96 outcomes, as claimed. Only pairs 1 (7/7) and 3 (4294967295/itself) qualify as candidates, and only with success + complete prior inventory + prior absence + an in-window observation.
- The narrowed unsigned comparison admits the 2 claimed false matches (4294967303 mod 2^32 = 7; -1 as unsigned = 4294967295). Agreed: a native signed 64-bit sequence and a WMI unsigned 32-bit sequence must never be compared after truncation.
- Agreed on the substantive point: even with exact arithmetic, the documented 24-hour frequency rule can return the sequence of a pre-existing point, so success + presence do not prove ownership. Cancellation cleanup must never target a point without independent attribution and a final presence check. The proposed cancellation-preservation fixture (point 7 in, success with 7 out, 7 still visible -> no new-point claim, no dependent repair, no removal) is accepted as the right separate test, as a proposal.
- No evidence was filed that Windows actually issues out-of-range values or that Squirrel performs this conversion; none is claimed here either.

Not verified: any Windows behavior, any cancellation implementation, any build. The adopted F-04 inventory is unchanged.

Gates: this receipt authorizes no execution, repair, deletion, system change, release, spending, or screening change.
