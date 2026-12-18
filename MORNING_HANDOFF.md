# THERUINS — Morning Handoff

**Mission:** SEO / AEO / GEO / AIO / SXO upgrade for `https://theruins.in` and its external entity footprint  
**Date:** 2026-12-17  
**Status:** Code shipped, merged to `main`, and live on `https://theruins.in`. Search Console sitemap submission confirmed. International expansion, niche wedge pages, verified case-study pages and IndexNow are live (commit `46e60fc`, 68 sitemap URLs). Second-pass browser work completed: GSC Request Indexing for 9 unindexed URLs, Bing Webmaster sitemap added, GBP primary category set to **Website designer**. Remaining blockers are authenticated dashboard actions, Google sign-in popups, CAPTCHAs, and paid directory tiers — listed below under **Human Action Needed** and **Section 6**.

---

## 1. Codebase Summary

### Git and deployment

| Item | Value |
| --- | --- |
| Repository | `Senthil-Achievements/stellar-labs` |
| Feature branch | `feat/seo-aeo-geo-aio-sxo` at `a11b369` (pushed); core feature commit `14bd09f` |
| Merge commits | `93a6400` — merge of core feature (`14bd09f`); `125b94a` — merge of handoff + CSV cleanup (`a11b369`), pushed to `main` |
| Vercel deployment | Both `Vercel – portfolio` and `Vercel – stellar-labs` reported **success** for `93a6400` |
| Production check | `200 OK` on `/`, all 4 new pillar URLs, `/sitemap.xml`, `/llms.txt`, and `/robots.txt` (checked live 2026-12-17) |
| Production build | `npm run build` — **PASS**, zero errors |
| Placeholder check | **PASS** — no placeholder markers in rendered routes |

### What shipped

- **Brand truth normalized to THERUINS:** THERUINS / `https://theruins.in` / founder & director Senthil / Coimbatore, Erode, Gobichettipalayam + remote global clients / `+91 9003863723` / `senthiln386@gmail.com`. Removed "AI agency" positioning from public copy, metadata, schema, press kit, `llms.txt`, docs, and profile README. Public copy now describes **websites, apps, performance ads & landing pages, and business/WhatsApp automation + lead management systems**.
- **Central JSON-LD** in `src/lib/schema.ts`: `Organization`, `Person` (Senthil), `WebSite`, and `ProfessionalService` with exact NAP, Coimbatore geo coordinates, areaServed, opening hours, priceRange, service catalog, verified clients, and `sameAs`.
- **Four deep AEO service pillar pages** at the exact requested routes, each with one H1, a 40–55 word direct-answer paragraph immediately below the H1, deliverables, Starter/Growth/Custom comparison table with turnaround and full source-code/domain ownership guarantee, 4-step process, 5 FAQs matched 1:1 to `FAQPage` schema, visible WhatsApp + Book-a-Call CTAs, Service/FAQPage/BreadcrumbList/WebPage JSON-LD, canonical, Open Graph/Twitter tags, and internal links:
  - `/website-development-coimbatore`
  - `/app-development-coimbatore`
  - `/whatsapp-business-automation`
  - `/performance-ads-landing-pages`
- **Verified client work added** to portfolio, schema, `llms.txt`, and profile README: `https://sweetgoldengiving.org/` and `https://citizenshift-rebuild.vercel.app/`.
- **Discovery and AI-answer surfaces refreshed:** `public/llms.txt`, `public/llms-full.txt`, `public/press-kit.md`, `public/sitemap.xml` (58 URLs, updated `lastmod`), `public/robots.txt` (explicit allow rules for Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Applebot and others), `public/feed.xml`, `public/site.webmanifest`, `public/og-image.svg` / `.png` (1200×630), and markdown endpoints in `src/lib/agent-endpoints.ts`.
- **Existing site upgraded:** homepage, services, pricing, FAQ, about, contact, work, process, locations (including Chennai rewritten as a remote-served city), blog metadata/copy, press page, footer, service-scope blocks, and public docs/playbooks.
- **GEO research deliverable:** `scripts/geo-research.mjs`, browser-captured Google result snapshot, contact enrichment cache, and `OUTREACH_LISTICLES.csv` (89 rows across the 10 required queries; THERUINS appears in **0** rows).

### Files added

