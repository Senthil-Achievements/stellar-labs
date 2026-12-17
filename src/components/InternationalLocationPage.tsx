import { Link as RouterLink } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  DollarSign,
  Globe,
  MessageCircle,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FadeUp, MagneticButton, SectionLabel, SiteChrome } from "@/components/Portfolio";
import {
  DirectAnswersBlock,
  PageBreadcrumb,
  ProjectBriefForm,
} from "@/components/GrowthBlocks";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildServiceSchema,
  buildWebPageSchema,
  STUDIO_INFO,
} from "@/lib/seo";

type LocationFeature = { title: string; desc: string };

type LocationServiceLink = {
  title: string;
  to: string;
  price: string;
  timeline: string;
  description: string;
};

export type InternationalLocationConfig = {
  path: string;
  breadcrumbLabel: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  badge: string;
  h1: string;
  directAnswer: string;
  intro: string;
  features: LocationFeature[];
  faqs: Array<{ question: string; answer: string }>;
  areaServed: string[];
  schemaName: string;
  schemaServiceType: string;
  priceLow: string;
  priceHigh: string;
  ctaHeading: string;
  ctaText: string;
  chatPrompt: string;
};

const LOCATION_SERVICE_LINKS: LocationServiceLink[] = [
  {
    title: "Custom Website Development",
    to: "/website-development",
    price: "$1,500–$4,500",
    timeline: "2–4 weeks",
    description:
      "Conversion-focused business websites, e-commerce stores and fast React/Next.js platforms.",
  },
  {
    title: "App Development",
    to: "/app-development",
    price: "$2,500–$7,500",
    timeline: "3–6 weeks",
    description:
      "Cross-platform Flutter apps for iOS and Android, plus full-stack web apps and dashboards.",
  },
  {
    title: "Performance Ads & Landing Pages",
    to: "/performance-ads",
    price: "$1,200–$3,000",
    timeline: "7–10 days",
    description:
      "Meta and Google campaigns, landing pages, conversion tracking and lead follow-up.",
  },
  {
    title: "Business & WhatsApp Automation",
    to: "/business-automation",
    price: "$800–$3,500",
    timeline: "1–3 weeks",
    description:
      "Official WhatsApp Cloud API, n8n workflows, CRM sync, booking and lead management.",
  },
];

export function internationalLocationHead(config: InternationalLocationConfig) {
  return buildPageHead({
    title: config.metaTitle,
    description: config.metaDescription,
    keywords: config.keywords,
    path: config.path,
  });
}

