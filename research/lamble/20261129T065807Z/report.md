# LAMBLE daily refresh 2026-11-29 (run 20261129T065807Z)

Prior run for comparison: 20261128T065844Z (`--prior`). Its financial anchor is earlier, so no `--prior-narrative` was needed.

## Narratives

**New narratives: none.** No story met `narrativeRules.newNarrative` (three coins whose metadata names the story, $500K+ combined 24h volume, an independent source). discover.py reported no theme clusters.

**Resumed: Super Intelligence coins** (paused since 2026-11-15).
- **Volume:** TeslaSI (Flap, 0xa17df9...) traded $850,565 in the d3:0 snapshot, after $189,201 a day earlier, and its price rose 131%. Across its seven unarchived members the narrative had about $1.08M, against $251,930 for the weakest active narrative (GTA 6).
- **Story is current:** posts of 2026-11-23 to 2026-11-29 (e2:5) discuss SpaceX's "Super Intelligence" business, which they say reached $7.6B in a quarter, and its Starmind compute satellites. One post imagines SpaceX becoming SpaceXSI. These are posts, not verified figures.
- **Defining sources unchanged:** Fox News 2026-09-29, @WhiteHouse 2026-10-04, Watcher.Guru 2026-10-04.
- **New signals:** @randgroup (2026-11-27), @TradeSetGo_com (2026-11-26) and @MostBay (2026-11-25).

**Paused: GTA 6 launch coins.** This is a cap replacement.
- It was the lowest of the six narratives: $251,930 across 19 coins in the d1:3 snapshot, down from $664,232.
- Its story is not gone: e2:0 returned GTA VI posts of 2026-11-22 to 2026-11-29. Memberships stay open.

**Cluster and lead decisions** (curation.json `clusterDecisions`):

| Lead | Decision | Reason |
|---|---|---|
| k-si | assigned → n-super-intelligence | TeslaSI, SpaceXSI (0x0f2e...) and Super Inu carry Super Intelligence metadata, and e2:5 shows the story is current. super intelligence satellites (SIS, $1.93M) is quarantined for a 56.5x 24h move. KarenBench ("for AI/SI") does not name the story. |
| k-sym-NELSON (scout, confirmed) | rejected | Only one nelson coin is live: ChMSoi..., $2,830,571 at an $83,886 cap. The MeteoraDBC copies (C5hymA..., 91mhcH...) are at $0 liquidity after falls of 99.99% (d3:0). No $walter coin is above $20K. The posts argue over which deploy is the original, and the e2:6 search failed. |
| k-deployed (scout, deferred) | rejected | The shared word comes from tracker boilerplate in coin descriptions, not from a story. |
| k-baboon (deferred 2026-11-28) | rejected | Zhaki has dropped out of the sweep. BABOON ($204,689) is the only baboon coin left above the member bar. |
| k-oil-reserve (deferred 2026-11-28) | rejected | Most of the coins are still flagged. The unflagged fund/reserve coins name no common event, and two runs found no source for a shared story. |

**Candidates:** 193 recorded in curation.json, 170 rejected and 23 quarantined.
- **Rejected single coins:** Papertrade ($35.2M at the $10.2M Clanker cap, the same pattern as OpenAI and Claude), Artcoin, Fortnite 2, KarenBench, MemeGuys and the QQ-group SpaceXSI on Flap.
- **Quarantined:** SIS, UBR, USOI, UGOS, ABR, EXEN and others.

## Member changes

**Added:**
- SpaceX Super Intelligence (SpaceXSI, Flap, BNB Chain, `0x0f2e80fdb44efd6c91936a6e9f90b7bc4d007777`, pool `0x2b8cea...`).
  - Its metadata names SpaceXSI and TeslaSI (d2:0).
  - The pool opened 2026-10-27, so it predates today's posts.
  - Its price rose 34.4x over 24h, under the 50x quarantine ratio.
- Resumed with Super Intelligence (memberships were already open): TeslaSI, Super Inu (SI), SI (Pump.fun), Superintelligence Owl, SpaceX Inu (SI, Flap), SpaceXSI (Flap, 0xb155...) and AppleSI.

**Archived** (under $1,000 on two consecutive observations; memberships stay open):
- The Black Bull copy (ANSEM, DD23R2...): $764 then $50.
- GTAVI (D7ZkNH...): $935 then $137.
- GTAVI (ERiM8N...): $769 then $668.
- Founder (AAb2Jk...): $31 then $8.

**Removed or retired:** none.

**Totals:** 6 active narratives, 21 collected pools:
- Super Intelligence 8
- stock-paired 5
- ni hao cat 2
- SpaceX 2
- Ansem 2
- 4chan 2

## Data vs 2026-11-28

**Anchors:**
- Financial: 2026-11-29 (last complete UTC day 2026-11-28).
- Chart: 2026-11-29 05:00 UTC.
- Daily bars end 2026-11-29 00:00 UTC. 126 token-days were reconciled; the largest relative gap was 6.2e-10.

**Headline numbers** (2026-11-28 in brackets):
- **Covered fee subtotal:** $1,808,047 ($2,105,258).
- **Pump.fun fees:** $1,063,689 ($1,197,355).
- **Indexed, 24h:** 47,339 launches (53,970) and 2,368 completions (2,042), from 14 creation venues and 11 completion venues.
- **Creator earnings** (DefiLlama supply-side revenue, 16 venues): 24h $841,208 ($959,008); 30-day $30,668,850 ($31,590,021).
- **Financial revisions:** none.
- **Delivery disputes:** 3, all refunded and each retained as a validated body:
  - f2:7, bonk.fun dailySupplySideRevenue, seller_error.
  - f2:8, Graphite dailyFees, seller_error.
  - f6:6, foci dailySupplySideRevenue, negative_result.
  - In each case the cross-check flagged chart rows that run into the future.

