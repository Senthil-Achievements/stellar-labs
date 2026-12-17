import { createFileRoute, Link as RouterLink } from "@tanstack/react-router";
import { SiteChrome, FadeUp, SectionLabel, MagneticButton } from "@/components/Portfolio";
import { PageBreadcrumb } from "@/components/GrowthBlocks";
import { buildBreadcrumbSchema, buildItemListSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";
import { MapPin, Globe, ArrowRight, ShieldCheck, Clock, Building2 } from "lucide-react";

const PAGE_TITLE = "Service Areas & Global Coverage — THERUINS Software";
const PAGE_DESC =
  "THERUINS is based in Coimbatore, Tamil Nadu, serving Erode, Gobichettipalayam and all of India, plus remote clients across the US, UK, UAE and worldwide.";

export const Route = createFileRoute("/locations/")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords:
        "THERUINS service areas, software studio Coimbatore, website development Coimbatore, website development Erode, app development Tamil Nadu, remote web development USA, remote app development UK, remote software studio UAE",
      path: "/locations",
    }),
  component: LocationsIndexPage,
});

const LOCATIONS = [
  {
    city: "Coimbatore, Erode & Gobichettipalayam",
    region: "Studio Base & Tamil Nadu Engineering Hub",
    slug: "/website-development-coimbatore",
    focus: "On-site and local delivery across Coimbatore, Erode, Gobichettipalayam and Tamil Nadu.",
    badge: "Studio Headquarters",
    stats: "Tamil Nadu · IST Timezone · Direct Local Support",
  },
  {
    city: "United States",
    region: "North America (New York, SF, Austin, Miami)",
    slug: "/locations/united-states",
    focus: "Custom websites, apps, performance ads and business automation for US startups and businesses.",
    badge: "US Client Desk",
    stats: "USD Billing · EST/PST Overlap · 100% IP Ownership",
  },
  {
    city: "United Kingdom",
    region: "London & Europe",
    slug: "/locations/united-kingdom",
    focus: "Custom websites, Flutter mobile apps, performance ads and business automation for UK teams.",
    badge: "UK & European Hub",
    stats: "GMT/BST Overlap · GDPR-Aware Delivery · GBP/EUR Invoicing",
  },
  {
    city: "UAE & Dubai",
    region: "Middle East (Dubai, Abu Dhabi)",
    slug: "/locations/uae-dubai",
    focus: "Custom websites, apps, performance ads and WhatsApp automation for Dubai and UAE businesses.",
    badge: "MENA Regional Hub",
    stats: "1.5-Hour GST Overlap · AED/USD Invoicing · WhatsApp-Ready",
  },
];

function LocationsIndexPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Service Areas", path: "/locations" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/locations",
    type: "CollectionPage",
  });
  const itemListSchema = buildItemListSchema({
    name: "THERUINS — Service Areas & Regional Engineering Desks",
    description: PAGE_DESC,
    path: "/locations",
    items: LOCATIONS.map((l) => ({
      name: `${l.city} — ${l.region}`,
      url: `https://theruins.in${l.slug}`,
      description: l.focus,
    })),
  });

  return (
    <SiteChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListSchema) }} />
      <div className="pt-24 sm:pt-32 pb-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <PageBreadcrumb items={[{ label: "Home", to: "/" }, { label: "Service Areas" }]} />
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
              <span>Global Reach · Local Accountability</span>
            </div>
            <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
              Service Areas & <span className="text-gradient-accent">Regional Hubs</span>
            </h1>
            <p className="mt-5 text-sm sm:text-base md:text-lg leading-relaxed text-[var(--text-secondary)]">
              Based in Coimbatore, Tamil Nadu, THERUINS works with businesses across Erode, Gobichettipalayam and all of India, plus remote clients across the United States, United Kingdom, UAE and worldwide.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {LOCATIONS.map((loc, i) => (
              <RouterLink
                key={i}
                to={loc.slug}
                className="group relative flex flex-col justify-between rounded-3xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.7)] p-6 sm:p-8 transition-all duration-300 hover:border-[#F5C76A]/50 hover:bg-[rgba(20,24,32,0.9)] hover:shadow-[0_0_30px_rgba(245,199,106,0.12)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-2 text-xs font-mono text-[#F5C76A]">
                      <MapPin className="h-4 w-4" />
                      <span>{loc.badge}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-[var(--text-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[#F5C76A]" />
                  </div>
                  <h2 className="mt-4 font-display text-2xl font-semibold text-white group-hover:text-[#F5C76A] transition-colors">
                    {loc.city}
                  </h2>
                  <p className="mt-1 text-xs font-mono text-[var(--text-muted)]">
                    {loc.region}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[var(--text-secondary)]">
                    {loc.focus}
                  </p>
                </div>

                <div className="mt-6 border-t border-[var(--border-subtle)] pt-4 text-xs font-mono text-[#F5C76A]/90">
                  {loc.stats}
                </div>
              </RouterLink>
            ))}
          </div>

          <div className="mt-16 rounded-3xl border border-[var(--border-subtle)] bg-[rgba(15,18,24,0.8)] p-8 sm:p-12 text-center">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-white">
              Work with our senior engineering team anywhere in the world
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[var(--text-secondary)]">
              Our asynchronous communication model and flexible overlapping hours ensure seamless collaboration across all global timezones.
            </p>
            <div className="mt-6 flex justify-center gap-4">
              <MagneticButton href="/contact" primary>
                Book Discovery Call
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </SiteChrome>
  );
}
