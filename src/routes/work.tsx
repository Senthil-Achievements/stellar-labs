import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, Work, Testimonials } from "@/components/Portfolio";
import { PageBreadcrumb } from "@/components/GrowthBlocks";
import { buildBreadcrumbSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";

const PAGE_TITLE = "Case Studies & Client Work — THERUINS Software Studio";
const PAGE_DESC =
  "Explore live client websites and shipped web, app, ads and automation projects from THERUINS, a software studio based in Coimbatore, Tamil Nadu.";

export const Route = createFileRoute("/work")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords:
        "THERUINS work, THERUINS portfolio, AI software case studies, shipped Flutter apps, custom web platforms, ResumeScan, Faculty Mark Register, Vastra",
      path: "/work",
    }),
  component: WorkPage,
});

function WorkPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Work & Case Studies", path: "/work" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/work",
    type: "CollectionPage",
  });

  return (
    <SiteChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <div className="pt-24 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-4 sm:pt-8 pb-4">
          <PageBreadcrumb items={[{ label: "Home", to: "/" }, { label: "Work & Case Studies" }]} />
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
            <span>Shipped Products & Case Studies</span>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
            Featured Case Studies & <span className="text-gradient-accent">Shipped Work</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            Explore verified mobile applications, high-converting platforms, and intelligent automations delivered by THERUINS studio.
          </p>
        </div>
        <Work />
        <Testimonials />
      </div>
    </SiteChrome>
  );
}
