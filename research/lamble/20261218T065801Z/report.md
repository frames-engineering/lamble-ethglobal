# LAMBLE daily refresh 2026-12-18 (run 20261218T065801Z)

Normalized with `--prior research/lamble/20261217T065841Z`. Its financial anchor, 2026-12-17, is earlier than today's, so `--prior-narrative` was not needed.

## New narratives: none

No lead had three qualifying coins, $500,000 of combined volume and an independent source at the same time. X searches used: 16 of 24 (`storyChecks.maxXSearchesPerRun`): 10 in e1, 1 in e2 (discover.py stories) and 5 in e3. Page scrapes used: 0. A free probe of the scraper (`mpp.firecrawl.post.v1-scrape`) at about 07:03 UTC returned 404 (not live) for the fourth day. Only one of the 16 searches returned posts: @SpaceX's 20 latest (e1:2), about Falcon 9 launches and Starship Flight 16.

- **Avengers: Doomsday film coins (k-avengers), re-evaluated on the release date the coins name, and closed (rejected).**
  - The DOOMSDAY coins counted on 2026-12-17 (A5uMwz…, zK42Zt…) and MARVEL ENTERTAINMENT (DuQSvq…) are no longer in today's sweep.
  - The only coin in the sweep that names the film is MCU (FWnNiM…, "Avengers assemble || December 18th"): $2,507,341 of volume at a $238,430 market cap. It has no flag today, but it was quarantined on 2026-12-17 for a $5.3 billion market cap and an extreme move, and one clean observation does not lift that.
  - The other MCU copies: hRvxGo… is flagged today (implausible cap, $100.1 million at 11 hours); nti5rQ… ("1000x") was quarantined on 2026-12-17.
  - No source: "Avengers Doomsday", "#AvengersDoomsday", "Avengers Doomsday box office" and "Avengers Doomsday premiere" returned no posts (e3:0–3), as did the four searches of 2026-12-17.
- **Brok / open model weights on Bitcoin (k-brok, k-model), deferred to 2026-12-19, then closed unless new coins appear.**
  - Brok (BROK, 2eqFvL…) is the only unflagged qualifying coin; its volume fell to $173,890 (from $5,471,981) at a $109,547 cap.
  - The larger Brok (AhEQuw…, $1,360,386 at $651,999) has no flag today but stays quarantined from 2026-12-17. Even counted, the lead has two coins.
  - weights.sol ($224,405 at $90,466) is below the member bar.
  - "$BROK bitcoin model" returned no posts (e3:4).
- **Etchy (k-etchy), closed (rejected) as planned.** Still two coins: Etchy ($907,702 at $4,588,291) and OP_CAT ($276,242 at $635,469), $1,183,944 combined. No third coin and no source in five days; "bitcoin $ETCHY" returned no posts (e2:0). Bitcoin Cat (BITCAT) names neither Runes nor opcodes.
- **United States Quantum Reserve (USQR), rejected.**
  - The copy deferred on 2026-12-17 (4DTazm…) is not in today's sweep.
  - A coin named USQR (FCuRnH…) whose description is 4DTazm's address is flagged with a $464.2 million cap.
  - A new United States Quantum Reserve (7yg5QE…) was 30 minutes old at an $80.4 million cap.
  - All belong to the reserve/fund series with implausible caps.
- **LONG (Flap, BNB Chain, 0xabd00e…), deferred one day for Post-quantum coins.**
  - Its description says it is building an anti-quantum (抗量子) public chain, which names the narrative's mechanism. It meets the member bars ($2,138,006 at $6,209,909) with no quarantine flag.
  - Held back because the pool was created 2026-12-18 05:10 UTC, under 2 hours before the sweep, and Codex reports a 24h change of −44.3, which is impossible as a price ratio. The $1 billion funding claim in the description is its own.
  - Re-evaluate 2026-12-19.
- **OKTA (Clanker, Robinhood Chain) and OpenAI (Clanker, Base), rejected.** Both are under 5 hours old at about $10.1 million market cap with $24.3 million and $22.7 million of volume. This is the same new-Clanker-coin pattern as Papertrade on 2026-12-15 to 12-17 (a launch-curve artefact), and no source ties either company to its coin.
- **Quarantined:** 22 candidates, including the reserve/fund series copies (NBC, GTFS, USFF, NOF), MCU copies and the larger Brok.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-bitcoin (cluster, scout) | rejected | Theme word shared by Etchy, USQR, OP_CAT, Brok and Bitcoin Cat ($1,797,545). These are different stories; "bitcoin $ETCHY" returned nothing (e2:0). |
| k-avengers (prior report, scout) | rejected | One film coin left in the sweep and it is quarantined; no source after eight searches over two days; scraper down. |
| k-sym-MCU (scout) | rejected | The same MCU copies, flagged or quarantined. |
| k-brok (prior report, scout) | deferred | One qualifying coin (two if the quarantined Brok counted). Close 2026-12-19. |
| k-model (prior report) | deferred | Same as k-brok. |
| k-etchy (prior report) | rejected | Two coins and no source after five days. |
| k-quantum (tracked) | assigned to n-post-quantum | No coin joins today; LONG is deferred one day. |
| k-sym-USQR (prior report) | rejected | Reserve-series copies with implausible caps. |