export function InternationalLocationPage({
  config,
}: {
  config: InternationalLocationConfig;
}) {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Locations", path: "/locations" },
    { name: config.breadcrumbLabel, path: config.path },
  ]);
  const serviceSchema = buildServiceSchema({
    name: config.schemaName,
    serviceType: config.schemaServiceType,
    description: config.metaDescription,
    path: config.path,
    priceLow: config.priceLow,
    priceHigh: config.priceHigh,
    deliveryWindow: "2 to 6 week",
    features: config.features.map((f) => f.title),
    areaServed: config.areaServed,
  });
  const webPageSchema = buildWebPageSchema({
    title: config.metaTitle,
    description: config.metaDescription,
    path: config.path,
  });
  const faqSchema = buildFaqSchema(config.faqs, config.path);

  const whatsappHref = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    config.chatPrompt,
  )}`;

  return (
    <SiteChrome>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="pt-24 sm:pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <PageBreadcrumb
            items={[
              { label: "Home", to: "/" },
              { label: "Locations", to: "/locations" },
              { label: config.breadcrumbLabel },
            ]}
          />

          <div className="mt-5 max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{config.badge}</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              {config.h1}
            </h1>
            <p className="aeo-direct-answer mt-5 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {config.directAnswer}
            </p>
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--text-muted)]">
              {config.intro}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton href={whatsappHref} primary>
                <span className="inline-flex items-center gap-2">
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Us
                </span>
              </MagneticButton>
              <MagneticButton href="/contact">
                <span className="inline-flex items-center gap-2">
                  Book a Call
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </MagneticButton>
            </div>
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              Fixed-scope quote within 24 hours · Studio in Coimbatore, India · Remote delivery
            </p>
          </div>

          <section aria-label="Why work with THERUINS" className="mt-16 sm:mt-20">
            <FadeUp>
              <SectionLabel>Built for Remote International Delivery</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                How we work with {config.breadcrumbLabel} clients
              </h2>
            </FadeUp>
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {config.features.map((feature, index) => {
                const icons = [Clock, DollarSign, ShieldCheck, Globe];
                const Icon = icons[index % icons.length];
                return (
                  <div
                    key={feature.title}
                    className="glass-card rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-7"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-500/10 text-[#F5C76A]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-lg font-semibold text-white">
                      {feature.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {feature.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          <section aria-label="Services for international clients" className="mt-16 sm:mt-20">
            <FadeUp>
              <SectionLabel>Core Services</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Websites, apps, ads and automation — fixed scope, global delivery
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                Every service is delivered remotely with clear milestones, weekly previews and full
                ownership at handover. Choose a service to see scope, pricing tiers, process and
                FAQs.
              </p>
            </FadeUp>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {LOCATION_SERVICE_LINKS.map((service) => (
                <RouterLink
                  key={service.to}
                  to={service.to}
                  className="glass-card group flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] p-6 transition-colors hover:border-[#F5C76A]/50"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold text-white transition-colors group-hover:text-[#F5C76A]">
                      {service.title}
                    </h3>
                    <ArrowUpRight
                      className="mt-1 h-4 w-4 shrink-0 text-[#F5C76A]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {service.description}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-[11px] text-[#F5C76A]">
                    <span>{service.price}</span>
                    <span className="text-[var(--text-muted)]">{service.timeline}</span>
                  </div>
                </RouterLink>
              ))}
            </div>
          </section>

          <section aria-label="Verified client case studies" className="mt-16 sm:mt-20">
            <FadeUp>
              <SectionLabel>Verified Client Work</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Live projects with public URLs you can check
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                Before you hire a remote team, verify the work. These case studies document live
                products built by THERUINS for US-based clients, with only publicly verifiable
                details.
              </p>
            </FadeUp>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <RouterLink
                to="/case-studies/sweet-golden-giving"
                className="glass-card group flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] p-6 transition-colors hover:border-[#F5C76A]/50"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#F5C76A]">
                  Nonprofit · United States
                </span>
                <span className="mt-2 font-display text-xl font-semibold text-white group-hover:text-[#F5C76A] transition-colors">
                  Sweet Golden Giving
                </span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Live donation website for a Wake County, North Carolina nonprofit, with tiered
                  giving options, Givebutter checkout and volunteer role listings.
                </span>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#F5C76A]">
                  Read the case study <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </RouterLink>
              <RouterLink
                to="/case-studies/citizenshift"
                className="glass-card group flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] p-6 transition-colors hover:border-[#F5C76A]/50"
              >
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#F5C76A]">
                  Civic Tech · United States
                </span>
                <span className="mt-2 font-display text-xl font-semibold text-white group-hover:text-[#F5C76A] transition-colors">
                  CitizenShift
                </span>
                <span className="mt-2 flex-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Live civic platform that turns US federal and state legislation into
                  plain-language summaries with topic filters, legislator lookup and one-tap
                  advocacy.
                </span>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#F5C76A]">
                  Read the case study <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </RouterLink>
            </div>
          </section>

          <DirectAnswersBlock
            eyebrow={`${config.breadcrumbLabel} Client FAQ · AEO`}
            title={`Working with THERUINS in ${config.breadcrumbLabel} — Direct Answers`}
            subtitle="Straight answers on pricing, timelines, time-zone overlap, ownership and remote delivery."
            faqs={config.faqs}
          />

          <section className="mt-16 rounded-3xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.8)] p-8 sm:p-12">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="text-xs font-mono uppercase tracking-widest text-[#F5C76A]">
                  Ready to scope your project?
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  {config.ctaHeading}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {config.ctaText}
                </p>
              </div>
              <div className="flex flex-wrap gap-3">
                <MagneticButton href={whatsappHref} primary>
                  WhatsApp Us
                </MagneticButton>
                <MagneticButton href="/contact">Book a Call</MagneticButton>
              </div>
            </div>
          </section>

          <ul className="mt-8 grid grid-cols-1 gap-3 text-xs text-[var(--text-secondary)] sm:grid-cols-2">
            {[
              "Fixed-scope proposal within 24 hours",
              "100% source code, domain and account ownership",
              "Weekly staging previews and milestone updates",
              "30 days of post-launch support included",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div id="scope-brief" className="mt-16">
            <ProjectBriefForm />
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
