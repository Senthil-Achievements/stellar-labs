import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, MagneticButton, SectionLabel } from "@/components/Portfolio";
import { DirectAnswersBlock, PageBreadcrumb, ProjectBriefForm } from "@/components/GrowthBlocks";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildServiceSchema,
  buildWebPageSchema,
} from "@/lib/seo";
import { Globe, CheckCircle2, Zap, Gauge, Search, ArrowLeft, Code2 } from "lucide-react";

const PAGE_TITLE = "Custom AI Websites — Next.js & React Studio | The Ruins AI";
const PAGE_DESC =
  "Need a custom AI website? The Ruins AI builds sub-second Next.js & React platforms from $1,500–$4,500 in 2–4 weeks with SEO/AEO and full code ownership.";
const PAGE_KEYWORDS =
  "I need a website, how to build a website, build AI website, custom website development agency, Next.js web development, React 19 engineering studio, high speed web platforms, SEO AEO GEO website, The Ruins AI websites";

export const Route = createFileRoute("/services/ai-websites")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords: PAGE_KEYWORDS,
      path: "/services/ai-websites",
    }),
  component: AiWebsitesPage,
});

const WEBSITE_FAQS = [
  {
    question: "I need a custom website built fast — how much does it cost and how long does it take?",
    answer:
      "At The Ruins AI, production React 19 & Next.js websites range from $1,500 to $4,500 and ship in 2 to 4 weeks. You get sub-second Core Web Vitals, zero template bloat, built-in SEO/GEO/AEO indexing, and 100% source code ownership.",
  },
  {
    question: "Should I use an AI website builder (Wix/Framer AI) or hire an AI web agency?",
    answer:
      "AI site builders generate quick visual mockups but trap you in monthly fees and lack database state, secure auth, custom APIs, and technical SEO/AEO schema graphs. We use AI-assisted workflows paired with senior engineers so you own clean, high-converting production code.",
  },
  {
    question: "Do your websites come optimized for ChatGPT, Perplexity, and Google AI Overviews?",
    answer:
      "Yes. Every web platform ships with Schema.org JSON-LD graphs, llms.txt markdown endpoints, semantic HTML headings, and conversion-focused SXO layouts built specifically for traditional and AI answer engines.",
  },
  {
    question: "Will I own the source code and hosting after launch?",
    answer:
      "Yes, 100%. You receive full GitHub repository access, deployment pipelines (Vercel, Cloudflare, or AWS), and zero ongoing vendor lock-in.",
  },
];

