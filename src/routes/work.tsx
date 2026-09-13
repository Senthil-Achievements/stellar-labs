import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, Work, Testimonials } from "@/components/Portfolio";

export const Route = createFileRoute("/work")({
  head: () => ({
    meta: [
      {
        title: "Case Studies & Work — The Ruins AI Studio",
      },
      {
        name: "description",
        content:
          "Explore shipped digital products, custom AI mobile apps, web platforms, and automated systems engineered by The Ruins AI studio.",
      },
      {
        name: "keywords",
        content:
          "The Ruins AI work, THERUINS portfolio, AI software case studies, shipped Flutter apps, custom web platforms, BloodLink, MeetingStack, ResumeScan",
      },
      {
        property: "og:title",
        content: "Case Studies & Work — The Ruins AI Studio",
      },
      {
        property: "og:description",
        content:
          "Featured case studies: BloodLink, MeetingStack, ResumeScan, Faculty Mark Register, Vastra & Co. Shipped by The Ruins AI (theruins.in).",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/work" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Case Studies & Work — The Ruins AI Studio",
      },
      {
        name: "twitter:description",
        content:
          "Featured case studies: BloodLink, MeetingStack, ResumeScan, Faculty Mark Register, Vastra & Co. Shipped by The Ruins AI (theruins.in).",
      },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/work" }],
  }),
  component: WorkPage,
});

function WorkPage() {
  return (
    <SiteChrome>
      <div className="pt-24 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-4 sm:pt-8 pb-4">
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/20 bg-amber-500/10 px-3 py-1 text-xs font-mono text-[#F5C76A]">
            <span>Shipped Products & Case Studies</span>
          </div>
          <h1 className="mt-4 font-display text-3xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-white">
            Featured Case Studies & <span className="text-gradient-accent">Shipped Work</span>
          </h1>
          <p className="mt-4 max-w-2xl text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
            Explore verified mobile applications, high-converting platforms, and intelligent automations delivered by The Ruins AI studio.
          </p>
        </div>
        <Work />
        <Testimonials />
      </div>
    </SiteChrome>
  );
}
