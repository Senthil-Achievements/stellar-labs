import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, Process, TechStack } from "@/components/Portfolio";

export const Route = createFileRoute("/process")({
  head: () => ({
    meta: [
      {
        title: "Engineering Process — The Ruins AI Studio",
      },
      {
        name: "description",
        content:
          "Explore the 6-stage engineering process at The Ruins AI, from discovery and UI/UX to full-stack development and scale.",
      },
      {
        name: "keywords",
        content:
          "software engineering process, The Ruins AI process, agile AI studio roadmap, shipping mobile apps, website development process, automation rollout",
      },
      {
        property: "og:title",
        content: "Engineering Process — The Ruins AI Studio",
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
      <div className="pt-24 sm:pt-32">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 pt-4 sm:pt-8 pb-4">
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
