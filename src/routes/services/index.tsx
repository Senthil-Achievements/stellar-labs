import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, PillarsSection, Services, TechStack, FaqSection, FadeUp, SectionLabel } from "@/components/Portfolio";
import { Smartphone, Globe, Sparkles, Workflow, ArrowRight } from "lucide-react";

export const Route = createFileRoute("/services/")({
  head: () => ({
    meta: [
      {
        title: "Services — The Ruins AI | Apps, Websites & Automations",
      },
      {
        name: "description",
        content:
          "Explore The Ruins AI 4 core engineering pillars: custom mobile apps, high-performance websites, automated ads, and intelligent enterprise automations.",
      },
      {
        name: "keywords",
        content:
          "The Ruins AI services, AI mobile apps development, custom AI websites, AI ads automation, enterprise automations, Flutter app engineering, Meta recruitment ads, autonomous AI agents, SaaS development",
      },
      {
        property: "og:title",
        content: "Services — The Ruins AI | Apps, Websites & Automations",
      },
      {
        property: "og:description",
        content:
          "Custom AI apps, high-speed websites, AI ad systems, and enterprise workflow automations engineered by The Ruins AI (theruins.in).",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/services" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Services — The Ruins AI | Apps, Websites & Automations",
      },
      {
        name: "twitter:description",
        content:
          "Custom AI apps, high-speed websites, AI ad systems, and enterprise workflow automations engineered by The Ruins AI (theruins.in).",
      },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/services" }],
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
  return (
    <SiteChrome>
      <div className="pt-24 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-4 sm:pt-8 pb-8">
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

        <PillarsSection />
        <Services />
        <TechStack />
        <FaqSection />
      </div>
    </SiteChrome>
  );
}
