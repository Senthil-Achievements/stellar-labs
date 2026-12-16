import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, Process, TechStack } from "@/components/Portfolio";
import { PageBreadcrumb } from "@/components/GrowthBlocks";
import { buildBreadcrumbSchema, buildPageHead, buildWebPageSchema } from "@/lib/seo";

const PAGE_TITLE = "Our Process — How The Ruins AI Ships Software in Weeks";
const PAGE_DESC =
  "See The Ruins AI's 6-stage engineering process: discovery, design, sprint builds, AI hardening, launch, and scale — fixed scope with weekly demos.";

export const Route = createFileRoute("/process")({
  head: () =>
    buildPageHead({
      title: PAGE_TITLE,
      description: PAGE_DESC,
      keywords:
        "software engineering process, The Ruins AI process, agile AI studio roadmap, shipping mobile apps, website development process, automation rollout",
      path: "/process",
    }),
  component: ProcessPage,
});

function ProcessPage() {
  const breadcrumbSchema = buildBreadcrumbSchema([
    { name: "Home", path: "/" },
    { name: "Process", path: "/process" },
  ]);
  const webPageSchema = buildWebPageSchema({
    title: PAGE_TITLE,
    description: PAGE_DESC,
    path: "/process",
  });

  return (
    <SiteChrome>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(webPageSchema) }} />
      <div className="pt-24 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-4 sm:pt-8 pb-4">
          <PageBreadcrumb items={[{ label: "Home", to: "/" }, { label: "Process" }]} />
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
            <span>6-Stage Lifecycle</span>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
            Our Software Engineering <span className="text-gradient-accent">Process</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            From architecture discovery and rapid prototyping to production cloud deployment and 24/7 autonomous maintenance.
          </p>
        </div>
        <Process />
        <TechStack />
      </div>
    </SiteChrome>
  );
}
