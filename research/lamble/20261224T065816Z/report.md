# LAMBLE daily refresh 2026-12-24 (run 20261224T065816Z)

Normalized with `--prior research/lamble/20261223T065757Z` (financial anchor 2026-12-23, earlier than today's).

## New narratives: none

No lead could be given an independent source:
- **X search** (`bazaar.twitter-use-x402atlas-com-search`): sixth day running. All 12 requests (e1 10, e2 2) returned HTTP 502 or were blocked by Frames as `tool_unreliable_this_run`. 0 credits, not retried.
- **Page scraper** (`mpp.firecrawl.post.v1-scrape`): a free probe still returns HTTP 404. Not called.

A new narrative needs a saved X post as its signal (`normalize.py`), so none can be created until an X route works. All six narrative slots are in use.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-maximus (cluster, scout) | deferred | Elonius Maximus ($1,111,078, hours old, no description) and two Kekius Maximus coins ($655,121 and $205,505) trade $1,971,704 together. Kekius Maximus was Elon Musk's X profile name around 2024-12-31. Whether "Elonius" follows a new event is unknown: X search failed, and one web search outside Frames found nothing on the name. Strongest lead. |
| k-built (cluster, scout) | rejected | Dough, CHIPS and XRP Classic ($1,390,091) share the common word "built", not a story. Dough and CHIPS are in theme with Launchpad and launch-tool coins, which stay paused at the cap. |
| k-anonymous (deferred 2026-12-23) | rejected | Volume fell from $3,597,468 to $698,198 (d3). Anonymous Santa Doge is down 99.3%. The coins share a word; none names Zcash or an event. |
| k-春晚吉祥物 (2027 CCTV gala mascots) | deferred | $998,660 together, 善绵绵 98% of it. Only two coins meet a member bar. No saved source. |
| k-solana-classic | deferred | Classic Cat, perc and PSC all fell under both member bars. SOLC ($4,217,253) stays quarantined. |

No scout lead had status `confirmed`.

## Member changes

- **Added to Post-quantum coins:**
  - Quantum Proof Bitcoin (QBTC, Pump.fun, FNgFwf...): $792,834 volume, $151,882 market cap. The name names quantum-proof security. Created 2026-12-23 22:04 UTC.
  - Quantum Solana Classic (QSOLC, Pump.fun, ToMBSV...): $723,258 volume, $458,416 market cap. Description: "classic mint. quantum proof." Created 2026-12-24 04:05 UTC, so only its first hour ($18,443) is in the chart window.
- **Added to Coins paired with tokenized stocks:** GPRO (Pump.fun, BKXtSJ...): $378,717 volume, $33,826 market cap. Description: "Pre-reward memecoin paired with Go Pro, @otcdesks". Created 2026-09-01. Its main pool trades against SOL; the pairing is its own claim.
- **Archived (under $1,000 twice, memberships stay open):** QUANTUM SAFE BITCOIN (QBTC, 6XEE4Y...; $249, then $127) and Merkle (MERKLE; $436, then $184), both Post-quantum coins.
- **Paused, resumed, removed, retired:** none. 6 active narratives, 27 collected coins.
- **Not added:**
  - A second GPRO (Pump.fun, CUHZfD..., $3,534,468) trades against Backpack Securities' tokenized GoPro stock, but its metadata is only the ticker. Deferred.
  - Qavvi ("Post-quantum infrastructure for Solana.", $2,353,698) was quarantined on 2026-12-23 for an extreme 24h move. It has no flag today, but a quarantined coin is not added.
  - Muse (Clanker V4 on Base, $106,946,734 against a $1,999,880 market cap) has no description.
- **Removal watch:** under $1,000 for the first time over the chart window: SI (Pump.fun, $615), SpaceX Inu ($597) and SpaceXSI ($905), all Super Intelligence coins.
- **Candidates:** 199 recorded: 153 rejected, 36 quarantined, 10 deferred.
- **dailyEvidence:** the @Basketdotxyz search was replaced by @LaunchOnSF for the next run (BASKET was archived on 2026-12-23); still 10 calls.

## Data vs 2026-12-23

**Anchors**
- **Financial:** 2026-12-24; the last complete UTC day is 2026-12-23.
- **Chart:** 2026-12-24 05:00 UTC. **Daily bars** end 2026-12-24 00:00 UTC.
- 162 token-days reconciled, largest relative gap 3.1e-10. 4,797 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours, 0 differing in four narratives. Coins paired with tokenized stocks (34) and Post-quantum coins (138) differ; both changed members today.

| Metric | 2026-12-24 run | 2026-12-23 run |
|---|---|---|
| Covered fee subtotal, 24h | $1,789,077 | $1,917,092 |
| Pump.fun fees, 24h | $1,031,366 | $1,000,217 |
| Indexed launches, 24h (14 venues) | 81,243 | 67,446 |
| Indexed completions, 24h (11 venues) | 3,116 | 2,981 |
| Creator earnings, 24h (16 venues) | $824,910 | $946,026 |
| Creator earnings, 30 days (16 venues) | $24,505,392 | $24,635,454 |

Most of the rise in indexed launches is Pump.fun (60,196 against 45,749).

| Narrative | 24h volume (2026-12-23 run) | 30-day volume | Coins | Largest coin |
|---|---|---|---|---|
| Coins paired with tokenized stocks | $1,776,148 ($3,516,718) | $151,099,140 | 6 | STONK 73.0% |
| Post-quantum coins | $1,152,047 ($348,281) | $34,340,988 | 9 | QBTC (FNgFwf...) 65.4% |
| Zcash launchpad coins | $945,860 ($2,939,266) | $16,066,924 | 4 | ZCAT 55.6% |
| Super Intelligence coins | $723,851 ($1,110,898) | $34,541,505 | 6 | SI (Super Inu) 90.2% |
| Ni hao cat coins | $603,976 ($599,912) | $32,175,064 | 1 | mihao 100% |
| Ansem pump-wallet selloff coins | $219,739 ($501,381) | $40,947,606 | 1 | ANSEM 100% |

- 30-day totals apply today's membership to past days. The Post-quantum rise comes from the new QBTC coin.
- **Volume caveat shown:** Coins paired with tokenized stocks. GPRO traded over 10× its market cap in 24h (21% of the volume); it may include wash or bot trading.
- **StonkFun** has published 2026-12-22 on DefiLlama but not 2026-12-23, so its windows are null (unknown, not zero) for the fourteenth day. It is outside the subtotal, which is complete.
- **Financial revisions:** none.

## Story changes

No post or page was saved, so signals are unchanged. Notices and interpretations of all six narratives record today's failed checks and volumes. The Post-quantum and tokenized-stocks summaries cover today's member changes.

## Failures and refunds

- X search: 12 of 12 failed.
- DefiLlama: 57 calls, 56 delivered. The binance-alpha supply-side call was refunded as `negative_result` (all-zero series); it is outside the subtotal.
- Every request was compared with the call actually sent (76 sends, 75 batches); none differed. p52 was sent twice by two agents with the same idempotency key; Frames returned the same run and billed it once.
- d3 is an extra Codex lookup for the deferred leads (7 credits).

## Pump and FOMO panels

- **Planned and called:** 62 batches, 615 calls, for 27 collected and 115 other coins; 214 coins skipped for the job's 3,800-credit ceiling. plannedCredits 3,782; reservedByOtherBatchesCredits 1,090. Six agents ran them in parallel blocks, so strict global order was not kept. No batch was skipped for the budget.
- **Outcomes:** 507 delivered (111 of them empty) and 108 not delivered: 55 seller_error, 4 negative_result, 45 `cross_run_undelivered` and 4 `tool_charged_no_delivery_this_run`.
- `pump.coin` delivered 0 of 47 calls (seventh day). `fomo.token` delivered 34 of 95.
- **Billed:** 3,165 credits.

## Billed credits

**3,865 credits** over 75 unique run ids: 700 outside the panels (limit 1,200) and 3,165 for the panels. Budget 10,000; dailyCreditCeiling 5,000.

frames_get_usage showed 889,405 available at the start and 885,587 at the end (monthly allowance 0, all purchased). The balance fell by 3,818, 47 less than the ledger sum; not traced (the same gap as on 2026-12-23).

## Release

- Published **rel-20261224T065816Z-3b5767b0** (699 calls ingested, +4,938 observations, 0 revisions, 0 warnings).
- **Changes feed:** 17 entries, 4 of them price changes.
- No new weekly edition; 2026-W50 and 2026-W51 are unchanged. New article: daily-2026-12-24.

## For the owner

- **Enable another X search route.** X search has been down for six days, so no new narrative can be created. Frames lists `native.crawl4ai.tools-x-search` ($0.00065 a call, 85% delivery rate over 1,045 samples in today's free catalog search). It was not called: a new provider goes through docs/runbooks/provider-onboarding.md first.
- **Page scraping needs a new route too.** `native.crawl4ai.tools-scrape` and `native.firecrawl.v2-scrape` are listed in the same search.
- **`pump.coin` has delivered nothing for seven days.** The failed calls cost nothing, but their planned cost takes room from other coins under the 3,800-credit ceiling.
- **Rule questions:** may a coin whose main pool trades against a tokenized stock join Coins paired with tokenized stocks when its metadata gives only the ticker (GPRO, CUHZfD...)? And does a quarantine for an extreme 24h move ever expire (Qavvi, SOLC)?

## Checks

Passed on this tree with Node 24: `npx tsc --noEmit`, `npm run lint`, `tests/frames-data.test.mjs` (12 of 12), `tests/lamble/*.test.ts` (136 of 136), `npm run build`, `git diff --cached --check`, the smoke test, and no credential-like text in raw files.
