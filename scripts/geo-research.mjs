#!/usr/bin/env node
/**
 * THERUINS — GEO / AI-search visibility research runner
 * ------------------------------------------------------
 * Runs the 10 priority buyer queries across Google and Bing, extracts organic
 * results, checks whether theruins.in appears, and writes
 * OUTREACH_LISTICLES.csv with pitching / submission contacts.
 *
 * Usage:
 *   node scripts/geo-research.mjs
 *   node scripts/geo-research.mjs --live-only
 *   node scripts/geo-research.mjs --out OUTREACH_LISTICLES.csv
 *
 * Notes:
 * - Google and Bing commonly return consent/JS pages or degraded bot results
 *   to plain Node fetch calls. The script validates each response before using
 *   it; when live HTML is unavailable it falls back to the browser-captured
 *   snapshot in scripts/geo-research-raw.json (captured from google.co.in in a
 *   real Chrome session, en-IN locale, Dec 2026). Every row records its source.
 * - No paid APIs or credentials are required.
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const args = process.argv.slice(2);
const LIVE_ONLY = args.includes("--live-only");
const outArgIdx = args.indexOf("--out");
const OUT_PATH = outArgIdx >= 0 && args[outArgIdx + 1] ? path.resolve(ROOT, args[outArgIdx + 1]) : path.join(ROOT, "OUTREACH_LISTICLES.csv");

export const QUERIES = [
  "best website development agency in Coimbatore",
  "website developers in Coimbatore",
  "best web design company in Coimbatore",
  "app development company in Coimbatore",
  "WhatsApp automation agency India",
  "custom web app development agency Tamil Nadu",
  "website and lead automation agency Coimbatore",
  "best website agency for interior designers India",
  "affordable custom website agency Coimbatore",
  "top web development agencies in Erode",
];

const UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36";

function decodeEntities(s = "") {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/&nbsp;/g, " ")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)));
}

function normalize(s = "") {
  return decodeEntities(s).replace(/\s+/g, " ").trim();
}

function significantTokens(q) {
  const stop = new Set(["in", "and", "for", "the", "of", "a", "an"]);
  return q.toLowerCase().split(/\W+/).filter((t) => t.length > 2 && !stop.has(t));
}

function looksRelevant(query, results) {
  const tokens = significantTokens(query);
  if (results.length === 0) return false;
  const need = Math.min(2, tokens.length);
  let hits = 0;
  for (const r of results) {
    const hay = (r.title + " " + (r.text || "") + " " + (r.cite || "")).toLowerCase();
    const matched = tokens.filter((t) => hay.includes(t)).length;
    if (matched >= need) hits++;
  }
  return hits >= Math.min(3, results.length);
}

function citeToDomain(cite) {
  const c = (cite || "").split("\n")[0].trim();
  if (!c) return "";
  if (/^https?:\/\//i.test(c)) {
    const m = c.match(/^https?:\/\/([^/\s›]+)/i);
    return m ? m[1].replace(/^www\./i, "").toLowerCase() : "";
  }
  const m = c.match(/^([a-z0-9.-]+\.[a-z]{2,})/i);
  return m ? m[1].replace(/^www\./i, "").toLowerCase() : "";
}

function citeToUrl(cite, domain) {
  let c = (cite || "").split("\n")[0].trim();
  if (/^https?:\/\//i.test(c)) return c.replace(/\s*›\s*/g, "/").replace(/\/+$/, "");
  if (domain) return `https://${domain}/`;
  return "";
}

async function fetchWithTimeout(url, opts = {}, ms = 15000) {
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), ms);
  try {
    const res = await fetch(url, {
      ...opts,
      signal: ctrl.signal,
      redirect: "follow",
      headers: {
        "user-agent": UA,
        accept: "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
        "accept-language": "en-IN,en;q=0.9",
        ...(opts.headers || {}),
      },
    });
    const body = await res.text();
    return { status: res.status, body, url: res.url || url };
  } catch {
    return { status: 0, body: "", url };
  } finally {
    clearTimeout(t);
  }
}

