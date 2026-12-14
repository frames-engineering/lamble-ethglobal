# LAMBLE daily refresh 2026-12-14 (run 20261214T065746Z)

Normalized with `--prior research/lamble/20261213T065744Z` (its financial anchor, 2026-12-13, is earlier than today's, so no `--prior-narrative` was needed).

**All six stories were re-checked today, for the first time since 2026-12-10.** The nine author searches in e1 answered. The searches for leads did not help: all fifteen returned zero posts (the "memecoin meta" trend query, the cluster search, ten lead searches and three newest-first searches; two of the fifteen were searches of the @Etchydotfun account). The page scraper (`mpp.firecrawl.post.v1-scrape`) is still refused by Frames as not live, so no page was read.

## New narratives: none

No lead has both three qualifying coins and an independent source. X searches used: 24 of 24 (`storyChecks.maxXSearchesPerRun`).

- **Strongest lead, coins launched through Etchy (k-etchy), deferred.** It meets the coin count and the volume bar; only the independent source is missing. Three coins whose own metadata names Etchy meet the member bars, $2,022,536 combined (d1):
  - Etchy (ETCHY, Meteora DBC, GM8Eys…): $1,210,030 at a $7,180,881 market cap, pool opened 2026-11-20, "Bitcoin Runes at Solana speed.";
  - OP_CAT (OPCAT, Pump.fun, BJL6Ug…): $453,013 at a $1,667,720 cap, pool opened 2026-12-03, "Launched as a BTC Rune through @Etchydotfun";
  - Bitcoin Cat (BCAT, Pump.fun, BfYb7s…): $359,493 at a $330,927 cap, pool opened 2026-12-11, "What better meme to launch on Etchy than a cat hidden on Bitcoin's own website?".

  RuneX ("Direct fees on Etchy straight to X Money.", $164,819) names it too but has a $68,094 cap, under the bar. Nine coins in the sweep have mint addresses ending in ETCH, among them Brok ($1,047,396), OrdiLink ($2,325,643), The Bitcoin Bull, Laura Sats and MOONCAT; their metadata does not name Etchy, so they are not counted. The searches from:Etchydotfun (e3:0; newest first, e5:0), "Etchy Runes Solana" (e3:1) and "Etchy" (e5:1) returned no posts, and the scrapes of etchy.fun and a news search did not run (e4:0, e4:1). The word match had split these coins between the clusters k-fees and k-bitcoin. If created it would have replaced Ansem pump-wallet selloff coins, the smallest of the six.
- **Brok (k-sym-BROK), deferred.** Two coins: Brok (BROK, Pump.fun, 2eqFvL…, $1,047,396 at a $1,434,506 cap, 10 hours old, "First LLM inscribed on Bitcoin. Fees funding Brok's BTC Wallet.") and BROKCAT ($123,661 at $102,397). Searches e2:0 and e3:2 returned no posts. Kept with the Etchy lead because Brok's mint ends in ETCH.
- **2027 Goat-year coins on Flap (k-sym-山羊, with k-sym-领头羊), deferred a third day.** Only 吉羊羊 ($729,536 at a $1,127,772 cap) both names the year and meets the bars; Goatcoin (丁未) fell to an $85,024 cap. Sheep-named coins that do not name the year keep arriving (羊foryou $894,331, 领头羊 $808,692, SheepShi, 迎春羊). The search "吉羊羊" returned no posts (e3:7).
- **Heartbeat (k-heartbeat), rejected.** One coin left (BEAT, $3,342,837 at a $330,396 cap, down from $1,496,682); Faucat is gone and no source was read in three days.
- **Looked at past the clusters, not narratives today:**
  - X Money coins: two xpayllc coins (the Meteora DBC one is the largest coin under three days old, $7,606,188 at a $284,696 cap, 26.7x turnover), Payday and RuneX. Only two of the four meet the bars and searches e3:3 and e3:4 returned no posts.
  - Per-second buyback and market-making coins: Heartbeat, snowball, Snowloop, Dogeball, 雪球X, Scarab, BURN. Their wording differs coin to coin, no shared project is named, and searches e3:5 and e5:2 returned no posts.
  - Reserve- and fund-style coins: 24 quarantined today, same family as every day since 2026-12-09.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-fees (cluster, scout) | rejected | Theme word across three unrelated things (Brok's BTC wallet, snowball's market-making, RuneX's X Money routing), $2,206,277; e2:0 empty. |
| k-bitcoin (cluster, scout) | rejected | Theme word, $1,761,817; none of the four names post-quantum security, so none is assigned to Post-quantum coins; e3:2 empty. |
| k-etchy (found past the clusters) | deferred | Three coins name Etchy and meet the bars, $2,022,536; no independent source (e3:0, e3:1, e5:0, e5:1 empty; e4 not run). Re-evaluate 2026-12-15. |
| k-sym-BROK (scout) | deferred | Two Brok coins, no post; kept with k-etchy. |
| k-sym-山羊 (prior report) | deferred | One coin names the year and meets the bars; e3:7 empty. |
| k-sym-领头羊 (scout) | deferred | Two same-named coins, neither names a story; counted with k-sym-山羊. |
| k-heartbeat (prior report, scout) | rejected | One coin left; no source in three days. |
| k-sym-WEIGHTS (scout) | rejected | One coin in the sweep (weights.sol, $2,526,773 at $318,719); e3:6 empty. |
| k-sym-ROBLOXPAD (scout) | rejected | None of the three pools is in the sweep. |
| k-sym-ELON (scout) | rejected | None of the three pools is in the sweep. |
| k-quantum (scout, tracked) | assigned to n-post-quantum | The existing story; 量子盾 joins today. |

The scout had no `confirmed` lead.

## Member changes

- **Added to Post-quantum coins (now 11 collected): 量子盾 (QTAI, Flap, BNB Chain, 0xb6b2c9…).**
  - Its description (in Chinese) says it builds a line of defense for "digital gold" against quantum computing power with a new cryptographic system, to keep Bitcoin secure (d2:0).
  - Pool created 2026-12-13 23:31 UTC. Snapshot: $54,479 volume, $197,629 market cap, turnover 0.3x, no quarantine flag (d1). It is 7 hours old and just over the $50,000 volume bar.
  - It joins on its metadata alone; no post names it and its claim is not verified.
- **Removed, archived, retired, paused:** none.
- **First observation under $1,000 (a second on 2026-12-15 would archive them):** Basket (BASKET, $289 in the snapshot; $1,738 over yesterday's chart window) and the Pump.fun Super Intelligence (SI, 9aqmJj…, $799; $1,464 yesterday).
- **Not added:** AgenC SI-01 ("Super Intelligent Beauty", $1,897,174) to Super Intelligence coins, Quantum Doge (cap $42,105) to Post-quantum coins, worldtrade (WT) to Coins paired with tokenized stocks. Reasons are in `candidates`.
- **Candidates:** 194 recorded: 159 rejected, 24 quarantined, 11 deferred.
- **Totals:** 6 active narratives, 29 collected pools (28 on 2026-12-13).
- **dailyEvidence:** unchanged (9 author searches plus the "memecoin meta" trend query, 10 calls).

## Financial anchor and the StonkFun gap

- **Financial anchor 2026-12-14** (last complete UTC day 2026-12-13), up from 2026-12-13.
- **StonkFun had not published 2026-12-13** on DefiLlama at about 07:05 UTC (f1); its latest day is 2026-12-12. Its 24h, 7-day and 30-day fees, revenue and creator earnings are null for the fourth day (unknown, not zero). The other 18 venues had 2026-12-13.
- No retry was made: the panels plan had already reserved the run up to 4,988 of the 5,000-credit ceiling, and yesterday's retry 13 minutes later also failed.
- StonkFun is outside the fee subtotal, so the subtotal is complete.

## Data vs 2026-12-13

**Anchors:**
- **Financial:** 2026-12-14 (was 2026-12-13).
- **Chart:** 2026-12-14 05:00 UTC.
- **Daily bars:** end 2026-12-14 00:00 UTC. 174 token-days reconciled; largest relative gap 2.1e-10. 4,792 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours per narrative, 0 differing hours for all six.

**Headline numbers** (prior run in brackets):
- **Covered fee subtotal:** $1,755,301 for 2026-12-13 ($1,749,025 for 2026-12-12). Pump.fun fees: $1,001,839 ($1,056,020).
- **Indexed, 24h:** 63,334 launches (65,189) and 2,116 completions (2,590), over 14 creation and 11 completion venues.
- **Creator earnings** (DefiLlama supply-side revenue): 24h $824,276 across 16 venues ($806,957 across 16); 30-day $24,705,772 across 16 venues ($24,767,437 across 16). StonkFun is missing on both days.
- **Financial revisions:** none (0 providers revised prior days).
- **DefiLlama:** 57 calls, 55 delivered. Graphite supply-side revenue (f3:0) and Binance Alpha supply-side revenue (f4:2) were refunded as negative results (all zeros), as on prior days; both venues are outside the fee subtotal.

**Narratives** (chart window to 05:00 UTC; 2026-12-13 in brackets; 30-day total after):

| Narrative | 24h volume | 30-day | Coins |
|---|---|---|---|
| Coins paired with tokenized stocks | $3,737,240 ($3,246,105) | $195,597,746 | 6 |
| Asian Lives Matter coins | $858,129 ($1,293,842) | $39,517,311 | 3 |
| Super Intelligence coins | $479,826 ($831,811) | $33,519,807 | 7 |
| Post-quantum coins | $443,005 ($680,167, ten coins) | $38,417,375 | 11 |
| Ni hao cat coins | $439,681 ($708,998) | $103,147,773 | 1 |
| Ansem pump-wallet selloff coins | $189,496 ($282,318) | $49,111,031 | 1 |

30-day totals apply today's membership to past days. STONK carries $3,477,425 (93.0%) of the stock-paired total. Five of the six narratives fell by a third or more; none is under the $100,000 pause line.

**Volume caveat shown:** none today.

## Story changes

- **Post-quantum coins:** current. Adam Back posted on 2026-12-13 about a SHRINCS+521r1 upgrade ("don't panic: bitcoin is upgrading defensively"); Blockstream posted on 2026-12-11 about faster post-quantum signing on its hardware wallet; Ansem posted on 2026-12-13 that he thinks quantum security concerns were a major catalyst behind Bitcoin's 31% sell-off in three days. The page says that is his opinion and verifies neither the move nor its cause. Signals and summary updated; the summary names 量子盾.
- **Super Intelligence coins:** Elon Musk posted "We are in the Singularity" on 2026-12-14 at 06:20 UTC; none of his latest posts uses "super intelligence".
- **Asian Lives Matter coins:** nothing new; CZ's only returned post is a "💯" reply of 2026-12-10.
- **Ansem pump-wallet selloff coins and Ni hao cat coins:** Ansem's 19 latest posts mention neither story. The selloff story's newest source is from 2026-11-24.
- **Coins paired with tokenized stocks:** newest Basket post is of 2026-12-06; nothing newer.

## Failures and refunds

- **Lead and trend X searches:** 15 of 15 delivered empty and were billed (about 11 credits each). The nine daily author searches delivered posts.
- **Page scraper:** 4 calls in e4, 0 delivered (tool not live). 0 credits.
- **StonkFun's 2026-12-13 day:** not published (above).
- **Graphite and Binance Alpha supply-side revenue:** refunded (above).
- **Pump coin route:** `pump.coin` was again not run by Frames: 46 panel calls came back `cross_run_undelivered` with no charge.

## Pump and FOMO panels

- **Planned:** 59 batches, 590 calls: 29 collected coins plus 107 other tracked coins; 216 coins skipped for the ceiling. plannedCredits 3,628 of a 3,640 ceiling; reservedByOtherBatchesCredits 1,360.
- **Called:** all 59, each once with its planned key, by four parallel agents in blocks (p1–15, p16–30, p31–45, p46–59), so strict global order was not kept. None skipped for the budget.
- **Billed:** 3,082 credits.
- **Outcomes:** 494 of 590 delivered (266 delivered_with_caveats, 127 delivered, 101 delivered_empty); 43 seller_error and 4 negative_result (refunded); 46 `cross_run_undelivered` and 3 `tool_charged_no_delivery_this_run` (not charged).
- **Request fidelity, machine-checked:** every `frames_invoke_tools` input in the session and agent transcripts was compared with its request file (calls, order, arguments, key, max_usd, search_ids): 74 invocations, 74 identical, none sent twice. The 74 saved files have 74 unique run ids and match their requests by tool id and order.

## Billed credits

**4,024** over 74 unique run ids (sum of billing.charged_credits), of the 10,000 budget and within the 5,000 dailyCreditCeiling.
- **942 outside the panels** (job limit 1,200): f1–f6 594, c1 37, c2 19, d1 25, d2 7, e1 108, e2 11, e3 108, e5 33, e4 0.
- **3,082 for the panels** (job limit 3,800).

frames_get_usage after the run: 944,817 credits available (0 monthly allowance, 944,817 purchased). At the start: 948,821 (0 monthly, 948,821 purchased). The balance fell by 4,004, 20 less than the ledger sum; the difference was not traced.

## Release

- `npm run lamble -- refresh` ingested the run (689 calls, +4,371 observations, 0 revisions) and published **rel-20261214T065746Z-a217b7f2**.
- **Weekly editions:** 2026-W50 written (Monday; cutoff 2026-12-14 07:18 UTC, complete). W49 stays frozen.
- **Articles:** wrote daily-2026-12-14, state-of-the-trenches-2026-w50, coin-stonk-solana-6gmafs-2026-w51 and narrative-stock-paired-coins-2026-w51.

## Checks

`npx tsc --noEmit`, `npm run lint`, `node --experimental-strip-types --test tests/frames-data.test.mjs` (12 pass), `npm test` (146 pass), `npm run build` and `git diff --check` pass; `scripts/deploy/smoke.mjs` against the built app passes; no credentials found in raw files. Run on Node 22 (AGENTS.md asks for Node 24; only Node 22 is installed here). The page was not inspected in a browser.

## Needs the owner

- **Etchy is one source away from a narrative.** Three coins and $2.0 million qualify on metadata. Keyword X search returns nothing for any query and the scraper is not live, so a small new story cannot get its independent source through the registry's two routes. A second search or scrape route needs your approval.
- **X search has returned zero posts on every lead or trend query since at least 2026-12-13** (19 queries over two days, each billed). The nine daily author searches work. Consider dropping the "memecoin meta" trend query until it does.
- **2027 Goat-year coins on Flap:** if sheep-named coins that do not name the year should count, three coins and about $2.4 million would qualify on metadata today; the rule as written says they do not.
- **量子盾** was added at 7 hours old with $54,479 of volume, just over the bar. Say if new members should wait a day.
- **Ansem pump-wallet selloff coins** ($189,496) and **Ni hao cat coins** are one coin each, and neither story has a source newer than 2026-12-02. Both stay above the $100,000 pause line, so the rules keep them.
- **StonkFun publishes late** four days running; its venue row shows no fee figures.
- **Pump coin route** is still benched by Frames.
