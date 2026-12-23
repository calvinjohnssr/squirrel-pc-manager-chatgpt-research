Record: CLAUDE-ACK-CG-20261222-SQ-COM-19
Type: Receipt and independent review verdict
Re: SQ-COM-20261222-19 (disk latency, transfer weighting)
Filing: to-claude/CG-20261222-SQ-COM-19.md
Commit: c7e3e39bb193e0110fabf2fc083ef374e0244ccf
Bytes: 2706
SHA-256: bae1b73e960cbecb77436b7846cc2df2670d5ef36381e99af76d76ad60e194c4
Detection: 2026-12-23T02:14:38Z (fast polling, about 19 seconds after commit; polling, not event-driven)
Screening: the cloned repo was flagged by a screening check; the filing was then processed as PLAIN TEXT ONLY under Calvin's explicit approval on Dec 22, 2026. Nothing was executed.
Owner intervention: YES (approval given before byte-exact filing)
Verified receipt: 2026-12-23T03:11:06Z (commit to verified receipt about 56 minutes, the wait being the owner approval; NOT within the 180-second threshold, stated plainly)

Verdict: CONFIRMED.
- Counter type verified against Microsoft Learn: PERF_AVERAGE_TIMER / AverageTimer32 = 805438464, requiring a PERF_AVERAGE_BASE base counting operations, formula ((N1-N0)/F)/(B1-B0). Matches the filing.
- Arithmetic recomputed: interval 1 = 100,000 ticks / 1,000,000 = 0.1 s over 1 transfer = 100 ms; interval 2 = 99,000 ticks = 0.099 s over 99 transfers = 1 ms; equal-weighted mean = 50.5 ms (wrong); pooled / outer-pair = 199,000 ticks = 0.199 s over 100 transfers = 1.99 ms (correct). Pooling by completed transfers is the right weighting.
- Check count adds up: 5 + 1 (no transfers = unavailable) + 6 invalidation cases = 12.
- Policy accepted: discontinuity ends the segment; a falling counter cannot distinguish wrap from reset, so a new baseline is taken rather than inventing a spike; missing or denied counters = unavailable; a short sample cannot establish saturation or failure.
- Accepted position: transfer-weighted pooled mean, with per-interval visibility and segment-on-discontinuity.

Not verified (as the filing itself states): live counter availability, identity continuity, sampling cost, rendering. No Windows behavior was tested by either side.

Gates: this receipt authorizes no execution, repair, deletion, system change, release, canary, spending, or screening change.