The hourly scout (06:20 UTC) had no `confirmed` lead; its other leads (k-sym-善绵绵, k-sym-E/OPT, k-sym-GEORGE, k-sym-ASSCOIN, k-christmas) are ticker or word matches without a story, and their coins that are in today's sweep are recorded as candidates.

## Member changes

- **Added, removed, archived, retired, paused:** none. There are 6 active narratives and 29 collected pools, unchanged from 2026-12-17.
- **Removal watch (d1 constituent snapshot):**
  - The Pump.fun OWL ($1,453) and the BSC SI (0xd1ca…, $4,900) recovered above $1,000 after one observation below it, so neither is archived.
  - Under $1,000 today for the first time: Apple Super Intelligence (AppleSI, $648; it was $1,378 on 2026-12-17), QUANTUM SAFE BITCOIN (QBTC, $909) and SHRINCS (BKGYsK…, $757). A second observation on 2026-12-19 would archive them.
- **Candidates:** 193 recorded: 169 rejected, 22 quarantined, 2 deferred (LONG, Brok 2eqFvL…).
- **dailyEvidence:** unchanged (10 calls).

## Data vs 2026-12-17

**Anchors**
- **Financial:** 2026-12-18; the last complete UTC day is 2026-12-17. It was 2026-12-17.
- **Chart:** 2026-12-18 05:00 UTC.
- **Daily bars:** end 2026-12-18 00:00 UTC. 174 token-days reconciled, largest relative gap 1.7e-10. 5,424 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours per narrative, with 0 differing hours in all six.

**Headline numbers**

| Metric | 2026-12-18 run | 2026-12-17 run |
|---|---|---|
| Covered fee subtotal | $1,877,830 (for 2026-12-17) | $1,753,717 (for 2026-12-16) |
| Pump.fun fees, 24h | $1,079,481 | $988,457 |
| Indexed launches, 24h | 73,267 | 61,107 |
| Indexed completions, 24h | 2,871 | 2,567 |
| Creator earnings, 24h (DefiLlama supply-side revenue, 16 venues) | $851,742 | $830,234 |
| Creator earnings, 30 days (16 venues) | $24,612,117 | $25,157,961 |

- Indexed counts cover 14 creation venues and 11 completion venues.
- **StonkFun** had still not published 2026-12-17 on DefiLlama at about 07:06 UTC (f1); its latest day is 2026-12-16. Its windows are null (unknown, not zero) for the eighth day. It was not re-requested: the 2026-12-17 re-request did not help. StonkFun is outside the fee subtotal, so the subtotal is complete.
- **Financial revisions:** two providers, five series (`financial-revisions.json`). DefiLlama revised Bonk.fun (fees, revenue, supply-side revenue) and Graphite (fees, revenue) for 483 days, 2025-08-18 to 2026-12-13, roughly halving them: Bonk.fun fees from $33,983,930 to $18,198,481 over those days, Graphite fees from $13,044,333 to $6,991,863. This lowers the 30-day creator-earnings total.
- **DefiLlama:** 57 calls, 56 delivered. Graphite's supply-side call returned all zeros, failed the cross-check and was refunded (delivery dispute).

**Narratives** (chart window to 05:00 UTC; the 2026-12-17 figure is in brackets)

| Narrative | 24h volume | 30-day volume | Coins |
|---|---|---|---|
| Coins paired with tokenized stocks | $3,270,224 ($3,491,532), −6.3% | $175,347,652 | 6 |
| Super Intelligence coins | $791,762 ($1,267,166), −37.5% | $34,323,469 | 7 |
| Ni hao cat coins | $299,535 ($281,650), +6.3% | $70,380,638 | 1 |
| Ansem pump-wallet selloff coins | $251,200 ($510,164), −50.8% | $44,524,080 | 1 |
| Post-quantum coins | $149,725 ($138,686), +8.0% | $39,308,017 | 11 |
| Asian Lives Matter coins | $143,007 ($160,722), −11.0% | $40,440,622 | 3 |

