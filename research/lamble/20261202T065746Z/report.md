# LAMBLE daily refresh 2026-12-02 (run 20261202T065746Z)

Prior run for comparison: 20261201T065710Z (`--prior`). Its financial anchor (2026-11-30) is earlier than today's, so no `--prior-narrative` was needed.

## Narratives

**New narrative: Warren Buffett tribute coins** (`n-warren-buffett`).
- **Story:** On 2026-12-01, news outlets reported that Berkshire Hathaway had announced Warren Buffett's death at 96. The sources are posts from Reuters (23:09 UTC), WSJ Business, the Financial Times, the New York Times, Fox Business and the BBC (e3:1).
- **Warren Currency:** posts of 2026-12-02 quote a 2020 CNBC remark attributed to Buffett. He said he might start a "Warren currency" of 21 million coins that people could have after he died. These posts name the Bonk Warren Currency contract (e2:2).
- **Not claimed:**
  - No coin is connected to Berkshire Hathaway or the Buffett family.
  - Buffett never issued a currency.
  - The promoters' claims about fixed supply are not verified.
- **Unscraped page:** the Berkshire Hathaway site returned Not Found for both URLs tried (e2:6, e3:3).
- **Members** (all five were created after the first reports of the death):

| Coin | Launchpad | Created (UTC) | Snapshot 24h volume | Market cap | Chart window |
|---|---|---|---|---|---|
| Warren Buffet (BUFFET), 8Gk4uE... | Pump.fun | 12-02 02:58 | $1,233,710 (d1) | $151,561 | $1,164,935 |
| 致敬一代股神巴菲特 (巴菲特), FRdxBP... | MeteoraDBC | 12-02 04:27 | $6,732,458 (d3) | $301,886 | $3,264,357 |
| BuffettCoin (BUFFETT), B7vhiA... | MeteoraDBC | 12-02 05:19 | $704,064 (d3) | $162,752 | $0 (created after the window) |
| Warren Currency (Warren), F48FcV... | Bonk | 12-01 23:17 | $1,251,275 (d1) | $2,118,276 | $6,835,747 |
| Warren Currency (Warren), CawYA7... | MeteoraDBC | 12-02 04:46 | $207,760 (d3) | $131,902 | $244,343 |

- **Bar met:**
  - 5 coins, with $10.13M combined snapshot volume.
  - Independent news sources (e3:1).
  - No coin is quarantined.
- **Volume caveat (shown):** 巴菲特 traded 10.8x its market cap, which is 28% of the narrative's window volume.
- **Codex data quirk:** Codex reports $0 liquidity on the three MeteoraDBC pools.
- **Left out:**
  - BuffettCoin on Pump.fun (GeGrjn..., $5.85M): its cap fell from $101,856 (d1) to $98,658 (d3), under the $100K member bar.
  - BUFFETTCOIN 4bv1Vy... ($4.56M at a $26K cap).
  - The StonkFun Buffett Coin ($1.64M at a $28K cap).
  - 股神 and 雪球 on Flap (about $45K caps).

**Paused: SpaceX share-gift coins.** This is a cap replacement at six active narratives.
- It had one collected coin and the lowest snapshot volume: $472,198 (d1:3).
- Its story is not gone (e1:1). Memberships stay open.

**Retired, removed or archived:** none.
- FORTNITE INFINITE on MeteoraDBC (FA4cXQ...) traded $0 today. This is its first observation under $1,000. It will be archived if it stays under $1,000 tomorrow.

**Lead decisions** (curation.json `clusterDecisions`). discover.py reported 0 theme clusters today, so every decision below is on a lead from the hourly scout.

