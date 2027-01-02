# LAMBLE daily refresh 2027-01-02 (run 20270102T065814Z)

Normalized with `--prior research/lamble/20270101T065817Z` (financial anchor 2027-01-01, earlier than today's).

## New narratives: none

No lead could be created today, because `normalize.py` requires a saved X post as a new narrative's signal and **X search** (`bazaar.twitter-use-x402atlas-com-search`) is down for the fifteenth day. All 11 requests (e1 10, e2 1) returned HTTP 502 or were blocked by Frames as `tool_unreliable_this_run`, at 0 credits. The **page scraper** (`mpp.firecrawl.post.v1-scrape`) still returns HTTP 404 on a free probe and was not called.

- **Grok 5 game coins** are the strongest lead: $2,984,753 over four unflagged coins, three of them above $50,000, and press coverage dated 2027-01-01. The third coin is a copy of the first.
- **Self-replicating coins (SIR)** are the largest lead at $11,993,711, but no independent source was found.

## Cluster and lead decisions (curation.json `clusterDecisions`)

`discover.py` found one theme cluster (k-self). The other leads come from earlier deferrals, the scout and a manual read of the sweep. Press was read as web search results and one page fetch outside Frames. No scout lead had status `confirmed`.

| Lead | Decision | Reason |
|---|---|---|
| k-self | deferred | Today's only cluster (d1); it continues yesterday's k-self-replicating lead. Large Meme $7,218,451, Self-Improving Replicator (SIR) $3,874,240, self-replicating faucet $691,556 and a self-replicating Fart coin on Meteora DBC $209,464, $11,993,711 together. The link between them is now in their own metadata: Large Meme says it is "built on SIR" and, outside the sweep, Spontaneous Replicating Fart ($194,835) says "Launched on SIR launchpad" (d3, d4). Large Meme traded 55 times its market cap. Web searches on 2027-01-01 and today found no independent source for SIR, which a new narrative needs, and the X search failed (e2:0). |
| k-grok-games | deferred | New lead, found outside the clusters: coins about games built by xAI's Grok 5. Grok Boy on Pump.fun $1,518,625, Grok Games Studio $1,347,447 ("A Grok agent builds it in 3D"), a second Grok Boy on Meteora DBC $75,186 ("loaded with 16 free AI-built games") and Grok Theft Auto $43,495, $2,984,753 together without a quarantine flag (d1, d2, d3, d4). DIABLO by Grok5 ($3,855,192) and CreateMeAGame ($1,475,089) are quarantined for extreme 24h moves. The story has an independent source: cryptobriefing.com reported on 2027-01-01 that Elon Musk said Grok 5 built a browser game in hours without a game engine (read outside Frames); it mentions no coin. Two weaknesses: the third coin above $50,000 is a copy of Grok Boy, and the larger Grok Boy has no description. Not created because normalize.py requires a saved X post as a new narrative's signal and X search is down (e1, e2). No coin is shown to be linked to xAI or Musk. |
| k-rattle | rejected | Re-checked (d3). The three Pump.fun coins that name Anthropic's Rattle language fell under the $500,000 bar: rat-sdk $204,078, Rattle Client $75,050 and Rattlesnake $54,457, $333,585 together, down from $667,386. The press coverage is from December and no post could be read. No coin is shown to be linked to Anthropic. |
| k-春晚吉祥物 | deferred | Re-checked (d1, d3). Four coins trade $465,335 together, under the $500,000 bar on their own: 善绵绵 $418,729, 美祥善 $39,078, 善美祥 $7,215 and 三“羊”开泰 $313. Kept open only to be judged with k-羊年. A web search today shows a Bitrue article that says 善绵绵 is inspired by the 2027 Spring Festival gala mascots and is not an official CCTV product. |
| k-羊年 | deferred | Re-checked (d1, d3). Two coins above the $50,000 volume bar name the 2027 goat year in their own metadata: 三羊开泰 (0x31a2...) $247,161, whose price fell 93% in 24h, and the new 喜气羊羊 (0x4ac5...) $175,607. 大风起兮云飞扬 (飞羊🔥🔥🔥) $78,485, an older 三羊开泰 $3,729 and 火羊 (丁未) $1,927 bring the group to $506,909. Other sheep-named coins do not name the year or are quarantined. No saved source, and X search is down. Chinese New Year has not come yet, so the lead stays open. |
| k-druk | rejected | Re-checked (d1, d3). The Druk coins collapsed: The Thunder Dragon $444,243, Druk (雷龙) $25,211, GMC on Four.meme $2,659 and Bhutanese $1,563, $473,676 together, down from $2,347,334 and under the $500,000 bar. Only one is above $50,000, and no source explained the launches. |
| k-ai-inference | deferred | Re-checked (d1, d3); the AI inference market narrative is paused. Orbio.so $1,038,464, Raeto $47,635 and Inferon AI $42,043, $1,128,142 together. That is above the $500,000 bar, but one coin carries 92% of it and no current source could be read (X search and the page scraper are down), which replacing a narrative at the cap requires. |
| k-2027 | rejected | Re-checked (d1). 8 PROJECT 2027 or P27 coins on Pump.fun are in the sweep; 6 carry a quarantine flag or record. The other 2 trade $482,349 together; three are needed. One description says the person behind the United Gold Reserve coin is behind Project 2027; that is the coin's own claim, and no source describes the project. |
| k-future | rejected | Scout lead, not among today's clusters. Its coins ($643,976 at the scout's last look) are PROJECT 2027 copies and Live Until 2027, which share the word "future" and no source. See k-2027. |
| k-official-reserve | rejected | Re-checked (d1). 18 Solana coins with official-sounding reserve, federal, banking or fund names are in the sweep; 15 carry a quarantine flag or record. The other 3 trade $2,063,481 together. No independent source describes a real event behind them. |

