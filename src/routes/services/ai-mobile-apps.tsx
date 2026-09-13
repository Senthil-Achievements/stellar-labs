import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, MagneticButton, SectionLabel } from "@/components/Portfolio";
import { Smartphone, CheckCircle2, Cpu, Zap, Shield, ArrowRight, Layers, ArrowLeft } from "lucide-react";

export const Route = createFileRoute("/services/ai-mobile-apps")({
  head: () => ({
    meta: [
      {
        title: "AI Mobile App Development Company — The Ruins AI",
      },
      {
        name: "description",
        content:
          "Custom Flutter iOS & Android mobile apps with embedded LLM inference, offline sync, and sub-second performance engineered by The Ruins AI.",
      },
      {
        name: "keywords",
        content:
          "AI mobile app development, Flutter mobile apps, custom iOS Android apps, on-device AI mobile apps, mobile AI studio, The Ruins AI mobile apps",
      },
      {
        property: "og:title",
        content: "AI Mobile App Development Company — The Ruins AI",
      },
      {
        property: "og:description",
        content:
          "High-performance Flutter mobile applications with native speeds and embedded intelligence for founders worldwide.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/services/ai-mobile-apps" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/services/ai-mobile-apps" }],
  }),
  component: AiMobileAppsPage,
});

function AiMobileAppsPage() {
  const features = [
    {
      title: "Single Codebase iOS & Android",
      desc: "Built with Flutter for native 60fps performance on both App Store and Google Play without dual-engineering costs.",
      icon: Smartphone,
    },
    {
      title: "On-Device & Cloud LLM Hybrid",
      desc: "Integrate lightweight local models (ONNX, MediaPipe) with cloud reasoning (Claude, OpenAI) for zero-latency user experiences.",
      icon: Cpu,
    },
    {
      title: "Offline-First Data Sync",
      desc: "Instant UI interactions with robust local caching (SQLite, Hive) that seamlessly resolves cloud conflicts upon reconnection.",
      icon: Zap,
    },
    {
      title: "Enterprise Biometrics & Security",
      desc: "Strict cryptographic token storage, hardware key store encryption, and biometric FaceID/TouchID authentication.",
      icon: Shield,
    },
  ];

  const deliverables = [
    "Production-ready iOS (IPA) & Android (AAB) builds",
    "Full source code ownership with modular Clean Architecture",
    "App Store & Google Play Store submission & review assistance",
    "Custom REST/GraphQL backend with FastAPI or Node.js",
    "CI/CD automation pipeline with GitHub Actions",
    "30 days of post-launch warranty and SLA support",
  ];

  return (
    <SiteChrome>
      <div className="pt-24 sm:pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          {/* Back link */}
          <RouterLink
            to="/services"
            className="inline-flex items-center gap-2 text-xs font-medium text-[var(--text-muted)] hover:text-[#F5C76A] transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to All Services
          </RouterLink>

          {/* Hero */}
          <div className="mt-6 max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
              <span>Pillar 01 · Mobile Engineering</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              AI Mobile App Development — <span className="text-gradient-accent">iOS & Android</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              We engineer custom, cross-platform mobile apps with Flutter that combine native 60fps fluidity with embedded AI capabilities. From startup MVPs to enterprise platforms, shipped in 3 to 6 weeks.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <MagneticButton href="tel:+919003863723" primary>
                Book Mobile Strategy Call
              </MagneticButton>
              <MagneticButton href="/work">
                View Shipped Apps
              </MagneticButton>
            </div>
          </div>

          {/* Architecture Grid */}
          <div className="mt-16 sm:mt-24">
            <FadeUp>
              <SectionLabel>Core Architecture</SectionLabel>
              <h2 className="mt-3 font-display text-2xl sm:text-4xl font-semibold text-white">
                Engineered for speed, offline reliability, and scale
              </h2>
            </FadeUp>

            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
              {features.map((f, i) => {
                const Icon = f.icon;
                return (
                  <div
                    key={i}
                    className="glass-card relative rounded-2xl border border-[var(--border-subtle)] p-6 sm:p-8"
                  >
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-500/10 text-[#F5C76A]">
                      <Icon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-5 font-display text-xl font-semibold text-white">
                      {f.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {f.desc}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Deliverables Card */}
          <div className="mt-16 rounded-3xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.8)] p-8 sm:p-12">
            <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
              <div className="max-w-xl">
                <span className="text-xs font-mono uppercase tracking-widest text-[#F5C76A]">
                  Scope & Deliverables
                </span>
                <h2 className="mt-2 font-display text-2xl sm:text-3xl font-semibold text-white">
                  Everything included in our mobile build sprints
                </h2>
                <p className="mt-3 text-sm text-[var(--text-secondary)]">
                  Zero vendor lock-in. You receive full GitHub repository access, deployment credentials, and comprehensive architectural documentation.
                </p>
              </div>
              <div className="shrink-0 font-mono text-center sm:text-right">
                <div className="text-xs text-[var(--text-muted)]">Typical Engagement</div>
                <div className="text-2xl sm:text-3xl font-bold text-[#F5C76A]">$2,500 – $7,500</div>
                <div className="text-xs text-[var(--text-muted)] mt-1">3 to 6 week delivery</div>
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

          {/* CTA Box */}
          <div className="mt-16 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Ready to ship your iOS and Android mobile app?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)]">
              Talk directly with senior mobile engineers. Get a realistic technical timeline and fixed-price quote within 24 hours.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <MagneticButton href="/contact" primary>
                Schedule Architecture Call
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
