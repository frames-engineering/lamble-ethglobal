import { setTimeout as delay } from "node:timers/promises";

const origin = new URL(process.argv[2]);
const bypass = process.env.VERCEL_AUTOMATION_BYPASS_SECRET;
if (process.env.GITHUB_EVENT_NAME === "repository_dispatch" || bypass) {
  const isLambleDeployment = /^lamble-ethglobal-[a-z0-9]+-inventionshub\.vercel\.app$/.test(origin.hostname);
  if (!isLambleDeployment || origin.protocol !== "https:" || origin.port || origin.username || origin.password) {
    throw new Error("Expected the generated Lamble Vercel deployment URL");
  }
  if (!bypass) throw new Error("Set VERCEL_AUTOMATION_BYPASS_SECRET for the protected deployment URL");
}
const pages = {
  "/": "The Trenches",
  "/coins": "Coins",
  "/narratives": "Narratives",
  "/launchpads": "Launchpads",
  "/market": "Market",
  "/research": "Research",
};

async function get(path, contentType, headers = {}) {
  const response = await fetch(new URL(path, origin), {
    cache: "no-store",
    headers: bypass ? { ...headers, "x-vercel-protection-bypass": bypass } : headers,
    redirect: "error",
    signal: AbortSignal.timeout(12_000),
  });
  if (response.status !== 200 || !response.headers.get("content-type")?.startsWith(contentType)) {
    await response.body?.cancel();
    throw new Error(`${path} returned HTTP ${response.status} with unexpected status or content type`);
  }
  return response;
}

async function checkMarketCard() {
  const headers = { "user-agent": "Twitterbot/1.0" };
  const html = await (await get("/market", "text/html", headers)).text();
  const card = html.match(/<meta name="twitter:card" content="([^"]+)"/)?.[1];
  const twitterImage = html.match(/<meta name="twitter:image" content="([^"]+)"/)?.[1];
  const ogImage = html.match(/<meta property="og:image" content="([^"]+)"/)?.[1];
  if (card !== "summary_large_image" || !ogImage || twitterImage !== ogImage) {
    throw new Error("/market did not emit a large X card with matching Open Graph and X images");
  }
  const image = new URL(ogImage);
  if (image.origin !== "https://lamble.fun") {
    throw new Error(`/market emitted a social image on ${image.origin} instead of https://lamble.fun`);
  }
  // Fetch the image path on the deployment under test, including before promotion.
  const response = await get(`${image.pathname}${image.search}`, "image/png", headers);
  await response.body?.cancel();
}

async function checkResearchExamples() {
  const listing = await (await get("/api/v1/research?limit=1", "application/json")).json();
  const articles = listing.data?.items;
  if (!Array.isArray(articles)) throw new Error("Research listing did not return articles");
  if (articles.length === 0) return "no published article to check";

  const slug = articles[0]?.slug;
  if (typeof slug !== "string" || !/^[a-z0-9][a-z0-9.-]{0,63}$/.test(slug)) {
    throw new Error("Research listing returned an invalid article slug");
  }

  const path = `/research/${slug}`;
  const [html, api] = await Promise.all([
    get(path, "text/html").then((response) => response.text()),
    get("/api/v1", "application/json").then((response) => response.json()),
  ]);
  const siteUrl = api.links?.site;
  if (typeof siteUrl !== "string" || !siteUrl) throw new Error("API index did not advertise a site URL");
  const blocks = Array.from(html.matchAll(/<pre\b[^>]*>([\s\S]*?)<\/pre>/g), ([, text]) => text);
  const prompt = blocks.find((text) => text.startsWith("Get LAMBLE"));
  const curlLines = blocks.find((text) => text.startsWith("# Free: identity"))?.split("\n") ?? [];
  const discovery = `${siteUrl}/api/v1/research/${slug}`;
  const bundle = `${discovery}/bundle`;
  if (!prompt?.includes(`GET ${discovery} (free)`) || !prompt.includes(`request ${bundle}.`)) {
    throw new Error(`${path} agent prompt did not use the configured origin`);
  }
  if (!curlLines.includes(`curl -s ${discovery}`) || !curlLines.includes(`curl -si ${bundle}`)) {
    throw new Error(`${path} curl examples did not use the configured origin`);
  }
  return "research examples verified";
}

async function smoke() {
  const health = await (await get("/api/v1/health", "application/json")).json();
  if (health.ok !== true || health.release?.checksumVerified !== true || health.release?.validation !== true) {
    throw new Error("/api/v1/health did not report a verified release");
  }
  await Promise.all(Object.entries(pages).map(async ([path, heading]) => {
    const html = await (await get(path, "text/html")).text();
    if (!new RegExp(`<h1\\b[^>]*>\\s*${heading}\\s*</h1>`).test(html) || /<template\b[^>]*\bdata-dgst=/.test(html)) {
      throw new Error(`${path} did not render its expected heading or contained a server rendering error`);
    }
  }));
  const [researchResult] = await Promise.all([checkResearchExamples(), checkMarketCard()]);
  console.log(`Verified ${Object.keys(pages).length} pages, release health, and the market X card at ${origin.origin} (${researchResult})`);
}

for (let attempt = 1; attempt <= 5; attempt++) {
  try {
    await smoke();
    break;
  } catch (error) {
    console.error(`Smoke attempt ${attempt}: ${error.message}`);
    if (attempt === 5) process.exitCode = 1;
    else await delay(5_000);
  }
}
