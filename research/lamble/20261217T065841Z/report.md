# LAMBLE daily refresh 2026-12-17 (run 20261217T065841Z)

Normalized with `--prior research/lamble/20261216T065832Z`. Its financial anchor, 2026-12-16, is earlier than today's, so `--prior-narrative` was not needed.

## New narratives: none

No lead had three qualifying coins, $500,000 of combined volume and an independent source at the same time. X searches used: 18 of 24 (`storyChecks.maxXSearchesPerRun`): 10 in e1, 3 in e2 and 5 in e3. Page scrapes used: 0. A free probe of the scraper at about 07:03 UTC returned 404 (not live), as it did on 2026-12-15 and 2026-12-16. Only one of the 18 searches returned a post: CZ's "💯" reply of 2026-12-10 (e1:6).

- **Avengers: Doomsday film coins (k-avengers), deferred. This is the strongest lead.** For the first time, unflagged coins that name the film meet both the coin bar and the volume bar. Together they had $1,338,362 of volume (d1):
  - Avengers Doomsday (DOOMSDAY, Pump.fun, A5uMwz…): $1,023,177 at a $115,162 market cap, 12 hours old. The coin's name is the film's title.
  - Avengers Doomsday (DOOMSDAY, Pump.fun, zK42Zt…): $190,321 at a $238,713 market cap. It was created about 35 days before the release date.
  - MARVEL ENTERTAINMENT (MCU, Pump.fun, DuQSvq…): $124,864 at a $1,550,696 market cap. Its description reads "Avengers assemble I| December 18th".

  Coins held out of the count:
  - A fifth MCU (9bM2fz…) had an $80.6 million market cap five hours after launch, the same pattern as the quarantined copies.
  - Three older MCU copies are quarantined.

  No independent source could be read. These searches all returned no posts: "avengers $DOOMSDAY" (e2:1), from:MarvelStudios (e3:0), from:Avengers (e3:1) and "Avengers Doomsday December 18" (e3:2). The scraper is not live. Re-evaluate on 2026-12-18, the release date the coins name.
- **Brok / open model weights on Bitcoin (k-brok, k-model), deferred.** Only one unflagged coin names the story: Brok (BROK, Pump.fun, 2eqFvL…), with $5,471,981 at a $123,482 market cap and the description "First LLM inscribed on Bitcoin".
  - The larger Brok (AhEQuw…, $8,284,894 at a $974,817 market cap) describes itself as an open-source model inscribed on Bitcoin, but it is quarantined for an extreme 24-hour move.
  - weights.sol ($552,315 at $186,269) names open-weight models but does not mention keeping them on Bitcoin.
  - Brok on Bitcoin (BROKBTC) is not in today's sweep.
  - "bitcoin $BROK" (e2:0) and "Brok inscribed on Bitcoin" (e3:4) returned no posts.
- **Etchy (k-etchy), deferred for a fourth day.** Two coins qualify, with $2,435,493 combined: Etchy ($1,902,111 at $3,872,939) and OP_CAT ($533,382 at $550,151). There is no third coin and no source. Close the lead on 2026-12-18 if it still has only two coins.
- **United States Quantum Reserve (USQR, Pump.fun, 4DTazm…), held back from Post-quantum coins.** Its description names protecting America's Strategic Bitcoin Reserve from quantum attacks. It meets the member bars ($472,021 of volume) and has no quarantine flag. It was held back because:
  - Its market cap was $82.9 million 18 hours after launch.
  - Two same-name copies were flagged today: GFsVmF… for an implausible cap ($166.9 million) and gBivDA… for an extreme 24-hour move.
  - It belongs to the "United States / National … Reserve/Fund" series, which has been quarantined for implausible caps since 2026-12-15.
  - The search "United States Quantum Reserve" returned no posts (e3:3).

  It is a deferred candidate. Re-evaluate on 2026-12-18.