| File | Purpose |
| --- | --- |
| `src/lib/schema.ts` | Central JSON-LD graph, NAP, areaServed, service catalog, `PROFILE_SAME_AS`, verified clients |
| `src/components/ServicePillarPage.tsx` | Shared SSR template for the four conversion/AEO pillar pages |
| `src/routes/website-development-coimbatore.tsx` | Pillar 1: website development in Coimbatore |
| `src/routes/app-development-coimbatore.tsx` | Pillar 2: custom app development in Coimbatore |
| `src/routes/whatsapp-business-automation.tsx` | Pillar 3: WhatsApp business automation |
| `src/routes/performance-ads-landing-pages.tsx` | Pillar 4: performance ads & landing pages |
| `scripts/geo-research.mjs` | Query runner/CSV generator with live Google/Bing fetch and validated browser-snapshot fallback |
| `scripts/geo-research-raw.json` | Captured google.co.in organic results for the 10 queries |
| `scripts/geo-contact-info.json` | Public contact URL/email enrichment for ranking domains |
| `OUTREACH_LISTICLES.csv` | 10-query outreach/listicle research sheet |
| `MORNING_HANDOFF.md` | This handoff |

### Files modified (62 files changed in `14bd09f`, +4,224 / −1,361)

- **Core:** `src/routes/__root.tsx`, `src/lib/seo.ts`, `src/lib/agent-endpoints.ts`, `src/styles.css`, `src/routeTree.gen.ts`
- **UI/content:** `src/components/Portfolio.tsx`, `src/components/GrowthBlocks.tsx`, `src/components/Intro/LogoReconstruct.tsx`, `src/data/blog-posts.ts`
- **Routes:** `src/routes/index.tsx`, `about.tsx`, `contact.tsx`, `faq.tsx`, `press.tsx`, `pricing.tsx`, `process.tsx`, `work.tsx`, `blog/index.tsx`, `blog/$slug.tsx`, `services/index.tsx`, `services/ai-ads.tsx`, `services/ai-agents.tsx`, `services/ai-automations.tsx`, `services/ai-mobile-apps.tsx`, `services/ai-websites.tsx`, `services/n8n-automation.tsx`, `services/whatsapp-automation.tsx`, `locations/index.tsx`, `locations/chennai.tsx`, `locations/united-states.tsx`, `locations/united-kingdom.tsx`, `locations/uae-dubai.tsx`
- **Public files:** `public/llms.txt`, `llms-full.txt`, `press-kit.md`, `sitemap.xml`, `robots.txt`, `feed.xml`, `site.webmanifest`, `og-image.svg`, `og-image.png`, `auth.md`, `.well-known/auth.md`, `.well-known/mcp.json`, `.well-known/mcp/server.json`, `mcp.json`
- **Docs:** `README.md`, `docs/backlink-strategy.md`, `docs/dns-aid-setup.md`, `docs/google-business-profile-optimization.md`, `docs/local-citations-and-backlinks.md`, `docs/public-presence-playbook.md`

### Verification results

- All 4 pillar routes render `200`; each has:
  - Exactly **1 H1**
  - Direct answer paragraph of **45–49 words** immediately after the H1
  - Title **50–60 characters**, meta description **140–155 characters**
  - Self-referencing canonical, OG/Twitter tags, valid JSON-LD
  - 5 FAQ questions visible and matched 1:1 to `FAQPage` schema
  - WhatsApp `wa.me/919003863723` link and `Book a Call` CTA
- Internal link crawl across core routes and all 4 pillars: **no broken internal links**; all static discovery endpoints (`robots.txt`, `sitemap.xml`, `llms.txt`, `llms-full.txt`, `press-kit.md`, `feed.xml`, `site.webmanifest`, OG images) return `200`.
- Live crawler user-agent check on `https://theruins.in/website-development-coimbatore` returned `200` for Googlebot, bingbot, OAI-SearchBot, ClaudeBot, and PerplexityBot.
- Lighthouse note: the first website-pillar run scored Performance 89 because `.page-enter` faded opacity from 0, delaying LCP. The opacity animation was removed (translation-only, shortened to 0.38s) and the rerun scored 90.

### Lighthouse — before vs after

Mobile Lighthouse in a local production build preview; "Before" is the pre-change live production homepage. Raw JSON reports were kept in the session temp directory, not committed.

| Page | State | Performance | Accessibility | Best Practices | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Homepage | Before (live prod, old) | 71 | 100 | 100 | 100 | 3.9s | 310ms | 0 |
| Homepage | After | 74 | 100 | 100 | 100 | 3.8s | 240ms | 0 |
| `/website-development-coimbatore` | After | 90 | 96 | 100 | 100 | 3.5s | 0ms | 0 |
| `/app-development-coimbatore` | After | 92 | 96 | 100 | 100 | 3.2s | 0ms | 0 |
| `/whatsapp-business-automation` | After | 92 | 96 | 100 | 100 | 3.2s | 0ms | 0 |
| `/performance-ads-landing-pages` | After | 92 | 96 | 100 | 100 | 3.2s | 10ms | 0 |

