# LAMBLE daily refresh 2026-12-10 (run 20261210T065807Z)

Normalized with `--financial-anchor 2026-12-09 --prior research/lamble/20261208T065829Z --prior-narrative research/lamble/20261209T065821Z`, because the financial anchor could not advance (see "Financial anchor did not advance").

## New narratives: none

discover.py reported 4 clusters (k-quantum, k-never, k-market, k-united). The scout had nine deferred leads and none `confirmed`; all were re-evaluated. No story met the newNarrative bar:

- **Strongest lead, k-quantum → assigned to Post-quantum coins.** The story (SHRINCS, post-quantum inscriptions) is the existing narrative's, so three coins joined it instead of forming a new one.
- **Reserve- and fund-style coins (k-united), rejected.** A family of "United Gold Reserve", "United States Oil Ventures", "American Crypto Reserve", "United Bitcoin Fund" coins on Pump.fun and Clanker. Most Pump.fun ones are quarantined for market caps of $57 million to $1.7 billion within hours of launch; no source names a story.
- **团结就是力量 (团结, Flap, 0xe1c9…), rejected, owner's call.** $1,034,913 at a $163,229 cap (d1). Its pool opened 2026-12-09 11:06:34 UTC, 16 seconds after CZ posted "又上央视了。团结就是力量。" (e1:6). Its metadata names neither Liang Jie Cai nor "Asian Lives Matter", so it was not added to Asian Lives Matter coins.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-quantum (cluster; scout-deferred) | assigned → n-post-quantum | Quantum Pepe on Pump.fun ("First inscription on SHRINCS") and Engrave ("the first post-quantum inscription launchpad") join with a second SHRINCS coin. Source: Blockstream's posts of 2026-12-07 to 2026-12-09 on SHRINCS (e3:7). Quantum Pepe on Meteora DBC is deferred; Quantiss rejected (name only). |
| k-never (cluster) | rejected | FAKEBEAR, パンチ (Punch) and Spartan share a generic word ($1,036,289); "never $FAKEBEAR" returned no posts (e2:1, refunded). |
| k-market (cluster; scout-deferred) | rejected | パンチ, Spartan and United Oil Exchange share a word in descriptions ($649,961); "market $Punch" returned no posts (e2:2, refunded). |
| k-united (cluster; scout-deferred) | rejected | Reserve- and fund-style names ($503,222); "united $AU79" (e2:3) and "United Gold Reserve" (e3:4) returned no posts, refunded. |
| k-sym-HOLD (scout) | rejected | One HOLD Act coin left ($2,793,520 at a $1,773,874 cap); "HOLD Act" returned no posts (e3:1, refunded). |
| k-sym-TWO (scout) | rejected | One TwoStrangers coin left ($3,297,609 at a $963,582 cap); the search errored (e3:5, refunded). |
| k-sym-OI (scout) | rejected | One oi cat coin left ($843,408 at a $68,904 cap), under the member bar. |
| k-sym-PATCHUP, k-sym-JOSE, k-sym-七 (scout) | rejected | No coin of the theme is in today's sweep; the scout found no post. |

Yesterday's deferred leads: QUANTUM SAFE BITCOIN on Meteora DBC (6nrS63…) is no longer in the sweep (closed); Universal Epic Income has one coin left (closed; "Universal Epic Income" returned no posts, e3:2); the Flap ALM 0x7790… is under the $100,000 market-cap bar (rejected).

## Member changes

- **Added to Post-quantum coins (now 9):**
  - SHRINCS (SHRINCS, Pump.fun, 4r4ohW…), created 2026-12-10 00:47 UTC; snapshot $1,351,683 volume, $296,816 cap (d1). A second coin of this name.
  - Quantum Pepe (QEPE, Pump.fun, A5uLjx…), created 2026-12-09 23:16 UTC; description "First inscription on SHRINCS"; snapshot $525,219, $563,650 cap (d1).
  - Engrave (Engrave, Pump.fun, 5Xj6mb…), created 2026-12-09 13:47 UTC; description names a post-quantum (ML-DSA-44) inscription launchpad; snapshot $348,714, $124,485 cap (d1).
  - Their inscription and signing claims are the coins' own and are not verified; no post mentions any coin.
