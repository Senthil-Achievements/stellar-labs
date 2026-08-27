import { createFileRoute } from "@tanstack/react-router";
import Portfolio from "@/components/Portfolio";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      {
        title:
          "The Ruins AI (THERUINS) — AI Apps, Websites, Ads & Automations Studio | theruins.in",
      },
      {
        name: "description",
        content:
          "The Ruins AI (theruins.in) is the official AI software engineering studio. We build custom AI mobile apps (Flutter), high-speed websites (Next.js), automated AI ads (Meta/Google), and enterprise workflow automations.",
      },
      {
        name: "keywords",
        content:
          "The Ruins AI, The Ruins, The Ruins AI Website, The Ruins AI Apps, The Ruins Studio, THERUINS, theruins.in, AI apps, custom AI websites, AI ads, automated ad campaigns, intelligent automations, autonomous AI agents, Flutter mobile apps, Next.js web development, software engineering studio",
      },
      {
        property: "og:title",
        content: "The Ruins AI (THERUINS) — Custom Apps, Websites, Ads & Automations",
      },
      {
        property: "og:description",
        content:
          "The Ruins AI (theruins.in) builds custom AI mobile apps, conversion-engineered websites, automated AI ads, and intelligent enterprise automations.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "The Ruins AI (THERUINS) — Custom Apps, Websites, Ads & Automations",
      },
      {
        name: "twitter:description",
        content:
          "The Ruins AI (theruins.in) builds custom AI mobile apps, conversion-engineered websites, automated AI ads, and intelligent enterprise automations.",
      },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/" }],
  }),
  component: Portfolio,
});
