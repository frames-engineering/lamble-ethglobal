# LAMBLE daily refresh 2026-12-21 (run 20261221T065754Z)

Normalized with `--prior research/lamble/20261220T065805Z`. That run's financial anchor (2026-12-20) is earlier than today's, so `--prior-narrative` was not needed.

## New narratives: none

**X search was down for the third day running.** The X search tool (`bazaar.twitter-use-x402atlas-com-search`) returned HTTP 502 or was not run for all 11 requests:
- e1: 10 calls (dailyEvidence and trendQueries). 3 were refunded for seller_error (502); after that, Frames blocked the other 7 with `tool_unreliable_this_run`.
- e2: 1 call (discover.py stories, "fund $NOAF"), refunded for seller_error (502).

None was billed and none was retried. No targeted follow-up batch (e3) was sent: Frames had marked the tool unreliable, and the Claude lead turned on whether the coins share a story, which a search could not settle. No page scrape ran. That is 11 of the 24 X searches allowed and 0 of 6 scrapes.

Without a readable independent source, no new narrative could meet the bar. The leads:

- **Coins naming Claude or Anthropic (k-claude). Deferred on 2026-12-20; re-evaluated and closed (rejected).**
  - The Claude coin (0xc6bb2b…, Clanker on Robinhood Chain; $23,051,824 yesterday) and Declaude are no longer in the discovery sweep (d1).
  - Three coins on covered launchpads name Claude or Anthropic in their metadata. Together they traded $977,899 (d1, d2):
    - Antgentic (ANTG): $397,465 at a $123,521 cap, "The first generation of living Claude powered tokens."
    - Anthropic Owes Me (AOM): $341,182 at $612,727.
    - Sovereign Agent (SVAG): $239,252 at $222,476, "a token launched by Claude Agent from its own wallet."
  - They name Claude or Anthropic for unrelated reasons and share no story. SVAG is about 27 days old; the other two are 1–4 days old.
  - No source could be read. A quick web check outside Frames found no Anthropic event these coins name.
  - Misanthropic (MISANTHROPIC, $2,436,210, 8 hours old) has a name only. "Misanthropic" is an ordinary word, and a shared word does not count. Claudia (CLAUDIA) is a given name.
  - 苹果股票 ("Apple stock", 0x3bb0c6…) launched on Clanker (Robinhood Chain) today at almost the same cap and volume as yesterday's Claude coin: $10,525,321 and $23,699,734. That points to launch mechanics rather than a story.
  - Reopen if three coins naming one Claude or Anthropic story clear $500,000 with a readable source.
- **Scout leads.** None had status `confirmed`. k-fund (spotted) and k-quantum (tracked) got decisions below.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-fund (cluster, also a scout lead) | rejected | National Oil Asset Fund (NOAF, $330,116 at a $91,528,744 cap), American Bitcoin Fund (ABF 9KCiEP…, $322,765 at $96,578,420) and Digital Oil Fund (DOF, $300,392 at $85,766,834): $953,273 combined (d1). This is the reserve/fund coin series already rejected as k-united, k-fund, k-states and k-reserve. New copies appear every few hours with caps near $100M; today they include several NBC ("National Banking Currency") coins. "fund $NOAF" failed (e2:0, 502). |
| k-claude (deferred on 2026-12-20) | rejected | See above. |
| k-quantum (scout, tracked) | assigned to n-post-quantum | Quantum-Resistant Launchpad (QRL) joins. The two Quant (QUANT) coins on MeteoraDBC are minutes old and have a name only. The United States Quantum Reserve (USQR) coins belong to the fund series. |

## Member changes

- **Added:** Quantum-Resistant Launchpad (QRL, Flap, BNB Chain, 0x4ff46e…, pool 0x353151…) to Post-quantum coins.
  - Its name and description, "Quantum-Resistant Launchpad" (d2:0), name quantum-resistant security itself.
  - Pool created 2026-12-20 13:36 UTC, during the story.
  - Bars at discovery: $349,611 of volume at a $449,859 cap, turnover 0.8x, no quarantine flag (d1). Its 24h move was +994%, under the 50x quarantine bar.
  - No post names the coin. Its launchpad and security claims are its own and are not verified.
- **Archived:** Engrave (Post-quantum coins, Pump.fun, 5Xj6mb…). It had $515 in the 2026-12-20 snapshot and $121 today (d1:3), under $1,000 twice. Its pool left `poolUniverse`; the membership stays open.
- **Removed, retired, paused:** none. 6 active narratives and 27 collected pools.
- **Removal watch:** under $1,000 for the first time (d1): QBTC ($547) and SHRINCS ($840), both in Post-quantum coins. Either is archived on 2026-12-22 if it stays under.
- **Not added:**
  - 苹果股票 (Robinhood Clanker): its pool pairs it with USDG (Global Dollar), not a tokenized stock, so it does not join Coins paired with tokenized stocks.
  - USQR: fund series.
  - QUANT: a name only.
- **Candidates:** 193 recorded: 171 rejected and 22 quarantined. The quarantined coins include the PROJECT 2027 (P27) copies, whose caps reach $853,489,374 on a 2-hour-old pool. The Claude coin is recorded as rejected.
- **dailyEvidence:** unchanged (10 calls).

## Data vs 2026-12-20

**Anchors**
- **Financial:** 2026-12-21; the last complete UTC day is 2026-12-20.
- **Chart:** 2026-12-21 05:00 UTC.
- **Daily bars:** end 2026-12-21 00:00 UTC. 162 token-days reconciled, largest relative gap 2.1e-10. 4,988 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours. 0 differing hours in five narratives. Post-quantum has 128, because its membership changed (QRL in, Engrave out).

**Headline numbers**

