# LAMBLE daily refresh 2026-12-31 (run 20261231T065851Z)

Normalized with `--prior research/lamble/20261230T065826Z` (financial anchor 2026-12-30, earlier than today's).

## New narratives: none

The strongest lead is new: **coins about Rattle, Anthropic's language for verified code**. Anthropic released it on 2026-12-17 with wide press coverage, and three Pump.fun coins name it in their own descriptions and trade $2,831,017 together. That meets the coin and volume bars. It was not created because `normalize.py` requires a saved X post as a new narrative's signal, and **X search** (`bazaar.twitter-use-x402atlas-com-search`) is down for the thirteenth day: all 12 requests (e1 10, e2 2) returned HTTP 502 or were blocked by Frames as `tool_unreliable_this_run`. 0 credits. The lead is thinner than its total suggests: 90% of the volume is one coin, rat-sdk, that is hours old and trades about 29 times its market cap.

The **page scraper** (`mpp.firecrawl.post.v1-scrape`) still returns HTTP 404 on a free probe. Not called.

## Cluster and lead decisions (curation.json `clusterDecisions`)

`discover.py` found no theme cluster, so it planned no story searches. The leads below come from earlier deferrals, the hourly scout and a manual read of the sweep. Press was read as web search results outside Frames. No scout lead had status `confirmed`.

| Lead | Decision | Reason |
|---|---|---|
| k-rattle | deferred | New lead, found outside the clusters: Rattle, the Rust-like language for verified code that Anthropic released as a research preview on 2026-12-17 (thenewstack.io, analyticsindiamag.com, cryptobriefing.com; web search outside Frames). Three Pump.fun coins name it in their own descriptions: rat-sdk (RAT, 3dCmpC...) $2,549,942, Rattlesnake (RATTLESNAKE, BxrVt9...) $190,076 and Rattle Client (RATTLE, AGaMrs...) $90,999, $2,831,017 together (d1, d3, d4), over the coin and volume bars and larger than the weakest active narrative. RAT carries 90% of it, is hours old and trades about 29 times its market cap. Rattle Client carried a quarantine flag on 2026-12-19 and has been recorded as rejected without one since 2026-12-20. Not created because normalize.py requires a saved X post as a new narrative's signal and X search is down (e1, e2). No coin is shown to be linked to Anthropic. |
| k-春晚吉祥物 | deferred | Deferred since 2026-12-24, re-checked (d1, d3, e2). Four coins trade $1,353,994 together: 善绵绵 $1,319,561, 美祥善 $20,668, 善美祥 $8,334 and 三“羊”开泰 $5,431. Only 善绵绵 is above the $50,000 volume bar. Press reports of 2026-12-17 naming the CCTV gala mascots still stand (tech.ifeng.com; web search outside Frames). A new narrative needs a saved X post, and the search for one failed again (e2:1, HTTP 502). No coin is shown to be linked to CCTV. |
| k-羊年 | deferred | Re-checked (d1, d3, d4). The largest new coins that name the goat year carry the extreme-24h-move flag and are quarantined: 飞羊 $3,092,825 and 火羊 $1,279,533 on Flap. Without a flag are a second 火羊 (丁未, Flap) $175,901 and 三羊开泰 $33,751: two coins, under both bars. Judge with k-春晚吉祥物. |
| k-pope-leo-max | rejected | Re-checked (d1, d3, e2). The three coins naming the pope's dog Max without a quarantine record fell to $211,530 together from $3,641,763: Pontifex Maximus (DBnPns...) $77,159, a second one (3vpFiV...) $77,397 and Pope Leo XIV Dog on Flap $56,974, under the $500,000 bar. The largest, Pope Leo XIV Dog on Pump.fun (6n4ev4..., $6,691,931), was quarantined on 2026-12-28 for an extreme 24h move and stays out. The X search failed again (e2:0). |
| k-gelephu-gmc | deferred | Re-checked (d1, d3). GMC on Four.meme trades $5,242 and Bhutanese on Flap $2,107, far under both bars; GMC on Flap ($496,527) stays quarantined. Today's web search found no report of a change on 2027-01-01. Kept one more day only because that date is tomorrow; reject on the next run if nothing follows. |
| k-black-snape | rejected | Re-checked (d1). Black Snape (Snape, Pump.fun) fell to $470,668 from $1,076,458. One coin after several days, three needed, and now under the volume bar. |
| k-ai-inference | deferred | Re-checked (d1, d3); the AI inference market narrative is paused. Orbio.so trades $299,043, Inferon AI $87,030 and Raeto $32,856: $418,929 together, back under the $500,000 bar ($506,075 with OffRouter, an inference router that is not a member). No current source could be read, and all six slots are taken. |
| k-2027 | rejected | Re-checked (d1). 10 PROJECT 2027 or P27 coins on Pump.fun are in the sweep; 9 are quarantined, most for a market cap implausible for a new pool. Only one (5YE3wK..., $295,858) carries no flag; three are needed. A web search found no Project 2027 behind them. Live Until 2028 ($1,558,302) names another year; Live Until 2027 stays quarantined. |
| k-future | rejected | Scout lead (status spotted), not a cluster today: two PROJECT 2027 coins and XColonist, a Mars-themed coin, share only the word "future" in their descriptions. |
| k-claude | rejected | Re-checked (d1). Claude Land (CL, Meteora DBC) $148,661 has no description and is minutes old. No story names several coins; the Rattle coins are judged under k-rattle. |
| k-official-reserve | rejected | Re-checked (d1). 15 Pump.fun coins with official-sounding reserve, federal, banking or oil-fund names are in the sweep; 12 carry a quarantine flag or record. The other 3 trade $1,047,339 together. No independent source describes a real event behind them. |

## Member changes

- **Archived** (under $1,000 of 24h volume on two consecutive observations; membership stays open): Apple Super Intelligence (AppleSI, Super Intelligence coins): $349, then $87.
- **Added, removed, paused, resumed, retired:** none. 6 active narratives, 27 collected coins (28 yesterday).
- **Watch** (first window under $1,000): Super Cat (SC) $715 and Quantum Pepe (QEPE) $845.
- **Not added:** Qavvi describes itself as "Post-quantum infrastructure for Solana" but stays quarantined from an earlier run.
- **Candidates:** 207 recorded: 147 rejected, 46 quarantined, 14 deferred.
- **dailyEvidence:** unchanged; 10 calls.

## Data vs 2026-12-30

**Anchors**
- **Financial:** 2026-12-31; the last complete UTC day is 2026-12-30.
- **Chart:** 2026-12-31 05:00 UTC. **Daily bars** end 2026-12-31 00:00 UTC.
- 162 token-days reconciled, largest relative gap 9.5e-10. 4,795 OHLC bars checked.

| Metric | 2026-12-31 run | 2026-12-30 run |
|---|---|---|
| Covered fee subtotal, 24h | $1,823,836 | $1,733,620 |
| Pump.fun fees, 24h | $1,128,639 | $1,003,236 |
| Flap fees, 24h | $545,442 | $555,331 |
| Indexed launches, 24h (14 venues) | 98,730 | 82,525 |
| Indexed completions, 24h (11 venues) | 2,450 | 2,555 |
| Creator earnings, 24h (16 venues) | $690,455 | $743,488 |
| Creator earnings, 30 days (16 venues) | $23,883,124 | $24,147,467 |

| Narrative | 24h volume (2026-12-30 run) | 30-day volume | Coins | Largest coin |
|---|---|---|---|---|
| Coins paired with tokenized stocks | $4,948,776 ($3,577,943) | $155,910,799 | 7 | STONK 95.1% |
| Zcash launchpad coins | $1,301,653 ($371,335) | $17,087,447 | 3 | ZCAT 77.4% |
| Post-quantum coins | $770,996 ($1,212,101) | $38,718,100 | 10 | QUINNIE 47.0% |
| Ansem pump-wallet selloff coins | $606,638 ($386,295) | $15,782,451 | 1 | ANSEM 100% |
| Super Intelligence coins | $418,369 ($343,488) | $30,551,661 | 4 | SI (Super Inu) 76.5% |
| Ni hao cat coins | $340,898 ($469,029) | $19,820,940 | 2 | mihao (Solana) 93.0% |

- **Zcash launchpad coins** rose 250.5%, mostly ZCAT ($1,007,499, from $251,657). No source could be read to explain it.
- 30-day totals apply today's membership to past days.
- **Volume caveats shown:** none.
- **StonkFun** has published 2026-12-29 on DefiLlama but not 2026-12-30, so its windows are null (unknown, not zero) for the twenty-first day. It is outside the subtotal, which is complete.
- **Financial revisions by the source:** none.

## Story changes

No post or page was saved, so signals are unchanged. Notices and interpretations of all six narratives record today's failed checks and volumes. The Super Intelligence summary records the archived coin.

## Failures and refunds

- X search: 12 of 12 failed.
- DefiLlama: 55 of 57 delivered. The supply sides of Graphite (f3:0) and Binance Alpha (f4:2) were refunded as `negative_result` (all-zero series).
- Every request was compared with the call actually sent (76 batches); none differed.
- d3 and d4 are extra Codex lookups for the leads (5 credits).

## Pump and FOMO panels

- **Planned and called:** 62 batches, 614 calls, for 27 collected and 115 other coins; 222 coins skipped for the job's 3,800-credit ceiling. plannedCredits 3,776; reservedByOtherBatchesCredits 1,040. Four agents ran them in parallel blocks, so strict global order was not kept. No planned batch was skipped.
- **Outcomes:** 509 delivered (113 of them empty) and 105 not delivered: 56 `seller_error`, 43 `cross_run_undelivered`, 3 `tool_charged_no_delivery_this_run` and 3 `negative_result`.
- `pump.coin` delivered 0 of 46 calls (fourteenth day). `fomo.token` delivered 37 of 96.
- **Billed:** 632 credits.

## Billed credits

**972 credits** over 76 unique run ids: 340 outside the panels (limit 1,200) and 632 for the panels. Budget 10,000; dailyCreditCeiling 5,000.

frames_get_usage showed a balance of 849,450 at the start (839,450 available plus 10,000 held by an open reserve) and 848,531 after the last call, a fall of 919, 53 less than the ledger sum; not traced (similar gaps on earlier days). The monthly allowance is 0; all credits used are purchased.

## Release

- Published **rel-20261231T065851Z-8f742354** (698 calls ingested, +4,278 observations, 0 revisions, 0 warnings).
- **Weekly editions:** 2026-W51 and 2026-W52 unchanged.
- **Changes feed:** 24 entries, 9 of them price changes (量子狗 -72%, GLORP +64%, QUINNIE -60%, BBLX +53%, mihao on BNB Chain -49%, SAPLING +35%, SNARKS +33%, QTAI +32%, QST +21%). Zcash launchpad coins moved from steady to fading in the trend label, even though their 24h volume rose; the label comes from the repository's trend method and was not changed.
- **New article:** daily-2026-12-31. The other articles are unchanged.

## For the owner

- **Approve another X search route, or another accepted signal.** Thirteen days without X search block every new narrative; today that held back the Rattle coins. Today's free catalog search lists `native.crawl4ai.tools-x-search` ($0.00065 a call, 89% delivered over 4,080 samples) and `native.best.x-search-posts`. Neither was called: `docs/data/providers.json` does not allow a job to call a provider that has not been onboarded, and `normalize.py` reads the current tool's post format.
- **`discover.py` leaves previously rejected coins out of clustering.** Rattlesnake and Rattle Client had been rejected one by one, so the three Rattle coins never formed a cluster. They are recorded as deferred now, which lets them count.
- **The panel budget covers far more coins than are planned.** `docs/data/jobs.json` `framesPricing` still assumes the $0.005 minimum fee, so the planner reserved 3,776 credits for calls that cost 632 and skipped 222 coins.
- **`pump.coin` has delivered nothing for fourteen days.**
- **Rule question: does a quarantine for an extreme 24h move ever expire?** It keeps out Pope Leo XIV Dog ($6,691,931) and Live Until 2027, neither flagged today.

## Checks

Run with Node 24 on the committed tree before merging: `npx tsc --noEmit`, `npm run lint`, `tests/frames-data.test.mjs`, `npm test`, `npm run build`, `git diff --cached --check`, the smoke test, and a scan for credential-like text in raw files. The results are in the pull request, which is merged only if all of them pass.
