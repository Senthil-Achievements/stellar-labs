import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, PillarsSection, Services, TechStack, FaqSection } from "@/components/Portfolio";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      {
        title:
          "Services: Custom Apps, Websites, Ads & Automations — The Ruins AI (THERUINS)",
      },
      {
        name: "description",
        content:
          "Explore the 4 core engineering pillars by The Ruins AI: Custom AI Mobile Apps (Flutter), High-Performance Websites (Next.js), Automated AI Ads (Meta/Google), and Intelligent Enterprise Automations.",
      },
      {
        name: "keywords",
        content:
          "The Ruins AI services, AI mobile apps development, custom AI websites, AI ads automation, enterprise automations, Flutter app engineering, Meta recruitment ads, autonomous AI agents, SaaS development",
      },
      {
        property: "og:title",
        content: "Services: Apps, Websites, Ads & Automations — The Ruins AI",
      },
      {
        property: "og:description",
        content:
          "Custom AI apps, high-speed websites, AI ad systems, and enterprise workflow automations engineered by The Ruins AI (theruins.in).",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/services" },
      { name: "twitter:card", content: "summary_large_image" },
      {
        name: "twitter:title",
        content: "Services: Apps, Websites, Ads & Automations — The Ruins AI",
      },
      {
        name: "twitter:description",
        content:
          "Custom AI apps, high-speed websites, AI ad systems, and enterprise workflow automations engineered by The Ruins AI (theruins.in).",
      },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteChrome>
      <div className="pt-24 sm:pt-32">
        <PillarsSection />
        <Services />
        <TechStack />
        <FaqSection />
      </div>
    </SiteChrome>
  );
}