| Narrative | Coins | 24h (chart window) | 2026-11-28 | Change | 30-day |
|---|---|---|---|---|---|
| Super Intelligence coins | 8 | $1,627,666 | paused | — | $25,827,974 |
| Ni hao cat coins | 2 | $1,359,124 | $3,920,721 | −65.3% | $234,560,707 |
| Coins paired with tokenized stocks | 5 | $1,046,319 | $1,749,891 | −40.2% | $298,325,590 |
| SpaceX share-gift coins | 2 | $946,827 | $3,407,257 | −72.2% | $11,105,500 |
| Ansem pump-wallet selloff coins | 2 (3) | $790,005 | $684,737 | +15.5% | $91,866,410 |
| 4chan Zoo meme coins | 2 (3) | $785,542 | $1,125,953 | −30.2% | $27,112,900 |

GTA 6 launch coins are paused. Their last window was $664,232 on 2026-11-28.

**Volume caveats:** none today. No collected coin is over 10x turnover. Yesterday's ni hao cat (BNB Chain) and SpaceX (Pump.fun) caveats are gone: those coins are now at 3.9x and ~0x turnover.

**SpaceX share-gift coins rest on one trading coin.** SpaceXCoin on Pump.fun traded $1 at a $1,576 cap. If it stays under $1,000 tomorrow it will be archived.

## Story changes
- **Super Intelligence (e2:5):** new current posts about SpaceX's Super Intelligence business, and a new summary. See above.
- **Ni hao cat (e1:1):** a 2026-11-28 post compares $mihao with Popcat. Nothing official.
- **Stock-paired (e1:3):** posts of 2026-11-25 and 2026-11-26 describe Basket as a Raydium LaunchLab launchpad pairing coins with tokenized stocks. A Gate post notes it is not an official Raydium product.
- **SpaceX, Ansem, 4chan Zoo:** their searches failed (HTTP 502) in e1 and on the one retry in e2. The notices say so.
- **Ansem summary:** updated for the archived copy.

## Failures, refunds and billing

**Failures and refunds outside the panels:**
- **X search:**
  - e1: 5 of 7 searches returned seller_error (HTTP 502) and were refunded: GTA, SpaceX, Ansem, 4chan and memecoin meta.
  - e2: 7 of 10 failed the same way: the SpaceX, Ansem and 4chan retries, plus $nelson $walter, $Artcoin, $KarenBench and Fortnite 2.
  - e2 delivered the GTA retry, memecoin meta and the Super Intelligence search.
- **DefiLlama:** f2:7, f2:8 and f6:6 were refunded (see the disputes above).
- **Codex:** accepted the OHLC fields in c1 and c2, with no GraphQL errors and no amount_exceeds_cap.

**Pump/FOMO panels:** all 62 planned batches (p1–p62, 617 calls) were called once each and saved, with 62 distinct run ids. None were skipped for the budget.
- **Plan:** 21 collected coins and 121 others; 186 coins were left out by the ceiling. plannedCredits 3,795; reservedByOtherBatchesCredits 1,200.
- **FOMO was down all day:** 0 of 421 calls delivered, all refunded seller_error ("No upstream session available; honour Retry-After or pass stale=1").
  - p19–p32 were held about 25 minutes for a recovery that did not come.
  - The other agents' reports that FOMO had come back were wrong.
- **Pump:** 110 of 196 calls delivered. 44 coin-mint calls were skipped at $0 as cross_run_undelivered; Frames still has that tool benched.
- **Outcomes across all 617 calls:**
  - 89 delivered
  - 19 delivered with caveats
  - 2 delivered empty
  - 459 seller_error
  - 4 negative_result
  - 44 skipped
- Panels billed **701 credits**.

**Billed credits** (sum of billing.charged_credits over 75 unique run ids): **1,416** of the 10,000 budget, within the 5,000 dailyCreditCeiling.
- 715 outside the panels: f 583, c 44, d 33, e 55.
- 701 for the panels.
- frames_get_usage: 15,386 available at the start and 13,977 after (monthly allowance 0, purchased 13,977). The 1,409 drop is 7 less than the billed sum.

## Release
- rel-20261129T065807Z-bcdbae68 was published. This run's ingest added +9,777 observations and 0 revisions.
- Research: daily-2026-11-29 was written. coin-otc-solana-mukldt-2026-w48 and narrative-gta-6-dacity-coin-2026-w48 were pinned. state-of-the-trenches-2026-w47 is unchanged.
- No new weekly edition (Sunday).

## For the owner
- **FOMO panels returned nothing today.** The panels for BNB Chain, Base and Robinhood coins are missing for 2026-11-29. If the outage persists, the planner keeps spending its call slots on refunds (cost $0, but no data).
- **X search failed again** (12 of 17 calls today; also on 2026-11-26 and 2026-11-28). Consider approving a second X search provider in `providers.json`.
- **SpaceX share-gift coins may fall to one coin tomorrow.** There is still no minimum constituent count for an existing narrative.
- **Super Intelligence was resumed on a strong single-coin revival.** TeslaSI carries 51% of its volume. Its story posts are about SpaceX's business, not the coins.
- **The Clanker-cap pattern repeated a third day:** Papertrade, $35.2M of volume at the $10.2M cap.
