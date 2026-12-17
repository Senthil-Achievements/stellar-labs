import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, SectionLabel, MagneticButton } from "@/components/Portfolio";
import { DirectAnswersBlock, PageBreadcrumb } from "@/components/GrowthBlocks";
import { buildBreadcrumbSchema, buildFaqSchema, buildPageHead, buildServiceSchema, buildWebPageSchema } from "@/lib/seo";
import { Sparkles, Clock, CheckCircle2, ArrowLeft, Building2, Zap } from "lucide-react";

const PAGE_TITLE = "Website, App & Ads Studio for Dubai, UAE | THERUINS";
const PAGE_DESC =
  "THERUINS is a Coimbatore, India software studio working remotely with Dubai and UAE businesses on custom websites, apps, performance ads and automation.";

export const Route = createFileRoute("/locations/uae-dubai")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords:
        "AI software development Dubai, AI app development company in Dubai, AI automation company in Dubai, hire AI developers UAE, automation agency UAE, UAE software engineering studio, custom apps Abu Dhabi, Next.js agency Dubai, AI automations Middle East, THERUINS Dubai",
      path: "/locations/uae-dubai",
    }),
  component: UaeDubaiLocationPage,
});

const UAE_FAQS = [
  {
    question: "Which AI app development company in Dubai and the UAE can build custom apps and AI platforms?",
    answer:
      "THERUINS works with founders and enterprises in Dubai and Abu Dhabi. We engineer custom Flutter iOS and Android apps, React and Next.js web platforms, and AI automations from $800, aligned with GST timezone — just 1.5 hours from our engineering core.",
  },
  {
    question: "How do I hire AI developers in Dubai or the UAE?",
    answer:
      "Send your brief at theruins.in/contact or call +91 9003863723. We reply within 24 hours with a fixed-scope quote and roadmap, and coordinate in GST timezone with USD or AED billing.",
  },
  {
    question: "Can you automate WhatsApp and customer support for UAE businesses?",
    answer:
      "Yes — using the official Meta Cloud API with opt-ins and approved templates, plus bilingual Arabic and English portals and CRM integration, deployed in 1–3 weeks from $800.",
  },
  {
    question: "What does an AI automation or app agency in Dubai cost?",
    answer:
      "THERUINS fixed sprints: websites $1,500–$4,500, Flutter apps $2,500–$7,500, AI ad systems $1,200–$3,000, and automations $800–$3,500. Every project includes 100% code ownership.",
  },
];

function UaeDubaiLocationPage() {
  const uaeFeatures = [
    {
      title: "GST Timezone Alignment",
      desc: "Nearly zero timezone difference with our Coimbatore engineering core (only 1.5 hours gap), ensuring all-day real-time collaboration.",
      icon: Clock,
    },
    {
      title: "Bespoke AI Platform Engineering",
      desc: "High-spec, visually extraordinary web and mobile platforms built to match the ambitious aesthetic standards of UAE innovators.",
      icon: Sparkles,
    },
    {
      title: "Compliant Enterprise Automations",
      desc: "Official WhatsApp Meta Cloud API customer agents and n8n backend synchronizations tailored for regional compliance.",
      icon: Zap,
    },
    {
      title: "Flexible AED & USD Transactions",
      desc: "Streamlined corporate onboarding and international contract structures designed for UAE mainland and freezone entities.",
      icon: Building2,
    },
  ];

  const regionalServiceSchema = buildServiceSchema({
    name: "Dubai & UAE AI Apps, Websites & Enterprise Automations",
    serviceType: "Software Engineering Studio (United Arab Emirates)",
    description: PAGE_DESC,
    path: "/locations/uae-dubai",
    priceLow: "1500",
    priceHigh: "7500",
    deliveryWindow: "2 to 6 week",
    features: uaeFeatures.map((f) => f.title),
    areaServed: ["United Arab Emirates", "Dubai", "Abu Dhabi"],
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: "Dubai & UAE", path: "/locations/uae-dubai" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/locations/uae-dubai",
  });
  const faqSchema = buildFaqSchema(UAE_FAQS, "/locations/uae-dubai");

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
              { label: "Dubai & UAE" },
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
              <span>MENA Regional Desk · Dubai & Abu Dhabi</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              Software Studio for <span className="text-gradient-accent">Dubai &amp; UAE</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              Engineering world-class AI mobile apps, sub-second web platforms, and automated workflow pipelines for technology innovators and enterprises across the United Arab Emirates.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="/contact" primary>
                Schedule UAE Consultation
              </MagneticButton>
              <MagneticButton href="/work">
                View Portfolio
              </MagneticButton>
            </div>
          </div>

          <div className="mt-16 sm:mt-24">
            <FadeUp>
              <SectionLabel>UAE Regional Capabilities</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Speed, precision, and state-of-the-art engineering
              </h2>
            </FadeUp>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {uaeFeatures.map((feat, i) => {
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
            eyebrow="UAE & Dubai FAQ · AEO"
            title="AI App Development & Automation in Dubai — Direct Answers"
            subtitle="Direct answers for Dubai and Abu Dhabi teams on AI apps, automation, WhatsApp, and pricing."
            faqs={UAE_FAQS}
          />

          <div className="mt-16 rounded-3xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.8)] p-8 sm:p-12 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Build your next AI advantage in the UAE
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)]">
              Connect directly with our engineering leadership to architect your custom mobile app, web platform, or automation system.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <MagneticButton href="/contact" primary>
                Book Discovery Session
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
