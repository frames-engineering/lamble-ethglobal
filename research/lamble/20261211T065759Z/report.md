# LAMBLE daily refresh 2026-12-11 (run 20261211T065759Z)

Normalized with `--prior research/lamble/20261210T065807Z` (its financial anchor, 2026-12-09, is earlier than today's, so no `--prior-narrative` was needed).

**Story checks were not possible today.** The X search provider (`bazaar.twitter-use-x402atlas-com-search`) returned HTTP 502 for every author search: e1 at about 07:00 UTC (10 calls, 0 delivered), the cluster search e2, the single retry of e1 at about 07:05 UTC (e3 and e4; only "memecoin meta" answered, with zero posts) and one different author search at 07:51 UTC (e5). All failed calls were refunded. The retry was made about five minutes after the first failure, sooner than intended; the 07:51 call shows the outage lasted the whole run. Every narrative's story status says "Not re-checked 2026-12-11" and carries the 2026-12-10 reading forward. No page scrape was sent: no decision today turned on a page.

## New narratives: none

discover.py reported 1 cluster (k-frog). The scout had six deferred leads and none `confirmed`; all were re-evaluated. No story met the newNarrative bar, and with X search down no independent source could be read for any lead.

- **Strongest lead, MOONCAT (k-sym-MOONCAT), deferred.** One MOONCAT coin on Pump.fun (HrXVHg…) is today's largest new coin: $4,141,472 at a $557,055 market cap, about 6 hours old, no description (d1, d2). The scout saw three at 04:18 UTC ($5,373,661 combined); two are gone from the sweep. No source.
- **FROGCOIN (k-frog), deferred.** Two FROGCOIN coins opened about 20 minutes before the sweep, on Four.meme ($470,820) and Meteora DBC ($164,562). Two coins, no description, no source.
- **Reserve- and fund-style coins, rejected again.** United Oil Fund (UOF, seven Pump.fun copies), NBR / National Bitcoin Reserve (five), UNITED GOLD RESERVE, United States Power Reserve, ABR and United Oil Exchange on Clanker. Most Pump.fun copies are quarantined for market caps of $14 million to $1.5 billion within hours of launch; no source names a story.
- **Quantum-named memes, rejected.** Quantum Claudia (QLAUDIA, $974,893) and Quantum Wojak (QWOJAK, $861,050) only carry the word "quantum"; they do not name post-quantum security or SHRINCS.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-frog (cluster) | deferred | Bitcoin Pepe ($2,462,290, "pepe stopped trading frog coins and bought the hoodie.") and two FROGCOIN coins minutes old, $3,097,672 combined (d1). Bitcoin Pepe only uses the word; two coins carry the name; "frog $BITPE" returned a 502 (e2:0, refunded). Re-evaluate on 2026-12-12. |
| k-sym-MOONCAT (scout) | deferred | One MOONCAT coin left in the sweep ($4,141,472 at a $557,055 cap); no description, no post found by the scout, X search down today. Re-evaluate on 2026-12-12. |
| k-sym-NOVA (scout) | rejected | The scout's three "nova popstar" coins ($6,778,038 at 22:18 UTC on 2026-12-10) are gone from the sweep; a fourth (AnAL9Q…, $626,695 at a $146,222 cap) is in it. No source. |
| k-bitcoin (scout) | rejected | Bitcoin Pepe, two Anime Bitcoin coins and ABR share a common word; only Bitcoin Pepe and ABR ($160,484) remain. |
| k-sym-NEURABOOK (scout) | rejected | None of the four neurabook coins is in today's sweep. |
| k-sym-BOB (scout) | rejected | One bob coin left ($2,452,155 at a $163,680 cap; name, symbol and description all "bob"). No source. |
| k-built (scout) | rejected | Generic word; only Bandit (ROBOT, LaunchLab, $547,897) remains, a single project coin. |

Yesterday's deferred candidate, Quantum Pepe on Meteora DBC (Da6Guz…), is no longer in the sweep and was closed as rejected.

## Member changes

- **Added to Coins paired with tokenized stocks (now 5): Super Cat (SC, StonkFun, J8xJDF…).**
  - Description: "Super Cat paired to SPX. SpaceX just announced super computers." (d2:0).
  - Its highest-volume pool (DjZhjW…) is against SpaceX xStock (SPCXx), so "SPX" is read as that stock token (d1:0, d2:0).
  - Pool created 2026-12-10 07:45 UTC. Snapshot: $1,423,975 volume, $262,793 market cap, turnover 5.4x, no quarantine flag (d1).
  - The SpaceX remark and any stock reward are the coin's own claims; no post names the coin.
- **Removed, archived, retired:** none.
- **Watch list (first observation under $1,000):** Asian Lives Matter on Pump.fun (BqAxNG…): $616 over the chart window, $313 in the snapshot. Super Intelligence (SI, 9aqmJj…): $637 over the chart window. DUVAL is back above the line at $1,585.
- **Deferred candidates (5):** MOONCAT, the two FROGCOIN coins, Shrincs Book (SB, Pump.fun, $73,735 volume but a $62,588 market cap, under the $100,000 bar) and SpaceMoon (SPACEMOON, Flap, "Hold $SPACEMOON, earn $SPCX.", $226,650 volume but a $62,244 cap).
- **Candidates:** 189 recorded: 162 rejected, 22 quarantined, 5 deferred.
- **Totals:** 6 active narratives, 28 collected pools (27 on 2026-12-10).
- **dailyEvidence:** unchanged (9 author searches plus the "memecoin meta" trend query, 10 calls).

## Financial anchor and the StonkFun gap

- **Financial anchor 2026-12-11** (last complete UTC day 2026-12-10), up from 2026-12-09: two days of fee data arrived at once.
- **StonkFun had not published 2026-12-10** on DefiLlama at 07:05 UTC (f1) or on the single retry at 07:50 UTC (f7, 33 credits); its latest day is 2026-12-09. Its 24h, 7-day and 30-day fees, revenue and creator earnings are therefore null in this run (unknown, not zero). The other 18 venues had 2026-12-10.
- StonkFun is outside the fee subtotal, so the subtotal is complete. The creator-earnings totals cover 16 venues today against 17 yesterday.
- The alternative, `--financial-anchor 2026-12-10`, would have kept StonkFun but left all 19 venues a day behind; it was tried and not used.

## Data vs 2026-12-10

**Anchors:**
- **Financial:** 2026-12-11 (was 2026-12-09).
- **Chart:** 2026-12-11 05:00 UTC.
- **Daily bars:** end 2026-12-11 00:00 UTC. 168 token-days reconciled; largest relative gap 3.1e-10. 4,298 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours per narrative, 0 differing hours for all six.

**Headline numbers** (prior run in brackets):
- **Covered fee subtotal:** $1,789,204 for 2026-12-10 ($1,757,270 for 2026-12-08). Pump.fun fees: $1,171,420 ($1,088,449).
- **Indexed, 24h:** 56,531 launches (54,728) and 2,418 completions (2,390), over 14 creation and 11 completion venues.
- **Creator earnings** (DefiLlama supply-side revenue): 24h $794,566 across 16 venues ($810,524 across 17 for 2026-12-08); 30-day $25,207,195 across 16 venues ($26,239,462 across 17). StonkFun is missing from today's totals, so they are not like for like.
- **Financial revisions:** none.
- **DefiLlama:** 60 calls (57 plus the 3-call StonkFun retry), 59 delivered. Binance Alpha supply-side revenue (f4:2) was refunded as a negative result (all zeros); the body was retained. Binance Alpha is outside the fee subtotal.

**Narratives** (chart window to 05:00 UTC; 2026-12-10 in brackets; 30-day total after):

| Narrative | 24h volume | 30-day | Coins |
|---|---|---|---|
| Coins paired with tokenized stocks | $6,258,896 ($4,513,342, four coins) | $207,988,530 | 5 |
| Asian Lives Matter coins | $5,501,259 ($7,134,305) | $39,235,839 | 4 |
| Post-quantum coins | $5,476,909 ($7,827,610) | $35,138,103 | 9 |
| Super Intelligence coins | $978,102 ($1,010,186) | $32,268,338 | 7 |
| Ansem pump-wallet selloff coins | $482,359 ($553,898) | $59,594,862 | 2 |
| Ni hao cat coins | $453,992 ($859,061) | $224,274,054 | 1 |

30-day totals apply today's membership to past days. Super Cat carries $2,083,174 (33.3%) of the stock-paired total at 8.0x its $260,547 market cap; STONK carries $3,757,326 (60.0%).

**Volume caveat shown:**
- Post-quantum coins: Quantum Pepe, SHRINCS and Engrave traded over 10× their market cap in 24h (94% of this volume); it may include wash or bot trading. Quantum Pepe: $3,158,803 at 11.8x a $268,764 cap; SHRINCS (4r4ohW…): $1,434,590 at 33.3x a $43,077 cap; Engrave: $567,147 at 10.7x a $53,184 cap.
- Asian Lives Matter coins: yesterday's caveat no longer applies.

## Story changes

None read: X search was down. The stock-paired summary now names Super Cat. All six story statuses carry the 2026-12-10 reading forward and say so.

## Failures and refunds

- **X search:** 22 calls in e1–e5, 1 delivered (empty), 21 undelivered: 12 returned a 502 and were refunded, 9 were not attempted by Frames after three failures in the batch. 11 credits billed (the empty "memecoin meta" result).
- **StonkFun's 2026-12-10 day:** not published (above).
- **Binance Alpha supply-side revenue:** refunded (above).
- **Pump coin route:** `pump.coin` was again not run by Frames: 48 panel calls came back `cross_run_undelivered` with no charge, and 2 FOMO calls were blocked as `tool_charged_no_delivery_this_run`.

## Pump and FOMO panels

- **Planned:** 62 batches, 614 calls: 28 collected coins plus 113 other tracked coins; 208 coins skipped for the ceiling. plannedCredits 3,776 of a 3,780 ceiling; reservedByOtherBatchesCredits 1,220.
- **Called:** all 62, each once with its planned key, by four parallel agents in blocks (p1–16, p17–32, p33–47, p48–62), so strict global order was not kept. None skipped for the budget.
- **Billed:** 3,212 credits.
- **Outcomes:** 278 delivered_with_caveats, 128 delivered, 109 delivered_empty, 47 seller_error (refunded), 2 negative_result (refunded), 50 undelivered with no outcome (not charged).
- **Request fidelity, machine-checked:** every `frames_invoke_tools` input in the session and agent transcripts was compared with its request file (calls, order, arguments, key, max_usd, search_ids): 78 invocations, 78 identical, none sent twice. Saved files have 62 unique run ids and match their requests by tool id and order.

## Billed credits

**3,949** over 78 unique run ids (sum of billing.charged_credits), of the 10,000 budget and within the 5,000 dailyCreditCeiling.
- **737 outside the panels** (job limit 1,200): f1–f6 605, f7 33, c1 37, c2 19, d1 25, d2 7, e1 0, e2 0, e3 0, e4 11, e5 0.
- **3,212 for the panels** (job limit 3,800).
- f7 and e5 were written after the panels were planned, so the run's reserved `max_usd` totals 5,056 credits, above the 5,000 the planner reserves against; billed credits stayed under every ceiling.

frames_get_usage after the run: 963,662 credits available (0 monthly allowance, 963,662 purchased). At the start: 967,602 (0 monthly, 967,602 purchased). The balance fell by 3,940, 9 less than the ledger sum.

## Release

- `npm run lamble -- refresh` ingested the run (710 calls, +4,368 observations, 29 revisions) and published **rel-20261211T065759Z-0a17a521**.
- **Articles:** wrote daily-2026-12-11. state-of-the-trenches-2026-w49 unchanged; the w50 coin and narrative articles are pinned.
- **Weekly editions:** W48 and W49 unchanged; no new edition (not a Monday).

## Checks

`npx tsc --noEmit`, `npm run lint`, `node --experimental-strip-types --test tests/frames-data.test.mjs` (12 pass), `npm run build` and `git diff --check` pass; `scripts/deploy/smoke.mjs` against the built app passes; no credentials found in raw files. Run on Node 22 (AGENTS.md asks for Node 24). The page was not inspected in a browser.

## Needs the owner

- **X search is unreliable.** Zero author searches delivered today; keyword searches have returned nothing for days. No lead can be story-checked, so no narrative can be created on such days. The registry has one X search route; a second needs your approval.
- **StonkFun publishes late.** Its venue row shows no fee figures today. If you prefer a day-old anchor for all venues over one empty row, say so.
- **Super Cat:** added on its metadata and its SpaceX xStock pool, with no post naming it. It is one day old and already a third of the narrative's volume at 8.0x turnover.
- **Post-quantum volume:** 94% comes from three coins trading over 10× their market caps; the caveat is shown.
- **Quantum-named memes** (Quantum Claudia, Quantum Wojak, Quantum Doge) keep appearing beside Post-quantum coins and are excluded by the "names the story" rule. Say if they should count.
- **Reserve- and fund-style coins** remain a daily family with implausible market caps; consider blocking them.
- **Pump coin route** is still benched by Frames.