## Member changes

- **Archived** (under $1,000 of 24h volume on two consecutive observations; membership stays open): SpaceX Super Intelligence (SpaceXSI, Flap, 0x0f2e..., Super Intelligence coins): $638, then $572.
- **Added, removed, paused, resumed, retired:** none. 6 active narratives, 25 collected coins (26 yesterday).
- **Watch** (first window under $1,000): Quinnie AI (QUINNIE) $80 and Quantum Pepe (QEPE) $800. mihao on BNB Chain recovered to $1,598.
- **Not added:** leanboy ($LEANBOY, $2,512,913) names post-quantum signatures, which fits Post-quantum coins. It carries no flag today, but it was quarantined yesterday for an extreme 24h move and stays quarantined. Grok Games Studio and DIABLO by Grok5 trade against a token whose contract starts SPCXxc, but their metadata does not mention a stock pairing, so they were not added to Coins paired with tokenized stocks.
- **Candidates:** 219 recorded: 150 rejected, 48 quarantined, 21 deferred.
- **dailyEvidence:** unchanged; 10 calls.

## Data vs 2027-01-01

**Anchors**
- **Financial:** 2027-01-02; the last complete UTC day is 2027-01-01.
- **Chart:** 2027-01-02 05:00 UTC. **Daily bars** end 2027-01-02 00:00 UTC.
- 150 token-days reconciled, largest relative gap 2.2e-10. 4,583 OHLC bars checked.

| Metric | 2027-01-02 run | 2027-01-01 run |
|---|---|---|
| Covered fee subtotal, 24h | $1,629,796 | $1,748,821 |
| Pump.fun fees, 24h | $1,106,348 | $1,071,972 |
| Flap fees, 24h | $411,306 | $534,762 |
| Indexed launches, 24h (14 venues) | 94,242 | 91,710 |
| Indexed completions, 24h (11 venues) | 2,504 | 2,140 |
| Creator earnings, 24h (16 venues) | $598,439 | $630,624 |
| Creator earnings, 30 days (16 venues) | $23,166,631 | $23,578,011 |

| Narrative | 24h volume (2027-01-01 run) | 30-day volume | Coins | Largest coin |
|---|---|---|---|---|
| Coins paired with tokenized stocks | $1,889,682 ($2,766,529) | $121,737,978 | 6 | STONK 96.3% |
| Zcash launchpad coins | $745,529 ($1,852,596) | $18,776,256 | 3 | ZCAT 81.9% |
| Ansem pump-wallet selloff coins | $364,211 ($1,735,350) | $15,985,753 | 1 | ANSEM 100% |
| Super Intelligence coins | $322,811 ($357,403) | $25,553,582 | 3 | SI (Super Inu) 76.1% |
| Post-quantum coins | $281,974 ($267,618) | $39,150,411 | 10 | BBLX 26.7% |
| Ni hao cat coins | $281,881 ($354,653) | $17,179,134 | 2 | mihao (Solana) 99.4% |

