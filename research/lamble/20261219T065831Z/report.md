# LAMBLE daily refresh 2026-12-19 (run 20261219T065831Z)

Normalized with `--prior research/lamble/20261218T065801Z`. That run's financial anchor (2026-12-18) is earlier than today's, so `--prior-narrative` was not needed.

## New narratives: none

**X search was down for the whole run.** The X search tool (`bazaar.twitter-use-x402atlas-com-search`) returned HTTP 502 or was not run by Frames for all 24 requests:
- e1: 10 calls (dailyEvidence and trendQueries).
- e2: 2 calls (discover.py stories).
- e3: 2 calls (targeted follow-ups for the Goat-year lead).
- e4: one retry of e1, 10 calls.

That is exactly `storyChecks.maxXSearchesPerRun` (24). None was billed: 11 were refunded for seller_error and 13 were not run (`tool_unreliable_this_run`). A free probe at about 07:05 UTC showed the tool as live (402) before the calls failed. The page scraper (`mpp.firecrawl.post.v1-scrape`) is still not live (free probe 404, fifth day).

No new narrative could meet the independent-source requirement today. The strongest lead was deferred:

- **2027 Year of the Goat coins on Flap / BNB Chain (k-羊年), deferred to 2026-12-20. This is the strongest lead.**
  - It is not among discover.py's clusters, because the word match does not split Chinese names.
  - Three coins meet the member bars and name the Goat year (羊年 / 2027 羊) in their metadata:
    - 吉羊羊 (0xfc6d…): "生肖十二载… 2027，一只不一样的羊", $376,980 of volume at a $783,476 cap.
    - 羊千金 (0xea63…): "千金羊提前预祝币安一姐在羊年时喜得贵千金", $132,234 at $109,430.
    - 羊来 (0xdccc…): "羊年启势… 打造羊年第一 IP", $84,428 at $113,700.
  - Combined volume is **$593,642**, so the coin and volume bars are met. The earlier version of this lead (k-sym-山羊) was closed on 2026-12-16 with one coin.
  - 喜气洋洋 (four.meme, "2027 羊年") has $111,408 of volume but is under the $100,000 cap bar.
  - What is missing: an independent public source. "羊年 meme" (e3:0) and "羊年 BNB" (e3:1) both failed with 502.
  - Next step: re-check with a source search; create the narrative if a source is found and the three coins still qualify. Two of them are near the bars: 羊来 has $84K of volume against the $50K bar and 羊千金 a $109K cap against the $100K bar.
- **Brok / on-chain model (k-brok, k-model), closed (rejected) as planned.**
  - Brok (2eqFvL…, $174,184 at a $102,562 cap) is still the only unflagged coin.
  - The larger Brok (AhEQuw…, $548,731) stays quarantined.
  - The new BAWK ("first open-source language model inscribed on Litecoin", $1,228,138) is flagged extreme-24h-move.
- **LONG (Flap, 0xabd00e…), re-evaluated after its one-day deferral for Post-quantum coins, and rejected.**
  - In its favour: its description names an anti-quantum (抗量子) public chain, it meets the member bars, and it has no flag.
  - Against it: Codex reported 24h change ratios of −44.3 on 2026-12-18 and 13.5 (+1,350%) today, while its market cap moved only from $6,209,909 to $7,039,466. Its price data are inconsistent two days running.
  - Its volume fell 97%, from $2,138,006 to $58,110, which is just above the $50,000 bar.
  - Can be reconsidered on consistent data.
