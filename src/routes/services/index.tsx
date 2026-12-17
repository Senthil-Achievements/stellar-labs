import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, PillarsSection, Services, TechStack, FaqSection } from "@/components/Portfolio";
import { PageBreadcrumb } from "@/components/GrowthBlocks";
import { buildBreadcrumbSchema, buildItemListSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";
import { Smartphone, Globe, Sparkles, Workflow, ArrowRight } from "lucide-react";

const PAGE_TITLE = "THERUINS Services — Websites, Apps, Ads & Automation";
const PAGE_DESC =
  "Explore THERUINS services for clients worldwide: custom websites, apps, performance ads and landing pages, and business and WhatsApp automation.";

export const Route = createFileRoute("/services/")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords:
        "THERUINS services, custom website development, app development company, performance ads and landing pages, business automation agency, WhatsApp business automation, Flutter app development, React Next.js website development, international software studio, Coimbatore software studio",
      path: "/services",
    }),
  component: ServicesPage,
});

const DEDICATED_SERVICES = [
  {
    title: "Custom Website Development",
    slug: "/website-development",
    icon: Globe,
    tag: "React · Next.js · E-Commerce",
    description:
      "Conversion-focused business websites, e-commerce stores and web platforms for clients in India and internationally.",
    badge: "Websites",
  },
  {
    title: "App Development",
    slug: "/app-development",
    icon: Smartphone,
    tag: "Flutter · iOS & Android · Web Apps",
    description:
      "Custom mobile and web applications for startups and businesses, from focused MVPs to production platforms.",
    badge: "Apps",
  },
  {
    title: "Performance Ads & Landing Pages",
    slug: "/performance-ads",
    icon: Sparkles,
    tag: "Meta & Google Ads · Landing Pages · Tracking",
    description:
      "Campaign strategy, ad creative, high-converting landing pages and conversion tracking built for qualified leads.",
    badge: "Ads",
  },
  {
    title: "Business & WhatsApp Automation",
    slug: "/business-automation",
    icon: Workflow,
    tag: "WhatsApp Cloud API · n8n · CRM",
    description:
      "Lead qualification, booking, follow-up and CRM workflows automated in your accounts, with full documentation.",
    badge: "Automation",
  },
];

const LOCAL_AND_SPECIALIST_PAGES = [
  { label: "Nonprofit Website Development", to: "/nonprofit-website-development" },
  { label: "WhatsApp Automation for UAE Real Estate", to: "/whatsapp-automation-for-real-estate-uae" },
  { label: "Next.js Website Rebuilds & Migrations", to: "/nextjs-website-rebuild-agency" },
  { label: "n8n Workflow Automation", to: "/n8n-workflow-automation-agency" },
  { label: "Case Study: Sweet Golden Giving", to: "/case-studies/sweet-golden-giving" },
  { label: "Case Study: CitizenShift", to: "/case-studies/citizenshift" },
  { label: "Website Development in Coimbatore", to: "/website-development-coimbatore" },
  { label: "App Development in Coimbatore", to: "/app-development-coimbatore" },
  { label: "WhatsApp Business Automation", to: "/whatsapp-business-automation" },
  { label: "Performance Ads & Landing Pages (India)", to: "/performance-ads-landing-pages" },
  { label: "Websites & Web Platforms (Technical)", to: "/services/ai-websites" },
  { label: "Mobile & SaaS Apps (Technical)", to: "/services/ai-mobile-apps" },
  { label: "Performance Ad Systems (Technical)", to: "/services/ai-ads" },
  { label: "Business Automation & AI Agents", to: "/services/ai-automations" },
  { label: "WhatsApp Cloud API Engineering", to: "/services/whatsapp-automation" },
  { label: "n8n Automation Services", to: "/services/n8n-automation" },
  { label: "Custom AI Agents", to: "/services/ai-agents" },
  { label: "Global Service Areas: US, UK, UAE", to: "/locations" },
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
    name: "THERUINS — 4 Core Services",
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
            <span>4 Core Service Pillars · India &amp; International Clients</span>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
            Websites, Apps, Ads &amp; <span className="text-gradient-accent">Automation Services</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            Fixed-scope websites, mobile and web apps, performance ads and business automation for clients across Coimbatore, Tamil Nadu and India, plus remote teams in the US, UK, UAE, Canada, Australia, Singapore and Europe.
          </p>

          {/* Dedicated global pillar cards */}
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
                    <span>View Service Scope</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </RouterLink>
              );
            })}
          </div>

          <div className="mt-8 flex flex-wrap gap-2">
            {LOCAL_AND_SPECIALIST_PAGES.map((page) => (
              <RouterLink
                key={page.to + page.label}
                to={page.to}
                className="rounded-full border border-[var(--border-subtle)] bg-[rgba(255,255,255,0.03)] px-3 py-1.5 text-[11px] font-mono text-[var(--text-secondary)] transition-colors hover:border-[#F5C76A]/50 hover:text-[#F5C76A]"
              >
                {page.label}
              </RouterLink>
            ))}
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