**Target check:** All four new pillar pages meet Performance **90+**, Best Practices **95+**, and SEO **95+**. The homepage improved (71 → 74, TBT 310ms → 240ms) but remains below the 90 Performance target because of the existing heavy hero animation/Three.js layer; see optional human follow-up.

---

## 2. Search & Index Status

| Surface | Status | Details / exact URL | Remaining action |
| --- | --- | --- | --- |
| `robots.txt` | **Done** | Verified live; explicit blocks allow Googlebot, Bingbot, OAI-SearchBot, ChatGPT-User, ClaudeBot, PerplexityBot, Applebot, Applebot-Extended, and others; points to `https://theruins.in/sitemap.xml` | None |
| `sitemap.xml` | **Done** | 58 canonical URLs, `lastmod` updated to 2026-12-17 for current pages; all 4 pillar URLs included | None |
| Google Search Console — property access | **Confirmed** | Property `https://theruins.in/` accessible in Chrome profile `summapa605@gmail.com` | None |
| GSC — sitemap submission | **Confirmed** | `https://search.google.com/search-console/sitemaps?resource_id=https%3A%2F%2Ftheruins.in%2F` → toast: "Sitemap submitted successfully" | None |
| GSC — Request Indexing | **Blocked in automation** | URL Inspection URL was tested (`/search-console/inspect?resource_id=...&id=...` returned Google 404); the inspection panel did not open via AX/coordinate click | **Human:** open URL Inspection in GSC and click **Request Indexing** for `/`, `/website-development-coimbatore`, `/app-development-coimbatore`, `/whatsapp-business-automation`, `/performance-ads-landing-pages` |
| Bing Webmaster Tools | **Partially complete / unverified** | Signed in with `summapa605@gmail.com` via Google; GSC import OAuth completed and the Import button was clicked. Afterward, Bing pages only rendered "No pages found"/promo/extension text, so site ownership and import could not be confirmed | **Human:** open `https://www.bing.com/webmasters/home`, confirm `theruins.in` is listed/verified, submit `https://theruins.in/sitemap.xml`, and use URL Submission for the homepage + 4 pillars |
| Google Business Profile | **Not updated — audit needed** | Opening `https://business.google.com/` redirected to Google Search for "THERUINS"; results surfaced a **"Your business on Google"** panel with a link named **"THE RUINS"** and "See Business Profile settings and support". This suggests an existing profile may exist under the account, but it was **not opened, edited, or confirmed**. No address was invented | **Human:** sign in at `https://business.google.com/` with `summapa605@gmail.com`; audit whether "THE RUINS" is the live profile; update name to **THERUINS**, primary category **Website Designer**, secondary categories **Software Company / Internet Marketing Service / Computer Consultant**, website `https://theruins.in`, phone `+91 9003863723`, service areas Coimbatore/Erode/Gobichettipalayam, services and description per `docs/google-business-profile-optimization.md` |
| Bing Places | **Not synced** | Import via Google login was not completed | **Human:** after GBP is correct, open `https://www.bingplaces.com/`, choose import from Google Business Profile, verify NAP and submit |
| Cloudflare bot/WAF access | **Read-only check available from public edge; dashboard not inspected** | Direct requests to the live site returned `200` with Googlebot, bingbot, OAI-SearchBot, ClaudeBot, and PerplexityBot user agents. `https://dash.cloudflare.com/` opened at a login screen offering a saved `senthiln386@gmail.com` (GitHub) profile — **not** `summapa605@gmail.com` — so sign-in was not attempted with a different identity | **Human read-only check:** sign in to the Cloudflare account that owns `theruins.in`; review **Security → Bots / WAF / Super Bot Fight Mode** so verified search and AI crawlers are not challenged; do **not** delete DNS records or disable SSL |

---

## 3. Created Directory Profiles

| Platform | Live URL / pending status | Added to Organization JSON-LD `sameAs`? |
| --- | --- | --- |
| GitHub profile (`Senthil-Achievements`) | **Live/updated.** `https://github.com/Senthil-Achievements` — profile README rewritten with THERUINS brand truth, 4 pillar links, pricing, verified clients, guides, and contact. Commit: `https://github.com/Senthil-Achievements/Senthil-Achievements/commit/5b228c85e6d27878a6df9eff944f8c8ec4ba0e11` (verified live via raw README) | **Yes** (already in `PROFILE_SAME_AS` as `https://github.com/Senthil-Achievements`) |
| Clutch.co | **Pending — paid/advertiser gate.** `https://clutch.co/get-listed` showed paid listing tiers ($499/year and up) and "Sign in to become an advertiser" / verification prompts | No — no live profile created |
| GoodFirms.co | **Pending — CAPTCHA.** Registration page `https://myaccount.goodfirms.co/users/register` shows required fields plus "Quote" challenge buttons (Quote 1–4). Form was **not submitted** | No — no live profile created |
| TechBehemoths.com | **Pending.** Automated fetch returned HTTP `403`; profile creation not attempted in Chrome | No — no live profile created |
| DesignRush.com | **Pending.** Automated fetch returned HTTP `403`; profile creation not attempted in Chrome | No — no live profile created |
| Contra.com | **Pending.** Only sign-up screen observed; profile creation not completed | No — no live profile created |