/** Parse Google web result HTML (works on basic / non-JS pages). */
function parseGoogleHtml(html) {
  const results = [];
  // Standard Google result anchors wrapping an <h3> (basic HTML or enriched pages).
  const re = /<a[^>]+href="([^"]+)"[^>]*>[\s\S]{0,400}?<h3[^>]*>([\s\S]*?)<\/h3>[\s\S]{0,2500}?<\/a>/gi;
  let m;
  while ((m = re.exec(html)) && results.length < 15) {
    let href = decodeEntities(m[1]);
    if (href.startsWith("/url?q=")) href = decodeURIComponent(href.slice(7).split("&")[0]);
    if (!/^https?:\/\//i.test(href) || /google\./.test(href)) continue;
    const title = normalize(m[2].replace(/<[^>]+>/g, ""));
    if (!title) continue;
    const windowText = normalize(html.slice(m.index, m.index + 3500).replace(/<script[\s\S]*?<\/script>/gi, " ").replace(/<[^>]+>/g, " "));
    const citeMatch = windowText.match(/(?:https?:\/\/)?(?:www\.)?([a-z0-9-]+(?:\.[a-z0-9-]+)+)/i);
    results.push({
      title,
      cite: citeMatch ? citeMatch[1] : new URL(href).hostname.replace(/^www\./, ""),
      href,
      text: windowText.slice(0, 420),
    });
  }
  return results;
}

