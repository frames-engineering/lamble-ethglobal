# LAMBLE daily refresh 2026-12-26 (run 20261226T065813Z)

Normalized with `--prior research/lamble/20261225T065844Z` (financial anchor 2026-12-25, earlier than today's).

## New narratives: none

`discover.py` found no theme cluster today. The six leads below came from yesterday's deferrals, the hourly scout and a manual read of the sweep. None meets the bar. A new narrative also needs a saved X post as its signal, and none could be saved:
- **X search** (`bazaar.twitter-use-x402atlas-com-search`): eighth day running. All 10 requests (e1) returned HTTP 502 or were blocked by Frames as `tool_unreliable_this_run`. 0 credits, not retried.
- **Page scraper** (`mpp.firecrawl.post.v1-scrape`): a free probe still returns HTTP 404. Not called.

## Lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-春晚吉祥物 (2027 CCTV gala mascots) | deferred | The three Flap coins that name the gala fell to $425,035 together from $1,317,661, under the $500,000 bar: 善绵绵 $380,765, 美祥善 $36,956, 三“羊”开泰 $7,314. A new coin, 傻绵绵 ($285,873), only plays on the names and is not counted. Press reports dated 2026-12-17 name the mascots ([gmw.cn](https://m.gmw.cn/2026-12/17/content_1304596125.htm), [ifeng.com](https://tech.ifeng.com/c/8yw1wKwfT9Z), [stdaily.com](https://www.stdaily.com/web/gdxw/2026-12/17/content_631858.html)); they came from a web search outside Frames. No coin is shown to be linked to CCTV. |
| k-fly-market-making (found outside the clusters) | deferred | Two coins named Fly Market Making (FMM), on Meteora DBC ($4,479,597) and Pump.fun ($2,031,638). The Pump.fun one describes market making by a fruit fly brain (FlyWire). FlyTrader ($359,724) has no description, so only two coins name the story. No source found. |
| k-help-somebody (found outside the clusters) | deferred | HELP SOMEBODY ($8,577,673) and JellyTerminal ($5,838,351), both on Pump.fun, name a "Help Somebody" effort around the jellyjelly app. Both are quarantined for an extreme 24h move, so no coin qualifies. No source found. |
| k-sym-UGR (scout, status `spotted`) | rejected | Six United Gold Reserve coins; five carry a quarantine flag for an implausible market cap, so at most one qualifies. No source shows such a reserve exists. |
| k-kekius (deferred 2026-12-25) | rejected | The three coins fell to $454,917 from $1,371,329, and the only reports found date from 2024-12 and 2025-01. |
| k-silent-donor (deferred 2026-12-25) | rejected | DONOR stays quarantined and SPACEXCOIN fell to $142,142. No source found. |

No scout lead had status `confirmed`.

## Member changes

- **Added, paused, removed, retired:** none. 6 active narratives, 27 collected coins (29 yesterday).
- **Archived** (under $1,000 of 24h volume on two consecutive observations; memberships stay open):
  - Minerva (MRV, Post-quantum coins): $741, then $586.
  - SpaceX Inu (SI on BNB Chain, Super Intelligence coins): $393, then $812. Yesterday's report kept it because its 2026-12-25 snapshot read $1,385; the chart window, which `discover.py` uses, was already under the limit.
- **Not added:**
  - Solana 2099: rejected. Down 80.4% in 24 hours to a $39,575 market cap, and its description does not name post-quantum security.
  - GPRO (Pump.fun, CUHZfD...): deferred again; metadata is only the ticker.
  - ZecTerminal (ZECT) and Qavvi stay quarantined.
- **Removal watch** (first chart window under $1,000): QBTC $30, QSOLC $382, SI (9aqmJj...) $732, SpaceXSI $942.
- **Candidates:** 200 recorded: 161 rejected, 31 quarantined, 8 deferred.
- **dailyEvidence:** searches unchanged; 10 calls.

## Data vs 2026-12-25

**Anchors**
- **Financial:** 2026-12-26; the last complete UTC day is 2026-12-25 (Christmas Day).
- **Chart:** 2026-12-26 05:00 UTC. **Daily bars** end 2026-12-26 00:00 UTC.
- 162 token-days reconciled, largest relative gap 4.4e-10. 4,817 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours, 0 differing in four narratives. Super Intelligence (66) and Post-quantum (110) differ; both lost a member today.

| Metric | 2026-12-26 run | 2026-12-25 run |
|---|---|---|
| Covered fee subtotal, 24h | $1,466,692 | $1,734,552 |
| Pump.fun fees, 24h | $908,715 | $999,290 |
| Indexed launches, 24h (14 venues) | 66,563 | 82,015 |
| Indexed completions, 24h (11 venues) | 2,925 | 2,697 |
| Creator earnings, 24h (16 venues) | $639,096 | $791,489 |
| Creator earnings, 30 days (16 venues) | $24,323,085 | $24,553,160 |

| Narrative | 24h volume (2026-12-25 run) | 30-day volume | Coins | Largest coin |
|---|---|---|---|---|
| Coins paired with tokenized stocks | $2,021,561 ($3,731,967) | $152,321,474 | 7 | STONK 89.8% |
| Super Intelligence coins | $499,601 ($594,522) | $34,138,363 | 5 | TeslaSI 55.2% |
| Ni hao cat coins | $351,603 ($551,189) | $28,706,456 | 2 | mihao (Solana) 94.7% |
| Zcash launchpad coins | $293,666 ($493,159) | $16,042,861 | 4 | ZCAT 50.7% |
| Ansem pump-wallet selloff coins | $165,944 ($246,827) | $17,967,215 | 1 | ANSEM 100% |
| Post-quantum coins | $157,648 ($4,452,724) | $36,738,353 | 8 | QI 43.3% |

- All six fell. Post-quantum fell 96.5% because QSOLC and QBTC, which carried 96% of yesterday's volume before collapsing, traded $412 together.
- 30-day totals apply today's membership to past days.
- **Volume caveat shown:** none. Yesterday's on Post-quantum coins is gone.
- **StonkFun** has published 2026-12-24 on DefiLlama but not 2026-12-25, so its windows are null (unknown, not zero) for the sixteenth day. It is outside the subtotal, which is complete.
- **Financial revisions:** none.

## Story changes

No post or page was saved, so signals are unchanged. Notices and interpretations of all six narratives record today's failed checks and volumes. The Post-quantum and Super Intelligence summaries record today's archived coins and new coin counts.

## Failures and refunds

- X search: 10 of 10 failed.
- DefiLlama: 57 calls, 56 delivered. The binance-alpha supply-side call was refunded as `negative_result` (all-zero series); the venue is outside the subtotal.
- Every request was compared with the call actually sent (74 sends, 74 batches); none differed.
- d3 is an extra Codex lookup for the leads (7 credits).

## Pump and FOMO panels

- **Planned and called:** 62 batches, 615 calls, for 27 collected and 115 other coins; 215 coins skipped for the job's 3,800-credit ceiling. plannedCredits 3,782; reservedByOtherBatchesCredits 990. Six agents ran them in parallel blocks, so strict global order was not kept. No batch was skipped for the budget.
- **Outcomes:** 504 delivered (111 of them empty) and 111 not delivered: 55 `seller_error`, 44 `cross_run_undelivered`, 9 `negative_result` and 3 `tool_charged_no_delivery_this_run`.
- `pump.coin` delivered 0 of 47 calls (ninth day). `fomo.token` delivered 37 of 95.
- **Billed:** 3,145 credits.

## Billed credits

**3,833 credits** over 74 unique run ids: 688 outside the panels (limit 1,200) and 3,145 for the panels. Budget 10,000; dailyCreditCeiling 5,000.

frames_get_usage showed 875,064 available at the start and 871,283 at the end (monthly allowance 0, all purchased). The balance fell by 3,781, 52 less than the ledger sum; not traced (similar gaps were reported on 2026-12-23 to 2026-12-25).

## Release

- Published **rel-20261226T065813Z-4b95f24b** (695 calls ingested, +4,244 observations, 0 revisions, 0 warnings).
- **Changes feed:** 20 entries, 5 of them price changes.
- The release was rebuilt during the run: a first local build had wrong 30-day totals in the narrative copy (never pushed), and the first pushed build (rel-20261226T065813Z-6aab9536, replaced in this pull request) had an outdated Super Intelligence coin count and an over-shortened Post-quantum summary.
- No new weekly edition; 2026-W51 is unchanged. New article: daily-2026-12-26.

## For the owner

- **Approve another X search route.** Eight days without X search means no new narrative can be created and no story can be re-checked. `docs/data/providers.json` does not allow a job to call a provider that has not been onboarded. The 2026-12-25 report names two alternatives.
- **Page scraping needs a new route too.**
- **`discover.py` misses some themes:** its word match reads only Latin letters, and its sweep needs $10,000 of liquidity, so the Meteora DBC FMM coin (reported liquidity $0) was found only through the scout.
- **`pump.coin` has delivered nothing for nine days.** The failed calls cost nothing, but their planned cost takes room from other coins under the 3,800-credit ceiling.
- **Rule questions, still open:** should a member that collapses (QSOLC, QBTC) leave at once? May a coin whose main pool trades against a tokenized stock join when its metadata gives only the ticker (GPRO)? Does a quarantine for an extreme 24h move ever expire (JELLYT, Qavvi, SOLC)?

## Checks

Passed on this tree with Node 24: `npx tsc --noEmit`, `npm run lint`, `tests/frames-data.test.mjs` (12 of 12), `npm test` (148 of 148), `npm run build`, `git diff --cached --check`, the smoke test, and no credential-like text in raw files.
