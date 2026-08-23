import { createFileRoute } from "@tanstack/react-router";
import { SiteChrome, Services, TechStack, FaqSection } from "@/components/Portfolio";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      {
        title:
          "Services — THERUINS · AI Websites, Mobile Apps, Automations & AI Ads",
      },
      {
        name: "description",
        content:
          "Engineering services by THERUINS: Custom AI Web Apps, Flutter Mobile Apps, Autonomous AI Agents, Workflow Automations, and AI Ad Campaign Systems.",
      },
      {
        name: "keywords",
        content:
          "AI web development services, Flutter mobile app development, AI agent engineering, workflow automation, AI ads automation, Meta ad creative generation, SaaS engineering, THERUINS services",
      },
      {
        property: "og:title",
        content: "Services — THERUINS · AI Websites, Apps, Automations & Ads",
      },
      {
        property: "og:description",
        content:
          "AI websites, Flutter mobile apps, autonomous AI agents, workflow automations, and AI ad creative systems engineered by THERUINS.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://theruins.in/services" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://theruins.in/services" }],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <SiteChrome>
      <div className="pt-32">
        <Services />
        <TechStack />
        <FaqSection />
      </div>
    </SiteChrome>
  );
}
