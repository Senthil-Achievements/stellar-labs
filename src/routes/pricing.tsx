import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, MagneticButton, SectionLabel } from "@/components/Portfolio";
import { PageBreadcrumb, DirectAnswersBlock } from "@/components/GrowthBlocks";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildWebPageSchema,
} from "@/lib/seo";
import {
  CheckCircle2,
  ArrowRight,
  Globe,
  Smartphone,
  Sparkles,
  Workflow,
  ShieldCheck,
  Clock,
  Code2,
} from "lucide-react";

const PAGE_TITLE = "THERUINS Pricing — Websites, Apps, Ads & Automation";
const PAGE_DESC =
  "Transparent 2026 pricing from THERUINS: websites $1,500–$4,500, apps $2,500–$7,500, performance ads $1,200–$3,000, and automation $800–$3,500.";
const PAGE_KEYWORDS =
  "website development cost, app development cost, performance ads cost, landing page cost, business automation cost, WhatsApp automation cost, how much does a website cost for a small business, custom software pricing, THERUINS pricing";

export const Route = createFileRoute("/pricing")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords: PAGE_KEYWORDS,
      path: "/pricing",
    }),
  component: PricingPage,
});

const PACKAGES = [
  {
    key: "websites",
    title: "Custom Website Development",
    price: "$1,500 – $4,500",
    timeline: "2–4 weeks",
    tag: "Global · Websites",
    href: "/website-development",
    guide: "how-to-build-a-website-2026-step-by-step-guide",
    guideLabel: "How to Build a Website in 2026",
    icon: Globe,
    summary:
      "Custom React and Next.js website built for fast load times, conversion and search visibility.",
    deliverables: [
      "Custom UI, motion & responsive design",
      "React / Next.js build & hosting setup",
      "Technical SEO, JSON-LD & AEO/GEO foundations",
      "Analytics & conversion tracking",
      "100% source code & GitHub repo ownership",
    ],
    bestFor: "Business sites, e-commerce, SaaS marketing sites, portfolios & content hubs.",
  },
  {
    key: "apps",
    title: "App Development (Flutter & Web Apps)",
    price: "$2,500 – $7,500",
    timeline: "3–6 weeks",
    tag: "Global · Apps",
    href: "/app-development",
    guide: "how-to-build-an-ai-mobile-app-2026-step-by-step",
    guideLabel: "How to Build a Mobile App in 2026",
    icon: Smartphone,
    summary:
      "Cross-platform Flutter app for iOS and Android, or a full-stack React/Next.js web app with admin dashboard.",
    deliverables: [
      "Flutter iOS & Android from one codebase",
      "Authentication, cloud sync & offline caching",
      "API, payment & practical AI integrations",
      "Analytics, crash reporting & push notifications",
      "App Store / Google Play submission support",
    ],
    bestFor: "Startup MVPs, mobile apps, internal tools & SaaS platforms.",
  },
  {
    key: "ads",
    title: "Performance Ads & Landing Pages",
    price: "$1,200 – $3,000",
    timeline: "7–10 days",
    tag: "Global · Performance Ads",
    href: "/performance-ads",
    guide: "how-to-build-ai-ad-campaign-2026-meta-google",
    guideLabel: "How to Build an Ad Campaign in 2026",
    icon: Sparkles,
    summary:
      "Meta and Google ad campaigns with landing pages, creative testing, conversion tracking and lead follow-up.",
    deliverables: [
      "5–10 ad variants & offer strategy",
      "Meta / Google campaign architecture",
      "Pixel, CAPI, GA4 & UTM conversion tracking",
      "Landing page build & conversion optimisation",
      "Testing framework & reporting dashboard",
    ],
    bestFor: "Lead generation, customer acquisition & product launches. Ad spend separate.",
  },
  {
    key: "automations",
    title: "Business & WhatsApp Automation",
    price: "$800 – $3,500",
    timeline: "1–3 weeks",
    tag: "Global · Automation",
    href: "/business-automation",
    guide: "how-to-build-business-automation-2026-n8n-ai-agents",
    guideLabel: "How to Build Business Automation in 2026",
    icon: Workflow,
    summary:
      "Lead management, official WhatsApp Cloud API workflows, n8n automation, CRM sync and reporting.",
    deliverables: [
      "n8n / API workflow architecture",
      "Official WhatsApp Cloud API flows & templates",
      "CRM, Sheets, Slack, email & booking integrations",
      "Error handling, monitoring & logging",
      "Team handover, docs & training",
    ],
    bestFor: "Lead qualification, booking, customer follow-up, support triage & operations.",
  },
];

const COMPARISON = [
  ["DIY tools / AI builders", "$0–$100/mo", "Days", "Rent the platform", "Simple sites & throwaway prototypes"],
  ["Freelancer", "$500–$2,000", "1–3 weeks", "Varies", "Small, well-defined tasks"],
  ["Traditional agency", "$10,000–$40,000+", "2–4 months", "Usually", "Enterprise rebrands"],
  ["THERUINS", "$800–$7,500", "7 days–6 weeks", "100% yours", "Growth-focused custom websites, apps, ads & automations"],
];

