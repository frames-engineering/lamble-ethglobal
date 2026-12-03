# LAMBLE daily refresh 2026-12-03 (run 20261203T065923Z)

Prior run for comparison: 20261202T065746Z (`--prior`). Its financial anchor (2026-12-01) is earlier than today's, so no `--prior-narrative` was needed.

**Story checks were not possible today.**
- **X search:** the only validated X search route (`bazaar.twitter-use-x402atlas-com-search`) failed on every call:
  - e1 (7 searches): three HTTP 502s and one negative result (Basket, no posts), all refunded. Frames then marked the tool `tool_unreliable_this_run` and skipped the other three.
  - e2 (the 3 cluster story searches): one gateway timeout (HTTP 504), not billed; the other two skipped.
  - e3 (one retry of the six unanswered e1 searches plus four follow-ups): one timeout, not billed; nine skipped.
  - Nothing was retried after e3.
- **Unconfirmed authorizations:** Frames reports that the seller may still collect $0.005 for each of the two timed-out calls (e2:0, e3:0). Frames has not billed them.
- **Page scrapes:** both Google News RSS scrapes (e4) returned Not Found and were refunded. Frames then benched Firecrawl (`cross_run_undelivered`), so e5 (pqc.market, CoinDesk RSS) did not run, at $0.
- No new posts or pages were read today. Every narrative's story status says so and carries the last reading forward.

## New narratives (0)

None was created. No lead had an independent source today, and no fetch route was available to look for one.

## Cluster and lead decisions (curation.json `clusterDecisions`)

discover.py reported 3 theme clusters. The hourly scout had 2 confirmed leads (k-sym-TERMINUS, k-quantum) and 1 deferred lead (k-sym-PQC).

| Lead | Decision | Reason |
|---|---|---|
| k-quantum (cluster; scout confirmed) | **deferred** | See below. |
| k-sym-PQC (scout deferred) | deferred | Same story as k-quantum. The Post-Quantum Cat copies on Pump.fun 4ZKxbt... ($41,941 cap) and MeteoraDBC Fov3fA... ($94,337 cap) are under the $100K member bar (d3:0). Only kQ7vLo... qualifies. |
| k-sym-TERMINUS (scout confirmed) | rejected | Posts say Musk named the first Mars city Terminus; the reply itself is unverified. Only one TERMINUSCOIN clears the member bar: StonkFun 6aPXEr..., $2.03M at a $243K cap. The MeteoraDBC copy (6DeFUz...) fell 95% to a $3,099 cap, and the Flap copy is at $39,739 (d3:0). Marscoin (MARS, $1.82M) only shares the word Mars. The follow-ups (e3:6, e3:7) did not deliver. |
| k-safe (cluster) | rejected | "Ur btc is safe" (Flap, $89,786 cap, under the bar), SAFE (MeteoraDBC, empty description) and QuStream share only the word "safe". |
| k-sym-SFC (cluster) | rejected | Three Safecoin copies on Bonk and MeteoraDBC, under an hour old, with empty descriptions and $620,993 combined. One is under the cap bar. No source names a story, and the $SFC search (e2:2) did not deliver. |

**Why k-quantum was deferred:**
- **Size and volume bar met:** five coins with quantum or post-quantum metadata clear the member bar, about $5.1M combined (d1, d3:0):

| Coin | Launchpad | Age | 24h volume | Market cap |
|---|---|---|---|---|
| Post-Quantum Cat (PQC), kQ7vLo... | Pump.fun | created 2026-12-03 03:56 UTC | $2.15M | $223K |
| pqc.market (PQC), 7K52aY... | Pump.fun | about 56 days old | $1.22M | $300K |
| Quantum Inu (QI), 8TiMkg... | Pump.fun | about 55 days old | $1.21M | $485K |
| Quantum Inu (QI), 8oUGzC... | MeteoraDBC | under an hour old | $247K | $326K |
| QuStream (QST) | Pump.fun | years old | $298K | $3.35M |

- **Bar not met: no independent source.** The scout's posts tie the coins to post-quantum security talk and comments attributed to Solana co-founder Toly, but they are promoter posts.
- **Caveats for a future narrative:**
  - Three of the five coins predate the story by about two months, so they did not launch on it.
  - Post-Quantum Cat describes itself as a Payday "Cash Payback" basket coin.
- **Re-check next run.**

## Narrative changes

**Archived:** FORTNITE INFINITE on MeteoraDBC (FA4cXQ..., Fortnite Infinite coins).
- It traded $0 over the 2026-12-02 chart window and $0 in today's snapshot (d1:3). That is two observations under the $1,000 removal threshold.
- Collection stops and the membership stays open.

**Not archived:** BuffettCoin on MeteoraDBC (B7vhiA...).
- discover.py suggested archiving it. Its listed pool shows $0, but it was created after yesterday's window. Its all-pool bars carry $1,161,755 in today's window.

**Retired, paused or resumed:** none. SpaceX share-gift coins stay paused.
- SpaceXCoin on Flap had $277,222 in d1.
- The weakest active narrative, Ansem, had $611,099.

**Added:** none.
- **Warren BUFFett (BUFF, Pump.fun, ByumUQ...):** created after the Buffett news. Its cap was $130,965 in d1 but $81,682 in d3:0, under the $100K member bar.

**Candidates:** 190 recorded. 164 rejected, 18 quarantined, 5 deferred (the quantum coins), 2 archived (SpaceXCoin, GTA6CAT) and 1 removed (KNOTS).

**Totals:** 6 active narratives and 23 collected pools.
- Super Intelligence: 7
- Stock-paired: 5
- Warren Buffett: 5
- Fortnite Infinite: 2
- Ni hao cat: 2
- Ansem: 2