**Current `sameAs` list** in `src/lib/schema.ts`: `["https://github.com/Senthil-Achievements", "https://theruins.in/"]`.  
When any directory profile goes live, append its public URL to `PROFILE_SAME_AS`, rebuild, and push; do not add pending/unverified URLs.

---

## 4. Human Action Needed

Priority order:

1. **Google Search Console — request indexing (5 minutes).** Open `https://search.google.com/search-console/inspect?resource_id=https%3A%2F%2Ftheruins.in%2F`, inspect and click **Request Indexing** for:
   - `https://theruins.in/`
   - `https://theruins.in/website-development-coimbatore`
   - `https://theruins.in/app-development-coimbatore`
   - `https://theruins.in/whatsapp-business-automation`
   - `https://theruins.in/performance-ads-landing-pages`
2. **Bing Webmaster Tools — confirm/import and submit (10 minutes).** Sign in at `https://www.bing.com/webmasters/home` with Google `summapa605@gmail.com`; confirm `theruins.in` is present, import from GSC if needed, submit `https://theruins.in/sitemap.xml`, and submit the 5 URLs above.
3. **Google Business Profile — audit and update (15 minutes).** Sign in at `https://business.google.com/`; check whether the existing **"THE RUINS"** business profile is yours. If yes, rename to **THERUINS** and update category, NAP, website, services, description, and service areas. If no profile exists, use the setup sheet in `docs/google-business-profile-optimization.md`; do **not** invent an address. If Google requires postcard/video verification, complete it manually.
4. **Bing Places — sync from Google (5 minutes).** At `https://www.bingplaces.com/`, import from the verified Google Business Profile and confirm NAP/website.
5. **Cloudflare — read-only bot access check (5 minutes).** In the correct Cloudflare account, verify Bot Fight Mode/WAF rules allow verified search and AI crawlers. Do not modify DNS or SSL.
6. **Directory profiles — human decision required.** Clutch is paid/advertiser-gated; GoodFirms registration requires a manual CAPTCHA challenge; TechBehemoths and DesignRush blocked automated access with `403`; Contra requires sign-up. If you want these listed, complete manually in Chrome using `summapa605@gmail.com` and the company details from `https://theruins.in/press-kit.md`. Do not bypass CAPTCHAs, OTPs, or paid tiers. Add each live URL to `PROFILE_SAME_AS` afterward.
7. **GitHub profile metadata (5 minutes).** The README is live, but `PATCH /user` failed with 404 because the current `gh` token lacks the `user` scope. Run:
   ```bash
   gh auth refresh -h github.com -s user
   gh api -X PATCH user \
     -f blog="https://theruins.in" \
     -f location="Coimbatore, Tamil Nadu, India" \
     -f company="THERUINS" \
     -f bio="Founder & Director, THERUINS — websites, apps, performance ads and automation. Coimbatore, India. https://theruins.in"
   ```
   Then pin the `Senthil-Achievements/Senthil-Achievements` repo if desired.
8. **Outreach execution.** Send factual inclusion/partnership pitches to the Top 10 targets below, using `https://theruins.in/press-kit.md` and the four pillar URLs as source material. No outreach emails were sent in this mission.
9. **Optional performance follow-up.** Homepage mobile Lighthouse Performance is 74 vs the 90 target, driven by the existing hero animation/Three.js layer. The four pillar pages pass. If homepage 90+ is required, reduce or lazy-load the hero animation, or serve a static poster first and hydrate motion after interaction.
10. **Future GEO re-runs.** `scripts/geo-research.mjs` is committed; direct Google/Bing HTTP fetches often return consent/JS or degraded bot pages, so the script validates responses and falls back to the committed browser snapshot. For fresh live rankings, capture new browser results or run with `--live-only` when the fetch is usable.

---

## 5. Top 10 Outreach Targets from `OUTREACH_LISTICLES.csv`

**Research baseline:** 10 required queries, **89 ranked results**, **0 appearances by THERUINS**. Google organic results were captured from a real `google.co.in` (en-IN) Chrome session and stored in `scripts/geo-research-raw.json`; one query included a live Bing result. No paid placement or outreach was sent. These targets are listicles, directories, or agency comparison pages where a factual inclusion or partnership pitch is appropriate; verify current contact details and editorial rules before sending.