- **Papertrade on Robinhood Chain (Clanker), rejected again.** It had $12,735,775 of volume at a $10.1 million market cap and was under two hours old. This matches the launch-curve artefact seen on 2026-12-15 and 2026-12-16.
- **Quarantined:** 25 candidates, including all reserve- and fund-style coins with implausible caps (USOV, UGR, GTFS, DOF, NOAF, NOF copies) and three MCU copies.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-bitcoin (cluster, scout) | rejected | Theme word shared by Brok, Etchy, OP_CAT and USQR, $8,379,495. These are different stories, and "bitcoin $BROK" returned nothing (e2:0). |
| k-avengers (cluster, scout) | deferred | Three unflagged film coins with $1,338,362. No source: e2:1 and e3:0–2 were empty and the scraper is down. Re-evaluate 2026-12-18. |
| k-fund (cluster, scout) | rejected | "fund" appears in Tetsuo, Digital Oil Fund, USFF and NOTF, $697,413. These are the reserve/fund series plus a verb. "fund $TETSUO" returned nothing (e2:2). |
| k-brok (scout) | deferred | One qualifying coin; the larger Brok is quarantined. |
| k-model (prior report) | deferred | Brok qualifies; weights.sol does not name on-chain weights. |
| k-etchy (prior report) | deferred | Two qualifying coins and no source. |
| k-quantum (scout, tracked) | assigned to n-post-quantum | No coin joins; USQR is deferred. |
| k-sym-GENOME (scout) | rejected | Same-name copies under an hour old; not in the sweep. |
| k-sym-POICHONK (scout) | rejected | Same-name copies with no story. |
| k-sym-GALAXYCOIN (scout, deferred 2026-12-16) | rejected | The one coin left has a $43,077 market cap. Closed. |
| k-sym-TETSUO (scout) | rejected | Ticker copies are not separate story coins. |
| k-runs, k-paid, k-next (scout) | rejected | Common words across unrelated coins. |
| k-digital, k-reserve, k-states (scout) | rejected | The reserve/fund-style series with implausible caps. |

The scout had no `confirmed` lead.

## Member changes

- **Added, removed, archived, retired, paused:** none. There are 6 active narratives and 29 collected pools, unchanged from 2026-12-16.
- **Removal watch:**
  - Apple Super Intelligence (AppleSI) recovered to $1,374 (it was $441 on 2026-12-16), so it is not archived.
  - The Pump.fun OWL ($554) and the BSC SI (0xd1ca…, $861) are under $1,000 for the first time. A second observation on 2026-12-18 would archive them.
- **Candidates:** 195 recorded: 161 rejected, 25 quarantined, 9 deferred.
- **dailyEvidence:** unchanged (10 calls).

## Data vs 2026-12-16

**Anchors**
- **Financial:** 2026-12-17; the last complete UTC day is 2026-12-16. It was 2026-12-16.
- **Chart:** 2026-12-17 05:00 UTC.
- **Daily bars:** end 2026-12-17 00:00 UTC. 174 token-days reconciled, largest relative gap 1.9e-10. 5,346 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours per narrative, with 0 differing hours in all six.

**Headline numbers**

| Metric | 2026-12-17 run | 2026-12-16 run |
|---|---|---|
| Covered fee subtotal | $1,753,717 (for 2026-12-16) | $1,861,460 (for 2026-12-15) |
| Pump.fun fees, 24h | $988,457 | $1,027,123 |
| Indexed launches, 24h | 61,107 | 68,252 |
| Indexed completions, 24h | 2,567 | 2,735 |
| Creator earnings, 24h (DefiLlama supply-side revenue, 16 venues) | $830,234 | $880,958 |
| Creator earnings, 30 days (16 venues) | $25,157,961 | $25,186,144 |

- Indexed counts cover 14 creation venues and 11 completion venues.
- **StonkFun** had still not published 2026-12-16 on DefiLlama at 07:06 UTC (f1) or at 07:21 UTC (f7, one re-request of its three series, 33 credits). Its latest day is 2026-12-15 in both. Its windows are null (unknown, not zero) for the seventh day. StonkFun is outside the fee subtotal, so the subtotal is complete.
- **Financial revisions:** three providers, eight series (`financial-revisions.json`):
  - LaunchLab: small revisions to fees and supply-side revenue from April to August 2026 (about +$150,000 over roughly 375 days each), and a $453 net revision to revenue.
  - Binance Alpha: fees and revenue for 2026-07-11 to 2026-11-06 revised upward, from $5,372,698 to $7,473,351 (119 days).
  - Four.meme: 2026-12-06 to 2026-12-12 revised. The largest change is supply-side revenue, $11,694 to $7,343.
- **DefiLlama:** 60 calls, 59 delivered. Binance Alpha's supply-side call returned all zeros, failed the cross-check and was refunded. This is recorded as a delivery dispute, as on earlier days.

**Narratives** (chart window to 05:00 UTC; the 2026-12-16 figure is in brackets)

| Narrative | 24h volume | 30-day volume | Coins |
|---|---|---|---|
| Coins paired with tokenized stocks | $3,491,532 ($2,220,405), +57.2% | $184,140,032 | 6 |
| Super Intelligence coins | $1,267,166 ($501,212), +152.8% | $34,004,885 | 7 |
| Ansem pump-wallet selloff coins | $510,164 ($318,618), +60.1% | $45,096,110 | 1 |
| Ni hao cat coins | $281,650 ($391,029), −28.0% | $78,728,358 | 1 |
| Asian Lives Matter coins | $160,722 ($185,288), −13.3% | $40,273,923 | 3 |
| Post-quantum coins | $138,686 ($291,522), −52.4% | $39,175,296 | 11 |

