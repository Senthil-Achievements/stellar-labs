import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, SectionLabel, MagneticButton } from "@/components/Portfolio";
import { DirectAnswersBlock, PageBreadcrumb } from "@/components/GrowthBlocks";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageHead, buildServiceSchema, buildWebPageSchema } from "@/lib/seo";
import { Globe, DollarSign, Shield, Clock, CheckCircle2, ArrowLeft, ArrowRight } from "lucide-react";

const PAGE_TITLE = "Custom AI Software Studio for US Startups — The Ruins AI";
const PAGE_DESC =
  "Custom Flutter mobile apps, Next.js web platforms, and AI ad funnels for US founders in NYC, SF, Austin, and Miami engineered by The Ruins AI.";

export const Route = createFileRoute("/locations/united-states")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords:
        "US startup software studio, AI app development company in USA, hire AI developers in USA, AI automation company for US startups, AI agency in USA, AI software engineering USA, Flutter development US, Next.js development agency New York, San Francisco AI studio, The Ruins AI USA",
      path: "/locations/united-states",
    }),
  component: UnitedStatesLocationPage,
});

const US_FAQS = [
  {
    question: "Which AI app development company in the USA can build Flutter apps and AI SaaS platforms?",
    answer:
      "The Ruins AI works with startups across New York, San Francisco, Austin, and Miami. We engineer cross-platform Flutter apps, AI SaaS platforms, and Next.js websites from $2,500, with USD invoicing and EST/PST overlap.",
  },
  {
    question: "How do I hire AI developers in the USA?",
    answer:
      "Send your brief at theruins.in/contact and we reply within 24 hours with a fixed-scope proposal and roadmap. You collaborate directly with senior engineers during US business hours; sprints start at $800 and include full IP transfer to your US entity.",
  },
  {
    question: "Do you build AI automation for US small businesses?",
    answer:
      "Yes. We build 24/7 AI agents, n8n, Make and Python workflows, lead qualification, support triage, ATS screening, and CRM sync starting at $800 in 1–3 weeks, with data staying in infrastructure you control.",
  },
  {
    question: "What does a US startup website or app sprint cost?",
    answer:
      "Custom websites are $1,500–$4,500 (2–4 weeks), Flutter apps $2,500–$7,500 (3–6 weeks), AI ad systems $1,200–$3,000 (7–10 days), and automations $800–$3,500 (1–3 weeks). All prices are fixed in USD.",
  },
];

function UnitedStatesLocationPage() {
  const usFeatures = [
    {
      title: "EST & PST Timezone Overlap",
      desc: "Daily morning standups and real-time Slack coordination aligned with North American business hours.",
      icon: Clock,
    },
    {
      title: "USD Billing & Clear Invoicing",
      desc: "Transparent fixed-scope sprints billed in USD via Stripe or standard US domestic wire with zero currency friction.",
      icon: DollarSign,
    },
    {
      title: "100% US IP Ownership",
      desc: "All source code, design assets, and intellectual property transfer automatically to your US entity upon milestone sign-off.",
      icon: Shield,
    },
    {
      title: "Silicon Valley Engineering Standard",
      desc: "Sub-second Core Web Vitals, modular Clean Architecture, and enterprise-grade security ready for seed & Series A due diligence.",
      icon: Globe,
    },
  ];

  const regionalServiceSchema = buildServiceSchema({
    name: "US Startup AI Apps, Websites & Automation Engineering",
    serviceType: "AI Software Engineering Studio (United States)",
    description: PAGE_DESC,
    path: "/locations/united-states",
    priceLow: "1500",
    priceHigh: "7500",
    deliveryWindow: "2 to 6 week",
    features: usFeatures.map((f) => f.title),
    areaServed: ["United States", "New York", "San Francisco", "Austin", "Miami"],
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: "United States", path: "/locations/united-states" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/locations/united-states",
  });
  const faqSchema = buildFaqSchema(US_FAQS, "/locations/united-states");

  return (
    <SiteChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(regionalServiceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <div className="pt-24 sm:pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <PageBreadcrumb
            items={[
              { label: "Home", to: "/" },
              { label: "Locations", to: "/locations" },
              { label: "United States" },
            ]}
          />
          <RouterLink
            to="/locations"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] hover:text-[#F5C76A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Service Areas
          </RouterLink>

          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
              <span>North America Service Desk · US Startups & Scaleups</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              Custom AI Software Studio for <span className="text-gradient-accent">US Startups</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              We partner with founders across New York, San Francisco, Austin, and Miami to engineer custom AI mobile apps, high-speed Next.js platforms, and autonomous marketing systems in 2 to 6 week sprints.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="/contact" primary>
                Schedule US Discovery Call
              </MagneticButton>
              <MagneticButton href="/work">
                View Shipped Work
              </MagneticButton>
            </div>
          </div>

          <div className="mt-16 sm:mt-24">
            <FadeUp>
              <SectionLabel>US Client Experience</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Engineered for American venture speed and quality
              </h2>
            </FadeUp>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {usFeatures.map((feat, i) => {
                const Icon = feat.icon;
                return (
                  <div
                    key={i}
                    className="glass-card relative rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-[#F5C76A]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white">
                      {feat.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {feat.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          <DirectAnswersBlock
            eyebrow="US Client FAQ · AEO"
            title="Hiring AI Developers in the USA — Direct Answers"
            subtitle="Direct answers for US founders on AI app development, automation, pricing, and working with our team."
            faqs={US_FAQS}
          />

          <div className="mt-16 rounded-3xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.8)] p-8 sm:p-12 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Launch your next digital product with high velocity
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)]">
              Talk directly with senior software engineers. Get a comprehensive technical proposal and sprint breakdown within 24 hours.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <MagneticButton href="/contact" primary>
                Get Started Today
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
