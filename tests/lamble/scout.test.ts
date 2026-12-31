/**
 * The hourly scout (scripts/frames-refresh/scout.py, docs/prompts/scout.md) and the site's Just spotted loader
 * (src/lib/lamble/site/spotted.ts). Offline: Frames responses are retained daily-run bodies or synthetic bodies
 * shaped like them. Imports nothing outside node built-ins and the repository, so the hourly routine can run it
 * without installing packages.
 */
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";

import { compileBlocklist, scrubBlocked } from "../../src/lib/lamble/blocked.ts";
import { LIVE_SPOTTED_REVALIDATE, LIVE_SPOTTED_URL, SPOTTED_STALE_SECONDS, loadLiveSpotted, loadSpotted, mergeTracked, parseSpotted, type SpottedLead } from "../../src/lib/lamble/site/spotted.ts";

const repo = process.cwd();
const SCOUT = path.join(repo, "scripts/frames-refresh/scout.py");
const PLAN = path.join(repo, "scripts/frames-refresh/plan.py");
const registry = JSON.parse(readFileSync(path.join(repo, "docs/prompts/refresh-market-data.sources.json"), "utf8"));
const jobs = JSON.parse(readFileSync(path.join(repo, "docs/data/jobs.json"), "utf8"));
const scoutJob = jobs.jobs.find((j: { id: string }) => j.id === "scout");
const blocked = JSON.parse(readFileSync(path.join(repo, "docs/data/blocked.json"), "utf8"));
const baseline = path.join(repo, registry.references.latestRefreshRun);
const tracked = new Set<string>(registry.poolUniverse.map((u: { tokenId: string }) => u.tokenId));

const runName = (t: number) => new Date(t * 1000).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
const runTime = (name: string) => Date.UTC(+name.slice(0, 4), +name.slice(4, 6) - 1, +name.slice(6, 8), +name.slice(9, 11), +name.slice(11, 13), +name.slice(13, 15)) / 1000;
const BASE_T = runTime(path.basename(baseline));
const json = (f: string) => JSON.parse(readFileSync(f, "utf8"));

function sandbox() {
  const root = mkdtempSync(path.join(os.tmpdir(), "lamble-scout-"));
  const env = { ...process.env, LAMBLE_LIVE_DIR: path.join(root, "live"), LAMBLE_SCOUT_DIR: path.join(root, "scout") };
  const py = (...args: string[]) => spawnSync("python3", [SCOUT, ...args], { encoding: "utf8", env });
  return { root, env, py, live: path.join(root, "live"), scouts: path.join(root, "scout"), done: () => rmSync(root, { recursive: true, force: true }) };
}

/** A completed Frames run answering raw/<batch>-request.json, one body per call. */
function answer(run: string, batch: string, body: (seq: number, call: { id: string; args: Record<string, unknown> }) => unknown, credits: number) {
  const req = json(path.join(run, `raw/${batch}-request.json`));
  writeFileSync(
    path.join(run, `raw/${batch}.json`),
    JSON.stringify({
      run_id: `run_test_${path.basename(run)}_${batch}`,
      status: "completed",
      billing: { charged_credits: credits },
      result: { calls: req.calls.map((c: { id: string; args: Record<string, unknown> }, seq: number) => ({ seq, tool_id: c.id, delivered: true, body: body(seq, c) })) },
    }),
  );
}

// Three Pump.fun coins sharing an invented theme word, two hours old, above the member bar: one cluster no daily decision covers.
const SOL = "So11111111111111111111111111111111111111112";
const coins = [1, 2, 3].map((i) => ({ address: `Zorb${i}LaXzorbLaXzorbLaXzorbLaXzorb${i}pump`, symbol: `ZBX${i}`, volume: 300_000 * i }));

