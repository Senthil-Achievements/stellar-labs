import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, Process, TechStack } from "@/components/Portfolio";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      {
        title: "Engineering Process — The Ruins AI · How We Build Apps, Websites, Ads & Automations",
      },
      {
        name: "description",
        content:
          "From discovery and strategy to UI/UX, full-stack development, and scale. Explore the transparent 6-stage engineering process at The Ruins AI (theruins.in).",
      },
      {
        name: "keywords",
        content:
          "software engineering process, The Ruins AI process, agile AI studio roadmap, shipping mobile apps, website development process, automation rollout",
      },
      {
        property: "og:title",
        content: "Engineering Process — The Ruins AI (THERUINS)",
      },
      {
        property: "og:description",
        content:
          "Discovery, Strategy, Design, Development, Launch, Scale — the way The Ruins AI builds.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/process" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/process" }],
  }),
  component: ProcessPage,
});

function ProcessPage() {
  return (
    <SiteChrome>
      <div className="pt-32">
        <Process />
        <TechStack />
      </div>
    </SiteChrome>
  );
}
