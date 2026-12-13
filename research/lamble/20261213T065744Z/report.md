# LAMBLE daily refresh 2026-12-13 (run 20261213T065744Z)

Normalized with `--prior research/lamble/20261212T065818Z` (its financial anchor, 2026-12-12, is earlier than today's, so no `--prior-narrative` was needed).

**No narrative's story was re-checked today, for the third day.**

- **X search** (`bazaar.twitter-use-x402atlas-com-search`) answered HTTP 502 on the daily searches at about 07:00 UTC (e1) and on the single retry at about 07:08 UTC (e4). In each batch Frames stopped the remaining searches after three failures. Nothing was billed for either batch.
- Between the two, at 07:02 UTC, four searches for new leads did run (e2, 43 credits). All four returned zero posts.
- **Page scraper** (`mpp.firecrawl.post.v1-scrape`) was refused by Frames as not live (status 404) for all three pages in e3. Not charged.

Every narrative's story status says "Not re-checked 2026-12-13" and carries the 2026-12-10 reading forward.

## New narratives: none

discover.py reported **no theme cluster** today. The scout had no `confirmed` lead and five deferred ones; all five were re-evaluated, with the one tracked lead. No lead has both three qualifying coins and an independent source.

- **Strongest lead by volume, Heartbeat coins (k-heartbeat), deferred again.** Two coins naming Heartbeat are in the sweep, $9,593,993 combined (d1):
  - Heartbeat (BEAT, Pump.fun, 3yEaii…): $7,153,227 at a $1,496,682 market cap, 26 hours old, "Heartbeat makes your chart beat non-stop, every single second.";
  - Faucat (FAUCAT, Pump.fun, AUNQGC…): $2,440,766 at a $98,630 cap, "Faucat is the first cat and main runner on the Heartbeat launchpad."

  Faucat's description calls Heartbeat a launchpad; that is a coin's own claim. Yesterday's Meteora DBC BEAT and Pump.fun HEART are not in the sweep, so the lead is one coin short of three. The search "Heartbeat launchpad $BEAT" returned no posts (e2:0).
- **2027 Goat-year coins on Flap (k-sym-山羊), deferred again.** Two coins name the lunar year that begins in February 2027, $1,940,564 combined (d1):
  - 吉羊羊 (0xfc6da6…): $1,537,480 at a $1,075,666 cap; its description speaks of the twelve-year zodiac cycle and ends "2027，一只不一样的羊";
  - Goatcoin (丁未, 0x67b8ca…): $403,084 at a $192,262 cap; 丁未 is the year's name.

  羊foryou (我羊你啊, $1,754,393 at a $663,714 cap) and five older sheep-named Flap coins share the word sheep but do not name the year, which the evidence rule says does not count. So this lead is also one coin short, and the search "羊年 flap 丁未" returned no posts (e2:1).
- **Punch coins (k-punch), rejected.** Two coins remain, $1,771,306 combined against $17,729,601 for three on 2026-12-12: the original Punch ($1,656,882) and Remember Punch ($114,424 at a $68,439 cap). The search "Punch monkey パンチ" returned no posts (e2:2); no source was read in three days.
- **OpenAI (Clanker on Base, 0x9d48…), rejected as a narrative.** $35,742,595 at a $10,100,272 cap, 22 hours old, the largest coin under two days old. One coin; its description copies OpenAI's mission statement and shows no affiliation.
- **Reserve- and fund-style coins, rejected again.** United Oil Fund, National Bitcoin Reserve, United Gold Reserve, Global Trust Fund System and others: 28 candidates are quarantined today, all from this family. No source names a story.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-heartbeat (scout) | deferred | Two coins in the sweep, $9,593,993; one short of three and no independent source (e2:0 empty, e3:0 not scraped). Re-evaluate on 2026-12-14. |
| k-sym-山羊 (scout) | deferred | Two Flap coins name the 2027 Goat year, $1,940,564; one short of three and no source (e2:1 empty, e3:2 not scraped). Re-evaluate on 2026-12-14. |
| k-punch (scout) | rejected | Two coins, $1,771,306, down from $17,729,601; no source in three days (e2:2 empty, e3:1 not scraped). |
| k-sym-FAUCAT (scout) | rejected | One FAUCAT remains; it names the Heartbeat launchpad and is counted with k-heartbeat. |
| k-sym-GAS (scout) | rejected | None of the three Liquid Gas coins of 22:18 UTC is in the sweep; no source was ever read. |
| k-quantum (scout, tracked) | assigned to n-post-quantum | The existing story. The one quantum-named candidate (Quantum Doge, $512,308 at a $41,738 cap) is under the member bar and names no post-quantum security. No member change. |

## Member changes

- **Added to Coins paired with tokenized stocks (now 6): SpaceMoon (SPACEMOON, Flap, BNB Chain, 0x0b767a…).**
  - Description: "Hold $SPACEMOON, earn $SPCX." (d2:0).
  - Pool created 2026-12-10 20:42 UTC. Snapshot: $257,905 volume, $257,236 market cap, turnover 1.0x, no quarantine flag (d1).
  - It was deferred on 2026-12-11 and 2026-12-12 only because its market cap was under $100,000. It joins on its metadata alone; no post names it, and what holders receive was not checked.
- **Archived from Ansem pump-wallet selloff coins (now 1 collected): The White Bull (DUVAL, Pump.fun, 7fmD1p…).** $84 over the 2026-12-12 chart window and $157 in today's snapshot: under $1,000 on two consecutive observations. Membership stays open.
- **Removed, retired, paused:** none.
- **Deferred candidates (5):** Heartbeat (BEAT) and Faucat; 吉羊羊, Goatcoin (丁未) and 羊foryou.
- **Yesterday's deferred candidates, now rejected:** the two Punch coins in the sweep, and four that are gone from the sweep (the Meteora DBC BEAT, HEART, the newer Pump.fun Punch and Post-Quantum Security Hub).
- **Candidates:** 194 recorded: 161 rejected, 28 quarantined, 5 deferred.
- **Totals:** 6 active narratives, 28 collected pools (28 on 2026-12-12: one added, one archived).
- **dailyEvidence:** unchanged (9 author searches plus the "memecoin meta" trend query, 10 calls).

## Financial anchor and the StonkFun gap

- **Financial anchor 2026-12-13** (last complete UTC day 2026-12-12), up from 2026-12-12.
- **StonkFun had not published 2026-12-12** on DefiLlama at 07:07 UTC (f1) or on the single retry at 07:20 UTC (f7, 33 credits); its latest day is 2026-12-11. Its 24h, 7-day and 30-day fees, revenue and creator earnings are null for the third day (unknown, not zero). The other 18 venues had 2026-12-12.
- StonkFun is outside the fee subtotal, so the subtotal is complete.

## Data vs 2026-12-12

**Anchors:**
- **Financial:** 2026-12-13 (was 2026-12-12).
- **Chart:** 2026-12-13 05:00 UTC.
- **Daily bars:** end 2026-12-13 00:00 UTC. 168 token-days reconciled; largest relative gap 2.1e-10. 4,569 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours per narrative. 0 differing hours for four narratives; 33 for Coins paired with tokenized stocks and 102 for Ansem pump-wallet selloff coins, both of which changed membership today.

**Headline numbers** (prior run in brackets):
- **Covered fee subtotal:** $1,749,025 for 2026-12-12 ($1,757,705 for 2026-12-11). Pump.fun fees: $1,056,020 ($1,100,725).
- **Indexed, 24h:** 65,189 launches (62,915) and 2,590 completions (2,468), over 14 creation and 11 completion venues.
- **Creator earnings** (DefiLlama supply-side revenue): 24h $806,957 across 16 venues ($814,400 across 16); 30-day $24,767,437 across 16 venues ($24,961,848 across 16). StonkFun is missing on both days.
- **Financial revisions:** none (0 providers revised prior days).
- **DefiLlama:** 60 calls (57 plus the 3-call StonkFun retry), 58 delivered. Graphite supply-side revenue (f3:0) and Binance Alpha supply-side revenue (f4:2) were refunded as negative results (all zeros); both bodies match prior days and were retained. Both venues are outside the fee subtotal.

**Narratives** (chart window to 05:00 UTC; 2026-12-12 in brackets; 30-day total after):

| Narrative | 24h volume | 30-day | Coins |
|---|---|---|---|
| Coins paired with tokenized stocks | $3,246,105 ($5,221,422, five coins) | $198,474,277 | 6 |
| Asian Lives Matter coins | $1,293,842 ($1,448,464) | $38,427,784 | 3 |
| Super Intelligence coins | $831,811 ($1,551,896) | $33,486,072 | 7 |
| Ni hao cat coins | $708,998 ($662,058) | $118,467,359 | 1 |
| Post-quantum coins | $680,167 ($1,746,384) | $38,004,867 | 10 |
| Ansem pump-wallet selloff coins | $282,318 ($566,740, two coins) | $50,244,346 | 1 |

30-day totals apply today's membership to past days. STONK carries $2,808,205 (86.5%) of the stock-paired total. Five of the six narratives fell; none is under the $100,000 pause line.

**Volume caveat shown:** none today.

## Story changes

None read (see the top). Two summaries changed for membership: Coins paired with tokenized stocks now names SpaceMoon, and Ansem pump-wallet selloff coins records the archived The White Bull. All six story statuses carry the 2026-12-10 reading forward and say so.

## Failures and refunds

- **X search:** 24 calls in e1, e2 and e4. 20 not delivered and not billed: 6 answered 502, 14 were not run by Frames after the failures in their batch. 4 delivered empty (e2, 43 credits).
- **Page scraper:** 3 calls in e3, 0 delivered (tool not live). 0 credits.
- **StonkFun's 2026-12-12 day:** not published (above).
- **Graphite and Binance Alpha supply-side revenue:** refunded (above).
- **Pump coin route:** `pump.coin` was again not run by Frames: 43 panel calls came back `cross_run_undelivered` with no charge.

## Pump and FOMO panels

- **Planned:** 60 batches, 591 calls: 28 collected coins plus 108 other tracked coins; 215 coins skipped for the ceiling. plannedCredits 3,635 of a 3,650 ceiling; reservedByOtherBatchesCredits 1,350 (the e2, e3, e4 and f7 requests were written before the plan, so the run's reserved total stays within 5,000).
- **Called:** all 60, each once with its planned key, by four parallel agents in blocks (p1–15, p16–30, p31–45, p46–60), so strict global order was not kept. None skipped for the budget.
- **Billed:** 3,088 credits.
- **Outcomes:** 269 delivered_with_caveats, 123 delivered, 103 delivered_empty, 51 seller_error (refunded), 1 negative_result (refunded), 43 `cross_run_undelivered` and 1 `tool_charged_no_delivery_this_run` (not charged).
- **Request fidelity, machine-checked:** every `frames_invoke_tools` input in the session and agent transcripts was compared with its request file (calls, order, arguments, key, max_usd, search_ids): 75 invocations, 75 identical, none sent twice. The 75 saved files have 75 unique run ids and match their requests by tool id and order. Two agents first saved a few panel files from another agent's run and corrected them without re-invoking; the check above was run after that.

## Billed credits

**3,846** over 75 unique run ids (sum of billing.charged_credits), of the 10,000 budget and within the 5,000 dailyCreditCeiling.
- **758 outside the panels** (job limit 1,200): f1–f6 594, f7 33, c1 37, c2 19, d1 25, d2 7, e2 43, e1, e3 and e4 0.
- **3,088 for the panels** (job limit 3,800).

frames_get_usage after the run: 949,762 credits available (0 monthly allowance, 949,762 purchased). At the start: 953,617 (0 monthly, 953,617 purchased). The balance fell by 3,855, 9 more than the ledger sum; the hourly scout also spends from this balance.

## Release

- `npm run lamble -- refresh` ingested the run (692 calls, +4,515 observations, 0 revisions) and published **rel-20261213T065744Z-204183a0**.
- **Articles:** wrote daily-2026-12-13. state-of-the-trenches-2026-w49 unchanged; the w50 coin and narrative articles are pinned.
- **Weekly editions:** W48 and W49 unchanged; no new edition (not a Monday).

## Checks

`npx tsc --noEmit`, `npm run lint`, `node --experimental-strip-types --test tests/frames-data.test.mjs` (12 pass), `npm run build` and `git diff --check` pass; `scripts/deploy/smoke.mjs` against the built app passes; no credentials found in raw files. Run on Node 22 (AGENTS.md asks for Node 24). The page was not inspected in a browser.

## Needs the owner

- **No story check has worked for three days.** X search fails on the nine author searches and the trend query, and the page scraper is not live. When X search did answer today, the four lead searches came back empty, so new stories cannot get a source either way. The registry has one route for each; a second needs your approval.
- **2027 Goat-year coins on Flap** are one coin and one source short. If sheep-named coins that do not name the year should count, three coins and $3.7 million would qualify on metadata today; the rule as written says they do not.
- **Heartbeat** is $9.6 million across two coins, and one coin says it is a launchpad. If it is a launchpad it may belong in the venue roster as well as in a narrative; nothing was read to confirm it.
- **SpaceMoon** was added on six words of metadata ("Hold $SPACEMOON, earn $SPCX."). Say if a reward claim without a stock pair should not count for this narrative.
- **Ansem pump-wallet selloff coins** is down to one coin and $282,318; **Ni hao cat coins** is also one coin. Both stay above the $100,000 pause line.
- **StonkFun publishes late** three days running; its venue row shows no fee figures.
- **Reserve- and fund-style coins** remain a daily family with implausible market caps; consider blocking them.
- **Pump coin route** is still benched by Frames.