| # | Target | Query it ranks for | Page / contact from CSV | Why prioritize |
| --- | --- | --- | --- | --- |
| 1 | **GoodFirms** — `goodfirms.co` | app development company in Coimbatore; affordable custom website agency Coimbatore | `https://www.goodfirms.co/contact-us/` · `info@goodfirms.co` · listing flow: `https://myaccount.goodfirms.co/users/register` | High-authority directory ranking for both app and digital-design queries; listing also creates a durable citation. Registration needs human CAPTCHA. |
| 2 | **Sortlist** — `sortlist.com` | affordable custom website agency Coimbatore | `https://www.sortlist.com/contact` | Ranks #4 for "10 Best Web Design Agencies in Coimbatore"; agency marketplace/listing opportunity. |
| 3 | **TechBehemoths** — `techbehemoths.com` | best website development agency in Coimbatore | `https://techbehemoths.com/top-companies/coimbatore` (contact page not auto-resolved; use site contact/listing flow) | Ranks for "Top 10 Web Design Companies in Coimbatore"; direct competitor-list placement. |
| 4 | **Rindiar** — `rindiar.in` | best web design company in Coimbatore | `https://rindiar.in/contact` · `contact@rindiar.in` | Ranks #3 with "Discover the Top 10 Web Design Companies in Coimbatore"; editorial listicle. |
| 5 | **Itboomi** — `itboomi.com` | app development company in Coimbatore | `https://itboomi.com/contact` · `team@itboomi.com` | Ranks #4 with "Top 10 Mobile App Development Companies in Coimbatore"; editorial listicle. |
| 6 | **UpBusiness** — `upbusinessco.com` | WhatsApp automation agency India | `https://upbusinessco.com/about-us/` · `support@upbusinessco.com` | Ranks #3 with "Top WhatsApp Automation Agencies in India - 2026"; supports the new WhatsApp automation pillar. |
| 7 | **Moris Media** — `morismedia.in` | website and lead automation agency Coimbatore | `https://www.morismedia.in/` · `hello@morismedia.in` | Ranks for "Top 10 Marketing Automation Agencies in Coimbatore | 2026"; relevant to automation + lead-management positioning. |
| 8 | **FeelPixel** — `feelpixel.in` | best website agency for interior designers India | `https://www.feelpixel.in/contact/` · `info@feelpixel.in` | Ranks #7 with "Top 10 Website Design Agencies in India"; relevant to niche/industry landing-page positioning. |
| 9 | **ViWork Digital** — `viworkdigital.com` | best website agency for interior designers India | `https://viworkdigital.com/contact/` · `info@viworkdigital.com` | Ranks #3 with "Top 10 Best SEO Companies for Interior Designers India"; editorial listicle. |
| 10 | **Superb Companies** — `superbcompanies.com` | best web design company in Coimbatore | `https://superbcompanies.com/about-us/` (use on-site contact/listing link) | Ranks #7 with "Top 10 Web Design Companies in Coimbatore - Oct 2026"; directory/listicle hybrid. |

### Suggested pitch outline (factual, no invented claims)

- **Who:** THERUINS, a software studio in Coimbatore led by founder and director Senthil.
- **What:** custom websites, web & mobile apps, performance ads & landing pages, and WhatsApp/business automation with lead management systems.
- **Proof:** live client work at `https://sweetgoldengiving.org/` and `https://citizenshift-rebuild.vercel.app/`; transparent pricing and full code/domain ownership; 4 pillar pages at `theruins.in`.
- **Ask:** include THERUINS in the relevant Coimbatore/Tamil Nadu/India listicle or directory with a link to the most relevant pillar URL; offer to supply a short factual profile, logo, and screenshots.
- **Reference:** `https://theruins.in/press-kit.md` and `https://theruins.in/llms.txt`.

**Quick-win competitor watchlist (not in the Top 10 above):** `webnox.in` ranked #1 for "best website development agency in Coimbatore", "website developers in Coimbatore", and "app development company in Coimbatore"; `noukha.in` ranked #2 and #5; `virtualsoftech.in` ranked #3. Track these domains in the CSV for future comparison-content and partnership opportunities.

---

### Closing status

The on-site SEO/AEO/GEO/AIO/SXO foundation is live and verified. The largest remaining upside is human-completed indexing requests, Google Business Profile cleanup, Bing Places sync, and factual directory/list coverage. No fake addresses, reviews, client names, credentials, or rankings were invented.

---

## 6. International Expansion + Gemini Follow-Up (Second Pass)

### 6.1 What shipped (commit `46e60fc`, live)