| Metric | 2026-12-21 run | 2026-12-20 run |
|---|---|---|
| Covered fee subtotal | $1,552,656 (for 2026-12-20) | $1,574,024 (for 2026-12-19) |
| Pump.fun fees, 24h | $904,020 | $923,565 |
| Indexed launches, 24h (14 venues) | 62,507 | 59,371 |
| Indexed completions, 24h (11 venues) | 2,837 | 2,773 |
| Creator earnings, 24h (DefiLlama supply-side revenue, 16 venues) | $742,106 | $746,927 |
| Creator earnings, 30 days (16 venues) | $24,253,008 | $24,241,409 |

- **StonkFun** has published 2026-12-19 on DefiLlama but not 2026-12-20 (f1). Its windows are null (unknown, not zero) for the eleventh day. It is outside the subtotal, so the subtotal is complete.
- **Financial revisions:** none (`financial-revisions.json`, 0 providers).
- **DefiLlama:** 57 calls. 55 delivered (38 with caveats).
  - 2 supply-side calls were refunded as `negative_result` because the series were all zeros: graphite-protocol and binance-alpha. They are recorded as delivery disputes.
  - Both venues are outside the fee subtotal.

**Narratives** (chart window to 05:00 UTC; the 2026-12-20 figure is in brackets)

| Narrative | 24h volume | 30-day volume | Coins |
|---|---|---|---|
| Coins paired with tokenized stocks | $2,152,378 ($3,177,642), −32.3% | $158,767,922 | 6 |
| Super Intelligence coins | $512,692 ($937,412), −45.3% | $34,842,459 | 6 |
| Post-quantum coins | $440,788 ($204,536), +115.5% | $37,681,255 | 10 |
| Ansem pump-wallet selloff coins | $382,551 ($270,341), +41.5% | $42,487,649 | 1 |
| Ni hao cat coins | $303,312 ($659,470), −54.0% | $39,328,149 | 1 |
| Asian Lives Matter coins | $187,403 ($528,207), −64.5% | $41,526,697 | 3 |

- 30-day totals apply today's membership to past days.
- Concentration:
  - STONK carries 89.7% of the stock-paired total.
  - Super Inu (SI) carries 87.5% of Super Intelligence.
  - The new QRL carries $308,729 (70.0%) of Post-quantum, at 0.7x its $455,683 cap. Without QRL, Post-quantum would be $132,059, still above the $100,000 pause line.
  - ALM (0x6740…) carries 49.7% of Asian Lives Matter.
- **Pause watch:** no narrative is under $100,000.
- **Volume caveat shown:** none.

## Story changes

No post or page could be read, so signals and summaries are unchanged.
- The storyStatus notices for all six narratives record today's failed searches (e1 refs) and the newest source read.
- The Post-quantum notice also records QRL joining and Engrave's archive.
- Interpretations are updated with today's volumes.

## Failures and refunds

- **X search:** 11 of 11 failed: 4 refunded for seller_error (502) and 7 not run. 0 credits.
- **Page scraper:** not used.
- **DefiLlama:** 2 supply-side calls refunded as negative_result.
- **StonkFun 2026-12-20:** not published.
- **Re-sends:** none. Every batch was called once with its planned key.

## Pump and FOMO panels

- **Planned:** 62 batches and 614 calls, covering 27 collected coins plus 115 other tracked coins. 211 coins were skipped for the ceiling. plannedCredits 3,776 of a 3,800 ceiling; reservedByOtherBatchesCredits 1,080.
- **Called:** all 62, each once with its planned key. Four agents ran them in parallel blocks (p1–16, p17–32, p33–47, p48–62), so strict global order was not kept. No batch was skipped for the budget.
- **Billed:** 3,188 credits (from the saved runs' billing blocks).
- **Outcomes, 614 calls:**
  - 511 delivered: 293 delivered_with_caveats, 109 delivered and 109 delivered_empty.
  - 57 refunded: 54 seller_error, mostly FOMO TOKEN_UNSUPPORTED and "busy" responses, and 3 negative_result.
  - 46 not run by Frames and not charged:
    - 43 `cross_run_undelivered` (`pump.coin`, benched by Frames for a fourth day).
    - 3 `tool_charged_no_delivery_this_run`.

## Billed credits

**3,870 credits** over 74 unique run ids (the sum of billing.charged_credits), against the 10,000 budget and within the 5,000 dailyCreditCeiling.
- **682 outside the panels** (job limit 1,200): f1–f6 594, c1 37, c2 19, d1 25, d2 7, e1–e2 0.
- **3,188 for the panels.**

frames_get_usage reported 908,634 credits available at the start and 904,779 after the run (0 monthly allowance, all purchased). The balance fell by 3,855, which is 15 less than the ledger sum; the difference was not traced. Yesterday's difference was 51.

## Release

- `npm run lamble -- refresh` ingested the run (696 calls, +4,180 observations, 0 revisions) and published **rel-20261221T065754Z-46414856**.
- **Weekly edition:** froze 2026-W51 (revision 1, cutoff 2026-12-21 07:13 UTC, complete). 2026-W50 stays frozen.
- **Articles:** wrote daily-2026-12-21 and state-of-the-trenches-2026-w51, plus two w52 pieces: coin-gta6-solana-4kjruq-2026-w52 and narrative-ni-hao-cat-coins-2026-w52.

## Checks

All passed on this commit:
- `npx tsc --noEmit`
- `npm run lint`
- `node --experimental-strip-types --test tests/frames-data.test.mjs` (12 of 12)
- `npm run build`
- `git diff --cached --check`
- No credential-like text in the raw files. The normalizer also checks for this.

The session ran Node 22.23.5; Node 24 is not installed in this environment.
