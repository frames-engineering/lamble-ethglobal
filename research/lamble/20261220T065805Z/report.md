# LAMBLE daily refresh 2026-12-20 (run 20261220T065805Z)

Normalized with `--prior research/lamble/20261219T065831Z`. That run's financial anchor (2026-12-19) is earlier than today's, so `--prior-narrative` was not needed.

## New narratives: none

**X search was down for the second day running.** The X search tool (`bazaar.twitter-use-x402atlas-com-search`) returned HTTP 502 or was not run by Frames for all 16 requests:
- e1: 10 calls (dailyEvidence and trendQueries).
- e2: 2 calls (discover.py stories).
- e3: 4 calls (targeted follow-ups for the Goat-year, Claude, Papertrade and Quantum Reserve leads).

That is 16 of the 24 allowed by `storyChecks.maxXSearchesPerRun`. None was billed: 9 were refunded for seller_error and 7 were not run (`tool_unreliable_this_run`). e1 was not retried; yesterday's retry (e4) failed the same way. The page scraper (`mpp.firecrawl.post.v1-scrape`) is still not live, so no page scrape ran.

No new narrative could meet the independent-source requirement today. The leads:

- **Coins named for Claude (k-claude), new lead, deferred to 2026-12-21.**
  - It is not among discover.py's clusters.
  - Claude (0xc6bb2b…, Clanker on Robinhood Chain) traded $23,051,824 at a $10,526,115 cap about 4 hours after launch. Its metadata is the name only.
  - Declaude (9Zqa32…) traded $689,679 at a $121,643 cap. Its metadata is also the name only.
  - Two coins with smaller numbers name Claude but miss the member bars:
    - Antgentic (ANTG): "The first generation of living Claude powered tokens", but a $48,945 cap.
    - Sovereign Agent (SVAG): $42,757 of volume.
  - Only two coins meet the bars, and no source for a story could be read ("Claude token Robinhood Chain clanker", e3:1, 502).
  - Claude's cap is almost the same as that of a Papertrade coin launched on Clanker (Base) at the same time ($10,523,915, $21,381,590 of volume). That points to launch mechanics rather than a story.
- **2027 Year of the Goat coins (k-羊年), re-evaluated and closed (rejected).**
  - Of yesterday's three coins, only 吉羊羊 (0xfc6d…) is still in the sweep, and its volume fell from $376,980 to $75,699. 羊千金 and 羊来 fell out of the sweep.
  - 喜气洋洋 ("2027 羊年") now meets the bars ($119,795 at a $147,578 cap).
  - That leaves two qualifying coins with $195,494 combined, under the 3-coin and $500,000 bar.
  - MIE and 赛博羊 also name the 2027 Goat year but are under the $50,000 volume bar.
  - Many other Flap coins use 羊 without naming the Goat year; a shared word does not count.
  - The source search failed ("2027 羊年 币", e3:0, 502).
  - Reopen if three coins naming the Goat year again clear $500,000. The Lunar New Year is 2027-02-06.