const PRICING_FAQS = [
  {
    question: "How much does it cost to build a website in 2026?",
    answer:
      "DIY builders cost $16–$50 per month, freelancers $500–$2,000, and traditional agencies $10,000–$40,000+. THERUINS builds custom React 19 / Next.js websites for $1,500–$4,500 fixed, delivered in 2–4 weeks with SEO/AEO/GEO and 100% code ownership.",
  },
  {
    question: "How much does an automation agency cost?",
    answer:
      "THERUINS automation sprints are $800–$3,500 fixed depending on integrations and workflow complexity, delivered in 1–3 weeks. DIY no-code tools cost $20–$100 per month in subscriptions, and freelancers typically charge $500–$2,000 per workflow.",
  },
  {
    question: "How much does it cost to build a custom mobile app?",
    answer:
      "A production Flutter app for iOS and Android from THERUINS costs $2,500–$7,500 and ships in 3–6 weeks. Full agencies typically charge $20,000–$80,000+, while no-code prototypes cost $0–$100 per month but are limited for production use.",
  },
  {
    question: "How much do performance ads and landing pages cost in 2026?",
    answer:
      "THERUINS performance ad and landing page launches cost $1,200–$3,000 one-time and are delivered in 7–10 days. Plan a separate ad spend of $500–$2,000 per month for a focused campaign; ad spend is paid directly to Meta or Google, not to us.",
  },
  {
    question: "Do you charge hourly rates or monthly retainers?",
    answer:
      "No. Every engagement is a fixed-scope, fixed-price sprint agreed in writing before work starts. You know the exact deliverables, price, and launch date upfront, and the code is yours at handover.",
  },
  {
    question: "Can I get a professional website for under $500?",
    answer:
      "Under $500 usually means a template installation with limited SEO, slower pages, and no code ownership. If a site is a revenue channel, a custom build at $1,500–$4,500 typically pays for itself faster through speed, conversion, and search visibility.",
  },
  {
    question: "Do I own the website, app, and code?",
    answer:
      "Yes — 100%. Every sprint includes complete intellectual property rights, a clean Git repository, and documentation. You can host on Vercel, AWS, Cloudflare, or anywhere else with zero vendor lock-in.",
  },
  {
    question: "What determines the final price of my project?",
    answer:
      "Scope and integrations are the main drivers: number of screens or pages, third-party APIs, AI model usage, compliance requirements, and launch urgency. After a 30-minute discovery call we send a fixed written quote — no surprise hourly billing.",
  },
];

const FAQ_LINKS: Record<number, { to: string; label: string }> = {
  0: { to: "/blog/how-to-build-a-website-2026-step-by-step-guide", label: "Read the full website cost guide" },
  1: { to: "/blog/how-to-build-business-automation-2026-n8n-ai-agents", label: "Read the automation pricing playbook" },
  2: { to: "/blog/how-to-build-an-ai-mobile-app-2026-step-by-step", label: "Read the mobile app cost breakdown" },
  3: { to: "/blog/how-to-build-ai-ad-campaign-2026-meta-google", label: "Read the performance ads step-by-step guide" },
};

function PricingPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Pricing", path: "/pricing" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/pricing",
  });
  const faqSchema = buildFaqSchema(PRICING_FAQS, "/pricing");
  const offerCatalogSchema = {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    "@id": "https://theruins.in/pricing#offers",
    name: "THERUINS 2026 Sprint Packages",
    description: PAGE_DESC,
    url: "https://theruins.in/pricing",
    itemListElement: PACKAGES.map((p) => ({
      "@type": "Offer",
      name: p.title,
      description: p.summary,
      url: `https://theruins.in${p.href}`,
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "PriceSpecification",
        minPrice: Number(p.price.replace(/[^0-9–]/g, "").split("–")[0]),
        maxPrice: Number(p.price.replace(/[^0-9–]/g, "").split("–")[1]),
        priceCurrency: "USD",
      },
      availability: "https://schema.org/InStock",
      seller: { "@id": "https://theruins.in/#organization" },
    })),
  };

  return (
    <SiteChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(offerCatalogSchema) }} />
      <div className="pt-24 sm:pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <PageBreadcrumb items={[{ label: "Home", to: "/" }, { label: "Pricing" }]} />
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
            <span>Fixed-Scope Sprints · 100% Code Ownership</span>
          </div>
          <h1 className="mt-4 max-w-4xl font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
            Simple Pricing for <span className="text-gradient-accent">Websites, Apps, Ads & Automation</span>
          </h1>
          <p className="mt-5 max-w-2xl text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
            No hourly billing. No surprise retainers. Every engagement is a fixed-scope sprint with a written quote, a delivery date, and full source code ownership at handover. Serving clients across India and internationally — USD proposals by default, with GBP, EUR, AED and INR invoicing available.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <MagneticButton href="/contact" primary>
              Get a Fixed Quote in 24 Hours
            </MagneticButton>
            <MagneticButton href="/services">
              Compare the 4 Services
            </MagneticButton>
          </div>

          {/* Package cards */}
          <div className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2">
            {PACKAGES.map((p, idx) => {
              const Icon = p.icon;
              return (
                <FadeUp key={p.key} delay={0.05 * idx}>
                  <div className="glass-card flex h-full flex-col justify-between rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-[#F5C76A]">
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#F5C76A]">
                          {p.tag}
                        </span>
                      </div>
                      <h2 className="mt-4 font-display text-2xl font-semibold text-white">{p.title}</h2>
                      <div className="mt-2 flex flex-wrap items-baseline gap-2 font-mono">
                        <span className="text-2xl sm:text-3xl font-bold text-[#F5C76A]">{p.price}</span>
                        <span className="text-xs text-[var(--text-muted)]">· {p.timeline}</span>
                      </div>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">{p.summary}</p>

                      <ul className="mt-5 space-y-2">
                        {p.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2 text-xs sm:text-sm text-white/90">
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                      <p className="mt-4 text-xs text-[var(--text-muted)]">
                        <span className="text-[#F5C76A]">Best for:</span> {p.bestFor}
                      </p>
                    </div>
                    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[var(--border-subtle)] pt-5">
                      <RouterLink
                        to={p.href}
                        className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5C76A] px-4 py-2.5 text-xs font-semibold text-black transition-all hover:bg-[#e0b255]"
                      >
                        View Service & Scope
                        <ArrowRight className="h-3.5 w-3.5" />
                      </RouterLink>
                      <RouterLink
                        to="/blog/$slug"
                        params={{ slug: p.guide }}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5C76A] hover:underline"
                      >
                        {p.guideLabel}
                      </RouterLink>
                    </div>
                  </div>
                </FadeUp>
              );
            })}
          </div>

          {/* Comparison table */}
          <div className="mt-20">
            <SectionLabel>Cost Comparison</SectionLabel>
            <h2 className="mt-4 font-display text-2xl sm:text-4xl font-semibold text-white">
              DIY tool vs freelancer vs agency vs THERUINS
            </h2>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-[var(--border-subtle)]">
              <table className="w-full min-w-[680px] border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[rgba(245,199,106,0.08)]">
                  <tr>
                    {["Option", "Typical Cost", "Timeline", "Code Ownership", "Best For"].map((h) => (
                      <th key={h} scope="col" className="px-4 py-3.5 font-mono text-[11px] uppercase tracking-wider text-[#F5C76A]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {COMPARISON.map((row, i) => (
                    <tr key={i} className={`border-t border-[var(--border-subtle)] align-top ${i === 3 ? "bg-[rgba(245,199,106,0.06)]" : ""}`}>
                      {row.map((cell, j) => (
                        <td key={j} className={`px-4 py-3.5 text-xs sm:text-sm leading-relaxed ${j === 0 || i === 3 ? "font-medium text-white" : "text-[var(--text-secondary)]"}`}>
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* What's always included */}
          <div className="mt-20 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: ShieldCheck, title: "Fixed written quote", desc: "Price, scope, and launch date agreed before any work starts." },
              { icon: Code2, title: "100% code ownership", desc: "Full GitHub repository, design assets, and docs handed to you." },
              { icon: Clock, title: "Weekly demos", desc: "See working software every week — no black-box agency updates." },
              { icon: Globe, title: "SEO / AEO / GEO built in", desc: "Schema, sitemap, llms.txt, and answer-first content on every build." },
            ].map((f) => {
              const Icon = f.icon;
              return (
                <div key={f.title} className="rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.65)] p-5">
                  <Icon className="h-5 w-5 text-[#F5C76A]" />
                  <h3 className="mt-3 font-display text-base font-semibold text-white">{f.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">{f.desc}</p>
                </div>
              );
            })}
          </div>

          <DirectAnswersBlock
            eyebrow="Pricing FAQ · AEO & GEO"
            title="THERUINS Pricing Questions, Answered"
            subtitle="Direct answers on website, app, performance ads, and automation costs in 2026."
            faqs={PRICING_FAQS.map((f, i) => ({
              question: f.question,
              answer: FAQ_LINKS[i] ? `${f.answer} ${FAQ_LINKS[i].label}: https://theruins.in${FAQ_LINKS[i].to}` : f.answer,
            }))}
          />

          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <RouterLink
              to="/faq"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] px-4 py-2.5 text-xs font-semibold text-white hover:border-[#F5C76A]/50"
            >
              Browse the full FAQ hub
            </RouterLink>
            <RouterLink
              to="/contact"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5C76A] px-4 py-2.5 text-xs font-semibold text-black hover:bg-[#e0b255]"
            >
              Start your project brief
            </RouterLink>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