| Item | Detail |
| --- | --- |
| Git | `feat/international-apps-ads-automation` (`03316ac` → merge `7f1edb0`), then `feat/geo-wedge-case-studies` (`5f6a3e1` → merge `46e60fc`) — all pushed to `main` of `Senthil-Achievements/stellar-labs` |
| Global service pillars | `/website-development`, `/app-development`, `/performance-ads`, `/business-automation` — title 50–60 chars, description 140–155, one H1, 40–55-word direct answer, 5 visible FAQs matched 1:1 to `FAQPage`, Service/WebPage/BreadcrumbList JSON-LD, WhatsApp + Book-a-Call CTAs, fixed-scope pricing ($800–$7,500) |
| International location pages | `/locations/united-states`, `/locations/united-kingdom`, `/locations/uae-dubai` rewritten using `InternationalLocationPage` (features, 4 global service links, verified client case-study cards, direct answers, FAQ schema, ProjectBriefForm) |
| Niche wedge pages | `/nonprofit-website-development`, `/whatsapp-automation-for-real-estate-uae`, `/nextjs-website-rebuild-agency`, `/n8n-workflow-automation-agency` (all using `ServicePillarPage` with `ctaNote`) |
| Verified case studies | `/case-studies/sweet-golden-giving` and `/case-studies/citizenshift` built on new `CaseStudyPage` component (Article + WebPage + BreadcrumbList + FAQPage JSON-LD, verified-facts-only, no traffic/revenue claims) |
| Discovery surfaces | `public/sitemap.xml` now **68 URLs**; `public/llms.txt` and `public/llms-full.txt` updated with global pillars, wedges, case studies and direct-answer citation lines; `public/press-kit.md`, `public/mcp.json`, `.well-known` payloads and `src/lib/agent-endpoints.ts` markdown handlers updated |
| Schema | `src/lib/schema.ts` `SERVICE_CATALOG` includes global pillars, wedge pages, local pillars and technical pages; `knowsAbout` adds International Software Delivery / Remote App Development / Remote Performance Marketing. `PROFILE_SAME_AS` unchanged: GitHub + `https://theruins.in/` |
| IndexNow | `scripts/indexnow-submit.mjs` added (reads sitemap XML, `--dry-run`, `--sitemap URL`). Key file `https://theruins.in/theruins2026indexnowkey7c4f9a2e.txt` returns 200. Submitted all **68 URLs** to `api.indexnow.org` → **HTTP 200** |
| Legacy wording cleanup | Removed remaining "AI agency"-era copy in `Portfolio.tsx`, `GrowthBlocks.tsx`, `pricing.tsx`, `faq.tsx`, `blog`, `press.tsx`, service pages, `__root.tsx` keywords, `Intro` aria labels, README |

### 6.2 Verification (live, 2026-12-17)

- Live `200 OK` for all 6 new routes (`/nonprofit-website-development`, `/whatsapp-automation-for-real-estate-uae`, `/nextjs-website-rebuild-agency`, `/n8n-workflow-automation-agency`, `/case-studies/sweet-golden-giving`, `/case-studies/citizenshift`) with `<title>`, `FAQPage`, direct-answer paragraph present.
- Live `sitemap.xml` = 68 URLs; all 6 new routes present in live sitemap and `llms.txt`.
- Local pre-push verifier (`verify-wedges.mjs`): `PROBLEMS: 0`; sitemap check `bad 0`; internal links no broken links.
- Lighthouse mobile (local prod build): nonprofit pillar **91 / 96 / 100 / 100**, Sweet Golden Giving case study **92 / 96 / 100 / 100** (Performance / Accessibility / Best Practices / SEO).

### 6.3 Gemini review (senthiln386@gmail.com)

Asked Gemini to review everything done; it returned 5 priorities which we treated as the execution plan:

1. Minutes 0–30 — verify Bing Webmaster manually + deploy IndexNow + request GSC indexing top 10 URLs + fix "THE RUINS" GBP and sync Bing Places.
2. Minutes 30–90 — register free profiles (Clutch Basic is **free** at `clutch.co/get-listed`, hourly $25–$49, min project $1,000+; GoodFirms, Contra, DesignRush, TechBehemoths, Sortlist, LinkedIn Company Page, Crunchbase).
3. Minutes 90–120 — add new profile URLs to JSON-LD `sameAs`, send Clutch review link to completed clients; do **not** create duplicate doorway location pages for Canada/Australia/Singapore.
4. Filter `OUTREACH_LISTICLES.csv` to top 15–20 targets and pitch editors; publish weekly engineering teardowns off-site (Dev.to, Hashnode, LinkedIn, Reddit).
5. Outbound 20 prospects/week with personalized teardowns + optimize founder LinkedIn.

**Status of Gemini plan:**