function AiWebsitesPage() {
  const pillars = [
    {
      title: "Sub-Second Core Web Vitals",
      desc: "Architected to score 95+ on Google PageSpeed with sub-800ms LCP, 0ms TBT, and zero cumulative layout shift.",
      icon: Gauge,
    },
    {
      title: "Zero Template Bloat",
      desc: "Engineered from scratch in React 19, TypeScript, and modern CSS — eliminating the slow 10MB theme bloat of WordPress or Wix.",
      icon: Code2,
    },
    {
      title: "Built-In AEO & GEO Indexing",
      desc: "Pre-configured for ChatGPT, Perplexity, and Google AI Overviews with comprehensive JSON-LD, llms.txt, and semantic markup.",
      icon: Search,
    },
    {
      title: "Conversion-Engineered UX",
      desc: "Designed to turn visitors into booked discovery calls through strategic typography, responsive layouts, and frictionless forms.",
      icon: Zap,
    },
  ];

  const deliverables = [
    "Full-stack Next.js or TanStack Start web platform",
    "Tailored design system with bespoke micro-interactions",
    "Automated CI/CD deployment to Vercel or AWS CloudFront",
    "100% intellectual property ownership with full GitHub repository",
    "End-to-end SEO, OpenGraph, and JSON-LD schema integration",
    "Responsive testing across 12+ real mobile and desktop viewports",
  ];

  const serviceSchema = buildServiceSchema({
    name: "Custom AI Websites & Next.js Platforms",
    serviceType: "Custom AI Web Development & SEO/GEO Engineering",
    description: PAGE_DESC,
    path: "/services/ai-websites",
    priceLow: "1500",
    priceHigh: "4500",
    deliveryWindow: "2 to 4 week",
    features: deliverables,
  });

  const faqSchema = buildFaqSchema(WEBSITE_FAQS, "/services/ai-websites");
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "AI Websites", path: "/services/ai-websites" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/services/ai-websites",
  });

  return (
    <SiteChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <div className="pt-24 sm:pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <PageBreadcrumb
            items={[
              { label: "Home", to: "/" },
              { label: "Services", to: "/services" },
              { label: "AI Websites" },
            ]}
          />
          <RouterLink
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] hover:text-[#F5C76A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Services
          </RouterLink>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
              <span>Pillar 02 · Web Engineering</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              Custom Next.js & AI <span className="text-gradient-accent">Web Development</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              We design and code production-grade web applications with zero template bloat, sub-second speed, and built-in AI search engine optimization.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="#scope-brief" primary>
                Scope Your Website Sprint
              </MagneticButton>
              <MagneticButton href="/work">
                Explore Shipped Platforms
              </MagneticButton>
            </div>
          </div>

          <div className="mt-16 sm:mt-24">
            <FadeUp>
              <SectionLabel>Engineering Advantage</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Why custom Next.js outperforms generic templates
              </h2>
            </FadeUp>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {pillars.map((p, i) => {
                const Icon = p.icon;
                return (
                  <div
                    key={i}
                    className="glass-card relative rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-[#F5C76A]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white">
                      {p.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {p.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="mt-16 rounded-3xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.8)] p-8 sm:p-12">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <span className="text-xs font-mono uppercase tracking-widest text-[#F5C76A]">
                  Sprint Scope
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  Fixed pricing, guaranteed timelines
                </h2>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">
                  Receive a production-ready website with sub-second performance and full code ownership in weeks.
                </p>
              </div>
              <div className="shrink-0 font-mono text-center sm:text-right">
                <div className="text-xs text-[var(--text-muted)]">Sprint Investment</div>
                <div className="text-2xl sm:text-3xl font-bold text-[#F5C76A]">$1,500 – $4,500</div>
                <div className="text-xs text-[var(--text-muted)] mt-1">2 to 4 week delivery</div>
              </div>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {deliverables.map((d, i) => (
                <div key={i} className="flex items-center gap-3 text-xs sm:text-sm text-white/90">
                  <CheckCircle2 className="h-4 w-4 shrink-0 text-[#F5C76A]" />
                  <span>{d}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.65)] p-5 sm:p-6">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#F5C76A]">
              Free Step-by-Step Guide
            </div>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
              Want the full DIY walkthrough first? Read{" "}
              <RouterLink
                to="/blog/$slug"
                params={{ slug: "how-to-build-a-website-2026-step-by-step-guide" }}
                className="font-semibold text-[#F5C76A] underline underline-offset-2 hover:text-white transition-colors"
              >
                How to Build a Website in 2026: Step-by-Step Guide
              </RouterLink>{" "}
              — costs, tools, comparison tables, and a launch checklist.
              {" "}Pricing in India? Read our{" "}
              <RouterLink
                to="/blog/$slug"
                params={{ slug: "how-much-does-an-ai-website-cost-in-india-2026" }}
                className="font-semibold text-[#F5C76A] underline underline-offset-2 hover:text-white transition-colors"
              >
                2026 AI website cost guide for India
              </RouterLink>
              .
            </p>
          </div>

          <DirectAnswersBlock
            title="Website Engineering FAQ (AEO & Cost Breakdown)"
            subtitle="Clear answers for founders & businesses looking to build a custom high-converting website."
            faqs={WEBSITE_FAQS}
          />

          <div id="scope-brief" className="mt-16">
            <ProjectBriefForm defaultPillar="websites" />
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