- **Scout leads.** None had status `confirmed`. Its deferred leads all got decisions below.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-fees (cluster) | rejected | "fees" is shared by e/opt (UsePaid fees to @davidsholz, $1,141,569), three.ws ($258,127) and Brok ($174,184), $1,573,880 combined. These are three unrelated fee-routing coins; "fees $e/opt" got a 502 (e2:0). |
| k-united (cluster) | rejected | USFF, Luigi and UOX, $827,807 combined. Reserve/fund-series coins plus a tribute coin; "united $USFF" got a 502 (e2:1). |
| k-羊年 (found outside the clusters) | deferred | Three coins, $593,642 combined; no source readable (e3:0–1 502). |
| k-brok, k-model (prior report) | rejected | Closed as planned; one unflagged coin. |
| k-quantum (tracked) | assigned to n-post-quantum | LONG rejected; SHRINCS (BKGYsK…) archived. |
| k-sym-WALTER, k-pumpfun (scout) | rejected | WALTER has a $67,884 cap (under the bar); its only metadata is "Advertised by pumpfun". The coins name Pump.fun as a venue, not a story. |
| k-christmas (scout) | rejected | Seasonal coins. Santa Claus has a $60,227 cap (under the bar); no story source. |
| k-fund, k-states (scout) | rejected | Reserve/fund series. Four USFF copies have implausible caps ($172M–$3.1B). |
| k-sym-CANDLE (scout) | rejected | No CANDLE coin in today's sweep. |

## Member changes

- **Archived:** SHRINCS (Post-quantum coins, Pump.fun, BKGYsK…). It had $757 on 2026-12-18 and $466 today (d1:3), under $1,000 twice. Its pool left `poolUniverse`, collection stops and the membership stays open.
- **Added, removed, retired, paused:** none. 6 active narratives and 28 collected pools (29 on 2026-12-18).
- **Removal watch:**
  - Recovered: Apple Super Intelligence (AppleSI, $1,300) and QUANTUM SAFE BITCOIN (QBTC, $1,228) are back above $1,000.
  - Under $1,000 for the first time (d1 snapshot), archived on 2026-12-20 if they stay under:
    - Super Intelligence (SI, 9aqmJj…): $899.
    - OWL: $947.
    - BASKET: $927.
- **Candidates:** 193 recorded: 170 rejected, 20 quarantined, 3 deferred (the Goat-year coins).
- **dailyEvidence:** unchanged (10 calls).

## Data vs 2026-12-18

**Anchors**
- **Financial:** 2026-12-19; the last complete UTC day is 2026-12-18.
- **Chart:** 2026-12-19 05:00 UTC.
- **Daily bars:** end 2026-12-19 00:00 UTC. 168 token-days reconciled, largest relative gap 1.2e-10. 5,282 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours. 0 differing hours in five narratives. Post-quantum has 113, because SHRINCS (BKGYsK…) left the constituent set.

**Headline numbers**

| Metric | 2026-12-19 run | 2026-12-18 run |
|---|---|---|
| Covered fee subtotal | $1,720,536 (for 2026-12-18) | $1,877,830 (for 2026-12-17) |
| Pump.fun fees, 24h | $1,078,318 | $1,079,481 |
| Indexed launches, 24h (14 venues) | 65,660 | 73,267 |
| Indexed completions, 24h (11 venues) | 2,718 | 2,871 |
| Creator earnings, 24h (DefiLlama supply-side revenue, 16 venues) | $739,204 | $851,742 |
| Creator earnings, 30 days (16 venues) | $24,438,823 | $24,612,117 |

- **StonkFun** has not published 2026-12-18 on DefiLlama (f1), the ninth day running. Its windows are null (unknown, not zero). It is outside the subtotal, so the subtotal is complete.
- **Financial revisions:** 5 providers, 15 series (`financial-revisions.json`):
  - Meteora DBC: 2026-12-01 to 12-15. Fees went from $345,470 to $423,368 over those days.
  - o1.exchange: 2026-07-08 to 12-07. Fees went from $8,533,454 to $8,745,744.
  - Clanker: 2025-11-24 to 2026-12-03. Fees went from $17,455,286 to $17,646,807.
  - BaseStonk: 2026-09-23 to 12-14.
  - Four.meme: 2025-11-13 to 2026-12-14, with small changes.
- **DefiLlama:** 57 calls, 55 delivered. Two supply-side calls returned negative results and were refunded: Graphite (delivery dispute, as on 2026-12-18) and Binance Alpha.

**Narratives** (chart window to 05:00 UTC; the 2026-12-18 figure is in brackets)

