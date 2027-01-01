# LAMBLE daily refresh 2027-01-01 (run 20270101T065817Z)

Normalized with `--prior research/lamble/20261231T065851Z` (financial anchor 2026-12-31, earlier than today's).

## New narratives: none

No lead could be created today, because `normalize.py` requires a saved X post as a new narrative's signal and **X search** (`bazaar.twitter-use-x402atlas-com-search`) is down for the fourteenth day. All 11 requests (e1 10, e2 1) returned HTTP 502 or were blocked by Frames as `tool_unreliable_this_run`, at 0 credits. The **page scraper** (`mpp.firecrawl.post.v1-scrape`) still returns HTTP 404 on a free probe and was not called.

- **Rattle coins** are the one lead that meets the coin and volume bars and has press coverage: three Pump.fun coins, $667,386 together, down from $2,831,017.
- **Self-replicating AI coins** are the largest new lead at $12,110,909, but no independent source was found.
- **Druk coins** are new since 2026-12-31 at $2,347,334 with two related coins; nothing found explains them.

## Cluster and lead decisions (curation.json `clusterDecisions`)

`discover.py` found one theme cluster (k-earn). The other leads come from earlier deferrals and a manual read of the sweep. Press was read as web search results outside Frames. No scout lead had status `confirmed`.

| Lead | Decision | Reason |
|---|---|---|
| k-earn | rejected | Today's only cluster (d1). Orbio.so ($1,332,194), Kintara ($400,058) and Raeto ($36,016) share only the word "earn": two sell AI inference credits and one is a game. Orbio.so and Raeto are judged under k-ai-inference. The X search failed (e2:0). |
| k-rattle | deferred | Re-checked (d1, d3). The three Pump.fun coins that name Rattle, Anthropic's language for verified code released on 2026-12-17, still clear both bars: rat-sdk $452,380, Rattle Client $139,001 and Rattlesnake $76,005, $667,386 together, down from $2,831,017. The press coverage still stands (thenewstack.io, analyticsindiamag.com, cryptobriefing.com; web search outside Frames), and none of it mentions Solana or a coin. Not created because normalize.py requires a saved X post as a new narrative's signal and X search is down (e1, e2). No coin is shown to be linked to Anthropic. |
| k-春晚吉祥物 | deferred | Re-checked (d1, d3). Four coins trade $794,775 together: 善绵绵 $761,526, 美祥善 $26,267, 善美祥 $6,745 and 三“羊”开泰 $237. Only 善绵绵 is above the $50,000 volume bar. Press reports of 2026-12-17 naming the CCTV gala mascots 美绵绵, 祥绵绵 and 善绵绵 still stand (m.gmw.cn, tech.ifeng.com; web search outside Frames). A new narrative needs a saved X post and X search is down. No coin is shown to be linked to CCTV. |
| k-羊年 | deferred | Re-checked (d1, d3). Four goat-year coins without a quarantine record trade $640,683 together: 大风起兮云飞扬 (飞羊🔥🔥🔥) $329,644, a new 三羊开泰 (0x31a2...) $296,404, whose description names the goat year, 火羊 (丁未) $10,581 and an older 三羊开泰 (0x9f64...) $4,054. Only two are above the $50,000 volume bar. The larger 飞羊 and 火羊 on Flap stay quarantined. No saved source. Judge with k-春晚吉祥物. |
| k-druk | deferred | New lead, found outside the clusters and replacing k-gelephu-gmc: coins named after Druk, Bhutan's thunder dragon. The Thunder Dragon (Druk, Flap) $1,373,667 and Druk (雷龙, Flap) $965,228 opened pools within minutes of each other at about 14:16 and 14:22 UTC on 2026-12-31 (d1, d3, d4). Their metadata names the dragon, not Bhutan or Gelephu. With GMC on Four.meme ($3,805) and Bhutanese ($4,634) the group trades $2,347,334. The Flap Druk coin passed the 50x daily-move limit by the d3 lookup, minutes after the sweep. A third Druk coin on BNB Chain (0x61c9..., $3,582,943) has no covered launchpad. Two web searches found no report that explains the launches, and X search is down. |
| k-gelephu-gmc | rejected | Re-checked (d1, d3) on the date it was waiting for. Web search found no Gelephu announcement for 2027-01-01. GMC on Four.meme trades $3,805 and Bhutanese $4,634; GMC on Flap stays quarantined. The new Druk coins are followed under k-druk. |
| k-self-replicating | deferred | New lead, found outside the clusters: coins about AI that copies or improves itself. self-replicating faucet $6,763,323, Self-Improving Replicator (SIR) $3,603,135 and Agent-4 $1,744,451, whose description says it "is out on sir" (d1, d2), $12,110,909 together on Pump.fun. Volume is 46, 4 and 13 times their market caps. Only Agent-4's metadata ties it to another of the coins, and two web searches found no independent source for the story; X search is down. |
| k-ai-inference | deferred | Re-checked (d1, d3); the AI inference market narrative is paused. Orbio.so rose to $1,332,194 from $299,043; Raeto trades $36,016 and Inferon AI $32,751, $1,400,961 together. That is above the $500,000 bar and above the two smallest active narratives, but one coin carries 95% of it and no current source could be read to show the story is live (X search and the page scraper are down), which replacing a narrative at the cap requires. |
| k-2027 | rejected | Re-checked (d1). 6 PROJECT 2027 or P27 coins on Pump.fun are in the sweep; 5 are quarantined. 1 carries no flag ($568,064); three are needed. No source describes a Project 2027 behind them. |
| k-official-reserve | rejected | Re-checked (d1). 18 Solana coins with official-sounding reserve, federal or oil-fund names are in the sweep; 15 carry a quarantine flag or record. The other 3 trade $884,182 together. No independent source describes a real event behind them. |

## Member changes

- **Archived** (under $1,000 of 24h volume on two consecutive observations; membership stays open): Super Cat (SC, Coins paired with tokenized stocks): $715, then $617.
- **Added, removed, paused, resumed, retired:** none. 6 active narratives, 26 collected coins (27 yesterday).
- **Watch** (first window under $1,000): SpaceXSI (0x0f2e...) $638 and mihao on BNB Chain $916. Quantum Pepe (QEPE) recovered to $1,429.
- **Not added:** leanboy ($LEANBOY, $7,971,163) describes a signer with post-quantum signatures, which fits Post-quantum coins, but it carries the extreme-24h-move flag.
- **Candidates:** 204 recorded: 140 rejected, 43 quarantined, 21 deferred.
- **dailyEvidence:** unchanged; 10 calls.

## Data vs 2026-12-31

**Anchors**
- **Financial:** 2027-01-01; the last complete UTC day is 2026-12-31.
- **Chart:** 2027-01-01 05:00 UTC. **Daily bars** end 2027-01-01 00:00 UTC.
- 156 token-days reconciled, largest relative gap 9.5e-10. 4,700 OHLC bars checked.

| Metric | 2027-01-01 run | 2026-12-31 run |
|---|---|---|
| Covered fee subtotal, 24h | $1,748,821 | $1,823,836 |
| Pump.fun fees, 24h | $1,071,972 | $1,128,639 |
| Flap fees, 24h | $534,762 | $545,442 |
| Indexed launches, 24h (14 venues) | 91,710 | 98,730 |
| Indexed completions, 24h (11 venues) | 2,140 | 2,450 |
| Creator earnings, 24h (16 venues) | $630,624 | $690,455 |
| Creator earnings, 30 days (16 venues) | $23,578,011 | $23,883,124 |

| Narrative | 24h volume (2026-12-31 run) | 30-day volume | Coins | Largest coin |
|---|---|---|---|---|
| Coins paired with tokenized stocks | $2,766,529 ($4,948,776) | $139,771,015 | 6 | STONK 94.9% |
| Zcash launchpad coins | $1,852,596 ($1,301,653) | $18,522,477 | 3 | ZCAT 91.5% |
| Ansem pump-wallet selloff coins | $1,735,350 ($606,638) | $16,477,458 | 1 | ANSEM 100% |
| Super Intelligence coins | $357,403 ($418,369) | $28,770,545 | 4 | SI (Super Inu) 73.0% |
| Ni hao cat coins | $354,653 ($340,898) | $18,153,144 | 2 | mihao (Solana) 99.7% |
| Post-quantum coins | $267,618 ($770,996) | $38,979,652 | 10 | PQA 22.5% |

- **Ansem pump-wallet selloff coins** rose 186.1%. No source could be read to explain it.
- **Quinnie AI (QUINNIE)**, added on 2026-12-30, lost 98% of its price since the last release, and its 24h volume fell from $362,173 to $34,941.
- 30-day totals apply today's membership to past days.
- **Volume caveats shown:** one, on Post-quantum coins: Quinnie AI traded over 10x its market cap in 24h (13% of the narrative's volume).
- **StonkFun** has published 2026-12-30 on DefiLlama but not 2026-12-31, so its windows are null (unknown, not zero) for the twenty-second day. It is outside the subtotal, which is complete.
- **Financial revisions by the source:** DefiLlama restated 1,177 daily values for BONK.fun (388 fees, 394 revenue, 395 supply side) for 2025-08-11 to 2026-09-14. BONK.fun is outside the subtotal. The original values are kept.

## Story changes

No post or page was saved, so signals are unchanged. Notices and interpretations of all six narratives record today's failed checks and volumes. The summary of Coins paired with tokenized stocks records the archived coin.

## Failures and refunds

- X search: 11 of 11 failed.
- DefiLlama: 56 of 57 delivered. The supply side of Binance Alpha (f4:2) was refunded as `negative_result` (all-zero series).
- Every request file was compared with the call actually sent (76 batches); none differed.
- d3 and d4 are extra Codex lookups for the leads (5 credits).

## Pump and FOMO panels

- **Planned and called:** 62 batches, 614 calls, for 26 collected and 116 other coins; 222 coins skipped for the job's 3,800-credit ceiling. plannedCredits 3,776; reservedByOtherBatchesCredits 1,100. Six agents ran them in parallel blocks, so strict global order was not kept. No planned batch was skipped.
- **Outcomes:** 509 delivered (115 of them empty) and 105 not delivered: 55 `seller_error`, 46 `cross_run_undelivered`, 2 `negative_result` and 2 `tool_charged_no_delivery_this_run`.
- `pump.coin` delivered 0 of 46 calls (fifteenth day). `fomo.token` delivered 37 of 96.
- **Billed:** 632 credits.

## Billed credits

**978 credits** over 76 unique run ids: 346 outside the panels (limit 1,200) and 632 for the panels. Budget 10,000; dailyCreditCeiling 5,000.

frames_get_usage showed 848,245 available credits at the start and 847,320 after the last call, a fall of 925, 53 less than the ledger sum; not traced (the same gap as yesterday). The monthly allowance is 0; all credits used are purchased.

## Release

- Published **rel-20270101T065817Z-7c17aaa5** (697 calls ingested, +5,312 observations, 1,177 revisions, 0 warnings).
- **Weekly editions:** 2026-W51 and 2026-W52 unchanged.
- **Changes feed:** 22 entries, 3 of them price changes (QUINNIE -98%, 量子狗 -30%, SNARKS -25%). Trend labels: Zcash launchpad coins and Ansem pump-wallet selloff coins moved from fading to steady, Ni hao cat coins from steady to fading.
- **New article:** daily-2027-01-01. The W52 article is unchanged.

## For the owner

- **Approve another X search route, or another accepted signal.** Fourteen days without X search block every new narrative. Today's free catalog search lists `native.crawl4ai.tools-x-search` ($0.00065 a call, 89% delivered over 4,080 samples), `native.best.x-search-posts` and `native.best.x-user-posts`. None was called: `docs/data/providers.json` has not onboarded them, and `normalize.py` reads the current tool's post format.
- **Resume AI inference coins?** Orbio.so rose to $1,332,194, which puts the paused narrative ($1,400,961) above the three smallest active ones. It stays paused because one coin carries 95% of it and no current source could be read.
- **Quinnie AI** met the member bar on 2026-12-30 and lost 98% two days later. The bar has no minimum age, so hours-old coins can join.
- **The panel budget covers far more coins than are planned.** `docs/data/jobs.json` `framesPricing` still assumes the $0.005 minimum fee, so the planner reserved 3,776 credits for calls that cost 632 and skipped 222 coins.
- **`pump.coin` has delivered nothing for fifteen days.**

## Checks

Run with Node 24 before merging: `npx tsc --noEmit`, `npm run lint`, `tests/frames-data.test.mjs`, `npm test`, `npm run build`, `git diff --cached --check`, the smoke test, and a scan for credential-like text in raw files. The results are in the pull request, which is merged only if all of them pass.