function syntheticSweep(run: string, tokens = coins) {
  const t = runTime(path.basename(run));
  answer(
    run,
    "d1",
    (_seq, call) => {
      const aliases = [...String(call.args.query).matchAll(/(\w+):filterTokens\(/g)].map((m) => m[1]!);
      const rows = tokens.map((c) => ({ asset: { address: c.address, networkId: 1399811149 }, pair: { address: `pool${c.symbol}`, token0: c.address, token1: SOL, networkId: 1399811149, createdAt: t - 7200 }, priceUSD: "0.0004", circulatingMarketCap: "400000", change24: "2.5", volume24: String(c.volume), liquidity: "50000" }));
      return { data: Object.fromEntries((aliases.length ? aliases : ["filterTokens"]).map((a) => [a, { results: a === "solana_fresh" ? rows : [] }])) };
    },
    25,
  );
}

function syntheticNames(run: string, tokens: (typeof coins[number] & { theme?: string })[] = coins) {
  answer(
    run,
    "d2",
    () => ({
      data: {
        t0: [
          ...tokens.map((c) => ({ address: c.address, name: `${c.theme ?? "Zorblax"} ${c.symbol}`, symbol: c.symbol, networkId: 1399811149, info: { description: "" }, launchpad: { launchpadName: "Pump.fun" } })),
          { address: SOL, name: "Wrapped SOL", symbol: "SOL", networkId: 1399811149, info: { description: "" }, launchpad: null },
        ],
      },
    }),
    7,
  );
}

const post = (id: string, text: string, t: number) => ({ id, text, created_at: new Date(t * 1000).toISOString().replace(/\.\d{3}Z$/, "Z"), author: { screen_name: "zorb_news", name: "Zorb News" } });

function startRun(s: ReturnType<typeof sandbox>, t: number) {
  const r = s.py("start", "--at", runName(t));
  assert.equal(r.status, 0, r.stderr || r.stdout);
  return path.join(s.scouts, runName(t));
}

test("plan.py scout adds a fresh-launch window to the sweep only for scout runs, with its own idempotency keys", () => {
  const s = sandbox();
  try {
    const daily = path.join(s.root, "lamble", "20261113T072600Z");
    assert.equal(spawnSync("python3", [PLAN, daily, "discover"], { encoding: "utf8" }).status, 0);
    const scout = path.join(s.root, "scout", "20261113T072600Z");
    assert.equal(spawnSync("python3", [PLAN, scout, "scout"], { encoding: "utf8" }).status, 0);
    const d = json(path.join(daily, "raw/d1-request.json"));
    const sc = json(path.join(scout, "raw/d1-request.json"));
    assert.equal(d.idempotency_key, "lamble-20261113T072600Z-d1");
    assert.equal(sc.idempotency_key, "lamble-scout-20261113T072600Z-d1");
    assert.equal(sc.calls.length, d.calls.length, "the scout sweep costs the same number of calls as the daily one");
    assert.equal(existsSync(path.join(scout, "raw/e1-request.json")), false, "no evidence batch: story checks are planned by scout.py");
    assert.ok(!JSON.stringify(d).includes("_fresh"), "the daily sweep is unchanged");
    for (const { args: { query } } of [...d.calls, ...sc.calls]) {
      assert.equal(query.match(/asset:token\{address networkId\}/g)?.length ?? 0, query.match(/:filterTokens\(/g)?.length ?? 0);
    }
    const fresh = Number(registry.discovery.scout.freshWindowHours) * 3600;
    for (const group of Object.keys(registry.discovery.sweepGroups)) {
      const q = sc.calls.map((c: { args: { query: string } }) => c.args.query).find((x: string) => x.includes(`${group}_active:`));
      assert.match(q, new RegExp(`${group}_fresh:filterTokens\\(filters:\\{launchpadName:\\[[^\\]]*\\],liquidity:\\{gt:${registry.discovery.minLiquidityUsd}\\},volume24:\\{gt:${registry.narrativeRules.addMember.minVolume24Usd}\\},createdAt:\\{gt:${runTime("20261113T072600Z") - fresh}\\}`));
    }
    const misplaced = spawnSync("python3", [PLAN, path.join(s.root, "lamble", "20261113T082600Z"), "scout"], { encoding: "utf8" });
    assert.notEqual(misplaced.status, 0, "a scout run outside research/scout/ is refused");
  } finally {
    s.done();
  }
});

test("Scout assigns each cap and volume only to the reported asset on either side of a pair", () => {
  const s = sandbox();
  try {
    const run = startRun(s, BASE_T + 3600);
    const tol = coins[0]!;
    const sol = coins[1]!;
    syntheticSweep(run, [tol, sol]);
    const file = path.join(run, "raw/d1.json");
    const batch = json(file);
    const rows = batch.result.calls.find((c: { body: { data: Record<string, unknown> } }) => c.body.data.solana_fresh).body.data.solana_fresh.results;
    // As in #1007 the busier pair contains two launchpad coins. Reverse the second pool's order too.
    rows[0].pair.token1 = sol.address;
    Object.assign(rows[0], { circulatingMarketCap: "354299", volume24: "73492" });
    Object.assign(rows[1].pair, { token0: SOL, token1: sol.address });
    Object.assign(rows[1], { circulatingMarketCap: "11312", volume24: "71832" });
    rows.push({ ...rows[1], volume24: "1000", circulatingMarketCap: "111" });
    writeFileSync(file, JSON.stringify(batch));
    assert.equal(JSON.parse(s.py("names", run).stdout).lookups, 2, "the quote currency has no sweep of its own");
    syntheticNames(run, [tol, sol]);
    const check = s.py("check", run);
    assert.equal(check.status, 0, check.stderr);
    const pub = s.py("publish", run);
    assert.equal(pub.status, 0, pub.stderr);
    const published = json(path.join(s.live, "spotted.json")).coins;
    assert.deepEqual(published.map((c: { address: string; mcapUsd: number; volume24Usd: number }) => [c.address, c.mcapUsd, c.volume24Usd]), [
      [tol.address, 354299, 73492], [sol.address, 11312, 71832],
    ]);
    for (const asset of [undefined, null, { address: tol.address, networkId: 56 }, { address: coins[2]!.address, networkId: 1399811149 }]) {
      rows[0].asset = asset;
      writeFileSync(file, JSON.stringify(batch));
      const invalid = s.py("check", run);
      assert.notEqual(invalid.status, 0);
      assert.match(invalid.stderr, /sweep asset/);
    }

    // Replaying the same pools without asset identity must omit the ambiguous shared pair.
    const request = path.join(run, "raw/d1-request.json");
    writeFileSync(request, readFileSync(request, "utf8").replaceAll("asset:token{address networkId} ", ""));
    for (const row of rows) delete row.asset;
    writeFileSync(file, JSON.stringify(batch));
    const replay = s.py("check", run);
    assert.equal(replay.status, 0, replay.stderr);
    const discovery = json(path.join(run, "discovery.json"));
    assert.equal(discovery.ambiguousSweepRows, 1);
    assert.equal(discovery.candidates.length, 1);
    assert.equal(discovery.candidates[0].address, sol.address);
    assert.equal(discovery.candidates[0].mcapUsd, 11312);
  } finally {
    s.done();
  }
});

test("a new theme is checked once, published only with its sources, and remembered", () => {
  const s = sandbox();
  try {
    const t1 = BASE_T + 3600;
    const run = startRun(s, t1);
    syntheticSweep(run);
    assert.equal(s.py("names", run).status, 0);
    syntheticNames(run);
    const check = s.py("check", run);
    assert.equal(check.status, 0, check.stderr);
    const out = JSON.parse(check.stdout);
    const todo = out.toDecide.find((x: { clusterId: string }) => x.clusterId === "k-zorblax");
    assert.ok(todo, "the invented theme is escalated");
    const e1 = json(path.join(run, "raw/e1-request.json"));
    assert.ok(e1.calls.length <= scoutJob.pagination.maxStorySearchesPerRun);
    assert.equal(e1.idempotency_key, `lamble-scout-${runName(t1)}-e1`);
    assert.ok(e1.calls.some((c: { args: { words: string } }) => c.args.words === "zorblax $ZBX3"), "theme word next to the leading ticker");
    const seq = e1.calls.findIndex((c: { args: { words: string } }) => c.args.words === "zorblax $ZBX3");
    answer(run, "e1", (i) => ({ tweets: i === seq ? [post("1001", "Zorblax festival announced for Friday, coins named after it are trading.", t1 - 1800), post("1002", "CA: Zorb... 100x gem", t1 - 600)] : [] }), 11);

    const decide = (d: unknown) => writeFileSync(path.join(run, "decisions.json"), JSON.stringify(d));
    const others = Object.fromEntries(out.toDecide.filter((x: { clusterId: string }) => x.clusterId !== "k-zorblax").map((x: { clusterId: string }) => [x.clusterId, { decision: "deferred", reason: "Not part of this test's fixture." }]));
    assert.notEqual(s.py("publish", run).status, 0, "every escalated theme needs a decision");
    decide({ ...others, "k-zorblax": { decision: "confirmed", title: "Zorblax festival coins", sourceSays: "A post says a Zorblax festival was announced for Friday.", sources: [`e1:${seq}#9999`], reason: "One post about the festival itself." } });
    assert.match(s.py("publish", run).stderr, /not a post saved/, "a source must be a post this run saved");
    decide({ ...others, "k-zorblax": { decision: "confirmed", title: "Zorblax festival coins", sourceSays: "A post says a Zorblax festival was announced for Friday.", sources: [], reason: "One post about the festival itself." } });
    assert.notEqual(s.py("publish", run).status, 0, "confirmed needs a source");
    decide({ ...others, "k-unknown": { decision: "rejected", reason: "Not escalated in this run." } });
    assert.notEqual(s.py("publish", run).status, 0, "only escalated themes can be decided");
    decide({ ...others, "k-zorblax": { decision: "confirmed", title: "Zorblax festival coins", sourceSays: "A post says a Zorblax festival was announced for Friday.", sources: [`e1:${seq}#1001`], reason: "One post about the festival itself; the other is a shill." } });
    const pub = s.py("publish", run);
    assert.equal(pub.status, 0, pub.stderr);

    const spotted = json(path.join(s.live, "spotted.json"));
    const lead = spotted.leads.find((l: { id: string }) => l.id === "k-zorblax");
    assert.equal(lead.status, "confirmed");
    assert.equal(lead.sources[0].url, "https://x.com/zorb_news/status/1001");
    assert.equal(lead.size, 3);
    assert.deepEqual(
      spotted.coins.filter((c: { symbol: string }) => c.symbol.startsWith("ZBX")).map((c: { symbol: string; leadIds: string[] }) => [c.symbol, c.leadIds.includes("k-zorblax")]),
      [["ZBX3", true], ["ZBX2", true], ["ZBX1", true]],
      "new coins, largest volume first, linked to their theme",
    );
    const ledger = json(path.join(s.live, "scout-ledger.json"));
    assert.equal(ledger.days[new Date(t1 * 1000).toISOString().slice(0, 10)].runs[runName(t1)], 25 + 7 + 11);

    // The site shows it: confirmed with its post, and the three new coins.
    process.env.LAMBLE_LIVE_DIR = s.live;
    const site = loadSpotted(t1 + 600)!;
    assert.ok(site && !site.stale);
    assert.equal(site.leads.find((l) => l.id === "k-zorblax")?.sources[0]?.author, "zorb_news");
    assert.ok(site.leads.every((l) => l.status === "confirmed" || l.status === "tracked"), "unchecked, deferred and rejected themes are never shown");
    assert.equal(loadSpotted(t1 + SPOTTED_STALE_SECONDS + 1)!.stale, true, "three missed runs mark the file stale");

    // An hour later the same theme is not paid for again, and keeps its first-spotted time.
    const t2 = t1 + 3600;
    const run2 = startRun(s, t2);
    syntheticSweep(run2);
    assert.equal(s.py("names", run2).status, 0);
    syntheticNames(run2);
    const check2 = JSON.parse(s.py("check", run2).stdout);
    assert.ok(!check2.toDecide.some((x: { clusterId: string }) => x.clusterId === "k-zorblax"), "a confirmed theme is not searched again");
    assert.equal(existsSync(path.join(run2, "raw/e1-request.json")), false, "nothing to search, nothing to pay for");
    const pub2 = s.py("publish", run2);
    assert.equal(pub2.status, 0, pub2.stderr);
    const again = json(path.join(s.live, "spotted.json")).leads.find((l: { id: string }) => l.id === "k-zorblax");
    assert.equal(again.status, "confirmed");
    assert.equal(again.firstSpottedAt, lead.firstSpottedAt);
    assert.deepEqual(again.sources, lead.sources);
    assert.equal(json(path.join(s.live, "scout-ledger.json")).days[new Date(t2 * 1000).toISOString().slice(0, 10)].runs[runName(t2)], 25 + 7);
  } finally {
    delete process.env.LAMBLE_LIVE_DIR;
    s.done();
  }
});

test("a text seller error leaves the theme unchecked and eligible next hour without losing coins or spend", () => {
  const s = sandbox();
  try {
    const t = BASE_T + 3600;
    const sweep = (at: number) => {
      const run = startRun(s, at);
      syntheticSweep(run);
      assert.equal(s.py("names", run).status, 0);
      syntheticNames(run);
      const check = s.py("check", run);
      assert.equal(check.status, 0, check.stderr);
      assert.ok(JSON.parse(check.stdout).toDecide.some((e: { clusterId: string }) => e.clusterId === "k-zorblax"));
      return run;
    };
    const run = sweep(t);
    answer(run, "e1", () => "error code: 502", 0);
    const file = path.join(run, "raw/e1.json");
    const batch = json(file);
    for (const call of batch.result.calls) Object.assign(call, { delivered: false, outcome: "seller_error" });
    writeFileSync(file, JSON.stringify(batch));
    assert.equal(s.py("record", run).status, 0);
    const pub = s.py("publish", run);
    assert.equal(pub.status, 0, pub.stderr);
    const summary = JSON.parse(pub.stdout);
    assert.deepEqual(summary.public, { coins: 3, leads: 0 });
    assert.equal(summary.dayCredits, 25 + 7);
    const lead = json(path.join(s.live, "spotted.json")).leads.find((l: { id: string }) => l.id === "k-zorblax");
    assert.equal(lead.status, "spotted");
    assert.equal(lead.checkedAt, null);
    for (const body of ["error code: 502", { tweets: "bad list" }, { tweets: [null, { id: "1" }] }]) {
      answer(run, "e1", () => body, 0);
      const malformed = s.py("publish", run);
      assert.equal(malformed.status, 0, malformed.stderr);
      assert.equal(JSON.parse(malformed.stdout).leads.spotted, 1);
    }
    sweep(t + 3600);
  } finally {
    s.done();
  }
});

test("mixed searches require decisions only for delivered themes and reject failed sources", () => {
  const s = sandbox();
  try {
    const t = BASE_T + 3600;
    const run = startRun(s, t);
    const both = [...coins, ...coins.map((c) => ({ ...c, address: c.address.replace("Zorb", "Test"), symbol: `ABC${c.symbol.slice(-1)}`, theme: "Quuxland" }))];
    syntheticSweep(run, both);
    assert.equal(s.py("names", run).status, 0);
    syntheticNames(run, both);
    const check = s.py("check", run);
    assert.equal(check.status, 0, check.stderr);
    const queries = json(path.join(run, "raw/e1-request.json")).calls.map((c: { args: { words: string } }) => c.args.words);
    assert.deepEqual(queries, ["quuxland $ABC3", "zorblax $ZBX3"]);
    answer(run, "e1", () => ({ tweets: [] }), 11);
    const file = path.join(run, "raw/e1.json");
    const batch = json(file);
    const [failed, ok] = batch.result.calls;
    Object.assign(failed, { delivered: false, outcome: "seller_error", body: { tweets: [post("101", "Undelivered post", t)] } });
    writeFileSync(file, JSON.stringify(batch));
    assert.match(s.py("publish", run).stderr, /missing .*k-zorblax/, "a delivered empty list still needs a decision");
    ok.body.tweets = [null, "bad row", { id: "102", author: "bad" }, post("103", "Zorblax festival announced", t)];
    writeFileSync(file, JSON.stringify(batch));
    assert.equal(s.py("followups", run, "Zorblax festival").status, 0);
    answer(run, "e2", () => "error code: 502", 0);
    const decide = (ref: string, extra = {}) => writeFileSync(path.join(run, "decisions.json"), JSON.stringify({
      "k-zorblax": { decision: "confirmed", title: "Zorblax festival", sourceSays: "A post announces the Zorblax festival.", sources: [ref], reason: "One festival announcement." }, ...extra,
    }));
    decide("e1:1#103", { "k-quuxland": { decision: "deferred", reason: "Search unavailable." } });
    assert.match(s.py("publish", run).stderr, /omit decisions .*k-quuxland/);
    for (const ref of ["e1:0#101", "e1:1#102", "e2:0#103"]) {
      decide(ref);
      assert.match(s.py("publish", run).stderr, /not a post saved/);
    }
    decide("e1:1#103");
    const pub = s.py("publish", run);
    assert.equal(pub.status, 0, pub.stderr);
    assert.equal(JSON.parse(pub.stdout).credits, 25 + 7 + 11);
    const [confirmed, unchecked] = json(path.join(s.live, "spotted.json")).leads;
    assert.equal(confirmed.status, "confirmed");
    assert.equal(confirmed.sources[0].query, queries[1]);
    assert.equal(unchecked.status, "spotted");
    assert.equal(unchecked.checkedAt, null);
  } finally {
    s.done();
  }
});

test("a rejected theme is hidden and not paid for again within its re-check window", () => {
  const s = sandbox();
  try {
    const t1 = BASE_T + 3600;
    const run = startRun(s, t1);
    syntheticSweep(run);
    s.py("names", run);
    syntheticNames(run);
    const out = JSON.parse(s.py("check", run).stdout);
    answer(run, "e1", () => ({ tweets: [] }), 11);
    writeFileSync(path.join(run, "decisions.json"), JSON.stringify(Object.fromEntries(out.toDecide.map((x: { clusterId: string }) => [x.clusterId, { decision: "rejected", reason: "No post about a story, only tickers." }]))));
    assert.equal(s.py("publish", run).status, 0);
    process.env.LAMBLE_LIVE_DIR = s.live;
    assert.equal(loadSpotted(t1)!.leads.some((l) => l.id === "k-zorblax"), false);
    const later = startRun(s, t1 + 2 * 3600);
    syntheticSweep(later);
    s.py("names", later);
    syntheticNames(later);
    assert.ok(!JSON.parse(s.py("check", later).stdout).toDecide.some((x: { clusterId: string }) => x.clusterId === "k-zorblax"), "remembered, not searched again");
  } finally {
    delete process.env.LAMBLE_LIVE_DIR;
    s.done();
  }
});

test("the day's scout budget is enforced before any call", () => {
  const s = sandbox();
  try {
    const t = BASE_T + 3600;
    const day = new Date(t * 1000).toISOString().slice(0, 10);
    const cap = scoutJob.budget.maxCreditsPerDay;
    const ledger = (spent: number) => writeFileSync(path.join(s.live, "scout-ledger.json"), JSON.stringify({ schema: "lamble-scout-ledger-v1", maxCreditsPerDay: cap, days: { [day]: { runs: { "20000101T000000Z": spent } } } }));
    mkdirSync(s.live, { recursive: true });
    ledger(cap - 10);
    const refused = s.py("start", "--at", runName(t));
    assert.equal(refused.status, 1);
    assert.equal(JSON.parse(refused.stdout).reason, "scout day budget");
    assert.equal(existsSync(path.join(s.scouts, runName(t))), false, "nothing is created");
    ledger(0);
    assert.equal(s.py("start", "--at", runName(t)).status, 0);
    assert.ok(scoutJob.budget.maxCreditsPerRun >= 85 && scoutJob.budget.maxCreditsPerRun < cap);
  } finally {
    s.done();
  }
});

test("spend is recorded even when a run stops before publishing", () => {
  const s = sandbox();
  try {
    const t = BASE_T + 3600;
    const day = new Date(t * 1000).toISOString().slice(0, 10);
    const run = startRun(s, t);
    syntheticSweep(run); // d1 paid (25 credits), then the run stops: no names, no publish
    const rec = s.py("record", run);
    assert.equal(rec.status, 0, rec.stderr);
    assert.equal(json(path.join(s.live, "scout-ledger.json")).days[day].runs[runName(t)], 25);
    assert.equal(JSON.parse(s.py("start", "--at", runName(t + 3600)).stdout).spentCredits, 25, "the next run sees the spend");
    // A paid run this checkout never recorded is counted by the next start.
    syntheticSweep(path.join(s.scouts, runName(t + 3600)));
    assert.equal(JSON.parse(s.py("start", "--at", runName(t + 7200)).stdout).spentCredits, 50);
  } finally {
    s.done();
  }
});

test("a remembered theme becomes tracked only when one narrative took at least half its coins", () => {
  const s = sandbox();
  try {
    const active = new Set(json(path.join(baseline, "narratives.json")).map((n: { id: string }) => n.id));
    const byNarrative = new Map<string, string[]>();
    for (const u of registry.poolUniverse as { tokenId: string; narrativeId: string }[]) if (active.has(u.narrativeId)) byNarrative.set(u.narrativeId, [...(byNarrative.get(u.narrativeId) ?? []), u.tokenId]);
    const narratives = [...byNarrative.keys()].sort();
    const big = narratives.find((n) => byNarrative.get(n)!.length >= 2)!;
    assert.ok(narratives.length >= 3 && big, "fixture needs three active narratives, one with two coins");
    const t = BASE_T + 3600;
    const at = (x: number) => new Date(x * 1000).toISOString().replace(/\.\d{3}Z$/, "Z");
    const remembered = (id: string, members: string[]) => ({
      id, keyword: id, status: "rejected", size: members.length, combinedVolume24Usd: 900000, launchpads: ["pump.fun"], chains: ["solana"], overlapsNarratives: [],
      members: members.map((m) => ({ tokenId: m, symbol: "X", name: "", volume24Usd: 300000, launchpadSlug: "pump.fun", ageHours: 3 })),
      firstSpottedAt: at(t - 7200), lastSeenAt: at(t - 3600), checkedAt: at(t - 3600), volumeAtCheck: 900000, reason: "No story in the posts.", decidedBy: "scout",
      title: null, sourceSays: null, sources: [], narrativeId: null, narrativeSlug: null, narrativeTitle: null,
    });
    const others = narratives.filter((n) => n !== big).slice(0, 2);
    mkdirSync(s.live, { recursive: true });
    writeFileSync(path.join(s.live, "spotted.json"), JSON.stringify({ schema: "lamble-spotted-v1", generatedAt: at(t - 3600), scoutRun: runName(t - 3600), leads: [
      remembered("k-spread", [byNarrative.get(big)![0]!, byNarrative.get(others[0]!)![0]!, byNarrative.get(others[1]!)![0]!]),
      remembered("k-joined", [byNarrative.get(big)![0]!, byNarrative.get(big)![1]!, "solana:NotTrackedAnywhere111111111111111111111"]),
    ], coins: [], seen: { coins: {} } }));
    const run = startRun(s, t);
    syntheticSweep(run);
    s.py("names", run);
    syntheticNames(run);
    const out = JSON.parse(s.py("check", run).stdout);
    answer(run, "e1", () => ({ tweets: [] }), 11);
    writeFileSync(path.join(run, "decisions.json"), JSON.stringify(Object.fromEntries(out.toDecide.map((x: { clusterId: string }) => [x.clusterId, { decision: "deferred", reason: "No posts in this fixture." }]))));
    const pub = s.py("publish", run);
    assert.equal(pub.status, 0, pub.stderr);
    const leads = Object.fromEntries(json(path.join(s.live, "spotted.json")).leads.map((l: { id: string }) => [l.id, l]));
    assert.equal(leads["k-spread"].status, "rejected", "one coin in each of three narratives says nothing about this theme");
    assert.equal(leads["k-joined"].status, "tracked");
    assert.equal(leads["k-joined"].narrativeId, big);
  } finally {
    s.done();
  }
});

test("a source naming a blocked site is refused", { skip: blocked.hosts.length === 0 }, () => {
  const s = sandbox();
  try {
    const t1 = BASE_T + 3600;
    const run = startRun(s, t1);
    syntheticSweep(run);
    s.py("names", run);
    syntheticNames(run);
    const out = JSON.parse(s.py("check", run).stdout);
    const seq = json(path.join(run, "raw/e1-request.json")).calls.findIndex((c: { args: { words: string } }) => c.args.words === "zorblax $ZBX3");
    answer(run, "e1", (i) => ({ tweets: i === seq ? [post("2001", `Zorblax news at https://${blocked.hosts[0].host}/zorb`, t1 - 60)] : [] }), 11);
    const others = Object.fromEntries(out.toDecide.filter((x: { clusterId: string }) => x.clusterId !== "k-zorblax").map((x: { clusterId: string }) => [x.clusterId, { decision: "deferred", reason: "Not part of this test's fixture." }]));
    writeFileSync(path.join(run, "decisions.json"), JSON.stringify({ ...others, "k-zorblax": { decision: "confirmed", title: "Zorblax festival coins", sourceSays: "A post says a Zorblax festival was announced.", sources: [`e1:${seq}#2001`], reason: "The only post about the story." } }));
    assert.match(s.py("publish", run).stderr, /blocked/);
  } finally {
    s.done();
  }
});

test("on the latest daily run's own sweep, the scout lists only untracked new coins and pays for nothing the daily run just decided", () => {
  const s = sandbox();
  try {
    const t = BASE_T + 3600;
    const run = startRun(s, t);
    copyFileSync(path.join(baseline, "raw/d1-request.json"), path.join(run, "raw/d1-request.json"));
    copyFileSync(path.join(baseline, "raw/d1.json"), path.join(run, "raw/d1.json"));
    assert.equal(s.py("names", run).status, 0);
    copyFileSync(path.join(baseline, "raw/d2.json"), path.join(run, "raw/d2.json"));
    const check = s.py("check", run);
    assert.equal(check.status, 0, check.stderr);
    const daily = json(path.join(baseline, "curation.json")).clusterDecisions ?? {};
    for (const x of JSON.parse(check.stdout).toDecide) assert.ok(!(x.clusterId in daily), `${x.clusterId} was decided an hour ago`);
    if (existsSync(path.join(run, "raw/e1-request.json"))) {
      answer(run, "e1", () => ({ tweets: [] }), 11);
      writeFileSync(path.join(run, "decisions.json"), JSON.stringify(Object.fromEntries(json(path.join(run, "escalated.json")).escalated.map((e: { clusterId: string }) => [e.clusterId, { decision: "deferred", reason: "Offline test: no posts." }]))));
    }
    const pub = s.py("publish", run);
    assert.equal(pub.status, 0, pub.stderr);
    const spotted = json(path.join(s.live, "spotted.json"));
    const vols = spotted.coins.map((c: { volume24Usd: number }) => c.volume24Usd);
    assert.deepEqual(vols, [...vols].sort((a, b) => b - a));
    const blockedIds = new Set(blocked.tokens.map((b: { tokenId: string }) => b.tokenId));
    for (const c of spotted.coins) {
      assert.ok(!tracked.has(c.tokenId), `${c.tokenId} is already tracked`);
      assert.ok(!blockedIds.has(c.tokenId));
      assert.ok(c.ageHours >= 0 && c.ageHours <= registry.discovery.scout.newCoinHours);
    }
    assert.ok(Buffer.byteLength(JSON.stringify(spotted)) < 200_000, "the hourly commit stays small");
  } finally {
    s.done();
  }
});

test("the loader rejects malformed files, merges a tracked narrative's themes and applies the blocklist", () => {
  const generatedAt = "2026-11-13T08:26:00Z";
  const now = Date.parse(generatedAt) / 1000 + 60;
  const lead = (id: string, status: string, extra: Record<string, unknown>) => ({
    id,
    keyword: id,
    status,
    size: 2,
    combinedVolume24Usd: 1,
    launchpads: ["pump.fun"],
    members: [
      { tokenId: `solana:${id}A`, symbol: `${id}A`, name: "", volume24Usd: 600_000 },
      { tokenId: "solana:shared", symbol: "SH", name: "", volume24Usd: 100_000 },
    ],
    firstSpottedAt: generatedAt,
    lastSeenAt: generatedAt,
    ...extra,
  });
  const doc = {
    schema: "lamble-spotted-v1",
    generatedAt,
    scoutRun: "20261113T082600Z",
    rules: { newCoinHours: 24, freshWindowHours: 6, memberBar: { minVolume24Usd: 50000, minMcapUsd: 100000 }, newNarrative: { minConstituents: 3, minCombinedVolume24Usd: 500000 } },
    coins: [
      { tokenId: "base:0xbad", chain: "base", address: "0xbad", name: "Bad", symbol: "BADX", launchpadSlug: "clanker", poolCreatedAt: null, ageHours: 2, volume24Usd: 9e6, mcapUsd: null, firstSpottedAt: generatedAt, leadIds: [] },
      { tokenId: "solana:good", chain: "solana", address: "good", name: "Good", symbol: "GOOD", launchpadSlug: "pump.fun", poolCreatedAt: null, ageHours: 2, volume24Usd: 1e5, mcapUsd: 2e5, firstSpottedAt: generatedAt, leadIds: [] },
      { tokenId: "solana:broken", chain: "solana", volume24Usd: -1 },
    ],
    leads: [
      lead("a", "tracked", { narrativeSlug: "n1", narrativeTitle: "N1" }),
      lead("b", "tracked", { narrativeSlug: "n1", narrativeTitle: "N1" }),
      lead("c", "confirmed", { title: "Story", sourceSays: "Posts say something happened.", sources: [{ postId: "1", url: "https://x.com/a/status/1", author: "a" }] }),
      lead("d", "confirmed", { title: "No sources", sourceSays: "Posts say.", sources: [] }),
      lead("e", "rejected", {}),
      lead("f", "spotted", {}),
    ],
  };
  assert.equal(parseSpotted({ ...doc, schema: "other" }, now), null);
  assert.equal(parseSpotted({ ...doc, coins: "x" }, now), null);
  const m = compileBlocklist({ hosts: [], tokens: [{ tokenId: "base:0xbad", symbol: "BADX", name: null, reason: "test", since: "2026-11-13" }] });
  const p = parseSpotted(scrubBlocked(doc, m), now)!;
  assert.deepEqual(p.coins.map((c) => c.symbol), ["GOOD"], "blocked and malformed coins are dropped");
  assert.deepEqual(p.leads.map((l) => [l.id, l.status]), [["a+b", "tracked"], ["c", "confirmed"]]);
  const merged = p.leads[0]!;
  assert.deepEqual(merged.members.map((x) => x.symbol), ["aA", "bA", "SH"], "members de-duplicated across the narrative's themes");
  assert.equal(merged.combinedVolume24Usd, 1_300_000);
  assert.equal(p.stale, false);
  assert.deepEqual(mergeTracked([] as SpottedLead[]), []);
});

test("the deployed site reads the scout's latest finds from main, and its own copy when that read fails", async () => {
  const root = mkdtempSync(path.join(os.tmpdir(), "lamble-live-"));
  const generatedAt = "2026-12-04T12:18:00Z";
  const now = Date.parse(generatedAt) / 1000 + 60;
  const doc = (scoutRun: string) => ({
    schema: "lamble-spotted-v1",
    generatedAt,
    scoutRun,
    rules: { newCoinHours: 24, memberBar: { minVolume24Usd: 50000, minMcapUsd: 100000 }, newNarrative: { minConstituents: 3, minCombinedVolume24Usd: 500000 } },
    coins: [],
    leads: [],
    seen: { memory: true },
  });
  mkdirSync(path.join(root, "live"));
  writeFileSync(path.join(root, "live", "spotted.json"), JSON.stringify(doc("deployed")));
  const asked: { url: string; init: RequestInit }[] = [];
  const answer = (respond: () => Response | Promise<Response>) => (async (url: string, init: RequestInit) => (asked.push({ url, init }), respond())) as unknown as typeof fetch;
  process.env.LAMBLE_LIVE_DIR = path.join(root, "live");
  try {
    const live = await loadLiveSpotted({ now, live: true, fetch: answer(() => Response.json(doc("from-main"))) });
    assert.equal(live?.scoutRun, "from-main");
    assert.equal(asked[0]!.url, LIVE_SPOTTED_URL);
    assert.equal(asked[0]!.init.next?.revalidate, LIVE_SPOTTED_REVALIDATE, "kept by the page for its revalidate window");

    for (const respond of [() => new Response("not found", { status: 404 }), () => Promise.reject(new TypeError("fetch failed")), () => Response.json({ schema: "other" })]) {
      assert.equal((await loadLiveSpotted({ now, live: true, fetch: answer(respond) }))?.scoutRun, "deployed");
    }
    const before = asked.length;
    assert.equal((await loadLiveSpotted({ now, live: false, fetch: answer(() => Response.json(doc("from-main"))) }))?.scoutRun, "deployed", "off Vercel, the file");
    assert.equal(asked.length, before, "and main isn't asked");
  } finally {
    delete process.env.LAMBLE_LIVE_DIR;
    rmSync(root, { recursive: true, force: true });
  }
});