| Lead | Decision | Reason |
|---|---|---|
| k-buffett (scout, confirmed) | created → n-warren-buffett | 5 qualifying coins, $10.1M, and news sources (e3:1). |
| k-buffettcoin (scout, confirmed) | created → n-warren-buffett | Same story. The BUFFETTCOIN tickers themselves are under the member bar. |
| k-warren (scout, deferred) | created → n-warren-buffett | Today's search (e2:2) links Warren Currency to Buffett's 2020 remark. Two copies qualify. |
| k-sym-페페 (scout, confirmed) | rejected | Only one coin clears the bar (6n5d5v..., $318K at a $197K cap). The KITECH/ETRI AI-cat posts (e2:5) are not official sources. |
| k-sym-BENI (yesterday's deferral) | rejected | No Beni coin clears the bar now: HxmFDk... traded $2, and the pons Beni is at a $42.8K cap. The daily search found nothing (e1:6). |
| k-sym-INU (scout, deferred) | rejected | Generic ticker. No source and no qualifying coin. |

**Candidates:** 199 recorded, 176 rejected and 23 quarantined. Notable rejections:
- **Claude (Clanker, Robinhood Chain), $23.6M at a $10.2M cap:** a single coin, and its search returned no posts (e2:3).
- **Robinhood Chain WARREN contract (0x2cd810...):** promoted in e2:2, but it is not on a covered launchpad sweep.

## Member changes
- **Added:** the five Warren Buffett coins above.
- **Collection paused:** SpaceXCoin on Flap (0xdde274...), with the narrative.
- **Removed or archived:** none.
- **Totals:** 6 active narratives, 24 collected pools:
  - Super Intelligence: 7
  - Stock-paired: 5
  - Warren Buffett: 5
  - Fortnite Infinite: 3
  - Ni hao cat: 2
  - Ansem: 2

## Data vs 2026-12-01

**Anchors:**
- **Financial:** 2026-12-01 (last complete UTC day 2026-11-30).
  - At 07:00 UTC, DefiLlama had not published 2026-12-01 for Pump.fun, Meteora DBC or LaunchLab, or for the excluded StonkFun, Graphite and Bonk. Bonk's latest day is 2026-11-29.
  - I passed `--financial-anchor 2026-12-01`. The anchor advanced from 2026-11-30.
- **Chart:** 2026-12-02 05:00 UTC.
- **Daily bars:** end 2026-12-02 00:00 UTC. 144 token-days reconciled; the largest relative gap was 2.1e-10.

**Headline numbers** (prior run in brackets):
- **Covered fee subtotal:** $2,119,362 ($1,738,659).
- **Pump.fun fees:** $1,260,142 ($1,032,930).
- **Indexed, 24h:** 56,482 launches (59,115) and 2,779 completions (2,463).
- **Creator earnings** (DefiLlama supply-side revenue):
  - 24h: $952,545 across 16 venues ($776,097 across 17).
  - 30-day: $28,951,906 ($30,160,385).
- **Financial revisions:** none.
- **Delivery disputes:** none.
- **DefiLlama calls:** all 57 delivered.

| Narrative | Coins | 24h (chart window) | 2026-12-01 | Change | 30-day |
|---|---|---|---|---|---|
| Coins paired with tokenized stocks | 5 | $17,184,811 | $3,063,433 | +461.0% | $285,448,005 |
| Warren Buffett tribute coins | 5 | $11,509,381 | new | — | $778,063 |
| Fortnite Infinite coins | 3 | $4,219,874 | $9,557,928 | −55.8% | $13,165,169 |
| Super Intelligence coins | 7 | $2,367,998 | $1,080,286 | +119.2% | $27,576,610 |
| Ni hao cat coins | 2 | $2,042,779 | $1,049,171 | +94.7% | $238,867,587 |
| Ansem pump-wallet selloff coins | 2 | $1,106,582 | $644,057 | +71.8% | $89,981,950 |

- **Stock-paired jump:** STONK accounts for $17.0M (98.9%) at 0.5x its $34.8M cap, measured across all pools.
- **Super Intelligence:** Super Inu (SI) accounts for $2.06M of the window.
- **Buffett 30-day total:** small because only the Bonk coin existed before 2026-12-02.

**Volume caveats (shown):**
- Warren Buffett: 巴菲特, 10.8x its cap, 28% of the window.
- Fortnite Infinite: FORTNITE INFINITE on Pump.fun, 10.4x its $185,658 cap, 46% of the window.

## Story changes
- **Warren Buffett:** new (e3:1, e2:2).
- **Fortnite (e1:4):** posts retell the teasers. The event is still dated 12.5.26. Nothing new from Epic.
- **Super Intelligence (e1:5):** the search returned no posts (refunded). The daily query is shortened to "SpaceX Super Intelligence".
- **Ni hao cat (e1:0), Ansem (e1:3), Basket/stock-paired (e1:2):** nothing new from official sources.
- **dailyEvidence:**
  - Dropped the SpaceX search (paused narrative) and the Beni search (rejected lead).
  - Added "Warren Currency $Warren".
  - e1 will make 7 calls including the trend query.

## Failures, refunds and billing

**Outside the panels:**
- **X searches:** 17 of the 24 allowed. 2 of 6 page scrapes.
- **Negative results (refunded):**
  - e1:5 (Super Intelligence) and e1:6 (Beni).
  - e2:0 "Warren Buffett died Berkshire Hathaway" and e2:1 "$BUFFETT Buffett coin".
  - e2:3 "$Claude Robinhood Chain".
  - e3:0 "Warren Buffett dies at 96" and e3:2 "from:spectatorindex Buffett".
  - Both Berkshire scrapes (Not Found).
- **Codex:** no errors. OHLC fields were accepted in c1 and c2.

**Pump/FOMO panels:** all 61 batches written by the planner were called, in order (p1–p61).
- **Plan:** 606 calls for 24 collected coins and 116 others; 196 coins were left out by its ceiling. plannedCredits 3,727; reservedByOtherBatchesCredits 1,270.
- **Billed:** 3,092 credits over 61 run ids.
- **Outcomes:**

| Outcome | Calls |
|---|---|
| delivered | 373 |
| delivered_with_caveats | 57 |
| delivered_empty | 66 |
| negative_result | 56 |
| seller_error | 2 |
| benched, no outcome field | 52 |

- **Benched calls:** the 52 are `pump.coin` and `pump.holders` calls. Frames benched both tools for this run (`cross_run_undelivered`: repeated recent non-delivery), so Pump coin and holder panels are missing today. They were not charged.
- **Skipped for the budget:** none.

**Billed credits** (sum of billing.charged_credits over 76 unique run ids): **3,907** of the 10,000 budget, within the 5,000 dailyCreditCeiling.
- **815 outside the panels:**
  - f: 616
  - c: 44
  - d: 46
  - e: 109
- **3,092 for the panels.**
- **frames_get_usage:** 90,416 available at the start (monthly allowance 89,606, purchased 809). After the run: 86,529 (monthly allowance 85,719, purchased 809).

## Release
- **Published:** rel-20261202T065746Z-37a59ccd. Ingest added 70 runs as new and +3,297 observations for this run, with 0 revisions and 0 failures.
- **Weekly editions:** 2026-W47 frozen, 2026-W48 unchanged.
- **Research:** daily-2026-12-02 written. The other articles are unchanged or pinned.

## Checks
- `npx tsc --noEmit`, `npm run lint`, `node --experimental-strip-types --test tests/frames-data.test.mjs` and `npm run build` all pass.
- `npm test` and the smoke test on the built app (6 pages and release health) also pass.
- No credentials were found in the raw files.

## For the owner
- **Warren Currency membership is a judgment call.** Their metadata names Buffett's "Warren currency" remark, not Buffett himself, and posts tie the coins to the remark. The three coins that name Buffett directly meet the bar on their own ($8.67M).
- **BuffettCoin on Pump.fun is borderline.** It traded $5.85M but sits just under the $100K cap bar. It can join if its cap recovers.
- **Pump coin and holder panels were benched by Frames today.** If this repeats, the Pump panel calls may need a different route.
- **DefiLlama lag again:** Pump.fun and Meteora DBC had not published 2026-12-01 at 07:00 UTC. This is the second day in a row a later daily run time would have helped.
