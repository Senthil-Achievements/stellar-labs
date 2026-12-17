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
import { Sparkles, CheckCircle2, TrendingUp, Target, ArrowLeft, Megaphone } from "lucide-react";

const PAGE_TITLE = "Performance Ads & Landing Pages — Meta & Google | THERUINS";
const PAGE_DESC =
  "THERUINS builds Meta and Google performance ad campaigns with high-converting landing pages and tracking — fixed-scope launches from $1,200 in 7–10 days.";
const PAGE_KEYWORDS =
  "performance ads agency, Meta ads agency, Google Ads agency, landing page design, high-converting landing pages, lead generation campaigns, ad funnel development, conversion tracking, THERUINS performance ads";

export const Route = createFileRoute("/services/ai-ads")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords: PAGE_KEYWORDS,
      path: "/services/ai-ads",
    }),
  component: AiAdsPage,
});

const ADS_FAQS = [
  {
    question: "How do THERUINS ad systems differ from a regular marketing agency?",
    answer:
      "Traditional agencies sell slow monthly retainers with 2–4 static ads. We engineer complete acquisition infrastructure in 7 to 10 days ($1,200–$3,000): 50+ multi-angle creative variants, Meta CAPI / Google tracking, fast conversion landing pages, and direct CRM webhook routing.",
  },
  {
    question: "Can performance ads work for hiring and high-volume recruitment?",
    answer:
      "Yes. Meta (Facebook & Instagram) recruitment funnels paired with automated candidate pre-qualification typically cut cost-per-qualified-applicant compared to passive job boards.",
  },
  {
    question: "What platforms and tracking integrations are included?",
    answer:
      "We configure Meta Ads Manager + Conversions API (CAPI), Google Ads + GA4 server-side conversion events, UTM attribution, and instant lead delivery to HubSpot, Airtable, Slack, or WhatsApp.",
  },
  {
    question: "How fast can our ad engine go live?",
    answer:
      "Complete creative packs, landing pages, CAPI tracking, and CRM lead pipelines launch within 7 to 10 business days.",
  },
];

function AiAdsPage() {
  const capabilities = [
    {
      title: "Autonomous Multi-Angle Copywriting",
      desc: "Generate 50+ psychology-tested ad angles (pain-point, aspirational, contrarian) tailored to specific customer avatars.",
      icon: Megaphone,
    },
    {
      title: "Dynamic Creative Variations",
      desc: "Batch generate high-converting visual and video assets with tailored hooks that defeat ad fatigue and lower acquisition costs.",
      icon: Sparkles,
    },
    {
      title: "Meta Recruitment Marketing Funnels",
      desc: "Specialized applicant acquisition funnels for high-volume hiring that screen and qualify candidates right from Facebook & Instagram.",
      icon: Target,
    },
    {
      title: "Real-Time ROAS Optimization",
      desc: "Automated campaign rules that scale winning combinations and shut down losing creatives before wasting marketing budget.",
      icon: TrendingUp,
    },
  ];

  const deliverables = [
    "Full Meta Ads & Google Ads tracking and CAPI integration",
    "Library of 20+ tested creative variants (hooks, headlines, graphics)",
    "High-converting landing page with sub-second mobile load time",
    "Automated lead sync to your CRM or ATS via webhooks",
    "Weekly performance audits and creative refresh schedules",
    "Dedicated analytics dashboard tracking cost per qualified lead",
  ];

  const serviceSchema = buildServiceSchema({
    name: "Meta & Google Performance Ad Systems",
    serviceType: "Performance Advertising, Landing Pages & Growth Funnel Engineering",
    description: PAGE_DESC,
    path: "/services/ai-ads",
    priceLow: "1200",
    priceHigh: "3000",
    deliveryWindow: "7 to 10 day",
    features: deliverables,
  });

  const faqSchema = buildFaqSchema(ADS_FAQS, "/services/ai-ads");
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Performance Ads", path: "/services/ai-ads" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/services/ai-ads",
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
              { label: "Performance Ads & Funnels" },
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
              <span>Pillar 03 · Ads & Growth</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              Meta & Google Performance <span className="text-gradient-accent">Ads &amp; Landing Pages</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              Stop burning budget on slow retainers. We build Meta and Google performance campaigns, high-converting landing pages, creative testing and lead follow-up for measurable results.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="#scope-brief" primary>
                Scope Your Ad Engine
              </MagneticButton>
              <MagneticButton href="/work">
                View Campaign Metrics
              </MagneticButton>
            </div>
          </div>

          <div className="mt-16 sm:mt-24">
            <FadeUp>
              <SectionLabel>System Capabilities</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                How our performance ad systems outperform traditional agencies
              </h2>
            </FadeUp>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {capabilities.map((c, i) => {
                const Icon = c.icon;
                return (
                  <div
                    key={i}
                    className="glass-card relative rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-[#F5C76A]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white">
                      {c.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {c.desc}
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
                  Campaign Setup
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  Turnkey advertising engines
                </h2>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">
                  Launch multi-channel campaigns in under 10 days with complete tracking, creatives, and CRM automations.
                </p>
              </div>
              <div className="shrink-0 font-mono text-center sm:text-right">
                <div className="text-xs text-[var(--text-muted)]">Setup Sprint</div>
                <div className="text-2xl sm:text-3xl font-bold text-[#F5C76A]">$1,200 – $3,000</div>
                <div className="text-xs text-[var(--text-muted)] mt-1">7 to 10 day launch</div>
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
                params={{ slug: "how-to-build-ai-ad-campaign-2026-meta-google" }}
                className="font-semibold text-[#F5C76A] underline underline-offset-2 hover:text-white transition-colors"
              >
                How to Build an AI Ad Campaign in 2026: Meta & Google Step-by-Step
              </RouterLink>{" "}
              — offer, audiences, AI creative angles, tracking, and scaling rules.
            </p>
          </div>

          <DirectAnswersBlock
            title="Performance Ads & Growth Funnel FAQ (AEO)"
            subtitle="Direct answers on Meta/Google AI creative systems, CAPI tracking, and turnaround speed."
            faqs={ADS_FAQS}
          />

          <div id="scope-brief" className="mt-16">
            <ProjectBriefForm defaultPillar="ads" />
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