- **Archived: ni hao cat (mihao, Flap on BNB Chain, 0xebe0…)** from Ni hao cat coins: $828 over the 2026-12-09 chart window and $876 in today's snapshot. Collection stops; the membership stays open. The narrative now collects one coin.
- **Watch list:** DUVAL (Ansem pump-wallet selloff coins) showed $492 in today's snapshot, its first observation under $1,000.
- **Candidates:** 192 recorded: 163 rejected, 28 quarantined, 1 deferred (Quantum Pepe on Meteora DBC).
- **Totals:** 6 active narratives, 27 collected pools (25 on 2026-12-09).
- **dailyEvidence for tomorrow:** `from:Blockstream` added; 9 author searches plus the "memecoin meta" trend query, 10 calls.

## Financial anchor did not advance

- DefiLlama had not published 2026-12-09 for the five Solana venues (Pump.fun, StonkFun, LaunchLab, Meteora DBC, BAGS) at 07:00 UTC (f1–f6). One retry of those 15 calls at 07:21 UTC (f7, f8; 162 credits) returned the same latest day, 2026-12-08. The other 14 venues had 2026-12-09.
- The run therefore keeps the **financial anchor 2026-12-09** (last complete UTC day 2026-12-08), the same as yesterday. Fee, revenue and creator-earnings figures are for the same day as yesterday's.
- The retry was made 20 minutes after the first call, too soon to expect a change; it should have waited longer.

## Data vs 2026-12-09

**Anchors:**
- **Financial:** 2026-12-09 (unchanged).
- **Chart:** 2026-12-10 05:00 UTC.
- **Daily bars:** end 2026-12-10 00:00 UTC. 162 token-days reconciled; largest relative gap 3.1e-10. 4,070 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours per narrative. Ni hao cat had 100 differing hours, from the BNB Chain mihao leaving the series (a membership change, not a provider revision). The other five had 0 differing hours.

**Headline numbers** (prior run in brackets):
- **Covered fee subtotal:** $1,757,270 ($1,757,270; same day). Pump.fun fees: $1,088,449.
- **Indexed, 24h:** 54,728 launches (58,242) and 2,390 completions (2,409), over 14 creation and 11 completion venues.
- **Creator earnings** (DefiLlama supply-side revenue), same day 2026-12-08: 24h $810,524 across 17 venues ($800,376 across 16); 30-day $26,239,462 ($26,084,116). One more venue now reports the day.
- **Financial revisions:** none.
- **DefiLlama:** 72 calls (57 plus the 15-call retry), 71 delivered. Graphite supply-side revenue (f3:0) was refunded as a negative result (all zeros); the body was retained. Graphite is outside the fee subtotal.

**Narratives** (chart window to 05:00 UTC; 2026-12-09 in brackets; 30-day total after):

| Narrative | 24h volume | 30-day | Coins |
|---|---|---|---|
| Post-quantum coins | $7,827,610 ($749,148, six coins) | $23,558,811 | 9 |
| Asian Lives Matter coins | $7,134,305 ($24,351,216) | $33,481,779 | 4 |
| Coins paired with tokenized stocks | $4,513,342 ($3,278,812) | $209,917,111 | 4 |
| Super Intelligence coins | $1,010,186 ($860,672) | $32,038,075 | 7 |
| Ni hao cat coins | $859,061 ($591,417) | $243,233,462 | 1 |
| Ansem pump-wallet selloff coins | $553,898 ($784,786) | $61,347,349 | 2 |

30-day totals apply today's membership to past days.

**Volume caveats shown:**
- Post-quantum coins: Quantum Pepe traded over 10× its market cap in 24h (72% of this volume, $5,639,708 at 11.4× its $495,701 cap); it may include wash or bot trading. The d1 snapshot showed only $525,219 for its largest pool.
- Asian Lives Matter coins: one Asian Lives Matter coin traded over 10× its market cap (16% of this volume).

## Story changes

