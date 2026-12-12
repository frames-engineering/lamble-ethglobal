# LAMBLE daily refresh 2026-12-12 (run 20261212T065818Z)

Normalized with `--prior research/lamble/20261211T065759Z` (its financial anchor, 2026-12-11, is earlier than today's, so no `--prior-narrative` was needed).

**Story checks were not possible today, for the second day.** Both story-check routes failed and nothing was billed for them:

- **X search** (`bazaar.twitter-use-x402atlas-com-search`) timed out (HTTP 504 after 60 seconds) on the daily searches at about 07:03 UTC (e1), on the cluster searches (e2) and on the single retry at about 07:25 UTC (e4). In each batch Frames stopped after the first timeout and did not run the other searches.
- **Page scraper** (`mpp.firecrawl.post.v1-scrape`) was refused by Frames as not live (status 404) for all four pages in e3.

Every narrative's story status says "Not re-checked 2026-12-12" and carries the 2026-12-10 reading forward.

## New narratives: none

discover.py reported 4 clusters (k-heartbeat, k-bitcoin, k-same, k-quantum). The scout had no `confirmed` lead and 12 deferred ones; yesterday's two deferred leads were re-evaluated. Two leads meet the size and volume bars, but neither could get the independent source the rule requires.

- **Strongest lead by volume, Punch coins (k-punch), deferred.** Three coins in the sweep name Punch, $17,729,601 combined (d1):
  - the original Punch (Pump.fun, NV2RYH…, pool opened 2026-02-05): $15,589,949 at a $2,307,678 market cap; its description is about a rescued monkey;
  - a new Punch (Pump.fun, DYxN4r…): $1,358,610 at a $118,724 cap; its description says its creator lost control of the original coin's community takeover;
  - Remember Punch (PUNCH, LaunchLab, 9PjVey…): $781,042 at a $96,555 cap, "Remembering Punch".

  The names point to news about Punch on 2026-12-10 or 2026-12-11, but no source could be read, so this run does not say what happened. Two of the three coins also tell different stories (a memorial and a dispute over the coin).
- **Heartbeat coins (k-heartbeat), deferred.** Three coins named Heartbeat, $5,988,519 combined, all opened between 05:15 and 06:19 UTC, after the chart window closed: BEAT on Pump.fun ($4,365,160 at a $767,228 cap, "Heartbeat makes your chart beat non-stop, every single second."), BEAT on Meteora DBC ($1,463,713) and HEART on Pump.fun ($159,646 at a $66,812 cap). No source says what Heartbeat is.
- **Goatcoin (k-sym-山羊), deferred.** One Goatcoin is in the sweep (Flap, symbol 丁未, 0x67b8ca…, $327,031 at a $165,667 cap); the scout's three others are gone. 丁未 is the name of the lunar year that begins in February 2027, a Goat year, and sheep- and goat-named coins have appeared on Flap for days. One coin carries the name; no source.
- **OpenAI (Clanker on Base, 0x0a04…), rejected as a narrative.** Today's largest new coin: $31,085,037 at a $6,639,419 cap, about 20 hours old. It is one coin; the two "Artificial Super" coins the scout grouped with it are gone.
- **Reserve- and fund-style coins, rejected again.** United Oil Fund, National Bitcoin Reserve, National Oil Asset Fund, United States Oil Ventures and others: 21 candidates are quarantined today, most of them from this family.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-heartbeat (cluster) | deferred | Three Heartbeat coins, $5,988,519, all under two hours old; size and volume bars met; no independent source ("heartbeat $BEAT" timed out, e2:0; news page not scraped, e3:3). |
| k-bitcoin (cluster) | rejected | The Bitcoin Bull (ADAM), Merkle and The Savior of Bitcoin (CLAVICULAR) share a common word, $1,361,233; no shared story. Merkle joins Post-quantum coins on its own wording. |
| k-same (cluster) | rejected | ASTRA, Kompyutah, Yippee Ki-Yay and United States Power Reserve share the generic word "same", $1,263,997; no shared story. |
| k-quantum (cluster) | assigned to n-post-quantum | Merkle, Quantum Doge and Post-Quantum Security Hub, $875,112: the existing story. Merkle added; Post-Quantum Security Hub deferred; Quantum Doge rejected. |
| k-punch (scout) | deferred | See above; re-evaluate on 2026-12-13. |
| k-sym-山羊 (scout) | deferred | See above; re-evaluate on 2026-12-13. |
| k-frog (deferred 2026-12-11) | rejected | None of Bitcoin Pepe and the two FROGCOIN coins is in today's sweep; no source on either day. |
| k-sym-MOONCAT (deferred 2026-12-11) | rejected | The one MOONCAT coin fell from $4,141,472 to $916,897 (cap $146,266); no description, no source on either day. |
| k-artificial (scout) | rejected | One coin (OpenAI) remains. |
| k-sym-CALYPSO (scout) | rejected | One of four CALYPSO coins remains (Claudeligula, $864,390, no description); no source. |
| k-greater (scout) | rejected | The six "greater-fool asset" coins are gone; only the 11-month-old Nietzschean Penguin remains. |
| k-using, k-hold, k-little, k-tiny (scout) | rejected | Generic words joining unrelated coins. |

## Member changes

- **Added to Post-quantum coins (now 10): Merkle (MERKLE, LaunchLab, HHUW3c…).**
  - Description: "The quantum proof Bitcoin liquidity layer for Solana. Every token launches against trustlessly verified native BTC and is inscribed on Bitcoin as a yield bearing Ordinal." (d2:0).
  - Pool created 2026-12-11 06:08 UTC. Snapshot: $406,092 volume, $162,262 market cap, turnover 2.5x, no quarantine flag (d1).
  - Added on its metadata alone; no post names it, and its claims are its own.
- **Archived from Asian Lives Matter coins (now 3 collected): Asian Lives Matter on Pump.fun (BqAxNG…).** $616 over the 2026-12-11 chart window and $20 in today's snapshot: under $1,000 on two consecutive observations. Membership stays open.
- **Removed, retired, paused:** none.
- **Watch list (first observation under $1,000):** DUVAL (Ansem pump-wallet selloff coins): $84 over the chart window, $92 in the snapshot. Super Intelligence (SI, 9aqmJj…) is back above the line at $2,062 in the snapshot.
- **Deferred candidates (9):**
  - the three Heartbeat coins and the three Punch coins (above);
  - Goatcoin 丁未 (above);
  - Post-Quantum Security Hub (PQS Hub, Flap, 0xa0bdd1…): its name fits Post-quantum coins and it meets the member bars ($111,441 volume, $331,231 cap), but its pool opened at 06:29 UTC, after the chart window closed, and its Binance claim could not be checked;
  - SpaceMoon (SPACEMOON, Flap): "Hold $SPACEMOON, earn $SPCX.", $191,067 volume but a $94,659 cap, still under the $100,000 bar.
- **Candidates:** 190 recorded: 160 rejected, 21 quarantined, 9 deferred.
- **Totals:** 6 active narratives, 28 collected pools (28 on 2026-12-11: one added, one archived).
- **dailyEvidence:** unchanged (9 author searches plus the "memecoin meta" trend query, 10 calls).

## Financial anchor and the StonkFun gap

- **Financial anchor 2026-12-12** (last complete UTC day 2026-12-11), up from 2026-12-11.
- **StonkFun had not published 2026-12-11** on DefiLlama at 07:07 UTC (f1) or on the single retry at 07:21 UTC (f7, 33 credits); its latest day is 2026-12-10. Its 24h, 7-day and 30-day fees, revenue and creator earnings are null for the second day (unknown, not zero). The other 18 venues had 2026-12-11.
- StonkFun is outside the fee subtotal, so the subtotal is complete.

## Data vs 2026-12-11

**Anchors:**
- **Financial:** 2026-12-12 (was 2026-12-11).
- **Chart:** 2026-12-12 05:00 UTC.
- **Daily bars:** end 2026-12-12 00:00 UTC. 168 token-days reconciled; largest relative gap 2.6e-10. 4,469 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours per narrative. 0 differing hours for four narratives; 1 for Post-quantum coins and 46 for Asian Lives Matter coins, both of which changed membership today.

**Headline numbers** (prior run in brackets):
- **Covered fee subtotal:** $1,757,705 for 2026-12-11 ($1,789,204 for 2026-12-10). Pump.fun fees: $1,100,725 ($1,171,420).
- **Indexed, 24h:** 62,915 launches (56,531) and 2,468 completions (2,418), over 14 creation and 11 completion venues.
- **Creator earnings** (DefiLlama supply-side revenue): 24h $814,400 across 16 venues ($794,566 across 16); 30-day $24,961,848 across 16 venues ($25,207,195 across 16). StonkFun is missing on both days.
- **Financial revisions:** Clanker revised history in all three series: fees (195 days), revenue (125) and creator earnings (185), between 2026-02-27 and 2026-12-07.
- **DefiLlama:** 60 calls (57 plus the 3-call StonkFun retry), 58 delivered. Graphite supply-side revenue (f3:0) and Binance Alpha supply-side revenue (f4:2) were refunded as negative results (all zeros); both bodies match prior days and were retained. Both venues are outside the fee subtotal.

**Narratives** (chart window to 05:00 UTC; 2026-12-11 in brackets; 30-day total after):

| Narrative | 24h volume | 30-day | Coins |
|---|---|---|---|
| Coins paired with tokenized stocks | $5,221,422 ($6,258,896) | $203,092,146 | 5 |
| Post-quantum coins | $1,746,384 ($5,476,909, nine coins) | $37,158,674 | 10 |
| Super Intelligence coins | $1,551,896 ($978,102) | $33,083,232 | 7 |
| Asian Lives Matter coins | $1,448,464 ($5,501,259, four coins) | $37,237,822 | 3 |
| Ni hao cat coins | $662,058 ($453,992) | $149,350,265 | 1 |
| Ansem pump-wallet selloff coins | $566,740 ($482,359) | $55,264,699 | 2 |

30-day totals apply today's membership to past days. STONK carries $4,648,147 (89.0%) of the stock-paired total. Merkle carries $436,258 (25.0%) of the Post-quantum total; Quantum Pepe carries $913,160 (52.3%) at 4.2x its $218,514 market cap. The Ni hao cat 30-day total fell from $224,274,054 because a large day left the 30-day window.

**Volume caveat shown:** none today. Yesterday's Post-quantum caveat (three coins trading over 10× their market caps) no longer applies.

## Story changes

None read: both story-check routes were down. The Post-quantum summary now names Merkle, and the Asian Lives Matter summary records the archived coin. All six story statuses carry the 2026-12-10 reading forward and say so.

## Failures and refunds

- **X search:** 24 calls in e1, e2 and e4, 0 delivered: 3 timed out and 21 were not run by Frames after the timeout in their batch. 0 credits.
- **Page scraper:** 4 calls in e3, 0 delivered (tool not live). 0 credits.
- **StonkFun's 2026-12-11 day:** not published (above).
- **Graphite and Binance Alpha supply-side revenue:** refunded (above).
- **Pump coin route:** `pump.coin` was again not run by Frames: 46 panel calls came back `cross_run_undelivered` with no charge.

## Pump and FOMO panels

- **Planned:** 60 batches, 592 calls: 28 collected coins plus 108 other tracked coins; 214 coins skipped for the ceiling. plannedCredits 3,641 of a 3,650 ceiling; reservedByOtherBatchesCredits 1,350 (f7 and e4 were written before the plan, so the run's reserved total stays within 5,000).
- **Called:** all 60, each once with its planned key, by four parallel agents in blocks (p1–15, p16–30, p31–45, p46–60), so strict global order was not kept. None skipped for the budget.
- **Billed:** 3,069 credits.
- **Outcomes:** 269 delivered_with_caveats, 125 delivered, 98 delivered_empty, 50 seller_error (refunded), 1 negative_result (refunded), 46 `cross_run_undelivered` and 3 `tool_charged_no_delivery_this_run` (not charged).
- **Request fidelity, machine-checked:** every `frames_invoke_tools` input in the session and agent transcripts was compared with its request file (calls, order, arguments, key, max_usd, search_ids): 75 invocations, 75 identical, none sent twice. Saved panel files have 60 unique run ids and match their requests by tool id and order.

## Billed credits

**3,784** over 75 unique run ids (sum of billing.charged_credits), of the 10,000 budget and within the 5,000 dailyCreditCeiling.
- **715 outside the panels** (job limit 1,200): f1–f6 594, f7 33, c1 37, c2 19, d1 25, d2 7, e1–e4 0.
- **3,069 for the panels** (job limit 3,800).

frames_get_usage after the run: 954,677 credits available (0 monthly allowance, 954,677 purchased). At the start: 958,443 (0 monthly, 958,443 purchased). The balance fell by 3,766, 18 less than the ledger sum.

## Release

- `npm run lamble -- refresh` ingested the run (694 calls, +4,844 observations, 505 revisions) and published **rel-20261212T065818Z-b2edfa24**.
- **Articles:** wrote daily-2026-12-12. state-of-the-trenches-2026-w49 unchanged; the w50 coin and narrative articles are pinned.
- **Weekly editions:** W48 and W49 unchanged; no new edition (not a Monday).

## Checks

`npx tsc --noEmit`, `npm run lint`, `node --experimental-strip-types --test tests/frames-data.test.mjs` (12 pass), `npm run build` and `git diff --check` pass; `scripts/deploy/smoke.mjs` against the built app passes; no credentials found in raw files. Run on Node 22 (AGENTS.md asks for Node 24). The page was not inspected in a browser.

## Needs the owner

- **No story check has worked for two days.** X search timed out all run and the page scraper is not live, so no narrative can be created however strong the lead. The registry has one route for each; a second needs your approval.
- **Punch coins** would have been created today with a news source: three coins, $17.7 million. One of the three (Remember Punch) has a market cap just under the $100,000 member bar; the newNarrative rule does not say whether constituents must also meet the member bars. Say which you intend.
- **Heartbeat coins** are under two hours old and may be gone tomorrow; they are deferred for the missing source only.
- **Merkle** was added on its metadata alone and is already a quarter of Post-quantum volume.
- **Post-Quantum Security Hub** claims a Binance post-quantum security center; it was deferred because it opened after the chart window, not because the claim was checked.
- **Sheep- and goat-named coins on Flap** keep appearing ahead of the 2027 Goat year; they are rejected daily as unrelated names. Say if they should count as one story.
- **StonkFun publishes late** two days running; its venue row shows no fee figures.
- **Reserve- and fund-style coins** remain a daily family with implausible market caps; consider blocking them.
- **Pump coin route** is still benched by Frames.
