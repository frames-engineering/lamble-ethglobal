# LAMBLE daily refresh 2026-12-28 (run 20261228T065804Z)

Normalized with `--prior research/lamble/20261227T065817Z` (financial anchor 2026-12-27, earlier than today's).

## New narratives: none

The strongest lead is again **the 2027 CCTV gala mascots**. It now trades $1,439,962 across four coins and has press reports, but `normalize.py` requires a saved X post as a new narrative's signal, and neither source tool works:
- **X search** (`bazaar.twitter-use-x402atlas-com-search`): tenth day running. All 12 requests (e1 10, e2 2) returned HTTP 502 or were blocked by Frames as `tool_unreliable_this_run`. 0 credits.
- **Page scraper** (`mpp.firecrawl.post.v1-scrape`): a free probe still returns HTTP 404. Not called.

## Cluster and lead decisions (curation.json `clusterDecisions`)

`discover.py` found no theme cluster today, so it planned no story searches. The leads below come from earlier deferrals, the hourly scout and a manual read of the sweep. Press links and pqverify.xyz were read outside Frames.

| Lead | Decision | Reason |
|---|---|---|
| k-quantum (scout lead of 2026-12-27) | assigned to Post-quantum coins | Quantum Inu (量子狗, Flap), deferred yesterday when minutes old, trades $2,817,413 at a $215,637 market cap with no quarantine flag. Its description is "PQ verify" with a link to a launchpad that issues BNB Chain tokens with post-quantum signatures. That page does not list this coin among its examples; the claim is not verified. |
| k-sym-SI (scout lead, `spotted`) | rejected | Souper Inu coins share only the ticker SI. The two SI coins in today's sweep (Souper Inu $473,644, Synthetic Inu $661,194) have no description and do not name Super Intelligence. |
| k-春晚吉祥物 (2027 CCTV gala mascots) | deferred | $1,439,962 together, up from $546,487: 善绵绵 $716,171, 善美祥 $690,238 (new, names the gala and all three mascots), 美祥善 $24,049, 三“羊”开泰 $9,504. Press reports of 2026-12-17 name the mascots ([gmw.cn](https://m.gmw.cn/2026-12/17/content_1304596125.htm), [ifeng.com](https://tech.ifeng.com/c/8yw1wKwfT9Z), [stdaily.com](https://www.stdaily.com/web/gdxw/2026-12/17/content_631858.html)). Only the saved X post is missing. No coin is shown to be linked to CCTV. |
| k-gelephu-gmc (Bhutan's Gelephu Mindfulness City) | deferred | GMC on Four.meme $96,760 and Bhutanese $266,515: two coins, $363,275, under both bars. GMC on Flap stays quarantined. Kept open because the reported Binance change takes effect on 2027-01-01. |
| k-ai-inference | deferred | Down to $357,450 from $1,347,338 (INFR $197,912, ORBIO $134,024, RAETO $25,514). No current source and no free slot. |
| k-looksmaxing (new, outside the clusters) | deferred | looksmax.org (LOOKSMAX) $3,141,397 and Looksmaxing King (CLAVICULAR) $1,732,490. Two coins, three needed; no source explains today's volume. |
| k-black-snape (new, outside the clusters) | deferred | Black Snape $1,241,445, on the memes about HBO's Harry Potter casting ([cosmicbook.news](https://cosmicbook.news/harry-potter-black-snape-memes-backlash-x)). One qualifying coin; Baby Hedwig stays quarantined. |
| k-2027 (new, outside the clusters) | rejected | Two "Live Until 2027" coins; one is quarantined for an extreme 24h move and the other is an hour old. No source. |
| k-fly-market-making | rejected | FMM trades $0 on Meteora DBC and $14,596 on Pump.fun. |
| k-official-reserve | rejected | Most carry a quarantine flag. The five others (NOAF, ABR, GOF, two FCR) trade $767,781, but each brand names an invented fund and no independent source describes a real event. |
| k-羊年 (2027 Goat year) | rejected | One unquarantined coin names the year ($45,715). |

No scout lead had status `confirmed`.

## Member changes

- **Added to Post-quantum coins:** Quantum Inu (量子狗, Flap, 0x19fe...), created 2026-12-27 06:43 UTC.
- **Archived** (under $1,000 of 24h volume on two consecutive observations; memberships stay open): SpaceMoon (SPACEMOON, tokenized stocks): $427, then $976. Zcash Shielded Assets (Stamp, Zcash launchpads): $297, then $648.
- **Removed, paused, resumed, retired:** none. 6 active narratives, 28 collected coins (29 yesterday).
- **Removal watch** (first window under $1,000): AppleSI $471, QSOLC $44.
- **Candidates:** 195 recorded: 144 rejected, 41 quarantined, 10 deferred.
- **dailyEvidence:** searches unchanged; 10 calls.

## Data vs 2026-12-27

**Anchors**
- **Financial:** 2026-12-28; the last complete UTC day is 2026-12-27.
- **Chart:** 2026-12-28 05:00 UTC. **Daily bars** end 2026-12-28 00:00 UTC.
- 168 token-days reconciled, largest relative gap 9.5e-10. 4,763 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours, 0 differing in four narratives. Tokenized stocks (120) and Zcash (82) differ; each lost an archived member today.

| Metric | 2026-12-28 run | 2026-12-27 run |
|---|---|---|
| Covered fee subtotal, 24h | $1,826,201 | $1,690,325 |
| Pump.fun fees, 24h | $903,572 | $1,007,271 |
| Flap fees, 24h | $701,078 | $537,000 |
| Indexed launches, 24h (14 venues) | 70,114 | 69,530 |
| Indexed completions, 24h (11 venues) | 2,950 | 2,690 |
| Creator earnings, 24h (16 venues) | $926,995 | $747,235 |
| Creator earnings, 30 days (16 venues) | $24,141,008 | $24,152,396 |

| Narrative | 24h volume (2026-12-27 run) | 30-day volume | Coins | Largest coin |
|---|---|---|---|---|
| Post-quantum coins | $4,010,566 ($533,409) | $40,859,021 | 11 | 量子狗 73.8% |
| Coins paired with tokenized stocks | $1,220,182 ($1,396,871) | $150,803,391 | 6 | STONK 88.0% |
| Super Intelligence coins | $302,904 ($284,094) | $33,530,251 | 5 | SI (Super Inu) 56.0% |
| Zcash launchpad coins | $282,595 ($418,469) | $16,255,892 | 3 | ZCAT 56.8% |
| Ni hao cat coins | $262,850 ($279,010) | $22,780,000 | 2 | mihao (Solana) 95.4% |
| Ansem pump-wallet selloff coins | $241,163 ($227,416) | $16,592,723 | 1 | ANSEM 100% |

- **Post-quantum** rose mainly because Quantum Inu joined; it carries $2,958,002 of the 24h volume.
- 30-day totals apply today's membership to past days.
- **Volume caveat shown (new), on Post-quantum coins:** "Quantum Inu, Bunker PQC traded over 10× their market cap in 24h (86% of this volume); it may include wash or bot trading."
- **StonkFun** has published 2026-12-26 on DefiLlama but not 2026-12-27, so its windows are null (unknown, not zero) for the eighteenth day. It is outside the subtotal, which is complete.
- **Financial revisions:** none.

## Story changes

No post or page was saved, so signals are unchanged. Notices and interpretations of all six narratives record today's failed checks and volumes. The Post-quantum, tokenized-stocks and Zcash summaries record today's member changes.

## Failures and refunds

- X search: 12 of 12 failed.
- DefiLlama: 57 of 57 delivered.
- Every request was compared with the call actually sent (75 sends, 75 batches); none differed.
- d3 is an extra Codex lookup for the leads (7 credits).

## Pump and FOMO panels

- **Planned and called:** 62 batches, 614 calls, for 28 collected and 114 other coins; 220 coins skipped for the job's 3,800-credit ceiling. plannedCredits 3,776; reservedByOtherBatchesCredits 1,010 (before d3). Six agents ran them in parallel blocks, so strict global order was not kept. No batch was skipped for the budget.
- **Outcomes:** 507 delivered (116 of them empty) and 107 not delivered: 55 `seller_error`, 46 `cross_run_undelivered`, 3 `negative_result` and 3 `tool_charged_no_delivery_this_run`.
- `pump.coin` delivered 0 of 46 calls (eleventh day). `fomo.token` delivered 35 of 96: 32 of 32 on Solana, 3 of 64 on BNB Chain, Base and Robinhood Chain.
- **Billed:** 3,165 credits.

## Billed credits

**3,864 credits** over 75 unique run ids: 699 outside the panels (limit 1,200) and 3,165 for the panels. Budget 10,000; dailyCreditCeiling 5,000. The monthly allowance is 0; all credits used are purchased.

frames_get_usage showed 863,204 available at the start and 859,393 at the end. The balance fell by 3,811, 53 less than the ledger sum; not traced (similar gaps were reported on earlier days).

## Release

- Published **rel-20261228T065804Z-14aa15f5** (696 calls ingested, +4,370 observations, 0 revisions, 0 warnings).
- **Weekly edition 2026-W52** is frozen (revision 1, complete).
- **Changes feed:** 21 entries, 4 of them price changes.
- **New articles:** daily-2026-12-28 and state-of-the-trenches-2026-w52. Two deep dives, coin-otc-solana-mukldt-2026-w53 and narrative-zcash-launchpads-2026-w53, are `pending-review`: production hides them until a named reviewer signs off. The Zcash one lists four members because it includes the archived Stamp.

## For the owner

- **Approve another X search route.** Ten days without one now blocks a $1.4M narrative. A free catalog search today found `native.crawl4ai.tools-x-search` ($0.00065 a call, 84% delivered over 1,324 samples, accepts `from:` queries). It is not in `docs/data/providers.json`, whose policy bars jobs from calling merely discovered tools, so it was not called; it also needs an adapter, because `normalize.py` reads the current tool's post format. For pages, `native.crawl4ai.tools-scrape` ($0.00038, 95% over 92 samples) is the matching option.
- **Check the Quantum Inu call.** It meets the member bar and is unflagged, but its only link to the story is a "PQ verify" URL, and it now carries 73.8% of its narrative under a wash-trading caveat.
- **`pump.coin` has delivered nothing for eleven days.** The failed calls cost nothing, but their planned cost takes room from other coins under the 3,800-credit ceiling.
- **`discover.py` reads only Latin letters,** so it cannot cluster the gala coins.
- **Rule questions, still open:** does a quarantine for an extreme 24h move ever expire (GMC, Baby Hedwig, HELP)? May a pool pairing alone make a coin a member (GPRO, CUHZfD...)?

## Checks

Passed on this tree with Node 24: `npx tsc --noEmit`, `npm run lint`, `tests/frames-data.test.mjs` (12 of 12), `npm test` (148 of 148), `npm run build`, `git diff --cached --check`, the smoke test, and no credential-like text in raw files.
