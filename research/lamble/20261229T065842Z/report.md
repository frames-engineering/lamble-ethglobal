# LAMBLE daily refresh 2026-12-29 (run 20261229T065842Z)

Normalized with `--prior research/lamble/20261228T065804Z` (financial anchor 2026-12-28, earlier than today's).

## New narratives: none

The strongest lead is still **the 2027 CCTV gala mascots**, now together with the wider **Year of the Goat** coins: five coins at $1,234,113, with press reports. Two things block it:
- `normalize.py` requires a saved X post as a new narrative's signal, and **X search** (`bazaar.twitter-use-x402atlas-com-search`) is down for the eleventh day. All 12 requests (e1 10, e2 2) returned HTTP 502 or were blocked by Frames as `tool_unreliable_this_run`. 0 credits.
- The mascot coins are fading ($816,884 from $1,439,962). Only two of the five coins, 善绵绵 and 羊了个羊, are above the $50,000 member bar.

The **page scraper** (`mpp.firecrawl.post.v1-scrape`) still returns HTTP 404 on a free probe. Not called.

## Cluster and lead decisions (curation.json `clusterDecisions`)

`discover.py` found no theme cluster, so it planned no story searches. The leads below come from earlier deferrals, the hourly scout and a manual read of the sweep. Press was read outside Frames. No scout lead had status `confirmed`.

| Lead | Decision | Reason |
|---|---|---|
| k-through | rejected | Scout lead of 2026-12-29 (status spotted), not a cluster today. Mollop, Wojak 2027 and Official Cuba Coin only share the word "through" in their descriptions; they tell no common story. Wojak 2027 trades $879,000 and Official Cuba Coin $243,503; Mollop is not in today's sweep. |
| k-春晚吉祥物 | deferred | Deferred since 2026-12-24, re-checked (d1, d2, d3, e2). Four coins trade $816,884 together, down from $1,439,962: 善绵绵 $762,112, 善美祥 $40,552 (from $690,238), 美祥善 $10,319 and 三“羊”开泰 $3,901. Only 善绵绵 is still above the $50,000 member bar. Chinese Auspicious Sheep (CAS20, $3,877,243) is quarantined for an extreme 24h move. The press reports of 2026-12-17 and 2026-12-18 that name the mascots 美绵绵, 祥绵绵 and 善绵绵 still stand (gmw.cn, stdaily.com, bjd.com.cn, ifeng.com; web search outside Frames). normalize.py needs a saved X post as a new narrative's signal, and the search for one failed again (e2:0, HTTP 502). No coin is shown to be linked to CCTV. |
| k-羊年 | deferred | Coins naming the 2027 Goat year, re-checked (d1). 羊了个羊 ($417,229, 18 hours old) says it is a "2027 Year of the Goat" meme and 善美祥 names the year too; 领头羊 stays quarantined, and the other sheep-named coins do not name the year. Together with the gala mascot coins the theme trades $1,234,113 across five coins, but only 羊了个羊 and 善绵绵 are above the member bar. Judge it together with k-春晚吉祥物 once an X post can be saved. |
| k-gelephu-gmc | deferred | Re-checked (d1, d3). GMC on Four.meme trades $35,787 and Bhutanese on Flap $25,493: two coins and $61,280, far under both bars and down from $363,275. GMC on Flap ($2,314,435) stays quarantined. Kept open for one reason: the change the reports describe, Binance serving some users from an entity registered in Gelephu Mindfulness City, takes effect on 2027-01-01. No link to Binance or Bhutan is shown. |
| k-black-snape | deferred | Re-checked (d1). Black Snape (Snape, Pump.fun) trades $1,526,930. Press covers the memes, and the HBO series was reported to premiere on 2026-12-25 (cosmicbook.news, knowyourmeme.com; web search outside Frames). Still one qualifying coin and three needed; Baby Hedwig stays quarantined and does not name the memes. |
| k-perpetual-futures | deferred | Found outside the clusters; the narrative is paused. A new Papertrade contract (Paper, Clanker, Robinhood Chain, 0x7824...) trades $2,789,688 five hours after its pool opened, with the tagline of the earlier Paper contracts. Of the two QUANTPERP coins, both an hour old, one is quarantined for an extreme 24h move and the other ($231,613) has no description. Press on Papertrade is from October 2026, describes an exchange on HyperEVM whose PAPER token is minted from trader losses, and does not mention this contract (crypto.news, bankless.com; web search outside Frames). The X search for it failed (e2:1). No current source, and all six slots are taken. |
| k-ai-inference | rejected | Re-checked (d1, d3). Inferon AI (INFR) fell to $133,159 from $197,912; with the paused AI inference market coins Orbio.so ($184,168) and Raeto ($29,917) the theme trades $347,244, under the $500,000 bar for a second day and falling. No current source. |
| k-looksmaxing | rejected | Re-checked (d1, d3). looksmax.org (LOOKSMAX) fell to $202,841 from $3,141,397, and Looksmaxing King (CLAVICULAR) collapsed to a $1,758 market cap from $1,364,675 ($857,454 of volume). Two coins, three needed, and no source. |
| k-2027 | rejected | Re-checked (d1). Wojak 2027 (WOJAK27, $879,000) is the only unquarantined coin on the New Year theme. Live Until 2027 ($10,204,877) stays quarantined and Last Coin To 100M In 2026 is flagged for an extreme 24h move. No source for a story. |
| k-official-reserve | rejected | Re-checked (d1). The Pump.fun wave of official-sounding US reserve, trust, bank and oil funds goes on (24 coins in the sweep: UGR, FCR, USFF, GTFS, DOF, NBC, UCR, USOV, GOF, NOAF, ABR). 20 carry a quarantine flag or record. The other 4 (GOF, ABR, NOAF, USOV) trade $705,193 together. They carry fund-style names, and no independent source describes a real event behind them. |
| k-sym-SI | rejected | Found outside the clusters. Synthetic Intelligence (SI, Pump.fun, $685,808, 3 hours old) says "congress said call it synthetic intelligence". That is a different term from Super Intelligence, and a web search found no report of Congress using it. A shared ticker does not make a coin a member. |

## Member changes

- **Archived** (under $1,000 of 24h volume on two consecutive observations; membership stays open): Quantum Solana Classic (QSOLC, Post-quantum coins): $44, then $219.
- **Added, removed, paused, resumed, retired:** none. 6 active narratives, 27 collected coins (28 yesterday).
- **Watch** (first window under $1,000): Bunker PQC (BUNKER) $1, SpaceXSI (0x0f2e...) $450. AppleSI, on yesterday's watch, is back above the threshold.
- **Candidates:** 197 recorded: 145 rejected, 42 quarantined, 10 deferred.
- **dailyEvidence:** searches unchanged; 10 calls.

## Data vs 2026-12-28

**Anchors**
- **Financial:** 2026-12-29; the last complete UTC day is 2026-12-28.
- **Chart:** 2026-12-29 05:00 UTC. **Daily bars** end 2026-12-29 00:00 UTC.
- 162 token-days reconciled, largest relative gap 9.5e-10. 4,792 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours, 0 differing in five narratives. Post-quantum differs in 69; it lost an archived member today.

| Metric | 2026-12-29 run | 2026-12-28 run |
|---|---|---|
| Covered fee subtotal, 24h | $1,796,872 | $1,826,201 |
| Pump.fun fees, 24h | $968,459 | $903,572 |
| Flap fees, 24h | $635,646 | $701,078 |
| Indexed launches, 24h (14 venues) | 72,475 | 70,114 |
| Indexed completions, 24h (11 venues) | 3,021 | 2,950 |
| Creator earnings, 24h (16 venues) | $828,076 | $926,995 |
| Creator earnings, 30 days (16 venues) | $24,160,389 | $24,141,008 |

| Narrative | 24h volume (2026-12-28 run) | 30-day volume | Coins | Largest coin |
|---|---|---|---|---|
| Coins paired with tokenized stocks | $1,990,668 ($1,220,182) | $151,586,119 | 6 | STONK 93.3% |
| Post-quantum coins | $860,373 ($4,010,566) | $37,957,794 | 10 | 量子狗 56.0% |
| Super Intelligence coins | $352,723 ($302,904) | $32,799,631 | 5 | SI (Super Inu) 77.5% |
| Ansem pump-wallet selloff coins | $237,421 ($241,163) | $16,363,919 | 1 | ANSEM 100% |
| Zcash launchpad coins | $235,188 ($282,595) | $16,284,822 | 3 | ZCAT 82.7% |
| Ni hao cat coins | $226,780 ($262,850) | $21,552,015 | 2 | mihao (Solana) 93.7% |

- **Post-quantum** fell 78.5% as Quantum Inu (量子狗) dropped to $481,520 from $2,958,002.
- 30-day totals apply today's membership to past days.
- **Volume caveats shown:** none. Yesterday's Post-quantum caveat cleared: Quantum Inu now trades 6.0x its market cap, under the 10x flag.
- **StonkFun** has published 2026-12-27 on DefiLlama but not 2026-12-28, so its windows are null (unknown, not zero) for the nineteenth day. It is outside the subtotal, which is complete.
- **Financial revisions by the source:** Pump.fun fees and revenue for 309 days between 2024-05-16 and 2025-03-20 (+$30,173,655 net; no day in today's windows), and BONK.fun fees, revenue and supply side for 89 to 95 days between 2026-09-15 and 2026-12-18 (fees -$2,701 net; about $45,575 moved to creators). BONK.fun is outside the fee subtotal but counts in creator earnings.

## Story changes

No post or page was saved, so signals are unchanged. Notices and interpretations of all six narratives record today's failed checks and volumes. The Post-quantum summary records the archived coin.

## Failures and refunds

- X search: 12 of 12 failed.
- DefiLlama: 55 of 57 delivered. Graphite (f3:0) and Binance Alpha (f4:2) supply side were refunded as `negative_result` (all-zero series); neither venue defines creator earnings.
- Every request was compared with the call actually sent (75 batches); none differed.
- d3 is an extra Codex lookup for the leads (2 credits).

## Pump and FOMO panels

- **Planned and called:** 62 batches, 617 calls, for 27 collected and 116 other coins; 219 coins skipped for the job's 3,800-credit ceiling. plannedCredits 3,795; reservedByOtherBatchesCredits 1,020. Six agents ran them in parallel blocks, so strict global order was not kept. No batch was skipped for the budget.
- **Outcomes:** 509 delivered (117 of them empty) and 108 not delivered: 61 `seller_error`, 41 `cross_run_undelivered`, 4 `tool_charged_no_delivery_this_run` and 2 `negative_result`.
- `pump.coin` delivered 0 of 45 calls (twelfth day). `fomo.token` delivered 36 of 98: 32 of 32 on Solana, 4 of 66 on BNB Chain, Base and Robinhood Chain.
- **Billed:** 632 credits.

## Billed credits

**969 credits** over 75 unique run ids: 337 outside the panels (limit 1,200) and 632 for the panels. Budget 10,000; dailyCreditCeiling 5,000. Yesterday's bill was 3,864 for about the same calls: Frames no longer charges the $0.005 minimum fee per call (`fee_floor_usd_per_call` is 0).

frames_get_usage showed 853,573 available at the start and 852,657 after the last call, a fall of 916, 53 less than the ledger sum; not traced (the same gap as yesterday). The monthly allowance is 0; all credits used are purchased.

## Release

- Published **rel-20261229T065842Z-7502ef9c** (699 calls ingested, +5,377 observations, 897 revisions, 0 warnings).
- **Weekly editions:** 2026-W52 unchanged.
- **Changes feed:** 24 entries, 5 of them price changes (量子狗 -57%, QTAI +46%, BBLX -33%, GPRO -30%, QRL +20%). Two trends moved from steady to fading: Super Intelligence and Ansem pump-wallet selloff coins. The 897 restated values (Pump.fun 618, BONK.fun 279) are recorded as corrections; originals are kept.
- **New article:** daily-2026-12-29. The deep dives coin-otc-solana-mukldt-2026-w53 and narrative-zcash-launchpads-2026-w53 are unchanged.

## For the owner

- **Approve another X search route.** Eleven days without one blocks every new narrative. `native.crawl4ai.tools-x-search`, found on 2026-12-28, is still not in `docs/data/providers.json`, so it was not called.
- **The panel budget now covers far more coins.** `docs/data/jobs.json` `framesPricing` still assumes the $0.005 minimum fee, so the planner reserved 3,795 credits for calls that cost 632 and skipped 219 coins. Updating `feeFloorUsdPerCall` to 0 would cover them inside the same ceiling. Not changed here: it alters how much the job buys.
- **`pump.coin` has delivered nothing for twelve days.**
- **`discover.py` reads only Latin letters,** so it cannot cluster the gala or Goat-year coins.
- **Papertrade is back:** a new contract (0x7824..., Robinhood Chain) trades $2,789,688. Whether it belongs to the Papertrade exchange is not shown.
- **Rule questions, still open:** does a quarantine for an extreme 24h move ever expire (Live Until 2027, $10,204,877)? May a pool pairing alone make a coin a member?

## Checks

Passed on this tree with Node 24: `npx tsc --noEmit`, `npm run lint`, `tests/frames-data.test.mjs` (12 of 12), `npm test` (148 of 148), `npm run build`, `git diff --cached --check`, the smoke test, and no credential-like text in raw files.
