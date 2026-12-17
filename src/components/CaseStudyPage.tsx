import { Link as RouterLink } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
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
  buildWebPageSchema,
  canonicalUrl,
  STUDIO_INFO,
} from "@/lib/seo";

export type CaseStudyConfig = {
  path: string;
  clientName: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  h1: string;
  directAnswer: string;
  sector: string;
  location: string;
  liveUrl: string;
  liveLabel: string;
  services: Array<{ title: string; to: string }>;
  challenge: string;
  approach: string;
  built: string[];
  stack: string[];
  outcomes: string[];
  verificationNote: string;
  faqs: Array<{ question: string; answer: string }>;
  related: Array<{ label: string; to: string; description: string }>;
  chatPrompt: string;
};

export function caseStudyHead(config: CaseStudyConfig) {
  return buildPageHead({
    title: config.metaTitle,
    description: config.metaDescription,
    keywords: config.keywords,
    path: config.path,
  });
}

export function CaseStudyPage({ config }: { config: CaseStudyConfig }) {
  const url = canonicalUrl(config.path);
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    headline: config.h1,
    description: config.metaDescription,
    url,
    mainEntityOfPage: { "@id": `${url}#webpage` },
    inLanguage: "en",
    author: { "@id": `${STUDIO_INFO.url}#organization` },
    publisher: { "@id": `${STUDIO_INFO.url}#organization` },
    about: {
      "@type": "CreativeWork",
      name: config.clientName,
      url: config.liveUrl,
    },
  };
  const webPageSchema = buildWebPageSchema({
    title: config.metaTitle,
    description: config.metaDescription,
    path: config.path,
    type: "WebPage",
    speakableSelectors: ["h1", ".aeo-direct-answer", ".faq-answer"],
  });
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Work", path: "/work" },
    { name: config.clientName, path: config.path },
  ]);
  const faqSchema = buildFaqSchema(config.faqs, config.path);

  const whatsappHref = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(
    config.chatPrompt,
  )}`;

  return (
    <SiteChrome>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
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
              { label: "Work", to: "/work" },
              { label: config.clientName },
            ]}
          />

          <div className="mt-5 max-w-4xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Verified Client Case Study · {config.sector}</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              {config.h1}
            </h1>
            <p className="aeo-direct-answer mt-5 text-base sm:text-lg leading-relaxed text-[var(--text-secondary)]">
              {config.directAnswer}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <MagneticButton href={config.liveUrl} primary>
                <span className="inline-flex items-center gap-2">
                  Visit live site
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </span>
              </MagneticButton>
              <MagneticButton href="/contact">
                <span className="inline-flex items-center gap-2">
                  Start a similar project
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </MagneticButton>
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-mono text-[var(--text-muted)] transition-colors hover:text-[#F5C76A]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
            </div>
            <p className="mt-3 text-xs text-[var(--text-muted)]">
              Live URL:{" "}
              <a
                href={config.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#F5C76A] underline break-all"
              >
                {config.liveLabel}
              </a>
            </p>
          </div>

          <section aria-label="Project snapshot" className="mt-12">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="glass-card rounded-2xl border border-[var(--border-subtle)] p-5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  Client
                </div>
                <div className="mt-1 font-display text-lg font-semibold text-white">
                  {config.clientName}
                </div>
                <div className="mt-1 text-xs text-[var(--text-secondary)]">
                  {config.location}
                </div>
              </div>
              <div className="glass-card rounded-2xl border border-[var(--border-subtle)] p-5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  Sector
                </div>
                <div className="mt-1 font-display text-lg font-semibold text-white">
                  {config.sector}
                </div>
                <div className="mt-1 text-xs text-[var(--text-secondary)]">
                  {config.liveLabel}
                </div>
              </div>
              <div className="glass-card rounded-2xl border border-[var(--border-subtle)] p-5">
                <div className="text-[10px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                  Services
                </div>
                <div className="mt-2 flex flex-wrap gap-2">
                  {config.services.map((service) => (
                    <RouterLink
                      key={service.to}
                      to={service.to}
                      className="rounded-full border border-[var(--border-subtle)] px-2.5 py-1 text-[11px] font-mono text-[#F5C76A] transition-colors hover:border-[#F5C76A]/60"
                    >
                      {service.title}
                    </RouterLink>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <section aria-label="Challenge and approach" className="mt-16 sm:mt-20">
            <FadeUp>
              <SectionLabel>Challenge &amp; Approach</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                What the client needed and how we built it
              </h2>
            </FadeUp>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="glass-card rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold text-white">The challenge</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {config.challenge}
                </p>
              </div>
              <div className="glass-card rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-7">
                <h3 className="font-display text-lg font-semibold text-white">Our approach</h3>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  {config.approach}
                </p>
              </div>
            </div>
          </section>

          <section aria-label="What was built" className="mt-16 sm:mt-20">
            <FadeUp>
              <SectionLabel>What We Built</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Delivered scope and live features
              </h2>
            </FadeUp>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {config.built.map((item) => (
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
            <div className="mt-6 flex flex-wrap items-center gap-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-[var(--text-muted)]">
                Stack &amp; integrations:
              </span>
              {config.stack.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] px-2.5 py-1 text-[11px] font-mono text-[var(--text-secondary)]"
                >
                  {item}
                </span>
              ))}
            </div>
          </section>

          <section aria-label="Verified outcomes" className="mt-16 sm:mt-20">
            <FadeUp>
              <SectionLabel>Verified Outcomes</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                What is live and publicly verifiable
              </h2>
            </FadeUp>
            <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {config.outcomes.map((item) => (
                <div
                  key={item}
                  className="glass-card rounded-2xl border border-[var(--border-subtle)] p-5 text-sm leading-relaxed text-white/90"
                >
                  {item}
                </div>
              ))}
            </div>
            <div className="mt-6 flex items-start gap-2.5 rounded-2xl border border-amber-500/20 bg-amber-500/[0.05] p-4 text-xs leading-relaxed text-amber-100/90">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#F5C76A]" aria-hidden="true" />
              <span>{config.verificationNote}</span>
            </div>
          </section>

          <DirectAnswersBlock
            eyebrow="Case Study FAQ · AEO"
            title={`${config.clientName} — Direct Answers`}
            subtitle="Verified facts about the engagement, scope and working model."
            faqs={config.faqs}
          />

          <section aria-label="Related services" className="mt-16">
            <FadeUp>
              <SectionLabel>Related Services &amp; Pages</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-semibold text-white">
                Need something similar built?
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

          <section className="mt-16 rounded-3xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.8)] p-8 sm:p-12">
            <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl">
                <span className="text-xs font-mono uppercase tracking-widest text-[#F5C76A]">
                  Planning a similar build?
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  Get a fixed-scope plan within 24 hours
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                  Tell us your goal, timeline and budget. We will reply with deliverables, price and
                  a delivery date — or book a 30-minute call.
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
            <ProjectBriefForm />
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
