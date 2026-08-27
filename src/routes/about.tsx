import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, EntityFactsheet, WhyUs, Testimonials, Industries } from "@/components/Portfolio";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      {
        title: "About The Ruins AI (THERUINS) — Official AI Studio & Engineering Philosophy",
      },
      {
        name: "description",
        content:
          "Learn how The Ruins AI (theruins.in) combines software engineering, artificial intelligence, and rapid execution to build high-impact Apps, Websites, Ads, and Automations for businesses globally.",
      },
      {
        name: "keywords",
        content:
          "about The Ruins AI, THERUINS team, AI startup studio, software engineering studio, AI engineering philosophy, Apps Websites Ads Automations",
      },
      { property: "og:title", content: "About The Ruins AI (THERUINS) — Official AI Studio" },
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
        <EntityFactsheet />
        <WhyUs />
        <Industries />
        <Testimonials />
      </div>
    </SiteChrome>
  );
}