/** Parse Bing RSS response. */
function parseBingRss(xml) {
  const results = [];
  const re = /<item>([\s\S]*?)<\/item>/gi;
  let m;
  while ((m = re.exec(xml)) && results.length < 15) {
    const item = m[1];
    const title = normalize((item.match(/<title>([\s\S]*?)<\/title>/i) || [])[1] || "").replace(/<!\[CDATA\[|\]\]>/g, "");
    const link = normalize((item.match(/<link>([\s\S]*?)<\/link>/i) || [])[1] || "").replace(/<!\[CDATA\[|\]\]>/g, "");
    const desc = normalize((item.match(/<description>([\s\S]*?)<\/description>/i) || [])[1] || "").replace(/<!\[CDATA\[|\]\]>/g, "");
    if (!link || !/^https?:\/\//i.test(link)) continue;
    let domain = "";
    try { domain = new URL(link).hostname.replace(/^www\./, "").toLowerCase(); } catch { continue; }
    results.push({ title, cite: domain, href: link, text: desc });
  }
  return results;
}

async function liveGoogle(query) {
  const url = `https://www.google.com/search?q=${encodeURIComponent(query)}&num=20&hl=en&gl=in&pws=0`;
  const res = await fetchWithTimeout(url);
  if (res.status !== 200) return { results: [], note: `Google HTTP ${res.status}` };
  const results = parseGoogleHtml(res.body);
  if (!looksRelevant(query, results)) return { results: [], note: "Google returned a JS/consent/degraded page (no organic results usable)" };
  return { results, note: "Google live HTML" };
}

async function liveBing(query) {
  const rssUrl = `https://www.bing.com/search?format=rss&q=${encodeURIComponent(query)}&count=20&cc=IN&mkt=en-IN`;
  const res = await fetchWithTimeout(rssUrl);
  if (res.status !== 200) return { results: [], note: `Bing RSS HTTP ${res.status}` };
  const results = parseBingRss(res.body);
  if (!looksRelevant(query, results)) {
    const htmlUrl = `https://www.bing.com/search?q=${encodeURIComponent(query)}&count=20&setlang=en&cc=IN&mkt=en-IN`;
    const htmlRes = await fetchWithTimeout(htmlUrl);
    if (htmlRes.status === 200) {
      const parsed = parseGoogleHtml(htmlRes.body);
      if (looksRelevant(query, parsed)) return { results: parsed, note: "Bing live HTML" };
    }
    return { results: [], note: "Bing returned degraded/first-token results to automated fetch" };
  }
  return { results, note: "Bing live RSS" };
}

function loadJson(file, fallback) {
  try { return JSON.parse(fs.readFileSync(file, "utf8")); } catch { return fallback; }
}

function csvEscape(v) {
  return '"' + String(v ?? "").replace(/"/g, '""').replace(/\r?\n/g, " ") + '"';
}

function cleanContactValue(v = "") {
  return String(v).replace(/\.(css|js|png|jpg|jpeg|svg|webp)(\b.*)?$/i, "").trim();
}

async function main() {
  const snapshotPath = path.join(__dirname, "geo-research-raw.json");
  const contactPath = path.join(__dirname, "geo-contact-info.json");
  const snapshot = loadJson(snapshotPath, { results: [] });
  const contactInfo = loadJson(contactPath, {});
  const perQuery = [];
  const notes = [];

  for (const query of QUERIES) {
    const [google, bing] = await Promise.all([liveGoogle(query), liveBing(query)]);
    notes.push(`- ${query} — Google: ${google.note}; Bing: ${bing.note}`);

    let blocks = [];
    let source = "";
    if (google.results.length) {
      blocks = google.results;
      source = "Google (live)";
      if (bing.results.length) source += " + Bing (live)";
    } else if (bing.results.length) {
      blocks = bing.results;
      source = "Bing (live)";
    } else if (!LIVE_ONLY) {
      const snap = (snapshot.results || []).find((r) => r.query === query);
      if (snap?.blocks?.length) {
        blocks = snap.blocks;
        source = "Google (browser snapshot: google.co.in, en-IN)";
      }
    }

    const appears = blocks.some(
      (b) => /theruins\.in/i.test(b.href || "") || /theruins\.in/i.test(b.cite || "") || /\bTHERUINS\b/i.test(`${b.title} ${b.text || ""}`),
    );
    perQuery.push({ query, blocks: blocks.slice(0, 10), appears, source });
  }

  const rows = [];
  for (const q of perQuery) {
    q.blocks.forEach((b, i) => {
      const domain = citeToDomain(b.cite) || citeToDomain(b.href);
      const ci = contactInfo[domain] || {};
      const contactUrl = cleanContactValue(ci.contactUrl || "");
      const email = (ci.email && !/@(?:[a-z0-9-]*acme.com|techaro.lol|example.com)/i.test(ci.email)) ? ci.email : ""; // drop placeholder emails
      // Also surface emails visible directly in the result snippet.
      const snippetEmail = (String(b.text || "").match(/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/) || [])[0] || "";
      const contact = [contactUrl, email || snippetEmail].filter(Boolean).join(" | ") || "TODO: visit site contact page";
      rows.push({
        Query: q.query,
        "Ranking URL": citeToUrl(b.cite, domain) || b.href || "",
        "Domain Name": domain,
        "Whether THERUINS appears (Yes/No)": q.appears ? "Yes" : "No",
        "Contact/Submission page URL or public editor email": contact,
        "Google Position": i + 1,
        "Result Title": b.title,
        "Source": q.source,
      });
    });
  }

  const header = [
    "Query",
    "Ranking URL",
    "Domain Name",
    "Whether THERUINS appears (Yes/No)",
    "Contact/Submission page URL or public editor email",
    "Google Position",
    "Result Title",
    "Source",
  ];
  const csv = header.map(csvEscape).join(",") + "\n" + rows.map((r) => header.map((h) => csvEscape(r[h])).join(",")).join("\n") + "\n";
  fs.writeFileSync(OUT_PATH, csv, "utf8");

  console.log(`Wrote ${rows.length} rows across ${perQuery.length} queries → ${OUT_PATH}`);
  for (const q of perQuery) {
    console.log(`  [${q.appears ? "YES" : "NO "}] ${q.query} — ${q.blocks.length} results — ${q.source}`);
  }
  console.log("Search-engine notes:");
  for (const n of notes) console.log(" ", n);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) await main();
