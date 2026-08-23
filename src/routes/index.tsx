import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "THERUINS (The Ruins) — AI Startup Studio · AI Websites, Mobile Apps, Automations & AI Ads",
      },
      {
        name: "description",
        content:
          "THERUINS (The Ruins) is an AI startup studio. We build custom AI websites, mobile apps, intelligent automations, autonomous AI agents, and AI ad systems.",
      },
      {
        name: "keywords",
        content:
          "THERUINS, The Ruins, The Ruins AI, The Ruins AI Apps, The Ruins Studio, theruins.in, AI startup studio, AI websites, AI web development, AI mobile apps, Flutter mobile apps, intelligent automations, AI agents, AI ads, Meta recruitment ads, automated ad campaigns, software engineering studio",
      },
      {
        property: "og:title",
        content: "THERUINS — AI Startup Studio · Websites · Mobile Apps · Automations & AI Ads",
      },
      {
        property: "og:description",
        content:
          "Custom AI websites, Flutter mobile apps, intelligent automations, autonomous AI agents, and AI ad creative engines built to scale.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "THERUINS — AI Startup Studio · Websites · Mobile Apps · Automations & AI Ads",
      },
      {
        name: "twitter:description",
        content:
          "Custom AI websites, Flutter mobile apps, intelligent automations, autonomous AI agents, and AI ad creative engines built to scale.",
      },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/" }],
  }),
  component: Portfolio,
});
