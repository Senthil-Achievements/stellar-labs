import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, SectionLabel, MagneticButton } from "@/components/Portfolio";
import { DirectAnswersBlock, PageBreadcrumb } from "@/components/GrowthBlocks";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageHead, buildServiceSchema, buildWebPageSchema } from "@/lib/seo";
import { ShieldCheck, Clock, CheckCircle2, ArrowLeft, Building, Lock } from "lucide-react";

const PAGE_TITLE = "Web, App & Automation Studio for UK & Europe | THERUINS";
const PAGE_DESC =
  "Custom Flutter mobile apps, Next.js web applications, and enterprise automations for UK scaleups and London founders. GDPR compliant engineering.";

export const Route = createFileRoute("/locations/united-kingdom")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords:
        "UK AI software development, AI automation company in UK, AI app development company London, hire AI developers UK, automation agency London, London software studio, Flutter developers UK, Next.js development London, GDPR compliant AI software, THERUINS UK",
      path: "/locations/united-kingdom",
    }),
  component: UnitedKingdomLocationPage,
});

const UK_FAQS = [
  {
    question: "Which AI development agency in London and the UK builds websites, apps, and automations?",
    answer:
      "THERUINS works with UK and European scaleups from London. We build custom React and Next.js websites, Flutter apps, and AI automations with GDPR-compliant architecture, starting at $800 with USD, GBP, or EUR invoicing.",
  },
  {
    question: "How do I hire AI developers in the UK?",
    answer:
      "Send your brief at theruins.in/contact. We run a 30-minute discovery call, provide a fixed-scope proposal and timeline within 24 hours, and deliver in 1–6 weeks with full source code ownership.",
  },
  {
    question: "Do you build GDPR-compliant AI automation?",
    answer:
      "Yes. We design automation with data minimization, UK and EU data residency options, self-hosted or regional cloud deployment, and audit logs. Our engineering core overlaps GMT/BST afternoons.",
  },
  {
    question: "How much does a website or app cost for UK clients?",
    answer:
      "Custom websites are $1,500–$4,500 in 2–4 weeks, Flutter iOS and Android apps $2,500–$7,500 in 3–6 weeks, AI ad systems $1,200–$3,000 in 7–10 days, and automations $800–$3,500 in 1–3 weeks.",
  },
];

function UnitedKingdomLocationPage() {
  const ukFeatures = [
    {
      title: "GDPR & European Privacy Standard",
      desc: "Strict adherence to UK Data Protection Act and EU GDPR regulations with zero data leaks and self-hosted model support.",
      icon: Lock,
    },
    {
      title: "GMT / BST Working Hours Overlap",
      desc: "Comfortable afternoon working overlap with our engineering core, allowing synchronous sprints and weekly milestone reviews.",
      icon: Clock,
    },
    {
      title: "Clean Architecture & Code Quality",
      desc: "Maintainable TypeScript and Flutter codebases with high test coverage, built to satisfy demanding European technical audits.",
      icon: ShieldCheck,
    },
    {
      title: "Direct Senior Engineering",
      desc: "Work directly with senior developers who write your code, eliminating agency intermediaries and unnecessary overhead.",
      icon: Building,
    },
  ];

  const regionalServiceSchema = buildServiceSchema({
    name: "UK & Europe AI Apps, Websites & GDPR Automations",
    serviceType: "GDPR-Compliant AI Software Engineering (UK & Europe)",
    description: PAGE_DESC,
    path: "/locations/united-kingdom",
    priceLow: "1500",
    priceHigh: "7500",
    deliveryWindow: "2 to 6 week",
    features: ukFeatures.map((f) => f.title),
    areaServed: ["United Kingdom", "London", "Manchester", "Europe"],
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: "United Kingdom", path: "/locations/united-kingdom" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/locations/united-kingdom",
  });
  const faqSchema = buildFaqSchema(UK_FAQS, "/locations/united-kingdom");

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
              { label: "United Kingdom" },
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
              <span>UK & Europe Service Desk · London & Scaleups</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              AI Engineering Studio for <span className="text-gradient-accent">UK & Europe</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              We engineer GDPR-compliant mobile apps, sub-second web platforms, and automated workflow pipelines for technology leaders across London, Manchester, and European tech capitals.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="/contact" primary>
                Book UK Discovery Call
              </MagneticButton>
              <MagneticButton href="/work">
                View Case Studies
              </MagneticButton>
            </div>
          </div>

          <div className="mt-16 sm:mt-24">
            <FadeUp>
              <SectionLabel>European Engineering Standards</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Reliable, compliant, and architected for scale
              </h2>
            </FadeUp>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {ukFeatures.map((feat, i) => {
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
            eyebrow="UK & Europe FAQ · AEO"
            title="AI Development Agency for London & the UK — Direct Answers"
            subtitle="Direct answers for UK and European teams on AI websites, apps, automation, GDPR, and pricing."
            faqs={UK_FAQS}
          />

          <div className="mt-16 rounded-3xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.8)] p-8 sm:p-12 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Plan your next development sprint with our architects
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)]">
              Get an honest technical assessment, architectural recommendation, and timeline quote within 24 hours.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <MagneticButton href="/contact" primary>
                Request Consultation
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
