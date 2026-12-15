# LAMBLE daily refresh 2026-12-15 (run 20261215T065747Z)

Normalized with `--prior research/lamble/20261214T065746Z` (its financial anchor, 2026-12-14, is earlier than today's, so no `--prior-narrative` was needed).

## New narratives: none

No lead has three qualifying coins, $500,000 of combined volume and an independent source at once. X searches used: 18 of 24 (`storyChecks.maxXSearchesPerRun`); page scrapes: 0 (the scraper is not live).

- **Etchy (k-etchy), deferred a second day.** Three coins whose metadata names Etchy meet the member bars, $1,746,587 combined (d1): Etchy (ETCHY, Meteora DBC, GM8Eys…, $971,425 at a $5,592,184 market cap), OP_CAT (OPCAT, Pump.fun, BJL6Ug…, $387,841 at $891,666) and Bitcoin Cat (BCAT, Pump.fun, BfYb7s…, $387,321 at $117,461). Only the independent source is missing: posts mentioning @Etchydotfun (e3:0) and "etchy.fun" (e3:1) returned nothing, after four empty searches on 2026-12-14.
- **Open AI model weights kept on-chain (k-model), deferred. New today.** Three coins whose metadata names it meet the member bars, $4,763,159 combined (d1):
  - weights.sol (WEIGHTS, Pump.fun, 9vv3fT…): $2,431,118 at a $120,484 market cap, "Open weight models are free speech";
  - weights.btc (BEIGHTS, Pump.fun, 8RinAU…): $1,493,720 at $1,224,021, "open model weights living on-chain, runnable in your browser";
  - Brok (BROK, Pump.fun, 2eqFvL…): $838,321 at $966,230, "First LLM inscribed on Bitcoin".

  Dauntless (LaunchLab) names it too but has a $48,049 market cap. No source: "model $BEIGHTS" (e2:1), "weights.sol" OR "weights.btc" (e3:2) and "open weights onchain Solana Qwen" (e3:3) returned no posts. Whether any weights are on-chain is not verified.
- **2027 Goat-year coins on Flap (k-sym-山羊), deferred a fourth day.** Two coins name the year and meet the bars (吉羊羊 $246,890, 羊名立万2027 $126,761): $373,651 combined, under the volume bar. "2027 羊年 flap" returned no posts (e3:4).
- **X Money coins (k-xmoney), deferred. Found past the clusters.** The official @XMoney account was read (e3:5, 16 posts, none about a coin), so a source for X Money itself now exists. Only two coins qualify: xpayllc (XPAY, Pump.fun, 4wDzB3…, $2,917,788 at $102,920, description "xpayllc" only) and Payday ($238,367 at $152,985).
- **Reserve- and fund-style coins:** 24 quarantined, the same family as every day since 2026-12-09.

## Cluster and lead decisions (curation.json `clusterDecisions`)

| Lead | Decision | Reason |
|---|---|---|
| k-bitcoin (cluster, scout) | rejected | Theme word across PupStrategy, the Etchy coins and Brok, $4,096,102; "bitcoin $PSTR" empty (e2:0). |
| k-model (cluster, scout) | deferred | Three coins name on-chain model weights, $4,763,159; no independent source. Re-evaluate 2026-12-16. |
| k-etchy (prior report, scout) | deferred | Three coins, $1,746,587; no independent source. Re-evaluate 2026-12-16. |
| k-sym-BROK (prior report) | rejected | One Brok coin left; kept under k-model. |
| k-sym-山羊 (prior report) | deferred | Two coins name the year, $373,651, under the volume bar. |
| k-sym-领头羊, k-sym-羊高 (scout) | deferred | Sheep-named coins that do not name the year; counted with k-sym-山羊. |
| k-xmoney (found past the clusters) | deferred | Source read, two coins only. |
| k-runes, k-rune, k-deployed (scout) | rejected | Words, not stories; the Etchy coins are under k-etchy. |
| k-sym-STEVE, k-sym-HAMX, k-sym-SKYDIVE (scout) | rejected | One coin each in the sweep, no source. |
| k-sym-NIHAO, k-sym-BERD (scout) | rejected | None of the coins is in the sweep. |
| k-quantum (scout, tracked) | assigned to n-post-quantum | The existing story; no coin joins today. |

The scout had no `confirmed` lead.

## Member changes

- **Added, removed, archived, retired, paused:** none. 6 active narratives, 29 collected pools, as on 2026-12-14.
- **Not archived:** Basket (BASKET) and the Pump.fun Super Intelligence (SI, 9aqmJj…) were under $1,000 on 2026-12-14; today's snapshots are $1,747 and $2,310 (d1), so the two-observation rule is not met.
- **Not added to Post-quantum coins:** Quantum Doge (QOGE, the word only), ordynals ("post-quantum keys", market cap $93,357, under the bar), 币安量子 (quantum as a brand word).
- **Not added elsewhere:** AgenC SI-01, worldtrade (WT). Reasons are in `candidates`.
- **Candidates:** 193 recorded: 158 rejected, 24 quarantined, 11 deferred.
- **dailyEvidence:** unchanged (9 author searches plus the "memecoin meta" trend query, 10 calls).

## Financial anchor and the StonkFun gap

- **Financial anchor 2026-12-15** (last complete UTC day 2026-12-14), up from 2026-12-14.
- **StonkFun had not published 2026-12-14** on DefiLlama at about 07:06 UTC (f1); its latest day is 2026-12-13. Its 24h, 7-day and 30-day fees, revenue and creator earnings are null for the fifth day (unknown, not zero). The other 18 venues had 2026-12-14.
- No retry was made: the panels plan had reserved the run up to 4,948 of the 5,000-credit ceiling.
- StonkFun is outside the fee subtotal, so the subtotal is complete.

## Data vs 2026-12-14

**Anchors:**
- **Financial:** 2026-12-15 (was 2026-12-14).
- **Chart:** 2026-12-15 05:00 UTC.
- **Daily bars:** end 2026-12-15 00:00 UTC. 174 token-days reconciled; largest relative gap 2.1e-10. 5,009 OHLC bars checked.
- **Hourly overlap with the prior run:** 144 hours per narrative, 0 differing hours for all six.

**Headline numbers** (prior run in brackets):
- **Covered fee subtotal:** $2,010,477 for 2026-12-14 ($1,755,301 for 2026-12-13). Pump.fun fees: $1,068,325 ($1,001,839).
- **Indexed, 24h:** 70,229 launches (63,334) and 2,223 completions (2,116), over 14 creation and 11 completion venues.
- **Creator earnings** (DefiLlama supply-side revenue): 24h $995,055 across 16 venues ($824,276 across 16); 30-day $24,995,467 across 16 venues ($24,705,772 across 16). StonkFun is missing on both days.
- **Financial revisions:** none (0 providers revised prior days).
- **DefiLlama:** 57 calls, 55 delivered. Graphite supply-side revenue (f3:0) and Binance Alpha supply-side revenue (f4:2) were refunded as negative results (all zeros), as on prior days; both venues are outside the fee subtotal.

**Narratives** (chart window to 05:00 UTC; 2026-12-14 in brackets; 30-day total after):

| Narrative | 24h volume | 30-day | Coins |
|---|---|---|---|
| Coins paired with tokenized stocks | $2,617,294 ($3,737,240) | $193,255,749 | 6 |
| Super Intelligence coins | $696,450 ($479,826) | $33,813,119 | 7 |
| Ni hao cat coins | $525,240 ($439,681) | $93,633,329 | 1 |
| Asian Lives Matter coins | $399,833 ($858,129) | $39,936,055 | 3 |
| Post-quantum coins | $315,502 ($443,005) | $38,785,222 | 11 |
| Ansem pump-wallet selloff coins | $303,418 ($189,496) | $46,723,742 | 1 |

30-day totals apply today's membership to past days. STONK carries $2,456,661 (93.9%) of the stock-paired total. None is under the $100,000 pause line.

**Volume caveat shown:** none today.

## Story changes

- **Post-quantum coins:** current. Adam Back's newest post (2026-12-14 08:53 UTC) is a jab at people "who learned about cryptography in the last few weeks, AI assisted"; his 2026-12-13 post on the SHRINCS+521r1 upgrade is still in the results. New source read: @XMoney posted on 2026-12-05 that X Money is "post-quantum ready" (e3:5), a company's statement about its own product. Signals and summary are unchanged from 2026-12-14.
- **Super Intelligence coins:** none of Elon Musk's 19 latest posts uses "super intelligence"; "We are in the Singularity" (2026-12-14) is still among them.
- **Asian Lives Matter coins:** nothing new; CZ's only returned post is the "💯" reply of 2026-12-10.
- **Ansem pump-wallet selloff coins and Ni hao cat coins:** the search of Ansem's posts returned nothing today (e1:1), so neither story was re-read. The selloff story's newest source is from 2026-11-24.
- **Coins paired with tokenized stocks:** newest Basket post is still that of 2026-12-06.

## Failures and refunds

- **X searches:** 18 calls, all billed (about 11 credits each). Eleven returned no posts: the searches of @blknoiz06, @toly and @Blockstream, the "memecoin meta" trend query, both cluster searches (e2) and five of six follow-ups (e3:0 to e3:4).
- **Page scraper:** not called. A free probe at about 07:02 UTC returned 404 (not live), as on 2026-12-05, 06 and 14.
- **StonkFun's 2026-12-14 day:** not published (above).
- **Graphite and Binance Alpha supply-side revenue:** refunded (above).

## Pump and FOMO panels

- **Planned:** 62 batches, 616 calls: 29 collected coins plus 113 other tracked coins; 210 coins skipped for the ceiling. plannedCredits 3,788 of a 3,800 ceiling; reservedByOtherBatchesCredits 1,160.
- **Called:** all 62, each once with its planned key, by four parallel agents in blocks (p1–16, p17–32, p33–47, p48–62), so strict global order was not kept. None skipped for the budget.
- **Billed:** 3,216 credits.
- **Outcomes:** 516 of 616 delivered (291 delivered_with_caveats, 116 delivered, 109 delivered_empty); 48 seller_error and 4 negative_result (refunded); 48 not run by Frames and not charged (45 of the 48 `pump.coin` calls and 3 FOMO token calls).
- **Request fidelity, machine-checked:** every `frames_invoke_tools` input in the session and agent transcripts was compared with its request file (calls, order, arguments, key, max_usd, search_ids): 75 invocations, 75 identical, none sent twice. The 75 saved files have 75 unique run ids and match their requests by tool id and order.

## Billed credits

**4,093** over 75 unique run ids (sum of billing.charged_credits), of the 10,000 budget and within the 5,000 dailyCreditCeiling.
- **877 outside the panels** (job limit 1,200): f1–f6 594, c1 37, c2 19, d1 25, d2 7, e1 108, e2 22, e3 65.
- **3,216 for the panels** (job limit 3,800).

frames_get_usage after the run: 939,557 credits available (0 monthly allowance, 939,557 purchased). At the start: 943,632 (0 monthly, 943,632 purchased). The balance fell by 4,075, 18 less than the ledger sum; the difference was not traced.

## Release

- `npm run lamble -- refresh` ingested the run (705 calls, +4,467 observations, 0 revisions) and published **rel-20261215T065747Z-27b9cba9**.
- **Weekly editions:** none new (Tuesday); 2026-W49 and 2026-W50 stay frozen.
- **Articles:** wrote daily-2026-12-15; state-of-the-trenches-2026-w50 unchanged; coin-stonk-solana-6gmafs-2026-w51 and narrative-stock-paired-coins-2026-w51 pinned.

## Checks

`npx tsc --noEmit`, `npm run lint`, `node --experimental-strip-types --test tests/frames-data.test.mjs` (12 pass), `npm test` (146 pass), `npm run build` and `git diff --check` pass; no credentials found in raw files. Run on Node 22 (AGENTS.md asks for Node 24; only Node 22 is installed here). The page was not inspected in a browser.

## Needs the owner

- **Two leads are one source away from a narrative:** Etchy ($1.7 million, second day) and on-chain model weights ($4.8 million, new). Keyword X search has returned nothing for any lead since at least 2026-12-13 and the scraper is not live, so a small new story cannot get its independent source through the registry's two routes. A second search or scrape route needs your approval.
- **At the cap, either lead would replace the smallest narrative** (Ansem pump-wallet selloff coins, $303,418), which would be paused.
- **X Money coins:** if "xpayllc" should count as naming X Money, a third qualifying coin would make this a narrative; the official account is now a readable source.
- **The "memecoin meta" trend query** has returned nothing for three days at about 11 credits a day; consider dropping it.
- **Ansem pump-wallet selloff coins** and **Ni hao cat coins** are one coin each with no source newer than 2026-12-02; both are above the pause line, so the rules keep them.
- **StonkFun publishes late** five days running; its venue row shows no fee figures.
- **Pump coin route** is still not run by Frames (45 of 48 calls).