## Data vs 2026-12-02

**Anchors:**
- **Financial:** 2026-12-03, i.e. the last complete UTC day is 2026-12-02. It advanced two days from 2026-12-01. StonkFun's latest complete day is 2026-12-01.
- **Chart:** 2026-12-03 05:00 UTC.
- **Daily bars:** end 2026-12-03 00:00 UTC. 138 token-days were reconciled; the largest relative gap was 5.6e-10.

**Headline numbers** (prior run in brackets):
- **Covered fee subtotal:** $1,938,781 ($2,119,362). Pump.fun fees: $1,029,161 ($1,260,142).
- **Indexed, 24h:** 58,455 launches (56,482) and 2,594 completions (2,779).
- **Creator earnings** (DefiLlama supply-side revenue):
  - 24h: $1,005,084 across 16 venues ($952,545 across 16).
  - 30-day: $29,409,014 ($28,951,906).
- **Financial revisions:** none.
- **Delivery disputes:** 3. These are DefiLlama `dailySupplySideRevenue` calls for pons-v2 (f1:8), graphite-protocol (f3:0) and genius.fun (f3:3). All three returned the protocol summary without a supply-side series, were judged negative results and refunded.

| Narrative | Coins | 24h (chart window) | 2026-12-02 | Change | 30-day |
|---|---|---|---|---|---|
| Coins paired with tokenized stocks | 5 | $28,919,198 | $17,184,811 | +68.3% | $286,420,313 |
| Warren Buffett tribute coins | 5 | $10,954,979 | $11,509,381 | −4.8% | $22,053,217 |
| Super Intelligence coins | 7 | $3,445,775 | $2,367,998 | +45.5% | $29,898,253 |
| Fortnite Infinite coins | 2 | $2,129,187 | $4,219,874 | −49.5% | $12,059,762 |
| Ni hao cat coins | 2 | $1,423,508 | $2,042,779 | −30.3% | $240,110,266 |
| Ansem pump-wallet selloff coins | 2 | $774,974 | $1,106,582 | −30.0% | $88,570,080 |

- **Stock-paired:** STONK is $28.4M of it (98.3%), at 0.6x its $46.8M cap.
- **Warren Buffett:**
  - Warren Currency on Bonk: $6.15M (56.2%), at 13.8x its $445K cap.
  - 巴菲特: $3.47M, at 11.5x.
  - BuffettCoin on MeteoraDBC: $1.16M.
  - Warren Buffet (BUFFET) on Pump.fun fell 98.8% to a $1,794 cap, with $168,209 in the window.
- **Super Intelligence:** Super Inu is $3.14M of it (91.0%).

**Volume caveat (shown):** Warren Buffett tribute coins. Warren Currency, 致敬一代股神巴菲特 and Warren Buffet traded over 10× their market cap in 24h, making up 89% of the window volume. It may include wash or bot trading.

**Fortnite Infinite:** yesterday's caveat no longer applies. FORTNITE INFINITE on Pump.fun is now at 2.3x its cap.

## Story changes

- **No new reading:** none of the six narratives had a new reading today (X search and scrapes unavailable). Story notices say "Not re-checked 2026-12-03" and repeat the 2026-12-02 reading.
- **Signals:** unchanged.
- **dailyEvidence:** unchanged. e1 makes 7 calls including the trend query.

## Failures, refunds and billing

**Outside the panels:**
- **X searches:** 20 sent, none delivered (e1, e2, e3; details at the top).
- **Page scrapes:** 2 Firecrawl scrapes refunded (e4), and 2 skipped as benched (e5).
- **Codex:** no errors.
  - The OHLC fields were accepted in c1 and c2.
  - One extra Codex snapshot (d3, 13 credits) ran phrase searches for terminus, quantum, pqc and buffett, plus token metadata for five lead coins.

**Pump/FOMO panels:** `plan.py panels` planned 60 batches.
- **Plan:** 593 calls for 23 collected coins and 114 others. 199 coins were left out by the ceiling. plannedCredits 3,647; ceiling 3,670; reservedByOtherBatchesCredits 1,330.
- **Called:** all 60 (p1–p60), each once, with no retries. They ran from four parallel subagents in four ordered blocks of 15, so strict global order was not kept. No batch was skipped for the budget.
- **Billed:** 2,640 credits.
- **Outcomes:**

| Outcome | Calls |
|---|---|
| delivered_with_caveats | 187 |
| delivered | 171 |
| negative_result (refunded) | 94 |
| delivered_empty | 65 |
| cross_run_undelivered (benched, not charged) | 43 |
| seller_error (refunded) | 33 |

- **Base and Robinhood Chain coins** (p13–p19): FOMO returned `TOKEN_UNSUPPORTED` with an empty market, and their holder lists were empty.
- **Inlined body:** p3:9 (FOMO holders, 231,006 characters) came back as a `body_ref`. It was fetched free with frames_get_tool_results (stored seq 8, 4 pages), length-checked, inlined unchanged and marked `bodyRetrievedFrom`.

**Billed credits** (sum of billing.charged_credits over 76 unique run ids): **3,312** of the 10,000 budget, within the 5,000 dailyCreditCeiling.
- **672 outside the panels:**
  - f1–f6: 583
  - c1: 31, c2: 13
  - d1: 25, d2: 7, d3: 13
  - e1–e5: 0
- **2,640 for the panels.**
- **Balance after the run** (frames_get_usage): 36,933 available credits.
  - Monthly allowance: 36,124 remaining of 90,000.
  - Purchased: 809.

## Release

- **Published:** rel-20261203T065923Z-295623f9.
- **Article:** daily-2026-12-03 written.
- **Weekly editions:** W47 stays frozen and W48 is unchanged. No new edition (not a Monday).
