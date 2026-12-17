import { Link as RouterLink } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { FadeUp, MagneticButton, SectionLabel, SiteChrome } from "@/components/Portfolio";
import {
  DirectAnswersBlock,
  PageBreadcrumb,
  ProjectBriefForm,
  type PillarKey,
} from "@/components/GrowthBlocks";
import {
  buildBreadcrumbSchema,
  buildFaqSchema,
  buildPageHead,
  buildServiceSchema,
  buildWebPageSchema,
  STUDIO_INFO,
} from "@/lib/seo";

export type PillarFaq = { question: string; answer: string };

export type PillarTier = {
  tier: string;
  bestFor: string;
  includes: string;
  investment: string;
  turnaround: string;
};

export type PillarConfig = {
  path: string;
  breadcrumbLabel: string;
  eyebrow: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  h1: string;
  directAnswer: string;
  chatPrompt: string;
  deliverables: string[];
  tiers: PillarTier[];
  process: Array<{ title: string; description: string }>;
  faqs: PillarFaq[];
  related: Array<{ label: string; to: string; description: string }>;
  defaultPillar: PillarKey;
  serviceName: string;
  serviceType: string;
  priceLow: string;
  priceHigh: string;
  deliveryWindow: string;
  areaServed?: string[];
  ctaNote?: string;
};

const DEFAULT_AREA = [
  "Coimbatore",
  "Erode",
  "Gobichettipalayam",
  "Tamil Nadu",
  "India",
  "Worldwide",
];

/**
 * Shared deep service-pillar template.
 *
 * Every page ships fully server-rendered: one H1, a 40–55 word direct answer
 * immediately below it, deliverables, a Starter/Growth/Custom scope table,
 * a four-step process, five buyer FAQs matched 1:1 with FAQPage JSON-LD, and
 * visible WhatsApp / Book-a-Call CTAs.
 */
