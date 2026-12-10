import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import test from "node:test";

function siteUrl(mode: "production" | "development", override?: string): string {
  const env: NodeJS.ProcessEnv = { ...process.env, NODE_ENV: mode };
  delete env.NEXT_PUBLIC_SITE_URL;
  if (override !== undefined) env.NEXT_PUBLIC_SITE_URL = override;

  return execFileSync(process.execPath, [
    "--experimental-strip-types",
    "--no-warnings",
    "--input-type=module",
    "-e",
    'import { SITE_URL } from "./src/lib/links.ts"; process.stdout.write(SITE_URL);',
  ], { env, encoding: "utf8" });
}

test("production builds default to the public HTTPS origin", () => {
  assert.equal(siteUrl("production"), "https://lamble.fun");
});

test("local development defaults to localhost", () => {
  assert.equal(siteUrl("development"), "http://localhost:3000");
});

test("a configured origin takes precedence and loses its trailing slash", () => {
  assert.equal(siteUrl("production", "https://staging.example.com/"), "https://staging.example.com");
});
