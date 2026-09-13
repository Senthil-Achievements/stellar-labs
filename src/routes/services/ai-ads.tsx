import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, MagneticButton, SectionLabel } from "@/components/Portfolio";
import { Sparkles, CheckCircle2, TrendingUp, Target, BarChart3, ArrowLeft, Megaphone } from "lucide-react";

export const Route = createFileRoute("/services/ai-ads")({
  head: () => ({
    meta: [
      {
        title: "Meta & Google AI Ads Automation — The Ruins AI",
      },
      {
        name: "description",
        content:
          "Automate Meta and Google ad copywriting, multi-angle creative testing, and high-converting recruitment funnels with The Ruins AI.",
      },
      {
        name: "keywords",
        content:
          "AI ads automation, Meta ads AI, Google ads creative automation, recruitment marketing ads, automated copywriting, The Ruins AI ads",
      },
      {
        property: "og:title",
        content: "Meta & Google AI Ads Automation — The Ruins AI",
      },
      {
        property: "og:description",
        content:
          "High-converting automated ad creative engines and recruitment advertising systems engineered for maximum return on ad spend.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/services/ai-ads" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/services/ai-ads" }],
  }),
  component: AiAdsPage,
});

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
              <span>Pillar 03 · Ads & Growth</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              Meta & Google AI <span className="text-gradient-accent">Ads Automation</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              Stop burning budget on slow agency retainers. We deploy automated creative generation systems, psychological copywriting funnels, and high-ROI recruitment campaigns.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="tel:+919003863723" primary>
                Book Ads Strategy Call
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
                How our AI ad engines outperform traditional agencies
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

          <div className="mt-16 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Ready to lower your customer and applicant acquisition costs?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)]">
              Discover how AI ad funnels can generate consistent, qualified leads for your company.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <MagneticButton href="/contact" primary>
                Book Ads Audit
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