- 30-day totals apply today's membership to past days.
- **Volume caveats shown:** none.
- **StonkFun** windows are null (unknown, not zero) again. It is outside the subtotal, which is complete.
- **Financial revisions by the source:** DefiLlama restated 2,353 daily values: 2,261 for Clanker (2024-11-12 to 2026-12-19) and 92 for Genius.fun (2026-11-05 to 2026-12-15). Both are in the fee subtotal, so some past days of its history moved. The original values are kept.

## Story changes

No post or page was saved, so signals are unchanged. Notices and interpretations of all six narratives record today's failed checks and volumes. The summary of Super Intelligence coins records the archived coin.

## Failures and refunds

- X search: 11 of 11 failed.
- DefiLlama: 57 of 57 delivered.
- Every request file was compared with the call actually sent (76 batches); none differed.
- d3 and d4 are extra Codex lookups for the leads (5 credits).

## Pump and FOMO panels

- **Planned and called:** 62 batches, 615 calls, for 25 collected and 117 other coins; 222 coins skipped for the job's 3,800-credit ceiling. plannedCredits 3,782; reservedByOtherBatchesCredits 1,110. Six agents ran them in parallel blocks, so strict global order was not kept. No planned batch was skipped.
- **Outcomes:** 504 delivered (111 of them empty) and 111 not delivered: 61 `seller_error`, 45 `cross_run_undelivered` and 5 `tool_charged_no_delivery_this_run`.
- `pump.coin` delivered 0 of 47 calls (sixteenth day). `fomo.token` delivered 31 of 95.
- **Billed:** 627 credits.

## Billed credits

**979 credits** over 76 unique run ids: 352 outside the panels (limit 1,200) and 627 for the panels. Budget 10,000; dailyCreditCeiling 5,000.

frames_get_usage showed 976,400 available credits at the start and 975,476 after the last call, a fall of 924, 55 less than the ledger sum; not traced (a similar gap as on earlier days). Left: 129,026 of the monthly allowance and 846,449 purchased. Today's calls used the allowance only.

## Release

- Published **rel-20270102T065814Z-45d27021** (698 calls ingested, +6,380 observations, 2,353 revisions, 0 warnings).
- **Weekly editions:** 2026-W51 and 2026-W52 unchanged.
- **Changes feed:** 31 entries, 8 of them price changes (largest: PQA +56%, GLORP -46%). Trend label: Ansem pump-wallet selloff coins moved from steady to rising, although its 24h volume fell 79.0%.
- **New article:** daily-2027-01-02. The W52 article is unchanged.

## For the owner

- **Approve another X search route, or another accepted signal.** Fifteen days without X search block every new narrative; the Grok 5 game lead is the latest. Today's free catalog search lists `native.best.x-search-posts` (usually about $0.0014 a call, 73% delivered over 15 samples) and `bazaar.x402-freeq-one-tools-x-search` ($0.004, 97% over 388). None was called: `docs/data/providers.json` has not onboarded them, and `normalize.py` reads the current tool's post format.
- **Does a quarantine for an extreme 24h move expire?** leanboy would qualify for Post-quantum coins today without yesterday's record.
- **Should a copy count as a constituent?** The Grok 5 game lead reaches three coins only with a second Grok Boy.
- **The Ansem trend label** says rising on a day its volume fell 79.0%; the label's window may need a look.
- **The panel budget covers far more coins than are planned.** `docs/data/jobs.json` `framesPricing` still assumes the $0.005 minimum fee, so the planner reserved 3,782 credits for calls that cost 627 and skipped 222 coins.
- **`pump.coin` has delivered nothing for sixteen days.**

## Checks

Run with Node 24 before merging: `npx tsc --noEmit`, `npm run lint`, `tests/frames-data.test.mjs`, `npm test`, `npm run build`, `git diff --cached --check`, the smoke test, and a scan for credential-like text in raw files. The results are in the pull request, which is merged only if all of them pass.
