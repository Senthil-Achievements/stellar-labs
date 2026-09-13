import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, MagneticButton, SectionLabel } from "@/components/Portfolio";
import { Globe, CheckCircle2, Zap, Gauge, Search, ArrowLeft, Code2 } from "lucide-react";

export const Route = createFileRoute("/services/ai-websites")({
  head: () => ({
    meta: [
      {
        title: "Custom Next.js & AI Web Development — The Ruins AI",
      },
      {
        name: "description",
        content:
          "High-performance React 19 & Next.js web platforms with sub-second speed, zero template bloat, and built-in AI answer engine optimization.",
      },
      {
        name: "keywords",
        content:
          "custom AI websites, Next.js web development, React 19 engineering studio, high speed web platforms, bespoke web design, The Ruins AI websites",
      },
      {
        property: "og:title",
        content: "Custom Next.js & AI Web Development — The Ruins AI",
      },
      {
        property: "og:description",
        content:
          "Production-grade custom web platforms with sub-second Core Web Vitals and built-in AI search optimization.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/services/ai-websites" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/services/ai-websites" }],
  }),
  component: AiWebsitesPage,
});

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

  return (
    <SiteChrome>
      <div className="pt-24 sm:pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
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
              <MagneticButton href="tel:+919003863723" primary>
                Book Web Strategy Call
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

          <div className="mt-16 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Ready for a custom web platform that ranks and converts?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)]">
              Skip agency bureaucracy. Book a direct technical discovery session with our founding engineering team.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <MagneticButton href="/contact" primary>
                Get Web Proposal
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