- **Post-quantum coins:** Blockstream posted on 2026-12-09 at 23:22 UTC that SHRINCS has been live on Liquid since March 2026 (e3:7); Adam Back reposted a post about "SHRINCS on L2" (e1:5); toly posted "Wen the most pqc txs per day" (e1:4). No post mentions any coin.
- **Asian Lives Matter coins:** CZ posted "又上央视了。团结就是力量。" on 2026-12-09 at 11:06 UTC and reposted a post saying CCTV's public account reported his and Elon Musk's donations for Liang Jie Cai (e1:6). No post uses the slogan or names a coin. Volume fell 70.7%.
- **Others:** no new posts on the Ansem wallet, the ni hao cat, Super Intelligence coins or Basket (latest @Basketdotxyz posts are replies of 2026-12-07).

## Failures and refunds

- **X keyword and phrase searches:** all 4 e2 searches and 8 of 9 e3 searches returned no posts or a 502 and were refunded, in both `top` and `latest` modes (`type: "latest"` and `phrase` were tried for the first time today). Only author searches delivered. The e1 "memecoin meta" trend query returned a 502, and its single retry (e3:8) returned no posts.
- **Graphite supply-side revenue:** refunded (above).
- **Pump coin route:** `pump.coin` was again not run by Frames: 49 panel calls came back undelivered with no outcome and no charge (this count includes FOMO token calls blocked as `tool_charged_no_delivery_this_run`).

## Pump and FOMO panels

- **Planned:** 62 batches, 614 calls: 27 collected coins plus 114 other tracked coins; 207 coins skipped for the ceiling. plannedCredits 3,776 of the 3,800 ceiling; reservedByOtherBatchesCredits 1,180.
- **Called:** all 62, each once with its planned key, by four parallel agents in blocks (p1–16, p17–32, p33–47, p48–62), so strict global order was not kept. None skipped for the budget.
- **Billed:** 2,924 credits.
- **Outcomes:** 260 delivered_with_caveats, 147 delivered, 61 delivered_empty, 49 seller_error (refunded), 46 negative_result (refunded), 2 caller_error (refunded), 49 undelivered with no outcome (not charged).
- **Not machine-verified:** the agents typed each call's arguments from the request files; saved files match their requests by tool id and order, and 189 response bodies echo the requested address, but argument fidelity is not checked for the rest.

## Billed credits

**3,876** over 77 unique run ids (sum of billing.charged_credits), of the 10,000 budget and within the 5,000 dailyCreditCeiling.
- **952 outside the panels** (job limit 1,200): f1–f6 605, f7–f8 162, c1 37, c2 19, d1 25, d2 7, e1 86, e2 0, e3 11.
- **2,924 for the panels** (job limit 3,800).
- The f7/f8 retry was written after the panels were planned, so the run's reserved `max_usd` totals 5,136 credits, above the 5,000 the planner reserves against; billed credits stayed under every ceiling.

frames_get_usage after the run: 996,402 credits available (0 monthly allowance, 996,402 purchased). At the start: 1,000,257 (0 monthly, 1,000,257 purchased). The balance fell by 3,855, 21 less than the ledger sum.

## Release

- `npm run lamble -- refresh` ingested the run (722 calls, +3,974 observations, 0 revisions) and published **rel-20261210T065807Z-796612a0**.
- **Articles:** wrote daily-2026-12-10. state-of-the-trenches-2026-w49 unchanged; the w50 coin and narrative articles are pinned.
- **Weekly editions:** W48 and W49 unchanged; no new edition (not a Monday).

## Checks

`npx tsc --noEmit`, `npm run lint`, `node --experimental-strip-types --test tests/frames-data.test.mjs` (12 pass), `npm run build` and `git diff --check` pass; no credentials found in raw files. Run on Node 22 (AGENTS.md asks for Node 24). The page was not inspected in a browser.

## Needs the owner

- **Financial data is a day behind.** If DefiLlama's Solana adapters keep publishing after 07:00 UTC, the routine's start time or the normalizer's 4-hour settle rule needs adjusting.
- **团结就是力量:** created seconds after CZ's post; excluded under the metadata rule. Say if coins named for a quoted post should count.
- **Quantum Pepe:** 72% of Post-quantum volume at 11.4× its market cap on its first day, with an unverified "inscription on SHRINCS" claim. It meets the rules; the caveat is shown.
- **X keyword search:** returns nothing in any mode, so clusters without a known account cannot be story-checked.
- **Pump coin route** is still benched by Frames.
- **Reserve- and fund-style coins:** a persistent family with implausible market caps; consider blocking them rather than re-rejecting daily.
