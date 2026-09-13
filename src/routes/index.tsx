import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title: "The Ruins AI — AI Apps, Websites, Ads & Automations",
      },
      {
        name: "description",
        content:
          "The Ruins AI is an engineering studio building custom AI mobile apps, high-speed websites, automated ad campaigns, and enterprise automations.",
      },
      {
        name: "keywords",
        content:
          "The Ruins AI, The Ruins, The Ruins AI Website, The Ruins AI Apps, The Ruins Studio, THERUINS, theruins.in, AI apps, custom AI websites, AI ads, automated ad campaigns, intelligent automations, autonomous AI agents, Flutter mobile apps, Next.js web development, software engineering studio",
      },
      {
        property: "og:title",
        content: "The Ruins AI — AI Apps, Websites, Ads & Automations",
      },
      {
        property: "og:description",
        content:
          "The Ruins AI is an engineering studio building custom AI mobile apps, high-speed websites, automated ad campaigns, and enterprise automations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "The Ruins AI — AI Apps, Websites, Ads & Automations",
      },
      {
        name: "twitter:description",
        content:
          "The Ruins AI is an engineering studio building custom AI mobile apps, high-speed websites, automated ad campaigns, and enterprise automations.",
      },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/" }],
  }),
  component: Portfolio,
});