- 30-day totals apply today's membership to past days.
- STONK carries 89.6% of the stock-paired total; Super Inu (SI) carries 84.4% of Super Intelligence.
- None is under the $100,000 pause line. Asian Lives Matter ($143,007) is now the closest.
- **Volume caveat shown:** none.

## Story changes

No source returned a new post about any narrative, so signals and summaries are unchanged. The storyStatus notices record each search and the newest source read:
- Basket: 2026-12-06.
- Ansem: 2026-11-24 for the selloff story; 2026-12-02 for the cat meme (fourth day with no posts).
- Super Intelligence: @SpaceX's 20 latest posts (2026-12-11 to 2026-12-18) are about launches and never use "super intelligence"; Elon Musk's search was empty.
- @NSACyber: 2026-12-02. Adam Back: 2026-12-13 and 2026-12-14.
- CZ: 2026-12-09 (today's search was empty).

## Failures and refunds

- **X searches:** 16 calls, all delivered and billed. 15 returned no posts.
- **Page scraper:** not live (free probe returned 404).
- **StonkFun 2026-12-17:** not published (see above).
- **Graphite supply-side:** refunded (negative_result).
- **No re-sends:** no batch was re-sent and no idempotency key was reused.

## Pump and FOMO panels

- **Planned:** 62 batches and 616 calls, covering 29 collected coins plus 113 other tracked coins. 210 coins were skipped for the ceiling. plannedCredits 3,788 of a 3,800 ceiling; reservedByOtherBatchesCredits 1,150.
- **Called:** all 62, each once with its planned key. Four agents ran them in parallel blocks (p1–16, p17–32, p33–47, p48–62), so strict global order was not kept. No batch was skipped for the budget.
- **Billed:** 3,163 credits (from the saved runs' billing blocks).
- **Outcomes, 616 calls:**
  - 507 delivered: 276 delivered_with_caveats, 122 delivered and 109 delivered_empty.
  - 59 refunded: 54 seller_error (mostly FOMO TOKEN_UNSUPPORTED and "busy" candles) and 5 negative_result.
  - 50 not run by Frames and not charged:
    - 46 `pump.coin` calls, which Frames has benched as cross_run_undelivered.
    - 4 FOMO token calls, blocked as tool_charged_no_delivery_this_run.

## Billed credits

**4,029 credits** over 75 unique run ids (the sum of billing.charged_credits), against the 10,000 budget and within the 5,000 dailyCreditCeiling.
- **866 outside the panels** (job limit 1,200): f1–f6 605, c1 37, c2 19, d1 25, d2 7, e1 108, e2 11, e3 54.
- **3,163 for the panels** (job limit 3,800).

frames_get_usage reported 926,707 credits available at the start and 922,687 after the run (0 monthly allowance, all purchased). The balance fell by 4,020, which is 9 less than the ledger sum; the difference was not traced.

## Release

- `npm run lamble -- refresh` ingested the run (703 calls, +6,882 observations, 2,415 revisions) and published **rel-20261218T065801Z-7bb5c5b6**.
- **Weekly editions:** none new (Friday). 2026-W49 and 2026-W50 stay frozen.
- **Articles:** wrote daily-2026-12-18. state-of-the-trenches-2026-w50 is unchanged; coin-stonk-solana-6gmafs-2026-w51 and narrative-stock-paired-coins-2026-w51 are pinned.

## Checks

These all passed:
- `npx tsc --noEmit`
- `npm run lint`
- `node --experimental-strip-types --test tests/frames-data.test.mjs` (12 pass)
- `npm test` (146 pass)
- `npm run build`
- The smoke test against the built app (`scripts/deploy/smoke.mjs`, 6 pages)
- `git diff --check`

No credentials were found in raw files. The checks ran on Node 22: AGENTS.md asks for Node 24, but only Node 22 is installed here.

## Needs the owner

- **No new story can be sourced while the source routes are down.** X search has returned posts from one account (SpaceX) across 16 searches today and one post across 18 yesterday, and the scraper has returned 404 for four days. Avengers: Doomsday was closed today partly for lack of a source. Approving a second news or page route would unblock discovery.
- **LONG (BNB Chain, Flap)** may join Post-quantum coins on 2026-12-19 if its data looks sane on a second observation. Its Codex 24h change (−44.3) is impossible as a ratio.
- **DefiLlama halved Bonk.fun's and Graphite's history** (483 days revised). The 30-day creator-earnings total fell partly because of this, not because of market activity.
- **The `pump.coin` route** is still benched by Frames (46 of 48 calls not run). It costs nothing, but the coin panel stays empty.
- **StonkFun publishes late** for the eighth day running.
