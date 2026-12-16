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
import { Smartphone, CheckCircle2, Cpu, Zap, Shield, ArrowLeft } from "lucide-react";

const PAGE_TITLE = "Flutter AI App Development — iOS & Android | The Ruins AI";
const PAGE_DESC =
  "Need an AI mobile app? The Ruins AI engineers Flutter iOS & Android apps and SaaS platforms from $2,500–$7,500 in 3–6 weeks with LLM & vector search.";
const PAGE_KEYWORDS =
  "I need a mobile app, how to build an app, how to build an AI mobile app, build AI mobile app, AI mobile app development company, Flutter iOS Android developers, on-device LLM mobile app, startup MVP app agency, The Ruins AI mobile apps";

export const Route = createFileRoute("/services/ai-mobile-apps")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords: PAGE_KEYWORDS,
      path: "/services/ai-mobile-apps",
    }),
  component: AiMobileAppsPage,
});

const MOBILE_APP_FAQS = [
  {
    question: "How much does it cost to build a custom iOS and Android AI mobile app?",
    answer:
      "At The Ruins AI, cross-platform Flutter MVP builds run $2,500 to $7,500 and launch in 3 to 6 weeks. Using a single Flutter codebase cuts dual-native iOS/Android engineering cost by nearly 45% while delivering 60fps native performance.",
  },
  {
    question: "Can my mobile app include ChatGPT/Claude AI features and work offline?",
    answer:
      "Yes. We build hybrid architectures combining cloud LLM APIs (OpenAI, Anthropic, vector RAG) with local SQLite/Hive caching and on-device inference (ONNX, MediaPipe) so core workflows still respond without connectivity.",
  },
  {
    question: "Do you handle App Store and Google Play publishing?",
    answer:
      "Yes. Every mobile sprint includes production IPA & AAB builds, store asset prep, compliance checklist fixes, CI/CD pipelines, and 30 days of post-launch warranty support.",
  },
  {
    question: "Do I own the Flutter codebase and backend API?",
    answer:
      "Yes, 100%. Full GitHub repository ownership, Clean Architecture code, and cloud backend credentials transfer directly to your team.",
  },
];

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

  const serviceSchema = buildServiceSchema({
    name: "AI Mobile App Development (Flutter iOS & Android)",
    serviceType: "Cross-Platform AI Mobile Application Engineering",
    description: PAGE_DESC,
    path: "/services/ai-mobile-apps",
    priceLow: "2500",
    priceHigh: "7500",
    deliveryWindow: "3 to 6 week",
    features: deliverables,
  });

  const faqSchema = buildFaqSchema(MOBILE_APP_FAQS, "/services/ai-mobile-apps");
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "AI Mobile Apps", path: "/services/ai-mobile-apps" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/services/ai-mobile-apps",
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
              { label: "AI Mobile Apps" },
            ]}
          />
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
              <MagneticButton href="#scope-brief" primary>
                Scope Your App Build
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

          <div className="mt-12 rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.65)] p-5 sm:p-6">
            <div className="text-[11px] font-mono uppercase tracking-wider text-[#F5C76A]">
              Free Step-by-Step Guide
            </div>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
              Want the full DIY walkthrough first? Read{" "}
              <RouterLink
                to="/blog/$slug"
                params={{ slug: "how-to-build-an-ai-mobile-app-2026-step-by-step" }}
                className="font-semibold text-[#F5C76A] underline underline-offset-2 hover:text-white transition-colors"
              >
                How to Build an AI Mobile App in 2026: Step-by-Step Guide
              </RouterLink>{" "}
              — MVP scope, Flutter vs native, AI stack, costs, and store launch.
            </p>
          </div>

          <DirectAnswersBlock
            title="Mobile App Engineering FAQ (AEO & Cost Breakdown)"
            subtitle="Direct answers on Flutter timelines, AI LLM features, App Store deployment, and build investment."
            faqs={MOBILE_APP_FAQS}
          />

          <div id="scope-brief" className="mt-16">
            <ProjectBriefForm defaultPillar="apps" />
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