export function ServicePillarPage({ config }: { config: PillarConfig }) {
  const serviceSchema = buildServiceSchema({
    name: config.serviceName,
    serviceType: config.serviceType,
    description: config.metaDescription,
    path: config.path,
    priceLow: config.priceLow,
    priceHigh: config.priceHigh,
    deliveryWindow: config.deliveryWindow,
    features: config.deliverables,
    areaServed: config.areaServed ?? DEFAULT_AREA,
  });

  const faqSchema = buildFaqSchema(config.faqs, config.path);
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: config.breadcrumbLabel, path: config.path },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: config.metaTitle,
    description: config.metaDescription,
    path: config.path,
    speakableSelectors: ["h1", ".aeo-direct-answer", ".faq-answer"],
  });

  const whatsappHref = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    config.chatPrompt,
  )}`;
  const phoneHref = `tel:${STUDIO_INFO.telephone}`;

  return (
    <SiteChrome>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />

      <div className="pt-24 sm:pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <PageBreadcrumb
            items={[
              { label: "Home", to: "/" },
              { label: "Services", to: "/services" },
              { label: config.breadcrumbLabel },
            ]}
          />

          {/* Above-the-fold answer + CTAs */}
          <div className="mt-5 max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{config.eyebrow}</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              {config.h1}
            </h1>
            <p className="aeo-direct-answer mt-5 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {config.directAnswer}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3" id="book-call">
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
              <a
                href={phoneHref}
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] transition-colors hover:text-[#F5C76A]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                {STUDIO_INFO.displayPhone}
              </a>
            </div>
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              {config.ctaNote ??
                "Fixed-scope quote within 24 hours · Coimbatore, Erode & Gobichettipalayam · Remote clients worldwide"}
            </p>
          </div>

          {/* Deliverables */}
          <section aria-label="What you get" className="mt-16 sm:mt-24">
            <FadeUp>
              <SectionLabel>Concrete Deliverables</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                What is included in every engagement
              </h2>
            </FadeUp>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {config.deliverables.map((item) => (
                <div
                  key={item}
                  className="glass-card flex items-start gap-3 rounded-2xl border border-[var(--border-subtle)] p-5"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-[#F5C76A]"
                    aria-hidden="true"
                  />
                  <span className="text-sm leading-relaxed text-white/90">{item}</span>
                </div>
              ))}
            </div>
          </section>

          {/* Scope comparison table */}
          <section aria-label="Scope and pricing comparison" className="mt-16 sm:mt-20">
            <FadeUp>
              <SectionLabel>Transparent Scope &amp; Pricing</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Starter, Growth or Custom — compare before you commit
              </h2>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--text-secondary)]">
                Every tier is fixed-scope and fixed-price. You own the full source code, the
                domain, and every account created for the project at handover.
              </p>
            </FadeUp>

            <div className="mt-8 overflow-x-auto rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.65)]">
              <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                <caption className="sr-only">
                  {config.h1} scope comparison: Starter, Growth and Custom tiers with inclusions,
                  investment, turnaround and ownership
                </caption>
                <thead>
                  <tr className="border-b border-[var(--border-subtle)] text-[11px] font-mono uppercase tracking-wider text-[#F5C76A]">
                    <th scope="col" className="px-5 py-4 font-medium">
                      Tier
                    </th>
                    <th scope="col" className="px-5 py-4 font-medium">
                      Best for
                    </th>
                    <th scope="col" className="px-5 py-4 font-medium">
                      What&apos;s included
                    </th>
                    <th scope="col" className="px-5 py-4 font-medium">
                      Turnaround
                    </th>
                    <th scope="col" className="px-5 py-4 font-medium">
                      Investment
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {config.tiers.map((tier) => (
                    <tr
                      key={tier.tier}
                      className="border-b border-[var(--border-subtle)]/70 align-top last:border-b-0"
                    >
                      <th
                        scope="row"
                        className="px-5 py-4 font-display text-base font-semibold text-white"
                      >
                        {tier.tier}
                      </th>
                      <td className="px-5 py-4 text-[var(--text-secondary)]">{tier.bestFor}</td>
                      <td className="px-5 py-4 leading-relaxed text-white/90">{tier.includes}</td>
                      <td className="whitespace-nowrap px-5 py-4 font-mono text-xs text-[#F5C76A]">
                        {tier.turnaround}
                      </td>
                      <td className="whitespace-nowrap px-5 py-4 font-mono text-xs font-semibold text-white">
                        {tier.investment}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-[rgba(245,199,106,0.06)]">
                    <th
                      scope="row"
                      className="px-5 py-4 font-display text-base font-semibold text-[#F5C76A]"
                    >
                      Ownership guarantee
                    </th>
                    <td colSpan={4} className="px-5 py-4 text-sm text-white/90">
                      <span className="inline-flex items-start gap-2">
                        <ShieldCheck
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]"
                          aria-hidden="true"
                        />
                        <span>
                          100% source code and domain ownership on every tier — code is handed
                          over in your repository, your domain stays in your name, and there is no
                          vendor lock-in or mandatory retainer.
                        </span>
                      </span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Process */}
          <section aria-label="How the project runs" className="mt-16 sm:mt-20">
            <FadeUp>
              <SectionLabel>How We Work</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Discovery → Build → Launch → Support
              </h2>
            </FadeUp>
            <ol className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {config.process.map((step, index) => (
                <li
                  key={step.title}
                  className="glass-card rounded-2xl border border-[var(--border-subtle)] p-5"
                >
                  <span className="font-mono text-xs font-semibold text-[#F5C76A]">
                    0{index + 1}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                    {step.description}
                  </p>
                </li>
              ))}
            </ol>
          </section>

          {/* FAQs paired 1:1 with FAQPage schema */}
          <DirectAnswersBlock
            title={`${config.breadcrumbLabel} — Buyer FAQs`}
            subtitle="Direct answers on cost, timeline, ownership, maintenance and working with us locally or remotely."
            faqs={config.faqs}
          />

          {/* Related services and guides */}
          <section aria-label="Related services and guides" className="mt-16">
            <FadeUp>
              <SectionLabel>Related Services &amp; Guides</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-white">
                Go deeper before you decide
              </h2>
            </FadeUp>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {config.related.map((link) => (
                <RouterLink
                  key={link.to}
                  to={link.to}
                  className="glass-card group flex h-full flex-col rounded-2xl border border-[var(--border-subtle)] p-5 transition-colors hover:border-[#F5C76A]/50"
                >
                  <span className="font-display text-base font-semibold text-white transition-colors group-hover:text-[#F5C76A]">
                    {link.label}
                  </span>
                  <span className="mt-2 flex-1 text-xs leading-relaxed text-[var(--text-secondary)]">
                    {link.description}
                  </span>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#F5C76A]">
                    Open <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </RouterLink>
              ))}
            </div>
          </section>

          {/* Mid-page CTA band */}
          <section className="mt-16 rounded-3xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.8)] p-8 sm:p-12">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="text-xs font-mono uppercase tracking-widest text-[#F5C76A]">
                  Ready to scope your project?
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  Send your requirement on WhatsApp or book a call
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Share your goal, timeline and budget. You will get a fixed-scope proposal with
                  deliverables, price and delivery date within 24 hours.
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

          <div id="scope-brief" className="mt-16">
            <ProjectBriefForm defaultPillar={config.defaultPillar} />
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}

/** Helper so each route file can export its `head` from the same config. */
export function pillarHead(config: PillarConfig) {
  return buildPageHead({
    title: config.metaTitle,
    description: config.metaDescription,
    keywords: config.keywords,
    path: config.path,
  });
}
