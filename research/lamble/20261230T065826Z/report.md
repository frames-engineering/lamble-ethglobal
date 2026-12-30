# LAMBLE daily refresh 2026-12-30 (run 20261230T065826Z)

Normalized with `--prior research/lamble/20261229T065842Z` (financial anchor 2026-12-29, earlier than today's).

## New narratives: none

The strongest lead is new: **coins about Max, Pope Leo XIV's chow chow puppy**. Press reported the dog on 2026-12-28, and three coins without a quarantine record name it and trade $3,641,763 together. That meets the coin and volume bars. It was not created because `normalize.py` requires a saved X post as a new narrative's signal, and **X search** (`bazaar.twitter-use-x402atlas-com-search`) is down for the twelfth day: all 12 requests (e1 10, e2 2) returned HTTP 502 or were blocked by Frames as `tool_unreliable_this_run`. 0 credits.

The **page scraper** (`mpp.firecrawl.post.v1-scrape`) still returns HTTP 404 on a free probe. Not called.

## Cluster and lead decisions (curation.json `clusterDecisions`)

`discover.py` found no theme cluster, so it planned no story searches. The leads below come from earlier deferrals, the hourly scout and a manual read of the sweep. Press was read as web search results outside Frames. No scout lead had status `confirmed`.

| Lead | Decision | Reason |
|---|---|---|
| k-pope-leo-max | deferred | New lead, found outside the clusters: Pope Leo XIV's chow chow puppy, Max. Press reported it on 2026-12-28 (inquirer.com, newsweek.com, ewtnnews.com, catholicworldreport.com; web search outside Frames). Coins naming the dog without a quarantine record: Pontifex Maximus (Max, DBnPns...) $2,002,676, a second Pontifex Maximus (Max, 3vpFiV...) $1,429,559 and Pope Leo XIV Dog on Flap (Max, 0x5dfd...) $209,528: three coins and $3,641,763 together (d1, d3, d4), over the coin and volume bars. The largest, Pope Leo XIV Dog on Pump.fun (6n4ev4..., $7,607,343), was quarantined on 2026-12-28 for an extreme 24h move and stays out. The first Pontifex Maximus had already fallen to a $1,519 market cap. Copies for the pope's horse and cat and an Official Pope Leo XIV coin do not name the dog. Not created because normalize.py requires a saved X post as a new narrative's signal and the search for one failed (e2:0, HTTP 502). No coin is shown to be linked to the pope or the Vatican. |
| k-春晚吉祥物 | deferred | Deferred since 2026-12-24, re-checked (d1, d3, e2). Four coins trade $910,696 together: 善绵绵 $870,257, 善美祥 $19,382, 美祥善 $17,837 and 三“羊”开泰 $3,220. Only 善绵绵 is above the $50,000 member bar. The press reports of 2026-12-17 and 2026-12-18 naming the mascots still stand, and a Bitrue article describes 善绵绵 as inspired by the mascot and not an official product (web search outside Frames). A new narrative needs a saved X post, and the search for one failed again (e2:1, HTTP 502). No coin is shown to be linked to CCTV. |
| k-羊年 | deferred | Re-checked (d1, d3). 羊了个羊 lost 96% in a day and trades $199,042 at a $30,435 market cap. The new 喜羊羊 (0xdcda..., $49,099) describes a sheep-themed community, not the year. The larger sheep coins that name 2027 stay quarantined or rejected. Judge with k-春晚吉祥物; reject if the gala coins fall under the bars. |
| k-gelephu-gmc | deferred | Re-checked (d1, d3). GMC on Four.meme trades $9,165 and Bhutanese on Flap $7,213, far under both bars. GMC on Flap ($689,086) stays quarantined. Kept open only because the change the reports describe takes effect on 2027-01-01; reject after that if nothing follows. |
| k-black-snape | deferred | Re-checked (d1). Black Snape (Snape, Pump.fun) fell to $1,076,458 from $1,526,930. Still one qualifying coin and three needed; Baby Hedwig stays quarantined and does not name the memes. |
| k-perpetual-futures | rejected | Re-checked (d3). The new Papertrade contract (0x7824...) collapsed to $43 of volume with $1 of liquidity from $2,789,688, and QUANTPERP trades $317,679 with no liquidity. No current source. |
| k-ai-inference | deferred | Re-checked (d1, d3); the AI inference market narrative is paused. Orbio.so trades $406,918, Inferon AI (not a member) $103,779 and Raeto $38,253: $548,950 together, back over the $500,000 bar. No current source could be read, so the story cannot be shown to be current, and all six slots are taken; at the cap a replacement needs both. |
| k-looksmaxing | rejected | Re-checked (d1, d3). looksmax.org is not in today's sweep and Looksmaxing King trades $112. The theme is gone. |
| k-2027 | rejected | Re-checked (d1). Three unquarantined coins name 2027: The Year of Memes (MEME2027) $1,279,480, a second Live Until 2027 (j1GFfd...) $149,043 and PROJECT 2027 (mNb8uR...) $106,204. They share only the coming year in their names, not a story, and a web search found no source on 2027-named coins. The larger Live Until 2027 ($18,779,594) stays quarantined. |
| k-claude | rejected | Found outside the clusters. The Claude Terminator (Claudinator, Pump.fun) trades $2,260,716 and Anthropig $1,247,931. One jokes about Claude, the other has no description; two coins, three needed, and no story names both. Copies of Claudinator on Solana and Robinhood Chain have no launchpad attribution (d4). No link to Anthropic is shown. |
| k-official-reserve | rejected | Re-checked (d1). 17 Pump.fun coins with official-sounding US reserve, trust or fund names are in the sweep; 15 carry a quarantine flag or record. The other 2 trade $601,794 together. No independent source describes a real event behind them. |
| k-through | rejected | Scout lead (status spotted), not a cluster today. Mollop ($2,295,483) and the other coins only share the word "through" in their descriptions; they tell no common story. |

## Member changes

- **Added:** GLORP (Pump.fun, 8qBhCN...) to Coins paired with tokenized stocks. Its description says "paired with SPCX" and "1% SPCX holder rewards".
- **Added:** Quinnie AI (QUINNIE, Pump.fun, BTRjU8...) to Post-quantum coins. Its description says it grades companies "on how ready they are for quantum computers".
- **Archived** (under $1,000 of 24h volume on two consecutive observations; membership stays open): Bunker PQC (BUNKER, Post-quantum coins): $1, then $4.
- **Removed, paused, resumed, retired:** none. 6 active narratives, 28 collected coins (27 yesterday).
- **Watch** (first window under $1,000): AppleSI $349. SpaceXSI (0x0f2e...), on yesterday's watch, is back above the threshold at $1,080.
- **Candidates:** 205 recorded: 143 rejected, 44 quarantined, 18 deferred.
- **dailyEvidence:** searches unchanged; 10 calls.

Both new coins' claims are their own and are not verified. Both were created today, so only a few hours of each fall in the chart window.

## Data vs 2026-12-29

**Anchors**
- **Financial:** 2026-12-30; the last complete UTC day is 2026-12-29.
- **Chart:** 2026-12-30 05:00 UTC. **Daily bars** end 2026-12-30 00:00 UTC.
- 168 token-days reconciled, largest relative gap 9.5e-10. 4,855 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours, 0 differing in five narratives. Post-quantum differs in 13; its membership changed today.

| Metric | 2026-12-30 run | 2026-12-29 run |
|---|---|---|
| Covered fee subtotal, 24h | $1,733,620 | $1,796,872 |
| Pump.fun fees, 24h | $1,003,236 | $968,459 |
| Flap fees, 24h | $555,331 | $635,646 |
| Indexed launches, 24h (14 venues) | 82,525 | 72,475 |
| Indexed completions, 24h (11 venues) | 2,555 | 3,021 |
| Creator earnings, 24h (16 venues) | $743,488 | $828,076 |
| Creator earnings, 30 days (16 venues) | $24,147,467 | $24,160,389 |

| Narrative | 24h volume (2026-12-29 run) | 30-day volume | Coins | Largest coin |
|---|---|---|---|---|
| Coins paired with tokenized stocks | $3,577,943 ($1,990,668) | $153,929,470 | 7 | STONK 88.0% |
| Post-quantum coins | $1,212,101 ($860,373) | $37,992,432 | 10 | QUINNIE 50.2% |
| Ni hao cat coins | $469,029 ($226,780) | $20,549,748 | 2 | mihao (Solana) 99.0% |
| Ansem pump-wallet selloff coins | $386,295 ($237,421) | $15,811,876 | 1 | ANSEM 100% |
| Zcash launchpad coins | $371,335 ($235,188) | $16,444,685 | 3 | ZCAT 67.8% |
| Super Intelligence coins | $343,488 ($352,723) | $31,263,029 | 5 | SI (Super Inu) 59.1% |

- **Post-quantum** rose only because of the coin added today: without Quinnie AI's $608,406 it traded $603,695, below yesterday.
- 30-day totals apply today's membership to past days.
- **Volume caveats shown:** none.
- **StonkFun** has published 2026-12-28 on DefiLlama but not 2026-12-29, so its windows are null (unknown, not zero) for the twentieth day. It is outside the subtotal, which is complete.
- **Financial revisions by the source:** StonkFun only, 20 days from 2026-12-08 to 2026-12-27: fees +$412,561, revenue +$249,985, supply side +$162,577 net.

## Story changes

No post or page was saved, so signals are unchanged. Notices and interpretations of all six narratives record today's failed checks and volumes. The two summaries with member changes were updated.

## Failures and refunds

- X search: 12 of 12 failed.
- DefiLlama: 56 of 57 delivered. Graphite's supply side (f3:0) was refunded as `negative_result` (all-zero series).
- d2 (token names) was refunded as `seller_error` by the cross-check, but its body is complete and was used at 0 credits.
- Every request was compared with the call actually sent (76 batches); none differed.
- d3 and d4 are extra Codex lookups for the leads (5 credits).

## Pump and FOMO panels

- **Planned and called:** 62 batches, 614 calls, for 28 collected and 114 other coins; 222 coins skipped for the job's 3,800-credit ceiling. plannedCredits 3,776; reservedByOtherBatchesCredits 1,040. Four agents ran them in parallel blocks, so strict global order was not kept. No batch was skipped for the budget.
- **Outcomes:** 508 delivered (117 of them empty) and 106 not delivered: 56 `seller_error`, 43 `cross_run_undelivered`, 5 `tool_charged_no_delivery_this_run` and 2 `negative_result`.
- `pump.coin` delivered 0 of 46 calls (thirteenth day). `fomo.token` delivered 36 of 96.
- **Billed:** 631 credits.

## Billed credits

**975 credits** over 76 unique run ids: 344 outside the panels (limit 1,200) and 631 for the panels. Budget 10,000; dailyCreditCeiling 5,000.

frames_get_usage showed 851,596 available at the start and 850,673 after the last call, a fall of 923, 52 less than the ledger sum; not traced (similar gaps on the last two days). The monthly allowance is 0; all credits used are purchased.

## Release

- Published **rel-20261230T065826Z-8502b892** (698 calls ingested, +4,263 observations, 60 revisions, 0 warnings).
- **Weekly editions:** 2026-W51 and 2026-W52 unchanged.
- **Changes feed:** 28 entries, 7 of them price changes (PQA +56%, SAPLING +32%, SpaceXSI +30%, QTAI +27%, ZCAT +25%, RESIST -24%, BBLX +23%). Zcash launchpad coins moved from rising to steady. The 60 restated values (all StonkFun) are recorded as corrections; originals are kept.
- **New article:** daily-2026-12-30. The other articles are unchanged.

## For the owner

- **Approve another X search route, or another accepted signal.** Twelve days without X search block every new narrative, and today that kept out a story that met the coin and volume bars with wide press coverage. `docs/data/providers.json` has no other X route.
- **The panel budget covers far more coins than are planned.** `docs/data/jobs.json` `framesPricing` still assumes the $0.005 minimum fee, so the planner reserved 3,776 credits for calls that cost 631 and skipped 222 coins. Not changed here: it alters how much the job buys.
- **`pump.coin` has delivered nothing for thirteen days.**
- **Rule question: does a quarantine for an extreme 24h move ever expire?** It keeps out the largest Pope Leo XIV Dog coin (6n4ev4..., $7,607,343) and Live Until 2027 ($18,779,594), neither flagged today.
- **AI inference market coins** are back over $500,000 ($548,950 with Inferon AI, which is not a member) but have no current source.

## Checks

Run with Node 24 on the committed tree before merging: `npx tsc --noEmit`, `npm run lint`, `tests/frames-data.test.mjs`, `npm test`, `npm run build`, `git diff --cached --check`, the smoke test, and a scan for credential-like text in raw files. The results are in the pull request, which is merged only if all of them pass.