| Priority | Status | Notes |
| --- | --- | --- |
| Wedge pages + case studies (code part of #3/#4) | **Done** | 4 wedge pages + 2 case studies live; `sameAs` loop still needs live profile URLs |
| IndexNow | **Done** | 68 URLs → HTTP 200 |
| GSC Request Indexing | **Done** | Requested for: `/nonprofit-website-development` (already queued), `/whatsapp-automation-for-real-estate-uae`, `/nextjs-website-rebuild-agency`, `/n8n-workflow-automation-agency`, `/case-studies/sweet-golden-giving`, `/case-studies/citizenshift`, `/locations/united-states` (Discovered – not indexed), `/locations/united-kingdom` (Crawled – not indexed), `/locations/uae-dubai` (Crawled – not indexed). Verified already indexed: `/`, `/website-development`, `/app-development`, `/performance-ads`, `/business-automation`. All 9 show "Indexing requested — submitted to the indexing queue". |
| Bing Webmaster | **Done (sitemap)** | Dashboard for `theruins.in` confirmed (signed in via Google). Sitemaps tab showed "Sitemaps are not added"; added `https://theruins.in/sitemap.xml` → row **Success**, "64 Pages discovered, 0 Errors", Added 12/17/26. Existing items needing attention: 52 redirect errors, 10 crawl errors, 7 blocked by robots.txt, 7 4xx (old URLs; review in Bing → Site Explorer). |
| Google Business Profile | **Partially done** | In Chrome profile `summapa605@gmail.com` (window "Summa (P.)") the GBP for **THERUINS** exists and is marked Verified (Google Business Profile ID `10622915570212951797`, fid `7671138792659475417`). **Primary category was blank → set to "Website designer" and saved.** The profile page also shows Reviews 5.0 (9) but Search views/Calls/Messages 0 this month, and a Google Maps search for "THERUINS Coimbatore" did not surface the listing. Remaining fields (phone, website, business description, services, areas served, hours) were not fully editable through the Search-embedded "Edit profile" UI in automation. |
| Bing Places sync | **Blocked — Google sign-in** | `https://www.bingplaces.com/` signed in (Senthil), shows "Add a new business" / "Import from Google Business Profile" with no existing business. Clicking **Import from Google Business Profile** opened Google's "Sign in with Google — to continue to Bing Places" popup listing only `senthiln386@gmail.com`; choosing "Use another account" and typing `summapa605@gmail.com` returned **"Couldn't find your Google Account"** on the sign-in form. **Human action:** complete the Google import using the account that owns the GBP (`summapa605@gmail.com`, verified on myaccount.google.com in the Summa (P.) Chrome profile), or add the business manually at Bing Places with the same NAP. |
| Free directory profiles | **Not done — pending manual login/CAPTCHA** | Clutch (`https://clutch.co/get-listed`) Basic tier is free per Gemini; GoodFirms registration has CAPTCHA; TechBehemoths / DesignRush returned 403; Contra needs sign-up. No accounts were created and no `sameAs` URLs added. |
| Off-site teardowns / outreach / LinkedIn | **Not done** | Requires publishing accounts and outreach email; no messages sent. |

### 6.4 Remaining human actions (second pass)

1. **Google Business Profile (5–10 min):** open `https://business.google.com/locations` in the `summapa605@gmail.com` Chrome profile → THERUINS → complete **Website** (`https://theruins.in/`), **Phone** (`+91 9003863723`), **Business description** (text in `docs/google-business-profile-optimization.md` — strip the old "formerly The Ruins AI" phrasing if preferred), **Services** (4 cards), **Areas served** (Coimbatore, Erode, Gobichettipalayam + US/UK/UAE), **Opening hours**. Primary category **Website designer** is already saved. Then check why the listing does not appear in Google Maps for "THERUINS Coimbatore" (verification/suspension/address state) and re-request Google review if needed.
2. **Bing Places (5 min):** at `https://www.bingplaces.com/` complete **Import from Google Business Profile** while signed into `summapa605@gmail.com` in the popup, or add the business manually; confirm the imported NAP.
3. **Bing Webmaster errors (10 min):** in `https://www.bing.com/webmasters/` → `theruins.in` → review the 52 redirect errors, 10 crawl errors, 7 robots-blocked and 7 4xx URLs (mostly legacy URLs) and confirm crawler access.
4. **Free directories (30–60 min):** create Clutch Basic (free), GoodFirms, Contra, DesignRush, TechBehemoths, Sortlist, LinkedIn Company Page and Crunchbase profiles manually; then append each live URL to `PROFILE_SAME_AS` in `src/lib/schema.ts`, rebuild and deploy. Stop and log any CAPTCHA/OTP/paid gate.
5. **Clutch review:** send the Clutch review link to the two verified clients (Sweet Golden Giving, CitizenShift) once the Clutch profile is live.
6. **Off-site authority:** publish the engineering teardown series (Dev.to / Hashnode / LinkedIn / Reddit) and run the 20-prospects/week teardown outreach using `OUTREACH_LISTICLES.csv` top 15–20 targets.
7. **Re-run IndexNow after future content changes:** `node scripts/indexnow-submit.mjs --sitemap https://theruins.in/sitemap.xml` (expects HTTP 200).

### 6.5 Notes on Chrome automation this pass

- Chrome has two profiles: **Profile 1** (window `2492068`, `senthiln386@gmail.com`) used for Gemini, GSC, Bing WMT and IndexNow-related checks; **Default / "Summa (P.)"** window (`132476`, `summapa605@gmail.com`) used for GBP and Bing Places. The two windows are both part of pid 4180 and are toggled via `SetForegroundWindow`. Click/type helper scripts used during this pass live in the session `tmp/` folder (not committed): `click.ps1`, `keys.ps1`, `scroll.ps1`, `inspect.ps1`, `gsc-do.ps1`, `navigate.ps1`, `screen.ps1`.
- The Search-embedded GBP "Edit profile" panel does not respond to wheel/keyboard scroll; reaching rows below the fold required Tab traversal. Hovering a row reveals its pencil edit icon at the right edge of the card.

---

## 7. AI Chat Assistant (added later the same day)

### 7.1 What shipped (main commit `db95aac`, live)

| Item | Detail |
| --- | --- |
| Widget | `src/components/ChatWidget.tsx` — floating gold launcher bottom-right, dark glass panel, header ("THERUINS Assistant · Online · instant answers"), `role="dialog"` with `aria-labelledby`, `role="log" aria-live="polite"` message list, quick-reply chips, streaming assistant bubbles with safe markdown rendering (`**bold**`, `[label](url)`, bare URLs, bullet lists), composer with Enter-to-send / Shift+Enter newline, "New chat" reset, Escape-to-close + focus return, `sessionStorage` persistence (`theruins-chat-v1`), mobile bottom-sheet layout, `data-streaming` attribute for state. Mounted globally in `SiteChrome` (`src/components/Portfolio.tsx`) after `<Footer />`. |
| API | `POST /api/chat` handled in `src/server.ts` → `src/lib/chat-handler.ts` (before agent endpoints). Accepts `{ messages: [{role:"user"\|"assistant", content}], stream?: boolean }`; returns SSE `data: {"delta":"…"}` … `data: [DONE]` (or `{reply, source}` JSON when `stream:false`). `OPTIONS` 204, non-POST 405, invalid body 400, >64 KB 413, rate limit 429 with `Retry-After`. |
| LLM | OpenAI-compatible streaming via TokenRouter (`CHAT_API_BASE_URL` default `https://api.tokenrouter.com/v1`, `CHAT_MODEL` default `deepseek/deepseek-v4.1-flash-1214-free`, server-side `CHAT_API_KEY`). Env vars were added to the Vercel project `stellar-labs` for **Production, Preview and Development**. Key never reaches the browser and is not committed. |
| Knowledge + guardrails | `src/lib/chat-knowledge.ts` — `CHAT_SYSTEM_PROMPT` (facts only: service ranges, timelines, process, verified work, contact; no #1 ranking/AI-recommendation guarantees; never "AI agency") and `LOCAL_KB` with 30 keyword-scored answers. When no key is configured or upstream fails, the handler streams the curated local answer + a note pointing to WhatsApp, so the widget always works. |
| Abuse controls | In-memory per-IP limit 25 requests / 10 minutes, message count ≤16, message length ≤2,000 chars, total ≤8,000 chars. |
| Docs | README "AI chat assistant" section + project structure updated. |

### 7.2 Verification

- Local build (`npm run build`) **PASS**; `npx eslint` clean on all new/changed files; `npx tsc --noEmit` shows no errors in the new files (pre-existing errors remain in unrelated routes).
- Local preview (`srvx` on 4174 with env key): `POST /api/chat` streamed an LLM answer; Playwright e2e passed (launcher → dialog → quick reply "Website pricing" → reply → typed "Do you build apps?" → reply → Esc closes).
- Fallback preview (4175 without key): SSE + JSON responses from `LOCAL_KB`; validation 400, GET 405, OPTIONS 204; rate limit returned 429 after the 25-request budget; Playwright e2e passed and follow-up "Do you build apps?" correctly returned the app answer after a "Website pricing" turn.
- Live production after push (`db95aac`): homepage HTML includes the launcher (`Open THERUINS chat assistant`); `POST https://theruins.in/api/chat` streams an LLM reply (env var active); GET 405 and empty-messages 400 confirmed; live Playwright e2e passed (`E2E OK`).
