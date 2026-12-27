# LAMBLE daily refresh 2026-12-27 (run 20261227T065817Z)

Normalized with `--prior research/lamble/20261226T065813Z` (financial anchor 2026-12-26, earlier than today's).

## New narratives: none

One lead now clears the size bar and has press reports, but could not be created: **the 2027 CCTV gala mascots**. `normalize.py` requires a saved X post as a new narrative's signal, and neither source tool works:
- **X search** (`bazaar.twitter-use-x402atlas-com-search`): ninth day running. All 11 requests (e1 10, e2 1) returned HTTP 502 or were blocked by Frames as `tool_unreliable_this_run`. 0 credits.
- **Page scraper** (`mpp.firecrawl.post.v1-scrape`): a free probe still returns HTTP 404. Not called.

## Cluster and lead decisions (curation.json `clusterDecisions`)

`discover.py` found one theme cluster, `k-quantum`. The other leads come from earlier deferrals and a manual read of the sweep. Press links came from web searches outside Frames.

| Lead | Decision | Reason |
|---|---|---|
| k-quantum (cluster and scout lead) | assigned to Post-quantum coins | Four coins, $944,345. BUNKER ($389,734), BBLX ($189,489) and PQA ($166,749) name post-quantum security in their descriptions and joined. Quantum Inu (量子狗, $198,373) was minutes old and its description is only a "PQ verify" link: deferred. |
| k-春晚吉祥物 (2027 CCTV gala mascots) | deferred | Three Flap coins trade $546,487 together, up from $425,035 and over the $500,000 bar: 善绵绵 $485,245, 美祥善 $53,359, 三“羊”开泰 $7,883. Press reports of 2026-12-17 name the mascots ([gmw.cn](https://m.gmw.cn/2026-12/17/content_1304596125.htm), [ifeng.com](https://tech.ifeng.com/c/8yw1wKwfT9Z), [stdaily.com](https://www.stdaily.com/web/gdxw/2026-12/17/content_631858.html)). Only the saved X post is missing. No coin is shown to be linked to CCTV. |
| k-gelephu-gmc (found outside the clusters) | deferred | Bhutan's Gelephu Mindfulness City. Reports say Binance told some users on 2026-12-26 that an entity registered there will serve them from 2027-01-01 ([odaily.news](https://www.odaily.news/zh-CN/newsflash/551263), [bihainews.com](https://www.bihainews.com/bhn-info/Crypto/20261215914.html)). GMC on Flap ($2,764,917) is quarantined for an extreme 24h move. GMC on Four.meme ($249,155, about six months old) and Bhutanese on Flap ($458,524, 3 hours old) qualify: two coins, three needed. No link to Binance or Bhutan is shown. |
| k-ai-inference (found outside the clusters) | deferred | Inferon AI (INFR, $1,016,525) shares the theme of the paused AI inference market coins (ORBIO $297,087, RAETO $33,726): $1,347,338 together. Replacing an active narrative needs a current source, and the last ones read are from October. |
| k-fly-market-making | deferred | FMM trades $3,620,679 on Meteora DBC and $266,131 on Pump.fun: still two coins naming the story. FlyTrader on Pump.fun ($1,431,829) does not state it; FlyTrader on Meteora DBC is quarantined for turnover. |
| k-help-somebody | rejected | HELP ($528,389) and JELLYT ($592,088) fell from $8,577,673 and $5,838,351, stay quarantined, and have no source. |
| k-official-reserve (includes k-sym-UGR) | rejected | Pump.fun coins with official-sounding US reserve names. Most carry a quarantine flag; the unflagged ones (two FCR, ABR) trade $460,036. Bitrue says FCR is not an official US government coin ([bitrue.com](https://www.bitrue.com/blog/is-federal-crypto-reserve-fcr-coin-legit-and-safe)). |
| k-羊年 (2027 Goat year) | rejected | Three coins naming the year trade $176,292 together, under the bar. |

No scout lead had status `confirmed`.

## Member changes

- **Added to Post-quantum coins:** Bunker PQC (BUNKER, Pump.fun), Brain Blox (BBLX, Pump.fun) and PQAGENTS (PQA, Flap). Their security claims are their own and are not verified.
- **Added to Super Intelligence coins:** SpaceXSI (Flap, 0x6c87...), for its name. The 2026-12-05 run left it to be added the next day, and that was missed until today. Its description promises WBTC dividends, which are not verified.
- **Archived** (under $1,000 of 24h volume on two consecutive observations; memberships stay open): Quantum Proof Bitcoin (QBTC): $30, then $8. SI (9aqmJj...): $732, then $766.
- **Removed, paused, resumed, retired:** none. 6 active narratives, 29 collected coins (27 yesterday).
- **Not added:** GPRO (CUHZfD...) is rejected; it now fails both member bars. Qavvi and ZecTerminal stay quarantined.
- **Removal watch** (first window under $1,000): SPACEMOON $427, Stamp $297. QSOLC and SpaceXSI (0x0f2e...) recovered to $1,239 and $1,440.
- **Candidates:** 197 recorded: 149 rejected, 38 quarantined, 10 deferred.
- **dailyEvidence:** searches unchanged; 10 calls.

## Data vs 2026-12-26

**Anchors**
- **Financial:** 2026-12-27; the last complete UTC day is 2026-12-26.
- **Chart:** 2026-12-27 05:00 UTC. **Daily bars** end 2026-12-27 00:00 UTC.
- 174 token-days reconciled, largest relative gap 9.5e-10. 4,984 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours, 0 differing in four narratives. Post-quantum (61) and Super Intelligence (136) differ; both changed members today.

| Metric | 2026-12-27 run | 2026-12-26 run |
|---|---|---|
| Covered fee subtotal, 24h | $1,690,325 | $1,466,692 |
| Pump.fun fees, 24h | $1,007,271 | $908,715 |
| Flap fees, 24h | $537,000 | $412,229 |
| Indexed launches, 24h (14 venues) | 69,530 | 66,563 |
| Indexed completions, 24h (11 venues) | 2,690 | 2,925 |
| Creator earnings, 24h (16 venues) | $747,235 | $639,096 |
| Creator earnings, 30 days (16 venues) | $24,152,396 | $24,323,085 |

| Narrative | 24h volume (2026-12-26 run) | 30-day volume | Coins | Largest coin |
|---|---|---|---|---|
| Coins paired with tokenized stocks | $1,396,871 ($2,021,561) | $152,103,392 | 7 | STONK 89.1% |
| Post-quantum coins | $533,409 ($157,648) | $36,984,705 | 10 | BBLX 32.4% |
| Zcash launchpad coins | $418,469 ($293,666) | $16,268,810 | 4 | ZCAT 85.5% |
| Super Intelligence coins | $284,094 ($499,601) | $33,825,197 | 5 | SI (Super Inu) 56.5% |
| Ni hao cat coins | $279,010 ($351,603) | $26,560,764 | 2 | mihao (Solana) 91.1% |
| Ansem pump-wallet selloff coins | $227,416 ($165,944) | $17,192,818 | 1 | ANSEM 100% |

- Post-quantum rose because of today's three new members, which carry $354,769 of its volume.
- 30-day totals apply today's membership to past days.
- **Volume caveat shown:** none.
- **StonkFun** has published 2026-12-25 on DefiLlama but not 2026-12-26, so its windows are null (unknown, not zero) for the seventeenth day. It is outside the subtotal, which is complete.
- **Financial revisions:** none.

## Story changes

No post or page was saved, so signals are unchanged. Notices and interpretations of all six narratives record today's failed checks and volumes. The Post-quantum and Super Intelligence summaries record today's member changes.

## Failures and refunds

- X search: 11 of 11 failed.
- DefiLlama: 57 calls, 56 delivered. The binance-alpha supply-side call was refunded as `negative_result` (all-zero series); the venue is outside the subtotal.
- Every request was compared with the call actually sent (75 sends, 75 batches); none differed.
- d3 is an extra Codex lookup for the leads (7 credits).

## Pump and FOMO panels

- **Planned and called:** 62 batches, 615 calls, for 29 collected and 113 other coins; 219 coins skipped for the job's 3,800-credit ceiling. plannedCredits 3,782; reservedByOtherBatchesCredits 1,090. Six agents ran them in parallel blocks, so strict global order was not kept. No batch was skipped for the budget.
- **Outcomes:** 506 delivered (113 of them empty) and 109 not delivered: 57 `seller_error`, 45 `cross_run_undelivered`, 4 `negative_result` and 3 `tool_charged_no_delivery_this_run`.
- `pump.coin` delivered 0 of 47 calls (tenth day). `fomo.token` delivered 33 of 95: 32 of 32 on Solana, 1 of 63 on BNB Chain, Base and Robinhood Chain.
- **Billed:** 3,159 credits.

## Billed credits

**3,847 credits** over 75 unique run ids: 688 outside the panels (limit 1,200) and 3,159 for the panels. Budget 10,000; dailyCreditCeiling 5,000.

frames_get_usage showed 870,193 available at the start and 866,400 at the end (monthly allowance 0, all purchased). The balance fell by 3,793, 54 less than the ledger sum; not traced (similar gaps were reported on earlier days).

## Release

- Published **rel-20261227T065817Z-facc5d00** (696 calls ingested, +5,738 observations, 0 revisions, 0 warnings).
- **Changes feed:** 29 entries, 4 of them price changes.
- No new weekly edition; 2026-W51 is unchanged. New article: daily-2026-12-27.

## For the owner

- **Approve another X search route.** Nine days without one now blocks a narrative that otherwise meets the bar (the gala mascots). Alternatively, decide whether a press article may serve as a new narrative's signal; `normalize.py` accepts only saved X posts.
- **Page scraping needs a new route too.**
- **`pump.coin` has delivered nothing for ten days,** and `fomo.token` almost always fails off Solana. The failed calls cost nothing, but their planned cost takes room from other coins under the 3,800-credit ceiling.
- **`discover.py` reads only Latin letters,** so it cannot cluster the gala or Gelephu coins.
- **Rule questions, still open:** does a quarantine for an extreme 24h move ever expire (Qavvi, HELP, JELLYT)? May a pool pairing alone make a coin a member (GPRO)?

## Checks

Passed on this tree with Node 24: `npx tsc --noEmit`, `npm run lint`, `tests/frames-data.test.mjs` (12 of 12), `npm test` (148 of 148), `npm run build`, `git diff --cached --check`, the smoke test, and no credential-like text in raw files.
