# LAMBLE daily refresh 2026-12-22 (run 20261222T065817Z)

Normalized with `--prior research/lamble/20261221T065754Z` (financial anchor 2026-12-21, earlier than today's).

## New narratives: none

One story met the size and volume bar but no source could be saved for it. **Both approved evidence routes are down:**
- **X search** (`bazaar.twitter-use-x402atlas-com-search`): fourth day running. All 11 requests (e1 10, e2 1) returned HTTP 502 or were blocked by Frames as `tool_unreliable_this_run`. 0 credits, not retried.
- **Page scraper** (`mpp.firecrawl.post.v1-scrape`): Frames reports the endpoint is not live (HTTP 404). All 4 requests (e3) were not run. 0 credits.

A new narrative needs a saved X post as its signal (`normalize.py`), so none can be created until one X route works.

### Strongest leads

- **2027 Spring Festival Gala mascots (`k-春晚吉祥物`), deferred.**
  - The CCTV gala mascots for the Goat year are 美绵绵, 祥绵绵 and 善绵绵, per a [Sina article dated 2026-12-18](https://k.sina.com.cn/article_7879776328_1d5abd84806802lfp1.html). It was read outside Frames and says it was AI-generated, so it is a lead, not saved evidence.
  - Three Flap coins carry the names and meet the member bar (d4, d5): 善绵绵 (0x5384…, $1,414,453 at a $4,942,466 cap), 美绵绵 (0x2058…, $90,128 at $20,731, described as "2027央视春晚 吉祥物") and 美祥善 (0xe00b…, $34,792 at $136,766).
  - Combined $1,539,373, against the $500,000 bar. 善绵绵 is 92% of it.
  - 善绵绵 was rejected on earlier runs because the mascot link was missed.
  - Next run: find an official CCTV post or page first. If one is saved, create it and pause Asian Lives Matter, the weakest of the six.
- **Solana Classic (`k-solana-classic`), deferred.** SOLC (9Dhqtq…) traded $28,717,821 at a $1,410,107 cap, but it was quarantined on 2026-12-21. A second SOLC (EFbA7y…) is flagged today. Classic Cat (CCAT, $685,821) is the only unquarantined coin naming it, so three are not reached.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-bitcoin (today's only cluster; scout lead) | rejected | USQR, PIZZA and ABR ($596,497) share a word, not a story. USQR and ABR are reserve/fund series coins. |
| k-春晚吉祥物 | deferred | See above. Only a saved source is missing. |
| k-solana-classic | deferred | See above. |
| k-claude (closed 2026-12-21) | rejected | Looked at again for Banthropic (BANTHROPIC, $3,180,356). It, ANTG, AOM and SVAG name Anthropic or Claude for unrelated reasons. |
| k-quantum (scout, tracked) | assigned to n-post-quantum | QRL is already a member. USQR coins are fund series. |
| k-fund (scout) | rejected | Same reserve/fund coin series as 2026-12-21. |

No scout lead had status `confirmed`.

## Member changes

- **Added:** none.
- **Archived:** SHRINCS (Post-quantum coins, Pump.fun, 4r4ohW…). $840 in the 2026-12-21 snapshot and $399 today (d1:3), under $1,000 twice. Its membership stays open.
- **Removed, retired, paused:** none. 6 active narratives, 26 collected coins.
- **Removal watch:** under $1,000 for the first time (d1): Basket (BASKET, $253) and Super Intelligence (SI, 9aqmJj…, $847). QBTC recovered to $1,214.
- **Pause watch:** Asian Lives Matter is under $100,000 for the first time ($82,884).
- **Not added:** The Shareholder (SHAREHOLDER, pons, 0x6ced…, $845,617). Its main pool trades against SPCX, a tokenized stock, but it has no description and the rules ask for metadata or a source naming the mechanism. The Asian Bull (YOKAI, $2,943,103) names neither Ansem nor the wallet sale.
- **Candidates:** 198 recorded: 165 rejected, 29 quarantined, 4 deferred.
- **dailyEvidence:** unchanged (10 calls).

## Data vs 2026-12-21

**Anchors**
- **Financial:** 2026-12-22; the last complete UTC day is 2026-12-21.
- **Chart:** 2026-12-22 05:00 UTC. **Daily bars** end 2026-12-22 00:00 UTC.
- 156 token-days reconciled, largest relative gap 2.1e-10. 4,845 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours, 0 differing in five narratives; Post-quantum differs in 119 because SHRINCS left.

| Metric | 2026-12-22 run | 2026-12-21 run |
|---|---|---|
| Covered fee subtotal, 24h | $1,731,831 | $1,552,656 |
| Pump.fun fees, 24h | $957,104 | $904,020 |
| Indexed launches, 24h (14 venues) | 66,360 | 62,507 |
| Indexed completions, 24h (11 venues) | 2,980 | 2,837 |
| Creator earnings, 24h (16 venues) | $814,171 | $742,106 |
| Creator earnings, 30 days (16 venues) | $24,398,745 | $24,253,008 |

| Narrative | 24h volume (2026-12-21 run) | 30-day volume | Coins | Largest coin |
|---|---|---|---|---|
| Coins paired with tokenized stocks | $1,870,927 ($2,152,378) | $158,620,067 | 6 | STONK 92.6% |
| Super Intelligence coins | $620,507 ($512,692) | $35,131,417 | 6 | SI (Super Inu) 86.0% |
| Ansem pump-wallet selloff coins | $510,190 ($382,551) | $42,001,785 | 1 | ANSEM 100% |
| Ni hao cat coins | $371,018 ($303,312) | $36,892,888 | 1 | mihao 100% |
| Post-quantum coins | $252,293 ($440,788) | $35,016,689 | 9 | QRL 72.2% |
| Asian Lives Matter coins | $82,884 ($187,403) | $41,621,223 | 3 | ALM 53.5% |

- 30-day totals apply today's membership to past days.
- **Volume caveat shown:** none.
- **StonkFun** has published 2026-12-20 on DefiLlama but not 2026-12-21, so its windows are null (unknown, not zero) for the twelfth day. It is outside the subtotal, which is complete.
- **Financial revisions:** none.

## Story changes

No post or page was saved, so signals are unchanged. Notices and interpretations of all six narratives record today's failed checks and volumes. The Post-quantum summary now covers QRL and both archives.

## Failures and refunds

- X search: 11 of 11 failed. Page scraper: 4 of 4 not run.
- DefiLlama: 57 calls, 55 delivered. The graphite-protocol and binance-alpha supply-side calls were refunded as `negative_result` (all-zero series); both are outside the subtotal.
- No batch was re-sent. Every request was compared with the call actually sent; none differed.
- d3, d4 and d5 are extra Codex lookups for the leads (7 credits each).

## Pump and FOMO panels

- **Planned and called:** 62 batches, 617 calls, for 26 collected and 117 other coins; 210 coins skipped for the job's 3,800-credit ceiling. plannedCredits 3,795; reservedByOtherBatchesCredits 1,140. Four agents ran them in parallel blocks, so strict global order was not kept. No batch was skipped for the budget.
- **Outcomes:** 518 delivered (112 of them empty) and 99 not delivered:
  - 52 refunded: 51 seller_error and 1 negative_result.
  - 47 not run: 42 `cross_run_undelivered` and 5 `tool_charged_no_delivery_this_run`.
- `pump.coin` delivered 0 of 45 calls (fifth day benched by Frames).
- **Billed:** 3,231 credits.

## Billed credits

**3,934 credits** over 78 unique run ids: 703 outside the panels (limit 1,200) and 3,231 for the panels. Budget 10,000; dailyCreditCeiling 5,000.

frames_get_usage showed 902,987 available at the start and 899,105 at the end (monthly allowance 0, all purchased). The balance fell by 3,882, 52 less than the ledger sum; not traced.

## Release

- Published **rel-20261222T065817Z-bddafd7f** (706 calls ingested, +4,088 observations, 0 revisions).
- No new weekly edition; 2026-W51 is unchanged. New article: daily-2026-12-22.

## For the owner

- **Enable another X search route.** Frames lists `native.crawl4ai.tools-x-search` ($0.00065 a call; its free probe was live today). It was not called: a new provider has to go through docs/runbooks/provider-onboarding.md first.
- **Page scraping needs a new route too**, since the Firecrawl endpoint is gone.
- **Rule question:** should a coin whose main pool trades against a tokenized stock join Coins paired with tokenized stocks on that alone?

## Checks

Passed on this tree with Node 24: `npx tsc --noEmit`, `npm run lint`, `tests/frames-data.test.mjs` (12 of 12), `tests/lamble/*.test.ts` (136 of 136), `npm run build`, `git diff --cached --check`, the smoke test, and no credential-like text in raw files.