- 30-day totals apply today's membership to past days.
- STONK carries 92.9% of the stock-paired total; Super Inu (SI) carries 95.4% of Super Intelligence.
- None is under the $100,000 pause line. Post-quantum coins ($138,686) is now the closest.
- **Volume caveat shown:** none.

## Story changes

Every author search returned no posts except CZ's, so no story was re-read today. Signals and summaries are unchanged. The storyStatus notices record each search and the date of the newest source read:
- Basket: 2026-12-06.
- Ansem: 2026-11-24 for the selloff story; 2026-12-02 for the cat meme.
- @NSACyber: 2026-12-02. Adam Back: 2026-12-13 and 2026-12-14.
- CZ: 2026-12-09.
- Elon Musk: 2026-12-14 and 2026-12-15.

## Failures and refunds

- **X searches:** 18 calls, all delivered and billed. 17 returned no posts.
- **Page scraper:** not live (free probe returned 404).
- **StonkFun 2026-12-16:** not published (see above).
- **Binance Alpha supply-side:** refunded (negative_result).
- **No re-sends:** no batch was re-sent and no idempotency key was reused.

## Pump and FOMO panels

- **Planned:** 62 batches and 616 calls, covering 29 collected coins plus 113 other tracked coins. 210 coins were skipped for the ceiling. plannedCredits 3,788 of a 3,800 ceiling; reservedByOtherBatchesCredits 1,190.
- **Called:** all 62, each once with its planned key. Four agents ran them in parallel blocks (p1–16, p17–32, p33–47, p48–62), so strict global order was not kept. No batch was skipped for the budget.
- **Billed:** 3,175 credits (from the saved runs' billing blocks).
- **Outcomes, 616 calls:**
  - 509 delivered: 265 delivered_with_caveats, 136 delivered and 108 delivered_empty.
  - 58 refunded: 57 seller_error (mostly FOMO TOKEN_UNSUPPORTED and "busy" candles) and 1 negative_result.
  - 49 not run by Frames and not charged:
    - 45 `pump.coin` calls, which Frames has benched as cross_run_undelivered.
    - 4 FOMO token calls, blocked as tool_charged_no_delivery_this_run.
- Several FOMO bodies carried `source: "stale"` data, about 24 hours old.

## Billed credits

**4,096 credits** over 76 unique run ids (the sum of billing.charged_credits), against the 10,000 budget and within the 5,000 dailyCreditCeiling.
- **921 outside the panels** (job limit 1,200): f1–f6 605, f7 33, c1 37, c2 19, d1 25, d2 7, e1 108, e2 33, e3 54.
- **3,175 for the panels** (job limit 3,800).

frames_get_usage reported 932,617 credits available at the start and 928,542 after the run (0 monthly allowance, all purchased). The balance fell by 4,075, which is 21 less than the ledger sum; the difference was not traced.

## Release

- `npm run lamble -- refresh` ingested the run (708 calls, +5,560 observations, 1,090 revisions) and published **rel-20261217T065841Z-3bc61cda**.
- **Weekly editions:** none new (Thursday). 2026-W49 and 2026-W50 stay frozen.
- **Articles:** wrote daily-2026-12-17. state-of-the-trenches-2026-w50 is unchanged; coin-stonk-solana-6gmafs-2026-w51 and narrative-stock-paired-coins-2026-w51 are pinned.

## Checks

These all passed:
- `npx tsc --noEmit`
- `npm run lint`
- `node --experimental-strip-types --test tests/frames-data.test.mjs` (12 pass)
- `npm test` (146 pass)
- `npm run build`
- The smoke test against the built app (`scripts/deploy/smoke.mjs`, 6 pages)
- `git diff --check`

No credentials were found in raw files. The checks ran on Node 22: AGENTS.md asks for Node 24, but only Node 22 is installed here.

## Needs the owner

- **Avengers: Doomsday is a real candidate that the source routes cannot confirm.** Three coins and $1.3 million qualify, and the film's release date is tomorrow. X search has returned only one post across 18 searches, and the scraper has returned 404 for at least three days. Without a working second route (your approval needed), no new story can get its independent source.
- **United States Quantum Reserve (USQR, 4DTazm…)** passes every mechanical rule for Post-quantum coins but sits in a series of coins with implausible market caps. Should "same-name copies quarantined" or "reserve-series" count as a quarantine signal?
- **The `pump.coin` route** is benched by Frames (45 of 48 calls were not run). It costs nothing, but the coin panel stays empty.
- **Post-quantum coins** fell 52.4% to $138,686 and is the narrative closest to the $100,000 pause line.
- **StonkFun publishes late** for the seventh day running. A re-request 15 minutes later did not help.