| Narrative | 24h volume | 30-day volume | Coins |
|---|---|---|---|
| Coins paired with tokenized stocks | $3,414,380 ($3,270,224), +4.4% | $164,403,327 | 6 |
| Ansem pump-wallet selloff coins | $880,873 ($251,200), +250.7% | $44,455,063 | 1 |
| Super Intelligence coins | $597,281 ($791,762), −24.6% | $34,329,035 | 7 |
| Ni hao cat coins | $399,705 ($299,535), +33.4% | $62,410,044 | 1 |
| Asian Lives Matter coins | $361,035 ($143,007), +152.5% | $40,687,847 | 3 |
| Post-quantum coins | $110,564 ($149,725), −26.2% | $38,488,150 | 10 |

- 30-day totals apply today's membership to past days.
- STONK carries 95.4% of the stock-paired total; Super Inu (SI) carries 76.5% of Super Intelligence.
- **Pause watch:** Post-quantum ($110,564) is now the closest to the $100,000 pause line. None is under it.
- **Volume caveat shown:** none.

## Story changes

No post or page could be read (see above), so signals and summaries are unchanged.
- The storyStatus notices for all six narratives record the failed searches (e4 refs) and the newest source read.
- Interpretations are updated with today's volumes.

## Failures and refunds

- **X search:** 24 of 24 failed (11 refunded for seller_error 502, 13 not run); 0 credits.
- **Page scraper:** not live (free probe 404).
- **StonkFun 2026-12-18:** not published.
- **DefiLlama supply-side:** Graphite and Binance Alpha refunded (negative_result).
- **Re-sends:** e4 was the single retry of e1, with a new key. No other batch was re-sent and no key was reused.

## Pump and FOMO panels

- **Planned:** 62 batches and 611 calls, covering 28 collected coins plus 113 other tracked coins. 211 coins were skipped for the ceiling. plannedCredits 3,758 of a 3,760 ceiling; reservedByOtherBatchesCredits 1,240.
- **Called:** all 62, each once with its planned key. Four agents ran them in parallel blocks (p1–16, p17–32, p33–47, p48–62), so strict global order was not kept. No batch was skipped for the budget.
- **Billed:** 3,140 credits (from the saved runs' billing blocks).
- **Outcomes, 611 calls:**
  - 503 delivered: 251 delivered_with_caveats, 145 delivered and 107 delivered_empty.
  - 59 refunded: 57 seller_error (mostly FOMO TOKEN_UNSUPPORTED and "busy" candles) and 2 negative_result.
  - 49 not run by Frames and not charged:
    - 45 `pump.coin` calls (cross_run_undelivered; Frames has benched this tool on both days).
    - 4 FOMO token calls (tool_charged_no_delivery_this_run).

## Billed credits

**3,822 credits** over 76 unique run ids (the sum of billing.charged_credits), against the 10,000 budget and within the 5,000 dailyCreditCeiling.
- **682 outside the panels** (job limit 1,200): f1–f6 594, c1 37, c2 19, d1 25, d2 7, e1–e4 0.
- **3,140 for the panels.**

frames_get_usage reported 918,411 credits available at the start and 914,596 after the run (0 monthly allowance, all purchased). The balance fell by 3,815, which is 7 less than the ledger sum; the difference was not traced.

## Release

- `npm run lamble -- refresh` ingested the run (706 calls, +6,522 observations, 2,180 revisions) and published **rel-20261219T065831Z-6e931a4d**.
- **Weekly editions:** none new (Saturday). 2026-W49 and 2026-W50 stay frozen.
- **Articles:** wrote daily-2026-12-19. state-of-the-trenches-2026-w50 is unchanged; the two w51 articles are pinned.

## Checks

These all passed:
- `npx tsc --noEmit`
- `npm run lint`
- `node --experimental-strip-types --test tests/frames-data.test.mjs` (12 pass)
- `npm test` (146 pass)
- `npm run build`
- The smoke test against the built app (6 pages)
- `git diff --check`

No credentials were found in raw files (the normalizer's check). The checks ran on Node 22: AGENTS.md asks for Node 24, but only Node 22 is installed.
