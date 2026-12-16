import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, PillarsSection, Services, TechStack, FaqSection } from "@/components/Portfolio";
import { PageBreadcrumb } from "@/components/GrowthBlocks";
import { buildBreadcrumbSchema, buildItemListSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";
import { Smartphone, Globe, Sparkles, Workflow, ArrowRight } from "lucide-react";

const PAGE_TITLE = "The Ruins AI Services — Websites, Apps, Ads & Automations";
const PAGE_DESC =
  "Explore The Ruins AI's 4 core pillars: custom AI websites, Flutter mobile apps, automated Meta & Google AI ads, and 24/7 business automations.";

export const Route = createFileRoute("/services/")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords:
        "The Ruins AI services, I need a website, need a mobile app, AI ads agency, AI automation agency, Flutter app engineering, Meta recruitment ads, autonomous AI agents, custom Next.js website",
      path: "/services",
    }),
  component: ServicesPage,
});

const DEDICATED_SERVICES = [
  {
    title: "AI Mobile App Development",
    slug: "/services/ai-mobile-apps",
    icon: Smartphone,
    tag: "Flutter · iOS & Android · On-Device LLM",
    description:
      "Native cross-platform mobile apps with local and cloud LLM integrations, offline synchronization, and sub-second UI responsiveness.",
    badge: "Mobile Pillar",
  },
  {
    title: "Custom AI Websites & Platforms",
    slug: "/services/ai-websites",
    icon: Globe,
    tag: "React 19 · Next.js · Sub-Second Speed",
    description:
      "Bespoke web platforms built from zero without template bloat, optimized for maximum conversion, search crawlers, and AI answer engines.",
    badge: "Web Pillar",
  },
  {
    title: "AI Ads & Campaign Systems",
    slug: "/services/ai-ads",
    icon: Sparkles,
    tag: "Meta Ads · Google Ads · Copywriting Automation",
    description:
      "Autonomous ad creative engines, dynamic multi-angle copywriting, and high-ROI recruitment and customer acquisition funnels.",
    badge: "Ad Pillar",
  },
  {
    title: "Enterprise AI Automations & Agents",
    slug: "/services/ai-automations",
    icon: Workflow,
    tag: "n8n · Python · 24/7 Agents · Meta Cloud API",
    description:
      "Intelligent autonomous workflows, ATS resume screening pipelines, and compliant WhatsApp Meta Cloud API customer agents.",
    badge: "Automation Pillar",
  },
];

function ServicesPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/services",
    type: "CollectionPage",
  });
  const itemListSchema = buildItemListSchema({
    name: "The Ruins AI — 4 Core Engineering Services",
    description: PAGE_DESC,
    path: "/services",
    items: DEDICATED_SERVICES.map((s) => ({
      name: s.title,
      url: `https://theruins.in${s.slug}`,
      description: s.description,
    })),
  });

  return (
    <SiteChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <div className="pt-24 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-4 sm:pt-8 pb-8">
          <PageBreadcrumb items={[{ label: "Home", to: "/" }, { label: "Services" }]} />
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
            <span>4 Core Engineering Pillars</span>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
            Custom AI Software <span className="text-gradient-accent">Services & Solutions</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            End-to-end engineering across custom AI mobile apps, high-speed web platforms, automated advertising systems, and autonomous enterprise automations.
          </p>

          {/* Dedicated Pillar Cards */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DEDICATED_SERVICES.map((s) => {
              const Icon = s.icon;
              return (
                <RouterLink
                  key={s.slug}
                  to={s.slug}
                  className="group relative flex flex-col justify-between rounded-2xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] p-5 transition-all duration-300 hover:border-[#F5C76A]/50 hover:bg-[rgba(20,24,32,0.9)] hover:shadow-[0_0_25px_rgba(245,199,106,0.12)]"
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-amber-500/10 text-[#F5C76A]">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-[#F5C76A]">
                        {s.badge}
                      </span>
                    </div>
                    <h2 className="mt-4 font-display text-lg font-semibold text-white group-hover:text-[#F5C76A] transition-colors">
                      {s.title}
                    </h2>
                    <p className="mt-1 text-[11px] font-mono text-[#F5C76A]/80">
                      {s.tag}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-[var(--text-secondary)]">
                      {s.description}
                    </p>
                  </div>
                  <div className="mt-5 flex items-center gap-1.5 text-xs font-semibold text-[#F5C76A]">
                    <span>View Dedicated Spec</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </RouterLink>
              );
            })}
          </div>
        </div>

        <div className="mx-auto max-w-6xl px-5 sm:px-6 pb-4">
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[rgba(245,199,106,0.3)] bg-[rgba(15,18,24,0.7)] p-5">
            <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
              Every pillar is a fixed-scope sprint with 100% code ownership. Compare prices, timelines, and deliverables on our pricing page.
            </p>
            <RouterLink
              to="/pricing"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#F5C76A] px-4 py-2.5 text-xs font-semibold text-black transition-all hover:bg-[#e0b255]"
            >
              See Pricing & Packages
              <ArrowRight className="h-3.5 w-3.5" />
            </RouterLink>
          </div>
        </div>

        <PillarsSection />
        <Services />
        <TechStack />
        <FaqSection />
      </div>
    </SiteChrome>
  );
}
