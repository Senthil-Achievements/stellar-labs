import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, EntityFactsheet, WhyUs, Testimonials, Industries } from "@/components/Portfolio";
import { PageBreadcrumb } from "@/components/GrowthBlocks";
import { buildBreadcrumbSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";

const PAGE_TITLE = "About THERUINS — Web, App, Ads & Automation Studio";
const PAGE_DESC =
  "Learn about THERUINS, a Coimbatore software studio founded by Senthil, building custom websites, apps, performance ads and business automation.";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords:
        "about THERUINS, THERUINS team, Coimbatore software studio, website development Coimbatore, app development Coimbatore, founder Senthil, websites apps ads automation",
      path: "/about",
    }),
  component: AboutPage,
});

function AboutPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/about",
    type: "AboutPage",
  });

  return (
    <SiteChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <div className="pt-24 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-4 sm:pt-8 pb-4">
          <PageBreadcrumb items={[{ label: "Home", to: "/" }, { label: "About" }]} />
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
            <span>Studio & Philosophy</span>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
            About THERUINS — <span className="text-gradient-accent">Our Studio &amp; Philosophy</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            THERUINS is a software studio based in Coimbatore, Tamil Nadu, founded by Senthil. We build custom websites, web and mobile apps, performance ads and landing pages, and business and WhatsApp automation for clients across Erode, Gobichettipalayam, India and worldwide.
          </p>
        </div>
        <EntityFactsheet />
        <WhyUs />
        <Industries />
        <Testimonials />
      </div>
    </SiteChrome>
  );
}
