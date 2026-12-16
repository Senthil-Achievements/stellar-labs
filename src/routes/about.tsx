import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, EntityFactsheet, WhyUs, Testimonials, Industries } from "@/components/Portfolio";
import { PageBreadcrumb } from "@/components/GrowthBlocks";
import { buildBreadcrumbSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";

const PAGE_TITLE = "About The Ruins AI — AI Engineering Studio & Team";
const PAGE_DESC =
  "Learn how The Ruins AI pairs senior software engineering with AI to build custom apps, websites, AI ad systems, and business automations.";

export const Route = createFileRoute("/about")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords:
        "about The Ruins AI, THERUINS team, AI startup studio, software engineering studio, AI engineering philosophy, Apps Websites Ads Automations",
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
            About The Ruins AI — <span className="text-gradient-accent">Engineering Philosophy</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            How The Ruins AI pairs deep software engineering with artificial intelligence to build custom apps, websites, ads, and automations.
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