- **Scout leads.** None had status `confirmed`. k-reserve, k-sym-FCR and k-santa got decisions below.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-bitcoin (cluster) | rejected | Shared by LOLCOIN ($887,939, a 2011 Bitcoin-era memecoin story), USQR 8PqRFE… ($307,856 at an $86,989,216 cap) and ABF BgHNvY… ($302,967 at $86,366,359); $1,498,762 combined. These are unrelated stories, and USQR and ABF are reserve/fund series copies. "bitcoin $LOLCOIN" failed (e2:0, 502). |
| k-reserve (cluster, also a scout lead) | rejected | Two USQR "United States Quantum Reserve" coins and Filipino Crypto Reserve (FCR); $843,703 combined. This is the reserve/fund coin series already rejected as k-united, k-fund and k-states: new copies every few hours, with caps near $100M on a few hundred thousand dollars of volume. "reserve $USQR" failed (e2:1). |
| k-sym-FCR (scout) | rejected | Two FCR coins, 2–3 hours old, from the same fund series. |
| k-santa (scout) | rejected | Seasonal Christmas coins (Santa, Santa Rally, Pepe's Christmas, Santa Got Hands). Two of them are under the cap bar, and there is no story beyond the holiday. |
| k-羊年 (prior report) | rejected | Two qualifying coins, $195,494 combined; no source readable. |
| k-claude (found outside the clusters) | deferred | Two qualifying coins with name-only metadata; no source readable. |
| k-quantum (tracked) | assigned to n-post-quantum | No new Post-quantum coin. The USQR "Quantum Reserve" coins are not added because they belong to the fund series. |

## Member changes

- **Archived:** OWL (Super Intelligence coins, Pump.fun, 68AGsj…). It had $954 in the 2026-12-19 snapshot and $452 today (d1:3), under $1,000 twice. Its pool left `poolUniverse`, collection stops and the membership stays open.
- **Added, removed, retired, paused:** none. 6 active narratives and 27 collected pools (28 on 2026-12-19).
- **Removal watch:**
  - Recovered: Super Intelligence (SI, 9aqmJj…) at $1,887 and BASKET at $1,191 are back above $1,000.
  - Under $1,000 for the first time: Engrave (Post-quantum, 5Xj6mb…) at $515 (d1 snapshot). It is archived on 2026-12-21 if it stays under.
- **Not added:**
  - Tetsuo Wave (WAVE, $789,764) shares the Tetsuo name but does not name Super Intelligence.
  - OSTR ($1,433,671, "Strategy arm of @otc_labs") describes a yield-bearing asset, not a coin paired with tokenized stocks.
- **Candidates:** 196 recorded: 179 rejected, 15 quarantined, 2 deferred (Claude and Declaude).
- **dailyEvidence:** unchanged (10 calls).

## Data vs 2026-12-19

**Anchors**
- **Financial:** 2026-12-20; the last complete UTC day is 2026-12-19.
- **Chart:** 2026-12-20 05:00 UTC.
- **Daily bars:** end 2026-12-20 00:00 UTC. 162 token-days reconciled, largest relative gap 2.1e-10. 5,120 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours. 0 differing hours in five narratives. Super Intelligence has 98, because OWL left the constituent set.

**Headline numbers**

| Metric | 2026-12-20 run | 2026-12-19 run |
|---|---|---|
| Covered fee subtotal | $1,574,024 (for 2026-12-19) | $1,720,536 (for 2026-12-18) |
| Pump.fun fees, 24h | $923,565 | $1,078,318 |
| Indexed launches, 24h (14 venues) | 59,371 | 65,660 |
| Indexed completions, 24h (11 venues) | 2,773 | 2,718 |
| Creator earnings, 24h (DefiLlama supply-side revenue, 16 venues) | $746,927 | $739,204 |
| Creator earnings, 30 days (16 venues) | $24,241,409 | $24,438,823 |

- **StonkFun** has now published 2026-12-18 on DefiLlama but not 2026-12-19 (f1), so its windows are null (unknown, not zero) for the tenth day. It is outside the subtotal, so the subtotal is complete.
- **Financial revisions:** none today (`financial-revisions.json`, 0 providers).
- **DefiLlama:** 57 calls, all delivered (48 with caveats); no refunds and no delivery disputes.

**Narratives** (chart window to 05:00 UTC; the 2026-12-19 figure is in brackets)

| Narrative | 24h volume | 30-day volume | Coins |
|---|---|---|---|
| Coins paired with tokenized stocks | $3,177,642 ($3,414,380), −6.9% | $160,103,635 | 6 |
| Super Intelligence coins | $937,412 ($597,281), +56.9% | $34,476,532 | 6 |
| Ni hao cat coins | $659,470 ($399,705), +65.0% | $43,740,763 | 1 |
| Asian Lives Matter coins | $528,207 ($361,035), +46.3% | $41,348,956 | 3 |
| Ansem pump-wallet selloff coins | $270,341 ($880,873), −69.3% | $43,703,783 | 1 |
| Post-quantum coins | $204,536 ($110,564), +85.0% | $38,667,266 | 10 |

- 30-day totals apply today's membership to past days.
- Concentration:
  - STONK carries 87.2% of the stock-paired total.
  - Super Inu (SI) carries 87.4% of Super Intelligence.
  - ALM (0x6740…) carries 91.7% of Asian Lives Matter, at 3.4x its $143,167 market cap.
- **Pause watch:** none under the $100,000 line. Post-quantum recovered from $110,564 to $204,536.
- **Volume caveat shown:** none.

## Story changes

No post or page could be read, so signals and summaries are unchanged.
- The storyStatus notices for all six narratives record today's failed searches (e1 refs) and the newest source read.
- The Super Intelligence notice also records the OWL archive.
- Interpretations are updated with today's volumes.

## Failures and refunds

- **X search:** 16 of 16 failed (9 refunded for seller_error 502, 7 not run); 0 credits.
- **Page scraper:** not live.
- **StonkFun 2026-12-19:** not published.
- **Re-sends:** none. Every batch was called once with its planned key.

## Pump and FOMO panels

- **Planned:** 62 batches and 615 calls, covering 27 collected coins plus 115 other tracked coins. 210 coins were skipped for the ceiling. plannedCredits 3,782 of a 3,800 ceiling; reservedByOtherBatchesCredits 1,130.
- **Called:** all 62, each once with its planned key. Four agents ran them in parallel blocks (p1–16, p17–32, p33–47, p48–62), so strict global order was not kept. No batch was skipped for the budget.
- **Billed:** 3,194 credits (from the saved runs' billing blocks).
- **Outcomes, 615 calls:**
  - 512 delivered: 290 delivered_with_caveats, 114 delivered and 108 delivered_empty.
  - 52 refunded for seller_error, mostly FOMO TOKEN_UNSUPPORTED market panels and "busy" candles.
  - 51 not run by Frames and not charged:
    - 47 `cross_run_undelivered` (`pump.coin`; Frames has benched this tool for three days).
    - 4 `tool_charged_no_delivery_this_run` (FOMO token).

## Billed credits

**3,898 credits** over 75 unique run ids (the sum of billing.charged_credits), against the 10,000 budget and within the 5,000 dailyCreditCeiling.
- **704 outside the panels** (job limit 1,200): f1–f6 616, c1 37, c2 19, d1 25, d2 7, e1–e3 0.
- **3,194 for the panels.**

frames_get_usage reported 913,584 credits available at the start and 909,737 after the run (0 monthly allowance, all purchased). The balance fell by 3,847, which is 51 less than the ledger sum; the difference was not traced. Yesterday's difference was 7.

## Release

- `npm run lamble -- refresh` ingested the run (702 calls, +4,214 observations, 0 revisions) and published **rel-20261220T065805Z-d9a152d4**.
- **Weekly editions:** none new (Sunday). 2026-W49 and 2026-W50 stay frozen.
- **Articles:** wrote daily-2026-12-20. state-of-the-trenches-2026-w50 is unchanged; the two w51 articles are pinned.

## Checks

All passed on this commit:
- `npx tsc --noEmit`
- `npm run lint`
- `node --experimental-strip-types --test tests/frames-data.test.mjs` (12 of 12)
- `npm run build`
- `git diff --cached --check`
- No credential-like text in the raw files. The normalizer also checks for this.
- `normalize.py` validation passed, and the importer asserted it.
