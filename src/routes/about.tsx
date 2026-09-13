import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, EntityFactsheet, WhyUs, Testimonials, Industries } from "@/components/Portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: "About Us — The Ruins AI | Engineering Philosophy",
      },
      {
        name: "description",
        content:
          "Learn how The Ruins AI combines software engineering and artificial intelligence to build high-impact apps, websites, ads, and automations.",
      },
      {
        name: "keywords",
        content:
          "about The Ruins AI, THERUINS team, AI startup studio, software engineering studio, AI engineering philosophy, Apps Websites Ads Automations",
      },
      { property: "og:title", content: "About Us — The Ruins AI | Engineering Philosophy" },
      {
        property: "og:description",
        content:
          "The official team, engineering standard, and 4 pillars behind The Ruins AI (theruins.in).",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/about" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/about" }],
  }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <SiteChrome>
      <div className="pt-24 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-4 sm:pt-8 pb-4">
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
