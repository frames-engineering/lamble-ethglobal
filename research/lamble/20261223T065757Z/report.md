# LAMBLE daily refresh 2026-12-23 (run 20261223T065757Z)

Normalized with `--prior research/lamble/20261222T065817Z` (financial anchor 2026-12-22, earlier than today's).

## New narratives: none; one resumed

The coin sweep reported no theme cluster, and no source could be saved for any lead:
- **X search** (`bazaar.twitter-use-x402atlas-com-search`): fifth day running. All 12 requests (e1 10, e2 2) returned HTTP 502 or were blocked by Frames as `tool_unreliable_this_run`. 0 credits, not retried.
- **Page scraper** (`mpp.firecrawl.post.v1-scrape`): a free probe still returns HTTP 404. Not called.

A new narrative needs a saved X post as its signal (`normalize.py`), so none can be created until an X route works.

**Resumed: Zcash launchpad coins** (paused since 2026-11-12 at the cap, memberships open). Asian Lives Matter's pause freed a slot, and its four coins trade more than those of any other paused narrative: $2,975,999 in a snapshot (d3) of all 102 paused memberships. Next was Solana privacy coins at $821,261.
- Over the chart window they traded $2,939,266, against $133,565 in the 24 hours before: ZCAT $1,650,215, SAPLING $1,119,398, SNARKS $144,764, Stamp $24,889.
- The cause of the rise is not known. The narrative's sources are still those of 2026-10-28 and 2026-10-29, and its page says so.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-anonymous (scout, spotted) | deferred | Anonymous Ant ($2,209,882), Anonymous Santa Doge ($736,027) and Anonymous Shiba ($651,559) trade $3,597,468 together. Their names follow Anonymous Cat (ZCAT). None names Zcash, Anonymous Ant has no description, and no source could be saved. Strongest lead. |
| k-春晚吉祥物 (2027 CCTV gala mascots) | deferred | $906,008 together, 善绵绵 96% of it. 美绵绵 fell under both member bars, so only two coins qualify. No saved source. |
| k-solana-classic | deferred | Three unquarantined coins now name it (CCAT, perc, PSC), but at $246,301 they are under the $500,000 bar. SOLC itself was quarantined on 2026-12-21. No saved source. |
| k-quantum (scout, tracked) | assigned to n-post-quantum | None of the lead's coins is added: the Post Quantum Inu coins have no description, QPM collapsed, and Qavvi is quarantined. |
| k-bitcoin (scout, rejected) | rejected | Shares a word, not a story. |

No scout lead had status `confirmed`.

## Member changes

- **Paused:** Asian Lives Matter coins. $82,884 over the 2026-12-22 chart window and $78,995 in today's snapshot, under $100,000 twice. Memberships stay open.
- **Archived:** Basket (BASKET, Coins paired with tokenized stocks). $255, then $693, under $1,000 twice. Its membership stays open.
- **Added, removed, retired:** none. 6 active narratives, 26 collected coins.
- **Removal watch:** under $1,000 for the first time over the chart window: QBTC ($249) and MERKLE ($436), both Post-quantum coins.
- **Not added:**
  - dog in hood (dih, LaunchLab, $566,940) says "Paired to Zcash,". It is hours old, has $5,260 of liquidity (the sweep requires $10,000), and names a trading pair, not a Zcash launchpad or reward.
  - 谷歌股票 ("Google stock", $21,386,792) and 特斯拉股票 ("Tesla stock", $14,148,262), both Clanker V4, have no description, and nothing names a stock pairing.
- **Candidates:** 207 recorded: 172 rejected, 25 quarantined, 10 deferred.
- **dailyEvidence:** the @cz_binance search was replaced by @saplingdotcash (still 10 calls).

## Data vs 2026-12-22

**Anchors**
- **Financial:** 2026-12-23; the last complete UTC day is 2026-12-22.
- **Chart:** 2026-12-23 05:00 UTC. **Daily bars** end 2026-12-23 00:00 UTC.
- 156 token-days reconciled, largest relative gap 2.1e-10. 4,924 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours, 0 differing in four narratives. Coins paired with tokenized stocks differs in 110 because BASKET left; Zcash has no prior run to compare.

| Metric | 2026-12-23 run | 2026-12-22 run |
|---|---|---|
| Covered fee subtotal, 24h | $1,917,092 | $1,731,831 |
| Pump.fun fees, 24h | $1,000,217 | $957,104 |
| Indexed launches, 24h (14 venues) | 67,446 | 66,360 |
| Indexed completions, 24h (11 venues) | 2,981 | 2,980 |
| Creator earnings, 24h (16 venues) | $946,026 | $814,171 |
| Creator earnings, 30 days (16 venues) | $24,635,454 | $24,398,745 |

| Narrative | 24h volume (2026-12-22 run) | 30-day volume | Coins | Largest coin |
|---|---|---|---|---|
| Coins paired with tokenized stocks | $3,516,718 ($1,870,927) | $150,846,020 | 5 | STONK 95.5% |
| Zcash launchpad coins | $2,939,266 (not collected) | $15,167,824 | 4 | ZCAT 56.1% |
| Super Intelligence coins | $1,110,898 ($620,507) | $35,238,597 | 6 | SI (Super Inu) 94.1% |
| Ni hao cat coins | $599,912 ($371,018) | $33,856,389 | 1 | mihao 100% |
| Ansem pump-wallet selloff coins | $501,381 ($510,190) | $41,406,342 | 1 | ANSEM 100% |
| Post-quantum coins | $348,281 ($252,293) | $35,315,044 | 9 | QI 42.4% |

- 30-day totals apply today's membership to past days.
- **Volume caveat shown:** none.
- **StonkFun** has published 2026-12-21 on DefiLlama but not 2026-12-22, so its windows are null (unknown, not zero) for the thirteenth day. It is outside the subtotal, which is complete.
- **Financial revisions:** none.

## Story changes

No post or page was saved, so signals are unchanged. Notices and interpretations of all six narratives record today's failed checks and volumes. The Zcash summary covers the pause and the resumption, the tokenized-stocks summary covers BASKET, and the Super Intelligence summary now gives the right number of collected coins (six; it still said eight).

## Failures and refunds

- X search: 12 of 12 failed.
- DefiLlama: 57 calls, 56 delivered. The binance-alpha supply-side call was refunded as `negative_result` (all-zero series); it is outside the subtotal.
- No batch was re-sent. Every request was compared with the call actually sent; none differed.
- d3 is an extra Codex lookup for the paused narratives and the leads (7 credits).

## Pump and FOMO panels

- **Planned and called:** 62 batches, 617 calls, for 26 collected and 117 other coins; 210 coins skipped for the job's 3,800-credit ceiling. plannedCredits 3,795; reservedByOtherBatchesCredits 1,020. Six agents ran them in parallel blocks, so strict global order was not kept. No batch was skipped for the budget.
- **Outcomes:** 510 delivered (114 of them empty) and 107 not delivered: 60 seller_error, 1 negative_result, 42 `cross_run_undelivered` and 4 `tool_charged_no_delivery_this_run`.
- `pump.coin` delivered 0 of 45 calls (sixth day). `fomo.token` delivered 36 of 98.
- **Billed:** 3,183 credits.

## Billed credits

**3,883 credits** over 75 unique run ids: 700 outside the panels (limit 1,200) and 3,183 for the panels. Budget 10,000; dailyCreditCeiling 5,000.

frames_get_usage showed 896,549 available at the start and 892,713 at the end (monthly allowance 0, all purchased). The balance fell by 3,836, 47 less than the ledger sum; not traced.

## Release

- Published **rel-20261223T065757Z-2dfff5b8** (701 calls ingested, +8,148 observations, 0 revisions, 2 warnings: two drained Base pools report a market cap of 0, treated as unknown).
- **Changes feed:** 131 entries, 96 of them price changes. The d3 snapshot also refreshed coins of paused narratives, so some "since the previous release" price changes (for example Kimchi and Paper, -100%) compare with a price last collected weeks ago.
- No new weekly edition; 2026-W50 and 2026-W51 are unchanged. New article: daily-2026-12-23.

## For the owner

- **Enable another X search route.** With X search down for five days, no new narrative can be created. The 2026-12-22 report names a candidate; a new provider has to go through docs/runbooks/provider-onboarding.md first.
- **Page scraping needs a new route too.**
- **Rule question:** should a coin whose own description only says it is paired to Zcash count as a Zcash launchpad coin?

## Checks

Passed on this tree with Node 24: `npx tsc --noEmit`, `npm run lint`, `tests/frames-data.test.mjs` (12 of 12), `tests/lamble/*.test.ts` (136 of 136), `npm run build`, `git diff --cached --check`, the smoke test, and no credential-like text in raw files.
