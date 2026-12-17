#!/usr/bin/env node
/**
 * THERUINS — IndexNow bulk URL submission
 * ---------------------------------------
 * Reads URLs from public/sitemap.xml (or a supplied XML file / URL) and submits
 * them to api.indexnow.org. IndexNow feeds Bing and other participating search
 * engines without waiting for a slow crawl.
 *
 * Usage:
 *   node scripts/indexnow-submit.mjs
 *   node scripts/indexnow-submit.mjs --sitemap https://theruins.in/sitemap.xml
 *   node scripts/indexnow-submit.mjs --dry-run
 *
 * The key file must already be publicly reachable at:
 *   https://theruins.in/theruins2026indexnowkey7c4f9a2e.txt
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const KEY = "theruins2026indexnowkey7c4f9a2e";
const HOST = "theruins.in";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;

const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const sitemapArgIdx = args.indexOf("--sitemap");
const sitemapSource =
  sitemapArgIdx >= 0 && args[sitemapArgIdx + 1]
    ? args[sitemapArgIdx + 1]
    : path.join(ROOT, "public", "sitemap.xml");

async function loadSitemap() {
  if (/^https?:\/\//i.test(sitemapSource)) {
    const res = await fetch(sitemapSource);
    if (!res.ok) throw new Error(`Sitemap fetch failed: HTTP ${res.status}`);
    return res.text();
  }
  return fs.readFileSync(sitemapSource, "utf8");
}

const xml = await loadSitemap();
const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1].trim());
if (urls.length === 0) throw new Error("No <loc> URLs found in sitemap.");

console.log(`IndexNow: ${urls.length} URLs from ${sitemapSource}`);
if (dryRun) {
  console.log(JSON.stringify({ host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls }, null, 2));
  process.exit(0);
}

const res = await fetch("https://api.indexnow.org/indexnow", {
  method: "POST",
  headers: { "Content-Type": "application/json; charset=utf-8" },
  body: JSON.stringify({
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList: urls,
  }),
});

const body = await res.text();
console.log(`IndexNow response: HTTP ${res.status}${body ? ` — ${body.slice(0, 500)}` : ""}`);
if (res.status < 200 || res.status >= 300) process.exit(1);
